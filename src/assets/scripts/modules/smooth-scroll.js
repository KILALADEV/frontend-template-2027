// TypeScript を書かなくても JSDoc で型を補える例。
// .ts と同じように import でき、Biome の lint 対象にもなる。

/**
 * ページ内アンカーのスムーススクロール。
 * CSS の `scroll-behavior: smooth` に加えて、移動先へフォーカスを移すことで
 * キーボード / スクリーンリーダー利用時の迷子を防ぐ。
 *
 * @param {Object} [options]
 * @param {string} [options.selector] 対象となるリンクのセレクタ
 * @returns {void}
 */
export const initSmoothScroll = (options = {}) => {
  const { selector = 'a[href^="#"]:not([href="#"])' } = options;

  /** @type {NodeListOf<HTMLAnchorElement>} */
  const links = document.querySelectorAll(selector);

  for (const link of links) {
    link.addEventListener('click', (event) => {
      const id = link.getAttribute('href')?.slice(1);
      if (!id) return;

      const target = document.getElementById(id);
      if (!target) return;

      event.preventDefault();

      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });

      // 見出しなどフォーカス不可の要素にも一時的にフォーカスを当てる
      if (!target.hasAttribute('tabindex')) {
        target.setAttribute('tabindex', '-1');
        target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true });
      }
      target.focus({ preventScroll: true });

      history.pushState(null, '', `#${id}`);
    });
  }
};
