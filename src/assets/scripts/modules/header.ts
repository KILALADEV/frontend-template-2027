export let isAnchorScrolling = false;

export const setAnchorScrolling = (val: boolean): void => {
  isAnchorScrolling = val;
};

export const initHeader = (): void => {
  const header = document.querySelector<HTMLElement>('[data-header]');
  if (!header) return;

  let lastScrollY = window.scrollY;

  const handleScroll = (): void => {
    const isNavOpen = document.body.hasAttribute('data-nav-open');

    if (isNavOpen || isAnchorScrolling) {
      lastScrollY = window.scrollY;
      return;
    }

    const currentScrollY = window.scrollY;
    const isScrollingDown = currentScrollY > lastScrollY + 5 && currentScrollY > 50;
    const isScrollingUp = currentScrollY < lastScrollY - 5;

    if (isScrollingDown) {
      header.setAttribute('data-hidden', 'true');
    } else if (isScrollingUp || currentScrollY <= 50) {
      header.removeAttribute('data-hidden');
    }

    lastScrollY = Math.max(0, currentScrollY);
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
};
