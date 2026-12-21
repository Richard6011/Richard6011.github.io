# Levi · 云海列车

[访问主页](https://richard6011.github.io/)　·　[直接进入智慧社区](https://richard6011.github.io/#aic)

首页列车和高架桥由 Three.js 实时绘制。移动指针可以调整跟车镜头，左下角切换晴空、落日和星夜。点车身搭乘环线，或点「项目体验」直接进入智慧社区，从上方切换项目。

[首页预览](docs/preview/home.png)　·　[手机布局](docs/preview/mobile.png)　·　[广场漫游](docs/preview/plaza.png)　·　[鸟瞰](docs/preview/fly.png)

[AIC 赛台](docs/preview/field.png)　·　[车载视角](docs/preview/car.png)　·　[实拍帧分解](docs/preview/photo.png)　·　[停车区](docs/preview/bikes.png)　·　[平衡滚球](docs/preview/h.png)　·　[侦查机器人](docs/preview/robo.png)　·　[动捕剧场](docs/preview/ws63.png)

## 操作

- 在广场用 WASD 移动，鼠标转头，Shift 奔跑，空格跳跃或长按连跳。每组跳台最高处有一颗星。触屏用摇杆和跳跃键，拖动画面转头。
- 按 M 选站，F 鸟瞰，T 乘车或就近下车，R 回到广场。车厢内支持拖动看窗外。在展品前按 E 进入体验。Esc 暂停漫游或退出当前项目。
- 在赛场中拖动旋转，滚轮缩放，按 V 切换镜头。顶部「技术档案」保留比赛照片、实验和项目分工。触屏竖排时，下方操作区可以独立滚动。

## 四个项目

| 入口 | 可以动手试什么 | 数据和仿真范围 |
| --- | --- | --- |
| [智慧社区](https://richard6011.github.io/#aic) | 改禁行牌走不同路线，给灯板制造白色反光，调表针与 D 楼热区。点三维楼宇或「火点识别分解」查看视觉过程。点「扫停车区」切换车辆倒伏状态。 | 按《12智慧社区》、[国赛说明](https://github.com/Richard6011/aic/tree/main/比赛要求与文档)与项目本地 A_left、B_straight 航点搭建。物料数量、车牌和行驶时间为示例。 |
| [平衡滚球](https://richard6011.github.io/#ball) | 五种测试模式，调整反馈、指定位置或制动距离。切到车载视角观察钢球和刻度，点击实拍图测试球心标定。 | 采用[2026 电赛 H 题](https://github.com/Richard6011/2026Electronic_Design_H)的赛道尺寸、时限、标定点与折返滞回。滚动、舵机和制动为简化模型，成绩仅用于演示。 |
| [侦查机器人](https://richard6011.github.io/#robo) | 封路重算路线，给车施加横向偏移，调整前视距离比较预测轨迹。 | 使用本地 nav_topology.yaml 的路口坐标和 12 个巡逻点。根据赛道几何生成俯视中心线，浏览器计算路径与纯追踪曲率。 |
| [人体动捕](https://richard6011.github.io/#ws63) | 点击骨段，逐帧或慢放查看末端轨迹及与竖直向上的夹角。 | 从 2026 年 7 月 18 日的 BVH 实录换算出 498 帧、16 个骨点的毫米坐标。九个发光块表示所选传感部位，头部为示意。 |

### AIC 的三个观察点

1. A 线 P1 先选反光，再点「开始巡检」。模拟灯位的像素参与亮度、HSV 和八邻域连通域计算。亮度相同的白色高光无法放行。换成绿灯后，相隔约 120 ms 连续两次确认才能通过。
2. A 线 P17 从第 169 帧实拍图演示 RGB 通道、等比补边、检测框、楼牌裁切和归属匹配。将取景中心从 32% 拖到 50% 再到 69%，观察主楼从晨光切换到暂缓判断，再到锦绣。检测框为人工标注，OCR 文字为预置样例，几何匹配在浏览器运行。车载画面用三维坐标投影标注。
3. A 线 P18 至 P19 朝停车带横移。以模型编号模拟跟踪 ID，按 20 Hz 取样，累计 6 帧确认。点车号可以改变对应物体和分类结果。

## 运行与维护

构建后可双击 `dist/index.html` 离线浏览，保留相邻脚本、样式和 assets 文件夹。使用支持 WebGL 2 的浏览器。三维不可用时，「项目体验」仍能打开技术档案。

首次开发运行 `npm ci`，用 `npm run dev` 启动[本机预览](http://127.0.0.1:4173/)。`npm test` 检查交互、路线、动力学、骨架数据和识别判定。运行 `npm run build` 刷新 dist，修改 public 后重新构建。

### 更新 GitHub Pages

源码保存在 `main`。将修改提交并推送后，在项目根目录运行 `npm run deploy`。测试通过后，脚本从当前工作区构建干净的静态文件并推送到 `gh-pages` 分支根目录。GitHub Pages 会随该分支更新，单独推送 `main` 不会更新线上网页。可在 [部署记录](https://github.com/Richard6011/Richard6011.github.io/actions) 查看结果。

| 目录 | 作用 |
| --- | --- |
| `src/main.js`、`src/cover/` | 页面切换、列车模型、天空和灯光 |
| `src/world/` | 广场、碰撞与键鼠触屏控制、站点、环线车厢和雷达 |
| `src/missions/` | 四个场景共用镜头与渲染生命周期，识别、导航与控制逻辑可单独测试 |
| `src/logic.js`、`src/lab.js`、`src/panels.js` | 技术档案、灯色规则和楼宇匹配 |
| `scripts/convert-motion.mjs` | 将相同骨架和 ZXY 通道顺序的 BVH 记录离线转换为 clip.json |

网页使用相对路径，无后端、远程推理或跟踪脚本。仅视角灵敏度保存在浏览器本地。原始比赛资料、权重和证书不进入离线包。
