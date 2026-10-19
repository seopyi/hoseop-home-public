(() => {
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
