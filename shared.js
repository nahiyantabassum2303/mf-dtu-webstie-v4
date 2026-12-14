/* =========================================================
   shared.js  -  behaviour that is identical on every page.
   Loaded once at the end of <body>, before lang.js.
   ========================================================= */

/* ---------- Scroll reveal + count-up (motion) ---------- */
try{(function(){
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce || !('IntersectionObserver' in window)) return;

  /* ---------- 1. Scroll reveal ---------- */
  var TARGETS = [
    '.section-head',
    '.feat-grid > *', '.who-grid > *', '.why-grid > *', '.results-grid > *', '.steps > *',
    '.pillar-grid > *', '.svc-grid > *', '.stats-grid > *',
    '.leader-photo', '.leader-copy', '.faq > *',
    '.split-copy', '.split-media', '.cta-card', '.callout', '.def-box',
    '.tabs', '.store-badges',
    '.testi-track', '.reviews-head', '.reviews-track', '.branch-card',
    '.platform-slideshow', '.qs-layout',
    '.footer-top', '.footer-main > *', '.footer-bottom'
  ].join(',');
  // never touch things that already animate themselves (carousels, tab panels, menus)
  var SKIP = '.tab-panel,.ps-track,.testi-track,.reviews-track,.mega,.qs-panel,.hero-band,.about-banner';

  var els = Array.prototype.filter.call(document.querySelectorAll(TARGETS), function(el){
    if(el.matches('.testi-track,.reviews-track')) return true;       // container itself is fine
    return !(el.parentElement && el.parentElement.closest(SKIP));
  });

  function direction(el){
    var r = el.getBoundingClientRect(), vw = window.innerWidth;
    var dist = vw < 700 ? 36 : 72;
    if(r.width > vw * 0.7) return {x:0, y:34, s:1};                  // wide / stacked -> rise up
    var cx = (r.left + r.width/2) / vw;
    if(cx < 0.42) return {x:-dist, y:0, s:1};                        // left side -> travels from left
    if(cx > 0.58) return {x: dist, y:0, s:1};                        // right side -> travels from right
    return {x:0, y:34, s:.96};                                       // centre column -> rise + slight zoom
  }

  function delayFor(el){
    // stagger siblings that sit on the same row
    var p = el.parentElement; if(!p) return 0;
    var top = el.getBoundingClientRect().top, left = el.getBoundingClientRect().left, n = 0;
    Array.prototype.forEach.call(p.children, function(sib){
      if(sib === el || !sib.classList.contains('rv')) return;
      var b = sib.getBoundingClientRect();
      if(Math.abs(b.top - top) < 40 && b.left < left - 1) n++;
    });
    return Math.min(n, 5) * 0.1;
  }

  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      var el = entry.target;
      if(entry.isIntersecting){
        if(el.classList.contains('rv-in')) return;
        var d = direction(el);
        el.style.setProperty('--mv-x', d.x + 'px');
        el.style.setProperty('--mv-y', d.y + 'px');
        el.style.setProperty('--mv-s', d.s);
        el.style.setProperty('--mv-d', delayFor(el) + 's');
        el.classList.add('rv-in');
      } else if(entry.boundingClientRect.top > 0){
        // scrolled back up past it: reset so it plays again next time
        el.classList.remove('rv-in');
      }
    });
  }, { threshold:0, rootMargin:'0px 0px -10% 0px' });

  els.forEach(function(el){ el.classList.add('rv'); io.observe(el); });

  /* ---------- 2. Count-up for headline numbers (keeps Bengali digits) ---------- */
  var BN = '০১২৩৪৫৬৭৮৯';
  var NUM = /[০-৯0-9]+(?:\.[০-৯0-9]+)?/;
  function toLatin(s){ return s.replace(/[০-৯]/g, function(c){ return BN.indexOf(c); }); }
  function toBn(s){ return s.replace(/[0-9]/g, function(c){ return BN[c]; }); }

  function prepCounter(el){
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null), node;
    while((node = walker.nextNode())){
      var m = node.nodeValue.match(NUM);
      if(!m) continue;
      var raw = m[0], isBn = /[০-৯]/.test(raw), latin = toLatin(raw);
      var target = parseFloat(latin), dec = (latin.split('.')[1] || '').length;
      if(!(target >= 10 || dec > 0)) return null;                    // tiny whole numbers: skip
      return { node:node, raw:raw, isBn:isBn, target:target, dec:dec, text:node.nodeValue };
    }
    return null;
  }

  var counters = [];
  document.querySelectorAll('.hero-stat strong, .stat-pill strong, .res-card strong, .stat-card strong')
    .forEach(function(el){ var c = prepCounter(el); if(c){ c.el = el; counters.push(c); } });

  function run(c){
    var start = null, dur = 1400;
    function fmt(v){ var s = v.toFixed(c.dec); return c.isBn ? toBn(s) : s; }
    function step(ts){
      if(start === null) start = ts;
      var t = Math.min((ts - start) / dur, 1), e = 1 - Math.pow(1 - t, 3);
      c.node.nodeValue = c.text.replace(c.raw, fmt(c.target * e));
      if(t < 1) requestAnimationFrame(step); else c.node.nodeValue = c.text;
    }
    requestAnimationFrame(step);
  }
  var cio = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(!entry.isIntersecting) return;
      cio.unobserve(entry.target);
      var c = counters.filter(function(x){ return x.el === entry.target; })[0];
      if(c) setTimeout(function(){ run(c); }, 250);
    });
  }, { threshold:0.6 });
  counters.forEach(function(c){ cio.observe(c.el); });

  /* ---------- 3. Scroll progress bar ---------- */
  var bar = document.createElement('div');
  bar.id = 'mv-progress'; bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);
  var ticking = false;
  function update(){
    var h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(window.scrollY / h, 1) : 0) + ')';
    ticking = false;
  }
  window.addEventListener('scroll', function(){
    if(!ticking){ ticking = true; requestAnimationFrame(update); }
  }, { passive:true });
  update();
})();}catch(e){console.error(e);}

/* ---------- Stitch line ---------- */
try{(function(){
  'use strict';
  var n = 0;
  // Three-point, uneven, flowing stitch: two peaks at most, never a loop.
  var PATHS = {
    hero:    'M0,130 C160,130 230,28 420,36 S640,128 820,108 S1040,22 1200,48',
    divider: 'M0,100 C180,100 260,30 470,40 S760,115 960,95 S1120,50 1200,56'
  };
  function make(kind){
    var id = 'stm' + (++n);
    var d = PATHS[kind];
    var wrap = document.createElement('div');
    wrap.innerHTML =
      '<svg class="stitch" viewBox="0 0 1200 160" preserveAspectRatio="none" aria-hidden="true" focusable="false">' +
        '<defs><mask id="' + id + '" maskUnits="userSpaceOnUse" x="0" y="-40" width="1200" height="240">' +
          '<path class="st-mask" pathLength="1" d="' + d + '"/></mask></defs>' +
        '<g mask="url(#' + id + ')"><path class="st-line" d="' + d + '"/></g>' +
      '</svg>';
    return wrap.firstChild;
  }

  var targets = [];
  /* every hero / banner on the page gets its own stitch (the home page has both a story banner and a hero) */
  Array.prototype.forEach.call(document.querySelectorAll('.hero-band, .about-banner'), function(hero, i){
    var s1 = make('hero'); hero.insertBefore(s1, hero.firstChild); targets.push({el:s1, delay:700 + i * 300, replay:false});
  });

  var footer = document.querySelector('.site-footer');
  if(footer){
    var box = document.createElement('div');
    box.className = 'stitch-divider'; box.setAttribute('aria-hidden', 'true');
    var s2 = make('divider'); box.appendChild(s2);
    footer.parentNode.insertBefore(box, footer);
    targets.push({el:s2, delay:0, replay:true});
  }

  if(!('IntersectionObserver' in window)){ targets.forEach(function(t){ t.el.classList.add('on'); }); return; }
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      var t = targets.filter(function(x){ return x.el === e.target; })[0];
      if(e.isIntersecting){ setTimeout(function(){ t.el.classList.add('on'); }, t.delay); }
      else if(t.replay && e.boundingClientRect.top > 0){ t.el.classList.remove('on'); }
    });
  }, { threshold:0.35 });
  targets.forEach(function(t){ io.observe(t.el); });
})();}catch(e){console.error(e);}

/* ---------- Custom cursor ---------- */
try{(function(){
  if(!window.matchMedia || !matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  var root=document.documentElement;
  var dot=document.createElement('div'); dot.className='cc-dot';
  var ring=document.createElement('div'); ring.className='cc-ring'; ring.appendChild(document.createElement('i'));
  document.body.appendChild(ring); document.body.appendChild(dot);
  var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  var ease=reduce?1:0.2;            /* higher = less lag */
  var mx=0,my=0,rx=0,ry=0,seen=false,raf=null;
  var hoverSel='a,button,[role="button"],input,select,textarea,label,summary,.card,[onclick]';
  function loop(){
    rx+=(mx-rx)*ease; ry+=(my-ry)*ease;
    ring.style.transform='translate3d('+rx+'px,'+ry+'px,0)';
    if(Math.abs(mx-rx)>0.1||Math.abs(my-ry)>0.1){raf=requestAnimationFrame(loop);}else{raf=null;}
  }
  document.addEventListener('mousemove',function(e){
    mx=e.clientX; my=e.clientY;
    dot.style.transform='translate3d('+mx+'px,'+my+'px,0)';
    if(!seen){seen=true; rx=mx; ry=my; root.classList.add('cc-on');}
    ring.classList.toggle('is-hover',!!(e.target.closest&&e.target.closest(hoverSel)));
    if(!raf) raf=requestAnimationFrame(loop);
  },{passive:true});
  document.addEventListener('mousedown',function(){ring.classList.add('is-down')});
  document.addEventListener('mouseup',function(){ring.classList.remove('is-down')});
  document.addEventListener('mouseleave',function(){root.classList.remove('cc-on')});
  document.addEventListener('mouseenter',function(){if(seen)root.classList.add('cc-on')});
})();}catch(e){console.error(e);}

/* ---------- Branch finder popup ---------- */
try{/* Branch finder popup: opens from the floating pin or any link to #branches */
(function(){
  var pin = document.getElementById('bfPin'), modal = document.getElementById('bfModal');
  if(!pin || !modal) return;
  var card = modal.querySelector('.bf-card'), closeBtn = modal.querySelector('.bf-x'), input = document.getElementById('bfQuery'), opener = null;
  function open(from){
    opener = from || pin;
    modal.hidden = false;
    document.body.classList.add('bf-open');
    card.style.animation = 'none'; void card.offsetWidth; card.style.animation = '';
    setTimeout(function(){ input.focus(); }, 60);
  }
  function close(){
    if(modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove('bf-open');
    if(opener && opener.focus) opener.focus();
  }
  pin.addEventListener('click', function(){ open(pin); });
  closeBtn.addEventListener('click', close);
  modal.addEventListener('click', function(e){ if(e.target === modal) close(); });
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('a[href="#branches"]');
    if(a){ e.preventDefault(); open(a); }
  });
  document.addEventListener('keydown', function(e){
    if(modal.hidden) return;
    if(e.key === 'Escape'){ close(); return; }
    if(e.key === 'Tab'){
      var f = card.querySelectorAll('button, a[href], input');
      var first = f[0], last = f[f.length - 1];
      if(e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
      else if(!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
    }
  });
  function fromHash(){
    if(location.hash === '#branches'){
      open(pin);
      if(history.replaceState) history.replaceState(null, '', location.pathname + location.search);
    }
  }
  window.addEventListener('hashchange', fromHash);
  fromHash();
})();}catch(e){console.error(e);}