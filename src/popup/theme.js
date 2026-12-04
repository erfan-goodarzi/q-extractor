const STORAGE_KEY = 'theme';
const themeButton = document.getElementById('themeButton');
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');

const getSavedTheme = () => {
  const theme = localStorage.getItem(STORAGE_KEY);
  return theme === 'light' || theme === 'dark' ? theme : null;
};

const getSystemTheme = () => (systemTheme.matches ? 'dark' : 'light');
const getOppositeTheme = (theme) => (theme === 'dark' ? 'light' : 'dark');

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;

  const label = `Switch to ${getOppositeTheme(theme)} mode`;
  themeButton.setAttribute('aria-label', label);
  themeButton.title = label;
}

const syncTheme = () => applyTheme(getSavedTheme() ?? getSystemTheme());

themeButton.addEventListener('click', () => {
  const theme = getOppositeTheme(document.documentElement.dataset.theme);
  localStorage.setItem(STORAGE_KEY, theme);
  applyTheme(theme);
});

systemTheme.addEventListener('change', syncTheme);
syncTheme();
