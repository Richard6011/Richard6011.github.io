import * as T from 'three';

// 压力交错变化的两组喷嘴。水平速度按飞行时间配比，水柱升降时仍落在池沿以内。
const jets=16, start=1.38, end=2.78, water=.525, height=1.29, gravity=9.81;
const tau=Math.PI*2, sides=7, steps=32, spray=13;
function speed(i,launch){
  return 4.24+1.28*Math.sin(launch*1.95+i*Math.PI+i*Math.PI/4)+.32*Math.sin(launch*3.6+i);
}
function altitude(v,age){return height+age*(v-gravity*.5*age)}

// 现在落下的水来自约一秒前。解 y(t-发射时刻)=水面，避免整根水柱随泵压同步变形。
// 在当前速度范围内飞行时间小于 1.5 秒，二分 13 次将接触误差限制在毫米级。
export function impactAge(i,t){
  let lo=0,hi=1.5;
  for(let n=0;n<13;n++){
    const age=(lo+hi)*.5;
    if(altitude(speed(i,t-age),age)>water)lo=age;else hi=age;
  }
  return (lo+hi)*.5;
}
export function sampleJet(i,t,age,point){
  const v=speed(i,t-age);
  const flight=(v+Math.sqrt(v*v+2*gravity*(height-water)))/gravity;
  point.radius=start+(end-start)*age/flight;
  point.y=altitude(v,age);
  return point;
}

// 在水面局部坐标中只计算最近一股水的波纹，避免每个像素遍历所有喷口。
// 同心波在接触点生成，向外扩散时衰减，底色随观察角度和水面细纹变化。
function basin(scene){
  const uniforms={time:{value:0},count:{value:jets},hit:{value:end}};
  const surface=new T.Mesh(new T.RingGeometry(1.35,3.22,112),new T.ShaderMaterial({
    uniforms,
    vertexShader:`varying vec2 p;
      void main(){
        p=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`varying vec2 p;
      uniform float time, count, hit;
      void main(){
        float a=6.2831853/count;
        float n=floor(atan(p.x,-p.y)/a+.5);
        float d=length(p-hit*vec2(sin(n*a),-cos(n*a)));
        float wave=sin(39.*d-12.*time+3.*n)+.14*sin(45.*p.y+time*6.);
        float ripples=smoothstep(.66,1.08,wave)*(1.-smoothstep(.08,.54,d));
        float r=length(p);
        float glint=sin(25.*r-3.*time+sin(p.x*7.+time))+sin(p.y*18.+time*2.);
        vec3 c=mix(vec3(.012,.24,.37),vec3(.06,.64,.74),smoothstep(1.45,3.22,r));
        c+=.09*glint+smoothstep(1.5,2.,glint)*.24;
        c=mix(c,vec3(.82,1.,1.),.68*ripples+.84*(1.-smoothstep(.05,.21,d)));
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`
  }));
  surface.rotation.x=-Math.PI/2;surface.position.y=water;scene.add(surface);
  return uniforms.time;
}

export function fountain(scene,shapes,updates){
  const time=basin(scene);
  const pipes=new T.BufferGeometry(),indices=[];
  const count=jets*(steps+1)*sides;
  const coords=new T.BufferAttribute(new Float32Array(count*3),3).setUsage(T.DynamicDrawUsage);
  const tint=new T.BufferAttribute(new Float32Array(count*3),3).setUsage(T.DynamicDrawUsage);
  pipes.setAttribute('position',coords);pipes.setAttribute('color',tint);
  const angles=Array.from({length:jets},(_,i)=>{
    const a=tau*i/jets,s=Math.sin(a),c=Math.cos(a);
    for(const [y,r,h,color] of [[1.21,.109,.12,0x213952],[1.26,.086,.07,0xffc968]]){
      shapes.tube(color,s*start,y,c*start,r,h);
    }
    // 所有水柱共享索引和材质。每帧只写入位置、沿流向移动的高光。
    for(let j=0;j<steps;j++)for(let k=0;k<sides;k++){
      const row=(i*(steps+1)+j)*sides,b=row+k,d=row+(k+1)%sides;
      indices.push(b,d,b+sides,d,d+sides,b+sides);
    }
    return {s,c};
  });
  pipes.setIndex(indices);
  pipes.boundingSphere=new T.Sphere(new T.Vector3(0,1.6,0),4);
  scene.add(new T.Mesh(pipes,new T.MeshBasicMaterial({
    vertexColors:true,side:T.DoubleSide,transparent:true,opacity:.86,depthWrite:false,forceSinglePass:true
  })));
  const drops=new T.InstancedMesh(new T.SphereGeometry(1,6,4),new T.MeshBasicMaterial({color:0xddffff}),jets*spray);
  drops.instanceMatrix.setUsage(T.DynamicDrawUsage);drops.boundingSphere=pipes.boundingSphere;
  scene.add(drops);
  const transform=new T.Matrix4();
  const path=Array.from({length:steps+1},()=>({radius:0,y:0}));
  updates.push((t,step,camera,elapsed)=>{
    // 无障碍模式固定喷高、水花和镜头，只保留低速流光，避免忽高忽低的大幅运动。
    time.value+=step||elapsed*.22;
    for(let i=0;i<jets;i++){
      const {s,c}=angles[i],last=impactAge(i,t);
      for(let j=0;j<=steps;j++)sampleJet(i,t,last*j/steps,path[j]);
      for(let j=0;j<=steps;j++){
        const p=path[j],a=path[Math.max(0,j-1)],b=path[Math.min(steps,j+1)];
        // 用相邻采样点估计切线，保持管截面垂直于水流，最高点也不会折成薄片。
        const slope=Math.atan2(b.y-a.y,b.radius-a.radius);
        const phase=(time.value-last*j/steps)*23+i;
        const shine=Math.max(0,Math.cos(phase))**4;
        const width=.047+.015*shine+.012*Math.sin(Math.PI*j/steps);
        for(let k=0;k<sides;k++){
          const angle=k*tau/sides,normal=Math.cos(angle),side=Math.sin(angle);
          const radial=p.radius-width*normal*Math.sin(slope);
          const vertex=(i*(steps+1)+j)*sides+k;
          coords.setXYZ(vertex,s*radial+c*side*width,p.y+width*normal*Math.cos(slope),c*radial-s*side*width);
          const light=.13+.46*Math.max(0,normal)+.38*shine+.1*side;
          tint.setXYZ(vertex,light*.89,.45+.56*light,.78+.24*light);
        }
      }
      // 水花独立起落，按初速度决定滞空时间，回到水面的一刻缩小消失。
      for(let k=0;k<spray;k++){
        const n=i*spray+k,life=.28+.23*(.5+.5*Math.sin(n*9.6));
        const u=(t/life+n*.618)%1,w=.035*(1-u*u);
        const d=(.2+.19*(k%3))*u;
        transform.makeScale(w,w*(1+Math.abs(u-.5)*2.3),w);
        transform.setPosition(end*s+d*Math.sin(n*2.4),water+gravity*.5*life*life*u*(1-u),end*c+d*Math.cos(n*2.4));
        drops.setMatrixAt(n,transform);
      }
    }
    coords.needsUpdate=tint.needsUpdate=drops.instanceMatrix.needsUpdate=true;
  });
}
