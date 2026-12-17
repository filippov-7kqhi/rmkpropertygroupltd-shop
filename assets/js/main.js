(function () {
  'use strict';

  // Footer year
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  // Mobile menu
  var toggle = document.getElementById('menu-toggle');
  var menu = document.getElementById('mobile-menu');

  function setMenu(open) {
    menu.classList.toggle('hidden', !open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.querySelector('[data-label]').textContent = open ? 'Close' : 'Menu';
  }

  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    menu.addEventListener('click', function (event) {
      if (event.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        toggle.focus();
      }
    });
    window.matchMedia('(min-width: 768px)').addEventListener('change', function (query) {
      if (query.matches) setMenu(false);
    });
  }

  // Privacy and terms dialogs (Esc and focus return are handled by <dialog>)
  document.querySelectorAll('[data-dialog]').forEach(function (button) {
    button.addEventListener('click', function () {
      var dialog = document.getElementById(button.dataset.dialog);
      dialog.showModal();
      dialog.querySelector('.legal-body').scrollTop = 0;
      document.body.classList.add('dialog-open');
    });
  });
  document.querySelectorAll('dialog.legal').forEach(function (dialog) {
    dialog.addEventListener('click', function (event) {
      if (event.target === dialog || event.target.closest('[data-close]')) dialog.close();
    });
    dialog.addEventListener('close', function () {
      document.body.classList.remove('dialog-open');
    });
  });

  // Copy the postal address
  var copy = document.getElementById('copy-address');
  var status = document.getElementById('copy-status');
  if (copy && status) {
    copy.addEventListener('click', function () {
      var failed = 'Copying is not available in this browser. Please select the address instead.';
      if (!navigator.clipboard) {
        status.textContent = failed;
        return;
      }
      navigator.clipboard.writeText(copy.dataset.address.split('|').join('\n')).then(function () {
        status.textContent = 'Address copied.';
      }, function () {
        status.textContent = failed;
      });
    });
  }
})();
