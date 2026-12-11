const menu = document.querySelector('.menu');
const nav = document.querySelector('.topbar nav');
menu.addEventListener('click', () => nav.classList.toggle('open'));
document.querySelectorAll('.topbar nav a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
document.getElementById('year').textContent = new Date().getFullYear();
// Circular magnifying cursor: desktop only; native cursor is hidden by CSS.
(() => {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const lens = document.createElement('div');
  lens.className = 'cursor-lens';
  lens.setAttribute('aria-hidden', 'true');
  const magnifiedPage = document.createElement('div');
  magnifiedPage.className = 'cursor-lens-page';
  const pageCopy = document.body.cloneNode(true);
  pageCopy.querySelectorAll('script, .cursor-lens').forEach(node => node.remove());
  pageCopy.removeAttribute('id');
  const bodyStyle = getComputedStyle(document.body);
  magnifiedPage.style.background = bodyStyle.backgroundColor;
  magnifiedPage.style.color = bodyStyle.color;
  magnifiedPage.style.fontFamily = bodyStyle.fontFamily;
  magnifiedPage.appendChild(pageCopy);
  lens.appendChild(magnifiedPage);
  document.body.appendChild(lens);

  const zoom = 1.42;
  let pointerX = -300, pointerY = -300;
  let raf = 0;
  const moveLens = () => {
    raf = 0;
    const size = lens.classList.contains('is-active') ? 174 : 142;
    const radius = size / 2;
    lens.style.setProperty('--lens-x', `${pointerX - radius}px`);
    lens.style.setProperty('--lens-y', `${pointerY - radius}px`);
    lens.style.transform = `translate3d(${pointerX - radius}px,${pointerY - radius}px,0) scale(1)`;
    magnifiedPage.style.left = `${radius - pointerX * zoom}px`;
    magnifiedPage.style.top = `${radius - (pointerY + window.scrollY) * zoom}px`;
    magnifiedPage.style.transform = `scale(${zoom})`;
  };
  document.addEventListener('mousemove', event => {
    pointerX = event.clientX;
    pointerY = event.clientY;
    lens.classList.add('is-visible');
    if (!raf) raf = requestAnimationFrame(moveLens);
  }, { passive: true });
  document.addEventListener('mouseover', event => {
    if (event.target.closest('a, button, .project, .cap-grid article')) lens.classList.add('is-active');
    else lens.classList.remove('is-active');
    if (!raf) raf = requestAnimationFrame(moveLens);
  });
  window.addEventListener('scroll', () => {
    if (!raf) raf = requestAnimationFrame(moveLens);
  }, { passive: true });
  document.addEventListener('mouseleave', () => lens.classList.remove('is-visible'));
  document.addEventListener('mouseenter', () => lens.classList.add('is-visible'));
  window.addEventListener('resize', () => {
    // Rebuild the snapshot after responsive layout changes.
    const freshCopy = document.body.cloneNode(true);
    freshCopy.querySelectorAll('script, .cursor-lens').forEach(node => node.remove());
    magnifiedPage.replaceChildren(freshCopy);
    if (!raf) raf = requestAnimationFrame(moveLens);
  });
})();
