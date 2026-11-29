/* VPL Learning Platform: home grid + 7 resource tabs per lesson. Content lives in lessons.js. */
(function () {
  const LESSONS = window.VPL_LESSONS;
  const app = document.getElementById('app');
  const PASS_RATE = 0.8; // score needed on a lesson quiz to earn the checkmark
  const DRILL_GOAL = 20;

  const TABS = [
    ['learn', 'Learn'], ['flash', 'Flashcards'], ['match', 'Matching'], ['quiz', 'Quiz'],
    ['study', 'Study Prep'], ['cram', 'Cram Guide'], ['drill', 'Drill Memorization']
  ];
  const HOW = {
    learn: 'Read each card from left to right. Every card teaches one idea.',
    flash: 'Tap the card to flip it and see the meaning. Use Previous and Next to move through the deck.',
    match: 'Tap a word, then tap the meaning that goes with it. Match every pair to win.',
    quiz: 'Tap an answer to see right away if you got it. Score 80% or higher to pass and earn a checkmark.',
    study: 'Read through the key ideas. Each heading groups facts that belong together.',
    cram: 'The must-remember facts on one screen. Read them right before a meeting or test.',
    drill: 'Type the sentence exactly as shown, then press Enter or Check. Get it right 20 times to lock it into memory.'
  };

  const passedKey = id => 'vpl_quiz_passed_' + id;
  const isPassed = id => VPLStore.get(passedKey(id)) === '1';

  function el(html) {
    const t = document.createElement('template');
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  }

  /* ---------- Home ---------- */
  function renderHome() {
    document.title = 'VPL Learning Platform';
    const skillPassed = VPLStore.get('vpl_skillcheck_passed') === '1';
    app.innerHTML =
      '<section class="plat-hero">' +
        '<p class="eyebrow">Welcome, builder</p>' +
        '<h1>Your lessons</h1>' +
        '<p class="plat-sub">Pick a lesson to start. Pass its quiz to earn a checkmark.</p>' +
      '</section>' +
      '<div class="lesson-grid">' +
        LESSONS.map(l => {
          const done = isPassed(l.id);
          return '<a class="lesson-card' + (done ? ' done' : '') + '" href="#lesson/' + l.id + '/learn">' +
            '<span class="lesson-num" aria-hidden="true">' + (done ? '✓' : l.id) + '</span>' +
            '<span class="lesson-meta">Lesson ' + l.id + (done ? ' · Quiz passed' : '') + '</span>' +
            '<h3>' + esc(l.title) + '</h3>' +
            '<p>' + esc(l.blurb) + '</p>' +
            '<span class="lesson-go">Open lesson →</span>' +
          '</a>';
        }).join('') +
        '<a class="lesson-card skill' + (skillPassed ? ' done' : '') + '" href="skill-check.html">' +
          '<span class="lesson-num" aria-hidden="true">' + (skillPassed ? '✓' : '★') + '</span>' +
          '<span class="lesson-meta">Skill check' + (skillPassed ? ' · Passed' : '') + '</span>' +
          '<h3>V5 parts, tools and shop safety</h3>' +
          '<p>Name the core V5 structural parts and tools, and work safely in the shop.</p>' +
          '<span class="lesson-go">Take the skill check →</span>' +
        '</a>' +
      '</div>';
  }

  /* ---------- Lesson shell ---------- */
  function renderLesson(lesson, tab) {
    document.title = 'Lesson ' + lesson.id + ': ' + lesson.title + ' · VPL Learning Platform';
    app.innerHTML =
      '<a class="back-link" href="#home">← All lessons</a>' +
      '<div class="lesson-head">' +
        '<p class="eyebrow">Lesson ' + lesson.id + (isPassed(lesson.id) ? ' · ✓ Quiz passed' : '') + '</p>' +
        '<h1>' + esc(lesson.title) + '</h1>' +
      '</div>' +
      '<nav class="tabs" aria-label="Lesson resources">' +
        TABS.map(([k, name]) =>
          '<a class="tab' + (k === tab ? ' on' : '') + '" href="#lesson/' + lesson.id + '/' + k + '"' +
          (k === tab ? ' aria-current="page"' : '') + '>' + name + '</a>').join('') +
      '</nav>' +
      '<p class="how"><b>How it works:</b> ' + HOW[tab] + '</p>' +
      '<div class="panel" id="panel"></div>';
    const active = app.querySelector('.tab.on');
    if (active && active.scrollIntoView) active.scrollIntoView({ block: 'nearest', inline: 'center' });
    RENDER[tab](document.getElementById('panel'), lesson);
  }

  /* ---------- Tabs ---------- */
  const RENDER = {
    learn(panel, l) {
      panel.innerHTML = '<div class="teach-grid">' + l.learn.map((c, i) =>
        '<article class="teach"><span class="teach-n">' + (i + 1) + '</span>' +
        '<h3>' + esc(c.t) + '</h3><p>' + esc(c.b) + '</p></article>').join('') + '</div>';
    },

    flash(panel, l) {
      let i = 0;
      panel.innerHTML =
        '<div class="flash-wrap">' +
          '<button class="flash-card" type="button" aria-label="Flashcard. Tap to flip.">' +
            '<span class="flash-inner">' +
              '<span class="flash-face face-front"><small>Term</small><span class="ft"></span></span>' +
              '<span class="flash-face face-back"><small>Meaning</small><span class="fb"></span></span>' +
            '</span>' +
          '</button>' +
          '<p class="flash-hint">Tap the card to flip it</p>' +
          '<div class="flash-nav">' +
            '<button class="btn btn-outline btn-small prev" type="button">← Previous</button>' +
            '<span class="flash-count" aria-live="polite"></span>' +
            '<button class="btn btn-small next" type="button">Next →</button>' +
          '</div>' +
        '</div>';
      const card = panel.querySelector('.flash-card');
      const prev = panel.querySelector('.prev'), next = panel.querySelector('.next');
      function update() {
        card.classList.remove('flipped');
        panel.querySelector('.ft').textContent = l.flash[i].term;
        panel.querySelector('.fb').textContent = l.flash[i].def;
        panel.querySelector('.flash-count').textContent = 'Card ' + (i + 1) + ' of ' + l.flash.length;
        prev.disabled = i === 0;
        next.disabled = i === l.flash.length - 1;
      }
      card.addEventListener('click', () => card.classList.toggle('flipped'));
      prev.addEventListener('click', () => { if (i > 0) { i--; update(); } });
      next.addEventListener('click', () => { if (i < l.flash.length - 1) { i++; update(); } });
      update();
    },

    match(panel, l) {
      function play() {
        const pairs = vplShuffle(l.match.map((p, k) => ({ ...p, k })));
        const defs = vplShuffle(pairs);
        let sel = null, matched = 0, busy = false;
        panel.innerHTML =
          '<div class="match">' +
            '<p class="match-status" aria-live="polite">Matched 0 of ' + pairs.length + '</p>' +
            '<div class="match-cols">' +
              '<div class="match-col"><p class="col-label">Words</p>' +
                pairs.map(p => '<button type="button" class="m-item term" data-k="' + p.k + '">' + esc(p.term) + '</button>').join('') +
              '</div>' +
              '<div class="match-col"><p class="col-label">Meanings</p>' +
                defs.map(p => '<button type="button" class="m-item def" data-k="' + p.k + '">' + esc(p.def) + '</button>').join('') +
              '</div>' +
            '</div>' +
          '</div>';
        const status = panel.querySelector('.match-status');
        panel.querySelectorAll('.m-item').forEach(btn => btn.addEventListener('click', () => {
          if (busy || btn.classList.contains('done')) return;
          if (!sel) { sel = btn; btn.classList.add('sel'); return; }
          if (sel === btn) { btn.classList.remove('sel'); sel = null; return; }
          const sameCol = sel.classList.contains('term') === btn.classList.contains('term');
          if (sameCol) { sel.classList.remove('sel'); sel = btn; btn.classList.add('sel'); return; }
          const a = sel, b = btn;
          sel = null;
          a.classList.remove('sel');
          if (a.dataset.k === b.dataset.k) {
            [a, b].forEach(x => { x.classList.add('done'); x.disabled = true; });
            matched++;
            status.textContent = 'Matched ' + matched + ' of ' + pairs.length;
            if (matched === pairs.length) setTimeout(win, 450);
          } else {
            busy = true;
            [a, b].forEach(x => x.classList.add('miss'));
            status.textContent = 'Not a match. Try again!';
            setTimeout(() => {
              [a, b].forEach(x => x.classList.remove('miss'));
              status.textContent = 'Matched ' + matched + ' of ' + pairs.length;
              busy = false;
            }, 650);
          }
        }));
      }
      function win() {
        panel.innerHTML =
          '<div class="win"><span class="badge-pass">✓ ' + l.match.length + ' / ' + l.match.length + ' matched</span>' +
          '<p class="win-big">You matched them all!</p>' +
          '<p>Every word found its meaning. Play again to get even faster.</p>' +
          '<button class="btn" type="button">Play again</button></div>';
        panel.querySelector('button').addEventListener('click', play);
      }
      play();
    },

    quiz(panel, l) {
      VPLQuiz(panel, l.quiz, {
        passIf: (s, t) => s / t >= PASS_RATE,
        passLabel: 'Quiz passed! Checkmark earned',
        failHint: 'Score 80% or higher to earn this lesson\'s checkmark.',
        onFinish: (s, t, passed) => {
          if (passed) {
            VPLStore.set(passedKey(l.id), '1');
            const eb = app.querySelector('.lesson-head .eyebrow');
            if (eb) eb.textContent = 'Lesson ' + l.id + ' · ✓ Quiz passed';
          }
        }
      });
    },

    study(panel, l) {
      // Study items are trusted content from lessons.js and may contain <b> tags.
      panel.innerHTML = '<div class="study">' + l.study.map(s =>
        '<section class="study-sec"><h3>' + esc(s.h) + '</h3><ul>' +
        s.items.map(it => '<li>' + it + '</li>').join('') + '</ul></section>').join('') + '</div>';
    },

    cram(panel, l) {
      panel.innerHTML =
        '<div class="cram-wrap"><p class="cram-title">Lesson ' + l.id + ' cram guide: ' + esc(l.title) + '</p>' +
        '<ol class="cram">' + l.cram.map(c => '<li>' + esc(c) + '</li>').join('') + '</ol></div>';
    },

    drill(panel, l) {
      let si = 0, count = 0;
      const norm = s => s.toLowerCase().replace(/\s+/g, ' ').trim();

      function render() {
        const target = l.drill[si];
        panel.innerHTML =
          '<div class="drill">' +
            '<div class="drill-top"><span>Sentence ' + (si + 1) + ' of ' + l.drill.length + '</span>' +
              (si < l.drill.length - 1 ? '<button type="button" class="skip">Skip to next sentence →</button>' : '') + '</div>' +
            '<p class="drill-target"></p>' +
            '<form class="drill-form" autocomplete="off">' +
              '<label class="sr-only" for="drill-in">Type the sentence</label>' +
              '<input id="drill-in" type="text" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Type the sentence here">' +
              '<button class="btn" type="submit">Check</button>' +
            '</form>' +
            '<p class="drill-msg" aria-live="polite"></p>' +
            '<p class="drill-count"><span class="n">' + count + '</span> / ' + DRILL_GOAL + '</p>' +
            '<div class="progress"><span style="width:' + (count / DRILL_GOAL * 100) + '%"></span></div>' +
          '</div>';
        panel.querySelector('.drill-target').textContent = target;
        const input = panel.querySelector('input'), msg = panel.querySelector('.drill-msg');
        input.addEventListener('paste', e => { e.preventDefault(); msg.textContent = 'Type it out yourself. That\'s how it sticks!'; msg.className = 'drill-msg bad'; });
        const skip = panel.querySelector('.skip');
        if (skip) skip.addEventListener('click', () => { si++; count = 0; render(); });
        panel.querySelector('form').addEventListener('submit', e => {
          e.preventDefault();
          if (norm(input.value) === norm(target)) {
            count++;
            input.value = '';
            panel.querySelector('.n').textContent = count;
            panel.querySelector('.progress span').style.width = (count / DRILL_GOAL * 100) + '%';
            if (count >= DRILL_GOAL) return done();
            msg.textContent = 'Nice! Type it again.';
            msg.className = 'drill-msg good';
          } else {
            msg.textContent = 'Not quite, look closely and try again.';
            msg.className = 'drill-msg bad';
          }
          input.focus();
        });
        input.focus({ preventScroll: true });
      }

      function done() {
        const last = si === l.drill.length - 1;
        panel.innerHTML =
          '<div class="drill drill-done">' +
            '<span class="badge-pass">✓ ' + DRILL_GOAL + ' / ' + DRILL_GOAL + '</span>' +
            '<p class="drill-target"></p>' +
            '<p class="quiz-msg">You typed it ' + DRILL_GOAL + ' times. It\'s locked in!</p>' +
            '<button class="btn" type="button">' + (last ? 'Start over from sentence 1' : 'Next sentence →') + '</button>' +
          '</div>';
        panel.querySelector('.drill-target').textContent = l.drill[si];
        panel.querySelector('button').addEventListener('click', () => {
          si = last ? 0 : si + 1;
          count = 0;
          render();
        });
      }
      render();
    }
  };

  /* ---------- Router ---------- */
  let lastLesson = null;
  function route() {
    const m = location.hash.match(/^#lesson\/(\d+)(?:\/(\w+))?/);
    const lesson = m && LESSONS.find(l => String(l.id) === m[1]);
    if (lesson) {
      const tab = TABS.some(t => t[0] === m[2]) ? m[2] : 'learn';
      renderLesson(lesson, tab);
      if (lastLesson !== lesson.id) window.scrollTo(0, 0);
      lastLesson = lesson.id;
    } else {
      renderHome();
      window.scrollTo(0, 0);
      lastLesson = null;
    }
  }
  window.addEventListener('hashchange', route);
  route();

  const out = document.getElementById('signout');
  if (out) out.addEventListener('click', () => VPLStore.del('vpl_signed_in'));
})();
