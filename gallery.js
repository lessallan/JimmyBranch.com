const links = [...document.querySelectorAll('.photo')];
const dialog = document.querySelector('dialog');
const photo = document.querySelector('#full-photo');
const error = document.querySelector('#image-error');
let current = 0;
let trigger;
function show(index) {
  current = (index + links.length) % links.length;
  const link = links[current];
  error.hidden = true;
  photo.alt = link.querySelector('img').alt;
  photo.src = link.href;
  document.querySelector('#caption').textContent = link.dataset.caption;
  document.querySelector('#position').textContent = `${current + 1} / ${links.length}`;
}
links.forEach((link, index) => link.addEventListener('click', event => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !dialog.showModal) return;
  event.preventDefault();
  trigger = link;
  show(index);
  dialog.showModal();
  document.body.classList.add('viewing');
}));
document.querySelector('#close').addEventListener('click', () => dialog.close());
document.querySelector('#previous').addEventListener('click', () => show(current - 1));
document.querySelector('#next').addEventListener('click', () => show(current + 1));
dialog.addEventListener('close', () => {
  document.body.classList.remove('viewing');
  trigger?.focus({preventScroll:true});
});
dialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    event.preventDefault();
    show(current + (event.key === 'ArrowRight' ? 1 : -1));
  }
});
photo.addEventListener('error', () => { error.hidden = false; });
let touchStart;
const stage = document.querySelector('.image-stage');
stage.addEventListener('touchstart', event => {
  touchStart = event.touches.length === 1 ? {x:event.touches[0].clientX,y:event.touches[0].clientY} : null;
}, {passive:true});
stage.addEventListener('touchend', event => {
  if (!touchStart || event.touches.length) return;
  const dx = event.changedTouches[0].clientX - touchStart.x;
  const dy = event.changedTouches[0].clientY - touchStart.y;
  if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.5) show(current + (dx < 0 ? 1 : -1));
  touchStart = null;
}, {passive:true});
stage.addEventListener('touchcancel', () => {touchStart=null;}, {passive:true});
