// CSS はここから読み込む。ビルド時に dist/assets/css/style.css として書き出され、
// 各 HTML には <link> が自動で挿入される。
import { initHeader } from '@/assets/scripts/modules/header.ts';
import { initNavToggle } from '@/assets/scripts/modules/nav-toggle';
import { initSmoothScroll } from '@/assets/scripts/modules/smooth-scroll.js';

const init = (): void => {
  initHeader();
  initNavToggle();
  initSmoothScroll();
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init, { once: true });
} else {
  init();
}
