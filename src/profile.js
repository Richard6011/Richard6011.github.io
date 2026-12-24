import {icon} from './icons.js';
import './styles/profile.css';

// 个人介绍不重复首页已展示的技术栈和项目细节，保留比赛之外的生活切片与站内入口。
export function profile(){
  return `<article class="profile">
    <div class="profile-main">
      <div class="profile-story">
        <small>ABOUT ME</small>
        <h2 id="panel-title">你好，我是 <span>Levi</span></h2>
        <p class="profile-lead">工科生，平时大多泡在实验室，空下来就带着相机到处走。</p>
        <p>技术栈和做过的项目外面已经写了不少，这里就不聊代码和参数了。打完几场大大小小的比赛，最让我记住的往往不是成绩单，而是赛前通宵改完最后一版之后，走出赛场吹到的风，还有和队友在陌生城市顺路逛过的街。</p>
        <h3>比赛之外</h3>
        <p>喜欢把有意思的小东西收进自己的页面里。工作台上那盏雪花灯搬进了广场西南边的<button class="profile-inline" data-go="about">云端小屋</button>，平时随手拍到的日落、猫和秋天的树叶，也都放进了摄影馆。</p>
        <p>如果你只是顺路逛到这里，不一定非要看那些比赛项目，坐一圈环线车或者翻翻照片也挺好。</p>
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
      <button class="primary" data-go="hub">${icon('gamepad')} 逛逛星轨广场</button>
      <button class="secondary" data-photo="bay">${icon('aperture')} 逛摄影馆</button>
      <a class="profile-link" href="https://github.com/Richard6011" target="_blank" rel="noopener noreferrer">GitHub ${icon('arrow')}</a>
    </div>
  </article>`;
}
