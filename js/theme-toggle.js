// Theme toggle script
// Adds or removes the 'light-theme' class on the html element to
// switch between dark and light modes. The preference is stored
// in localStorage so it persists across sessions.

document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
  const stored = localStorage.getItem('theme');
  if (stored === 'light') {
    root.classList.add('light-theme');
  }
  const toggleBtn = document.getElementById('themeToggle');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      root.classList.toggle('light-theme');
      const isLight = root.classList.contains('light-theme');
      localStorage.setItem('theme', isLight ? 'light' : 'dark');
      // update button text/icon
      toggleBtn.textContent = isLight ? '🌙' : '☀️';
    });
    // set initial icon
    toggleBtn.textContent = root.classList.contains('light-theme') ? '🌙' : '☀️';
  }
});