(()=>{var Ft={aperture:"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M14.3 2.3 8.7 12M21.5 8.9H10.5M19.6 18.4 14 8.9M9.7 21.7l5.6-9.7M2.5 15.1h11M4.4 5.6l5.6 9.5",arrow:"M3 12h17m-7-7 7 7-7 7",left:"m15 5-7 7 7 7",right:"m9 5 7 7-7 7",back:"M21 12H4m7-7-7 7 7 7",swap:"M3 7h17l-4-4m5 14H4l4 4",expand:"M8 3H3v5M16 3h5v5M3 16v5h5m8 0h5v-5",shrink:"M3 8h5V3m8 0v5h5M8 21v-5H3m18 0h-5v5",close:"M5 5l14 14M5 19 19 5",menu:"M3 7h18M3 12h18M3 17h18",cube:"m12 2 9 5v10l-9 5-9-5V7zm-9 5 9 5 9-5M12 12v10M7.5 4.5l9 5",gamepad:"M8 5h8q4 0 5 5l1.3 6a2.8 2.8 0 0 1-4.6 2.5L15 16H9l-2.7 2.5A2.8 2.8 0 0 1 1.7 16L3 10q1-5 5-5zm-2 6h4M8 9v4m7-1h.1m2.4-2h.1",train:"M4 15V7q0-4 4-4h8q4 0 4 4v8q0 3-3 3H7q-3 0-3-3zM4 11h16M12 3v8M8 18l-3 4m11-4 3 4M8 14.5h.1m7.9 0h.1",city:"M2 21h20M4 21V9l5-3v15m0-16 7-3v19m0-11 5 2v9M12 7h1m-1 4h1m-1 4h1",map:"m2 5 6-2 8 3 6-2v15l-6 2-8-3-6 2Zm6-2v15m8-12v15",locate:"M12 2v4m0 12v4M2 12h4m12 0h4M12 5a7 7 0 1 0 .001 0M12 10a2 2 0 1 0 .001 0",pin:"M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0M12 7a3 3 0 1 0 .01 0",play:"M6 4v16l14-8Z",pause:"M8 4v16m8-16v16"},j=t=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${Ft[t]}"/></svg>`;function Ct(){document.querySelectorAll("[data-icon]").forEach(t=>t.innerHTML=j(t.dataset.icon))}function Wt(t=Math.random){let i=t(),o=2300*2**(-i*2.1),n=.016+i*.05+t()*.012,c=1.35+t()*.9,s=(.018+t()*.03)*(.6+i*.6),r=t()*1.4-.7;return{freq:o,duration:n,rise:c,amp:s,pan:r}}function Kt(t,i){let o=t.createBuffer(1,Math.round(t.sampleRate*i),t.sampleRate),n=o.getChannelData(0),c=0,s=0,r=0,a=0,l=0,m=0,g=0,y=0;for(let f=0;f<n.length;f++){let p=Math.random()*2-1;c=.99886*c+p*.0555179,s=.99332*s+p*.0750759,r=.969*r+p*.153852,a=.8665*a+p*.3104856,l=.55*l+p*.5329522,m=-.7616*m-p*.016898,n[f]=c+s+r+a+l+m+g+p*.5362,g=p*.115926,y+=n[f]*n[f]}let z=.12/Math.sqrt(y/n.length||1),x=Math.min(n.length>>2,Math.round(t.sampleRate*.02));for(let f=0;f<x;f++){let p=f/x,b=n.length-x+f;n[f]=n[f]*p+n[b]*(1-p)}for(let f=0;f<n.length;f++)n[f]*=z;return o}function At(t,i){let o=t.createBufferSource();return o.buffer=Kt(t,i),o.loop=!0,o.loopEnd=i-.02,o.start(),o}function tt(t,i,o,n=.7){let c=t.createBiquadFilter();return c.type=i,c.frequency.value=o,c.Q.value=n,c}function mt(t,i,o,n){let c=t.createOscillator(),s=t.createGain();c.frequency.value=o,s.gain.value=n,c.connect(s).connect(i),c.start()}function $t(t,i,o=()=>!0){let n=t.createGain();n.gain.value=0,n.connect(i);let c=At(t,4.3),s=At(t,6.1),r=t.createGain();r.gain.value=.9,c.connect(tt(t,"highpass",80)).connect(tt(t,"lowpass",1100,.5)).connect(r).connect(n),mt(t,r.gain,.21,.16),mt(t,r.gain,.67,.08);let a=t.createGain();a.gain.value=.22,s.connect(tt(t,"bandpass",3600,.6)).connect(tt(t,"lowpass",7e3)).connect(a).connect(n),mt(t,a.gain,1.3,.06);let l=t.createGain();l.gain.value=1,l.connect(tt(t,"highpass",350)).connect(n);let m=0,g=0;function y(x){let f=Wt(),p=t.createOscillator(),b=t.createGain();p.frequency.setValueAtTime(f.freq,x),p.frequency.exponentialRampToValueAtTime(f.freq*f.rise,x+f.duration),b.gain.setValueAtTime(1e-4,x),b.gain.linearRampToValueAtTime(f.amp,x+.003),b.gain.exponentialRampToValueAtTime(1e-4,x+f.duration);let d=p.connect(b);if(t.createStereoPanner){let v=t.createStereoPanner();v.pan.value=f.pan,d=d.connect(v)}d.connect(l),p.start(x),p.stop(x+f.duration+.02)}function z(){if(m<=0||!o()){g=0;return}let x=t.currentTime;for(g<x&&(g=x+.01);g<x+.14;)y(g),g+=-Math.log(1-Math.random())/46}return setInterval(z,50),x=>{m=x,n.gain.setTargetAtTime(x,t.currentTime,.16)}}function Tt(t){let i,o,n,c,s,r=!0,a=0;function l(){if(!r||document.hidden)return;let x=[293.66,440,659.25,493.88,440,369.99],f=i.currentTime,p=i.createOscillator(),b=i.createGain();p.frequency.value=x[a++%x.length],b.gain.setValueAtTime(1e-4,f),b.gain.exponentialRampToValueAtTime(.064,f+.22),b.gain.exponentialRampToValueAtTime(1e-4,f+3.4),p.connect(b).connect(o),p.start(f),p.stop(f+3.5)}function m(){i=new AudioContext,o=i.createGain(),o.gain.value=0,o.connect(i.destination);let x=i.createBuffer(1,i.sampleRate*3,i.sampleRate),f=x.getChannelData(0);for(let b=0;b<f.length;b++)f[b]=Math.random()*.3-.15;let p=i.createBufferSource();p.buffer=x,p.loop=!0,n=i.createBiquadFilter(),n.type="lowpass",p.connect(n).connect(o),p.start(),c=$t(i,o,()=>r&&!document.hidden&&i.state==="running")}function g(){let x=r&&!document.hidden&&i?.state==="running";t.setAttribute("aria-pressed",String(r)),t.setAttribute("aria-label",t.title=r?"\u5173\u95ED\u73AF\u5883\u97F3":"\u6253\u5F00\u73AF\u5883\u97F3"),clearInterval(s),i&&(n.frequency.setTargetAtTime(520,i.currentTime,.25),o.gain.setTargetAtTime(x?.55:0,i.currentTime,.1),x&&(l(),s=setInterval(l,1800)))}function y(x){!r||document.hidden||i.state==="running"||t.contains(x?.target)||i.resume().catch(()=>{})}try{m()}catch{return t.hidden=!0,()=>{}}i.onstatechange=g,t.onclick=()=>{r=!r,g(),y()};for(let x of["pointerdown","keydown","click"])document.addEventListener(x,y,!0);document.addEventListener("visibilitychange",()=>{g(),y()}),g();let z=0;return(x=1/0)=>{let f=Math.max(0,Math.min(1,(15-x)/11))**2*.34;z===f||f>0&&Math.abs(z-f)<.002||(z=f,c(f))}}var lt=[{id:"aic",short:"\u667A\u6167\u793E\u533A",title:"AIC \u667A\u6167\u793E\u533A\u673A\u5668\u4EBA",tag:"AIC",site:"\u667A\u6167\u793E\u533A",height:3.1},{id:"robo",short:"\u4FA6\u67E5\u673A\u5668\u4EBA",title:"RoboCup \u4FA6\u67E5\u673A\u5668\u4EBA",tag:"ROBOCUP",site:"\u4FA6\u67E5\u8BAD\u7EC3\u573A",tip:"\u524D\u89C6\u907F\u969C\u4E0E\u6DB5\u6D1E\u53CC\u4FA7\u8BC6\u522B",height:3.3},{id:"ball",short:"\u5E73\u8861\u6EDA\u7403",title:"\u8F66\u8F7D\u5E73\u8861\u6EDA\u7403",tag:"TI \xB7 H",site:"\u5E73\u8861\u8F68\u9053",tip:"\u4ECE\u4E00\u4E2A\u4EAE\u70B9\u5230\u7A33\u5B9A\u7684\u94A2\u7403",height:2.8},{id:"awards",site:"\u8363\u8A89\u957F\u5ECA",height:4.3},{id:"about",site:"\u4E91\u7AEF\u5C0F\u5C4B",height:3.5},{id:"ws63",short:"\u4EBA\u4F53\u52A8\u6355",title:"WS63 \u4EBA\u4F53\u8FD0\u52A8\u68C0\u6D4B",tag:"WS63",site:"\u52A8\u6355\u5267\u573A",tip:"\u628A\u4E5D\u8DEF\u59FF\u6001\u8FD8\u539F\u6210\u4E00\u4E2A\u4EBA",height:3.65}].map((t,i)=>{let o=i*Math.PI/3;return{...t,angle:o,x:Math.sin(o)*46,z:-Math.cos(o)*46}}),G=lt.filter(t=>t.short),Gt={id:"hub",site:"\u661F\u8F68\u5E7F\u573A",x:0,z:0,height:6.8,angle:0},Xt={id:"gallery",site:"\u6444\u5F71\u9986",x:47,z:0,height:6.9,angle:Math.PI/2},F={id:"ferris",site:"\u6469\u5929\u8F6E",x:27,z:-45,height:5.4,angle:Math.atan2(27,45)},Ut=[...lt,Xt,F],Lt=[Gt,...Ut],ct=[["2026","\u5168\u7403\u6821\u56ED\u4EBA\u5DE5\u667A\u80FD\u7B97\u6CD5\u7CBE\u82F1\u5927\u8D5B","\u667A\u6167\u793E\u533A \xB7 \u7B97\u6CD5\u5E94\u7528\u8D5B\uFF08\u8D5B\u9A6C\u5236\uFF09","\u5168\u56FD\u603B\u51B3\u8D5B\u4E00\u7B49\u5956","\u7701\u8D5B\u4E00\u7B49\u5956"],["2026","\u4E2D\u56FD\u673A\u5668\u4EBA\u5927\u8D5B\u66A8 RoboCup \u673A\u5668\u4EBA\u4E16\u754C\u676F\u4E2D\u56FD\u8D5B","\u4E2D\u56FD\u673A\u5668\u4EBA\u5927\u8D5B\u8D5B\u533A \xB7 \u516C\u5171\u5B89\u5168\u8D5B\u9879 \xB7 \u4FA6\u67E5\u673A\u5668\u4EBA","\u4E8C\u7B49\u5956"],["2026","\u5168\u56FD\u5927\u5B66\u751F\u5D4C\u5165\u5F0F\u82AF\u7247\u4E0E\u7CFB\u7EDF\u8BBE\u8BA1\u7ADE\u8D5B","\u82AF\u7247\u5E94\u7528\u8D5B\u9053 \xB7 \u6D77\u601D WS63","\u5168\u56FD\u603B\u51B3\u8D5B\u4E09\u7B49\u5956","\u4E1C\u90E8\u8D5B\u533A\u4E00\u7B49\u5956"],["2026","\u6C5F\u82CF\u7701\u5927\u5B66\u751F\u7535\u5B50\u8BBE\u8BA1\u7ADE\u8D5B","TI \u676F \xB7 \u8F66\u8F7D\u5E73\u8861\u6EDA\u7403\u8FD0\u52A8\u63A7\u5236\u7CFB\u7EDF","\u4E00\u7B49\u5956"],["2026","\u5168\u56FD\u5927\u5B66\u751F\u6570\u5B66\u7ADE\u8D5B\uFF08CMC\uFF09","\u975E\u6570 A \u7EC4","\u4E8C\u7B49\u5956"]],Et={ws63:{alt:"\u73B0\u573A\u4F69\u6234\u7684\u4F20\u611F\u5668\u8282\u70B9",captions:["\u4F69\u6234\u8282\u70B9","\u65E0\u7EBF\u6C47\u96C6","\u9AA8\u67B6\u91CD\u5EFA"],text:["\u56DB\u80A2\u5404\u4E00\u4E2A WS63 \u8282\u70B9\uFF0C\u80F8\u524D\u518D\u653E\u4E00\u4E2A\u3002\u6BCF\u4E2A\u80A2\u4F53\u8282\u70B9\u63A5\u5165\u4E24\u9897 BNO085\uFF0C\u7528 CD4053 \u5206\u65F6\u5207\u6362\uFF0C\u8F6E\u6D41\u8BFB\u51FA\u76F8\u90BB\u4E24\u6BB5\u80A2\u4F53\u7684\u59FF\u6001\u3002","\u56DB\u80A2\u516B\u8DEF\u59FF\u6001\u52A0\u4E0A\u80F8\u90E8\u53C2\u8003\uFF0C\u5171\u4E5D\u8DEF\u3002\u7F51\u5173\u6C47\u96C6\u8282\u70B9\u6570\u636E\uFF0C\u5DE5\u4F5C\u53F0\u8D1F\u8D23\u6821\u51C6\u65B9\u5411\u3001\u76D1\u770B\u8FDE\u63A5\u72B6\u6001\uFF0C\u518D\u5BF9\u63A5 SlimeVR\u3002","\u56DB\u5143\u6570\u80FD\u7528\u76F8\u53CD\u7684\u7B26\u53F7\u8868\u793A\u540C\u4E00\u4E2A\u65CB\u8F6C\u3002\u5148\u4FDD\u6301\u76F8\u90BB\u5E27\u7684\u7B26\u53F7\u8FDE\u7EED\uFF0C\u518D\u5355\u72EC\u5904\u7406\u5F02\u5E38\u8DF3\u53D8\uFF0C\u4EE5\u514D\u9AA8\u67B6\u5728\u539F\u5730\u7A81\u7136\u7FFB\u8F6C\u3002"]},robo:{alt:"\u6BD4\u8D5B\u573A\u5730\u4E2D\u7684\u4FA6\u67E5\u673A\u5668\u4EBA",captions:["\u770B\u6E05\u9053\u8DEF","\u9009\u62E9\u65B9\u5411","\u4EA4\u7ED9\u5E95\u76D8","\u5224\u5B9A\u8DEF\u969C","\u4FA7\u89C6\u8BC6\u522B","\u786E\u8BA4\u4E0E\u590D\u6838"],text:["\u524D\u89C6\u76F8\u673A\u62CD\u5230\u7684\u8DEF\u8FD1\u5BBD\u8FDC\u7A84\u3002\u5148\u5728 RK3588 \u4E0A\u505A\u9053\u8DEF\u5206\u5272\uFF0C\u518D\u5C06\u53EF\u901A\u884C\u533A\u57DF\u6295\u5F71\u5230\u4FEF\u89C6\u5E73\u9762\uFF0C\u9010\u884C\u627E\u51FA\u4E2D\u5FC3\u7EBF\u3002","\u6CBF\u4E2D\u5FC3\u7EBF\u5411\u524D\u627E\u4E00\u4E2A\u76EE\u6807\u70B9\u3002\u7EAF\u8FFD\u8E2A\u7B97\u6CD5\u7528\u76EE\u6807\u70B9\u7684\u504F\u79FB\u8BA1\u7B97\u8F6C\u5F2F\u66F2\u7387\u3002\u524D\u89C6\u8DDD\u79BB\u8D8A\u77ED\uFF0C\u8F6C\u5411\u5BF9\u8FD1\u5904\u504F\u5DEE\u8D8A\u654F\u611F\u3002","\u4E0A\u4F4D\u673A\u628A\u901F\u5EA6\u6307\u4EE4\u7ECF\u4E32\u53E3\u4F20\u7ED9 STM32\u3002\u8DEF\u53E3\u5207\u6362\u5230\u6709\u9650\u52A8\u4F5C\u63A7\u5236\uFF0C\u5B8C\u6210\u8F6C\u5F2F\u540E\u518D\u6062\u590D\u5FAA\u8FF9\uFF0C\u907F\u514D\u4E24\u79CD\u6307\u4EE4\u540C\u65F6\u62A2\u5360\u5E95\u76D8\u3002","\u524D\u89C6\u68C0\u6D4B\u533A\u5206\u7981\u5165\u724C\u3001\u65BD\u5DE5\u724C\u3001\u6805\u680F\u548C\u6DB5\u6D1E\u3002\u5C06\u6846\u5E95\u4E2D\u5FC3\u6295\u5230\u5730\u9762\uFF0C\u4E0E\u91C7\u96C6\u65F6\u7684\u6CBF\u8DEF\u91CC\u7A0B\u6BD4\u8F83\uFF0C\u907F\u514D\u628A\u4E0B\u4E2A\u8DEF\u53E3\u7684\u969C\u788D\u7B97\u5728\u5F53\u524D\u8DEF\u6BB5\u3002\u8FDE\u7EED\u4E09\u5E27\u786E\u8BA4\u540E\u9000\u56DE\u8DEF\u53E3\u5E76\u7ED5\u884C\u3002","\u9ED1\u9876\u957F\u96A7\u9053\u6709\u56DB\u6BB5\uFF0C\u53EA\u9700\u901A\u884C\u3002\u516B\u5EA7\u77ED\u6DB5\u6D1E\u5404\u6709\u4E24\u5F20\u4FA7\u58C1\u56FE\u5361\u3002\u505C\u7A33\u4E24\u79D2\u540E\u62CD\u7B2C\u4E00\u9762\uFF0C\u8235\u673A\u7FFB\u8F6C 180\xB0\uFF0C\u7B49\u5F85\u4E09\u79D2\u518D\u62CD\u7B2C\u4E8C\u9762\u3002\u4E0B\u6B21\u4ECE\u5F53\u524D\u89D2\u5EA6\u5F00\u59CB\u3002","\u5B9E\u8F66\u5148\u770B\u4EBA\u8138\u7ED3\u679C\uFF0C\u660E\u786E\u65E0\u8138\u65F6\u624D\u63A5\u6536\u540C\u5E27\u5200\u5177\u7ED3\u679C\u3002\u76F8\u4F3C\u5EA6\u81F3\u5C11 0.5 \u4E14\u8FDE\u7EED\u4E09\u5E27\u540C\u7C7B\u540C\u53F7\u624D\u786E\u8BA4\u3002\u8D85\u65F6\u53EA\u8BB0\u672A\u786E\u8BA4\u3002\u7F51\u9875\u4F7F\u7528\u533F\u540D\u56FE\u5361\u5339\u914D\u6F14\u793A\u5224\u636E\u3002"]},ball:{alt:"\u8F66\u8F7D\u56FE\u4F20\u4E2D\u7684\u94A2\u7403\u4E0E\u6807\u5C3A",captions:["\u627E\u7403\u5FC3","\u6807\u5B9A\u96F6\u70B9","\u7A33\u5B9A\u94A2\u7403"],text:["\u88C1\u51FA\u767D\u8272\u7BA1\u9053\u9644\u8FD1\u7684\u753B\u9762\uFF0CYOLO \u627E\u51FA\u94A2\u7403\u5019\u9009\u6846\uFF0C\u518D\u5728\u9644\u8FD1\u641C\u7D22\u5706\u5FC3\u3002\u504F\u79BB\u7BA1\u9053\u8F74\u7EBF\u592A\u8FDC\u7684\u9AD8\u5149\u70B9\u4F1A\u88AB\u8FC7\u6EE4\u3002","\u5148\u628A\u7403\u5FC3\u6295\u5F71\u5230\u4E24\u7AEF\u70B9\u8FDE\u6210\u7684\u8F74\u4E0A\uFF0C\u518D\u6309\u73B0\u573A\u96F6\u4F4D\u5206\u6210\u5DE6\u53F3\u4E24\u6BB5\uFF0C\u5206\u522B\u6362\u7B97\u5230 \u221212.5 \u81F3 0 \u5398\u7C73\u30010 \u81F3 12.5 \u5398\u7C73\u3002","\u89C6\u89C9\u7AEF\u4F30\u8BA1\u4F4D\u7F6E\u548C\u901F\u5EA6\uFF0C\u8865\u507F\u5904\u7406\u5EF6\u8FDF\u3002\u5E73\u8861\u677F\u901A\u8FC7\u4E32\u7EA7 PID \u548C\u60EF\u6027\u6D4B\u91CF\u524D\u9988\u8C03\u8282\u6446\u6746\uFF0C\u5E95\u76D8\u63A7\u5236\u677F\u72EC\u7ACB\u8D1F\u8D23\u5FAA\u8FF9\u3002"]}};function qt(){return`<article class="profile">
    <div class="profile-main">
      <div class="profile-story">
        <small>ABOUT ME</small>
        <h2 id="panel-title">\u4F60\u597D\uFF0C\u6211\u662F <span>Levi</span></h2>
        <p class="profile-lead">\u6211\u505A\u673A\u5668\u4EBA\u89C6\u89C9\uFF0C\u4E5F\u559C\u6B22\u62CD\u7167\u3002\u4E00\u4E2A\u955C\u5934\u88C5\u5728\u5C0F\u8F66\u4E0A\uFF0C\u53E6\u4E00\u4E2A\u8DDF\u7740\u6211\u53BB\u770B\u65E5\u843D\u3002</p>
        <p>\u6211\u53C2\u52A0\u8FC7\u5168\u56FD\u5927\u5B66\u751F\u6570\u5B66\u7ADE\u8D5B\u3002\u5230\u4E86\u7535\u8D5B\uFF0C\u9047\u5230\u7684\u9898\u76EE\u8FD8\u4F1A\u52A8\u3002\u94A2\u7403\u5728\u753B\u9762\u91CC\u504F\u4E86\u5341\u51E0\u4E2A\u50CF\u7D20\uFF0C\u5B9E\u9645\u79BB\u5E73\u8861\u70B9\u6709\u51E0\u5398\u7C73\uFF1F\u8FD9\u5C31\u662F\u6211\u4EEC\u505A<button class="profile-inline" data-enter="ball">\u5E73\u8861\u6EDA\u7403\u5C0F\u8F66</button>\u65F6\u8981\u89E3\u7684\u4E00\u9053\u9898\u3002</p>
        <h3>\u4E24\u680B\u697C\uFF0C\u516D\u4E2A\u706B\u70B9\uFF0C\u5C0F\u8F66\u8BE5\u62A5\u51E0\u4E2A\uFF1F</h3>
        <p>\u5728 AIC \u667A\u6167\u793E\u533A\u9879\u76EE\u91CC\uFF0C\u6211\u8D1F\u8D23\u6A21\u578B\u8BAD\u7EC3\u548C\u89C6\u89C9\u540E\u5904\u7406\uFF0C\u961F\u53CB\u8D1F\u8D23\u5BFC\u822A\u548C\u5EFA\u56FE\u3002</p>
        <p>\u6709\u4E00\u5E27\u753B\u9762\u91CC\uFF0C\u4E24\u680B\u697C\u5404\u6709\u4E09\u4E2A\u706B\u70B9\u3002\u6211\u8BA9\u5C0F\u8F66\u5148\u770B\u697C\u724C\uFF0C\u786E\u5B9A\u81EA\u5DF1\u6B63\u5BF9\u54EA\u680B\u697C\uFF0C\u518D\u6570\u8FD9\u680B\u697C\u4E0A\u7684\u4E09\u4E2A\u706B\u70B9\u3002\u8981\u662F\u955C\u5934\u6070\u597D\u5BF9\u7740\u4E24\u680B\u697C\u4E2D\u95F4\uFF0C\u6211\u8BA9\u5B83\u5148\u7B49\u7B49\u3002</p>
        <button class="profile-link" data-project="aic">\u62D6\u52A8\u53D6\u666F\u7EBF\uFF0C\u8BD5\u8BD5\u8FD9\u4E00\u5E27 ${j("arrow")}</button>
      </div>
      <button class="profile-print" data-photo="aic" aria-label="\u5728\u6444\u5F71\u9986\u67E5\u770B AIC \u603B\u51B3\u8D5B\u7559\u5F71">
        <img src="./assets/gallery/aic.webp" alt="AIC \u667A\u6167\u793E\u533A\u603B\u51B3\u8D5B\u73B0\u573A\u7559\u5F71" width="1280" height="960">
        <span>\u5510\u5C71 \xB7 \u667A\u6167\u793E\u533A\u603B\u51B3\u8D5B ${j("expand")}</span>
      </button>
    </div>
    <section class="profile-notes" aria-label="\u6BD4\u8D5B\u4E4B\u5916">
      <div>
        <img src="./assets/snow.webp" alt="\u5DE5\u4F5C\u53F0\u4E0A\u70B9\u4EAE\u7684\u516D\u89D2\u96EA\u82B1\u706F">
        <div><h3>\u5DE5\u4F5C\u53F0\u4E0A\u7684\u96EA\u82B1\u706F</h3><p>\u6211\u628A\u8FD9\u76CF\u706F\u642C\u8FDB\u4E86\u4E91\u7AEF\u5C0F\u5C4B\u3002\u6CBF\u7740\u5E7F\u573A\u897F\u5357\u8FB9\u7684\u6865\u8D70\uFF0C\u5C31\u80FD\u770B\u5230\u5B83\u5728\u95E8\u53E3\u6162\u6162\u8F6C\u3002</p></div>
      </div>
      <button data-photo="bay" aria-label="\u5728\u6444\u5F71\u9986\u67E5\u770B\u63FD\u6708\u6E7E\u65E5\u843D">
        <img src="./assets/bay.webp" alt="\u63FD\u6708\u6E7E\u7684\u65E5\u843D">
        <span><b>\u63FD\u6708\u6E7E\u7684\u4E24\u5F20\u7167\u7247 ${j("arrow")}</b><span>\u4E00\u5F20\u7559\u4F4F\u4E86\u6C34\u9762\u4E0A\u6700\u540E\u4E00\u7EBF\u6A58\u8272\u3002\u518D\u5F80\u540E\u7FFB\u4E00\u5F20\uFF0C\u5929\u5DF2\u7ECF\u84DD\u4E86\uFF0C\u6808\u6865\u4E0A\u7684\u706F\u521A\u597D\u4EAE\u8D77\u3002</span></span>
      </button>
    </section>
    <div class="profile-actions">
      <button class="primary" data-enter="aic">${j("gamepad")} \u4F53\u9A8C\u667A\u6167\u793E\u533A</button>
      <button class="secondary" data-photo="bay">${j("aperture")} \u901B\u6444\u5F71\u9986</button>
      <a class="profile-link" href="https://github.com/Richard6011" target="_blank" rel="noopener noreferrer">GitHub ${j("arrow")}</a>
    </div>
  </article>`}var et=[{name:"\u6CBF\u9014\u98CE\u666F",photos:[["bay","\u63FD\u6708\u6E7E \xB7 \u65E5\u843D","\u6C34\u5929\u4E4B\u95F4\uFF0C\u6700\u540E\u4E00\u7EBF\u6A58\u8272\u3002"],["pier","\u63FD\u6708\u6E7E \xB7 \u5165\u591C","\u5929\u8272\u6E10\u6DF1\uFF0C\u6808\u6865\u4E0A\u4EAE\u8D77\u4E86\u706F\u3002"],["glitter","\u788E\u91D1","\u9694\u7740\u6E56\u9762\u770B\u5BF9\u5CB8\u7684\u5929\u9645\u7EBF\u3002"],["bridge","\u84DD\u8272\u5F27\u7EBF","\u6865\u62F1\u4E0E\u4E91\uFF0C\u5728\u7A7A\u4E2D\u76F8\u9047\u3002"],["harbor","\u6C5F\u4E0A","\u8FDC\u5904\u7684\u8239\uFF0C\u4E00\u8258\u63A5\u7740\u4E00\u8258\u3002"],["clouds","\u9C7C\u9CDE\u4E91","\u4ECE\u8857\u89D2\u62AC\u5934\uFF0C\u5929\u7A7A\u94FA\u6EE1\u4E86\u4E91\u3002"],["stream","\u6CBF\u6CB3\u8D70\u8D70","\u6811\u5F71\u628A\u508D\u665A\u7684\u6CB3\u9762\u5206\u6210\u4E24\u534A\u3002"],["path","\u8F6C\u5F2F\u5904","\u8349\u5730\u3001\u77F3\u677F\u8DEF\uFF0C\u8FD8\u6709\u4E00\u8F86\u81EA\u884C\u8F66\u3002"],["gate","\u6DF1\u79CB\u6765\u5BA2","\u7EA2\u5899\u5916\uFF0C\u6765\u770B\u67AB\u53F6\u7684\u4EBA\u3002"],["maple","\u5C42\u6797","\u9633\u5149\u4ECE\u7EA2\u53F6\u548C\u9EC4\u53F6\u7684\u7F1D\u9699\u91CC\u843D\u4E0B\u6765\u3002"]]},{name:"\u751F\u6D3B\u968F\u62CD",photos:[["cat","\u9760\u8FD1\u4E00\u70B9","\u4E00\u53EA\u51E0\u4E4E\u8981\u78B0\u5230\u955C\u5934\u7684\u732B\u3002"],["friends","\u4E00\u8D77\u51FA\u95E8","\u548C\u670B\u53CB\u4EEC\u7AD9\u5728\u955C\u5934\u524D\u3002"]]},{name:"\u6BD4\u8D5B\u7559\u5F71",photos:[["robocup","RoboCup \xB7 \u5E76\u80A9","\u4E2D\u56FD\u673A\u5668\u4EBA\u5927\u8D5B \xB7 \u4FA6\u67E5\u673A\u5668\u4EBA\u961F\u4F0D\u5408\u5F71"],["team","\u7535\u8D5B \xB7 \u4E09\u4E2A\u4EBA\u548C\u4E00\u8F86\u8F66","\u8F66\u8F7D\u5E73\u8861\u6EDA\u7403\u4F5C\u54C1\u4E0E\u56E2\u961F\u5408\u5F71"],["campus","\u7535\u8D5B \xB7 \u5927\u5408\u7167","\u6C5F\u82CF\u7701\u5927\u5B66\u751F\u7535\u5B50\u8BBE\u8BA1\u7ADE\u8D5B \xB7 TI \u676F"],["motion","\u5D4C\u8D5B \xB7 \u73B0\u573A\u6F14\u793A","\u4EBA\u4F53\u52A8\u6355\u7CFB\u7EDF\u7684\u7A7F\u6234\u4E0E\u6F14\u793A"],["final","\u5D4C\u8D5B \xB7 \u5168\u56FD\u603B\u51B3\u8D5B","\u5168\u56FD\u5927\u5B66\u751F\u5D4C\u5165\u5F0F\u82AF\u7247\u4E0E\u7CFB\u7EDF\u8BBE\u8BA1\u7ADE\u8D5B\u9881\u5956\u5408\u5F71"],["aic","AIC \xB7 \u667A\u6167\u793E\u533A","\u5168\u7403\u6821\u56ED\u4EBA\u5DE5\u667A\u80FD\u7B97\u6CD5\u7CBE\u82F1\u5927\u8D5B\u603B\u51B3\u8D5B\u7559\u5F71"]]}];function Ht(t){for(let[i,{photos:o}]of et.entries()){let n=o.findIndex(([c])=>c===t);if(n!==-1)return{album:i,index:n}}return{album:0,index:0}}var bt=t=>String(t).padStart(2,"0"),Ot=t=>"./assets/gallery/"+t+".webp";function Rt(t,i){let o=t.closest("dialog"),{album:n,index:c}=Ht(i);t.innerHTML=`
    <img class="photo-light" alt="">
    <div class="gallery-bar">
      <h2 id="panel-title">${j("aperture")}\u6444\u5F71\u9986</h2>
      <div class="albums" role="group" aria-label="\u9009\u62E9\u76F8\u518C">
        ${et.map(e=>`<button>${e.name}<sup>${bt(e.photos.length)}</sup></button>`).join("")}
      </div>
    </div>
    <div class="light-table">
      <button class="photo-main" aria-label="\u653E\u5927\u7167\u7247"><img draggable="false" alt=""></button>
      <button class="detail-zoom" aria-label="\u653E\u5927\u4E24\u500D" aria-pressed="false">2\xD7</button>
      <button class="round previous" aria-label="\u4E0A\u4E00\u5F20">${j("left")}</button>
      <button class="round next" aria-label="\u4E0B\u4E00\u5F20">${j("right")}</button>
    </div>
    <div class="photo-info">
      <span class="frame-index"></span>
      <div class="photo-copy" aria-live="polite" aria-atomic="true"><b></b><span></span></div>
      <button class="round slide" aria-label="\u81EA\u52A8\u653E\u6620"></button>
      <button class="round enlarge" aria-label="\u653E\u5927\u7167\u7247">${j("expand")}</button>
    </div>
    <div class="contact-strip" role="group" aria-label="\u7167\u7247\u7F29\u7565\u56FE"></div>`;let s=e=>t.querySelector(e),r=s(".contact-strip"),a=s(".photo-main"),l=s(".photo-main img"),m=s(".slide"),g=s(".enlarge"),y=[...t.querySelectorAll(".albums button")],z=s(".detail-zoom"),x=0,f=null,p=null,b=0,d=0;function v(e){z.ariaPressed=String(e),z.textContent=e?"1\xD7":"2\xD7",z.ariaLabel=e?"\u6062\u590D\u5B8C\u6574\u753B\u9762":"\u653E\u5927\u4E24\u500D",o.classList.toggle("detail-print",e),b=d=0,l.style.transform=""}let h=()=>o.classList.contains("detail-print");z.onpointerup=e=>{e.isPrimary&&e.button===0&&v(!h())},z.onclick=e=>{e.detail===0&&v(!h())};function C(e,u){let w=a.clientWidth,$=a.clientHeight,M=Math.min(w/l.naturalWidth,$/l.naturalHeight),H=(B,q,V)=>Math.sign(B)*Math.min(Math.abs(B),Math.max(0,M*q-V/2));b=H(b+e,l.naturalWidth,w),d=H(d+u,l.naturalHeight,$),l.style.transform="translate("+b+"px,"+d+"px) scale(2)"}function A(e){clearInterval(x),x=e?setInterval(()=>{document.hidden||S(c+1)},4800):0,m.innerHTML=j(e?"pause":"play"),m.title=m.ariaLabel=e?"\u6682\u505C\u653E\u6620":"\u81EA\u52A8\u653E\u6620",m.ariaPressed=String(e)}function S(e){v(!1);let u=et[n].photos;c=(e+u.length)%u.length;let[w,$,M]=u[c];l.alt=$+" \xB7 "+M,l.src=s(".photo-light").src=Ot(w),s(".photo-copy b").textContent=$,s(".photo-copy span").textContent=M,s(".frame-index").innerHTML="<b>"+bt(c+1)+"</b> / "+bt(u.length);let H=r.children[c];for(let B of r.children)B.ariaPressed=String(B===H);r.scrollLeft+=H.getBoundingClientRect().left-r.getBoundingClientRect().left-(r.clientWidth-H.clientWidth)/2}function L(e,u=0){n=e,y.forEach((w,$)=>w.ariaPressed=String($===e)),r.innerHTML=et[e].photos.map(([w,$])=>`<button aria-label="${$}"><img src="${Ot(w)}" alt=""></button>`).join(""),A(!1),S(u)}function T(e){A(!1),S(c+e)}function N(e){A(!1),o.classList.toggle("large-print",e),g.innerHTML=j(e?"shrink":"expand"),a.ariaLabel=g.title=g.ariaLabel=e?"\u7F29\u56DE\u7167\u7247":"\u653E\u5927\u7167\u7247",a.focus({preventScroll:!0}),e||S(c)}let U=()=>o.classList.contains("large-print");y.forEach((e,u)=>e.onclick=()=>L(u)),r.onclick=e=>{let u=e.target.closest("button");u&&(A(!1),S([...r.children].indexOf(u)))},m.onclick=()=>A(!x),g.onclick=()=>N(!U()),s(".previous").onclick=()=>T(-1),s(".next").onclick=()=>T(1),a.onpointerdown=e=>{!e.isPrimary||e.button!==0||(f=e,p=null,a.setPointerCapture(e.pointerId))},a.onpointermove=e=>{if(!h()||f?.pointerId!==e.pointerId||!l.naturalWidth)return;let u=p??f;C(e.clientX-u.clientX,e.clientY-u.clientY),p=e},a.onpointercancel=()=>{f=null},a.onpointerup=e=>{if(f?.pointerId!==e.pointerId)return;let u=e.clientX-f.clientX,w=e.clientY-f.clientY;f=null,Math.hypot(u,w)<12?K():!h()&&Math.abs(u)>Math.max(38,Math.abs(w)*1.3)&&T(u<0?1:-1)};function K(){h()?v(!1):N(!U())}a.onclick=e=>{e.detail===0&&K()};function _(e){e.altKey||e.ctrlKey||e.metaKey||(e.key==="ArrowLeft"||e.key==="ArrowRight"?(e.preventDefault(),T(e.key==="ArrowLeft"?-1:1)):e.key==="Escape"&&U()&&(e.preventDefault(),N(!1)))}return document.addEventListener("keydown",_),L(n,c),()=>{clearInterval(x),o.classList.remove("large-print","detail-print"),document.removeEventListener("keydown",_),t.replaceChildren()}}function dt(t,i){let[o,n]=[0,1,2].sort((c,s)=>t[s]-t[c]);return t[o]<30?{label:"\u672A\u77E5",reason:"\u6700\u9AD8\u4EAE\u5EA6\u4F4E\u4E8E 30%\uFF0C\u53EF\u80FD\u5DF2\u7184\u706F\u3002"}:t[o]-t[n]<23?{label:"\u672A\u77E5",reason:"\u7B2C\u4E00\u3001\u4E8C\u540D\u76F8\u5DEE\u4E0D\u5230 23 \u4E2A\u767E\u5206\u70B9\uFF0C\u65E0\u6CD5\u786E\u5B9A\u54EA\u76CF\u706F\u4EAE\u3002"}:o===2&&i<2?{label:"\u672A\u77E5",reason:"\u7EFF\u706F\u533A\u57DF\u592A\u5C0F\uFF0C\u4EAE\u70B9\u53EF\u80FD\u6765\u81EA\u767D\u8272\u53CD\u5149\u3002"}:{label:["\u7EA2\u706F","\u9EC4\u706F","\u7EFF\u706F"][o],reason:o===2?"\u7EFF\u706F\u4EAE\u5EA6\u9886\u5148\uFF0C\u7EFF\u8272\u8FDE\u901A\u57DF\u4E5F\u8FBE\u6807\u3002":"\u8BE5\u706F\u4F4D\u4EAE\u5EA6\u8FBE\u6807\uFF0C\u5E76\u4E0E\u5176\u4ED6\u706F\u4F4D\u62C9\u5F00\u4E86\u5DEE\u8DDD\u3002"}}function vt(t,i,o){let n=t?.label===i&&o>t.ms&&o-t.ms<=1500;return{label:i,ms:o,confirmed:i!=="\u672A\u77E5"&&n}}var at=[{name:"\u6668\u5149\u5927\u53A6",box:[336,244,488,295]},{name:"\u9526\u7EE3\u5927\u53A6",box:[803,258,951,306]}],yt=[[453,369,514,428],[323,443,374,498],[457,673,517,733],[852,401,903,456],[930,482,994,548],[884,640,931,696]];function It(t){let i=at.map(({box:[s,,r]},a)=>({i:a,d:Math.abs((s+r)/2560-t)})).sort((s,r)=>s.d-r.d),[o,n]=i;if(o.d>.2||n.d-o.d<.035)return{index:-1,hits:[]};let c=yt.map(([s,r,a,l])=>{let m=(s+a)/2,g=(r+l)/2,y=at.map(({box:[z,x,f,p]})=>{let b=p-x,d=Math.max(.58*(f-z),3*b),v=Math.abs(m-(z+f)/2);return g>p&&g<=(x+p)/2+10.5*b&&v<=d?v/d:1/0});return y[o.i]<1/0&&y[n.i]-y[o.i]>=.18});return{index:o.i,hits:c}}var ot=[[0,0,"\u8D77\u70B9"],[1.085,0,"\u5224\u65AD\u706F\u8272"],[2.822,0,"\u4EBA\u7269\u8BC6\u522B"],[3.404,0,"\u8F6C\u5F2F"],[3.404,.58,"\u4EBA\u7269\u8BC6\u522B"],[3.404,1.204,"\u8F6C\u5F2F"],[2.65,1.204,"\u53CC\u5411\u4EBA\u7269\u8BC6\u522B"],[1.807,1.204,"\u8F6C\u5F2F"],[1.807,1.828,"\u4EBA\u7269\u8BC6\u522B\u4E0E\u706F\u8272\u5224\u65AD"],[1.807,3.424,"\u8F6C\u5F2F"],[2.493,3.424,"\u4EEA\u8868\u8BFB\u6570"],[3.404,3.424,"\u8F6C\u5F2F"],[3.404,2.734,"\u70ED\u6210\u50CF\u697C\u5C42\u5B9A\u4F4D"],[3.404,1.753,"\u4EBA\u7269\u8BC6\u522B"],[3.404,3.424,"\u8FD4\u56DE\u8F6C\u89D2"],[.633,3.424,"\u8F66\u724C\u8BC6\u522B"],[.633,2.73,"\u8F66\u724C\u548C\u5783\u573E\u6876\u8BC6\u522B"],[.633,2.161,"\u697C\u5B87\u4E0E\u8F66\u724C\u8BC6\u522B"],[.633,1.606,"\u697C\u5B87\u8BC6\u522B\uFF0C\u5F00\u59CB\u5F55\u50CF"],[.633,0,"\u7ED3\u675F\u5F55\u5236\uFF0C\u7EDF\u8BA1\u7535\u52A8\u8F66"],[0,0,"\u56DE\u5230\u8F66\u4F4D"]];function Pt(t,i=0){let o=[_t,Jt,Qt];t.innerHTML=`<div class="roles"><span>\u6211\u7684\u5DE5\u4F5C</span> \u6A21\u578B\u8BAD\u7EC3\u3001\u5168\u90E8\u89C6\u89C9\u540E\u5904\u7406 <i></i><span>\u56E2\u961F\u534F\u4F5C</span> \u5BFC\u822A\u3001\u5EFA\u56FE</div>
  <div class="tabs" aria-label="AIC \u5B9E\u9A8C">${["\u697C\u5B87\u706B\u70B9","\u4FE1\u53F7\u706F\u5224\u5B9A","\u5DE1\u903B\u8DEF\u7EBF"].map((r,a)=>`<button data-tab="${a}">${r}</button>`).join("")}</div>
  <div class="experiment"></div>`;let n=[...t.querySelectorAll(".tabs button")],c,s=r=>{c?.(),n.forEach((a,l)=>a.setAttribute("aria-pressed",String(r===l))),c=o[r](t.querySelector(".experiment"))};return n.forEach((r,a)=>r.onclick=()=>s(a)),s(i),()=>c?.()}function _t(t){let i=([c,s,r,a],l)=>`<rect x="${c}" y="${s}" width="${r-c}" height="${a-s}" rx="7" class="${l}"/>`;t.innerHTML=`<div>
    <figure class="frame">
      <img src="./assets/aic.jpg" width="1280" height="1024" alt="\u6BD4\u8D5B\u6D4B\u8BD5\u5E27\uFF0C\u4E24\u680B\u697C\u5404\u8D34\u6709\u4E09\u4E2A\u706B\u70B9">
      <svg viewBox="0 0 1280 1024" aria-hidden="true">${at.map(c=>i(c.box,"sign")).join("")}${yt.map(c=>i(c,"fire")).join("")}<path d="M0 0V1024" stroke-dasharray="15 13" stroke-width="4" stroke="#fff"/></svg>
    </figure>
    <div class="caption">\u6D4B\u8BD5\u5E27 169 \xB7 \u4EBA\u5DE5\u6807\u6846\u6F14\u793A \xB7 \u672A\u8FD0\u884C\u6A21\u578B</div>
    <label>\u53D6\u666F\u4E2D\u5FC3 <output></output><input type="range" min="15" max="85" value="32" aria-label="\u53D6\u666F\u4E2D\u5FC3"></label>
  </div><article>
    <small>01 / VISION</small><h3>\u9694\u58C1\u697C\u7684\u706B\u70B9\uFF0C\u7B97\u8C01\u7684\uFF1F</h3>
    <p>\u5DE6\u53F3\u62D6\u52A8\u53D6\u666F\u4E2D\u5FC3\u3002\u9752\u6846\u5708\u4F4F\u697C\u540D\uFF0C\u6A59\u6846\u53EA\u6807\u51FA\u5C5E\u4E8E\u76EE\u6807\u697C\u7684\u706B\u70B9\u3002\u8BD5\u7740\u628A\u767D\u7EBF\u505C\u5728\u4E24\u680B\u697C\u4E2D\u95F4\u3002</p>
    <div class="result" aria-live="polite"></div>
    <details open><summary>\u4ECE\u6A21\u578B\u8BAD\u7EC3\u5230\u5F52\u697C</summary>
    <p>\u8BAD\u7EC3 YOLO11n \u65F6\u628A\u697C\u724C\u548C\u706B\u70B9\u5206\u6210 Name\u3001Fire \u4E24\u7C7B\uFF0C\u8F93\u5165\u5C3A\u5BF8\u4E3A 640\u3002\u677F\u7AEF\u7528 RKNN \u63A8\u7406\uFF0C\u518D\u7531 OCR \u8BFB\u53D6\u697C\u540D\u3002</p>
    <p>\u6BD4\u8F83\u4E24\u5757\u697C\u724C\u4E0E\u53D6\u666F\u4E2D\u5FC3\u7684\u6C34\u5E73\u8DDD\u79BB\u3002\u82E5\u5DEE\u503C\u5C0F\u4E8E\u753B\u9762\u5BBD\u5EA6\u7684 3.5%\uFF0C\u6682\u7F13\u64AD\u62A5\u3002\u786E\u5B9A\u4E3B\u697C\u540E\uFF0C\u518D\u6309\u697C\u724C\u9AD8\u5EA6\u548C\u706B\u70B9\u7684\u76F8\u5BF9\u4F4D\u7F6E\u5F52\u697C\u3002</p></details>
  </article>`;let o=t.querySelector("input"),n=()=>{let c=Number(o.value)/100,{index:s,hits:r}=It(c);t.querySelector("output").textContent=o.value+"%",t.querySelector("path").setAttribute("transform",`translate(${c*1280}, 0)`),t.querySelectorAll(".sign").forEach((a,l)=>a.classList.toggle("lit",s===l)),t.querySelectorAll(".fire").forEach((a,l)=>a.classList.toggle("lit",!!r[l])),t.querySelector(".result").textContent=s===-1?"\u76EE\u6807\u4E0D\u660E\u786E \xB7 \u6682\u4E0D\u64AD\u62A5":`${at[s].name}\u3000\xB7\u3000${r.filter(Boolean).length} \u4E2A\u706B\u70B9`};o.oninput=n,n()}function Jt(t){let i={\u6B63\u5E38\u7EFF\u706F:[16,22,86,12],\u767D\u8272\u53CD\u5149:[16,22,86,1],\u7EA2\u706F:[87,20,12,0],\u7184\u706F:[14,16,15,0]};t.innerHTML=`<div><div class="lights">${["#ff6c65","#ffcc59","#68ffbc"].map(r=>`<i style="--light:${r}"></i>`).join("")}</div>
    <div class="caption">\u706F\u677F\u793A\u610F \xB7 \u6A21\u62DF\u8F93\u5165 \xB7 \u672C\u5730\u6267\u884C\u5224\u5B9A\u89C4\u5219</div>
    <div class="presets">${Object.keys(i).map(r=>`<button>${r}</button>`).join("")}</div>
    ${["\u7EA2\u706F\u4F4D\u4EAE\u5EA6","\u9EC4\u706F\u4F4D\u4EAE\u5EA6","\u7EFF\u706F\u4F4D\u4EAE\u5EA6","\u6700\u5927\u7EFF\u8272\u8FDE\u901A\u57DF\u5360\u6BD4"].map((r,a)=>`<label>${r}<output></output><input type="range" min="0" max="${a===3?20:100}" aria-label="${r}"/></label>`).join("")}
  </div><article><small>02 / COLOR</small><h3>\u4EAE\u7740\u7684\uFF0C\u4E00\u5B9A\u662F\u7EFF\u706F\u5417\uFF1F</h3>
    <p>\u5728\u300C\u6B63\u5E38\u7EFF\u706F\u300D\u548C\u300C\u767D\u8272\u53CD\u5149\u300D\u4E4B\u95F4\u5207\u6362\u3002\u4EAE\u5EA6\u76F8\u540C\uFF0C\u4F46\u80FD\u8BC1\u660E\u662F\u7EFF\u8272\u7684\u533A\u57DF\u5927\u5C0F\u4E0D\u540C\u3002</p>
    <div class="result" aria-live="polite"></div><p id="explain"></p>
    <details open><summary>\u4E3A\u4EC0\u4E48\u8981\u518D\u7B49\u4E00\u5E27\uFF1F</summary>
    <p>YOLO \u5148\u622A\u51FA\u706F\u677F\uFF0C\u518D\u6BD4\u8F83\u4E09\u4E2A\u706F\u4F4D\u4E2D\u592E\u692D\u5706\u5185\u7684 HSV \u4EAE\u5EA6\u3002\u6700\u4EAE\u5904\u81F3\u5C11\u8FBE\u5230 30%\uFF0C\u8FD8\u8981\u9886\u5148\u7B2C\u4E8C\u540D 23 \u4E2A\u767E\u5206\u70B9\u3002</p>
    <p>\u7EFF\u706F\u591A\u4E00\u9053\u68C0\u67E5\uFF0C\u6700\u5927\u7EFF\u8272\u8FDE\u901A\u57DF\u81F3\u5C11\u5360 2%\u3002\u8FDE\u7EED\u4E24\u5E27\u540C\u8272\u624D\u786E\u8BA4\uFF0C\u65AD\u6D41\u8D85\u8FC7 1.5 \u79D2\u91CD\u65B0\u8BA1\u6570\u3002</p></details>
  </article>`;let o=[...t.querySelectorAll("input")],n;function c(){clearTimeout(n);let r=o.map(y=>Number(y.value));t.querySelectorAll("output").forEach((y,z)=>y.textContent=r[z]+"%"),t.querySelectorAll(".lights i").forEach((y,z)=>{y.style.opacity=.1+.009*r[z],y.style.setProperty("--fill",z===2&&r[3]<2?"#f3f7ff":"var(--light)")});let{label:a,reason:l}=dt(r.slice(0,3),r[3]),m=t.querySelector(".result");t.querySelector("#explain").textContent=l;let g=vt(null,a,0);m.textContent=a==="\u672A\u77E5"?"\u7ED3\u679C\u672A\u77E5 \xB7 \u64A4\u9500\u65E7\u5224\u65AD":a+" \xB7 \u7B2C 1 \u5E27\uFF0C\u7B49\u5F85\u786E\u8BA4",a!=="\u672A\u77E5"&&(n=setTimeout(()=>{vt(g,a,500).confirmed&&(m.textContent=a+" \xB7 \u8FDE\u7EED 2 \u5E27\u786E\u8BA4")},500))}function s(r){o.forEach((a,l)=>a.value=i[r][l]),c()}return t.querySelectorAll(".presets button").forEach(r=>r.onclick=()=>s(r.textContent)),o.forEach(r=>r.oninput=c),s("\u6B63\u5E38\u7EFF\u706F"),()=>clearTimeout(n)}function Qt(t){let i=ot.map(([a,l])=>[36+a*92,350-l*92]);t.innerHTML=`<div><svg class="route" viewBox="0 0 385 385" role="img" aria-label="A \u8DEF\u7EBF\u89C4\u5212\u56FE">
    <polyline points="${i.join(" ")}" fill="none" stroke="#3f6078" stroke-width="4"/>
    <polyline class="visited" fill="none" stroke="var(--accent)" stroke-width="4"/>
    ${i.map(([a,l])=>`<circle cx="${a}" cy="${l}" r="4" fill="#bcdaeb"/>`).join("")}
    ${[0,1,5,8,10,12,15,18].map(a=>`<text x="${i[a][0]}" y="${i[a][1]-12}" text-anchor="middle" font-size="12" fill="#e0ecf6">${a?"P"+a:"HOME"}</text>`).join("")}
    <circle class="current" r="9" fill="var(--accent)" stroke="#fff" stroke-width="3"/>
    </svg><div class="player"><button class="round" aria-label="\u64AD\u653E\u8DEF\u7EBF">${j("play")}</button><input type="range" min="0" max="20" value="1" aria-label="\u5F53\u524D\u822A\u70B9"></div>
    <div class="caption">A \u8DEF\u7EBF \xB7 \u6309\u914D\u7F6E\u7ED8\u5236 \xB7 \u975E\u5B9E\u8F66\u8F68\u8FF9</div></div>
    <article><small>03 / NAVIGATION</small><h3>\u4E00\u6761\u8DEF\u7EBF\uFF0C\u4E8C\u5341\u4E2A\u822A\u70B9\u3002</h3>
    <p>\u62D6\u52A8\u8FDB\u5EA6\u6761\u6216\u64AD\u653E\u8DEF\u7EBF\uFF0C\u770B\u56E2\u961F\u600E\u6837\u628A\u89C6\u89C9\u4EFB\u52A1\u5206\u914D\u5230\u6BCF\u4E2A\u505C\u9760\u70B9\u3002</p>
    <div class="result"></div><p class="coords"></p>
    <details open><summary>\u89C6\u89C9\u4E0E\u5BFC\u822A\u5982\u4F55\u914D\u5408\uFF1F</summary><p>\u961F\u53CB\u5B8C\u6210\u5EFA\u56FE\u4E0E\u5BFC\u822A\u3002\u6211\u8D1F\u8D23\u6A21\u578B\u8BAD\u7EC3\u548C\u89C6\u89C9\u540E\u5904\u7406\u3002\u673A\u5668\u4EBA\u5230\u8FBE\u6307\u5B9A\u822A\u70B9\u540E\uFF0C\u7A0B\u5E8F\u6309\u4EFB\u52A1\u8C03\u7528\u76F8\u673A\u548C\u5BF9\u5E94\u7684\u8BC6\u522B\u6A21\u5757\u3002</p><p>\u4F8B\u5982 P1 \u5224\u65AD\u4EA4\u901A\u706F\uFF0CP10 \u8BFB\u53D6\u4EEA\u8868\uFF0CP18 \u81F3 P19 \u4E4B\u95F4\u5F55\u5236\u89C6\u9891\uFF0C\u505C\u8F66\u540E\u518D\u7EDF\u8BA1\u7535\u52A8\u8F66\u3002</p></details>
    </article>`;let o=t.querySelector("input"),n=t.querySelector("button"),c;function s(){let a=Number(o.value);t.querySelector(".current").setAttribute("transform",`translate(${i[a]})`),t.querySelector(".visited").setAttribute("points",i.slice(0,a+1).join(" ")),t.querySelector(".result").textContent=`${a?"P"+a:"HOME"}\u3000\xB7\u3000${ot[a][2]}`,t.querySelector(".coords").textContent=`X = ${ot[a][0].toFixed(3)} m\u3000 Y = ${ot[a][1].toFixed(3)} m`}function r(){clearInterval(c),c=null,n.innerHTML=j("play"),n.setAttribute("aria-label","\u64AD\u653E\u8DEF\u7EBF")}return n.onclick=()=>{if(c)return r();+o.value==20&&(o.value=0,s()),n.innerHTML=j("pause"),n.setAttribute("aria-label","\u6682\u505C\u8DEF\u7EBF"),c=setInterval(()=>{o.stepUp(),s(),+o.value==20&&r()},850)},o.oninput=()=>{r(),s()},s(),r}var xt=(t,i)=>`<small>${t}</small><h2 id="panel-title">${i}</h2>`;function Bt({sync:t,goTo:i,home:o,project:n,fly:c,fps:s,getGain:r,setGain:a}){let l=document.querySelector("#drawer"),m=l.querySelector("#content"),g;function y(x=()=>t(!0)){g?.(),g=null,l.close(),x()}l.querySelector(".close").onclick=()=>y(),l.oncancel=x=>{x.preventDefault(),y()},l.addEventListener("click",x=>{x.target===l&&y()});function z(x,f){if(l.dataset.view=x,g?.(),g=null,x==="gallery")g=Rt(m,f);else if(x==="awards")m.innerHTML=xt("MILESTONES","\u8363\u8A89\u8BB0\u5F55")+`<div class="awards">${ct.map(([p,b,d,v,h])=>`
        <section><small>${p}</small><div><b>${b}</b><p>${d}</p></div><strong>${v}${h?"<br>"+h:""}</strong></section>`).join("")}</div>`;else if(x==="about")m.innerHTML=qt();else if(x==="map"){let p=h=>h===F?{x:77,y:14}:{x:50+h.x*.785,y:50+h.z*.826},b=Math.hypot(F.x,F.z),d={x:50+F.x*38/b*.785,y:50+F.z*38/b*.826},v=p(F);m.innerHTML=xt("STATION MAP","\u5E7F\u573A\u5BFC\u89C8")+`<p>\u70B9\u7AD9\u540D\u76F4\u63A5\u5230\u7AD9\uFF0C\u6309 E \u4E92\u52A8\u3001\u770B\u7167\u7247\u6216\u4E58\u5750\u6469\u5929\u8F6E\u3002\u6309 F \u5F00\u542F\u65E0\u4EBA\u673A\u822A\u62CD\uFF0C\u6309 T \u642D\u4E58\u73AF\u7EBF\u3002<br>\u6BCF\u7EC4\u8DF3\u53F0\u7684\u6700\u9AD8\u5904\u85CF\u7740\u4E00\u9897\u661F\uFF0C\u843D\u5728\u53F0\u4E0A\u5C31\u80FD\u6536\u96C6\u3002</p>
        <div class="map-actions">
          <button type="button" class="primary" id="start-aerial">${j("expand")} \u65E0\u4EBA\u673A\u822A\u62CD</button>
        </div>
        <div class="floor">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <ellipse cx="50" cy="50" rx="31" ry="32"/>
            ${lt.map(h=>`<line x1="50" y1="50" x2="${50+h.x*.785}" y2="${50+h.z*.826}"/>`).join("")}
            <line x1="${d.x.toFixed(1)}" y1="${d.y.toFixed(1)}" x2="${v.x}" y2="${v.y}" stroke-dasharray="1.8 1.2"/>
          </svg>
          ${Lt.map((h,C)=>{let A=p(h);return`<button data-go="${h.id}" style="left:${A.x}%;top:${A.y}%">${C?C+" ":j("pin")}${h.site}</button>`}).join("")}
        </div>`,m.querySelector("#start-aerial").onclick=()=>y(()=>c?.())}else if(x==="pause"){let v=function(){p.textContent="\u5207\u6362\u65F6\u6BB5 \xB7 "+document.querySelector("#sky-name").textContent,b.textContent=d.title,b.hidden=d.hidden};m.innerHTML=xt("SKYBOUND EXPRESS"+(s()?"\u3000\xB7\u3000"+s()+" FPS":""),"\u6F2B\u6E38\u6682\u505C")+`
        <div class="pause-info">
          <p>WASD \u79FB\u52A8\u3000\xB7\u3000Shift \u5954\u8DD1\u3000\xB7\u3000\u7A7A\u683C\u8DF3\u8DC3\u6216\u957F\u6309\u8FDE\u8DF3<br>\u9F20\u6807\u8F6C\u5411\u3000\xB7\u3000E \u4E92\u52A8\u3000\xB7\u3000M \u5BFC\u89C8\u3000\xB7\u3000F \u822A\u62CD\u3000\xB7\u3000R \u56DE\u5E7F\u573A<br>T \u4E58\u8F66 / \u5C31\u8FD1\u4E0B\u8F66\u3000\xB7\u3000N \u5207\u6362\u65F6\u6BB5\u3000\xB7\u3000U \u73AF\u5883\u97F3</p>
          <label>\u89C6\u89D2\u7075\u654F\u5EA6 <output>${r().toFixed(2)} \xD7</output>
            <input type="range" aria-label="\u89C6\u89D2\u7075\u654F\u5EA6" min=".35" max="2.5" step=".05" value="${r()}">
          </label>
          <button class="secondary" id="next-time"></button>
          <button class="secondary" id="sound"></button>
          <button class="primary" id="resume">${j("play")} \u7EE7\u7EED\u6F2B\u6E38</button>
          <button class="secondary" id="see-map">\u5E7F\u573A\u5BFC\u89C8</button>
          <button class="secondary" id="leave">\u56DE\u5230\u9996\u9875</button>
        </div>`,m.querySelector("input").oninput=h=>{let C=h.target.valueAsNumber;a(C),m.querySelector("output").textContent=C.toFixed(2)+" \xD7"};let p=m.querySelector("#next-time"),b=m.querySelector("#sound"),d=document.querySelector("#audio");p.onclick=()=>{document.querySelector(".skies button:last-child").click(),v()},b.onclick=()=>{d.click(),v()},v(),m.querySelector("#resume").onclick=()=>y(),m.querySelector("#see-map").onclick=()=>z("map"),m.querySelector("#leave").onclick=()=>y(o)}else{let p=G.find(d=>d.id===x)??G[0];m.innerHTML=xt("PROJECT ARCHIVE\u3000/\u3000"+p.tag,p.title)+`<div class="project-list">${G.map(d=>`<button data-project="${d.id}" aria-pressed="${p.id===d.id}">${d.short}</button>`).join("")}</div><div id="detail"></div>`;let b=m.querySelector("#detail");if(p.id==="aic")g=Pt(b),b.insertAdjacentHTML("beforeend",'<p class="footnote">\u7B2C\u516B\u5C4A\u5168\u7403\u6821\u56ED\u4EBA\u5DE5\u667A\u80FD\u7B97\u6CD5\u7CBE\u82F1\u5927\u8D5B\u3000\xB7\u3000\u667A\u6167\u793E\u533A\u3000\xB7\u3000\u5168\u56FD\u603B\u51B3\u8D5B\u4E00\u7B49\u5956</p>');else{let d=Et[p.id];b.innerHTML=`<div class="experiment note"><figure><img src="./assets/${p.id}.webp" alt="${d.alt}"><figcaption>${d.alt}</figcaption></figure>
        <article><small>\u56E2\u961F\u9879\u76EE / \u6280\u672F\u62C6\u89E3</small><h3>${p.tip}</h3>${d.captions.map((v,h)=>`<details ${h===0?"open":""}><summary>0${h+1}\u3000${v}</summary><p>${d.text[h]}</p></details>`).join("")}</article></div>`}}m.querySelectorAll("[data-photo]").forEach(p=>p.onclick=()=>z("gallery",p.dataset.photo)),m.querySelectorAll("[data-project]").forEach(p=>p.onclick=()=>z(p.dataset.project)),m.querySelectorAll("[data-enter]").forEach(p=>p.onclick=()=>y(()=>n(p.dataset.enter))),m.querySelectorAll("[data-go]").forEach(p=>p.onclick=()=>y(()=>i(p.dataset.go))),l.open||l.showModal(),m.querySelector(".contact-strip [aria-pressed=true]")?.scrollIntoView({block:"nearest",inline:"center"}),m.scrollTop=0,t()}return{open:z,isOpen:()=>l.open}}var J=[{name:"\u6674\u7A7A\u6D77\u5CB8",sky:["#1065b5","#33ade6","#a1efff","#fff7ce"],glow:"#fff2ac",cloud:["#fffef2","#cef3ff","#89c8ee"],sea:["#69dbeb","#168ac0","#0e5c98"],land:["#8bc8da","#50a7c5","#27799d"],fill:14085375,sun:16773593,fog:12051702},{name:"\u843D\u65E5\u822A\u7EBF",sky:["#463f88","#bf7db0","#ffac82","#ffea99"],glow:"#ffe093",cloud:["#ffeabc","#ffb496","#ac6a93"],sea:["#fdc795","#bc7696","#363868"],land:["#dc90a2","#a8688f","#5c4b79"],fill:16759740,sun:16763508,fog:16758411},{name:"\u661F\u591C\u73AF\u7EBF",sky:["#040e2f","#142a66","#265097","#59b6c4"],glow:"#c6fbff",cloud:["#7fa2de","#446da5","#1a3367"],sea:["#347595","#164376","#061936"],land:["#306795","#204375","#0f2654"],fill:7904222,sun:10009338,fog:2508410}];function Nt(t,i){let o=t.getContext("2d"),n=J[i],c=Math.min(1.6,devicePixelRatio,2200/innerWidth),s=t.width=Math.round(innerWidth*c),r=t.height=Math.round(innerHeight*c),a=Math.min(s/1.45,r),l=r*(s<r?.5:.68),m=1927,g=()=>(m=Math.imul(16807,m)>>>0,m/4294967296),y=(d,v,h)=>{let C=o.createLinearGradient(0,d,0,v);return h.forEach((A,S)=>C.addColorStop(S/(h.length-1),A)),C};function z(d,v,h,C,A){o.fillStyle=A,o.beginPath(),o.ellipse(d,v,h,C,0,0,Math.PI*2),o.fill()}let x=s*(s<r?.74:.81),f=r*(s<r?.15:.21);if(o.fillStyle=y(0,l,n.sky),o.fillRect(0,0,s,l+2),i===2)for(let d=0;d<440;d++){let v=g(),h=g()*s,C=g()*l*.9;z(h,C,v*1.65,v*1.65,"#ffffffc9"),d%27===0&&(o.fillStyle="#ffffff88",o.fillRect(h-5,C,10,1),o.fillRect(h,C-5,1,10))}let p=o.createRadialGradient(x,f,4,x,f,a*.32);p.addColorStop(0,n.glow),p.addColorStop(.24,n.glow+"55"),p.addColorStop(1,n.glow+"00"),z(x,f,a*.32,a*.32,p),z(x,f,a*.044,a*.044,i===2?"#c7f7ff":"#fffdea");function b(d,v,h){let C=[];for(let S=0;S<22;S++){let L=S/21*2-1,T=Math.sqrt(1-L*L),N=(.09+T*(.13+g()*.22))*h;C.push([d+h*L*.93,v-h*T*(.095+g()*.24),N])}let A=y(v-h*.62,v+h*.1,n.cloud);for(let[S,L,T]of C)z(S,L,T*1.35,T,A);for(let[S,L,T]of C)z(S,L+T*.5,T*1.49,T*.73,y(L-T*.22,v+h*.36,[n.cloud[0]+"84",n.cloud[1],n.cloud[2]]));for(let S=0;S<24;S++){let L=g()*2-1;z(d+h*L*1.07,v-h*g()*.15,h*(.04+g()*.21),h*g()*.025,n.cloud[0]+"99")}}o.globalAlpha=.35;for(let d=0;d<35;d++)z(s*g(),g()*l,a*(g()*.13+.02),a*(7e-4+g()*.0015),n.cloud[0]);o.globalAlpha=1,b(.035*s,l*.56,a*.235),b(.985*s,l*.53,a*.34),b(.6*s,l*.79,a*.3),b(.34*s,l*.92,a*.29);for(let d=0;d<10;d++)b(s*d/9,l*(.97+g()*.14),a*(.095+g()*.22));o.fillStyle=y(l,r,n.sea),o.fillRect(0,l,s,r-l);for(let d=0;d<1500;d++){let v=g(),h=g()*s;o.fillStyle=Math.abs(h-x)<a*(g()*.24+.05)?n.glow+"ba":"#d5ffff47",o.fillRect(h,l+v*(r-l),a*(.001+g()*.032)*(.25+v),1+v*1.8)}for(let d=0;d<3;d++)for(let v of[-1,1]){let h=v===1?.44-d*.115:.64-d*.12,C=l+d*a*.048;o.beginPath(),o.moveTo(v===1?s:0,C);for(let A=0;A<=180;A++){let S=A/180,L=h*s*S,T=(.16+d*.035)*a*Math.pow(1-S,.63)*(.73+.15*Math.sin(S*16+d*3)+.07*Math.sin(S*33)+g()*.045);o.lineTo(v===1?s-L:L,C-T)}o.closePath(),o.fillStyle=n.land[d],o.fill()}for(let d=0;d<16;d++)b(s*d/15,r+a*(.08+g()*.22),a*(.18+g()*.24))}var it=[["\u56FE 001 / \u5DE5\u7A0B\u5168\u94FE\u8DEF","\u2014 VISION \u2192 HOST \u2192 CONTROL"],["\u56FE 002 / \u4FE1\u53F7\u706F\u5224\u636E","\u2014 HSV / 2-FRAME CONFIRM"],["\u56FE 003 / \u6EDA\u7403\u95ED\u73AF\u54CD\u5E94","\u2014 CASCADE PID \xB7 DELAY COMP"],["\u56FE 004 / \u4E5D\u8DEF\u9AA8\u67B6\u91CD\u5EFA","\u2014 WS63 / QUATERNION FILTER"]],W=[{id:"aic",short:"\u667A\u6167\u793E\u533A",index:"01 / 05",ink:"#ffda86",award:"\u5168\u56FD\u603B\u51B3\u8D5B\u4E00\u7B49\u5956 \xB7 \u7701\u8D5B\u4E00\u7B49\u5956",title:"AIC \u667A\u6167\u793E\u533A\u673A\u5668\u4EBA",role:"\u5206\u5DE5\uFF1A\u6A21\u578B\u8BAD\u7EC3\u4E0E\u5168\u90E8\u89C6\u89C9\u540E\u5904\u7406\uFF08\u961F\u53CB\u8D1F\u8D23\u5BFC\u822A\u5EFA\u56FE\uFF09",desc:"\u8D5B\u9898\u4E00\u5171 20 \u4E2A\u822A\u70B9\uFF0C\u8981\u8BC6\u522B\u4FE1\u53F7\u706F\u3001\u697C\u5B87\u706B\u70B9\u3001\u53CC\u9488\u8868\u76D8\u3001\u70ED\u533A\u548C\u505C\u8F66\u533A\u3002\u6211\u628A\u68C0\u6D4B\u7ED3\u679C\u540E\u9762\u7684\u51E0\u4F55\u5F52\u5C5E\u3001\u6297\u53CD\u5149\u548C\u591A\u5E27\u6295\u7968\u5168\u5199\u4E86\u4E00\u904D\u3002",bullets:["\u8BAD\u7EC3 YOLO11n\uFF08640 \u8F93\u5165\uFF09\u5E76\u8F6C\u5230\u677F\u7AEF RKNN \u63A8\u7406\uFF0C\u914D\u5408 OCR \u8BFB\u697C\u540D\u548C\u8F66\u724C","\u8BBE\u4E86\u53D6\u666F\u4E2D\u5FC3 3.5% \u7684\u7F13\u51B2\u533A\uFF0C\u9632\u6B62\u4E24\u680B\u697C\u540C\u6846\u65F6\u628A\u9694\u58C1\u697C\u706B\u70B9\u7B97\u9519\u5F52\u5C5E","\u505C\u8F66\u533A\u6309 20 Hz \u91C7\u6837\uFF0C\u6700\u8FD1 10 \u5E27\u7F6E\u4FE1\u6295\u7968\uFF0860% \u9996\u5224 / 75% \u6539\u5224\uFF09\u8FC7\u6EE4\u8BEF\u68C0"],tags:["YOLO11n","RKNN","OpenCV","OCR","HSV \u8FDE\u901A\u57DF","\u591A\u5E27\u72B6\u6001\u673A"],img:"./assets/gallery/aic.webp"},{id:"robo",short:"\u4FA6\u67E5\u673A\u5668\u4EBA",index:"02 / 05",ink:"#5eead4",award:"\u5168\u56FD\u4E8C\u7B49\u5956 \xB7 RoboCup \u4E2D\u56FD\u8D5B",title:"RoboCup \u516C\u5171\u5B89\u5168\u4FA6\u67E5\u673A\u5668\u4EBA",role:"\u5206\u5DE5\uFF1A\u4E0A\u4F4D\u673A\u89C6\u89C9\u3001\u8DEF\u5F84\u7ED5\u884C\u4E0E\u4E32\u53E3\u534F\u540C\u63A7\u5236",desc:"3.2 \xD7 4.4 \u7C73\u7684\u573A\u5730\uFF0CRK3588 \u8D1F\u8D23\u524D\u89C6\u9053\u8DEF\u5206\u5272\u3001\u7EAF\u8FFD\u8E2A\u5FAA\u8FF9\u548C\u969C\u788D\u7ED5\u884C\uFF0C\u8FDB\u77ED\u6DB5\u6D1E\u540E\u518D\u7FFB\u4E91\u53F0\u62CD\u4E24\u4FA7\u56FE\u5361\u3002",bullets:["RK3588 \u505A\u9053\u8DEF\u5206\u5272\u5E76\u6295\u5F71\u5230\u4FEF\u89C6\u5E73\u9762\u627E\u4E2D\u5FC3\u7EBF\uFF0C\u7EAF\u8FFD\u8E2A\u7B97\u8F6C\u5411\u66F2\u7387\u53D1\u7ED9 STM32","\u524D\u89C6\u969C\u788D\u6309\u6846\u5E95\u6295\u5F71\u7ED3\u5408\u5269\u4F59\u91CC\u7A0B\u8FC7\u6EE4\uFF0C\u8FDE\u7EED 3 \u5E27\u786E\u8BA4\u540E\u5012\u56DE\u8DEF\u53E3\u5C01\u8FB9\u91CD\u7B97\u8DEF\u7EBF","\u6DB5\u6D1E\u505C\u8F66 2 \u79D2\u62CD\u7B2C\u4E00\u9762\uFF0C\u4E91\u53F0\u7FFB 180\xB0 \u7B49 3 \u79D2\u62CD\u7B2C\u4E8C\u9762\uFF0C\u8FDE\u7EED 3 \u5E27\u540C\u7C7B\u540C\u53F7\u4E14\u76F8\u4F3C\u5EA6 \u2265 0.5 \u786E\u8BA4"],tags:["RK3588","\u9053\u8DEF\u5206\u5272","\u7EAF\u8FFD\u8E2A","STM32","\u4E32\u53E3\u534F\u540C","\u4E91\u53F0\u63A7\u5236"],img:"./assets/robo.webp"},{id:"ball",short:"\u5E73\u8861\u6EDA\u7403",index:"03 / 05",ink:"#ff9b71",award:"\u6C5F\u82CF\u7701\u4E00\u7B49\u5956 \xB7 TI \u676F\u7535\u8D5B H \u9898",title:"\u8F66\u8F7D\u5E73\u8861\u6EDA\u7403\u8FD0\u52A8\u63A7\u5236\u7CFB\u7EDF",role:"\u5206\u5DE5\uFF1A\u89C6\u89C9\u6D4B\u901F\u3001\u5206\u6BB5\u6807\u5B9A\u3001\u5EF6\u8FDF\u8865\u507F\u4E0E\u5E73\u8861\u63A7\u5236",desc:"\u5C0F\u8F66\u4E00\u8FB9\u5FAA\u8FF9\uFF0C\u4E00\u8FB9\u8BA9\u8F68\u9053\u4E0A\u7684\u94A2\u7403\u7A33\u5728\u6307\u5B9A\u523B\u5EA6\u3002\u9999\u6A59\u6D3E\u6D4B\u7403\u5FC3\u548C\u901F\u5EA6\uFF0C\u5E73\u8861\u677F\u8DD1\u4E32\u7EA7 PID\uFF0C\u5E95\u76D8\u677F\u5355\u72EC\u8D70\u9ED1\u7EBF\u3002",bullets:["\u88C1\u51FA\u767D\u8272\u7BA1\u9053\u533A\u57DF\uFF0CYOLO \u627E\u5019\u9009\u6846\u540E\u518D\u5BFB\u5706\u5FC3\uFF0C\u6EE4\u6389\u504F\u79BB\u8F74\u7EBF\u7684\u91D1\u5C5E\u9AD8\u5149\u70B9","\u6309 A \u7AEF\u3001\u73B0\u573A\u96F6\u4F4D\u3001B \u7AEF\u5206\u5DE6\u53F3\u4E24\u6BB5\u6807\u5B9A\uFF0C\u628A\u50CF\u7D20\u4F4D\u7F6E\u6362\u7B97\u5230 \u221212.5 ~ +12.5 cm","\u4E94\u5E27\u6D4B\u901F\u52A0 \u03B1-\u03B2 \u8DDF\u8E2A\u8865\u507F\u6700\u591A 80 ms \u5EF6\u8FDF\uFF0C\u518D\u4EA4\u7ED9\u4E32\u7EA7 PID \u8C03\u6446\u6746"],tags:["\u9999\u6A59\u6D3E","YOLO","\u5206\u6BB5\u6807\u5B9A","\u03B1-\u03B2 \u8DDF\u8E2A","\u4E32\u7EA7 PID","STM32"],img:"./assets/ball.webp"},{id:"ws63",short:"\u4EBA\u4F53\u52A8\u6355",index:"04 / 05",ink:"#a5b4fc",award:"\u5168\u56FD\u4E09\u7B49\u5956 \xB7 \u4E1C\u90E8\u8D5B\u533A\u4E00\u7B49\u5956",title:"\u6D77\u601D WS63 \u4E5D\u8DEF\u65E0\u7EBF\u4EBA\u4F53\u52A8\u6355",role:"\u5206\u5DE5\uFF1A\u591A\u8282\u70B9\u91C7\u6837\u3001\u56DB\u5143\u6570\u6EE4\u6CE2\u4E0E\u9AA8\u67B6\u91CD\u5EFA",desc:"\u4E94\u5757 WS63 \u6302\u4E5D\u9897 BNO085 \u91C7\u96C6\u5168\u8EAB\u59FF\u6001\uFF0C\u7F51\u5173\u6536\u9F50\u540E\u6821\u51C6\u65B9\u5411\u518D\u8FDB SlimeVR\u3002",bullets:["\u6BCF\u4E2A\u80A2\u4F53 WS63 \u8282\u70B9\u7ECF CD4053 \u6A21\u62DF\u5F00\u5173\u5206\u65F6\u8BFB\u4E24\u9897 BNO085\uFF0C\u7701\u6389\u4E00\u534A\u8282\u70B9\u6570\u91CF","\u7F51\u5173\u6C47\u603B\u4E5D\u8DEF\u59FF\u6001\uFF0C\u5DE5\u4F5C\u53F0\u8D1F\u8D23\u65B9\u5411\u6821\u51C6\u548C\u8FDE\u63A5\u72B6\u6001\u76D1\u63A7\uFF0C\u518D\u5BF9\u63A5 SlimeVR","\u5904\u7406\u4E86\u56DB\u5143\u6570 \xB1q \u7B26\u53F7\u8DF3\u53D8\u5BFC\u81F4\u7684\u9AA8\u67B6\u7FFB\u8F6C\uFF0C\u5BFC\u51FA\u4E86 868 \u5E27\u8F6C\u8EAB\u548C 498 \u5E27\u62AC\u819D\u5B9E\u5F55"],tags:["\u6D77\u601D WS63","BNO085","CD4053","\u56DB\u5143\u6570\u6EE4\u6CE2","SlimeVR","\u65E0\u7EBF\u7F51\u5173"],img:"./assets/ws63.webp"},{id:"site",short:"\u4E91\u6D77\u5217\u8F66",index:"05 / 05",ink:"#7dd3fc",award:"\u5F53\u524D\u7AD9\u70B9",title:"Levi \xB7 \u4E91\u6D77\u5217\u8F66\uFF08\u672C\u7AD9\uFF09",role:"\u72EC\u7ACB\u8BBE\u8BA1\u4E0E\u5B9E\u73B0 \xB7 \u7EAF\u524D\u7AEF\u79BB\u7EBF\u53EF\u8FD0\u884C",desc:"\u5149\u5728\u7B80\u5386\u91CC\u5199\u51E0\u884C\u9879\u76EE\u540D\u592A\u5E72\u4E86\uFF0C\u5E72\u8106\u7528 Three.js \u642D\u4E86\u5957\u5E26\u73AF\u7EBF\u5217\u8F66\u548C\u56DB\u4E2A\u8D5B\u573A\u7684\u7F51\u9875\uFF0C\u70B9\u5F00\u5C31\u80FD\u81EA\u5DF1\u62D6\u6ED1\u5757\u8BD5\u3002",bullets:["\u5B9E\u65F6 Three.js \u5217\u8F66\u3001\u4E09\u65F6\u6BB5\u5929\u7A7A\uFF0C\u5916\u52A0\u53EF\u6B65\u884C\u3001\u4E58\u8F66\u548C\u822A\u62CD\u7684 116 \u7C73\u4E09\u7EF4\u5E7F\u573A","\u56DB\u4E2A\u8D5B\u573A\u6309\u8D5B\u9898\u5C3A\u5BF8\u548C\u5224\u636E\u91CD\u5199\uFF0C\u89E3\u538B\u540E\u53CC\u51FB\u79BB\u7EBF\u6587\u4EF6\u4E5F\u80FD\u6B63\u5E38\u6253\u5F00","\u6CA1\u6709\u540E\u7AEF\uFF0C\u4E5F\u6CA1\u6709\u57CB\u70B9\u811A\u672C\uFF0C\u7EAF\u9759\u6001\u6587\u4EF6\u5C31\u80FD\u8DD1"],tags:["Three.js","WebGL 2","JavaScript","Web Audio","Canvas 2D"],img:null}],Zt=[["bay","01","\u63FD\u6708\u6E7E \xB7 \u65E5\u843D"],["aic","02","\u5510\u5C71 \xB7 AIC \u603B\u51B3\u8D5B"],["bridge","03","\u84DD\u8272\u5F27\u7EBF"],["pier","04","\u63FD\u6708\u6E7E \xB7 \u5165\u591C"],["maple","05","\u5C42\u6797"],["cat","06","\u9760\u8FD1\u4E00\u70B9"],["clouds","07","\u9C7C\u9CDE\u4E91"]],te=t=>t.includes("\u4E00\u7B49")?["medal-gold","I"]:t.includes("\u4E8C\u7B49")?["medal-silver","II"]:["medal-bronze","III"];function ee(){return`
  <section id="overture" aria-label="\u5DE5\u7A0B\u5E8F\u7AE0">
    <div class="l-container">
      <div class="overture-grid">
        <div class="story-col">
          <article class="chapter active" data-chapter="0">
            <div class="l-eyebrow"><b></b>01 / ABOUT</div>
            <h2>\u6A21\u578B\u8DD1\u901A\uFF0C<br><span>\u53EA\u662F\u5F00\u59CB\u3002</span></h2>
            <p>\u5728\u7535\u8111\u4E0A\u6D4B\u5F97\u597D\u597D\u7684\u6743\u91CD\uFF0C\u4E0A\u8F66\u4E4B\u540E\u603B\u80FD\u9047\u5230\u70B9\u610F\u5916\uFF1A\u573A\u5730\u53CD\u5149\u3001\u76EE\u6807\u906E\u6321\u3001\u5E27\u7387\u6CE2\u52A8\uFF0C\u6216\u8005\u56FE\u4F20\u665A\u5230\u51E0\u5341\u6BEB\u79D2\u3002</p>
            <p>\u6240\u4EE5\u6211\u5E72\u5F97\u6700\u591A\u7684\u5176\u5B9E\u662F\u540E\u534A\u6BB5\u7684\u4E8B\u3002\u628A\u89C6\u89C9\u540E\u5904\u7406\u3001\u6807\u5B9A\u3001\u4E0A\u4F4D\u673A\u901A\u4FE1\u548C\u5E95\u76D8\u63A7\u5236\u63A5\u987A\uFF0C\u8BA9\u4E1C\u897F\u771F\u80FD\u5728\u8D5B\u573A\u4E0A\u7A33\u7A33\u8DD1\u5B8C\u3002</p>
            <div class="chapter-links">
              <a href="#stack">\u76F4\u63A5\u770B\u6280\u672F\u6808 \u2193</a>
              <button type="button" data-jump-chapter="1">\u8BD5\u4E00\u4E0B\u4FE1\u53F7\u706F\u5224\u636E \u2193</button>
            </div>
          </article>

          <article class="chapter" data-chapter="1">
            <div class="l-eyebrow"><b></b>02 / AIC \u667A\u6167\u793E\u533A \xB7 \u56FD\u4E00</div>
            <h2>\u4EAE\u7740\u7684\uFF0C<br><span>\u4E0D\u4E00\u5B9A\u662F\u7EFF\u706F\u3002</span></h2>
            <p>\u6BD4\u8D5B\u573A\u5730\u9876\u706F\u7167\u5728\u706F\u677F\u4E0A\uFF0C\u767D\u8272\u53CD\u5149\u7684\u4EAE\u5EA6\u8DDF\u7EFF\u706F\u5DEE\u4E0D\u591A\u3002\u53EA\u6309\u4EAE\u5EA6\u5224\uFF0C\u5C0F\u8F66\u4F1A\u76F4\u63A5\u628A\u53CD\u5149\u5F53\u7EFF\u706F\u51B2\u8FC7\u53BB\u3002</p>
            <p>\u540E\u6765\u6539\u6210\u5148\u7528 YOLO11n \u6846\u51FA\u706F\u677F\uFF0C\u518D\u53BB HSV \u91CC\u770B\u7EFF\u8272\u8FDE\u901A\u57DF\u5360\u4E86\u591A\u5C11\uFF0C\u987A\u4FBF\u7B49\u8FDE\u7EED\u4E24\u5E27\u7ED3\u679C\u4E00\u81F4\u624D\u653E\u884C\u3002</p>
            <div class="chapter-widget">
              <div class="cw-head"><span>\u672C\u5730\u6F14\u793A \xB7 \u4FE1\u53F7\u706F\u5224\u636E</span><b>HSV + 2-FRAME</b></div>
              <div class="cw-btns" id="light-presets">
                <button type="button" class="cw-btn" data-light="green" aria-pressed="true">\u6B63\u5E38\u7EFF\u706F</button>
                <button type="button" class="cw-btn" data-light="glare" aria-pressed="false">\u767D\u8272\u53CD\u5149</button>
                <button type="button" class="cw-btn" data-light="red" aria-pressed="false">\u7EA2\u706F</button>
              </div>
              <div class="cw-slider">
                <label><span>\u6700\u5927\u7EFF\u8272\u8FDE\u901A\u57DF\u5360\u6BD4</span><output id="green-out">12%</output></label>
                <input id="green-range" type="range" min="0" max="20" value="12" aria-label="\u6700\u5927\u7EFF\u8272\u8FDE\u901A\u57DF\u5360\u6BD4">
              </div>
            </div>
            <div class="chapter-links">
              <button type="button" data-jump-project="0">\u770B AIC \u667A\u6167\u793E\u533A\u9879\u76EE \u2197</button>
              <button type="button" data-jump-chapter="2">\u4E0B\u4E00\u8282\uFF1A\u5E73\u8861\u6EDA\u7403 \u2193</button>
            </div>
          </article>

          <article class="chapter" data-chapter="2">
            <div class="l-eyebrow"><b></b>03 / TI \u676F\u7535\u8D5B H \u9898 \xB7 \u7701\u4E00</div>
            <h2>\u8BA9\u94A2\u7403\u505C\u5728<br><span>\u96F6\u70B9\u4E0A\u3002</span></h2>
            <p>\u9999\u6A59\u6D3E\u5728\u4E0A\u65B9\u4FEF\u62CD\u627E\u7403\u5FC3\uFF0C\u6309\u4E24\u7AEF\u70B9\u548C\u96F6\u4F4D\u5206\u6BB5\u6807\u5B9A\u6210\u5398\u7C73\u3002\u95EE\u9898\u5728\u4E8E\u56FE\u4F20\u548C\u8235\u673A\u90FD\u6709\u5EF6\u8FDF\uFF0C\u6309\u65E7\u753B\u9762\u53BB\u8C03\u6446\u6746\uFF0C\u7403\u53EA\u4F1A\u8D8A\u6643\u8D8A\u5927\u3002</p>
            <p>\u52A0\u4E86\u4E94\u5E27\u6D4B\u901F\u548C \u03B1-\u03B2 \u8DDF\u8E2A\uFF0C\u628A\u5EF6\u8FDF\u5F80\u524D\u8865\u4E86\u6700\u591A 80 ms\uFF0C\u518D\u8FDB\u4E32\u7EA7 PID\uFF0C\u7403\u624D\u7B97\u7A33\u4E0B\u6765\u3002</p>
            <div class="chapter-widget">
              <div class="cw-head"><span>\u672C\u5730\u6F14\u793A \xB7 \u5EF6\u8FDF\u8865\u507F</span><b>CASCADE PID</b></div>
              <div class="cw-slider" style="margin-top:0">
                <label><span>\u5EF6\u8FDF\u524D\u9988\u8865\u507F</span><output id="delay-out">0 ms</output></label>
                <input id="delay-range" type="range" min="0" max="80" step="5" value="0" aria-label="\u5EF6\u8FDF\u524D\u9988\u8865\u507F">
              </div>
              <div class="cw-btns" style="margin-top:10px">
                <button type="button" class="cw-btn" id="preset-delay-0" aria-pressed="true">\u4E0D\u8865\u507F (0 ms)</button>
                <button type="button" class="cw-btn" id="preset-delay-80" aria-pressed="false">\u8865 80 ms</button>
              </div>
              <div class="cw-metrics">
                <div class="cw-metric"><small>\u9884\u8BA1\u8D85\u8C03\u91CF</small><strong id="ball-over">42.0 %</strong></div>
                <div class="cw-metric"><small>\u56DE\u5230\u96F6\u70B9\u8017\u65F6</small><strong id="ball-time">4.80 s</strong></div>
              </div>
            </div>
            <div class="chapter-links">
              <button type="button" data-jump-project="2">\u770B\u5E73\u8861\u6EDA\u7403\u9879\u76EE \u2197</button>
              <button type="button" data-jump-chapter="3">\u4E0B\u4E00\u8282\uFF1A\u4E5D\u8DEF\u52A8\u6355 \u2193</button>
            </div>
          </article>

          <article class="chapter" data-chapter="3">
            <div class="l-eyebrow"><b></b>04 / \u6D77\u601D WS63 \xB7 \u56FD\u4E09</div>
            <h2>\u4E5D\u8DEF IMU\uFF0C<br><span>\u62FC\u51FA\u4E00\u4E2A\u9AA8\u67B6\u3002</span></h2>
            <p>\u56DB\u80A2\u5404\u7ED1\u4E00\u5757 WS63\uFF0C\u9760 CD4053 \u5206\u65F6\u8BFB\u4E24\u9897 BNO085\uFF0C\u52A0\u4E0A\u80F8\u53E3\u4E00\u5757\u53C2\u8003\u8282\u70B9\uFF0C\u4E00\u5171\u4E5D\u8DEF\u59FF\u6001\u53D1\u7ED9 SlimeVR\u3002</p>
            <p>\u56DB\u5143\u6570\u91CC\u7684 <code>q</code> \u548C <code>-q</code> \u4EE3\u8868\u540C\u4E00\u4E2A\u59FF\u6001\uFF0C\u4F46\u7B26\u53F7\u7A81\u7136\u7FFB\u4E00\u4E0B\uFF0C\u753B\u9762\u91CC\u7684\u4EBA\u5C31\u4F1A\u539F\u5730\u62BD\u98CE\u3002\u5148\u5BF9\u9F50\u76F8\u90BB\u5E27\u7684\u7B26\u53F7\uFF0C\u518D\u6EE4\u6389\u8DF3\u53D8\u70B9\uFF0C\u5C31\u6B63\u5E38\u4E86\u3002</p>
            <div class="chapter-widget">
              <div class="cw-head"><span>\u672C\u5730\u6F14\u793A \xB7 \u56DB\u5143\u6570\u7B26\u53F7\u8FDE\u7EED</span><b>WS63 / BNO085</b></div>
              <div class="cw-btns" id="quat-toggle">
                <button type="button" class="cw-btn" data-quat="raw" aria-pressed="false">\u539F\u59CB\u6570\u636E\uFF08\u6709\u7FFB\u8F6C\uFF09</button>
                <button type="button" class="cw-btn" data-quat="fixed" aria-pressed="true">\u5F00\u542F\u7B26\u53F7\u5BF9\u9F50</button>
              </div>
            </div>
            <div class="chapter-links">
              <button type="button" data-jump-project="3">\u770B WS63 \u52A8\u6355\u9879\u76EE \u2197</button>
              <a href="#stack">\u770B\u5B8C\u6574\u6280\u672F\u6808 \u2193</a>
            </div>
          </article>
        </div>

        <aside class="stage-col" aria-label="\u7AE0\u8282\u4E92\u52A8\u56FE\u793A">
          <div class="diagram-frame">
            <div class="diagram-top">
              <span class="fig-id" id="fig-id">${it[0][0]}</span>
              <span class="fig-tag" id="fig-tag">${it[0][1]}</span>
            </div>
            <div class="diagram-panels">
              <div class="d-panel active" data-diagram="0">
                <svg class="pipe-svg" viewBox="0 0 520 360" fill="none" aria-hidden="true">
                  <defs>
                    <linearGradient id="pipe-g1" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stop-color="#ffda86" stop-opacity=".28"/>
                      <stop offset="100%" stop-color="#5eead4" stop-opacity=".1"/>
                    </linearGradient>
                  </defs>
                  <path class="flow-line" d="M260 88 V130 M260 198 V240 M155 280 H365" stroke="#ffda86" stroke-width="2.2"/>
                  <rect x="70" y="22" width="380" height="66" rx="14" fill="url(#pipe-g1)" stroke="#ffda86" stroke-opacity=".55"/>
                  <text x="94" y="50" fill="#ffda86" font-size="11" font-family="Consolas">01 / PERCEPTION</text>
                  <text x="94" y="72" fill="#fffaf0" font-size="16" font-weight="700">YOLO11n \xB7 \u9053\u8DEF\u5206\u5272 \xB7 OpenCV \xB7 OCR</text>
                  <rect x="70" y="132" width="380" height="66" rx="14" fill="rgba(16,38,62,.88)" stroke="#5eead4" stroke-opacity=".55"/>
                  <text x="94" y="160" fill="#5eead4" font-size="11" font-family="Consolas">02 / HOST &amp; POST-PROCESS</text>
                  <text x="94" y="182" fill="#fffaf0" font-size="16" font-weight="700">RK3588 (RKNN) \xB7 \u9999\u6A59\u6D3E\u4E0A\u4F4D\u673A \xB7 \u72B6\u6001\u673A</text>
                  <rect x="44" y="242" width="198" height="78" rx="14" fill="rgba(16,38,62,.88)" stroke="#ff8a65" stroke-opacity=".55"/>
                  <text x="64" y="270" fill="#ff8a65" font-size="11" font-family="Consolas">03 / MCU CONTROL</text>
                  <text x="64" y="294" fill="#fffaf0" font-size="14.5" font-weight="700">STM32 \xB7 \u4E32\u7EA7 PID \xB7 \u7EAF\u8FFD\u8E2A</text>
                  <rect x="278" y="242" width="198" height="78" rx="14" fill="rgba(16,38,62,.88)" stroke="#a5b4fc" stroke-opacity=".55"/>
                  <text x="298" y="270" fill="#a5b4fc" font-size="11" font-family="Consolas">04 / SENSING &amp; 3D</text>
                  <text x="298" y="294" fill="#fffaf0" font-size="14.5" font-weight="700">WS63 \xB7 BNO085 \xB7 Three.js</text>
                </svg>
                <p class="diagram-note">\u5F80\u4E0B\u6EDA\uFF0C\u6709\u4E09\u4E2A\u8D5B\u573A\u4E0A\u8C03\u8FC7\u7684\u5C0F\u4E1C\u897F\u53EF\u4EE5\u76F4\u63A5\u8BD5\u3002</p>
              </div>
              <div class="d-panel" data-diagram="1">
                <div class="light-rig" aria-label="\u4FE1\u53F7\u706F\u6A21\u62DF\u677F">
                  <div class="lamp" id="lamp-r" style="--c:#ff6b6b"></div>
                  <div class="lamp" id="lamp-y" style="--c:#ffd166"></div>
                  <div class="lamp on" id="lamp-g" style="--c:#5eead4"></div>
                </div>
                <div class="light-verdict">
                  <strong id="light-title"></strong>
                  <span id="light-desc"></span>
                </div>
              </div>
              <div class="d-panel" data-diagram="2">
                <div class="plot-box">
                  <svg viewBox="0 0 480 240" fill="none" aria-hidden="true">
                    <line x1="36" y1="120" x2="460" y2="120" stroke="rgba(255,218,134,.45)" stroke-dasharray="6 6"/>
                    <line x1="36" y1="24" x2="36" y2="216" stroke="rgba(255,255,255,.22)"/>
                    <line x1="36" y1="216" x2="460" y2="216" stroke="rgba(255,255,255,.22)"/>
                    <text x="410" y="112" fill="#ffda86" font-size="11" font-family="Consolas">\u96F6\u70B9 0 cm</text>
                    <path id="ball-curve" d="" stroke="#5eead4" stroke-width="3" stroke-linecap="round"/>
                  </svg>
                  <div class="plot-cap"><span>\u94A2\u7403\u4F4D\u7F6E\u54CD\u5E94 x(t)</span><span id="ball-caption"></span></div>
                </div>
              </div>
              <div class="d-panel" data-diagram="3">
                <div class="plot-box">
                  <svg viewBox="0 0 480 240" fill="none" aria-hidden="true">
                    <line x1="36" y1="120" x2="460" y2="120" stroke="rgba(255,255,255,.18)" stroke-dasharray="4 6"/>
                    <line x1="36" y1="24" x2="36" y2="216" stroke="rgba(255,255,255,.22)"/>
                    <line x1="36" y1="216" x2="460" y2="216" stroke="rgba(255,255,255,.22)"/>
                    <path id="quat-curve" d="" stroke="#ffda86" stroke-width="3" stroke-linecap="round"/>
                  </svg>
                  <div class="plot-cap"><span>BNO085 \u56DB\u5143\u6570\u5206\u91CF q_w</span><span id="quat-caption"></span></div>
                </div>
              </div>
            </div>
            <div class="diagram-dots" id="diagram-dots" aria-label="\u5207\u6362\u56FE\u793A">
              ${it.map((t,i)=>`<button type="button" class="${i===0?"active":""}" data-jump-chapter="${i}" aria-label="\u56FE 00${i+1}"></button>`).join("")}
            </div>
          </div>
        </aside>
      </div>
    </div>
  </section>

  <section id="stack" aria-label="\u6280\u672F\u6808\u77E9\u9635">
    <div class="l-container">
      <div class="l-sec-head">
        <div>
          <div class="l-eyebrow"><b></b>02 / TECH STACK</div>
          <h2>\u624B\u5934\u5E38\u7528\u7684<br><em>\u6280\u672F\u6808\u3002</em></h2>
        </div>
        <p>\u4E0D\u5199\u201C\u7CBE\u901A 85%\u201D\u90A3\u79CD\u767E\u5206\u6BD4\u3002\u4E0B\u9762\u5217\u51FA\u6765\u7684\uFF0C\u57FA\u672C\u90FD\u5728\u5B9E\u9645\u9879\u76EE\u91CC\u8E29\u8FC7\u5751\u3002</p>
      </div>
      <div class="stack-grid">
        <article class="stack-card">
          <div class="sc-top"><h3>\u8BA1\u7B97\u673A\u89C6\u89C9\u4E0E\u540E\u5904\u7406</h3><span>VISION</span></div>
          <p class="sc-wit">\u8BAD\u7EC3\u6A21\u578B\u4E4B\u5916\uFF0C\u66F4\u591A\u65F6\u95F4\u82B1\u5728\u5199\u540E\u5904\u7406\uFF0C\u5904\u7406\u53CD\u5149\u3001\u906E\u6321\u3001\u8BFB\u8868\u548C\u8DE8\u5E27\u786E\u8BA4\u3002</p>
          <div class="tag-wrap">
            <button type="button" class="tag-chip" data-jump-project="0">YOLO11n</button>
            <button type="button" class="tag-chip" data-jump-project="1">\u9053\u8DEF\u8BED\u4E49\u5206\u5272</button>
            <button type="button" class="tag-chip" data-jump-project="0">OpenCV / HSV</button>
            <button type="button" class="tag-chip" data-jump-project="0">OCR</button>
            <button type="button" class="tag-chip" data-jump-project="0">\u591A\u5E27\u7F6E\u4FE1\u6295\u7968</button>
            <button type="button" class="tag-chip" data-jump-project="0">\u7A7A\u95F4\u5F52\u5C5E\u5339\u914D</button>
          </div>
        </article>
        <article class="stack-card">
          <div class="sc-top"><h3>\u4E0A\u4F4D\u673A\u4E0E\u677F\u7AEF\u90E8\u7F72</h3><span>HOST</span></div>
          <p class="sc-wit">\u8D1F\u8D23\u628A\u6A21\u578B\u548C\u89C6\u89C9\u6D41\u6C34\u7EBF\u642C\u5230 RK3588\u3001\u9999\u6A59\u6D3E\u8FD9\u7C7B\u4E0A\u4F4D\u673A\u4E0A\uFF0C\u987A\u624B\u7BA1\u597D\u5E27\u7387\u3001\u5EF6\u8FDF\u548C\u4E32\u53E3\u3002</p>
          <div class="tag-wrap">
            <button type="button" class="tag-chip" data-jump-project="1">RK3588</button>
            <button type="button" class="tag-chip" data-jump-project="0">RKNN \u91CF\u5316\u90E8\u7F72</button>
            <button type="button" class="tag-chip" data-jump-project="2">\u9999\u6A59\u6D3E</button>
            <button type="button" class="tag-chip" data-jump-project="2">\u03B1-\u03B2 \u8DDF\u8E2A</button>
            <button type="button" class="tag-chip" data-jump-project="2">\u5EF6\u8FDF\u524D\u9988\u8865\u507F</button>
            <button type="button" class="tag-chip" data-jump-project="1">\u4E32\u53E3\u901A\u4FE1\u534F\u8BAE</button>
          </div>
        </article>
        <article class="stack-card">
          <div class="sc-top"><h3>\u5D4C\u5165\u5F0F\u4E0E\u63A7\u5236</h3><span>EMBEDDED</span></div>
          <p class="sc-wit">\u5199\u5E95\u76D8\u901A\u4FE1\u3001\u591A\u8DEF\u4F20\u611F\u5668\u91C7\u6837\uFF0C\u8FD8\u6709\u628A PID \u548C\u7EAF\u8FFD\u8E2A\u8C03\u5230\u4E0D\u4E71\u6296\u3002</p>
          <div class="tag-wrap">
            <button type="button" class="tag-chip" data-jump-project="1">STM32</button>
            <button type="button" class="tag-chip" data-jump-project="3">\u6D77\u601D WS63</button>
            <button type="button" class="tag-chip" data-jump-project="3">BNO085 \xB7 CD4053</button>
            <button type="button" class="tag-chip" data-jump-project="2">\u4E32\u7EA7 PID</button>
            <button type="button" class="tag-chip" data-jump-project="1">\u7EAF\u8FFD\u8E2A\u63A7\u5236</button>
            <button type="button" class="tag-chip" data-jump-project="3">\u56DB\u5143\u6570\u9632\u7FFB\u8F6C</button>
          </div>
        </article>
        <article class="stack-card">
          <div class="sc-top"><h3>\u8BED\u8A00\u3001\u5DE5\u5177\u548C\u524D\u7AEF</h3><span>TOOLS &amp; WEB</span></div>
          <p class="sc-wit">\u5E73\u65F6\u5199\u4EE3\u7801\u7528\u7684\u5DE5\u5177\uFF0C\u52A0\u4E0A\u7ED9\u8FD9\u4E2A\u4E3B\u9875\u624B\u5199\u7684 Three.js \u573A\u666F\u3002\u5199\u7F51\u9875\u987A\u4FBF\u5F53\u590D\u4E60\u6570\u5B66\u4E86\u3002</p>
          <div class="tag-wrap">
            <button type="button" class="tag-chip" data-jump-project="4">Three.js / WebGL</button>
            <button type="button" class="tag-chip" data-jump-project="4">JavaScript</button>
            <button type="button" class="tag-chip" data-jump-project="0">Python</button>
            <button type="button" class="tag-chip" data-jump-project="1">C / C++</button>
            <button type="button" class="tag-chip" data-jump-project="1">Linux / Git</button>
            <button type="button" class="tag-chip" data-jump-project="3">SlimeVR</button>
          </div>
        </article>
      </div>
    </div>
  </section>

  <section id="projects" aria-label="\u7CBE\u9009\u9879\u76EE">
    <div class="l-container">
      <div class="l-sec-head">
        <div>
          <div class="l-eyebrow"><b></b>03 / PROJECTS</div>
          <h2>\u505A\u8FC7\u7684\u51E0\u4E2A<span>\u9879\u76EE\u3002</span></h2>
        </div>
        <p>\u5F80\u4E0B\u6EDA\u53EF\u4EE5\u4F9D\u6B21\u7FFB\u770B\uFF0C\u4E5F\u53EF\u4EE5\u76F4\u63A5\u70B9\u5E95\u4E0B\u5207\u6362\u3002\u56E2\u961F\u9879\u76EE\u90FD\u6807\u4E86\u5404\u81EA\u7684\u5206\u5DE5\u3002</p>
      </div>
    </div>
    <div class="museum-track" id="museum-track">
      <div class="museum-sticky">
        <div class="l-container">
          <div class="museum-bar"><i id="museum-fill"></i></div>
          <div class="stage-card">
            <div class="stage-info">
              <div class="proj-meta">
                <span id="p-index"></span>
                <span class="proj-badge" id="p-award"></span>
              </div>
              <h3 id="p-title"></h3>
              <div class="proj-role" id="p-role"></div>
              <p class="proj-desc" id="p-desc"></p>
              <ul class="proj-bullets" id="p-bullets"></ul>
              <div class="tag-wrap" id="p-tags"></div>
              <div class="stage-actions">
                <button type="button" class="l-btn-primary" id="p-play">${j("cube")}<span>\u8FDB\u5165 3D \u4F53\u9A8C</span></button>
                <button type="button" class="l-btn-secondary" id="p-detail">\u67E5\u770B\u6280\u672F\u6863\u6848 \u2197</button>
              </div>
            </div>
            <div class="stage-visual" id="p-visual"></div>
          </div>
          <div class="project-dock" id="project-dock" aria-label="\u4F5C\u54C1\u7D22\u5F15">
            ${W.map((t,i)=>`<button type="button" data-dock="${i}" aria-pressed="${i===0}"><i>0${i+1}</i>${t.short}</button>`).join("")}
          </div>
        </div>
      </div>
    </div>
  </section>

  <section id="awards-sec" aria-label="\u6BD4\u8D5B\u8BB0\u5F55">
    <div class="l-container">
      <div class="l-sec-head">
        <div>
          <div class="l-eyebrow"><b></b>04 / AWARDS</div>
          <h2>\u6BD4\u8D5B<span>\u8BB0\u5F55\u3002</span></h2>
        </div>
        <p>2026 \u5E74\u6253\u4E0B\u6765\u7684\u51E0\u573A\u7ADE\u8D5B\uFF0C\u987A\u624B\u5F52\u4E86\u4E2A\u6863\u3002</p>
      </div>
      <div class="award-list">
        ${ct.map(([t,i,o,n,c])=>{let[s,r]=te(n);return`<div class="award-row">
            <span class="award-year">${t}</span>
            <span class="award-medal ${s}">${r}</span>
            <div><b>${i}</b><p>${o}</p></div>
            <div class="award-prize">${n}${c?"<br>"+c:""}</div>
          </div>`}).join("")}
      </div>
    </div>
  </section>

  <section id="gallery-sec" aria-label="\u6444\u5F71\u4F5C\u54C1">
    <div class="l-container">
      <div class="l-sec-head">
        <div>
          <div class="l-eyebrow"><b></b>05 / PHOTOS</div>
          <h2>\u968F\u4FBF\u62CD\u7684<em>\u51E0\u5F20\u3002</em></h2>
        </div>
        <p>\u4E0D\u8C03\u8F66\u7684\u65F6\u5019\u4E5F\u4F1A\u51FA\u95E8\u901B\u901B\uFF0C\u6311\u4E86\u51E0\u5F20\u987A\u773C\u7684\u653E\u5728\u8FD9\u91CC\uFF0C\u70B9\u5F00\u53EF\u4EE5\u76F4\u63A5\u8FDB\u6444\u5F71\u9986\u770B\u5927\u56FE\u3002</p>
      </div>
      <div class="gallery-rail">
        ${Zt.map(([t,i,o])=>`
          <button type="button" class="photo-card" data-open-photo="${t}">
            <img src="./assets/gallery/${t}.webp" alt="${o}" loading="lazy">
            <figcaption><b>${o}</b><span>${i} / 07</span></figcaption>
          </button>`).join("")}
      </div>
      <div class="gallery-more">
        <button type="button" class="l-btn-secondary" data-open-gallery>${j("aperture")} \u6253\u5F00\u5B8C\u6574\u6444\u5F71\u9986\uFF0818 \u5F20\uFF09 \u2197</button>
      </div>
    </div>
  </section>

  <footer id="contact">
    <div class="l-container">
      <div class="foot-hero">
        <div>
          <div class="l-eyebrow"><b></b>CONTACT</div>
          <h2>\u6709\u4E8B\u53EF\u4EE5<br><span>\u627E\u6211\u804A\u804A\u3002</span></h2>
          <span class="foot-sig">Levi</span>
        </div>
        <div class="foot-side">
          <p>\u804A\u89C6\u89C9\u3001\u5D4C\u5165\u5F0F\u3001\u6BD4\u8D5B\u9879\u76EE\uFF0C\u6216\u8005\u968F\u4FBF\u4EA4\u6D41\u70B9\u522B\u7684\u90FD\u884C\u3002</p>
          <div class="foot-links">
            <a class="l-btn-primary" href="https://github.com/Richard6011" target="_blank" rel="noopener noreferrer">GitHub (@Richard6011) \u2197</a>
            <button type="button" class="l-btn-secondary" id="foot-enter">${j("gamepad")} \u8FDB\u5165\u661F\u8F68\u5E7F\u573A</button>
            <a class="l-btn-secondary" href="#hero">\u56DE\u5230\u9876\u90E8 \u2191</a>
          </div>
        </div>
      </div>
      <div class="foot-bottom">
        <span>\xA9 2026 Levi \xB7 \u4E91\u6D77\u5217\u8F66</span>
        <span class="foot-nav">
          <a href="#overture">\u5E8F\u7AE0</a>
          <a href="#stack">\u6280\u672F\u6808</a>
          <a href="#projects">\u4F5C\u54C1</a>
          <a href="#awards-sec">\u8363\u8A89</a>
          <button type="button" data-open-gallery>\u6444\u5F71\u9986</button>
          <button type="button" data-open-about>\u5173\u4E8E\u6211</button>
        </span>
      </div>
    </div>
  </footer>`}function Dt({root:t,header:i,progress:o,enter:n,project:c,openPanel:s,onHeroChange:r}){t.innerHTML=ee();let a=e=>t.querySelector(e),l=[...t.querySelectorAll(".chapter")],m=[...t.querySelectorAll(".d-panel")],g=[...t.querySelectorAll("#diagram-dots button")],y=a("#museum-track"),z=[...document.querySelectorAll('header nav a[href^="#"]')],x=["overture","stack","projects","awards-sec","gallery-sec"];function f(e){l.forEach((u,w)=>u.classList.toggle("active",w===e)),m.forEach((u,w)=>u.classList.toggle("active",w===e)),g.forEach((u,w)=>u.classList.toggle("active",w===e)),a("#fig-id").textContent=it[e][0],a("#fig-tag").textContent=it[e][1]}t.querySelectorAll("[data-jump-chapter]").forEach(e=>{e.onclick=()=>l[Number(e.dataset.jumpChapter)]?.scrollIntoView({behavior:"smooth",block:"center"})});let p="green",b=a("#green-range"),d=a("#green-out");function v(){let e=Number(b.value);d.textContent=e+"%";let u=p==="red"?[87,20,12]:[16,22,86],{label:w,reason:$}=dt(u,e);a("#lamp-r").classList.toggle("on",p==="red"),a("#lamp-y").classList.remove("on");let M=a("#lamp-g");M.classList.toggle("on",p!=="red"),M.style.setProperty("--c",p==="glare"||e<2?"#eff7ff":"#5eead4"),a("#light-title").textContent=w==="\u7EFF\u706F"?"\u2713 \u7EFF\u706F \xB7 \u8FDE\u7EED 2 \u5E27\u786E\u8BA4\u653E\u884C":w==="\u7EA2\u706F"?"\u25A0 \u7EA2\u706F\u786E\u8BA4 \xB7 \u4FDD\u6301\u505C\u8F66":"\u2715 \u62D2\u7EDD\u8BEF\u5224 \xB7 \u5224\u5B9A\u4E3A\u767D\u8272\u53CD\u5149",a("#light-desc").textContent=$}t.querySelectorAll("#light-presets button").forEach(e=>{e.onclick=()=>{p=e.dataset.light,t.querySelectorAll("#light-presets button").forEach(u=>u.setAttribute("aria-pressed",String(u===e))),b.value=p==="green"?12:p==="glare"?1:0,v()}}),b.oninput=()=>{p==="red"&&(p="green",t.querySelectorAll("#light-presets button").forEach(e=>e.setAttribute("aria-pressed",String(e.dataset.light==="green")))),v()},v();let h=a("#delay-range"),C=a("#delay-out");function A(){let e=Number(h.value);C.textContent=e+" ms",a("#preset-delay-0").setAttribute("aria-pressed",String(e===0)),a("#preset-delay-80").setAttribute("aria-pressed",String(e===80));let u=.32+e/80*.72,w=2.2-e/80*.55,$="";for(let M=0;M<=120;M++){let H=M/120*6,B=36+M/120*424,q=120-Math.exp(-u*H)*Math.cos(w*H*2.1)*84;$+=(M?"L":"M")+B.toFixed(1)+" "+q.toFixed(1)}a("#ball-curve").setAttribute("d",$),a("#ball-over").textContent=Math.max(4,Math.round((42-e/80*34)*10)/10).toFixed(1)+" %",a("#ball-time").textContent=(4.8-e/80*2.65).toFixed(2)+" s",a("#ball-caption").textContent=e>=60?"\u5EF6\u8FDF\u8865\u507F\u5145\u5206 \xB7 \u5FEB\u901F\u8D34\u96F6":"\u5EF6\u8FDF\u8865\u507F\u504F\u4F4E \xB7 \u4ECD\u6709\u632F\u8361"}h.oninput=A,a("#preset-delay-0").onclick=()=>{h.value=0,A()},a("#preset-delay-80").onclick=()=>{h.value=80,A()},A();function S(e){let u="";for(let w=0;w<=100;w++){let $=36+w/100*424,M=.68*Math.sin(w/100*Math.PI*2.4+.4);e==="raw"&&(w>=28&&w<=42||w>=66&&w<=78)&&(M=-M),u+=(w?"L":"M")+$.toFixed(1)+" "+(120-M*78).toFixed(1)}a("#quat-curve").setAttribute("d",u),a("#quat-curve").setAttribute("stroke",e==="raw"?"#ff8a65":"#ffda86"),a("#quat-caption").textContent=e==="raw"?"\u539F\u59CB\u8F93\u51FA \xB7 \u51FA\u73B0 \xB1q \u7B26\u53F7\u8DF3\u53D8\uFF0C\u9AA8\u67B6\u7FFB\u8F6C":"\u7B26\u53F7\u8FDE\u7EED\u5DF2\u5F00\u542F \xB7 \u6CE2\u5F62\u5E73\u6ED1"}t.querySelectorAll("#quat-toggle button").forEach(e=>{e.onclick=()=>{t.querySelectorAll("#quat-toggle button").forEach(u=>u.setAttribute("aria-pressed",String(u===e))),S(e.dataset.quat)}}),S("fixed");let L=[...t.querySelectorAll("#project-dock button")],T=-1;function N(e){if(e===T)return;T=e;let u=W[e];t.style.setProperty("--proj-ink",u.ink),a("#museum-fill").style.width=(e+1)/W.length*100+"%",a("#p-index").textContent=u.index,a("#p-award").textContent=u.award,a("#p-title").textContent=u.title,a("#p-role").textContent=u.role,a("#p-desc").textContent=u.desc,a("#p-bullets").innerHTML=u.bullets.map(M=>`<li>${M}</li>`).join(""),a("#p-tags").innerHTML=u.tags.map(M=>`<span class="tag-chip">${M}</span>`).join("");let w=a("#p-play"),$=a("#p-detail");u.id==="site"?(w.innerHTML=j("gamepad")+"<span>\u8FDB\u5165 3D \u661F\u8F68\u5E7F\u573A</span>",$.textContent="\u6253\u5F00\u5173\u4E8E\u6211 \u2197"):(w.innerHTML=j("cube")+"<span>\u8FDB\u5165 3D \u4F53\u9A8C</span>",$.textContent="\u67E5\u770B\u6280\u672F\u6863\u6848 \u2197"),a("#p-visual").innerHTML=u.img?`<img src="${u.img}" alt="${u.title}">`:`<div class="meta-card-art">
          <div><div class="l-eyebrow"><b></b>META PROJECT \xB7 05</div><div class="mc-title">\u4E91\u6D77\u5217\u8F66</div></div>
          <pre>engine  : Three.js + Canvas 2D
scenes  : 1 plaza + 4 robotics labs + 18 photos
offline : true (file:// supported)
status  : running right in front of you</pre>
        </div>`,L.forEach((M,H)=>M.setAttribute("aria-pressed",String(H===e)))}N(0),a("#p-play").onclick=()=>{let e=W[T];e.id==="site"?n("hub"):c(e.id)},a("#p-detail").onclick=()=>{let e=W[T];s(e.id==="site"?"about":e.id)};function U(e){if(window.innerWidth<=960){N(e),y.scrollIntoView({behavior:"smooth"});return}let u=y.getBoundingClientRect(),w=window.scrollY+u.top,$=Math.max(1,y.offsetHeight-window.innerHeight);window.scrollTo({top:w+(e+.15)/W.length*$,behavior:"smooth"})}L.forEach(e=>{e.onclick=()=>U(Number(e.dataset.dock))}),t.querySelectorAll("[data-jump-project]").forEach(e=>{e.onclick=()=>U(Number(e.dataset.jumpProject))}),t.querySelectorAll("[data-open-photo]").forEach(e=>{e.onclick=()=>s("gallery",e.dataset.openPhoto)}),t.querySelectorAll("[data-open-gallery]").forEach(e=>{e.onclick=()=>s("gallery")}),t.querySelectorAll("[data-open-about]").forEach(e=>{e.onclick=()=>s("about")}),a("#foot-enter").onclick=()=>n("hub");let K=!0;function _(){if(document.documentElement.classList.contains("in-scene"))return;let e=window.scrollY,u=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);o&&(o.style.width=(e/u*100).toFixed(2)+"%"),i?.classList.toggle("scrolled",e>40);let w=e<window.innerHeight*1.15;w!==K&&(K=w,r?.(K));let $=window.innerHeight*.48,M=0,H=1/0;if(l.forEach((q,V)=>{let pt=q.getBoundingClientRect(),Mt=Math.abs((pt.top+pt.bottom)/2-$);Mt<H&&(H=Mt,M=V)}),f(M),window.innerWidth>960){let q=y.getBoundingClientRect(),V=Math.max(1,y.offsetHeight-window.innerHeight);if(q.top<=64&&q.bottom>=window.innerHeight){let pt=Math.min(.999,Math.max(0,(64-q.top)/V));N(Math.min(W.length-1,Math.floor(pt*W.length)))}}let B="#hero";for(let q of x){let V=document.getElementById(q);V&&V.getBoundingClientRect().top<=window.innerHeight*.38&&(B="#"+q)}z.forEach(q=>q.classList.toggle("active",q.getAttribute("href")===B))}return window.addEventListener("scroll",_,{passive:!0}),_(),{syncScroll:_,isHeroVisible:()=>K}}var k=t=>document.querySelector(t),gt=k("#viewport"),jt=k("#mission");Ct();var ae=Tt(k("#audio")),D,E,Q,O,kt,Yt,I=0,wt=!0,ft=0,rt=()=>!gt.hidden,R=Bt({sync:Y,goTo:X,home:()=>ht(!0),project:Z,fly:async()=>{rt()||await X("hub"),E?.toggleFly()},fps:()=>E?.fps,getGain:()=>E?.gain??1,setGain:t=>E?.setGain(t)});function Y(t=!1){let i=!document.hidden&&!R.isOpen(),o=rt()&&!O,n=!rt()&&!O;wt&&!n&&(ft=window.scrollY),document.documentElement.classList.toggle("in-scene",!n),k("#cover").hidden=k("header").hidden=!n,k("#hud").hidden=!o,jt.hidden=!O,!wt&&n&&ft&&window.scrollTo({top:ft,behavior:"instant"}),wt=n,Q?.active(i&&n&&(kt?.isHeroVisible()??!0)),E?.active(i&&o),O?.active(i),n&&kt?.syncScroll(),t&&o&&i&&E.lock()}function P(t,i=3200){clearTimeout(Yt),k("#notice").hidden=!t,k("#notice").textContent=t,t&&i&&(Yt=setTimeout(()=>P(""),i))}var St=new Promise(t=>{let i=document.createElement("script");i.src=k("#world-preload").href,i.onload=()=>{try{D=window.createEngine(),Q=D.cover(),Q.setSky(I),Y()}catch(o){console.warn("\u4E09\u7EF4\u9884\u89C8\u4E0D\u53EF\u7528",o)}t()},i.onerror=()=>t(),document.head.append(i)});function ut(t=0){I=(I+t+J.length)%J.length,k("#sky-name").textContent=J[I].name,k("#sky-index").textContent="0"+(I+1)+" / 03",document.documentElement.dataset.scene=["sky","sunset","night"][I],Nt(k("#weather"),I),Q?.setSky(I),E?.setSky(I)}ut();window.addEventListener("resize",()=>ut());document.querySelectorAll(".skies button").forEach((t,i)=>t.onclick=()=>ut(i?1:-1));function zt(){O?.dispose(),O=null,jt.replaceChildren(),Y(!0)}async function Z(t="aic"){if(D||await St,!D)return R.open(t);O?.dispose(),O=null;try{O=D.mission(jt,t,{exit:zt,switchTo:Z,archive:()=>R.open(t)}),Y(),P("")}catch(i){console.error(i),zt(),R.open(t)}}async function X(t="hub",i=!1){if(D||(P("\u6B63\u5728\u51C6\u5907\u5217\u8F66\u2026",0),await St),!D&&t==="gallery")return P(""),R.open("gallery");if(!D)return P("\u8BF7\u5F00\u542F WebGL 2 \u4F53\u9A8C\u6F2B\u6E38\u3002\u9879\u76EE\u6863\u6848\u4ECD\u53EF\u76F4\u63A5\u6253\u5F00\u3002",5500);try{E||(E=D.map(gt,k("#markers"),(o,n)=>{G.some(c=>c.id===o)?Z(o):R.open(o,n)},ae)),E.setSky(I),gt.hidden=!1,E.visit(t),Y(!i),i&&E.toggleRide(),P("")}catch(o){console.error(o),ht(),P("\u6F2B\u6E38\u573A\u666F\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u5237\u65B0\u91CD\u8BD5\u3002")}}function ht(t=!1){t&&(ft=0),gt.hidden=!0,P(""),Y(),t&&window.scrollTo({top:0,behavior:"smooth"})}function st(t){k("nav").classList.toggle("open",t),k("#menu").setAttribute("aria-expanded",String(t)),k("#menu").setAttribute("aria-label",t?"\u5173\u95ED\u83DC\u5355":"\u6253\u5F00\u83DC\u5355"),k("#menu").innerHTML=j(t?"close":"menu")}k("#brand").onclick=()=>ht(!0);k("#enter").onclick=()=>X();k("#board").onclick=()=>X("hub",!0);k("#train-hit").onclick=()=>X("hub",!0);St.then(()=>{k("#train-hit").hidden=!Q,!Q&&(k("#board").hidden=!0,k(".hero p").innerHTML="\u6211\u662F <strong>Levi</strong>\uFF0C\u4E3B\u8981\u505A\u673A\u5668\u4EBA\u89C6\u89C9\uFF0C\u4E5F\u5199\u4E0A\u4F4D\u673A\u548C\u5D4C\u5165\u5F0F\u3002<br>\u4E09\u7EF4\u6F2B\u6E38\u9700\u8981 WebGL 2\uFF0C\u9875\u9762\u4E0B\u65B9\u53EF\u76F4\u63A5\u770B\u9879\u76EE\u4E0E\u6280\u672F\u6808\u3002",document.querySelectorAll('[data-action="projects"]').forEach(t=>t.innerHTML=j("cube")+"\u9879\u76EE\u6863\u6848"))});k("#menu").onclick=()=>st(!k("nav").classList.contains("open"));document.querySelectorAll("nav a").forEach(t=>t.addEventListener("click",()=>st(!1)));document.addEventListener("click",t=>{!t.composedPath().includes(k("#menu"))&&k("nav").classList.contains("open")&&st(!1)});document.querySelectorAll("[data-action]").forEach(t=>t.onclick=()=>{st(!1);let i=t.dataset.action;i==="home"?ht(!0):i==="projects"?Z():R.open(i)});kt=Dt({root:k("#landing-sections"),header:k("header"),progress:k("#scroll-progress"),enter:X,project:Z,openPanel:R.open,onHeroChange:()=>Y()});k("#fly").onclick=()=>E.toggleFly();k("#ride").onclick=()=>E.toggleRide();document.addEventListener("visibilitychange",()=>Y());document.addEventListener("keydown",t=>{if(!(R.isOpen()||t.repeat||t.altKey||t.ctrlKey||t.metaKey)){if(t.code==="KeyN"&&rt()&&!O){ut(1),P(J[I].name,1400);return}if(t.code==="KeyU"){k("#audio").click(),P(k("#audio").ariaPressed==="true"?"\u73AF\u5883\u97F3\u5DF2\u5F00\u542F":"\u73AF\u5883\u97F3\u5DF2\u5173\u95ED",1400);return}if(O){t.key==="Escape"?O.escape()||zt():O.key(t);return}if(!rt()){t.key==="Escape"&&st(!1);return}t.key==="Escape"?(t.preventDefault(),R.open("pause")):t.code==="KeyM"?R.open("map"):t.code==="KeyF"?E.toggleFly():t.code==="KeyT"?E.toggleRide():t.code==="KeyR"&&!k("#hud").classList.contains("flying")&&X("hub")}});var nt=k("#fullscreen");document.fullscreenEnabled||(nt.hidden=!0);nt.onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{P("\u5F53\u524D\u7A97\u53E3\u65E0\u6CD5\u5168\u5C4F\uFF0C\u53EF\u7528\u6D4F\u89C8\u5668\u5168\u5C4F\u529F\u80FD\u3002")}};document.addEventListener("fullscreenchange",()=>{nt.innerHTML=j(document.fullscreenElement?"shrink":"expand"),nt.setAttribute("aria-label",nt.title=document.fullscreenElement?"\u9000\u51FA\u5168\u5C4F":"\u5168\u5C4F\u6D4F\u89C8")});Y();var Vt=G.find(t=>location.hash==="#"+t.id);Vt?Z(Vt.id):["#gallery","#about","#awards"].includes(location.hash)&&R.open(location.hash.slice(1));})();
