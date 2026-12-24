  // Menu hambúrguer (mobile)
  (function () {
    var header = document.querySelector('header');
    var btn = header.querySelector('.menu-btn');
    var menu = document.getElementById('menu');
    function set(open) {
      header.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    }
    btn.addEventListener('click', function () { set(!header.classList.contains('open')); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && header.classList.contains('open')) { set(false); btn.focus(); }
    });
    document.addEventListener('click', function (e) {
      if (!header.contains(e.target)) set(false);
    });
    window.matchMedia('(min-width: 721px)').addEventListener('change', function (e) {
      if (e.matches) set(false);
    });
  })();

  // Botão "Copiar" do bloco de comandos
  (function () {
    var btn = document.querySelector('[data-copy]');
    var pre = document.getElementById('cmd');
    if (!btn || !pre) return;
    btn.addEventListener('click', function () {
      var text = pre.textContent.split('\n')
        .filter(function (l) { return l.indexOf('#') !== 0; })
        .map(function (l) { return l.replace(/^\$\s?/, ''); })
        .join('\n').trim();
      var done = function () {
        btn.textContent = 'Copiado';
        setTimeout(function () { btn.textContent = 'Copiar'; }, 1600);
      };
      if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(done, function () {});
      }
    });
  })();
