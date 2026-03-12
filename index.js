function toggleTheme() {
    const h=document.documentElement, dark=h.getAttribute('data-theme')==='dark';
    h.setAttribute('data-theme',dark?'light':'dark');
    document.getElementById('tbtn').textContent=dark?'🌙':'☀️';
    localStorage.setItem('theme',dark?'light':'dark');
}
const t=localStorage.getItem('theme')||'dark';
document.documentElement.setAttribute('data-theme',t);
document.getElementById('tbtn').textContent=t==='light'?'🌙':'☀️';