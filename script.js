const toggle=document.getElementById('lang');let language='en';toggle.addEventListener('click',()=>{language=language==='en'?'zh':'en';document.documentElement.lang=language==='zh'?'zh-CN':'en';document.querySelectorAll('[data-en][data-zh]').forEach(el=>el.textContent=el.dataset[language]);toggle.textContent=language==='en'?'中文':'English';document.title=language==='en'?'Gaiyue Li (Esme) | Portfolio':'李盖玥 | 个人求职网站'});document.getElementById('year').textContent=new Date().getFullYear();const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

if (!motionPreference.matches && 'IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-revealed');
      observer.unobserve(entry.target);
    }
  }, {rootMargin: '0px 0px -12px 0px'});

  const revealItems = document.querySelectorAll(
    '.section > .eyebrow, .section > h2, .section > .wide, .section > .chips, ' +
    '.city-entry, .project-flow, .project-card, .downloads > a, .contact-links > a'
  );

  for (const item of revealItems) {
    item.classList.add('reveal-on-scroll');
    revealObserver.observe(item);
  }

  const ensureVisible = (target) => {
    const item = target.closest('.reveal-on-scroll');
    if (item) {
      item.classList.add('is-revealed');
      revealObserver.unobserve(item);
    }
  };

  document.addEventListener('focusin', (event) => ensureVisible(event.target));
}
