import {readFile,writeFile} from 'node:fs/promises';
import {Quaternion,Euler,Vector3} from 'three';

// 离线提取 BVH。只发布骨点坐标，源文件、设备标识和工作目录不会进入网页。
const bvh=await readFile(process.argv[2],'utf8');
const [header,body]=bvh.split(/\bMOTION\b/);
const names=[],parents=[],stack=[];
let current=-1;
for(const raw of header.split(/\r?\n/)){
  const line=raw.trim();
  if(/^(ROOT|JOINT) /.test(line)){
    parents.push(stack.at(-1)??-1);names.push(line.split(' ')[1]);current=names.length-1;
  }else if(line==='End Site')current=-1;
  else if(line==='{')stack.push(current);
  else if(line==='}')stack.pop();
  else if(line.startsWith('CHANNELS')&&!line.endsWith('6 Xposition Yposition Zposition Zrotation Xrotation Yrotation')){
    throw new Error('输入文件的通道顺序变化，需检查欧拉角顺序');
  }else if(line.startsWith('OFFSET')&&stack.at(-1)>=0&&line.split(/\s+/).slice(1).some(Number)){
    throw new Error('此导出器只接受位移写在逐帧通道的记录');
  }
}
const [count,step,...rows]=body.trim().split(/\r?\n/);
const frames=Number(count.split(':')[1]),seconds=Number(step.split(':')[1]);
if(frames!==rows.length||!seconds)throw new Error('帧数或采样间隔不正确');
const keep=[0,1,2,3,6,7,9,10,11,13,14,15,16,17,18,19];
// 多个录制共用同一套绑定，必须先确认拓扑，防止关节数相同但左右肢体顺序不同。
const expected=['Hips','Spine','Chest','UpperChest','Neck','Head',
  ...['Left','Right'].flatMap(side=>['Shoulder','UpperArm','LowerArm','Hand'].map(part=>side+part)),
  ...['Left','Right'].flatMap(side=>['UpperLeg','LowerLeg','Foot'].map(part=>side+part))];
if(names.join()!==expected.join()||parents.join()!=='-1,0,1,2,3,4,3,6,7,8,3,10,11,12,0,14,15,0,17,18'){
  throw new Error('请使用相同骨架的 WS63 录制，避免错配关节');
}
const buffer=Buffer.alloc(frames*keep.length*6);
let offset=0;
for(const row of rows){
  const channels=row.trim().split(/\s+/).map(Number),positions=[],rotations=[];
  if(channels.length!==names.length*6||!channels.every(Number.isFinite))throw new Error('关节通道数不符');
  // 先用父级世界旋转转换子节点偏移，再累乘本地旋转，不能直接连接局部坐标。
  for(const [i,parent] of parents.entries()){
    const [x,y,z,rz,rx,ry]=channels.slice(i*6,i*6+6),k=Math.PI/180;
    const pos=new Vector3(x,y,z),q=new Quaternion().setFromEuler(new Euler(rx*k,ry*k,rz*k,'ZXY'));
    if(parent>=0){pos.applyQuaternion(rotations[parent]).add(positions[parent]);q.premultiply(rotations[parent])}
    positions.push(pos);rotations.push(q);
  }
  // 量化成毫米，误差小于 0.5 mm。重合的颈、头、肘等占位关节不重复存储。
  for(const i of keep)for(const v of positions[i].toArray()){buffer.writeInt16LE(Math.round(v*1000),offset);offset+=2}
}
const clip={frames,seconds,joints:keep.map(i=>names[i]),points:buffer.toString('base64')};
// 新实录可指定单独的输出文件，保留最初一段的默认路径。
await writeFile(process.argv[3]??'src/missions/clip.json',JSON.stringify(clip));
console.log(frames,seconds,clip.joints);
