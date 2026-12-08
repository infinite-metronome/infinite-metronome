/* site-shell.js */
(function(){
  const ROOT = (document.currentScript && document.currentScript.src) ? new URL('./', document.currentScript.src).pathname : '/';
  const DOWNLOAD_URL = 'https://github.com/infinite-metronome/infinite-metronome/releases/latest/download/InfiniteMetronome.apk';
  const root = document.body;
  const backdrop = document.getElementById('backdrop');
  const drawer = document.getElementById('drawer');
  let menuBtn = document.getElementById('menuBtn');
  const drawerClose = document.getElementById('drawerClose');

  if(backdrop) backdrop.hidden = true;
  if(drawer) drawer.hidden = true;

  const NAV_I18N = {
    fa: {
      'nav.home': 'خانه',
      'nav.metronome.title': 'مترونم',
      'nav.metronome.player': 'پخش‌کننده اصلی',
      'nav.metronome.poly': 'پلی‌ریتم / پلی‌متر',
      'nav.metronome.tuner': 'تیونر',
      'nav.metronome.calc': 'ماشین‌حساب ریتم',
      'nav.metronome.account': 'اکانت مترونوم',
      'nav.notation.title': 'نت نویسی',
      'nav.notation.page': 'چیدمان صفحه',
      'nav.notation.notes': 'ویرایش نت',
      'nav.notation.figures': 'الگوها و فریم‌ها',
      'nav.account': 'اکانت',
      'nav.download': 'دانلود اپ',
      'footer.products.releases': 'نسخه‌ها و تغییرات',
      'nav.payment': 'پرداخت',
      'nav.learns': 'آموزش‌ها',
      'nav.about': 'درباره ما',
      'nav.policy': 'قوانین و مقررات',
      'nav.close': 'بستن منو',
      'nav.login': 'ورود',
      'nav.signup': 'ثبت‌نام',
      'nav.getStart': 'شروع کنید',
      'footer.products.title': 'محصولات و اشتراک‌ها',
      'footer.products.metronome': 'مترونوم آنلاین',
      'footer.products.notation': 'نت‌نویسی آنلاین',
      'footer.products.payment': 'اشتراک‌ها و پرداخت',
      'footer.learn.title': 'آموزش‌ها',
      'footer.learn.metronome': 'آموزش مترونوم',
      'footer.learn.notation': 'آموزش نت‌نویسی',
      'footer.learn.theory': 'تئوری موسیقی',
      'footer.help.title': 'راهنما و شرکت',
      'footer.help.policy': 'قوانین و مقررات',
      'footer.help.support': 'پشتیبانی',
      'footer.help.about': 'درباره ما',
      'footer.brand.sub': 'تمرین دقیق، ریتم منظم، موسیقی حرفه‌ای',
      'lang.label': 'انتخاب زبان',
      'lang.fa': 'فارسی',
      'lang.en': 'English',
      'brand.infinite': 'اینفینیت',
      'brand.studio': 'استودیو',
      'support.fab': 'پشتیبانی',
      'support.title': 'پشتیبانی آنلاین',
      'support.close': 'بستن چت',
      'support.send': 'ارسال',
      'support.inputPlaceholder': 'پیام خود را بنویسید...',
      'support.inputLabel': 'نوشتن پیام پشتیبانی',
      'support.userName': 'کاربر',
      'support.agentName': 'هوشنگ',
      'support.welcome': 'سلام، من هوشنگم. هر سوال و راهنمایی خواستی من اینجا در خدمتم. چطور میتونم کمکتون کنم؟',
      'support.typing': 'در حال تایپ',
      'support.error': 'مشکلی در اتصال پیش آمد. لطفاً دوباره تلاش کنید.'
    },
    en: {
      'nav.home': 'Home',
      'nav.metronome.title': 'Infinite Metronome',
      'nav.metronome.player': 'Player',
      'nav.metronome.poly': 'Polyrhythm / Polymeter',
      'nav.metronome.tuner': 'Tuner',
      'nav.metronome.calc': 'Rhythm Calculator',
      'nav.metronome.account': 'Metronome Account',
      'nav.notation.title': 'Infinite Notation',
      'nav.notation.page': 'Page layout',
      'nav.notation.notes': 'Notation editor',
      'nav.notation.figures': 'Figures & frames',
      'nav.account': 'Account',
      'nav.download': 'Download app',
      'footer.products.releases': 'Versions and changes',
      'nav.payment': 'Payment',
      'nav.learns': 'Tutorials',
      'nav.about': 'About us',
      'nav.policy': 'Policy & terms',
      'nav.close': 'Close menu',
      'nav.login': 'Log in',
      'nav.signup': 'Sign up',
      'nav.getStart': 'Get Started',
      'footer.products.title': 'Products & plans',
      'footer.products.metronome': 'Online metronome',
      'footer.products.notation': 'Online notation',
      'footer.products.payment': 'Plans & payment',
      'footer.learn.title': 'Learning',
      'footer.learn.metronome': 'Metronome lessons',
      'footer.learn.notation': 'Notation lessons',
      'footer.learn.theory': 'Music theory',
      'footer.help.title': 'Help & company',
      'footer.help.policy': 'Terms & policy',
      'footer.help.support': 'Support',
      'footer.help.about': 'About us',
      'footer.brand.sub': 'Precise practice, steady rhythm, professional music',
      'lang.label': 'Select language',
      'lang.fa': 'Persian',
      'lang.en': 'English',
      'brand.infinite': 'Infinite',
      'brand.studio': 'Studio',
      'support.fab': 'Support',
      'support.title': 'Online Support',
      'support.close': 'Close chat',
      'support.send': 'Send',
      'support.inputPlaceholder': 'Type your message...',
      'support.inputLabel': 'Support message input',
      'support.userName': 'User',
      'support.agentName': 'Houshang',
      'support.welcome': 'Hi, I am Houshang. I am here to help with any questions or guidance. How can I assist you?',
      'support.typing': 'Typing',
      'support.error': 'Something went wrong. Please try again.'
    }
  };

  function pageStrings(){
    return window.PAGE_STRINGS || {};
  }

  function mergeDict(lang){
    const strings = pageStrings();
    return { ...(NAV_I18N[lang] || NAV_I18N.fa), ...(strings[lang] || {}) };
  }

  function applyTranslations(lang){
    const dict = mergeDict(lang);
    document.documentElement.lang = lang === 'en' ? 'en' : 'fa';
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
    root.dataset.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach((el)=>{
      const key = el.getAttribute('data-i18n');
      if(!key) return;
      const val = dict[key] ?? key;
      const skipText = el.getAttribute('data-i18n-skip-text') === 'true';
      const isSelect = el.tagName === 'SELECT';
      if(typeof val === 'string' && !skipText && !isSelect) el.textContent = val;
      const attr = el.getAttribute('data-i18n-attr');
      if(attr && typeof val === 'string') el.setAttribute(attr, val);
    });

    syncLangSelects(lang);
    document.dispatchEvent(new CustomEvent('shell:lang', { detail: { lang } }));
  }

  function getString(key){
    const lang = root.dataset.lang || currentLang();
    const dict = mergeDict(lang);
    return dict[key] ?? key;
  }


  document.querySelectorAll('[data-account-link]').forEach((btn)=>{
    btn.addEventListener('click', ()=>{ window.location.href = DOWNLOAD_URL; });
  });

  function resolveApiBase(){
    const globalBase = typeof window !== 'undefined' ? window.__IM_API_BASE__ : '';
    if (typeof globalBase === 'string' && globalBase.trim()) return globalBase.trim();
    const apiBaseEl = document.querySelector('[data-api-base]');
    const attrBase = apiBaseEl?.getAttribute('data-api-base') || '';
    if (attrBase.trim()) return attrBase.trim();
    const host = typeof window !== 'undefined' ? window.location?.hostname : '';
    if (host === 'localhost') return 'http://localhost:10000';
    if (host === '127.0.0.1') return 'http://127.0.0.1:10000';
    return 'https://api.infinitemetronome.site';
  }

  function joinUrl(base, path){
    if (!base) return path;
    const normalizedBase = base.replace(/\/$/, '');
    if (path.startsWith('/api/') && normalizedBase.endsWith('/api')) {
      return `${normalizedBase}${path.replace(/^\/api/, '')}`;
    }
    return `${normalizedBase}/${path.replace(/^\//, '')}`;
  }

  function buildSupportWidget(){
    if (document.querySelector('.support-widget')) return null;

    const widget = document.createElement('div');
    widget.className = 'support-widget';
    widget.dataset.open = 'false';

    const FAB_ICON = `<svg xmlns="http://www.w3.org/2000/svg" height="48px" viewBox="0 -960 960 960" width="48px" fill="#000"><path d="M240-399h313v-60H240v60Zm0-130h480v-60H240v60Zm0-130h480v-60H240v60ZM80-80v-740q0-24 18-42t42-18h680q24 0 42 18t18 42v520q0 24-18 42t-42 18H240L80-80Zm134-220h606v-520H140v600l74-80Zm-74 0v-520 520Z"/></svg>`;
    const FAB_CLOSE_ICON = `<svg xmlns="http://www.w3.org/2000/svg" height="48px" viewBox="0 -960 960 960" width="48px" fill="#000"><path d="m249-207-42-42 231-231-231-231 42-42 231 231 231-231 42 42-231 231 231 231-42 42-231-231-231 231Z"/></svg>`;

    const fab = document.createElement('button');
    fab.type = 'button';
    fab.className = 'support-widget__fab animated-border';
    fab.setAttribute('data-i18n', 'support.fab');
    fab.setAttribute('data-i18n-attr', 'aria-label');
    fab.setAttribute('data-i18n-skip-text', 'true');
    fab.setAttribute('aria-label', getString('support.fab'));
    fab.innerHTML = FAB_ICON;

    const panel = document.createElement('section');
    panel.className = 'support-widget__panel glass';
    panel.hidden = true;
    panel.setAttribute('aria-hidden', 'true');

    const header = document.createElement('header');
    header.className = 'support-widget__header';

    const title = document.createElement('h3');
    title.className = 'support-widget__title';
    title.setAttribute('data-i18n', 'support.title');
    title.textContent = getString('support.title');

    header.append(title);

    const messages = document.createElement('div');
    messages.className = 'support-chat__messages';
    messages.setAttribute('role', 'log');
    messages.setAttribute('aria-live', 'polite');

    const form = document.createElement('form');
    form.className = 'support-chat__form';

    const input = document.createElement('input');
    input.className = 'support-chat__input';
    input.type = 'text';
    input.autocomplete = 'off';
    input.spellcheck = true;
    input.setAttribute('aria-label', getString('support.inputLabel'));
    input.placeholder = getString('support.inputPlaceholder');

    const send = document.createElement('button');
    send.type = 'submit';
    send.className = 'support-chat__send';
    send.setAttribute('data-i18n', 'support.send');
    send.textContent = getString('support.send');

    form.append(input, send);
    panel.append(header, messages, form);
    widget.append(panel, fab);
    document.body.appendChild(widget);

    return { widget, fab, panel, messages, form, input, send, FAB_ICON, FAB_CLOSE_ICON };
  }

  function initSupportWidget(){
    const parts = buildSupportWidget();
    if (!parts) return;

    const { widget, fab, panel, messages, form, input, send, FAB_ICON, FAB_CLOSE_ICON } = parts;
    const apiBase = resolveApiBase();
    const history = [];
    const SUPPORT_TICK_ICON = `<svg xmlns="http://www.w3.org/2000/svg" height="48px" viewBox="0 -960 960 960" width="48px" fill="#e3e3e3"><path d="M400-318 247-471l42-42 111 111 271-271 42 42-313 313Z"/></svg>`;
    const SUPPORT_TYPING_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 150" role="presentation" aria-hidden="true"><path class="svg__stroke svg_strokeWidth" fill="none" stroke="currentColor" stroke-width="18" stroke-linecap="round" stroke-dasharray="300 385" stroke-dashoffset="0" d="M275 75c0 31-27 50-50 50-58 0-92-100-150-100-28 0-50 22-50 50s23 50 50 50c58 0 92-100 150-100 24 0 50 19 50 50Z"><animate attributeName="stroke-dashoffset" calcMode="spline" dur="2" values="685;-685" keySplines="0 0 1 1" repeatCount="indefinite"></animate></path></svg>`;
    let typingEl = null;
    let welcomeShown = false;
    let supportLiftRaf = 0;

    function updateSupportFooterLift(){
      if (supportLiftRaf) return;
      supportLiftRaf = window.requestAnimationFrame(() => {
        supportLiftRaf = 0;
        const footerBottom = document.querySelector('.site-footer__bottom');
        if (!footerBottom) {
          widget.style.setProperty('--support-widget-footer-lift', '0px');
          return;
        }
        const rect = footerBottom.getBoundingClientRect();
        const viewportHeight = window.innerHeight || document.documentElement.clientHeight || 0;
        const baseBottom = 24;
        const safeGap = 16;
        const requiredBottom = viewportHeight - rect.top + safeGap;
        const lift = Math.max(0, Math.ceil(requiredBottom - baseBottom));
        widget.style.setProperty('--support-widget-footer-lift', `${lift}px`);
      });
    }

    function formatTime(date){
      const lang = root.dataset.lang === 'en' ? 'en-US' : 'fa-IR';
      return new Intl.DateTimeFormat(lang, { hour: '2-digit', minute: '2-digit' }).format(date);
    }

    function setFabState(isOpen){
      fab.innerHTML = isOpen ? FAB_CLOSE_ICON : FAB_ICON;
      const labelKey = isOpen ? 'support.close' : 'support.fab';
      fab.setAttribute('aria-label', getString(labelKey));
    }

    function appendMessage({ role, content, time = new Date(), isWelcome = false }){
      const isUser = role === 'user';
      const messageWrap = document.createElement('div');
      messageWrap.className = `support-chat__message ${isUser ? 'support-chat__message--user' : 'support-chat__message--agent'}`;

      const name = document.createElement('div');
      name.className = 'support-chat__name';
      name.setAttribute('data-i18n', isUser ? 'support.userName' : 'support.agentName');
      name.textContent = getString(isUser ? 'support.userName' : 'support.agentName');

      const bubble = document.createElement('div');
      bubble.className = 'support-chat__bubble';
      bubble.textContent = content;
      if (isWelcome) {
        bubble.setAttribute('data-support-welcome', 'true');
      }

      if (isUser) {
        const ticks = document.createElement('span');
        ticks.className = 'support-chat__ticks';
        ticks.innerHTML = `${SUPPORT_TICK_ICON}${SUPPORT_TICK_ICON}`;
        bubble.appendChild(ticks);
      }

      const meta = document.createElement('div');
      meta.className = 'support-chat__meta';

      const timeEl = document.createElement('span');
      timeEl.className = 'support-chat__time';
      timeEl.textContent = formatTime(time);

      meta.append(timeEl);
      messageWrap.append(name, bubble, meta);
      messages.appendChild(messageWrap);
      messages.scrollTop = messages.scrollHeight;

      applyTranslations(root.dataset.lang || currentLang());
    }

    function showTypingIndicator(){
      if (typingEl) return;
      const messageWrap = document.createElement('div');
      messageWrap.className = 'support-chat__message support-chat__message--agent support-chat__message--typing';

      const name = document.createElement('div');
      name.className = 'support-chat__name';
      name.setAttribute('data-i18n', 'support.agentName');
      name.textContent = getString('support.agentName');

      const bubble = document.createElement('div');
      bubble.className = 'support-chat__bubble support-chat__bubble--typing';

      const loader = document.createElement('span');
      loader.className = 'support-chat__typing-loader';
      loader.innerHTML = SUPPORT_TYPING_SVG;

      const label = document.createElement('span');
      label.className = 'support-chat__typing-text';
      label.setAttribute('data-i18n', 'support.typing');
      label.textContent = getString('support.typing');

      bubble.append(loader, label);
      messageWrap.append(name, bubble);
      messages.appendChild(messageWrap);
      messages.scrollTop = messages.scrollHeight;
      typingEl = messageWrap;
      applyTranslations(root.dataset.lang || currentLang());
    }

    function hideTypingIndicator(){
      if (!typingEl) return;
      typingEl.remove();
      typingEl = null;
    }

    function appendError(){
      appendMessage({ role: 'assistant', content: getString('support.error') });
    }

    function setOpen(next){
      const open = Boolean(next);
      widget.dataset.open = String(open);
      panel.hidden = !open;
      panel.setAttribute('aria-hidden', String(!open));
      setFabState(open);
      updateSupportFooterLift();
      if (open) {
        input.focus();
        if (!welcomeShown) {
          appendMessage({ role: 'assistant', content: getString('support.welcome'), isWelcome: true });
          welcomeShown = true;
        }
      }
    }

    function setLoading(isLoading){
      send.disabled = isLoading;
      input.disabled = isLoading;
      widget.dataset.loading = String(isLoading);
    }

    let lastSupportRequestAt = 0;
    async function sendMessage(text){
      const trimmed = text.trim().slice(0, 2000);
      if (!trimmed) return;
      const now = Date.now();
      if (widget.dataset.loading === 'true' || now - lastSupportRequestAt < 1200) return;
      lastSupportRequestAt = now;
      appendMessage({ role: 'user', content: trimmed });
      history.push({ role: 'user', content: trimmed });
      if (history.length > 20) history.splice(0, history.length - 20);
      input.value = '';
      setLoading(true);
      showTypingIndicator();

      try {
        const res = await fetch(joinUrl(apiBase, '/api/support/chat'), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: history.slice(-20), locale: root.dataset.lang || currentLang() })
        });

        if (!res.ok) {
          hideTypingIndicator();
          appendError();
          setLoading(false);
          return;
        }

        const data = await res.json();
        const reply = data?.reply;
        if (!reply || typeof reply !== 'string') {
          hideTypingIndicator();
          appendError();
          setLoading(false);
          return;
        }

        history.push({ role: 'assistant', content: reply });
        if (history.length > 20) history.splice(0, history.length - 20);
        hideTypingIndicator();
        appendMessage({ role: 'assistant', content: reply });
      } catch (err) {
        hideTypingIndicator();
        appendError();
      } finally {
        setLoading(false);
      }
    }

    fab.addEventListener('click', () => {
      const isOpen = widget.dataset.open === 'true';
      setOpen(!isOpen);
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      sendMessage(input.value);
    });

    window.addEventListener('scroll', updateSupportFooterLift, { passive: true });
    window.addEventListener('resize', updateSupportFooterLift);

    document.addEventListener('shell:lang', () => {
      input.placeholder = getString('support.inputPlaceholder');
      input.setAttribute('aria-label', getString('support.inputLabel'));
      const labelKey = widget.dataset.open === 'true' ? 'support.close' : 'support.fab';
      fab.setAttribute('aria-label', getString(labelKey));
      if (typingEl) {
        const typingLabel = typingEl.querySelector('[data-i18n="support.typing"]');
        if (typingLabel) typingLabel.textContent = getString('support.typing');
      }
      if (welcomeShown) {
        const welcomeMessage = messages.querySelector('[data-support-welcome]');
        if (welcomeMessage) {
          welcomeMessage.textContent = getString('support.welcome');
        }
      }
    });

    setFabState(false);
    updateSupportFooterLift();
  }

  function buildBrandCenter(logoSlot){
    const brandCenter = document.createElement('div');
    brandCenter.className = 'brand-center';
    brandCenter.setAttribute('aria-label', 'brand');

    const leftLabel = document.createElement('span');
    leftLabel.className = 'brand-center__label brand-center__label--left';
    leftLabel.setAttribute('data-i18n', 'brand.infinite');

    const rightLabel = document.createElement('span');
    rightLabel.className = 'brand-center__label brand-center__label--right';
    rightLabel.setAttribute('data-i18n', 'brand.studio');

    let slot = logoSlot;
    if(!slot){
      slot = document.createElement('div');
      slot.className = 'logo-slot';
      slot.setAttribute('aria-label', 'logo slot');
    }
    if(!slot.classList.contains('logo-slot')){
      slot.classList.add('logo-slot');
    }

    let img = slot.querySelector('img.logo-img');
    if(!img){
      const existingImg = slot.querySelector('img');
      if(existingImg){
        img = existingImg;
        img.classList.add('logo-img');
      } else {
        img = document.createElement('img');
        img.className = 'logo-img';
        img.alt = 'Infinite Metronome';
        slot.appendChild(img);
      }
    }
    img.classList.add('logo-img');
    img.src = ROOT + 'icons/icon-96x96.png';

    brandCenter.append(leftLabel, slot, rightLabel);
    return brandCenter;
  }

  function getTopbarItems(){
    return [
      { key: 'download', href: DOWNLOAD_URL, label: 'nav.download' },
      { key: 'learns', href: ROOT + 'learns/', label: 'nav.learns' },
      { key: 'payment', href: ROOT + 'payment/', label: 'nav.payment' },
      { key: 'policy', href: ROOT + 'policy/', label: 'nav.policy' },
      { key: 'about', href: ROOT + 'about/', label: 'nav.about' }
    ];
  }

  function activeTopbarKey(){
    const path = window.location.pathname.replace(/\/index\.html$/, '/');
    if(path.startsWith(ROOT + 'learns/')) return 'learns';
    if(path.startsWith(ROOT + 'about/')) return 'about';
    if(path.startsWith(ROOT + 'payment/')) return 'payment';
    if(path.startsWith(ROOT + 'policy/')) return 'policy';
    return '';
  }

  function buildSiteTopbar(){
    const topbar = document.querySelector('.topbar');
    if(!topbar) return;

    const existingMenuBtn = document.getElementById('menuBtn') || topbar.querySelector('[aria-controls="drawer"]');
    const btn = existingMenuBtn || document.createElement('button');
    btn.id = 'menuBtn';
    btn.type = 'button';
    btn.className = 'topbar__menu-btn';
    btn.setAttribute('aria-label', 'منو');
    btn.setAttribute('aria-expanded', btn.getAttribute('aria-expanded') || 'false');
    btn.setAttribute('aria-controls', 'drawer');
    btn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" aria-hidden="true"><path d="M120-240v-80h720v80H120Zm0-200v-80h720v80H120Zm0-200v-80h720v80H120Z"/></svg>';

    const existingLogoLink = topbar.querySelector('a.topbar__logo-container');
    const logo = existingLogoLink || document.createElement('a');
    logo.className = 'topbar__logo-container';
    logo.href = ROOT + '';
    logo.innerHTML = '<span class="topbar__logo-word topbar__logo-word--first">Infinite</span><img src="' + ROOT + 'icons/icon-96x96.png" class="topbar__logo" alt="Infinite Metronome" /><span class="topbar__logo-word topbar__logo-word--second">Metronome</span>';

    const nav = document.createElement('nav');
    nav.className = 'topbar-nav';
    nav.setAttribute('aria-label', 'site navigation');
    const active = activeTopbarKey();
    getTopbarItems().forEach((item)=>{
      const link = document.createElement('a');
      link.href = item.href;
      link.className = 'topbar-nav__link';
      link.dataset.topbarKey = item.key;
      link.setAttribute('data-i18n', item.label);
      if(item.key === active) link.setAttribute('aria-current', 'page');
      link.textContent = item.label;
      nav.appendChild(link);
    });

    const auth = document.createElement('div');
    auth.className = 'topbar__auth';
    auth.innerHTML = `
      <button class="topbar__action-btn" id="themeToggle" type="button" aria-label="تغییر تم" data-theme-toggle>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.22" x2="5.64" y2="17.78"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
      </button>
      <button class="topbar__action-btn" id="langToggle" type="button" aria-label="Change Language" data-lang-toggle><span id="langToggleText">FA</span></button>
    `;

    topbar.replaceChildren(btn, logo, nav, auth);
    menuBtn = btn;
  }

  function ensureBrandCenter(){
    buildSiteTopbar();
  }


  function isHomePath(){
    const path = window.location.pathname.replace(/\/index\.html$/, '/');
    return path === ROOT || path === '';
  }

  function buildSocialLink(className, label, path){
    return `<a href="#" class="social-link ${className}" aria-label="${label}">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="32" height="32" fill="currentColor" aria-hidden="true"><path d="${path}"/></svg>
    </a>`;
  }

  function buildSiteFooter(){
    const footer = document.createElement('footer');
    footer.className = `site-footer${isHomePath() ? ' site-footer--home' : ''}`;
    footer.innerHTML = `
      <div class="site-footer__grid">
        <section class="site-footer__col" aria-labelledby="siteFooterProducts">
          <h3 class="site-footer__title" id="siteFooterProducts">
            <button class="site-footer__toggle" type="button" aria-expanded="true" aria-controls="siteFooterProductsLinks">
              <span data-i18n="footer.products.title">محصولات و اشتراک‌ها</span>
              <span class="site-footer__chevron" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor"><path d="m321-80-71-71 329-329-329-329 71-71 400 400L321-80Z"/></svg></span>
            </button>
          </h3>
          <nav class="site-footer__links" id="siteFooterProductsLinks" aria-label="products and plans">
            <a class="site-footer__link" href="${DOWNLOAD_URL}" data-i18n="nav.download">دانلود اپ</a>
            <a class="site-footer__link" href="https://github.com/infinite-metronome/infinite-metronome/releases" data-i18n="footer.products.releases">نسخه‌ها و تغییرات</a>
          </nav>
        </section>
        <section class="site-footer__col" aria-labelledby="siteFooterLearn">
          <h3 class="site-footer__title" id="siteFooterLearn">
            <button class="site-footer__toggle" type="button" aria-expanded="true" aria-controls="siteFooterLearnLinks">
              <span data-i18n="footer.learn.title">آموزش‌ها</span>
              <span class="site-footer__chevron" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor"><path d="m321-80-71-71 329-329-329-329 71-71 400 400L321-80Z"/></svg></span>
            </button>
          </h3>
          <nav class="site-footer__links" id="siteFooterLearnLinks" aria-label="learning">
            <a class="site-footer__link" href="${ROOT}learns/#metronome" data-i18n="footer.learn.metronome">آموزش مترونوم</a>
            <a class="site-footer__link" href="${ROOT}learns/#notation" data-i18n="footer.learn.notation">آموزش نت‌نویسی</a>
            <a class="site-footer__link" href="${ROOT}learns/#theory" data-i18n="footer.learn.theory">تئوری موسیقی</a>
          </nav>
        </section>
        <section class="site-footer__col" aria-labelledby="siteFooterHelp">
          <h3 class="site-footer__title" id="siteFooterHelp">
            <button class="site-footer__toggle" type="button" aria-expanded="true" aria-controls="siteFooterHelpLinks">
              <span data-i18n="footer.help.title">راهنما و شرکت</span>
              <span class="site-footer__chevron" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor"><path d="m321-80-71-71 329-329-329-329 71-71 400 400L321-80Z"/></svg></span>
            </button>
          </h3>
          <nav class="site-footer__links" id="siteFooterHelpLinks" aria-label="help and company">
            <a class="site-footer__link" href="${ROOT}payment/" data-i18n="footer.products.payment">اشتراک‌ها و پرداخت</a>
            <a class="site-footer__link" href="${ROOT}policy/" data-i18n="footer.help.policy">قوانین و مقررات</a>
                        <a class="site-footer__link" href="${ROOT}about/" data-i18n="footer.help.about">درباره ما</a>
          </nav>
        </section>
      </div>
      <div class="site-footer__bottom">
        <a class="site-footer__brand" href="${ROOT}" aria-label="Infinite Metronome">
          <img class="site-footer__logo" src="${ROOT}icons/icon-96x96.png" alt="" />
          <span>
            <span class="site-footer__brand-name">Infinite Metronome</span>
            <span class="site-footer__brand-sub" data-i18n="footer.brand.sub">تمرین دقیق، ریتم منظم، موسیقی حرفه‌ای</span>
          </span>
        </a>
        <div class="site-footer__socials" aria-label="social networks">
          ${buildSocialLink('instagram', 'Instagram', 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z')}
          ${buildSocialLink('telegram', 'Telegram', 'M23.91 3.79a.45.45 0 0 0-.44-.36h-.06c-1.13.3-21.13 8.16-22.18 8.61a.46.46 0 0 0-.05.82l5.05 2.41 2.37 6.8a.45.45 0 0 0 .78.14l3.15-3.83 5.37 3.94a.46.46 0 0 0 .71-.24l4-17.5a.45.45 0 0 0-.15-.49zm-15.14 9.9l9.31-6.19-7.55 7.61-.43 3.09z')}
          ${buildSocialLink('x-platform', 'X (Twitter)', 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z')}
          ${buildSocialLink('youtube', 'YouTube', 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z')}
          ${buildSocialLink('whatsapp', 'WhatsApp', 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.454 5.709 1.455h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z')}
        </div>
      </div>
    `;
    return footer;
  }

  function ensureSiteFooter(){
    if(document.querySelector('.site-footer')) return;
    const footer = buildSiteFooter();
    const existingFooter = document.querySelector('body > footer');
    if(existingFooter){
      existingFooter.replaceWith(footer);
      return;
    }
    const scripts = Array.from(document.body.querySelectorAll('script'));
    const firstScript = scripts[0];
    if(firstScript){
      document.body.insertBefore(footer, firstScript);
    } else {
      document.body.appendChild(footer);
    }
  }


  function setupSiteFooterAccordions(){
    const footer = document.querySelector('.site-footer');
    if(!footer) return;
    const mq = window.matchMedia('(max-width: 820px)');
    const toggles = Array.from(footer.querySelectorAll('.site-footer__toggle'));

    const setPanel = (btn, open)=>{
      const panel = document.getElementById(btn.getAttribute('aria-controls'));
      const col = btn.closest('.site-footer__col');
      btn.setAttribute('aria-expanded', String(open));
      col?.setAttribute('data-open', String(open));
      if(panel) panel.removeAttribute('hidden');
    };

    const syncMode = ()=>{
      toggles.forEach((btn)=>{
        const userTouched = btn.dataset.userToggled === 'true';
        if(mq.matches){
          setPanel(btn, userTouched ? btn.getAttribute('aria-expanded') === 'true' : false);
        } else {
          btn.dataset.userToggled = 'false';
          setPanel(btn, true);
        }
      });
    };

    toggles.forEach((btn)=>{
      btn.addEventListener('click', ()=>{
        if(!mq.matches) return;
        btn.dataset.userToggled = 'true';
        setPanel(btn, btn.getAttribute('aria-expanded') !== 'true');
      });
    });

    syncMode();
    if(typeof mq.addEventListener === 'function'){
      mq.addEventListener('change', syncMode);
    } else if(typeof mq.addListener === 'function'){
      mq.addListener(syncMode);
    }
  }

  function currentTheme(){
    const saved = localStorage.getItem('theme');
    return saved === 'dark' ? 'dark' : 'mint';
  }

  function currentLang(){
    const saved = localStorage.getItem('lang');
    if(saved === 'en' || saved === 'fa') return saved;
    localStorage.setItem('lang', 'fa');
    return 'fa';
  }

  function setTheme(theme){
    const next = theme === 'dark' ? 'dark' : 'mint';
    root.dataset.theme = next;
    localStorage.setItem('theme', next);
  }

  function setLang(lang){
    const next = lang === 'en' ? 'en' : 'fa';
    localStorage.setItem('lang', next);
    applyTranslations(next);
  }

  window.refreshShellTranslations = function refreshShellTranslations(){
    applyTranslations(root.dataset.lang || currentLang());
  };

  ensureBrandCenter();
  ensureSiteFooter();
  setupSiteFooterAccordions();

  const themeToggles = Array.from(document.querySelectorAll('[data-theme-toggle]'));
  const langSelects = Array.from(document.querySelectorAll('[data-lang-select]'));
  const langToggles = Array.from(document.querySelectorAll('[data-lang-toggle]'));

  themeToggles.forEach((btn)=>{
    btn.addEventListener('click', ()=>{
      setTheme(root.dataset.theme === 'dark' ? 'mint' : 'dark');
    });
  });

  function syncLangSelects(lang){
    const normalized = lang === 'en' ? 'en' : 'fa';
    langSelects.forEach((select)=>{
      if(!select) return;
      select.value = normalized;
    });
    langToggles.forEach((btn)=>{
      if(!btn) return;
      btn.textContent = normalized === 'en' ? 'EN' : 'FA';
      btn.setAttribute('aria-label', normalized === 'en' ? 'Change language to Persian' : 'تغییر زبان به انگلیسی');
    });
  }

  langSelects.forEach((select)=>{
    select.addEventListener('change', ()=>{
      const next = select.value === 'en' ? 'en' : 'fa';
      setLang(next);
    });
  });

  langToggles.forEach((btn)=>{
    btn.addEventListener('click', ()=>{
      setLang((root.dataset.lang || currentLang()) === 'en' ? 'fa' : 'en');
    });
  });

  // apply animated borders ONLY where needed
  function applyAnimatedBorders(){
    document.querySelectorAll('.drawer__item, .drawer__accordion, .drawer__subitem').forEach((el)=>{
      el.classList.add('animated-border');
    });
    document.querySelectorAll('.topbar-row').forEach((el)=>{
      el.classList.add('animated-border');
    });
  }

  let lastFocused = null;
  const focusSelectors = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

  function focusFirstItem(){
    if(!drawer) return;
    const focusable = Array.from(drawer.querySelectorAll(focusSelectors)).filter((el)=>{
      return !el.hasAttribute('disabled') && el.getAttribute('aria-hidden') !== 'true' && el.offsetParent !== null;
    });
    focusable[0]?.focus();
  }

  function trapFocus(event){
    const isOpen = drawer?.getAttribute('data-open') === 'true';
    if(!isOpen) return;

    if(event.key === 'Escape'){
      event.preventDefault();
      closeDrawer({ restoreFocus:false, focusEl: menuBtn });
      return;
    }

    if(event.key !== 'Tab') return;

    const focusable = Array.from(drawer.querySelectorAll(focusSelectors)).filter((el)=>{
      return !el.hasAttribute('disabled') && el.getAttribute('aria-hidden') !== 'true' && el.offsetParent !== null;
    });

    if(!focusable.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if(event.shiftKey && document.activeElement === first){
      event.preventDefault();
      last.focus();
    } else if(!event.shiftKey && document.activeElement === last){
      event.preventDefault();
      first.focus();
    }
  }

  function openDrawer(){
    if(!drawer || !backdrop) return;
    root.classList.add('drawer-animating');

    lastFocused = document.activeElement;

    drawer.hidden = false;
    backdrop.hidden = false;

    let cleaned = false;
    let cleanupTimeout = null;
    const cleanup = ()=>{
      if(cleaned) return;
      cleaned = true;
      root.classList.remove('drawer-animating');
      if(cleanupTimeout) clearTimeout(cleanupTimeout);
      drawer.removeEventListener('transitionend', onTransitionEnd);
    };
    const onTransitionEnd = (event)=>{
      if(event.propertyName !== 'transform') return;
      cleanup();
    };

    requestAnimationFrame(()=>{
      drawer.setAttribute('data-open','true');
      drawer.setAttribute('aria-hidden','false');

      backdrop.setAttribute('data-open','true');
      backdrop.removeAttribute('aria-hidden');

      menuBtn?.setAttribute('aria-expanded','true');

      document.documentElement.style.overflow = 'hidden';
      focusFirstItem();

      drawer.addEventListener('transitionend', onTransitionEnd, { once: true });
      cleanupTimeout = setTimeout(cleanup, 450);
    });

    document.addEventListener('keydown', trapFocus);
  }

  function closeDrawer({ restoreFocus = true, focusEl = null } = {}){
    if(!drawer || !backdrop) return;
    root.classList.add('drawer-animating');

    drawer.setAttribute('data-open','false');
    drawer.setAttribute('aria-hidden','true');

    backdrop.setAttribute('data-open','false');
    backdrop.setAttribute('aria-hidden','true');

    menuBtn?.setAttribute('aria-expanded','false');

    document.removeEventListener('keydown', trapFocus);

    const t = 320; // match drawer transition
    setTimeout(()=>{
      document.documentElement.style.overflow = '';

      root.classList.remove('drawer-animating');
      drawer.hidden = true;
      backdrop.hidden = true;

      if(focusEl && typeof focusEl.focus === 'function'){
        focusEl.focus();
      } else if(restoreFocus && lastFocused && typeof lastFocused.focus === 'function'){
        lastFocused.focus();
      }
    }, t);
  }

  menuBtn?.addEventListener('click', ()=>{
    const isOpen = drawer?.getAttribute('data-open') === 'true';
    isOpen ? closeDrawer() : openDrawer();
  });

  backdrop?.addEventListener('click', ()=>closeDrawer({ restoreFocus:false, focusEl: menuBtn }));
  drawerClose?.addEventListener('click', ()=>closeDrawer({ restoreFocus:false, focusEl: menuBtn }));

  const accordions = Array.from(drawer?.querySelectorAll('[data-accordion]') || []);
  accordions.forEach((btn)=>{
    const targetId = btn.getAttribute('data-accordion');
    const panel = targetId ? drawer?.querySelector(`#${targetId}`) : btn.nextElementSibling;
    const isMetronome = targetId === 'metronomeMenu';
    const isNotation = targetId === 'notationMenu';

    btn.setAttribute('aria-expanded','false');

    if(isNotation){
      btn.disabled = true;
      btn.setAttribute('aria-disabled','true');
      btn.classList.add('is-disabled');
    }

    if(panel){
      panel.hidden = true;
      panel.setAttribute('aria-hidden','true');
    }

    btn.addEventListener('click', (event)=>{
      if(isNotation) return;

      const clickedChevron = Boolean(event.target?.closest?.('.drawer__chevron'));
      if(isMetronome && !clickedChevron){
        window.location.assign(DOWNLOAD_URL);
        return;
      }

      const expanded = btn.getAttribute('aria-expanded') === 'true';
      const nextState = !expanded;

      btn.setAttribute('aria-expanded', String(nextState));

      if(panel){
        panel.hidden = !nextState;
        panel.setAttribute('aria-hidden', String(!nextState));
      }
    });
  });

  // init
  root.dataset.theme = currentTheme();
  setTheme(root.dataset.theme);

  const initialLang = currentLang();
  applyTranslations(initialLang);

  if(document.readyState === 'complete' || document.readyState === 'interactive'){
    applyAnimatedBorders();
  } else {
    document.addEventListener('DOMContentLoaded', applyAnimatedBorders, { once: true });
  }
})();
