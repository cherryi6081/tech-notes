// 技术笔记 · 站点交互：主题切换、移动端目录、代码复制、章节高亮、阅读进度
(function () {
  'use strict';

  var root = document.documentElement;
  var STORE_KEY = 'tech-notes-theme';

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    var label = document.getElementById('themeLabel');
    if (label) label.textContent = theme === 'dark' ? '浅色' : '深色';
  }

  var saved = null;
  try {
    saved = localStorage.getItem(STORE_KEY);
  } catch (e) {
    saved = null;
  }
  if (!saved) {
    saved = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  applyTheme(saved);

  function toggleTheme() {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try {
      localStorage.setItem(STORE_KEY, next);
    } catch (e) {
      /* 忽略隐私模式下的写入失败 */
    }
  }

  ['themeBtn', 'themeBtnMobile'].forEach(function (id) {
    var btn = document.getElementById(id);
    if (btn) btn.addEventListener('click', toggleTheme);
  });

  // 移动端抽屉目录
  var body = document.body;
  var menuBtn = document.getElementById('menuBtn');
  var scrim = document.getElementById('scrim');

  function setNav(open) {
    body.classList.toggle('nav-open', open);
    if (menuBtn) menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  if (menuBtn) menuBtn.addEventListener('click', function () {
    setNav(!body.classList.contains('nav-open'));
  });
  if (scrim) scrim.addEventListener('click', function () {
    setNav(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setNav(false);
  });

  var sidebar = document.getElementById('sidebar');
  if (sidebar) {
    sidebar.addEventListener('click', function (e) {
      if (e.target.closest('a') && window.innerWidth <= 900) setNav(false);
    });
  }

  // 代码复制
  Array.prototype.forEach.call(document.querySelectorAll('.code-block'), function (block) {
    var btn = block.querySelector('.copy');
    var code = block.querySelector('code');
    if (!btn || !code) return;
    btn.addEventListener('click', function () {
      var text = code.innerText;
      var done = function () {
        btn.textContent = '已复制';
        btn.classList.add('is-copied');
        setTimeout(function () {
          btn.textContent = '复制';
          btn.classList.remove('is-copied');
        }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () {});
      } else {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand('copy');
          done();
        } catch (e) {
          /* 复制失败时保持按钮原样 */
        }
        document.body.removeChild(ta);
      }
    });
  });

  // 章节高亮
  var links = Array.prototype.slice.call(document.querySelectorAll('#tocList a[data-id]'));
  var targets = links
    .map(function (a) {
      return document.getElementById(a.getAttribute('data-id'));
    })
    .filter(Boolean);

  function highlight(id) {
    links.forEach(function (a) {
      a.classList.toggle('is-current', a.getAttribute('data-id') === id);
    });
  }

  if (targets.length && 'IntersectionObserver' in window) {
    var visible = new Map();
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) visible.set(entry.target.id, entry.boundingClientRect.top);
          else visible.delete(entry.target.id);
        });
        if (!visible.size) return;
        var best = null;
        visible.forEach(function (top, id) {
          if (best === null || top < visible.get(best)) best = id;
        });
        highlight(best);
      },
      { rootMargin: '-72px 0px -70% 0px', threshold: [0, 1] }
    );
    targets.forEach(function (t) {
      observer.observe(t);
    });
  }

  // 阅读进度与回顶按钮
  var bar = document.getElementById('progress');
  var toTop = document.getElementById('toTop');

  function onScroll() {
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    var ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    if (bar) bar.style.width = (ratio * 100).toFixed(2) + '%';
    if (toTop) toTop.classList.toggle('show', window.scrollY > 480);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  if (toTop) toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  onScroll();
})();
