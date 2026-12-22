import {icon} from './icons.js';
import './styles/profile.css';

// 个人介绍只写已确认的分工。实验、现场照和风景照都复用现有入口，照片编号来自摄影馆。
export function profile(){
  return `<article class="profile">
    <div class="profile-main">
      <div class="profile-story">
        <small>ABOUT ME</small>
        <h2 id="panel-title">你好，我是 <span>Levi</span></h2>
        <p class="profile-lead">我做机器人视觉，也喜欢拍照。一个镜头装在小车上，另一个跟着我去看日落。</p>
        <p>我参加过全国大学生数学竞赛。到了电赛，遇到的题目还会动。钢球在画面里偏了十几个像素，实际离平衡点有几厘米？这就是我们做<button class="profile-inline" data-enter="ball">平衡滚球小车</button>时要解的一道题。</p>
        <h3>两栋楼，六个火点，小车该报几个？</h3>
        <p>在 AIC 智慧社区项目里，我负责模型训练和视觉后处理，队友负责导航和建图。</p>
        <p>有一帧画面里，两栋楼各有三个火点。我让小车先看楼牌，确定自己正对哪栋楼，再数这栋楼上的三个火点。要是镜头恰好对着两栋楼中间，我让它先等等。</p>
        <button class="profile-link" data-project="aic">拖动取景线，试试这一帧 ${icon('arrow')}</button>
      </div>
      <button class="profile-print" data-photo="aic" aria-label="在摄影馆查看 AIC 总决赛留影">
        <img src="./assets/gallery/aic.webp" alt="AIC 智慧社区总决赛现场留影" width="1280" height="960">
        <span>唐山 · 智慧社区总决赛 ${icon('expand')}</span>
      </button>
    </div>
    <section class="profile-notes" aria-label="比赛之外">
      <div>
        <img src="./assets/snow.webp" alt="工作台上点亮的六角雪花灯">
        <div><h3>工作台上的雪花灯</h3><p>我把这盏灯搬进了云端小屋。沿着广场西南边的桥走，就能看到它在门口慢慢转。</p></div>
      </div>
      <button data-photo="bay" aria-label="在摄影馆查看揽月湾日落">
        <img src="./assets/bay.webp" alt="揽月湾的日落">
        <span><b>揽月湾的两张照片 ${icon('arrow')}</b><span>一张留住了水面上最后一线橘色。再往后翻一张，天已经蓝了，栈桥上的灯刚好亮起。</span></span>
      </button>
    </section>
    <div class="profile-actions">
      <button class="primary" data-enter="aic">${icon('gamepad')} 体验智慧社区</button>
      <button class="secondary" data-photo="bay">${icon('aperture')} 逛摄影馆</button>
      <a class="profile-link" href="https://github.com/Richard6011" target="_blank" rel="noopener noreferrer">GitHub ${icon('arrow')}</a>
    </div>
  </article>`;
}
