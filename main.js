import './style.css';

document.addEventListener('DOMContentLoaded', () => {
  const themeToggle = document.getElementById('theme-toggle');
  
  if (themeToggle) {
    const savedTheme = localStorage.getItem('theme');
    
    // Default to dark mode if no preference is saved
    if (savedTheme === 'light') {
      document.body.classList.remove('dark-mode');
      themeToggle.textContent = '🌙';
    } else {
      document.body.classList.add('dark-mode');
      themeToggle.textContent = '☀️';
    }

    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');
      const isDark = document.body.classList.contains('dark-mode');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
      themeToggle.textContent = isDark ? '☀️' : '🌙';
    });
  }

  // Highlight active nav link
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('.nav-links a');
  navLinks.forEach(link => {
    let href = link.getAttribute('href');
    if (href.startsWith('./')) {
      href = href.substring(1); // turn ./index.html into /index.html for simple endsWith matching
    }
    if (!href.startsWith('/')) {
      href = '/' + href;
    }
    
    if (currentPath.endsWith(href) || 
       (currentPath.endsWith('/') && (href === '/index.html' || href === '/index-en.html'))) {
      link.classList.add('active');
    }
  });
});
