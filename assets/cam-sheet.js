(function () {
  try {
    if (!sessionStorage.getItem('tp-entry')) {
      var path = location.pathname;
      var entry = path.indexOf('/traffic-cameras') >= 0 ? 'tpweb_cameras' : (path.indexOf('/traffic') >= 0 ? 'tpweb_traffic' : '');
      if (entry) sessionStorage.setItem('tp-entry', entry);
    }
  } catch (err) {}
  document.querySelectorAll('a.tp-camera-browse').forEach(function (link) {
    var target = link.hash;
    if (target && document.getElementById(target.slice(1))) link.href = location.href.split('#')[0] + target;
  });
  var sheet = document.getElementById('tp-join-modal');
  if (!sheet) return;
  var title = document.getElementById('tp-join-title');
  var lede = document.getElementById('tp-join-lede');
  var go = document.getElementById('tp-join-go');
  var providers = document.getElementById('tp-join-providers');
  var foot = document.getElementById('tp-join-foot');
  var pending = null;
  var onDone = null;
  var onClose = null;
  var signupHref = 'https://truckerpath.com/signup';
  var wallTitle = '';
  var wallLede = '';
  var wallNote = '';
  var wallNext = '';
  var GUEST = 'Sign in or create an account to watch this camera in the Trucker Path app.';
  var GUEST_ALL = 'Sign in or create an account to view these cameras in the Trucker Path app.';
  var SAVE = 'Sign in or create an account to save this camera.';
  var emailStep = null;
  var passwordStep = null;
  var returnFocus = null;
  var previousOverflow = '';
  function releaseDialog() {
    sheet.classList.remove('on');
    if (emailStep) emailStep.reset();
    if (passwordStep) passwordStep.reset();
    document.body.style.overflow = previousOverflow;
    if (returnFocus && returnFocus.isConnected) returnFocus.focus();
    returnFocus = null;
  }
  function appHref() {
    var ua = navigator.userAgent || '';
    if (/iPad|iPhone|iPod/.test(ua)) return 'https://apps.apple.com/us/app/trucker-path-truck-gps-fuel/id782746890';
    if (/Android/.test(ua)) return 'https://play.google.com/store/apps/details?id=com.sixdays.truckerpath';
    return 'https://truckerpath.com/trucker-path-app';
  }

  function ensureSteps() {
    if (emailStep || !providers) return;
    emailStep = document.createElement('form');
    emailStep.className = 'tp-wall__step';
    emailStep.id = 'tp-join-email';
    emailStep.hidden = true;
    emailStep.innerHTML = '<label for="tp-join-email-input">Email</label><input id="tp-join-email-input" type="email" name="email" autocomplete="email" placeholder="you@example.com" required><button class="tp-wall__btn" type="submit">Continue</button><button class="tp-wall__text" type="button" data-back="wall">Back</button>';
    passwordStep = document.createElement('form');
    passwordStep.className = 'tp-wall__step';
    passwordStep.id = 'tp-join-password';
    passwordStep.hidden = true;
    passwordStep.innerHTML = '<label for="tp-join-password-input">Password</label><input id="tp-join-password-input" type="password" name="password" autocomplete="current-password" placeholder="Enter your password" required><button class="tp-wall__btn" type="submit">Sign in</button><button class="tp-wall__text" type="button" data-back="email">Use a different email</button><a class="tp-wall__text" id="tp-join-signup" href="https://truckerpath.com/signup">New here? Sign up</a>';
    providers.insertAdjacentElement('afterend', passwordStep);
    providers.insertAdjacentElement('afterend', emailStep);
    emailStep.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = (emailStep.querySelector('input').value || '').trim();
      if (!email) return;
      showStep('password');
      passwordStep.querySelector('input').focus();
      if (title) title.textContent = 'Enter your password';
      if (lede) lede.textContent = email;
    });
    passwordStep.addEventListener('submit', function (e) {
      e.preventDefault();
      finishSignIn();
    });
    var signupLink = passwordStep.querySelector('#tp-join-signup');
    if (signupLink) signupLink.addEventListener('click', function (e) {
      if (!onDone && !document.querySelector('main.tp-traffic')) return;
      e.preventDefault();
      finishSignIn();
    });
    sheet.addEventListener('click', function (e) {
      var back = e.target.closest('[data-back]');
      if (!back) return;
      e.preventDefault();
      var where = back.getAttribute('data-back');
      if (where === 'wall' || where === 'email') {
        showStep(where);
        var target = where === 'email' ? emailStep.querySelector('input') : providers.querySelector('.js-join-go');
        if (target) target.focus();
      }
    });
  }

  function showStep(step) {
    sheet.dataset.step = step;
    if (providers) providers.hidden = step !== 'wall';
    if (emailStep) emailStep.hidden = step !== 'email';
    if (passwordStep) passwordStep.hidden = step !== 'password';
    if (step === 'wall') {
      if (title) title.textContent = wallTitle;
      if (lede) lede.textContent = wallLede;
      paintExtras(true);
    } else {
      paintExtras(false);
    }
    if (step === 'email') {
      if (title) title.textContent = 'Continue with email';
      if (lede) lede.textContent = 'We’ll help you sign in or create an account.';
    }
  }

  function extras() {
    var note = document.getElementById('tp-join-note');
    var next = document.getElementById('tp-join-next');
    if (!note && lede) {
      note = document.createElement('p');
      note.id = 'tp-join-note';
      note.className = 'tp-wall__note';
      note.hidden = true;
      lede.insertAdjacentElement('afterend', note);
    }
    if (!next && note) {
      next = document.createElement('p');
      next.id = 'tp-join-next';
      next.className = 'tp-wall__next';
      next.hidden = true;
      note.insertAdjacentElement('afterend', next);
    }
    return { note: note, next: next };
  }

  function paintExtras(show) {
    var box = extras();
    if (box.note) {
      box.note.textContent = wallNote;
      box.note.hidden = !show || !wallNote;
    }
    if (box.next) {
      box.next.textContent = wallNext;
      box.next.hidden = !show || !wallNext;
    }
  }

  function setFoot(member, footText) {
    if (!foot) return;
    if (footText) {
      foot.textContent = footText;
      return;
    }
    if (member) {
      foot.innerHTML = 'Already have an account? <a class="tp-wall__login" id="tp-join-login" href="' + signupHref.replace('/signup', '/login') + '">Log in</a>';
    } else {
      foot.textContent = 'Already have an account? Use the same sign-in method.';
    }
  }

  function finishSignIn() {
    var done = onDone;
    onDone = null;
    onClose = null;
    releaseDialog();
    if (done) {
      pending = null;
      done();
      return;
    }
    try {
      if ((localStorage.getItem('rp-role') || 'guest') === 'guest') localStorage.setItem('rp-role', 'free');
    } catch (err) {}
    if (pending) {
      var savedOk = false;
      try {
        var bag = JSON.parse(localStorage.getItem('tp-saved') || '{"places":[],"cameras":[],"routes":[]}');
        if (!bag.cameras) bag.cameras = [];
        var exists = bag.cameras.some(function (item) {
          return item.name === pending.name && item.road === pending.road;
        });
        if (!exists) bag.cameras.unshift({ name: pending.name, road: pending.road || '' });
        localStorage.setItem('tp-saved', JSON.stringify(bag));
        savedOk = true;
      } catch (err) {}
      pending = null;
      if (window.tpPaintAccount) window.tpPaintAccount();
      if (savedOk) window.location.reload();
      return;
    }
    window.location.href = appHref();
  }

  function applyTraffic(href, keepContent) {
    if (!href) return href;
    // Retain the entry campaign in session storage. The active page owns the CTA.
    if (document.querySelector('main.tp-cameras')) return href;
    var entry = '';
    try { entry = sessionStorage.getItem('tp-entry') || ''; } catch (err) {}
    var here = new URLSearchParams(location.search);
    if (!entry && here.get('utm_campaign') === 'tpweb_traffic') entry = 'tpweb_traffic';
    if (entry !== 'tpweb_traffic') return href;
    try {
      var absolute = /^https?:/i.test(href);
      var url = new URL(href, 'https://truckerpath.com');
      if (url.hostname.indexOf('truckerpath.com') < 0) return href;
      url.searchParams.set('utm_campaign', 'tpweb_traffic');
      if (url.searchParams.get('utm_content') === 'tpw_planner_nav') url.searchParams.set('utm_content', 'tpw_traffic_nav');
      url.searchParams.set('utm_term', trafficTerm());
      ['utm_source', 'utm_medium', 'gclid', 'fbclid'].forEach(function (k) {
        var v = here.get(k);
        if (v) url.searchParams.set(k, v);
      });
      return absolute ? url.toString() : url.pathname + url.search;
    } catch (err) {
      return href;
    }
  }

  function open(opts) {
    if (!sheet.classList.contains('on')) {
      returnFocus = document.activeElement;
      previousOverflow = document.body.style.overflow;
    }
    if (sheet.parentElement !== document.body) document.body.appendChild(sheet);
    ensureSteps();
    pending = opts.save || null;
    onDone = typeof opts.onDone === 'function' ? opts.onDone : null;
    onClose = typeof opts.onClose === 'function' ? opts.onClose : null;
    signupHref = applyTraffic(opts.href || 'https://truckerpath.com/signup', false);
    wallTitle = opts.title || '';
    wallLede = opts.lede || '';
    wallNote = opts.note || '';
    wallNext = opts.next || '';
    if (title) title.textContent = wallTitle;
    if (lede) lede.textContent = wallLede;
    paintExtras(true);
    var app = !!opts.app;
    var cont = opts.continueText || '';
    var member = !!opts.member;
    sheet.classList.toggle('is-app', app);
    var wall = sheet.querySelector('.tp-wall');
    if (wall) wall.classList.toggle('is-paid', !!opts.paid);
    showStep('wall');
    if (providers) providers.hidden = app || !!cont;
    if (emailStep) emailStep.hidden = true;
    if (passwordStep) passwordStep.hidden = true;
    if (foot) foot.hidden = app || !!opts.hideFoot;
    if (!opts.hideFoot) setFoot(member, opts.footText || '');
    var art = sheet.querySelector('.tp-wall__art');
    var logo = sheet.querySelector('.tp-wall__logo');
    if (logo) logo.hidden = !opts.logo;
    if (art) {
      if (!art.getAttribute('data-art')) art.setAttribute('data-art', art.getAttribute('src'));
      var src = opts.artSrc;
      if (opts.saveCamera || opts.save) src = 'assets/planner/save-camera.svg';
      if (!src && opts.paid) src = 'assets/planner/traffic-sample.svg?v=tp23';
      if (!src && (opts.save || /^Save /i.test(wallTitle))) src = art.getAttribute('data-art');
      if (!src && /511/.test(wallTitle + wallLede)) src = 'assets/traffic/frame-rain.jpg';
      if (!src && /road conditions|^Check .*traffic|^Check traffic/i.test(wallTitle)) src = 'assets/traffic/frame-city.jpg';
      if (!src && /camera/i.test(wallTitle + wallLede)) src = 'assets/tp-app/app-places-and-traffic-cams.png';
      art.hidden = opts.art === false || !!opts.logo || !src;
      art.classList.toggle('scene', /(?:-sample|save-camera)\.svg(?:\?|$)/.test(src || ''));
      art.classList.toggle('photo', /frame-/.test(src || ''));
      art.classList.toggle('cams', /tp-app/.test(src || ''));
      art.onerror = function(){ art.hidden = true; };
      art.setAttribute('src', src || art.getAttribute('data-art'));
    }
    var signup = document.getElementById('tp-join-signup');
    if (signup) signup.href = signupHref;
    if (go) {
      go.hidden = !(app || cont);
      go.classList.toggle('is-continue', !!cont && !app);
      go.href = cont ? (opts.continueHref || signupHref) : appHref();
      go.textContent = cont || opts.cta || 'Watch in the app';
    }
    if (!app) {
      sheet.querySelectorAll('.js-join-go').forEach(function (link) {
        link.href = signupHref;
      });
    }
    sheet.classList.add('on');
    document.body.style.overflow = 'hidden';
    var first = sheet.querySelector('.js-join-close');
    if (first) first.focus();
  }

  function close() {
    releaseDialog();
    var cancel = onClose;
    pending = null;
    onDone = null;
    onClose = null;
    if (cancel) cancel();
  }

  var dim = sheet.querySelector('.dim');
  var x = sheet.querySelector('.js-join-close');
  if (dim) dim.addEventListener('click', close);
  if (x) x.addEventListener('click', close);
  document.addEventListener('keydown', function (e) {
    if (!sheet.classList.contains('on')) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (e.key !== 'Tab') return;
    var items = Array.prototype.filter.call(sheet.querySelectorAll('a[href], button, input, [tabindex="0"]'), function (el) {
      return !el.disabled && el.getClientRects().length > 0;
    });
    if (!items.length) return;
    var first = items[0], last = items[items.length - 1];
    if (e.shiftKey && (document.activeElement === first || !sheet.contains(document.activeElement))) {
      e.preventDefault(); last.focus();
    } else if (!e.shiftKey && (document.activeElement === last || !sheet.contains(document.activeElement))) {
      e.preventDefault(); first.focus();
    }
  });

  sheet.querySelectorAll('.js-join-go').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var label = (link.textContent || '').replace(/\s+/g, ' ').trim();
      var member = foot && foot.querySelector('#tp-join-login');
      if (!member && label === 'Continue with Email') {
        e.preventDefault();
        showStep('email');
        var input = emailStep && emailStep.querySelector('input');
        if (input) input.focus();
        return;
      }
      if (!member && (label === 'Continue with Google' || label === 'Continue with Apple')) {
        e.preventDefault();
        finishSignIn();
        return;
      }
      if (!pending) return;
      e.preventDefault();
      finishSignIn();
    });
  });

  function signedIn() {
    var role = localStorage.getItem('rp-role') || 'guest';
    return role === 'free' || role === 'member';
  }

  function paintAccount() {
    var role = localStorage.getItem('rp-role') || 'guest';
    var signed = role === 'free' || role === 'member';
    if (signed) {
      document.documentElement.setAttribute('data-tp-account', 'in');
      if (role === 'member') document.documentElement.setAttribute('data-tp-account-member', 'true');
      else document.documentElement.removeAttribute('data-tp-account-member');
    } else {
      document.documentElement.removeAttribute('data-tp-account');
      document.documentElement.removeAttribute('data-tp-account-member');
    }
    document.querySelectorAll('[data-tp-account-first-name], [data-tp-account-name]').forEach(function (el) {
      el.textContent = signed ? 'Account' : '';
    });
  }
  paintAccount();
  if (document.querySelector('main.tp-traffic, main.tp-cameras')) {
    document.querySelectorAll('a[href^="checkout?"][href*="tpw_account_badge"]').forEach(function (el) {
      el.href = new URL(el.getAttribute('href'), 'https://truckerpath.com/').href;
    });
  }
  document.querySelectorAll('a[href*="utm_campaign=tpweb_planner"], a[href*="utm_campaign=tpweb_cameras"]').forEach(function (el) {
    var next = applyTraffic(el.getAttribute('href'), true);
    if (next && next !== el.getAttribute('href')) el.setAttribute('href', next);
  });
  window.tpPaintAccount = paintAccount;
  window.tpOpenJoin = open;

  function trafficTerm() {
    var parts = location.pathname.split('/').filter(Boolean);
    var i = parts.lastIndexOf('traffic');
    if (i < 0) i = parts.lastIndexOf('traffic-cameras');
    if (i < 0) {
      var last = parts[parts.length - 1] || 'hub';
      return last === 'index.html' ? 'hub' : last;
    }
    var slug = parts[i + 1] || 'hub';
    if (slug === 'index.html') return 'hub';
    return slug;
  }
  function trafficDest(base, content) {
    var campaign = 'tpweb_traffic';
    var q = new URLSearchParams();
    q.set('utm_campaign', campaign);
    q.set('utm_content', content);
    q.set('utm_term', trafficTerm());
    return base + (base.indexOf('?') >= 0 ? '&' : '?') + q.toString();
  }
  var trafficPage = !!document.querySelector('main.tp-traffic');
  var trafficOffer = trafficPage && document.querySelector('.tp-planner-offer');
  var ROUTE_LEDE = trafficOffer ? trafficOffer.querySelector('.tp-planner-offer__lede').textContent : 'Plan the route for your truck. It accounts for your height and weight, the tolls on the run, and turn-by-turn directions.';
  if (trafficOffer) {
    var pitchButton = trafficOffer.querySelector('.js-pitch');
    var trialNote = trafficOffer.querySelector('#tp-trial-note');
    // Static demo defaults to the 7-day offer. Production must read checkout config.
    function hasTrialOffer() {
      try {
        var days = sessionStorage.getItem('tp-demo-trial-days');
        return days === null || days === '7';
      } catch (err) { return false; }
    }
    window.tpPaintMembership = function (role, href) {
      var eligible = false;
      if (role === 'free') {
        try { eligible = localStorage.getItem('rp-trial-status') === 'eligible'; } catch (err) {}
      }
      var showTrial = hasTrialOffer() && (role === 'guest' || eligible);
      pitchButton.querySelector('span').textContent = showTrial ? 'Start Your 7-Day Free Trial'
        : role === 'member' ? 'Open in the App' : 'See Plans';
      pitchButton.setAttribute('href', href);
      trialNote.hidden = !showTrial;
      if (showTrial) pitchButton.setAttribute('aria-describedby', trialNote.id);
      else pitchButton.removeAttribute('aria-describedby');
    };
    function refreshMembership() {
      if (window.tpPaintTraffic) window.tpPaintTraffic();
    }
    window.addEventListener('pageshow', refreshMembership);
    window.addEventListener('storage', function (event) {
      if (!event.key || event.key === 'rp-role' || event.key === 'rp-trial-status') refreshMembership();
    });
  }
  function openRoute(lede) {
    var role = localStorage.getItem('rp-role') || 'guest';
    if (role === 'member') {
      window.location.href = appHref();
      return;
    }
    if (role === 'free') {
      window.location.href = trafficDest('https://truckerpath.com/checkout?seats=1', 'tpw_traffic_membership');
      return;
    }
    open({
      title: trafficOffer ? trafficOffer.querySelector('#tp-pitch-title').textContent : 'A route that fits the truck',
      lede: trafficOffer ? 'Get turn-by-turn directions based on your truck’s height and weight with membership.' : (lede || ROUTE_LEDE),
      href: trafficDest('https://truckerpath.com/signup', 'tpw_traffic_membership'),
      paid: true,
      footText: trafficOffer && !trialNote.hidden
        ? 'Sign in or create an account to see plans and check your trial eligibility.'
        : 'Sign in or create an account to continue to membership.',
      onDone: function () {
        if (trafficPage && localStorage.getItem('rp-role') === 'member') {
          window.location.href = appHref();
          return;
        }
        try { if ((localStorage.getItem('rp-role') || 'guest') === 'guest') localStorage.setItem('rp-role', 'free'); } catch (err) {}
        window.location.href = trafficDest('https://truckerpath.com/checkout?seats=1', 'tpw_traffic_membership');
      }
    });
  }
  window.tpOpenRoute = openRoute;
  function paintTolls() {
    var role = localStorage.getItem('rp-role') || 'guest';
    document.querySelectorAll('.js-toll').forEach(function (el) {
      var span = el.querySelector('span');
      if (!span) return;
      if (role === 'member') {
        span.textContent = 'Open in the app';
        el.setAttribute('href', appHref());
      } else {
        span.textContent = 'Start 7 days free';
        el.setAttribute('href', role === 'free'
          ? trafficDest('https://truckerpath.com/checkout?seats=1', 'tpw_traffic_membership')
          : trafficDest('https://truckerpath.com/signup', 'tpw_traffic_membership'));
      }
    });
  }
  window.tpPaintTolls = paintTolls;
  paintTolls();
  document.querySelectorAll('.js-toll').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      openRoute(el.getAttribute('data-lede'));
    });
  });
  document.querySelectorAll('[data-tp-account-logout]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      try { localStorage.removeItem('rp-trial-status'); localStorage.setItem('rp-role', 'guest'); } catch (err) {}
      window.location.reload();
    });
  });

  document.querySelectorAll('.rp-cam-gate').forEach(function (el) {
    el.hidden = false;
    el.textContent = signedIn() ? 'Watch in the app' : 'Log in to watch';
  });

  document.querySelectorAll('a[href*="tpw_traffic_nav"]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      if (signedIn()) return;
      e.preventDefault();
      var href = el.getAttribute('href') || '';
      var q = href.indexOf('?');
      var signup = 'https://truckerpath.com/signup' + (q >= 0 ? href.slice(q) : '');
      var intro = document.querySelector('.tp-planner-hero__intro');
      open({
        title: (el.textContent || '').replace(/\s+/g, ' ').trim() || 'Log in',
        lede: intro ? intro.textContent.replace(/\s+/g, ' ').trim() : 'Log in to check traffic.', art:false,
        href: signup,
        onDone: function () {
          try { if ((localStorage.getItem('rp-role') || 'guest') === 'guest') localStorage.setItem('rp-role', 'free'); } catch (err) {}
          if (window.tpPaintAccount) window.tpPaintAccount();
          if (window.tpPaintTraffic) window.tpPaintTraffic();
        }
      });
    });
  });

  document.querySelectorAll('a[href*="tpw_cameras_nav"]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      if (signedIn()) return;
      e.preventDefault();
      var href = el.getAttribute('href') || '';
      var q = href.indexOf('?');
      var signup = 'https://truckerpath.com/signup' + (q >= 0 ? href.slice(q) : '');
      open({
        title: (el.textContent || '').replace(/\s+/g, ' ').trim() || 'Log in',
        lede: '', logo:true,
        href: signup,
        onDone: function () {
          try {
            if ((localStorage.getItem('rp-role') || 'guest') === 'guest') localStorage.setItem('rp-role', 'free');
          } catch (err) {}
          if (window.tpPaintAccount) window.tpPaintAccount();
          document.querySelectorAll('.rp-cam-gate').forEach(function (gate) {
            gate.hidden = false;
            gate.textContent = 'Watch in the app';
          });
        }
      });
    });
  });

  document.querySelectorAll('.js-join').forEach(function (el) {
    el.addEventListener('click', function (e) {
      var label = (el.textContent || '').replace(/\s+/g, ' ').trim();
      var custom = el.getAttribute('data-lede') || '';
      var landing = custom.indexOf('Membership is') === 0;
      if (!landing && signedIn()) {
        e.preventDefault();
        window.location.href = appHref();
        return;
      }
      e.preventDefault();
      if (landing) {
        open({
          title: el.getAttribute('data-title') || label,
          lede: custom,
          href: el.getAttribute('href'),
          art: false,
          member: true
        });
        return;
      }
      open({
        title: /^See all (\d+) cameras$/.test(label) ? label.replace(/^See all/, 'View all') : (el.getAttribute('data-title') || label || 'Cameras'),
        lede: label === 'View camera' ? GUEST : GUEST_ALL,
        href: el.getAttribute('href')
      });
    });
  });

  function bag() {
    try {
      var parsed = JSON.parse(localStorage.getItem('tp-saved') || '{"places":[],"cameras":[],"routes":[]}');
      if (!parsed.cameras) parsed.cameras = [];
      return parsed;
    } catch (err) {
      return { places: [], cameras: [], routes: [] };
    }
  }

  document.querySelectorAll('.js-save').forEach(function (el) {
    var name = el.getAttribute('data-name') || 'This camera';
    var displayName = el.getAttribute('data-display-name') || name;
    var road = el.getAttribute('data-road') || '';
    var span = el.querySelector('span');
    var already = bag().cameras.some(function (item) {
      return item.name === name && item.road === road;
    });
    if (already) {
      el.setAttribute('aria-pressed', 'true');
      if (span) span.textContent = 'Remove ' + displayName + ' from Saved';
    }
    el.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      var r = localStorage.getItem('rp-role') || 'guest';
      if (r === 'free' || r === 'member') {
        var stored = bag();
        if (el.getAttribute('aria-pressed') === 'true') {
          stored.cameras = stored.cameras.filter(function (item) {
            return !(item.name === name && item.road === road);
          });
          el.setAttribute('aria-pressed', 'false');
          if (span) span.textContent = 'Save ' + displayName;
        } else {
          stored.cameras.unshift({ name: name, road: road });
          el.setAttribute('aria-pressed', 'true');
          if (span) span.textContent = 'Remove ' + displayName + ' from Saved';
        }
        try { localStorage.setItem('tp-saved', JSON.stringify(stored)); } catch (err) {}
        return;
      }
      open({
        title: 'Save ' + displayName,
        lede: SAVE,
        footText: 'Already have an account? Use the same sign-in method.',
        href: el.getAttribute('data-signup') || el.getAttribute('href'),
        save: { name: name, road: road }
      });
    });
  });

  document.querySelectorAll('.rp-cam-open[data-place], .rp-cam[data-place]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('.js-save')) return;
      var place = el.getAttribute('data-display-name') || el.getAttribute('data-place');
      if (signedIn()) {
        window.location.href = appHref();
        return;
      }
      open({
        title: place,
        lede: GUEST,
        href: el.getAttribute('data-signup')
      });
    });
  });

  var hero = document.querySelector('.tp-planner-hero');
  var header = document.querySelector('.js-tp-site-header');
  if (hero && header && header.classList.contains('tp-site-header--dark-hero') && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      header.classList.toggle('is-past-hero', !entries[0].isIntersecting);
    }, { rootMargin: '-72px 0px 0px 0px', threshold: 0 }).observe(hero);
  }
})();

