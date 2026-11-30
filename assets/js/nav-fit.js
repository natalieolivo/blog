// Shows the inline links when they fit on one line, otherwise the menu button.
// Runs inline right after the header so the first paint is already correct.
(function () {
  const nav = document.querySelector('nav');
  const row = nav.querySelector('.nav-container');
  const brand = nav.querySelector('.site-header');
  const list = nav.querySelector('.nav-links');
  const actions = nav.querySelector('.nav-actions');
  const toggle = nav.querySelector('.theme-toggle');
  const button = nav.querySelector('.mobile-menu-btn');
  const label = button.getAttribute('aria-label');

  function close() {
    list.classList.remove('active');
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-label', label);
  }

  function width(el) {
    return el.getBoundingClientRect().width;
  }

  function update() {
    const focused = document.activeElement;
    const wasCollapsed = nav.classList.contains('nav-collapsed');

    nav.classList.remove('nav-collapsed');
    const gap = parseFloat(getComputedStyle(row).columnGap) || 0;
    const collapsed = width(brand) + width(list) + width(toggle) + 2 * gap > width(row);
    nav.classList.toggle('nav-collapsed', collapsed);
    if (collapsed === wasCollapsed) return;

    const inList = list.contains(focused);
    close();
    // Keeps tab order matching what is on screen: the open menu follows its button.
    row.insertBefore(list, collapsed ? null : actions);
    if (collapsed && inList) button.focus();
    else if (!collapsed && inList) focused.focus();
    else if (!collapsed && focused === button) list.querySelector('a').focus();
  }

  nav.classList.add('nav-ready');
  update();

  window.addEventListener('resize', update);
  if (window.ResizeObserver) {
    const observer = new ResizeObserver(function () { requestAnimationFrame(update); });
    observer.observe(row);
    observer.observe(brand);
  }
  if (document.fonts) document.fonts.ready.then(update);

  // The theme script renames the button on every click. This runs after it,
  // so the name stays fixed and aria-expanded alone carries the state.
  document.addEventListener('click', function (e) {
    if (button.contains(e.target)) button.setAttribute('aria-label', label);
  });

  // pointerdown, because iOS sends no click for taps on plain text.
  document.addEventListener('pointerdown', function (e) {
    if (!list.contains(e.target) && !button.contains(e.target)) close();
  });

  // The theme script leaves focus on the hidden link after Escape.
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || !list.classList.contains('active')) return;
    if (list.contains(document.activeElement)) button.focus();
    close();
  });
  list.addEventListener('click', function (e) {
    if (e.target.closest('a')) close();
  });
  nav.addEventListener('focusout', function (e) {
    if (e.relatedTarget && !nav.contains(e.relatedTarget)) close();
  });
})();
