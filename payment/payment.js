/* payment.js — prices from public pricing.json (same as app) */
(function(){
  const URL_P = 'https://raw.githubusercontent.com/infinite-metronome/infinite-metronome/main/pricing.json';
  const EMAIL = 'infinite.metronome@gmail.com';
  let P = { plus: 480000, infinite: 900000, discount: { '1': 0, '3': 5, '12': 10 }, event: '' };
  let months = 1, plan = 'plus';
  const lang = () => document.body.dataset.lang === 'en' ? 'en' : 'fa';
  const S = (k, ...a) => { const d = (window.PAGE_STRINGS[lang()] || {}); return (d[k] || k).replace(/\{(\d)\}/g, (_, i) => a[i]); };
  const fa = n => lang() === 'fa' ? n.toLocaleString('fa-IR') : n.toLocaleString('en-US');
  const off = m => +(P.discount?.[m] || 0);
  const price = (p, m) => Math.round(P[p] * m * (100 - off(m)) / 100 / 1000) * 1000;
  const pname = p => S(p === 'plus' ? 'plus.t' : 'inf.t');
  const pname2 = () => S('p.m' + months);

  function render(){
    document.querySelectorAll('.pay-period button').forEach(b => b.setAttribute('aria-checked', +b.dataset.m === months));
    document.querySelectorAll('[data-off]').forEach(e => { const o = off(e.dataset.off); e.textContent = o ? S('p.off', fa(o)) : ''; });
    document.querySelectorAll('.pay-card.pick').forEach(c => {
      const p = c.dataset.plan;
      c.classList.toggle('on', p === plan);
      c.querySelector('.now').textContent = fa(price(p, months));
      c.querySelector('.old').textContent = off(months) ? fa(P[p] * months) : '';
    });
    const ev = document.getElementById('payEvent');
    ev.hidden = !P.event; ev.textContent = P.event || '';
    const dev = document.getElementById('devCode').value.trim() || '—';
    const subj = S('mail.subj', pname(plan), pname2());
    const body = S('mail.body', dev, pname(plan), pname2(), fa(price(plan, months)));
    document.getElementById('payMail').href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(body);
  }
  document.querySelectorAll('.pay-period button').forEach(b => b.addEventListener('click', () => { months = +b.dataset.m; render(); }));
  document.querySelectorAll('.pay-card.pick').forEach(c => c.addEventListener('click', () => { plan = c.dataset.plan; render(); }));
  document.getElementById('devCode').addEventListener('input', render);
  document.addEventListener('shell:lang', render);
  fetch(URL_P, { cache: 'no-store' }).then(r => r.ok ? r.json() : null).then(j => { if (j && j.plus) { P = Object.assign(P, j); render(); } }).catch(() => {});
  render();
})();
