{
  const isLink = { email: v => 'mailto:' + v, resume: v => v, github: v => v };
  for (const el of document.querySelectorAll('[data-f]')) {
    const key = el.dataset.f, value = (PROFILE[key] ?? '').trim();
    if (value) {
      if (isLink[key]) {
        const a = document.createElement('a');
        a.href = isLink[key](value);
        a.textContent = key === 'resume' ? '下載履歷' : value.replace(/^https:\/\//, '');
        el.replaceChildren(a);
      } else el.textContent = value;
    } else if (SHOW_BLANKS) {
      el.textContent = '待填：' + el.dataset.label;
      el.classList.add('blank');
    } else if (key !== 'name') (el.closest('[data-row]') ?? el).hidden = true; // 沒填名字時顯示「作品集」
  }

  // 學習紀錄
  const make = (tag, text) => Object.assign(document.createElement(tag), { textContent: text });
  document.getElementById('exam').textContent = EXAM;
  for (const [name, share] of SCOPE[EXAM]) {
    const li = document.createElement('li'), bar = document.createElement('i');
    bar.style.width = share * 3 + '%';
    li.append(make('span', name), bar, make('b', share + '%'));
    document.getElementById('scope').append(li);
  }
  for (const n of NOTES) {
    const row = document.createElement('div'), dd = document.createElement('dd');
    const dt = make('dt', n.topic);
    dt.append(make('small', n.date));
    dd.append(make('p', n.learned));
    if (n.practice) dd.append(make('p', '實作：' + n.practice));
    row.append(dt, dd);
    document.getElementById('notes').append(row);
  }
  if (!NOTES.length) {
    if (SHOW_BLANKS) document.getElementById('notes').replaceWith(Object.assign(make('p', '待填：第一篇學習筆記'), { className: 'blank' }));
    else document.getElementById('records').hidden = true;
  }

  // 影片捲到畫面裡才播放，離開就暫停。使用者自己按暫停後不再自動播放；系統設定減少動態時，由使用者按播放
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const seen = new Map();
    const watch = new IntersectionObserver(list => {
      for (const { target: v, isIntersecting } of list) {
        seen.set(v, isIntersecting);
        if (!isIntersecting) v.pause();
        else if (!v.dataset.stopped) v.play().catch(() => {});
      }
    }, { threshold: 0.5 });
    for (const v of document.querySelectorAll('video')) {
      watch.observe(v);
      v.addEventListener('pause', () => { if (seen.get(v) && !v.closest('[hidden]') && !document.hidden) v.dataset.stopped = '1'; });
      v.addEventListener('play', () => delete v.dataset.stopped);
    }
  }

  // 換頁：依網址 # 後面的名稱，只顯示對應的那一頁
  const views = [...document.querySelectorAll('.view')];
  const site = PROFILE.name.trim() ? PROFILE.name.trim() + '的作品集' : '個人作品集';
  const show = moved => {
    if (location.hash === '#main') return;
    const now = views.find(v => '#' + v.id === location.hash) ?? views[0];
    for (const v of views) v.hidden = v !== now;
    for (const a of document.querySelectorAll('.top a')) {
      if (a.hash === '#' + (now.dataset.nav ?? now.id)) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    }
    document.title = now.id === 'home' ? site : now.dataset.title + '｜' + site;
    if (moved) {
      const h = now.querySelector('h1');
      h.tabIndex = -1;
      h.focus({ preventScroll: true });
    }
    scrollTo(0, 0);
  };
  addEventListener('hashchange', () => show(true));
  show(false);
}
