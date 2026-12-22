import {gallery} from '../data.js';
import {albums,locatePhoto} from '../gallery/catalog.js';

// 面朝门厅时，局部 x 向右，z 向广场。美术、挡墙和选片共用同一套米制坐标。
export const hall={half:7.2,front:1.5,back:-5.8,door:2.94,radius:10.6};
export const tripod={x:-2.68,z:2.43,r:.59};
const print=(id,x,z,width,ratio=4/3,yaw=0)=>{
  const {album,index}=locatePhoto(id);
  return {id,title:albums[album].photos[index][1],x,y:2.08,z,width,height:width/ratio,yaw};
};
export const prints=[
  print('bridge',-4.98,hall.front+.23,2.79),
  print('robocup',4.98,hall.front+.23,2.79,384/281),
  print('maple',-4.54,hall.back+.23,2.86),
  print('bay',0,hall.back+.23,3.56),
  print('pier',4.54,hall.back+.23,2.86),
  print('glitter',-hall.half+.23,-3.74,2.54,4/3,Math.PI/2),
  print('cat',-hall.half+.23,-.46,1.73,.75,Math.PI/2),
  print('final',hall.half-.23,-3.74,2.67,384/170,-Math.PI/2),
  print('team',hall.half-.23,-.46,2.42,384/315,-Math.PI/2)
];

export function hallFloor(x,z,pad){
  const across=Math.abs(z),depth=gallery.x-x;
  if(Math.hypot(across,depth)>hall.radius-pad||across>hall.half-.34-pad||depth<hall.back+.34+pad)return Infinity;
  // 窄门框两侧是展墙，给镜头和画框一起留出余量。门外留出道路，避开花箱和相机脚架。
  if(Math.abs(depth-hall.front)<.31+pad&&across>hall.door-.21-pad)return Infinity;
  if(depth>hall.front&&depth<4+pad&&across>3.14-pad)return Infinity;
  if(Math.hypot(z-tripod.x,depth-tripod.z)<tripod.r+pad)return Infinity;
  return 0;
}

// 在画框平面上精确求交。射线可来自准星或触摸点，避免后墙抢走外立面照片的点击。
export function viewedPrint(origin,dir){
  const x=origin.z,z=gallery.x-origin.x,dx=dir.z,dz=-dir.x;
  if(Math.abs(x)>9||Math.abs(z)>11)return;
  let selected,nearest=12;
  for(const p of prints){
    const s=Math.sin(p.yaw),c=Math.cos(p.yaw),dot=dx*s+dz*c;
    if(dot>-.001)continue;
    const d=((p.x-x)*s+(p.z-z)*c)/dot;
    if(d<=0||d>=nearest||Math.abs(origin.y+d*dir.y-p.y)>p.height/2+.16)continue;
    if(Math.abs((x+d*dx-p.x)*c-(z+d*dz-p.z)*s)>p.width/2+.16)continue;
    // 视线从室外穿过门洞时需检查门柱遮挡。
    if(z>hall.front&&p.z<hall.front&&Math.abs(x+(hall.front-z)*dx/dz)>hall.door-.15)continue;
    nearest=d;selected=p;
  }
  return selected;
}
