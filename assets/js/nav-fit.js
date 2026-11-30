// Shows the inline links when they fit on one line, otherwise the menu button.
// Runs inline right after the header so the first paint is already correct.
(function () {
  var nav = document.querySelector('nav');
  var row = nav.querySelector('.nav-container');
  var brand = nav.querySelector('.site-header');
  var list = nav.querySelector('.nav-links');
  var actions = nav.querySelector('.nav-actions');
  var toggle = nav.querySelector('.theme-toggle');
  var button = nav.querySelector('.mobile-menu-btn');
  var label = button.getAttribute('aria-label');

  function close() {
    list.classList.remove('active');
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-label', label);
  }

  function width(el) {
    return el.getBoundingClientRect().width;
  }

  function update() {
    var focused = document.activeElement;
    var was = nav.classList.contains('nav-collapsed');

    nav.classList.remove('nav-collapsed');
    var gap = parseFloat(getComputedStyle(row).columnGap) || 0;
    var collapsed = width(brand) + width(list) + width(toggle) + 2 * gap > width(row);
    nav.classList.toggle('nav-collapsed', collapsed);
    if (collapsed === was) return;

    var inList = list.contains(focused);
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
    var observer = new ResizeObserver(function () { requestAnimationFrame(update); });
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
