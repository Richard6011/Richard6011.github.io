import * as T from 'three';
import { Shapes,random } from './shapes.js';
import { bakeStarryDome } from '../cover/starry.js';
import { isCoarsePointer } from './resolution.js';

// 1×1 占位纹理：白天/落日时段无需烘焙油画贴图，首次切到星夜时才懒生成 360° 油画天穹。
function emptyTexture() {
  const tex = new T.DataTexture(new Uint8Array([8, 18, 42, 255]), 1, 1);
  tex.needsUpdate = true;
  return tex;
}

// 天幕采用世界方向采样，步行时不会有平面背景跟着平移的感觉。
// 星夜模式采样预烘焙的 360° 无缝梵高油画贴图，并叠加极缓慢的呼吸流转与暖星光微颤；
// 晴空与落日保留原有四频段程序化云层，兼顾性能与离线浏览。
export function horizon(scene,updates) {
  let starryTex = null;
  const dome=new T.Mesh(new T.SphereGeometry(200,40,24),new T.ShaderMaterial({
    uniforms:{time:{value:0},period:{value:0},topColor:{value:new T.Color()},edge:{value:new T.Color()},
      cloudTop:{value:new T.Color()},cloudBase:{value:new T.Color()},cloudShade:{value:new T.Color()},
      nightFog:{value:new T.Color('#10203d').convertLinearToSRGB()},starryMap:{value:emptyTexture()},
      haloGain:{value:1},cloudAlpha:{value:1},warmBand:{value:0},shadeMix:{value:0}},side:T.BackSide,depthWrite:false,
    vertexShader:`varying vec3 dir;
      void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader:`varying vec3 dir;uniform float time,period,haloGain,cloudAlpha,warmBand,shadeMix;
      uniform vec3 topColor,edge,cloudTop,cloudBase,cloudShade,nightFog;
      uniform sampler2D starryMap;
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
        if(period>1.5){
          // 星轨广场星夜：采样 360° 无缝梵高油画天穹，在三维方向空间施加极缓微呼吸，避免经度接缝跳变。
          float lon=atan(d.x,-d.z);
          float lat=asin(clamp(d.y,-1.,1.));
          float driftU=time*.0014+sin(d.y*7.2+d.x*3.4+time*.22)*.0016;
          float driftV=cos(d.z*4.6-d.x*4.0+time*.18)*.0014;
          vec2 domeUv=vec2(fract(lon/6.2831853+.5+driftU),clamp(.5+lat/3.14159265+driftV,.002,.998));
          vec3 paint=texture2D(starryMap,domeUv).rgb;
          // 仅对暖黄/琥珀笔触施加克制呼吸起伏，深群青夜空笔触保持沉稳护眼。
          float warmth=clamp((paint.r-paint.b)*2.1,0.,1.);
          float breath=.90+.14*sin(time*.78+d.x*7.2+d.z*5.4+d.y*8.6);
          paint*=mix(1.,breath,warmth);
          // 贴近地平线与下方自然融进夜雾色，与远处浮岛及云海星湖无缝衔接。
          float fogBlend=1.-smoothstep(-.04,.11,d.y);
          vec3 col=mix(paint,nightFog,fogBlend*.9);
          gl_FragColor=vec4(col,1.);
          return;
        }
        vec3 sky=mix(edge,topColor,smoothstep(.01,.54,h));
        // 地平线一条很薄的暖色气带，模仿海报里“蓝天—暖雾—海面”的层次，而不是用高亮白提亮。
        sky+=vec3(1.,.78,.6)*warmBand*exp(-h*16.);
        vec2 uv=d.xz/(abs(d.y)+.15)*1.28+vec2(time*.009,0.);
        float f=.55*noise(uv)+.26*noise(uv*2.13)+.13*noise(uv*4.7)+.06*noise(uv*9.8);
        float wisp=noise(uv*1.9-vec2(time*.013,.6))*.65+noise(uv*4.2+vec2(1.4,time*.008))*.35;
        float clouds=max(smoothstep(.535,.685,f),smoothstep(.66,.82,wisp)*.42);
        vec3 sun=normalize(vec3(.16,period<.5?.33:.175,-1.));
        float radius=distance(d,sun);
        // 沿太阳方向再采样一次云密度：朝太阳一侧密度下降说明是迎光面，反之是背光面。
        // 只多三次噪声采样就能得到手绘式的亮面/暗面分区，避免云层一片纯白。
        vec2 sv=uv+normalize(sun.xz)*.32;
        float f2=.55*noise(sv)+.26*noise(sv*2.13)+.13*noise(sv*4.7)+.06*f;
        float lit=clamp(.5+(f-f2)*3.4,0.,1.);
        vec3 cloud=mix(cloudBase,cloudTop,smoothstep(0.,.54,h));
        cloud=mix(cloud,cloudShade,shadeMix*(1.-lit));
        if(d.y<.01)cloud=mix(cloudBase,cloudTop,f);
        // 太阳附近云层增加微弱前向散射暖金边
        cloud+=vec3(1.,.86,.62)*exp(-radius*3.8)*.26;
        sky=mix(sky,cloud,max(clouds*cloudAlpha,1.-smoothstep(-.2,.06,d.y)));
        vec3 halo=vec3(1.,.64,.26);
        float glare=.32*exp(-radius*4.8)+.36*exp(-radius*15.)+.14*exp(-radius*2.3);
        sky+=halo*glare*haloGain*(1.-.5*clouds);
        float disk=1.-smoothstep(.058,.062,radius);
        sky=mix(sky,vec3(1.,.99,.85),disk);
        gl_FragColor=vec4(sky,1.);
      }`
  }));
  scene.add(dome);dome.renderOrder=-3;
  updates.push((t,dt,camera)=>{dome.position.copy(camera.position);dome.material.uniforms.time.value=t});
  return (i,p)=>{
    // 本着色器直接输出显示颜色，调色板按 sRGB 读取，和首页画布保持一致。
    const u=dome.material.uniforms;
    u.period.value=i;
    if(i===2&&!starryTex){
      // 桌面端 2048×1024 保持笔触锐利，移动端 1024×512 节省显存与首次烘焙耗时；
      // 关闭 mipmap 并用 LinearFilter，彻底杜绝 atan 经度跳变处的 1 像素接缝线。
      const coarse=isCoarsePointer();
      const canvas=bakeStarryDome(coarse?1024:2048,coarse?512:1024);
      starryTex=new T.CanvasTexture(canvas);
      starryTex.colorSpace=T.NoColorSpace;
      starryTex.wrapS=T.RepeatWrapping;
      starryTex.wrapT=T.ClampToEdgeWrapping;
      starryTex.generateMipmaps=false;
      starryTex.minFilter=T.LinearFilter;
      starryTex.magFilter=T.LinearFilter;
      starryTex.needsUpdate=true;
      u.starryMap.value.dispose();
      u.starryMap.value=starryTex;
    }
    u.nightFog.value.set(p.fog).convertLinearToSRGB();
    // 晴空时段单独用广场调色：首页画布的浅青地平线在三维全景里占比太大，会显得刺眼。
    // 用更沉的天蓝、米白而非纯白的云顶和蓝紫云影，走吉卜力式的冷暖对比。
    const day=i===0;
    const colors={
      edge:day?'#86c9e4':p.sky[2],topColor:day?'#2b88d2':p.sky[0],
      cloudTop:day?'#fbf4e6':p.cloud[0],cloudBase:day?'#c4dcef':p.cloud[i?2:1],
      cloudShade:day?'#8fa9cc':i===1?'#9c6a8e':'#102145'
    };
    for(const [key,hex] of Object.entries(colors))u[key].value.set(hex).convertLinearToSRGB();
    u.haloGain.value=[.42,1,.38][i];
    u.cloudAlpha.value=[.86,1,.46][i];
    u.warmBand.value=[.07,0,0][i];
    // 落日、星夜保持原有云色，只给晴天加云影层次。
    u.shadeMix.value=[.62,0,0][i];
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
    // 立体云堤只环绕在站点与高架铁轨外侧（r>=64），中央与桥下留给清澈流动的云海星湖，避免云球戳破湖面。
    for(const rad of [66,94]){
      const d=rad+r()*14;
      const c=i%4?0xfff9f1:0xffe9db;
      s.orb(c,d*Math.cos(a),-8.8-r()*2.5,d*Math.sin(a),8+r()*10,3.6+r()*3.2,8+r()*7);
      s.orb(0xfff9f0,(d+5)*Math.cos(a),-8.4+r()*1.2,(d+4)*Math.sin(a),5.5+r()*5,2.8+r()*2.8,6.5);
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
      // 天文台观测缝与塔顶航标微光，远景更有细节辨识度
      s.box(0xffea9a,x,y+2.6*k,z+2.92*k,.9*k,1.2*k,.12*k,null,true);
      s.orb(0xff6b52,x+3.6*k,y+7.6*k,z,.24*k,.24*k,.24*k,true);
    }else{
      mill(scene,x,y,z,k,updates);
      // 风车岛补缀一间守塔小屋和几株小冷杉，打破空荡圆盘感
      s.box(0xe6be8a,x-2.4*k,y+1.45*k,z+1.8*k,2.2*k,1.6*k,1.8*k);
      s.cone(0x225a6b,x-2.4*k,y+2.75*k,z+1.8*k,1.7*k,1.4*k);
      s.box(0xffdf88,x-2.4*k,y+1.4*k,z+2.72*k,.65*k,.65*k,.08*k,null,true);
      for(let p=0;p<3;p++){
        const pa=p*2.1+.6,tx=x+Math.cos(pa)*3.8*k,tz=z+Math.sin(pa)*3.8*k;
        s.tube(0x6d4235,tx,y+1.2*k,tz,.18*k,1.2*k);
        s.cone(p%2?0x266d58:0x3f8863,tx,y+2.6*k,tz,1.05*k,2.6*k);
      }
    }
  }
  s.finish();
  // 四只不同配色的热气球，吊篮上方增加暖色燃烧器火光，夜晚漂浮时更具故事感。
  const balloonSpecs=[
    [-15,12,-27,0xe25c35,0xffdea0],
    [26,19,-44,0x278e91,0xffe8a8],
    [-37,16,33,0xe59b32,0xfff2cc],
    [15,18,52,0x3d66a8,0xffc974],
  ];
  for(const [idx,[x,y,z,mainCol,bandCol]] of balloonSpecs.entries()){
    const b=new Shapes(scene);
    b.orb(mainCol,0,0,0,2.35,2.82,2.35);
    b.tube(bandCol,0,.15,0,2.39,.72);
    b.tube(0x1f3d52,0,-.72,0,2.18,.24);
    b.orb(0xffcf64,0,-2.72,0,.28,.34,.28,true);
    b.box(0x975a30,0,-3.9,0,1.1,.8,1.1);
    b.box(0xd99b52,0,-3.48,0,1.18,.12,1.18);
    for(const k of [-1,1])for(const m of [-1,1])b.beam(0x573a2a,[k*.9,-2.1,m*.45],[.45*k,-3.6,m*.45],.038);
    const balloon=b.finish();
    updates.push(t=>balloon.position.set(x+Math.sin(t*.11+idx*1.6)*2.1,y+.75*Math.cos(t*.28+idx),z));
  }
}

