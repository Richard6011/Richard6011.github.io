// 三个机位都以车头为锚点。用方位角和水平距离插值，快速连点切换也不会穿过车厢。
export const shots=[
  {name:'弯道跟车',angle:.73,lift:.195,distance:11.5,bank:-.028},
  {name:'贴轨追光',angle:.36,lift:.008,distance:10.4,bank:.044},
  {name:'云端俯瞰',angle:1.04,lift:.64,distance:15.4,bank:-.09}
];

export function coverCamera(camera){
  const pose={...shots[0]};
  let index=0,x=0,y=0;
  return {
    next(){
      index=(index+1)%shots.length;
      return shots[index].name;
    },
    update(dt,time,mx,my,calm){
      // 指针和机位分别平滑，切机位有推拉感，微调方向时不必等整段动画结束。
      const follow=calm?1:1-Math.exp(-dt/.068);
      x+=((calm?0:mx)-x)*follow;
      y+=((calm?0:my)-y)*follow;
      const k=calm?1:1-Math.exp(-dt*6);
      for(const key of ['angle','lift','distance','bank'])pose[key]+=(shots[index][key]-pose[key])*k;
      const ratio=camera.aspect;
      // 竖屏按画面宽度退后，保持车头和两盏灯在取景框内。
      const distance=pose.distance*(ratio<=1?Math.max(1.33,.83/ratio):Math.max(1,1.56/ratio));
      const angle=pose.angle+x*.35+(calm?0:.034*Math.sin(time*.28));
      const lift=pose.lift+y*.17+(calm?0:.007*Math.sin(time*1.21));
      camera.position.set(Math.sin(angle)*distance,1.97+distance*lift,4.65+Math.cos(angle)*distance);
      camera.lookAt(0,1.97,4.65);
      camera.rotateZ(pose.bank);
    }
  };
}
