// Theme toggle
const themeBtn = document.getElementById('theme-toggle');
themeBtn.addEventListener('click', () => {
  const dark = document.body.classList.toggle('dark-mode');
  themeBtn.textContent = dark ? '☀' : '🌙';
  try { localStorage.setItem('darkMode', dark ? '1' : '0'); } catch(e){}
});
// restore
try {
  if (localStorage.getItem('darkMode') === '1') {
    document.body.classList.add('dark-mode');
    themeBtn.textContent = '☀';
  }
} catch(e){}

// Intersection observer for fade-ins
const appearOpts = {threshold: 0.15, rootMargin: "0px 0px -10% 0px"};
const appearObserver = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      obs.unobserve(entry.target);
    }
  });
}, appearOpts);

document.querySelectorAll('.fade-in').forEach(el => appearObserver.observe(el));

// Smooth nav links
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', (e)=>{
    const href = a.getAttribute('href');
    if(href.length>1){
      e.preventDefault();
      document.querySelector(href).scrollIntoView({behavior:'smooth', block:'start'});
    }
  });
});
