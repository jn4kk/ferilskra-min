// Устанавливает текущий год и переключатель темы (ljós/dökk)
document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const themeToggle = document.getElementById('themeToggle');
  const root = document.documentElement;

  const applyTheme = (dark) => {
    if (dark) root.classList.add('dark'); else root.classList.remove('dark');
    try { localStorage.setItem('prefersDark', dark ? '1' : '0'); } catch(e){}
  };

  const saved = (() => { try { return localStorage.getItem('prefersDark'); } catch(e){return null} })();
  if (saved !== null) applyTheme(saved === '1');
  else applyTheme(false); // По умолчанию светлая тема (не учитывать системную настройку)

  // Принудительно сбросить возможные старые настройки и гарантировать светлую тему
  try {
    localStorage.setItem('prefersDark', '0');
    applyTheme(false);
  } catch(e) {}

  if (themeToggle) themeToggle.addEventListener('click', () => {
    const isDark = root.classList.toggle('dark');
    try { localStorage.setItem('prefersDark', isDark ? '1' : '0'); } catch(e){}
  });
  // Скрыть кнопку скачивания, если нет resume.pdf в корне
  const downloadBtn = document.getElementById('downloadBtn');
  if (downloadBtn) {
    fetch('resume.pdf', { method: 'HEAD' }).then(res => {
      if (res.ok) downloadBtn.style.display = '';
      else downloadBtn.style.display = 'none';
    }).catch(() => { downloadBtn.style.display = 'none'; });
  }
});
