// ===== Vila Country São José =====

// NAV: muda no scroll
const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// REVEAL ON SCROLL com IntersectionObserver
const ups = document.querySelectorAll('.up');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  ups.forEach((el) => io.observe(el));
} else {
  ups.forEach((el) => el.classList.add('in'));
}

// FAILSAFE: garante que nada fique invisível (observer falho, print, etc.)
setTimeout(() => document.querySelectorAll('.up:not(.in)').forEach((el) => el.classList.add('in')), 1500);
window.addEventListener('beforeprint', () => document.querySelectorAll('.up').forEach((el) => el.classList.add('in')));
