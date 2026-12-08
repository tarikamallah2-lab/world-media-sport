// Langue des pages légales : ?lang=ar dans l'adresse, sinon le choix fait sur le site, sinon français
(function () {
  const root = document.documentElement;
  let lang = new URLSearchParams(location.search).get('lang');
  if (!lang) { try { lang = localStorage.getItem('lang'); } catch (e) {} }
  try { const t = localStorage.getItem('theme'); if (t) root.dataset.theme = t; } catch (e) {}
  function setLang(l) {
    lang = l === 'ar' ? 'ar' : 'fr';
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    const titleEl = document.querySelector(`[data-lang="${lang}"] h1`);
    if (titleEl) document.title = titleEl.textContent + ' — World Media Sport';
    document.getElementById('lang-btn').textContent = lang === 'ar' ? 'FR' : 'عربي';
    document.querySelector('.back').innerHTML = lang === 'ar'
      ? '→ <span id="back-label">العودة إلى الموقع</span>'
      : '← <span id="back-label">Retour au site</span>';
    try { localStorage.setItem('lang', lang); } catch (e) {}
  }
  document.getElementById('lang-btn').onclick = () => setLang(lang === 'ar' ? 'fr' : 'ar');
  setLang(lang);
  document.getElementById('year').textContent = new Date().getFullYear();
})();
