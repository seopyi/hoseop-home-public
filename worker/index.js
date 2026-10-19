// This self-contained Worker has no dependencies, secrets, filesystem access, or outbound fetches.
// The original public HTML, CSS, and JavaScript are embedded below and served only at explicit routes.

const HOME_HTML = String.raw`<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; upgrade-insecure-requests">
  <meta name="referrer" content="no-referrer">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#f7f6f2">
  <meta name="description" content="배우고, 만들고, 조금 더 연결되게. 호섭의 개인 AI, 관측 도구, 학습 사이트를 모아둔 작은 인터넷 공간입니다.">
  <meta property="og:title" content="HOSEOP — 배우고, 만들고, 연결하는 공간">
  <meta property="og:description" content="생활을 돕는 AI부터 코드와 언어를 배우는 학습실까지. 호섭의 프로젝트를 만나보세요.">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://hoseop.dev/">
  <link rel="canonical" href="https://hoseop.dev/">
  <meta property="og:locale" content="ko_KR">
  <title>HOSEOP — 배우고, 만들고, 연결하는 공간</title>
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/styles.css">
  <script src="/app.js" defer></script>
</head>
<body>
  <a class="skip-link" href="#main">본문으로 바로가기</a>
  <svg class="icon-library" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <symbol id="arrow-up-right" viewBox="0 0 24 24"><path d="M6 18 18 6M6 6h12v12"/></symbol>
    <symbol id="arrow-right" viewBox="0 0 24 24"><path d="M4 12h15m-6-6 6 6-6 6"/></symbol>
    <symbol id="arrow-down" viewBox="0 0 24 24"><path d="M12 4v15m-6-6 6 6 6-6"/></symbol>
    <symbol id="close" viewBox="0 0 24 24"><path d="m6 6 12 12M6 18 18 6"/></symbol>
    <symbol id="github" viewBox="0 0 24 24"><path fill="currentColor" stroke="none" d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.86c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03A9.6 9.6 0 0 1 12 6.83a9.6 9.6 0 0 1 2.5.34c1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.76c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/></symbol>
  </svg>

  <header class="header wrap">
    <a class="brand" href="#" aria-label="HOSEOP 홈">
      <span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span>
      <span>HOSEOP<span class="brand-period">.</span></span>
    </a>
    <nav aria-label="메인 메뉴">
      <a href="#projects">프로젝트</a>
      <a href="#about">소개</a>
    </nav>
    <a class="github-link" href="https://github.com/seopyi" target="_blank" rel="noopener noreferrer"><svg class="icon"><use href="#github"/></svg><span>GitHub</span><svg class="icon small"><use href="#arrow-up-right"/></svg><span class="sr-only"> (새 탭)</span></a>
  </header>

  <main id="main">
    <section class="hero wrap" aria-labelledby="hero-heading">
      <div class="hero-copy">
        <p class="eyebrow"><span class="tiny-spark" aria-hidden="true">✳</span> A LITTLE CORNER OF MY INTERNET</p>
        <h1 id="hero-heading">배우고, 만들고,<br>조금 더 <span class="underlined">연결되게.<svg viewBox="0 0 270 16" aria-hidden="true"><path d="M3 10C65 0 180 0 266 8M23 15C100 6 192 7 239 12"/></svg></span></h1>
        <p class="hero-description">생활을 돕는 AI부터 세상을 관찰하는 도구까지.<br>궁금한 것을 배우고, 쓸 수 있는 것으로 만듭니다.</p>
        <div class="hero-actions">
          <a class="button button-dark" href="#projects">프로젝트 둘러보기<svg class="icon"><use href="#arrow-down"/></svg></a>
          <a class="text-link" href="#about">이 공간에 대하여<svg class="icon small"><use href="#arrow-right"/></svg></a>
        </div>
        <div class="hero-note"><span class="status-dot"></span> 계속 배우고, 조금씩 만드는 중</div>
      </div>

      <div class="connection-map" aria-label="호섭의 공간에서 아리아, My Website, Flow Study로 이어지는 연결 지도" role="img">
        <div class="map-label">EVERYTHING IS CONNECTED</div>
        <svg class="map-lines" viewBox="0 0 500 420" fill="none" aria-hidden="true">
          <ellipse cx="250" cy="215" rx="177" ry="150" stroke="#d7d8cc" stroke-dasharray="3 7"/>
          <path d="M116 112C170 94 230 125 250 202M250 225C290 242 361 207 400 168M243 231C197 278 180 304 135 323" stroke="#a6aa9b" stroke-width="1.3"/>
          <circle cx="335" cy="89" r="4" fill="#99a580"/><circle cx="75" cy="232" r="3" fill="#c4c6b9"/><path d="M385 310v15m-7.5-7.5h15" stroke="#b9bdab" stroke-width="1.5"/>
        </svg>
        <div class="map-node node-aria"><span class="node-icon aria-mini" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span><div><strong>ARIA</strong><span>나의 일상에 더 가까이</span></div><span class="node-dot"></span></div>
        <div class="map-home"><div class="window-bar"><span></span><span></span><span></span><span class="window-domain">hoseop.dev</span></div><div class="home-content"><span class="home-asterisk" aria-hidden="true">✳</span><strong>작은 연결이,<br>다음 아이디어로.</strong><span>MY PERSONAL SPACE</span></div></div>
        <div class="map-node node-observatory"><span class="node-icon observatory-mini" aria-hidden="true">◎</span><div><strong>My Website</strong><span>세상을 조금 더 넓게</span></div></div>
        <div class="map-node node-brain"><span class="node-icon brain-mini" aria-hidden="true">↗</span><div><strong>Flow Study</strong><span>배움은 차곡차곡</span></div></div>
        <span class="map-caption">a few things, thoughtfully connected.</span>
      </div>
    </section>

    <section class="projects-section wrap" id="projects" aria-labelledby="projects-heading">
      <div class="section-heading"><div><p class="eyebrow">THINGS I'M BUILDING</p><h2 id="projects-heading">나의 작은 프로젝트들<span class="project-count">03</span></h2></div><p>각자의 역할로, 하나의 일상으로.</p></div>
      <div class="project-grid">
        <article class="project-card aria-card">
          <div class="card-top"><span class="project-number">01 / PERSONAL AI</span><span class="project-badge"><span class="status-dot"></span>개인 서비스</span></div>
          <div class="project-art aria-art" aria-hidden="true"><div class="aria-orbit"></div><div class="aria-orbit orbit-two"></div><div class="voice-wave"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><span class="art-caption">a little help, every day.</span></div>
          <div class="card-body"><h3>ARIA<span>아리아</span></h3><p>일정과 할 일, 일상의 작은 기록까지.<br>내 생활에 맞춰 함께하는 개인 AI 비서.</p><div class="tags"><span>Personal AI</span><span>Life</span></div></div>
          <a class="card-action" href="https://aria.hoseop.dev/web" target="_blank" rel="noopener noreferrer"><span>아리아 열기<small>로그인 후 이용할 수 있어요</small></span><span class="action-circle"><svg class="icon"><use href="#arrow-up-right"/></svg></span><span class="sr-only"> (새 탭)</span></a>
        </article>
        <article class="project-card observatory-card">
          <div class="card-top"><span class="project-number">02 / OBSERVATION</span><span class="project-badge">만들어가는 중</span></div>
          <div class="project-art observatory-art" aria-hidden="true"><div class="radar"><span></span><span></span><span></span><i class="radar-point p-one"></i><i class="radar-point p-two"></i><i class="radar-point p-three"></i><div class="radar-cross"></div></div><span class="radar-label">SIGNALS, NOT NOISE.</span></div>
          <div class="card-body"><h3>My Website<span>개인 관측소</span></h3><p>기술과 시장, 세상의 변화를 모아<br>나만의 관점으로 관찰하는 공간.</p><div class="tags"><span>Research</span><span>Markets</span></div></div>
          <button class="card-action" type="button" data-project="observatory"><span>프로젝트 살펴보기<small>프로젝트 소개</small></span><span class="action-circle"><svg class="icon"><use href="#arrow-up-right"/></svg></span></button>
        </article>
        <article class="project-card brain-card">
          <div class="card-top"><span class="project-number">03 / LEARNING</span><span class="project-badge">웹 연결 준비 중</span></div>
          <div class="project-art brain-art" aria-hidden="true"><div class="note-sheet back-sheet"></div><div class="note-sheet front-sheet"><span class="note-eyebrow">A NOTE TO MY FUTURE SELF</span><span class="note-title">오늘 배운 것이<br>내일의 연결로.</span><span class="note-line"></span><span class="note-line short"></span><span class="note-star">✳</span></div></div>
          <div class="card-body"><h3>Flow Study<span>학습실</span></h3><p>실제 코드의 흐름부터 영어와 일본어까지.<br>내 속도로 익히고 기록하는 학습실.</p><div class="tags"><span>Code</span><span>Languages</span></div></div>
          <button class="card-action" type="button" data-project="study"><span>어떤 공부를 하나요?<small>학습 사이트 소개</small></span><span class="action-circle"><svg class="icon"><use href="#arrow-up-right"/></svg></span></button>
        </article>
      </div>
      <noscript><p class="noscript-note">관측소는 기술·시장 정보를 관찰하는 개인 도구이며, Flow Study는 코드·영어·일본어를 공부하는 학습 사이트입니다. 두 프로젝트의 웹 공개를 준비하고 있습니다.</p></noscript>
    </section>

    <section class="about-section wrap" id="about" aria-labelledby="about-heading">
      <div class="about-label"><span class="about-spark" aria-hidden="true">✳</span><p class="eyebrow">A WORK IN PROGRESS.<br>JUST LIKE ME.</p></div>
      <div class="about-copy"><h2 id="about-heading">배운 것이 흩어지지 않도록,<br>만든 것이 일상에 닿도록.</h2><p>안녕하세요, 호섭입니다. 궁금한 것을 공부하고 직접 만들어보며 배웁니다.<br class="desktop-break"> 이곳은 그렇게 쌓인 프로젝트와 생각을 이어주는 작은 출발점이에요.</p><p class="about-signoff">완성된 답보다는, 계속 이어지는 과정을 담습니다.<span class="handwritten">Hoseop.</span></p></div>
    </section>
  </main>

  <footer class="footer wrap"><a class="footer-domain" href="#">hoseop.dev<span>↗</span></a><span class="footer-note">Made with curiosity. Kept growing.</span><div class="footer-right"><span class="local-time" aria-label="서울 현재 시각">SEOUL, KR <time id="seoul-time">UTC+9</time></span><a href="https://github.com/seopyi" target="_blank" rel="noopener noreferrer" aria-label="호섭의 GitHub (새 탭)"><svg class="icon"><use href="#github"/></svg></a><a href="#" aria-label="맨 위로" class="back-top">↑</a></div></footer>

  <dialog id="project-dialog" aria-labelledby="dialog-title" aria-describedby="dialog-description">
    <div class="dialog-top"><span class="eyebrow" id="dialog-category"></span><button type="button" class="dialog-close" aria-label="프로젝트 소개 닫기"><svg class="icon"><use href="#close"/></svg></button></div>
    <h2 id="dialog-title"></h2><p id="dialog-description"></p><ul id="dialog-details"></ul><p class="dialog-status" id="dialog-status"></p><button class="button button-dark dialog-done" type="button">둘러보기로 돌아가기<svg class="icon"><use href="#arrow-right"/></svg></button>
  </dialog>
</body>
</html>
`;

const STYLES = String.raw`@charset "UTF-8";
:root{--paper:#f7f6f2;--ink:#262a24;--muted:#787b71;--line:#dfdfd6;--green:#486744;--lime:#dce9bc;--font:-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Malgun Gothic",sans-serif;--mono:ui-monospace,SFMono-Regular,Consolas,monospace}
*{box-sizing:border-box}html{scroll-behavior:smooth;scroll-padding-top:28px}body{margin:0;background:var(--paper);color:var(--ink);font-family:var(--font);font-size:15px;-webkit-font-smoothing:antialiased}a{color:inherit;text-decoration:none}button{font:inherit;color:inherit}a,button{-webkit-tap-highlight-color:transparent}button{cursor:pointer}button:disabled{cursor:default}a:focus-visible,button:focus-visible{outline:3px solid #5d7d43;outline-offset:5px}::selection{background:#dce9bc;color:#263321}.wrap{max-width:1240px;margin-inline:auto;width:calc(100% - 112px)}.icon{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;flex:none}.icon.small{width:16px;height:16px}.icon-library{position:absolute;width:0;height:0;overflow:hidden}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}.skip-link{position:fixed;top:12px;left:16px;padding:12px 18px;background:var(--ink);color:white;z-index:20;transform:translateY(-160%)}.skip-link:focus{transform:translateY(0)}
.header{height:98px;display:flex;align-items:center;border-bottom:1px solid var(--line);gap:40px}.brand{display:flex;align-items:center;gap:11px;font-size:22px;font-weight:800;letter-spacing:-.9px}.brand-period{color:#6e8860}.brand-mark{display:flex;align-items:center;gap:3px;transform:rotate(-12deg);height:29px;width:27px}.brand-mark i{display:block;background:var(--ink);width:5px;border-radius:3px;height:15px}.brand-mark i:nth-child(2){height:28px}.brand-mark i:nth-child(3){height:21px}.header nav{display:flex;gap:32px;margin-left:auto;font-size:13px;color:#5f635a}.header nav a:hover,.text-link:hover{color:var(--green)}.github-link{display:flex;align-items:center;gap:9px;border:1px solid #d6d8ce;border-radius:8px;padding:9px 12px;font-size:12px;font-weight:600}.github-link .icon{height:16px;width:16px}.github-link:hover{background:#eceee5}
.hero{display:grid;grid-template-columns:1.18fr 1fr;align-items:center;gap:20px;padding-top:86px;padding-bottom:83px}.eyebrow{font-family:var(--mono);font-size:10px;letter-spacing:1.4px;line-height:1.65;font-weight:500;margin:0;color:#73786a}.hero .eyebrow{display:flex;align-items:center;gap:10px}.tiny-spark{font-family:var(--font);font-size:21px;color:#71895c;line-height:1}.hero h1{font-size:clamp(40px,4.25vw,60px);letter-spacing:-3px;line-height:1.32;font-weight:750;margin:27px 0 27px;white-space:nowrap}.underlined{position:relative;z-index:0}.underlined svg{position:absolute;left:0;bottom:-10px;width:100%;height:18px;fill:none;stroke:#a8bb87;stroke-width:3;z-index:-1}.hero-description{font-size:15px;color:#74786f;line-height:1.95;letter-spacing:-.25px;margin:0}.hero-actions{display:flex;align-items:center;gap:24px;margin-top:31px}.button{display:inline-flex;align-items:center;justify-content:center;gap:20px;padding:14px 19px;font-size:12px;font-weight:600;border-radius:7px;border:0;transition:background .2s,transform .2s}.button-dark{background:#2c352a;color:#fff}.button-dark:hover{background:#476140;transform:translateY(-2px)}.button .icon{width:16px;height:16px}.text-link{display:inline-flex;align-items:center;gap:8px;font-size:12px}.hero-note{font-size:10px;color:#878b7d;display:flex;align-items:center;gap:7px;margin-top:26px}.status-dot{width:5px;height:5px;background:#7e9c60;display:inline-block;border-radius:50%;flex:none}
.connection-map{position:relative;aspect-ratio:500/420;min-width:0;margin-left:8px;user-select:none}.map-label{position:absolute;top:2.7%;left:40%;font-family:var(--mono);font-size:8px;letter-spacing:1.5px;color:#9a9f90}.map-lines{position:absolute;inset:0;width:100%;height:100%}.map-node{position:absolute;display:flex;align-items:center;gap:10px;padding:13px 15px;border:1px solid #dcded3;background:#fcfcf8;border-radius:10px;box-shadow:0 5px 15px #313c2410;z-index:2;white-space:nowrap}.node-aria{left:0;top:17%;transform:rotate(-6deg)}.node-observatory{right:-1%;top:35%;transform:rotate(6deg)}.node-brain{left:8%;bottom:10%;transform:rotate(-5deg)}.map-node strong{display:block;font-size:12px;letter-spacing:-.2px}.map-node div>span{display:block;font-size:8px;color:#8a8e81;margin-top:4px}.node-dot{height:5px;width:5px;border-radius:50%;background:#8ca66e;margin-left:4px;align-self:flex-start}.node-icon{display:flex;align-items:center;justify-content:center;width:29px;height:31px;background:#e7edda;border-radius:7px;flex-shrink:0}.aria-mini{gap:2px}.aria-mini i{display:block;width:2px;height:8px;background:#7c9366;border-radius:2px}.aria-mini i:nth-child(2n){height:14px}.aria-mini i:nth-child(3){height:20px}.observatory-mini{font-size:26px;background:#f1e4d7;color:#ac7b50}.brain-mini{font-size:24px;background:#eee8cd;color:#a18e46}.map-home{position:absolute;left:26%;top:32%;width:46%;border:1px solid #cdd3c1;border-radius:10px;background:#eff2e6;box-shadow:0 10px 25px #37412b0e;transform:rotate(-2deg);overflow:hidden;z-index:1}.window-bar{height:27px;display:flex;align-items:center;gap:4px;padding:0 10px;border-bottom:1px solid #d8decd;background:#f7f8f1}.window-bar>span:not(.window-domain){height:4px;width:4px;border-radius:50%;background:#c2c9b4}.window-domain{font-family:var(--mono);font-size:7px;letter-spacing:.5px;color:#8c967d;margin:auto}.home-content{padding:22px 20px 20px}.home-asterisk{display:block;font-size:35px;line-height:1;color:#6f8551;margin-bottom:10px}.home-content strong{display:block;font-size:19px;line-height:1.5;letter-spacing:-.7px;font-weight:650}.home-content>span:last-child{display:block;font-family:var(--mono);font-size:6px;letter-spacing:1px;color:#96a086;margin-top:19px}.map-caption{position:absolute;right:5%;bottom:2%;font-family:Georgia,serif;font-size:13px;font-style:italic;color:#8b967b;transform:rotate(-7deg)}
.projects-section{padding-bottom:70px}.section-heading{display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:28px;padding-top:29px;border-top:1px solid var(--line)}.section-heading h2{font-size:23px;letter-spacing:-.7px;font-weight:650;margin:10px 0 0;display:flex;align-items:center;gap:12px}.project-count{font-family:var(--mono);font-size:10px;font-weight:400;color:#8b917e;background:#e9eddf;padding:3px 6px;border-radius:4px;letter-spacing:0}.section-heading>p{color:#8a8c82;font-size:11px;margin:0 0 3px}.project-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:19px}.project-card{border:1px solid #ddded4;border-radius:12px;background:#fcfcf8;overflow:hidden;display:flex;flex-direction:column;transition:transform .25s,box-shadow .25s}.project-card:hover{transform:translateY(-5px);box-shadow:0 12px 28px #27301e09}.card-top{display:flex;justify-content:space-between;gap:10px;padding:20px 20px 0;align-items:center}.project-number{font-family:var(--mono);font-size:8px;color:#8a8f80;letter-spacing:.6px}.project-badge{display:inline-flex;align-items:center;gap:5px;font-size:8px;color:#848b79;background:#eef1e6;border:1px solid #e0e5d5;padding:4px 6px;border-radius:4px;white-space:nowrap}.observatory-card .project-badge{background:#f3eee7;border-color:#e9e2d6;color:#9a8c76}.brain-card .project-badge{background:#f3f0e3;border-color:#e8e1ca;color:#9d916c}.project-art{position:relative;overflow:hidden;height:184px;margin:18px 20px 0;border-radius:7px}.aria-art{background:#ecf0e4;display:flex;justify-content:center;align-items:center}.aria-orbit{position:absolute;width:112px;height:112px;border:1px solid #d5dec8;border-radius:50%}.aria-orbit.orbit-two{width:165px;height:165px;border-style:dashed;border-color:#dce4d2;transform:rotate(20deg)}.voice-wave{display:flex;align-items:center;gap:5px;height:70px;z-index:1}.voice-wave i{width:5px;border-radius:4px;height:15px;background:#8da376;transform-origin:center}.voice-wave i:nth-child(2),.voice-wave i:nth-child(10){height:26px}.voice-wave i:nth-child(3),.voice-wave i:nth-child(9){height:39px}.voice-wave i:nth-child(4),.voice-wave i:nth-child(8){height:27px}.voice-wave i:nth-child(5),.voice-wave i:nth-child(7){height:54px}.voice-wave i:nth-child(6){height:71px;background:#6f8958}.aria-card:hover .voice-wave i{animation:wave 1s ease-in-out infinite alternate;animation-delay:calc(var(--i,1)*.08s)}.art-caption{position:absolute;bottom:15px;font-family:Georgia,serif;font-size:10px;font-style:italic;color:#97a586}.observatory-art{background:#f2eae0;display:flex;align-items:center;justify-content:center}.radar{width:145px;height:145px;position:relative;border:1px solid #dbceba;border-radius:50%;background:conic-gradient(from 25deg,transparent 0deg,#d7c8ae35 40deg,transparent 41deg)}.radar>span{position:absolute;border:1px solid #ddcfbc;border-radius:50%;inset:18px}.radar>span:nth-child(2){inset:39px}.radar>span:nth-child(3){inset:59px}.radar-cross{position:absolute;inset:0;overflow:hidden;border-radius:50%}.radar-cross:before,.radar-cross:after{content:"";position:absolute;background:#e1d5c3}.radar-cross:before{width:1px;height:100%;left:50%}.radar-cross:after{height:1px;width:100%;top:50%}.radar-point{position:absolute;height:7px;width:7px;border:2px solid #f2eae0;border-radius:50%;background:#ae8256;box-shadow:0 0 0 3px #ae82561b;z-index:1}.p-one{left:41px;top:29px}.p-two{right:26px;top:78px}.p-three{left:55px;bottom:17px;width:5px;height:5px}.radar-label{position:absolute;bottom:12px;left:12px;font-family:var(--mono);font-size:7px;letter-spacing:1px;color:#ad9c83}.brain-art{background:#eeecdf;display:flex;align-items:center;justify-content:center}.note-sheet{width:150px;height:136px;border:1px solid #e0dcc6;border-radius:3px;background:#faf9f1;position:absolute}.back-sheet{transform:rotate(-11deg);background:#e9e5d2}.front-sheet{transform:rotate(7deg);padding:16px 17px;box-shadow:0 5px 12px #59513208}.note-eyebrow{font-family:var(--mono);font-size:5px;letter-spacing:.35px;display:block;color:#a5a083}.note-title{font-size:14px;letter-spacing:-.5px;line-height:1.7;display:block;margin-top:11px;color:#7b785d}.note-line{display:block;width:82px;height:1px;background:#e2dfca;margin-top:12px}.note-line.short{width:59px;margin-top:7px}.note-star{position:absolute;right:12px;bottom:12px;font-size:25px;color:#b6ae7f}.card-body{padding:22px 21px 20px;flex-grow:1}.card-body h3{font-size:23px;letter-spacing:-.7px;margin:0;display:flex;align-items:baseline;gap:9px;font-weight:650}.card-body h3>span{font-size:10px;font-weight:400;color:#969b8c;letter-spacing:0}.card-body p{font-size:12px;line-height:1.9;color:#7c8175;margin:12px 0 16px;letter-spacing:-.1px}.tags{display:flex;gap:6px}.tags span{font-size:8px;color:#8b9180;letter-spacing:.2px;border:1px solid #e1e4da;padding:4px 6px;border-radius:4px}.card-action{display:flex;width:100%;justify-content:space-between;align-items:center;background:transparent;border:0;border-top:1px solid #e4e5dd;padding:15px 21px;text-align:left;font-size:11px;font-weight:550;transition:background .2s}.card-action:hover{background:#f0f3e9}.card-action small{display:block;color:#9ba18f;font-size:9px;font-weight:400;margin-top:5px}.action-circle{height:29px;width:29px;display:flex;align-items:center;justify-content:center;border:1px solid #dce0d3;border-radius:50%}.action-circle .icon{width:14px;height:14px}.noscript-note{font-size:13px;line-height:1.8;color:var(--muted)}
.about-section{border-top:1px solid var(--line);padding-top:52px;padding-bottom:55px;display:grid;grid-template-columns:1fr 2.15fr;gap:40px}.about-label{display:flex;align-items:flex-start;gap:17px;padding-top:4px}.about-spark{color:#85976c;font-size:44px;line-height:1}.about-label .eyebrow{font-size:8px;line-height:1.9;letter-spacing:1px;margin-top:6px}.about-copy h2{font-size:26px;line-height:1.55;letter-spacing:-.8px;font-weight:600;margin:0 0 19px}.about-copy>p{font-size:12px;color:#7c8273;line-height:1.9;margin:0}.about-copy .about-signoff{margin-top:12px;font-size:11px;color:#9a9f91;display:flex;align-items:center;gap:25px}.handwritten{font-family:Georgia,serif;font-size:25px;font-style:italic;color:#697f54;transform:rotate(-7deg);display:inline-block}.footer{border-top:1px solid var(--line);display:flex;align-items:center;gap:26px;min-height:86px}.footer-domain{font-size:15px;font-weight:650;letter-spacing:-.5px;display:flex;align-items:center;gap:8px}.footer-domain span{color:#84956e;font-size:14px}.footer-note{font-size:9px;color:#a2a699}.footer-right{margin-left:auto;display:flex;align-items:center;gap:23px}.local-time{font-family:var(--mono);font-size:8px;letter-spacing:.3px;color:#8f9785}.local-time time{margin-left:9px;color:#616b56}.footer-right .icon{width:16px;height:16px;color:#89917d}.back-top{border:1px solid #dce0d3;height:26px;width:26px;display:flex;align-items:center;justify-content:center;border-radius:50%;font-size:12px;color:#7b886c}
dialog{border:1px solid #dce0d3;border-radius:16px;padding:30px;background:#fafbf5;color:var(--ink);width:min(520px,calc(100% - 36px));box-shadow:0 30px 100px #1a23143b}dialog::backdrop{background:#1c251c66;backdrop-filter:blur(5px)}body:has(dialog[open]){overflow:hidden}.dialog-top{display:flex;align-items:center;justify-content:space-between;gap:12px}.dialog-close{border:1px solid var(--line);background:none;width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center}.dialog-close .icon{width:16px;height:16px}dialog h2{font-size:30px;letter-spacing:-.8px;margin:25px 0 15px}dialog>p{color:#747c6b;font-size:14px;line-height:1.8}dialog ul{padding-left:20px;margin:23px 0;display:grid;gap:12px;font-size:13px;color:#667359;line-height:1.6}dialog .dialog-status{font-size:11px;border-top:1px solid var(--line);padding-top:17px;color:#8d947f}.dialog-done{margin-top:9px}
@keyframes wave{from{transform:scaleY(.65)}to{transform:scaleY(1.05)}}
@media(min-width:1500px){.hero{padding-top:100px;padding-bottom:100px}.hero h1{font-size:64px}.connection-map{margin-left:22px}.project-art{height:205px}}
@media(max-width:1100px){.wrap{width:calc(100% - 64px)}.hero{padding-top:65px;padding-bottom:65px}.hero h1{font-size:46px;letter-spacing:-2.2px}.hero-description{font-size:13px}.hero-actions{gap:16px}.text-link{font-size:11px}.map-node{padding:11px 10px;gap:7px}.map-node strong{font-size:10px}.map-node div>span{font-size:7px}.node-icon{width:25px;height:27px}.home-content{padding:15px}.home-content strong{font-size:16px}.home-asterisk{font-size:27px}.card-top{padding:16px 15px 0;gap:4px}.project-number{font-size:7px}.project-badge{font-size:7px}.project-art{margin:15px 15px 0;height:162px}.card-body{padding:21px 16px 19px}.card-body h3{font-size:20px;gap:7px}.card-body h3>span{font-size:9px}.card-body p{font-size:11px}.card-action{padding:15px 16px}.project-grid{gap:14px}.note-sheet{height:125px;width:138px}.note-title{font-size:13px}.radar{width:130px;height:130px}.about-section{grid-template-columns:.9fr 2fr;gap:25px}}
@media(max-width:800px){.wrap{width:calc(100% - 48px)}.header{height:78px;gap:25px}.brand{font-size:20px}.header nav{gap:22px}.github-link{font-size:11px;gap:7px}.hero{grid-template-columns:1fr 1fr;gap:0;padding-top:55px;padding-bottom:60px}.hero h1{font-size:36px;letter-spacing:-1.8px;margin-top:23px}.hero .eyebrow{font-size:7px;letter-spacing:.7px}.hero-description{font-size:11px}.hero-actions{gap:14px;align-items:flex-start;flex-direction:column;margin-top:24px}.hero-actions .button{font-size:11px;padding:12px 15px}.hero-note{font-size:8px;margin-top:19px}.connection-map{margin-left:0;transform:translateX(7px)}.map-node{padding:9px 8px;gap:6px}.map-node strong{font-size:9px}.map-node div>span{font-size:6px}.node-icon{width:22px;height:25px}.node-aria{left:-3%}.node-observatory{right:-2%;top:36%}.node-brain{left:2%;bottom:6%}.map-home{left:25%;width:49%;top:29%}.home-content{padding:14px 12px}.home-content strong{font-size:14px}.home-asterisk{font-size:24px;margin-bottom:8px}.home-content>span:last-child{font-size:5px;margin-top:13px}.window-bar{height:22px}.map-label{font-size:5px;top:0}.map-caption{font-size:9px;bottom:-6%}.section-heading h2{font-size:21px}.section-heading>p{font-size:9px}.project-grid{grid-template-columns:1fr;gap:16px}.project-card{display:grid;grid-template-columns:185px 1fr;position:relative;grid-template-rows:auto 1fr auto;padding:20px;column-gap:26px}.card-top{grid-column:2;grid-row:1;padding:0;justify-content:flex-start;gap:12px}.project-art{grid-column:1;grid-row:1/4;height:100%;min-height:215px;width:100%;margin:0}.card-body{grid-column:2;grid-row:2;padding:16px 0 18px}.card-body h3{font-size:25px}.card-body h3>span{font-size:10px}.card-body p{font-size:12px;margin:10px 0 13px}.card-action{grid-column:2;grid-row:3;padding:12px 0 0}.project-number{font-size:8px}.project-badge{font-size:7px}.tags span{font-size:8px}.radar{width:145px;height:145px}.note-sheet{height:143px;width:141px}.note-title{font-size:14px}.about-section{grid-template-columns:1fr;gap:28px;padding-top:37px;padding-bottom:40px}.about-label{gap:14px}.about-label .eyebrow{font-size:8px}.about-spark{font-size:34px}.about-copy h2{font-size:25px}.about-copy>p{font-size:12px}.footer{flex-wrap:wrap;gap:14px;min-height:90px}.footer-note{font-size:8px}.footer-right{gap:17px}.local-time{font-size:7px}}
@media(max-width:540px){.wrap{width:calc(100% - 40px)}.header{height:74px;gap:20px}.brand{font-size:19px;gap:9px}.brand-mark{transform:scale(.85) rotate(-12deg);width:23px}.header nav{font-size:11px;gap:18px}.github-link{border:0;padding:6px;margin-left:0;gap:0}.github-link>span,.github-link>.small{display:none}.github-link .icon{height:19px;width:19px}.hero{grid-template-columns:1fr;padding-top:43px;padding-bottom:43px;gap:16px}.hero .eyebrow{font-size:8px;letter-spacing:1px}.hero h1{font-size:clamp(34px,8.9vw,48px);letter-spacing:-2px;line-height:1.37;margin:24px 0 23px}.hero-description{font-size:12px;line-height:1.9}.hero-actions{flex-direction:row;gap:22px;align-items:center;margin-top:25px}.hero-actions .button{font-size:11px;padding:13px 15px;gap:16px}.text-link{font-size:10px;gap:5px}.hero-note{font-size:9px;margin-top:22px}.connection-map{width:min(100%,360px);margin:13px auto 0;transform:none}.map-node{padding:10px;gap:8px}.map-node strong{font-size:10px}.map-node div>span{font-size:7px}.node-icon{width:26px;height:28px}.node-aria{left:0;top:14%}.node-observatory{right:0;top:36%}.node-brain{left:4%;bottom:7%}.map-home{left:27%;width:47%;top:30%}.home-content{padding:16px}.home-content strong{font-size:16px}.home-asterisk{font-size:30px}.home-content>span:last-child{font-size:5px;margin-top:15px}.map-label{font-size:6px;top:1%;left:38%}.map-caption{font-size:11px;bottom:-2%;right:0}.section-heading{padding-top:24px;margin-bottom:22px;align-items:flex-start}.section-heading h2{font-size:22px;margin-top:10px;gap:10px}.section-heading .eyebrow{font-size:8px;letter-spacing:1px}.section-heading>p{display:none}.project-grid{gap:20px}.project-card{display:flex;padding:0;gap:0}.card-top{padding:20px 20px 0;justify-content:space-between}.project-number{font-size:8px}.project-badge{font-size:8px}.project-art{margin:18px 20px 0;width:auto;height:185px;min-height:0}.card-body{padding:22px 21px}.card-body h3{font-size:26px}.card-body p{font-size:13px;line-height:1.9;margin:13px 0 17px}.card-body h3>span{font-size:11px}.card-action{padding:17px 21px;font-size:12px}.card-action small{font-size:10px}.action-circle{width:32px;height:32px}.tags span{font-size:9px}.projects-section{padding-bottom:43px}.about-section{gap:26px;padding-top:32px;padding-bottom:35px}.about-copy h2{font-size:25px;letter-spacing:-1px;line-height:1.6}.about-copy>p{font-size:12px;line-height:2}.desktop-break{display:none}.about-copy .about-signoff{font-size:10px;display:block}.handwritten{display:block;width:max-content;font-size:28px;margin-top:16px}.footer{padding-block:24px;gap:13px;align-items:flex-start}.footer-domain{font-size:14px}.footer-note{width:100%;order:3;font-size:8px}.footer-right{gap:15px;align-items:center}.local-time{font-size:6px;letter-spacing:0}.local-time time{margin-left:3px}.footer-right .icon{width:14px;height:14px}.back-top{width:23px;height:23px}dialog{padding:24px}dialog h2{font-size:26px}.dialog-top .eyebrow{font-size:8px}dialog>p{font-size:13px}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,*:before,*:after{animation:none!important;transition:none!important}}
.error-page{min-height:65vh;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:18px}.error-page h1{font-size:clamp(28px,4vw,46px);letter-spacing:-1.5px;margin:0}.error-page>p:not(.eyebrow){font-size:14px;color:var(--muted);line-height:1.8;margin:0 0 12px}
`;

const APP_SCRIPT = String.raw`(() => {
  const projects = {
    observatory: {
      category: '02 / OBSERVATION',
      title: 'My Website · 개인 관측소',
      description: '기술과 시장, 세상의 변화를 한곳에서 관찰하고 생각을 기록하는 개인 프로젝트입니다.',
      details: ['기술 소식과 시장 정보를 모아 흐름 살펴보기', '관심 있는 행사와 현장 정보 정리하기', '가설을 세우고 모의매매 실험으로 검증하기'],
      status: '현재 개인 환경에서 사용하고 있습니다. 공개 웹 주소는 준비 중입니다.'
    },
    study: {
      category: '03 / LEARNING',
      title: 'Flow Study · 학습실',
      description: '실제 프로젝트의 코드 흐름을 따라가고, 영어와 일본어를 내 속도로 익히는 개인 학습 사이트입니다.',
      details: ['회원가입·로그인·세션 확인의 실제 코드 흐름 공부', '영어·일본어 자료와 복습 메모 정리', '학습 목표를 관리하고 개념별로 화면에 필기하기'],
      status: 'flow-study 저장소에서 별도로 관리하는 학습 사이트입니다. 이 홈에서 바로 들어갈 수 있는 웹 주소는 연결 준비 중입니다.'
    }
  };

  const dialog = document.querySelector('#project-dialog');
  const title = document.querySelector('#dialog-title');
  const category = document.querySelector('#dialog-category');
  const description = document.querySelector('#dialog-description');
  const details = document.querySelector('#dialog-details');
  const status = document.querySelector('#dialog-status');
  let trigger;

  document.querySelectorAll('[data-project]').forEach(button => {
    button.addEventListener('click', () => {
      const project = projects[button.dataset.project];
      if (!project) return;
      trigger = button;
      title.textContent = project.title;
      category.textContent = project.category;
      description.textContent = project.description;
      status.textContent = project.status;
      details.replaceChildren(...project.details.map(text => {
        const item = document.createElement('li');
        item.textContent = text;
        return item;
      }));
      dialog.showModal();
    });
  });

  dialog.querySelectorAll('.dialog-close, .dialog-done').forEach(button => {
    button.addEventListener('click', () => dialog.close());
  });
  dialog.addEventListener('click', event => {
    const rect = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) dialog.close();
  });
  dialog.addEventListener('close', () => trigger?.focus({ preventScroll: true }));

  const clock = document.querySelector('#seoul-time');
  const formatter = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Seoul', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
  function updateClock() {
    const now = new Date();
    clock.textContent = formatter.format(now);
    clock.dateTime = now.toISOString();
  }
  updateClock();
  setInterval(updateClock, 30000);
})();
`;

const FAVICON = String.raw`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#eff2e6"/><g fill="#486744" transform="rotate(-12 32 32)"><rect x="17" y="23" width="7" height="23" rx="3.5"/><rect x="29" y="12" width="7" height="40" rx="3.5"/><rect x="41" y="19" width="7" height="30" rx="3.5"/></g></svg>
`;

const ROBOTS = String.raw`User-agent: *
Allow: /
`;

const NOT_FOUND_HTML = String.raw`<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'self'; img-src 'self'; base-uri 'none'; form-action 'none'; upgrade-insecure-requests">
  <meta name="referrer" content="no-referrer">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <meta name="theme-color" content="#f7f6f2">
  <title>페이지를 찾을 수 없어요 — HOSEOP</title>
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/styles.css">
</head>
<body>
  <header class="header wrap"><a class="brand" href="/" aria-label="HOSEOP 홈"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span><span>HOSEOP<span class="brand-period">.</span></span></a></header>
  <main class="error-page wrap">
    <p class="eyebrow">404 / PAGE NOT FOUND</p>
    <h1>페이지를 찾을 수 없어요.</h1>
    <p>주소를 확인하거나 메인페이지에서 다시 둘러보세요.</p>
    <a class="button button-dark" href="/">메인페이지로 돌아가기 ↗</a>
  </main>
</body>
</html>
`;

export const SECURITY_HEADERS = Object.freeze({
  "Content-Security-Policy": "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'; upgrade-insecure-requests",
  "X-Frame-Options": "DENY",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=()",
  "Strict-Transport-Security": "max-age=31536000",
  "Cross-Origin-Opener-Policy": "same-origin",
  "Cross-Origin-Resource-Policy": "same-origin",
});

// Adding a file to the repository can never make it public. Only these routes are served.
const PUBLIC_ASSETS = new Map([
  ["/", { body: HOME_HTML, type: "text/html; charset=utf-8" }],
  ["/index.html", { body: HOME_HTML, type: "text/html; charset=utf-8" }],
  ["/styles.css", { body: STYLES, type: "text/css; charset=utf-8" }],
  ["/app.js", { body: APP_SCRIPT, type: "text/javascript; charset=utf-8" }],
  ["/favicon.svg", { body: FAVICON, type: "image/svg+xml" }],
  ["/robots.txt", { body: ROBOTS, type: "text/plain; charset=utf-8" }],
]);

function respond(request, body, status, type, extraHeaders = {}) {
  return new Response(request.method === "HEAD" ? null : body, {
    status,
    headers: {
      ...SECURITY_HEADERS,
      "Content-Type": type,
      "Cache-Control": status === 200 ? "public, max-age=0, must-revalidate" : "no-store",
      ...extraHeaders,
    },
  });
}

export default {
  fetch(request) {
    let url;
    try {
      url = new URL(request.url);
    } catch {
      return respond(request, "Bad request", 400, "text/plain; charset=utf-8");
    }

    if (url.protocol === "http:") {
      url.protocol = "https:";
      url.port = "";
      return respond(request, null, 308, "text/plain; charset=utf-8", { Location: url.href });
    }

    if (request.method !== "GET" && request.method !== "HEAD") {
      return respond(request, "Method not allowed", 405, "text/plain; charset=utf-8", { Allow: "GET, HEAD" });
    }

    const asset = PUBLIC_ASSETS.get(url.pathname);
    if (!asset) {
      return respond(request, NOT_FOUND_HTML, 404, "text/html; charset=utf-8");
    }
    return respond(request, asset.body, 200, asset.type);
  },
};
