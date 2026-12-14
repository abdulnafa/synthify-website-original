(() => {
  const nav = document.querySelector('.links');
  const menuButton = document.querySelector('.menu');
  const services = nav.querySelector('.dd');
  const servicesLink = services.querySelector('a');
  const servicesList = services.querySelector('.ddm');
  const servicesButton = document.createElement('button');
  const compact = matchMedia('(max-width: 900px)');
  const canHover = matchMedia('(hover: hover) and (pointer: fine)');

  nav.id = 'primary-navigation';
  nav.setAttribute('aria-label', 'Main navigation');
  menuButton.removeAttribute('onclick');
  menuButton.setAttribute('aria-controls', nav.id);
  servicesList.id = 'service-navigation';
  servicesLink.textContent = 'Services';
  servicesButton.type = 'button';
  servicesButton.className = 'review-services-toggle';
  servicesButton.setAttribute('aria-label', 'Service pages');
  servicesButton.setAttribute('aria-controls', servicesList.id);
  servicesLink.after(servicesButton);

  function showServices(open) {
    servicesList.hidden = !open;
    servicesButton.setAttribute('aria-expanded', String(open));
  }

  function showMenu(open) {
    nav.classList.toggle('open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (!open) showServices(false);
  }

  showMenu(false);
  compact.addEventListener('change', () => showMenu(false));
  menuButton.addEventListener('click', () => showMenu(!nav.classList.contains('open')));
  servicesButton.addEventListener('click', () => showServices(servicesList.hidden));
  // Keep hover access on wider screens while giving the arrow its own toggle.
  servicesLink.addEventListener('pointerenter', () => {
    if (!compact.matches && canHover.matches) showServices(true);
  });
  services.addEventListener('pointerleave', () => {
    if (!compact.matches && canHover.matches && !services.contains(document.activeElement)) {
      showServices(false);
    }
  });
  services.addEventListener('focusout', event => {
    if (!services.contains(event.relatedTarget)) showServices(false);
  });
  nav.addEventListener('focusout', event => {
    if (!nav.contains(event.relatedTarget) && event.relatedTarget !== menuButton) showMenu(false);
  });
  document.addEventListener('pointerdown', event => {
    if (!services.contains(event.target)) showServices(false);
    if (!nav.contains(event.target) && !menuButton.contains(event.target)) showMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (!servicesList.hidden) {
      showServices(false);
      servicesButton.focus();
    } else if (nav.classList.contains('open')) {
      showMenu(false);
      menuButton.focus();
    }
  });

  function focusPage() {
    const heading = document.querySelector('.view.on h1');
    heading.tabIndex = -1;
    heading.classList.add('review-focus-target');
    heading.focus({ preventScroll: true });
  }

  const skip = document.createElement('a');
  skip.className = 'review-skip';
  skip.href = '#main-content';
  skip.textContent = 'Skip to content';
  document.querySelector('main').id = 'main-content';
  document.body.prepend(skip);
  skip.addEventListener('click', event => {
    event.preventDefault();
    focusPage();
    document.querySelector('.view.on h1').scrollIntoView({ block: 'nearest' });
  });

  function markRoute() {
    const hash = '#' + document.querySelector('.view.on').id.slice(2);
    for (const link of nav.querySelectorAll('a')) {
      if (link.hash === hash) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
  }
  markRoute();
  // The source router selects the active view before this listener runs.
  window.addEventListener('hashchange', () => {
    showMenu(false);
    markRoute();
    focusPage();
  });
  nav.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (link && link.hash === location.hash) {
      showMenu(false);
      focusPage();
      window.scrollTo(0, 0);
    }
  });

  const autocomplete = {
    Name: 'name',
    Email: 'email',
    Phone: 'tel',
    Company: 'organization',
    'Current location': 'address-level2'
  };
  document.querySelectorAll('.field').forEach((field, index) => {
    const control = field.querySelector('input, select, textarea');
    const label = field.querySelector('label');
    if (!control || !label) return;
    if (!control.id) control.id = 'enquiry-field-' + index;
    label.htmlFor = control.id;
    if (autocomplete[control.name]) control.autocomplete = autocomplete[control.name];
    if (control.name === 'Email') control.spellcheck = false;
    if (control.name === 'CV or LinkedIn link') control.inputMode = 'url';
  });

  const filters = document.querySelector('.flt');
  filters.setAttribute('role', 'group');
  filters.setAttribute('aria-label', 'Filter industries');
  const results = document.createElement('span');
  results.className = 'review-sr-only';
  results.setAttribute('role', 'status');
  filters.after(results);
  function announceFilter() {
    for (const button of filters.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(button.classList.contains('on')));
    }
    const cards = document.querySelectorAll('#v-industries .icard');
    results.textContent = [...cards].filter(card => card.style.display !== 'none').length + ' industries';
  }
  filters.addEventListener('click', announceFilter);
  announceFilter();

  // The client supplied upcoming topics and an unfilled editorial template.
  for (const card of document.querySelectorAll('a.insight[href="#insight-article"]')) {
    const article = document.createElement('article');
    article.className = card.className;
    article.append(...card.childNodes);
    card.replaceWith(article);
  }
  function openInsightsDirectory() {
    if (location.hash === '#insight-article') location.replace('#insights');
  }
  window.addEventListener('hashchange', openInsightsDirectory);
  openInsightsDirectory();
})();
