import * as T from 'three';
import { random } from './shapes.js';
import { rail } from './transit.js';

// 用轻量程序化等距柱状天空图烘焙 PMREM 环境反射，避免外链 HDR，离线双击也可获得金属高光。
function buildEnvTexture(renderer, period) {
  const palettes = [
    ['#1b6ec2', '#52b8ea', '#cfefff', '#fff5d6', '#7ba4bd'],
    ['#3d3578', '#b86ea6', '#ff9d74', '#ffdf9e', '#6f506e'],
    ['#050e2e', '#122860', '#234a8a', '#6cc8e8', '#152544'],
  ];
  const [zenith, mid, horizon, sunCol, ground] = palettes[period];
  const c = document.createElement('canvas');
  c.width = 256; c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 128);
  g.addColorStop(0, zenith);
  g.addColorStop(.32, mid);
  g.addColorStop(.52, horizon);
  g.addColorStop(.68, ground);
  g.addColorStop(1, ground);
  ctx.fillStyle = g; ctx.fillRect(0, 0, 256, 128);
  // 与天幕主光源一致的反射高光斑，使黄铜与钢结构在转动视角时呈现自然高光过渡。
  const sx = 148, sy = period === 1 ? 54 : 40;
  const glow = ctx.createRadialGradient(sx, sy, 2, sx, sy, 36);
  glow.addColorStop(0, sunCol);
  glow.addColorStop(.35, sunCol + '66');
  glow.addColorStop(1, sunCol + '00');
  ctx.fillStyle = glow; ctx.fillRect(0, 0, 256, 128);

  const tex = new T.CanvasTexture(c);
  tex.mapping = T.EquirectangularReflectionMapping;
  tex.colorSpace = T.SRGBColorSpace;
  const pmrem = new T.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const target = pmrem.fromEquirectangular(tex);
  tex.dispose();
  pmrem.dispose();
  return target.texture;
}

// 柔边多层云团贴图：用于桥下漂浮的薄云雾，消除纯多面体云球的硬边塑料感。
function softCloudTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const ctx = c.getContext('2d');
  const blobs = [
    [128, 128, 96, .42], [86, 134, 68, .36], [170, 132, 70, .34],
    [116, 102, 62, .32], [150, 108, 56, .28], [128, 146, 78, .26],
  ];
  for (const [x, y, r, a] of blobs) {
    const g = ctx.createRadialGradient(x, y, r * .1, x, y, r);
    g.addColorStop(0, `rgba(255,255,255,${a})`);
    g.addColorStop(.55, `rgba(255,255,255,${a * .45})`);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }
  const tex = new T.CanvasTexture(c);
  tex.colorSpace = T.SRGBColorSpace;
  return tex;
}

// 路灯在地面的柔和暖光池。单个 InstancedMesh 覆盖全部路灯，避免大量动态点光源拖慢移动端。
function createLampPools(scene, texture, lamps) {
  const count = Math.floor(lamps.length / 3);
  if (!count) return { visible: false, material: { opacity: 0 } };
  const geo = new T.PlaneGeometry(1, 1);
  geo.rotateX(-Math.PI / 2);
  const mat = new T.MeshBasicMaterial({
    map: texture, color: 0xffc66e, transparent: true, opacity: .45,
    blending: T.AdditiveBlending, depthWrite: false,
  });
  const mesh = new T.InstancedMesh(geo, mat, count);
  const dummy = new T.Object3D();
  for (let i = 0; i < count; i++) {
    const x = lamps[i * 3], h = lamps[i * 3 + 1], z = lamps[i * 3 + 2];
    const span = 5.4 + h * .45;
    dummy.position.set(x, .032, z);
    dummy.scale.set(span, 1, span);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  }
  mesh.instanceMatrix.needsUpdate = true;
  mesh.renderOrder = 1;
  scene.add(mesh);
  return mesh;
}

// 两层缓慢流转的半透明柔边云雾带 + 下方波光粼粼的云海星湖，让桥下和航拍俯视极具通透层次。
function createCloudMist(scene, updates) {
  const rand = random(9041);
  const tex = softCloudTexture();
  const group = new T.Group();
  scene.add(group);
  const mat = new T.MeshBasicMaterial({
    map: tex, color: 0xfff8ef, transparent: true, opacity: .36,
    depthWrite: false, side: T.DoubleSide,
  });
  // 云雾主要环绕外围与浮岛边缘，中央扇形留出视野让下方波光星湖与浮空花岛交相辉映。
  const count = 56;
  const geo = new T.PlaneGeometry(1, 1);
  geo.rotateX(-Math.PI / 2);
  const mesh = new T.InstancedMesh(geo, mat, count);
  const records = [];
  const dummy = new T.Object3D();
  for (let i = 0; i < count; i++) {
    const ring = i < 20 ? 44 + rand() * 24 : 68 + rand() * 58;
    const angle = (i / count) * Math.PI * 2 + rand() * .35;
    const y = -5.8 - rand() * 4.5;
    const sx = 20 + rand() * 24;
    const sz = sx * (.68 + rand() * .42);
    const speed = (.0045 + rand() * .0055) * (i % 2 ? 1 : -1);
    const phase = rand() * Math.PI * 2;
    records.push({ ring, angle, y, sx, sz, speed, phase, rot: rand() * Math.PI * 2 });
    dummy.position.set(Math.cos(angle) * ring, y, Math.sin(angle) * ring);
    dummy.rotation.set(0, records[i].rot, 0);
    dummy.scale.set(sx, 1, sz);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  }
  mesh.instanceMatrix.needsUpdate = true;
  mesh.frustumCulled = false;
  group.add(mesh);

  // 桥下云海星湖：细密波纹与太阳/月光反射高光带，在低头过桥与航拍俯瞰时呈现流动水光。
  const lakeUniforms = {
    time: { value: 0 },
    deepCol: { value: new T.Color(0x0c344d) },
    shallowCol: { value: new T.Color(0x1f718d) },
    glintCol: { value: new T.Color(0xffe9b5) },
  };
  const lake = new T.Mesh(
    new T.CircleGeometry(155, 72),
    new T.ShaderMaterial({
      uniforms: lakeUniforms,
      vertexShader: `varying vec2 vWorld;
        void main(){
          vec4 wp=modelMatrix*vec4(position,1.);
          vWorld=wp.xz;
          gl_Position=projectionMatrix*viewMatrix*wp;
        }`,
      fragmentShader: `varying vec2 vWorld;
        uniform float time;
        uniform vec3 deepCol, shallowCol, glintCol;
        void main(){
          float r=length(vWorld);
          float w1=sin(vWorld.x*.62+time*1.35+sin(vWorld.y*.28+time*.7));
          float w2=cos(vWorld.y*.54-time*1.12+sin(vWorld.x*.24-time*.5));
          float ripple=(w1+w2)*.5;
          vec3 col=mix(shallowCol,deepCol,smoothstep(18.,115.,r));
          // 柔和鳞光与朝向北侧日/月方向的波光道
          float sparkle=smoothstep(.58,.96,ripple)*.28;
          float moonPath=exp(-pow(vWorld.x*.032,2.))*smoothstep(30.,-75.,vWorld.y);
          col+=glintCol*(sparkle*(.65+moonPath*1.9)+moonPath*.16);
          float fade=1.-smoothstep(105.,152.,r);
          gl_FragColor=vec4(col,fade*.92);
        }`,
      transparent: true,
      depthWrite: false,
    }),
  );
  lake.rotation.x = -Math.PI / 2;
  lake.position.y = -4.2;
  scene.add(lake);

  updates.push(t => {
    lakeUniforms.time.value = t;
    for (let i = 0; i < count; i++) {
      const r = records[i];
      const a = r.angle + t * r.speed;
      dummy.position.set(Math.cos(a) * r.ring, r.y + Math.sin(t * .38 + r.phase) * .55, Math.sin(a) * r.ring);
      dummy.rotation.set(0, r.rot + t * r.speed * .6, 0);
      dummy.scale.set(r.sx, 1, r.sz);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });
  return { mat, lakeUniforms };
}

// 晴空与落日时在广场上空盘旋的白鸥群，使用双翼自定义三角面并单批实例化，极省性能。
function createBirds(scene, updates) {
  const rand = random(3117);
  const count = 16;
  const wingGeo = new T.BufferGeometry();
  // 单侧翅膀几何体（由左右对称两片 InstancedMesh 同步拍打）
  wingGeo.setAttribute('position', new T.Float32BufferAttribute([
    0, 0, .14,   .62, .05, -.04,   .18, 0, -.18,
    .62, .05, -.04,  1.12, -.02, -.14,   .18, 0, -.18,
  ], 3));
  wingGeo.computeVertexNormals();
  const mat = new T.MeshStandardMaterial({
    color: 0xfffaf0, emissive: 0xfff0d4, emissiveIntensity: .22,
    roughness: .65, side: T.DoubleSide,
  });
  const group = new T.Group();
  scene.add(group);
  const left = new T.InstancedMesh(wingGeo, mat, count);
  const right = new T.InstancedMesh(wingGeo, mat, count);
  left.frustumCulled = right.frustumCulled = false;
  group.add(left, right);

  const birds = Array.from({ length: count }, (_, i) => ({
    radius: 26 + rand() * 34,
    y: 17 + rand() * 14,
    angle: (i / count) * Math.PI * 2 + rand() * .4,
    speed: .09 + rand() * .055,
    flap: 4.8 + rand() * 2.2,
    phase: rand() * Math.PI * 2,
    scale: .72 + rand() * .45,
  }));
  const dummy = new T.Object3D();
  updates.push(t => {
    if (!group.visible) return;
    for (let i = 0; i < count; i++) {
      const b = birds[i];
      const a = b.angle + t * b.speed;
      const x = Math.sin(a) * b.radius;
      const z = Math.cos(a) * b.radius;
      const y = b.y + Math.sin(t * .7 + b.phase) * 1.1;
      const yaw = a + Math.PI / 2;
      const flap = Math.sin(t * b.flap + b.phase) * .48;

      dummy.position.set(x, y, z);
      dummy.rotation.set(0, yaw, flap);
      dummy.scale.set(b.scale, b.scale, b.scale);
      dummy.updateMatrix();
      right.setMatrixAt(i, dummy.matrix);

      dummy.rotation.set(0, yaw, -flap);
      dummy.scale.set(-b.scale, b.scale, b.scale);
      dummy.updateMatrix();
      left.setMatrixAt(i, dummy.matrix);
    }
    left.instanceMatrix.needsUpdate = right.instanceMatrix.needsUpdate = true;
  });
  return group;
}

// 落日与星夜缓缓升空的温暖孔明灯（天灯），填补外围夜空留白并增添节日诗意。
function createLanterns(scene, updates, texture) {
  const rand = random(5821);
  const count = 26;
  const group = new T.Group();
  scene.add(group);
  const bodyMat = new T.MeshBasicMaterial({ color: 0xffb357, transparent: true, opacity: .9 });
  const mesh = new T.InstancedMesh(new T.CylinderGeometry(.24, .18, .54, 8), bodyMat, count);
  mesh.frustumCulled = false;
  group.add(mesh);

  const glowPos = new Float32Array(count * 3);
  const glowGeo = new T.BufferGeometry();
  glowGeo.setAttribute('position', new T.BufferAttribute(glowPos, 3));
  const glowMat = new T.PointsMaterial({
    map: texture, color: 0xffbe5c, size: 3.1,
    transparent: true, opacity: .72, blending: T.AdditiveBlending, depthWrite: false,
  });
  const glows = new T.Points(glowGeo, glowMat);
  glows.frustumCulled = false;
  group.add(glows);

  const items = Array.from({ length: count }, (_, i) => ({
    // 一半天灯靠近广场与环廊之间中景空域，站在广场抬头即可清晰看到暖灯缓缓升空
    radius: i < 12 ? 22 + rand() * 20 : 42 + rand() * 36,
    angle: (i / count) * Math.PI * 2 + rand() * .35,
    y0: 5 + rand() * 24,
    rise: .52 + rand() * .48,
    sway: rand() * Math.PI * 2,
    scale: .92 + rand() * .52,
  }));
  const dummy = new T.Object3D();
  updates.push(t => {
    if (!group.visible) return;
    for (let i = 0; i < count; i++) {
      const it = items[i];
      const h = (it.y0 + t * it.rise) % 38 + 3;
      const a = it.angle + Math.sin(t * .22 + it.sway) * .06;
      const x = Math.sin(a) * it.radius;
      const z = Math.cos(a) * it.radius;
      dummy.position.set(x, h, z);
      dummy.rotation.set(Math.sin(t * .9 + it.sway) * .08, a, Math.cos(t * .8 + it.sway) * .08);
      dummy.scale.setScalar(it.scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      glowPos[i * 3] = x; glowPos[i * 3 + 1] = h - .05; glowPos[i * 3 + 2] = z;
    }
    mesh.instanceMatrix.needsUpdate = true;
    glowGeo.attributes.position.needsUpdate = true;
  });
  return { group, bodyMat, glowMat };
}

// 星夜流星：4 条错峰划过天穹的渐变光痕，仅在星夜模式且非无障碍静止时出现。
function createShootingStars(scene, updates) {
  const rand = random(7741);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const group = new T.Group();
  scene.add(group);
  const streaks = [];
  for (let i = 0; i < 4; i++) {
    const geo = new T.BufferGeometry();
    const pos = new Float32Array(6);
    const col = new Float32Array([1, 1, .95, .25, .62, 1]);
    geo.setAttribute('position', new T.BufferAttribute(pos, 3));
    geo.setAttribute('color', new T.BufferAttribute(col, 3));
    const mat = new T.LineBasicMaterial({
      vertexColors: true, transparent: true, opacity: 0,
      blending: T.AdditiveBlending, depthWrite: false, fog: false,
    });
    const line = new T.Line(geo, mat);
    line.frustumCulled = false;
    group.add(line);
    const azimuth = i * Math.PI * .5 + .4 + rand() * .4;
    const elev = 46 + rand() * 24;
    const dist = 132;
    const start = new T.Vector3(Math.sin(azimuth) * dist, elev, Math.cos(azimuth) * dist);
    const tangent = new T.Vector3(Math.cos(azimuth), -.38 - rand() * .18, -Math.sin(azimuth)).normalize();
    streaks.push({ line, pos, mat, start, tangent, period: 6.4 + i * 2.1, offset: i * 1.9 + .8 });
  }
  updates.push(t => {
    if (!group.visible || reduce.matches) {
      for (const s of streaks) s.line.visible = false;
      return;
    }
    for (const s of streaks) {
      const age = (t + s.offset) % s.period;
      const active = age < .85;
      s.line.visible = active;
      if (!active) continue;
      const u = age / .85;
      const head = u * 48;
      const tail = Math.max(0, head - 13 * Math.sin(u * Math.PI));
      s.pos[0] = s.start.x + s.tangent.x * head;
      s.pos[1] = s.start.y + s.tangent.y * head;
      s.pos[2] = s.start.z + s.tangent.z * head;
      s.pos[3] = s.start.x + s.tangent.x * tail;
      s.pos[4] = s.start.y + s.tangent.y * tail;
      s.pos[5] = s.start.z + s.tangent.z * tail;
      s.line.geometry.attributes.position.needsUpdate = true;
      s.mat.opacity = Math.sin(u * Math.PI) * .92;
    }
  });
  return group;
}

// 列车车头柔边体积光锥 + 车尾流光星尘尾迹，使「云海列车」在夜景和鸟瞰中成为绝对视觉焦点。
function createTrainEffects(scene, updates, texture) {
  const group = new T.Group();
  scene.add(group);

  // 使用纵向与边缘双重淡出着色器，避免俯视或侧看时出现生硬的半透明几何圆锥边界。
  const coneGeo = new T.ConeGeometry(2.1, 13.5, 16, 1, true);
  coneGeo.rotateZ(Math.PI / 2);
  coneGeo.translate(6.75, 0, 0);
  const coneMat = new T.ShaderMaterial({
    uniforms: {
      color: { value: new T.Color(0xffe198) },
      opacity: { value: .26 },
    },
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    side: T.DoubleSide,
    vertexShader: `varying vec2 vUv; varying vec3 vNormal; varying vec3 vView;
      void main(){
        vUv=uv;
        vec4 mv=modelViewMatrix*vec4(position,1.);
        vNormal=normalize(normalMatrix*normal);
        vView=normalize(-mv.xyz);
        gl_Position=projectionMatrix*mv;
      }`,
    fragmentShader: `uniform vec3 color; uniform float opacity;
      varying vec2 vUv; varying vec3 vNormal; varying vec3 vView;
      void main(){
        float along=pow(clamp(vUv.y,0.,1.),1.65);
        float tip=smoothstep(1.,.86,vUv.y);
        float edge=pow(abs(dot(normalize(vNormal),normalize(vView))),1.35);
        float a=along*tip*edge*opacity;
        gl_FragColor=vec4(color,a);
      }`,
  });
  const headGlowMat = new T.SpriteMaterial({
    map: texture, color: 0xffeb9c, transparent: true, opacity: .88,
    blending: T.AdditiveBlending, depthWrite: false,
  });

  function makeHead(color) {
    const holder = new T.Group();
    const cone = new T.Mesh(coneGeo, coneMat);
    cone.position.set(4.15, 1.05, 0);
    holder.add(cone);
    const sprite = new T.Sprite(headGlowMat.clone());
    sprite.material.color.set(color);
    sprite.position.set(4.45, 1.12, 0);
    sprite.scale.set(6.2, 6.2, 1);
    holder.add(sprite);
    group.add(holder);
    return holder;
  }
  const amberHead = makeHead(0xffe194);
  const blueHead = makeHead(0x8ff5ff);

  // 两列列车拖出的星尘尾迹粒子（复用同一 Points 绘制批次）
  const perTrain = 96, total = perTrain * 2;
  const pos = new Float32Array(total * 3);
  const col = new Float32Array(total * 3);
  const cAmber = new T.Color(0xffd275), cBlue = new T.Color(0x80f2ff);
  for (let i = 0; i < perTrain; i++) {
    const fade = Math.pow(1 - i / perTrain, 1.15);
    col[i * 3] = cAmber.r * fade; col[i * 3 + 1] = cAmber.g * fade; col[i * 3 + 2] = cAmber.b * fade;
    const j = i + perTrain;
    col[j * 3] = cBlue.r * fade; col[j * 3 + 1] = cBlue.g * fade; col[j * 3 + 2] = cBlue.b * fade;
  }
  const trailGeo = new T.BufferGeometry();
  trailGeo.setAttribute('position', new T.BufferAttribute(pos, 3));
  trailGeo.setAttribute('color', new T.BufferAttribute(col, 3));
  const trailMat = new T.PointsMaterial({
    map: texture, size: 1.95, vertexColors: true,
    transparent: true, opacity: .88, blending: T.AdditiveBlending, depthWrite: false,
  });
  const trail = new T.Points(trailGeo, trailMat);
  trail.frustumCulled = false;
  scene.add(trail);

  const { radius, level, gap } = rail;
  updates.push(t => {
    const a1 = rail.angle(t);
    const a2 = .24 + t * .119;
    amberHead.position.set(Math.sin(a1) * radius, level, Math.cos(a1) * radius);
    amberHead.rotation.y = a1;
    blueHead.position.set(Math.sin(a2) * radius, level, Math.cos(a2) * radius);
    blueHead.rotation.y = a2;

    // 尾迹从末节车厢后方沿轨道向后柔和散开并轻微漂浮
    const tails = [
      [a1 - gap * 7.6, 0],
      [a2 - gap * 5.6, perTrain],
    ];
    for (const [tailAngle, offset] of tails) {
      for (let i = 0; i < perTrain; i++) {
        const u = i / perTrain;
        const a = tailAngle - u * .62;
        const spread = u * 2.15;
        const r = radius + Math.sin(i * 2.1 + t * 2.4) * spread;
        const y = level + 1.15 + Math.cos(i * 1.7 + t * 2) * spread * .55 + u * 1.05;
        const idx = (offset + i) * 3;
        pos[idx] = Math.sin(a) * r;
        pos[idx + 1] = y;
        pos[idx + 2] = Math.cos(a) * r;
      }
    }
    trailGeo.attributes.position.needsUpdate = true;
  });
  return { group, coneMat, trailMat };
}

// 广场与环廊近景漂浮萤火微光，为低视角漫步补足灵动的前景层次。
function createFireflies(scene, updates, texture) {
  const rand = random(6427);
  const count = 58;
  const pos = new Float32Array(count * 3);
  const seeds = Array.from({ length: count }, (_, i) => {
    const inRing = i >= 34;
    return {
      radius: inRing ? 35.5 + rand() * 4.8 : 4.5 + rand() * 15.2,
      angle: rand() * Math.PI * 2,
      y: .85 + rand() * 3.1,
      speed: (.08 + rand() * .16) * (i % 2 ? 1 : -1),
      phase: rand() * Math.PI * 2,
    };
  });
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.BufferAttribute(pos, 3));
  const mat = new T.PointsMaterial({
    map: texture, color: 0xffe28a, size: .72,
    transparent: true, opacity: .82, blending: T.AdditiveBlending, depthWrite: false,
  });
  const pts = new T.Points(geo, mat);
  pts.frustumCulled = false;
  scene.add(pts);
  updates.push(t => {
    if (!pts.visible) return;
    for (let i = 0; i < count; i++) {
      const s = seeds[i];
      const a = s.angle + Math.sin(t * .35 + s.phase) * .12 + t * s.speed * .12;
      const r = s.radius + Math.cos(t * .6 + s.phase) * .65;
      pos[i * 3] = Math.sin(a) * r;
      pos[i * 3 + 1] = s.y + Math.sin(t * 1.15 + s.phase) * .48;
      pos[i * 3 + 2] = Math.cos(a) * r;
    }
    geo.attributes.position.needsUpdate = true;
    mat.opacity = .62 + .24 * Math.sin(t * 2.1);
  });
  return pts;
}

// 喷泉池面柔和上升的水雾微粒与夜间池心泛光，增强广场中景水汽层次。
function createFountainMist(scene, updates, texture) {
  const count = 28;
  const pos = new Float32Array(count * 3);
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.BufferAttribute(pos, 3));
  const mat = new T.PointsMaterial({
    map: texture, color: 0xb9f5ff, size: 1.85,
    transparent: true, opacity: .34, blending: T.AdditiveBlending, depthWrite: false,
  });
  const mist = new T.Points(geo, mat);
  mist.frustumCulled = false;
  scene.add(mist);

  const basinGlow = new T.Mesh(
    new T.PlaneGeometry(8.2, 8.2),
    new T.MeshBasicMaterial({
      map: texture, color: 0x4de6ff, transparent: true, opacity: .28,
      blending: T.AdditiveBlending, depthWrite: false,
    }),
  );
  basinGlow.rotation.x = -Math.PI / 2;
  basinGlow.position.y = .56;
  scene.add(basinGlow);

  updates.push(t => {
    for (let i = 0; i < count; i++) {
      const life = ((t * .42 + i / count) % 1);
      const a = i * 2.39996 + t * .28;
      const r = 1.55 + Math.sin(i * 4.1) * .45 + life * 1.35;
      pos[i * 3] = Math.sin(a) * r;
      pos[i * 3 + 1] = .62 + life * 2.25;
      pos[i * 3 + 2] = Math.cos(a) * r;
    }
    geo.attributes.position.needsUpdate = true;
  });
  return { mat, basinGlow };
}

export function createAtmosphere(scene, updates, texture, lamps, renderer) {
  const envCache = [null, null, null];
  const pools = createLampPools(scene, texture, lamps);
  const cloudSea = createCloudMist(scene, updates);
  const birds = createBirds(scene, updates);
  const lanterns = createLanterns(scene, updates, texture);
  const shootingStars = createShootingStars(scene, updates);
  const trainFx = createTrainEffects(scene, updates, texture);
  const fireflies = createFireflies(scene, updates, texture);
  const fountainMist = createFountainMist(scene, updates, texture);

  return period => {
    if (!envCache[period]) envCache[period] = buildEnvTexture(renderer, period);
    scene.environment = envCache[period];
    scene.environmentIntensity = [.44, .48, .36][period];

    // 地面路灯光池在落日渐亮、星夜最暖
    pools.visible = period > 0;
    pools.material.opacity = period === 1 ? .26 : .52;

    // 柔边云雾海与下方波光星湖配色
    cloudSea.mat.color.set([0xffffff, 0xffd2b8, 0x6f96cf][period]);
    cloudSea.mat.opacity = [.42, .38, .28][period];
    cloudSea.lakeUniforms.deepCol.value.set([0x145d82, 0x2c3761, 0x09243d][period]);
    cloudSea.lakeUniforms.shallowCol.value.set([0x2ea0b8, 0x7b5d7a, 0x185c78][period]);
    cloudSea.lakeUniforms.glintCol.value.set([0xfff6d2, 0xffcf88, 0x9be6ff][period]);

    // 白天/落日飞鸟，落日/星夜天灯与萤火，星夜流星
    birds.visible = period < 2;
    lanterns.group.visible = period > 0;
    lanterns.bodyMat.opacity = period === 1 ? .66 : .96;
    lanterns.glowMat.opacity = period === 1 ? .46 : .82;
    fireflies.visible = period > 0;
    shootingStars.visible = period === 2;

    // 列车柔边光锥与星尘尾迹随天色增强
    trainFx.group.visible = period > 0;
    trainFx.coneMat.uniforms.opacity.value = period === 1 ? .18 : .34;
    trainFx.trailMat.opacity = [.45, .74, .92][period];

    // 喷泉水雾与池面泛光
    fountainMist.mat.opacity = [.22, .30, .42][period];
    fountainMist.basinGlow.material.opacity = [.12, .22, .38][period];
  };
}
