/* Toggle de idioma PT ⇄ EN — zero dependências.
   Elementos traduzíveis usam atributos data-pt / data-en.
   Preferência persistida em localStorage; padrão: PT-BR. */
(function () {
  'use strict';

  var STORAGE_KEY = 'portfolio-lang';
  var toggleBtn = document.getElementById('lang-toggle');

  function currentLang() {
    return document.documentElement.lang.toLowerCase().indexOf('en') === 0 ? 'en' : 'pt';
  }

  function applyLang(lang) {
    var nodes = document.querySelectorAll('[data-pt]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var value = lang === 'en' ? el.getAttribute('data-en') : el.getAttribute('data-pt');
      if (value !== null) {
        el.textContent = value;
      }
    }

    document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';

    if (toggleBtn) {
      toggleBtn.textContent = lang === 'en' ? 'PT' : 'EN';
      toggleBtn.setAttribute(
        'aria-label',
        lang === 'en' ? 'Switch language to Portuguese' : 'Mudar idioma para inglês'
      );
    }

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (err) {
      /* localStorage indisponível (modo privado etc.) — segue sem persistir */
    }
  }

  var saved = null;
  try {
    saved = localStorage.getItem(STORAGE_KEY);
  } catch (err) {
    /* localStorage indisponível — usa padrão PT-BR */
  }

  applyLang(saved === 'en' ? 'en' : 'pt');

  if (toggleBtn) {
    toggleBtn.addEventListener('click', function () {
      applyLang(currentLang() === 'en' ? 'pt' : 'en');
    });
  }
})();
