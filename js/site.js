{
  // Mobile menu
  const nav = document.querySelector('.site-nav');
  const btn = document.querySelector('.menu-btn');
  if (nav && btn) {
    btn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });
  }

  // Contact form: compose an email to VINLAY with the visitor's details
  const form = document.getElementById('inquiry');
  if (form) {
    const send = document.getElementById('send');
    const val = (n, ph) => { const v = (form.elements[n].value || '').trim(); return v === ph ? '' : v; };
    const build = () => {
      const org = val('org');
      const subject = 'Project inquiry' + (org ? ' from ' + org : '');
      const body = [
        'Name: ' + val('name'), 'Email: ' + val('email'), 'Organization: ' + org, 'Role: ' + val('role'),
        'Industry: ' + val('industry', 'Select an industry'), 'Area of interest: ' + val('service', 'Select a service'),
        '', val('message')
      ].join('\n');
      send.href = 'mailto:vinlay.systems@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    };
    form.addEventListener('input', build);
    form.addEventListener('change', build);
    form.addEventListener('submit', (e) => { e.preventDefault(); build(); send.click(); });
    build();
  }

  // Adaptive network demonstration
  const demo = document.getElementById('net');
  if (demo) {
    const ON = '#4f46e5', OFF = '#d4d8ee', FAIL = '#c2410c', NEW = '#0e7490', DARK = '#1e1b4b', GREY = '#8a92b8';
    const text = {
      normal: ['Normal operation', DARK, 'A → B → C → F', 'Standby'],
      disrupted: ['Disruption detected at C', FAIL, 'A → B → ✕', 'Evaluating alternative routes…'],
      recovered: ['Stabilized', NEW, 'A → B → D → E → F', 'Traffic rerouted around C; load rebalanced to D and E']
    };
    let t;
    const set = (p) => {
      const failed = p !== 'normal', re = p === 'recovered';
      const c = (id, v, attr) => demo.querySelector('#' + id).setAttribute(attr || 'stroke', v);
      c('eBC', failed ? FAIL : ON); c('eCF', failed ? FAIL : ON);
      c('eBD', re ? NEW : OFF); c('eDE', re ? NEW : OFF); c('eEF', re ? NEW : OFF);
      c('nC', failed ? FAIL : DARK, 'fill'); c('nD', re ? NEW : GREY, 'fill'); c('nE', re ? NEW : GREY, 'fill');
      const [cond, col, path, resp] = text[p];
      const condEl = document.getElementById('cond');
      condEl.textContent = cond; condEl.style.color = col;
      document.getElementById('path').textContent = path;
      document.getElementById('resp').textContent = resp;
      demo.setAttribute('aria-label', 'Network of six nodes. Condition: ' + cond + '. Active pathway ' + path);
    };
    document.getElementById('disrupt').addEventListener('click', () => { clearTimeout(t); set('disrupted'); t = setTimeout(() => set('recovered'), 1600); });
    document.getElementById('reset').addEventListener('click', () => { clearTimeout(t); set('normal'); });
    set('normal');
  }
}
