/**
 * SP 用ハンバーガーメニューの開閉。
 * aria-expanded と body / header の data-nav-open 属性を同期させる。
 */
export const initNavToggle = (): void => {
  const toggle = document.querySelector<HTMLButtonElement>('[data-nav-toggle]');
  if (!toggle) return;

  const navLinks = document.querySelectorAll<HTMLAnchorElement>('[data-nav-link]');

  const setState = (isOpen: boolean): void => {
    toggle.setAttribute('aria-expanded', String(isOpen));

    if (isOpen) {
      document.body.setAttribute('data-nav-open', 'true');
    } else {
      document.body.removeAttribute('data-nav-open');
    }
  };

  toggle.addEventListener('click', () => {
    setState(toggle.getAttribute('aria-expanded') !== 'true');
  });

  // メニュー内リンクを押したら閉じる
  navLinks.forEach((link) => {
    link.addEventListener('click', () => setState(false));
  });

  // Esc キーで閉じてフォーカスをトグルボタンへ戻す (WCAG AAA)
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && document.body.hasAttribute('data-nav-open')) {
      setState(false);
      toggle.focus();
    }
  });
};
