// Menu: the pill follows the reader once the heading is gone and opens the full-screen list.
(() => {
  const dialog = document.querySelector('.mn'), pill = document.querySelector('.mb'); if (!dialog) return;
  const open = () => dialog.showModal();
  pill.onclick = open; document.querySelector('.tm').onclick = open;
  dialog.querySelector('button').onclick = () => dialog.close();
  dialog.addEventListener('click', e => { if (e.target.closest('a')) dialog.close(); });
  const show = () => pill.classList.toggle('on', scrollY > Math.min(innerHeight * .7, 420));
  addEventListener('scroll', show, { passive: true }); show();
})();
