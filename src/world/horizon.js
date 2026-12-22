import * as T from 'three';
import { Shapes,random } from './shapes.js';

// 天幕采用世界方向采样，步行时不会有平面背景跟着平移的感觉。
// 只计算四个频段的噪声表现远云，避免移动端承担逐像素体积光照。
export function horizon(scene,updates) {
  const dome=new T.Mesh(new T.SphereGeometry(200,40,24),new T.ShaderMaterial({
    uniforms:{time:{value:0},period:{value:0},topColor:{value:new T.Color()},edge:{value:new T.Color()},
      cloudTop:{value:new T.Color()},cloudBase:{value:new T.Color()}},side:T.BackSide,depthWrite:false,
    vertexShader:`varying vec3 dir;
      void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader:`varying vec3 dir;uniform float time,period;
      uniform vec3 topColor,edge,cloudTop,cloudBase;
      float hash(vec2 p){
        vec3 p3=fract(vec3(p.xyx)*.1031);
        p3+=dot(p3,p3.yzx+33.33);
        return fract((p3.x+p3.y)*p3.z);
      }
      float noise(vec2 p){
        vec2 a=floor(p),v=fract(p);v=v*v*(3.-2.*v);
        return mix(mix(hash(a),hash(a+vec2(1,0)),v.x),mix(hash(a+vec2(0,1)),hash(a+vec2(1)),v.x),v.y);
      }
      void main(){
        vec3 d=normalize(dir);
        float h=clamp(d.y,0.,1.);
        vec3 sky=mix(edge,topColor,smoothstep(.01,.54,h));
        if(period>1.5){
          // 八面体上半球投影，星点随方向固定，避免镜头环绕时经度接缝闪烁。
          vec2 p=190.*d.xz/(abs(d.x)+h+abs(d.z));
          vec2 cell=floor(p);
          float seed=hash(cell);
          float r=length(fract(p)-.5);
          float star=(1.-smoothstep(.03,.21,r))*(.8+.2*sin(time*2.+seed*2000.));
          sky+=vec3(.85,.94,1.)*star*step(.963,seed)*smoothstep(.02,.21,h);
        }
        vec2 uv=d.xz/(abs(d.y)+.15)*1.28+vec2(time*.009,0.);
        float f=.55*noise(uv)+.26*noise(uv*2.13)+.13*noise(uv*4.7)+.06*noise(uv*9.8);
        float clouds=smoothstep(.545,.69,f);
        vec3 cloud=mix(cloudBase,cloudTop,smoothstep(0.,.54,h));
        if(d.y<.01)cloud=mix(cloudBase,cloudTop,f);
        sky=mix(sky,cloud,max(clouds*(period>1.5?.62:1.),1.-smoothstep(-.2,.06,d.y)));
        vec3 sun=normalize(vec3(.16,period<.5?.33:period<1.5?.175:.39,-1.));
        float radius=distance(d,sun);
        vec3 halo=period>1.5?vec3(.24,.63,1.):vec3(1.,.63,.24);
        sky+=halo*(.4*exp(-radius*6.)+.4*exp(-radius*18.));
        float disk=1.-smoothstep(.059,.061,radius);
        sky=mix(sky,period>1.5?vec3(.87,1.,1.):vec3(1.,.99,.84),disk);
        gl_FragColor=vec4(sky,1.);
      }`
  }));
  scene.add(dome);dome.renderOrder=-3;
  updates.push((t,dt,camera)=>{dome.position.copy(camera.position);dome.material.uniforms.time.value=t});
  return (i,p)=>{
    // 本着色器直接输出显示颜色，调色板按 sRGB 读取，和首页画布保持一致。
    const u=dome.material.uniforms;
    u.period.value=i;
    for(const [key,hex] of Object.entries({edge:p.sky[2],topColor:p.sky[i===0?1:0],cloudTop:p.cloud[0],cloudBase:p.cloud[i?2:1]})){
      u[key].value.set(hex).convertLinearToSRGB();
    }
  };
}

function mill(scene,x,y,z,size,updates){
  const body=new Shapes(scene);
  body.cone(0xfcf0d5,0,4.8,0,.62,10);
  body.orb(0xf5e7d2,0,9.5,0,.59,.58,.88);
  const pivot=body.finish();pivot.position.set(x,y,z);pivot.scale.setScalar(size);
  const blades=new Shapes(pivot);
  for(let i=0;i<3;i++){
    const a=i*2*Math.PI/3;
    blades.beam(0xfffeeb,[0,0,0],[Math.sin(a)*4.45,Math.cos(a)*4.45,0],.11);
    blades.box(0xfaf9ed,Math.sin(a)*1.85,Math.cos(a)*1.85,0,.38,3.5,.115,[0,0,-a]);
    blades.box(0xff7b39,Math.sin(a)*4.23,Math.cos(a)*4.23,0,.23,.59,.2,[0,0,-a]);
  }
  blades.orb(0xff8a4f,0,0,.16,.45,.45,.42);
  const hub=blades.finish();hub.position.set(0,9.5,.72);
  updates.push(t=>hub.rotation.z=.43*t+x);
}

export function highlands(scene,updates) {
  const s=new Shapes(scene),r=random(36);
  for(let i=0;i<72;i++){
    const a=i*.087,dist=112+r()*54;
    const x=Math.cos(a)*dist,z=Math.sin(a)*dist;
    s.rock(0x79a1be,x,-13,z,14+r()*14,16+r()*20,13,[.05,0,.17*r()]);
    // 两层云丘围绕步道下方，顶点与桥面留出间距，跨桥时可从两侧俯视云海。
    for(const rad of [28,61,87]){
      const d=rad+r()*12;
      const c=i%4?0xfff9f1:0xffe9db;
      s.orb(c,d*Math.cos(a),-9-r()*3,d*Math.sin(a),7+r()*10,4+r()*4,8+r()*7);
      s.orb(0xfff9f0,(d+4)*Math.cos(a),-9+r()*1.5,(d+3)*Math.sin(a),5+r()*5,3+r()*3.45,6);
    }
  }
  // 高低错落的小岛衬托站台高度，保留正面铁轨和太阳所在的空隙。
  for(const [x,z,y,k] of [[-46,-80,11,2.1],[48,-81,9,1.32],[-92,8,6,1.5],[85,24,7,1.58],[2,97,9,2.3],[-72,62,10,1.2]]){
    s.rock(0xb4a387,x,y-6*k,z,8*k,7*k,7*k);
    s.cone(0x917b75,x,y-10*k,z,5.4*k,18*k,[0,0,Math.PI]);
    s.tube(0x67825c,x,y,z,6.84*k,1.5*k);
    for(let j=0;j<16;j++){
      const a=j*.3927,px=x+5.7*k*Math.cos(a),pz=z+5.7*k*Math.sin(a);
      s.rock(j%3?0x58794a:0xd6a74b,px,y+.7*k,pz,1.42*k,(.9+r())*k,1.25*k);
    }
    if(x===-46 || x===2){
      s.tube(0xf5d5a5,x,y+2.5*k,z,2.9*k,4*k);
      s.tube(0x1e4a60,x,y+3.4*k,z,2.94*k,1.1*k);
      s.orb(0xd4ebec,x,y+4.4*k,z,2.8*k,2.9*k,2.8*k);
      s.tube(0xffac49,x,y+4.7*k,z,2.99*k,.26*k);
      s.tube(0x234054,x+3.6*k,y+4*k,z,.1,7*k);
    }else mill(scene,x,y,z,k,updates);
  }
  s.finish();
  // 远处两只气球的吊篮与气囊绑定，漂浮时保持绳长。
  for(const [x,y,z] of [[-15,12,-27],[26,19,-44],[-37,16,33],[15,18,52]]){
    const b=new Shapes(scene);
    b.orb(0xe25c35,0,0,0,2.35,2.82,2.35);
    b.tube(0xffdea0,0,0,0,2.39,.8);
    b.box(0x975a30,0,-3.9,0,1.1,.8,1.1);
    for(const k of [-1,1])b.beam(0x573a2a,[k,-2,0],[.48*k,-3.8,0],.045);
    const balloon=b.finish();
    updates.push(t=>balloon.position.set(x+Math.sin(t*.11)*1.8,y+.6*Math.cos(t*.3),z));
  }
}

