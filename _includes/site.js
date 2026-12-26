    // The clock in the first screen, on the minute
    (function tick() {
      window.osaka();
      setTimeout(tick, 60000 - Date.now() % 60000);
    })();

    // Copy buttons, only where the browser can copy
    if (navigator.clipboard) document.querySelectorAll('[data-copy]').forEach(function (button) {
      var status = document.getElementById('status'), timer;
      button.hidden = false;
      button.addEventListener('click', function () {
        navigator.clipboard.writeText(button.dataset.copy).then(function () {
          button.classList.add('copied');
          status.textContent = button.dataset.done;
          clearTimeout(timer);
          timer = setTimeout(function () { button.classList.remove('copied'); status.textContent = ''; }, 2000);
        });
      });
    });

    // Mark the section being read in the bar
    if ('IntersectionObserver' in window) {
      var links = document.querySelectorAll('.bar nav a');
      var seen = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          links.forEach(function (link) {
            if (link.hash === '#' + entry.target.id) entry.isIntersecting ? link.setAttribute('aria-current', 'true') : link.removeAttribute('aria-current');
          });
        });
      }, { rootMargin: '-35% 0px -64% 0px' });
      links.forEach(function (link) { seen.observe(document.querySelector(link.hash)); });
    }
