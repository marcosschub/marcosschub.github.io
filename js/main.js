const themeToggle = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

// 1. Verificar si hay un tema guardado o usar la preferencia del sistema
const savedTheme = localStorage.getItem('theme');
const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;

if (savedTheme) {
  htmlElement.setAttribute('data-theme', savedTheme);
} else if (systemPrefersLight) {
  htmlElement.setAttribute('data-theme', 'light');
}

// 2. Escuchar el clic en el botón para alternar el tema
themeToggle.addEventListener('click', () => {
  const currentTheme = htmlElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  
  htmlElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
});