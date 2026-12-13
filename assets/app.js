/* ===== Python লেকচার শিট : shared script ===== */
const LECTURES = [
  {f:'01-intro.html',      t:'পাইথন পরিচিতি ও শুরু',        s:'Intro · Install · Syntax · print() · Comments', l:'b'},
  {f:'02-variables.html',  t:'ভেরিয়েবল ও ডেটা টাইপ',        s:'Variables · Data Types · Numbers · Casting · Booleans', l:'b'},
  {f:'03-strings.html',    t:'স্ট্রিং',                      s:'Slicing · Methods · f-string · Escape', l:'b'},
  {f:'04-operators.html',  t:'অপারেটর ও ইউজার ইনপুট',       s:'Arithmetic · Comparison · Logical · input()', l:'b'},
  {f:'05-lists-tuples.html',t:'লিস্ট ও টাপল',               s:'List methods · Loop · Sort · Copy · Tuple', l:'i'},
  {f:'06-sets-dicts.html', t:'সেট ও ডিকশনারি',              s:'Set operations · Dict methods · Nested', l:'i'},
  {f:'07-control-flow.html',t:'কন্ডিশন ও লুপ',              s:'if/elif/else · match · while · for · range', l:'i'},
  {f:'08-functions.html',  t:'ফাংশন',                        s:'Arguments · *args · **kwargs · Lambda · Scope · Recursion', l:'i'},
  {f:'09-modules-errors.html',t:'মডিউল, লাইব্রেরি ও এরর',    s:'Modules · PIP · Math · Dates · JSON · RegEx · try/except', l:'i'},
  {f:'10-oop.html',        t:'অবজেক্ট ওরিয়েন্টেড প্রোগ্রামিং', s:'Class · __init__ · self · Inheritance · Polymorphism', l:'a'},
  {f:'11-files.html',      t:'ফাইল হ্যান্ডলিং',               s:'open · read · write · with · os', l:'a'},
  {f:'12-advanced.html',   t:'অ্যাডভান্সড পাইথন',            s:'Comprehension · Iterator · Generator · Decorator · Type hint · async', l:'a'}
];
const LVL = {b:'বেসিক', i:'ইন্টারমিডিয়েট', a:'অ্যাডভান্সড'};
const BN = n => String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const LOGO = `<svg class="logo" viewBox="0 0 64 64" aria-hidden="true"><path d="M31.6 4C17.5 4 18.4 10.1 18.4 10.1v6.3h13.4v1.9H13.1S4 17.3 4 31.6c0 14.3 8 13.8 8 13.8h4.7v-6.6s-.3-8 7.8-8h13.4s7.6.1 7.6-7.4V10.9S46.6 4 31.6 4zm-7.4 4.3a2.4 2.4 0 1 1 0 4.8 2.4 2.4 0 0 1 0-4.8z" fill="#3b76c4"/><path d="M32.4 60c14.1 0 13.2-6.1 13.2-6.1v-6.3H32.2v-1.9h18.7S60 46.7 60 32.4c0-14.3-8-13.8-8-13.8h-4.7v6.6s.3 8-7.8 8H26.1s-7.6-.1-7.6 7.4v12.5S17.4 60 32.4 60zm7.4-4.3a2.4 2.4 0 1 1 0-4.8 2.4 2.4 0 0 1 0 4.8z" fill="#ffd43b"/></svg>`;

/* ---------- theme ---------- */
(function(){const t = localStorage.getItem('py-theme'); if (t) document.documentElement.dataset.theme = t;})();

/* ---------- Python syntax highlighter ---------- */
const KW = 'False|None|True|and|as|assert|async|await|break|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|match|case|nonlocal|not|or|pass|raise|return|try|while|with|yield';
const BI = 'print|input|len|range|int|float|str|bool|list|dict|set|tuple|type|isinstance|sum|min|max|abs|round|sorted|reversed|enumerate|zip|map|filter|open|super|object|complex|frozenset|bytes|any|all|iter|next|id|help|dir|pow|divmod|chr|ord|hex|bin|oct|format|getattr|setattr|hasattr|vars|repr|hash|callable|Exception|ValueError|TypeError|ZeroDivisionError|KeyError|IndexError|NameError|FileNotFoundError|StopIteration|AttributeError|RuntimeError|ImportError';
const TOK = new RegExp(
  '(#[^\\n]*)' +                                                          // 1 comment
  '|((?:[rRbBfFuU]{1,2})?(?:"""[\\s\\S]*?"""|\'\'\'[\\s\\S]*?\'\'\'|"(?:\\\\.|[^"\\\\\\n])*"|\'(?:\\\\.|[^\'\\\\\\n])*\'))' + // 2 string
  '|(@[A-Za-z_][\\w.]*)' +                                               // 3 decorator
  '|\\b(\\d[\\d_]*\\.?\\d*(?:[eE][+-]?\\d+)?j?|0[xob][\\da-fA-F_]+)\\b' +  // 4 number
  '|\\b(' + KW + ')\\b' +                                                  // 5 keyword
  '|\\b(self|cls)\\b' +                                                    // 6 self
  '|\\b(' + BI + ')\\b(?=\\s*\\()' +                                       // 7 builtin
  '|\\b([A-Za-z_]\\w*)(?=\\s*\\()' +                                       // 8 function call
  '|(==|!=|<=|>=|\\*\\*|//|->|:=|[+\\-*/%=<>&|^~])', 'g');                 // 9 operator
const CLS = [null,'c','s','d','n','k','self','b','f','o'];
function highlight(src){
  let out = '', last = 0;
  src.replace(TOK, (m, ...g) => {
    const idx = g[g.length - 2];
    out += esc(src.slice(last, idx));
    const k = g.slice(0, 9).findIndex(x => x !== undefined) + 1;
    out += `<span class="tk-${CLS[k]}">${esc(m)}</span>`;
    last = idx + m.length;
    return m;
  });
  return out + esc(src.slice(last));
}
const dedent = s => {
  s = s.replace(/^\n+|\s+$/g, '');
  const ind = Math.min(...s.split('\n').filter(l => l.trim()).map(l => l.match(/^ */)[0].length));
  return s.split('\n').map(l => l.slice(ind)).join('\n');
};

/* ---------- build chrome (top bar + sidebar) ---------- */
function buildChrome(){
  const page = location.pathname.split('/').pop() || 'index.html';
  const inLect = document.body.dataset.page === 'lecture';
  const pre = inLect ? '../' : '';
  const lp = inLect ? '' : 'lectures/';
  const cur = LECTURES.findIndex(x => x.f === page);

  const top = document.createElement('header');
  top.className = 'topbar';
  top.innerHTML = `<button class="tbtn" id="menuBtn" aria-label="মেনু" aria-expanded="false">☰</button>
    <a class="brand" href="${pre}index.html">${LOGO}<span>পাইথন লেকচার শিট</span></a>
    <span class="sp"></span>
    <button class="tbtn" id="themeBtn" title="থিম বদলান" aria-label="থিম বদলান">🌓</button>`;
  document.body.prepend(top);
  const bar = document.createElement('div'); bar.className = 'progress'; document.body.prepend(bar);

  const main = $('main');
  const layout = document.createElement('div'); layout.className = 'layout';
  const side = document.createElement('nav'); side.className = 'side'; side.id = 'side'; side.setAttribute('aria-label','লেকচার তালিকা');
  let html = `<a href="${pre}index.html" ${page==='index.html'?'class="cur"':''}><span class="n">⌂</span>হোম ও রোডম্যাপ</a>`;
  let lastL = '';
  LECTURES.forEach((x, i) => {
    if (x.l !== lastL){ html += `<h5>${LVL[x.l]}</h5>`; lastL = x.l; }
    html += `<a href="${lp}${x.f}" class="${i===cur?'cur':''}"><span class="n">${BN(i+1)}</span><span>${x.t}</span></a>`;
    if (i === cur){
      html += '<div class="toc">' + $$('section.topic[id]').map(s => `<a href="#${s.id}" data-sec="${s.id}">${s.dataset.toc || $('h2', s).textContent}</a>`).join('') + '</div>';
    }
  });
  side.innerHTML = html;
  const scrim = document.createElement('div'); scrim.className = 'scrim';
  main.replaceWith(layout); layout.append(side, main); document.body.append(scrim);

  // header for lecture
  if (cur >= 0){
    const L = LECTURES[cur], h = $('.lhead', main);
    if (h && !$('.tag', h)) h.insertAdjacentHTML('afterbegin', `<span class="tag">লেকচার ${BN(cur+1)} · ${LVL[L.l]}</span>`);
    const nav = document.createElement('div'); nav.className = 'lnav';
    if (cur > 0) nav.innerHTML += `<a href="${LECTURES[cur-1].f}"><small>← আগের লেকচার</small>${LECTURES[cur-1].t}</a>`;
    if (cur < LECTURES.length - 1) nav.innerHTML += `<a class="nx" href="${LECTURES[cur+1].f}"><small>পরের লেকচার →</small>${LECTURES[cur+1].t}</a>`;
    else nav.innerHTML += `<a class="nx" href="../index.html"><small>অভিনন্দন! 🎉</small>হোমে ফিরে যান</a>`;
    main.append(nav);
  }

  // menu + theme
  const mb = $('#menuBtn');
  const setNav = o => { side.classList.toggle('open', o); scrim.classList.toggle('open', o); mb.setAttribute('aria-expanded', o); };
  mb.onclick = () => setNav(!side.classList.contains('open'));
  scrim.onclick = () => setNav(false);
  $$('a', side).forEach(a => a.addEventListener('click', () => setNav(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape') setNav(false); });
  $('#themeBtn').onclick = () => {
    const d = document.documentElement, n = d.dataset.theme === 'dark' ? 'light' : 'dark';
    d.dataset.theme = n; localStorage.setItem('py-theme', n);
  };

  // scroll spy + progress
  const tocLinks = $$('.toc a', side);
  const secs = tocLinks.map(a => document.getElementById(a.dataset.sec));
  let q = false;
  const spy = () => {
    const h = document.documentElement;
    bar.style.width = Math.min(100, h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight) * 100) + '%';
    let c = -1; secs.forEach((s, i) => { if (s && s.getBoundingClientRect().top < innerHeight * .3) c = i; });
    tocLinks.forEach((a, i) => a.classList.toggle('on', i === c));
  };
  addEventListener('scroll', () => { if (!q){ q = true; requestAnimationFrame(() => { q = false; spy(); }); } }, {passive:true});
  spy();
  const curA = $('a.cur', side); if (curA) side.scrollTop = curA.offsetTop - 80;
}

/* ---------- code blocks ---------- */
function buildCode(){
  $$('pre > code.py').forEach(c => {
    const src = dedent(c.textContent);
    c.innerHTML = highlight(src);
    const pre = c.parentElement, box = document.createElement('div');
    box.className = 'codebox';
    box.innerHTML = `<div class="bar"><i></i><i></i><i></i><span>${pre.dataset.file || 'main.py'}</span><button class="copy">কপি</button></div>`;
    pre.replaceWith(box); box.append(pre);
    $('.copy', box).onclick = e => {
      navigator.clipboard?.writeText(src).then(() => { e.target.textContent = 'কপি হয়েছে ✓'; setTimeout(() => e.target.textContent = 'কপি', 1400); });
    };
  });
  $$('pre.out').forEach(p => { p.textContent = dedent(p.textContent); });
  $$('pre > code.sh').forEach(c => { c.textContent = dedent(c.textContent); });
}

/* ---------- step-by-step visualizer ----------
   <div class="viz" data-title="...">
     <pre class="viz-src">code</pre>
     <script type="application/json">[{"l":1,"v":{"x":"5"},"o":"line","n":"note"}]</script>
   </div>
   v merges into state (null deletes), o appends to console.                    */
function buildViz(){
  $$('.viz').forEach(v => {
    const src = dedent($('.viz-src', v).textContent).split('\n');
    const steps = JSON.parse($('script', v).textContent);
    const states = []; let st = {}, out = [];
    steps.forEach(s => {
      const prev = st; st = {...st};
      const chg = new Set();
      for (const [k, val] of Object.entries(s.v || {})){ if (val === null) delete st[k]; else { if (prev[k] !== val) chg.add(k); st[k] = val; } }
      let nw = 0;
      if (s.r !== undefined){ out = [...out.slice(0, -1), s.r]; nw = 1; }          // r = rewrite current line (print with end=)
      if (s.o !== undefined){ const a = String(s.o).split('\n'); out = [...out, ...a]; nw += a.length; }
      if (s.clr) out = [];
      states.push({l:s.l, vars:st, chg, out, newOut:nw, n:s.n || ''});
    });
    v.innerHTML = `<div class="viz-h">▶ ${v.dataset.title || 'কোড কিভাবে চলে দেখুন'} <span class="badge">অ্যানিমেশন</span></div>
      <div class="viz-body"><div class="viz-code">${src.map((l, i) => `<span class="ln" data-n="${i+1}">${highlight(l) || ' '}</span>`).join('')}</div>
      <div class="viz-side"><h6>ভেরিয়েবল (মেমরি)</h6><div class="vars"></div><h6>আউটপুট</h6><div class="console"></div><h6>ব্যাখ্যা</h6><div class="vnote">▶ "পরের ধাপ" চাপুন অথবা "চালাও" দিন।</div></div></div>
      <div class="viz-ctl"><button data-a="reset">⟲ রিসেট</button><button data-a="prev">◀ আগের</button><button class="pri" data-a="next">পরের ধাপ ▶</button><button data-a="play">⏵ চালাও</button><span class="cnt"></span><div class="bar2"><i></i></div></div>`;
    let i = -1, timer = null;
    const lines = $$('.ln', v), varsEl = $('.vars', v), con = $('.console', v), note = $('.vnote', v), cnt = $('.cnt', v), pb = $('.bar2 i', v);
    const render = () => {
      lines.forEach((ln, k) => { ln.classList.toggle('act', i >= 0 && states[i].l === k + 1); });
      if (i < 0){ varsEl.innerHTML = '<small style="color:var(--mute)">এখনো খালি</small>'; con.innerHTML = ''; note.textContent = '▶ "পরের ধাপ" চাপুন অথবা "চালাও" দিন।'; }
      else {
        const s = states[i];
        varsEl.innerHTML = Object.entries(s.vars).map(([k, val]) => `<div class="var ${s.chg.has(k)?'chg':''}"><span class="vn">${esc(k)}</span><span class="vv">${esc(val)}</span></div>`).join('') || '<small style="color:var(--mute)">এখনো খালি</small>';
        con.innerHTML = s.out.map((o, k) => `<div class="${k >= s.out.length - s.newOut ? 'new' : ''}">${esc(o)}</div>`).join('');
        note.innerHTML = s.n;
      }
      cnt.textContent = `ধাপ ${BN(i + 1)} / ${BN(states.length)}`;
      pb.style.width = ((i + 1) / states.length * 100) + '%';
      $('[data-a=prev]', v).disabled = i < 0;
      $('[data-a=next]', v).disabled = i >= states.length - 1;
    };
    const stop = () => { clearInterval(timer); timer = null; $('[data-a=play]', v).textContent = '⏵ চালাও'; };
    v.addEventListener('click', e => {
      const a = e.target.dataset?.a; if (!a) return;
      if (a === 'next' && i < states.length - 1){ stop(); i++; }
      if (a === 'prev' && i >= 0){ stop(); i--; }
      if (a === 'reset'){ stop(); i = -1; }
      if (a === 'play'){
        if (timer) stop();
        else { if (i >= states.length - 1) i = -1; e.target.textContent = '⏸ থামাও';
          timer = setInterval(() => { if (i >= states.length - 1) return stop(); i++; render(); }, 1300); }
      }
      render();
    });
    render();
  });
}

/* ---------- quizzes ----------
   <div class="quiz" data-ans="1"><div class="q">..</div><div class="opts"><button>..</button>..</div><div class="exp">..</div></div> */
function buildQuiz(){
  $$('.quiz').forEach(q => {
    const ans = +q.dataset.ans;
    $$('.opts button', q).forEach((b, k) => b.onclick = () => {
      if (q.classList.contains('done')) return;
      if (k === ans){ b.classList.add('ok'); q.classList.add('done'); }
      else { b.classList.add('bad'); setTimeout(() => b.classList.remove('bad'), 450); b.disabled = true; b.style.opacity = .55; }
    });
  });
}

/* ---------- reveal on scroll ---------- */
function buildReveal(){
  const els = $$('section.topic, .card, .viz, .tool, .summary, .flow');
  els.forEach(e => e.classList.add('reveal'));
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }), {rootMargin:'0px 0px -8% 0px'});
  els.forEach(e => io.observe(e));
  // animated box rows replay when visible
  const bo = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.remove('anim'); void e.target.offsetWidth; e.target.classList.add('anim'); } }), {threshold:.6});
  $$('.boxes').forEach(b => bo.observe(b));
}

document.addEventListener('DOMContentLoaded', () => {
  buildCode(); buildViz(); buildQuiz(); buildChrome(); buildReveal();
  document.dispatchEvent(new Event('lecture-ready'));
});
