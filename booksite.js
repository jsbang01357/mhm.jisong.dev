// 책 사이트 동작: 작은 화면 메뉴와 입체 책. JS가 없으면 메뉴는 펼쳐진 채, 책은 앞표지로 보인다.
(() => {
  document.documentElement.classList.add('js');
  const ready = () => {
    const header = document.querySelector('.bk-header');
    const menu = header?.querySelector('.bk-menu');
    if (menu) {
      const set = (on) => { header.toggleAttribute('data-open', on); menu.setAttribute('aria-expanded', String(on)); };
      // 메뉴 단추가 링크 뒤에 있으므로, 열면 첫 링크로 초점을 옮겨 키보드 순서를 이어 준다.
      menu.addEventListener('click', () => { const on = !header.hasAttribute('data-open'); set(on); if (on) header.querySelector('.bk-nav a')?.focus({ preventScroll: true }); });
      header.querySelector('.bk-nav')?.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && header.hasAttribute('data-open')) { set(false); menu.focus(); } });
    }
    const book = document.querySelector('.bk-book');
    const turn = document.querySelector('.bk-turn');
    const faces = document.querySelector('.bk-faces');
    if (!book || !turn || !faces) return;
    const back = !!book.querySelector('.bk-book__back');
    const angles = { front: 26, spine: 82, back: 180 };
    const max = back ? 206 : 82;
    let angle = angles.front, drag = null;
    const rotate = (next) => {
      angle = Math.min(max, Math.max(-26, next));
      book.style.setProperty('--turn', `${angle}deg`);
      const now = angle < 54 ? 'front' : angle < 131 ? 'spine' : 'back';
      for (const b of faces.children) b.setAttribute('aria-pressed', String(b.dataset.face === now));
    };
    for (const b of faces.children) b.addEventListener('click', () => rotate(angles[b.dataset.face]));
    turn.addEventListener('keydown', (e) => {
      const next = { ArrowLeft: angle - 26, ArrowRight: angle + 26, Home: angles.front, End: back ? angles.back : angles.spine }[e.key];
      if (next === undefined || e.altKey || e.metaKey || e.ctrlKey) return;
      e.preventDefault(); rotate(next);
    });
    turn.addEventListener('pointerdown', (e) => { if (e.isPrimary && e.button === 0) { drag = { x: e.clientX, angle, moved: false }; turn.setPointerCapture(e.pointerId); } });
    turn.addEventListener('pointermove', (e) => { if (!drag) return; const dx = e.clientX - drag.x; if (Math.abs(dx) > 4) { drag.moved = true; book.dataset.drag = ''; rotate(drag.angle + dx * 0.55); } });
    const end = (e) => { if (!drag) return; const moved = drag.moved; drag = null; delete book.dataset.drag; if (!moved && e.type === 'pointerup') rotate(angle < 54 ? angles.spine : angle < 131 && back ? angles.back : angles.front); };
    turn.addEventListener('pointerup', end); turn.addEventListener('pointercancel', end);
    turn.addEventListener('click', (e) => { if (e.detail === 0) rotate(angle < 54 ? angles.spine : angle < 131 && back ? angles.back : angles.front); });
    turn.hidden = faces.hidden = false;
  };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', ready) : ready();
})();
