import * as T from 'three';
import {cloudBanks,windTexture} from './cloud-banks.js';

// 天幕以显示色输出，直接在 sRGB 下调色。三种时段共享云形、风向、太阳轨迹和地平线，
// 切换中只混合光色和高度，避免出现两套半透明云或两个太阳。
export function skyMaterial(width){
  const placeholder=new T.DataTexture(new Uint8Array([8,18,42,255]),1,1);
  placeholder.needsUpdate=true;
  return new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false,
    uniforms:{
      time:{value:0},periods:{value:new T.Vector3()},paint:{value:placeholder},
      banks:{value:cloudBanks(width)},wind:{value:windTexture()}
    },
    // 只使用相机旋转，固定到远裁面。航拍和乘车在场景更新后移动相机也不会造成天空滞后一帧。
    vertexShader:`varying vec3 dir;
      void main(){
        dir=position;
        vec4 clip=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position=clip.xyww;
      }`,
    fragmentShader:`varying vec3 dir;
      uniform sampler2D banks,wind,paint;
      uniform float time;
      uniform vec3 periods;
      const float TAU=6.283185307;
      vec3 palette(vec3 day,vec3 dusk,vec3 night){
        return mat3(day,dusk,night)*periods;
      }
      // 四层整数频率噪声，跨经度边界仍然连续。大形漂移慢，小尺度只负责打破规则圆弧。
      vec2 turbulence(vec2 p){
        return texture2D(wind,p).rg*.52+texture2D(wind,p*3.).rg*.26
          +texture2D(wind,p*8.).rg*.14+texture2D(wind,p*19.).rg*.08-.5;
      }
      // 用极射赤面投影排布星点，天顶没有经线汇聚的拉丝。按屏幕像素宽度对细星抗锯齿。
      float stars(vec2 p){
        vec2 cell=floor(p);
        vec3 q=fract(cell.xyx*vec3(.1031,.1030,.0973));
        q+=dot(q,q.yzx+33.33);
        vec3 seed=fract((q.xxy+q.yzz)*q.zyx);
        vec2 delta=fract(p)-.15-.7*seed.xy;
        float px=max(.012,length(fwidth(p))*.52);
        float bright=smoothstep(.68,1.,seed.z);
        float star=1.-smoothstep(0.,.019+1.25*px+.029*bright*bright,length(delta));
        float flicker=.82+.18*sin(time*1.4+seed.x*42.);
        return star*bright*bright*flicker;
      }
      vec3 nightSky(vec3 d,vec2 uv,vec3 sky){
        // 将旧油画月牙旋到北偏东，保留低对比度的底纹，把夜景的高光留给月牙和星点。
        float u=uv.x+.076;
        float v=uv.y+.062;
        vec3 brush=texture2D(paint,vec2(u,v)).rgb;
        float moon=distance(d,normalize(vec3(.088,.564,-1.)));
        float warm=smoothstep(.08,.36,brush.r-brush.b);
        vec2 plane=d.xz/(1.+max(0.,d.y));
        float specks=stars(plane*66.)*.94+stars(plane*137.+13.)*.47;
        // 斜穿天顶的星带随世界方向采样，与云层分开，转头或风吹时星星不会随云滑动。
        vec2 dust=turbulence(plane*.18);
        float band=dot(d,vec3(.49,.76,.43))+.24*dust.x;
        float haze=exp(-band*band*23.)*(.53+dust.y);
        vec3 col=sky+vec3(.13,.16,.32)*haze;
        // 用两个球面圆盘相减细化油画月牙。即使手机使用半分辨率底图，轮廓也能按像素平滑。
        float cut=distance(d,normalize(vec3(.063,.574,-1.)));
        float crescent=(1.-smoothstep(.043,.046,moon))*smoothstep(.039,.042,cut);
        col+=brush*(.24+warm*.84)*smoothstep(.055,.082,moon)+vec3(.99,.77,.46)*exp(-moon*14.)*.46;
        col+=vec3(.91,.93,1.)*specks*(.76+.9*haze);
        col=mix(col,vec3(1.,.941,.77),crescent*smoothstep(.45,.85,periods.z));
        return mix(sky,col,smoothstep(.025,.24,d.y)*(1.-smoothstep(.97,1.,d.y)))+
          vec3(.91,.93,1.)*specks*smoothstep(.97,1.,d.y);
      }
      void main(){
        vec3 d=normalize(dir);
        float h=max(d.y,0.);
        vec2 uv=vec2(atan(d.x,-d.z)/TAU+.5,asin(clamp(d.y,-1.,1.))*2./TAU+.5);
        vec3 edge=palette(vec3(.91,.92,.98),vec3(1.,.73,.46),vec3(.26,.31,.53));
        vec3 mid=palette(vec3(.35,.69,.97),vec3(.97,.42,.43),vec3(.075,.15,.34));
        vec3 top=palette(vec3(.055,.29,.72),vec3(.21,.17,.51),vec3(.012,.024,.092));
        vec3 sky=mix(edge,mid,smoothstep(.0,.32,h));
        sky=mix(sky,top,smoothstep(.18,.82,h));
        if(periods.z>0.)sky=mix(sky,nightSky(d,uv,sky),periods.z);

        float sunHeight=.356+.254*periods.x;
        vec3 sun=normalize(vec3(.105,sunHeight,-1.));
        float r=distance(d,sun);
        float day=1.-periods.z;
        float halo=exp(-r*3.8);
        // 薄云与低空积云速度不同，前者沿穹顶投影，后者沿地平线移动。
        vec2 high=d.xz/(.32+h)*vec2(.039,.13)+vec2(time*.00029,0.);
        float silk=smoothstep(.035,.29,turbulence(high).x)*smoothstep(.12,.36,h);
        sky=mix(sky,vec3(1.,.86,.78),silk*.34*day);
        sky=mix(sky,vec3(1.,.83,.49),halo*(.38*periods.x+.96*periods.y));
        sky+=vec3(1.,.82,.54)*(.47*exp(-r*13.)+.29*exp(-r*32.))*day;
        float size=.034+periods.y*.013;
        float disk=1.-smoothstep(size-.0015,size+.0015,r);
        // 日轮先淡出，月牙随后显现，避免夜转晴时重叠成双重轮廓。
        sky=mix(sky,vec3(1.,1.,.91),disk*smoothstep(.55,.95,day));

        vec2 drift=vec2(time*.00046,0.);
        vec2 flow=turbulence(vec2(uv.x,(uv.y-.5)*.5)+drift*1.25);
        vec2 coord=vec2(uv.x,(uv.y-.5)*4.)+drift+flow*vec2(.013,.062);
        vec4 cloud=texture2D(banks,coord);
        float light=clamp(cloud.r+.27*flow.x,0.,1.);
        vec3 shadow=palette(vec3(.52,.67,.89),vec3(.31,.21,.48),vec3(.042,.077,.18));
        vec3 body=palette(vec3(.87,.92,1.),vec3(.79,.36,.49),vec3(.088,.14,.29));
        vec3 crest=palette(vec3(1.,.99,.95),vec3(1.,.77,.49),vec3(.24,.32,.55));
        vec3 color=mix(shadow,body,smoothstep(.05,.64,light));
        color=mix(color,crest,smoothstep(.52,.96,light));
        color=mix(color,vec3(1.,.79,.55),halo*day*.48);
        float opacity=cloud.a*smoothstep(.01,.13,h)*(1.-.4*periods.z);
        sky=mix(sky,color,opacity);
        vec3 fog=palette(vec3(.65,.8,.96),vec3(.94,.58,.48),vec3(.065,.11,.22));
        sky=mix(fog,sky,smoothstep(-.085,.14,d.y));
        // 亚像素抖动消除深蓝渐变的 8 位色阶断带。
        float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
        gl_FragColor=vec4(sky+(grain-.5)/255.,1.);
      }`
  });
}
