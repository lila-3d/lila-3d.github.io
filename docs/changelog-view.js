// Lays out the Changelog page like Lila's Release Notes window: the Updates and Fixes headings become tags beside a timeline.
(function () {
  var TAGS = { Updates: ['update', 'Update'], Fixes: ['fix', 'Bug fix'] };

  function label(heading) {
    return heading.querySelector('a span') || heading;
  }

  function release(heading) {
    var text = label(heading);
    var m = /^(\S+) - (\d{4}-\d{2}-\d{2})$/.exec(text.textContent.trim());
    if (!m) return;
    text.textContent = 'Version ' + m[1];
    var date = document.createElement('time');
    date.dateTime = m[2];
    date.textContent = new Date(m[2] + 'T00:00:00Z').toLocaleDateString('en-US', {
      year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC',
    });
    heading.appendChild(date);
  }

  function run(heading) {
    var tag = TAGS[label(heading).textContent.trim()];
    var list = heading.nextElementSibling;
    if (!tag || !list || list.tagName !== 'UL') return;
    var wrap = document.createElement('div');
    wrap.className = 'change-run ' + tag[0];
    heading.parentNode.insertBefore(wrap, heading);
    label(heading).textContent = tag[1];
    wrap.appendChild(heading);
    wrap.appendChild(list);
  }

  function plugin(hook, vm) {
    hook.doneEach(function () {
      var page = document.querySelector('.markdown-section');
      var on = vm.route.path === '/changelog';
      // Docsify keeps this element between pages.
      page.classList.toggle('changelog', on);
      if (!on) return;
      page.querySelectorAll('h2').forEach(release);
      page.querySelectorAll('h3').forEach(run);
    });
  }

  window.$docsify = window.$docsify || {};
  window.$docsify.plugins = [].concat(window.$docsify.plugins || [], plugin);
})();
