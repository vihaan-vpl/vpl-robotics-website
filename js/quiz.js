/* Shared helpers + reusable multiple-choice quiz for VPL Robotics pages. */
(function () {
  // Small wrapper so the site still works when browser storage is blocked (private mode, etc.)
  window.VPLStore = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
    del(k) { try { localStorage.removeItem(k); } catch (e) {} }
  };

  window.vplShuffle = function (arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  /*
   * VPLQuiz(rootElement, questions, options)
   * questions: [{ q: "Question?", o: ["correct answer", "wrong", "wrong"] }]
   *            The FIRST option is always the correct one; options are shuffled when shown.
   * options:   { passIf(score, total) -> bool, passLabel, failHint, onFinish(score, total, passed) }
   */
  window.VPLQuiz = function (root, questions, opts) {
    opts = opts || {};
    let i = 0, score = 0, order = [];

    function start() {
      i = 0; score = 0;
      order = questions.map(q => ({
        q: q.q,
        options: vplShuffle(q.o.map((t, k) => ({ t, correct: k === 0 })))
      }));
      show();
    }

    function show() {
      const cur = order[i];
      root.innerHTML =
        '<div class="quiz">' +
          '<div class="quiz-top"><span>Question ' + (i + 1) + ' of ' + order.length + '</span>' +
          '<span class="quiz-score">Score: ' + score + '</span></div>' +
          '<div class="progress"><span style="width:' + (i / order.length * 100) + '%"></span></div>' +
          '<h3 class="quiz-q"></h3>' +
          '<div class="quiz-options"></div>' +
          '<p class="quiz-feedback" aria-live="polite"></p>' +
          '<button class="btn quiz-next" hidden>' + (i + 1 < order.length ? 'Next question →' : 'See my score') + '</button>' +
        '</div>';
      root.querySelector('.quiz-q').textContent = cur.q;
      const box = root.querySelector('.quiz-options');
      cur.options.forEach((o, k) => {
        const b = document.createElement('button');
        b.className = 'quiz-opt';
        b.textContent = o.t;
        b.addEventListener('click', () => answer(k));
        box.appendChild(b);
      });
      root.querySelector('.quiz-next').addEventListener('click', () => {
        i++;
        if (i < order.length) show(); else finish();
      });
    }

    function answer(k) {
      const cur = order[i];
      const btns = root.querySelectorAll('.quiz-opt');
      const fb = root.querySelector('.quiz-feedback');
      btns.forEach((b, n) => {
        b.disabled = true;
        if (cur.options[n].correct) b.classList.add('right');
      });
      if (cur.options[k].correct) {
        score++;
        fb.textContent = 'Correct! Nice work.';
        fb.className = 'quiz-feedback good';
      } else {
        btns[k].classList.add('wrong');
        fb.textContent = 'Not quite. The right answer is shown in green.';
        fb.className = 'quiz-feedback bad';
      }
      root.querySelector('.quiz-score').textContent = 'Score: ' + score;
      const next = root.querySelector('.quiz-next');
      next.hidden = false;
      next.focus({ preventScroll: true });
    }

    function finish() {
      const total = order.length;
      const passed = opts.passIf ? opts.passIf(score, total) : null;
      const msg = score === total ? 'Perfect score! You really know this.'
        : score / total >= 0.6 ? 'Great job! Try again to go for a perfect score.'
        : 'Good try! Review the lesson and give it another go.';
      root.innerHTML =
        '<div class="quiz quiz-done">' +
          (passed === true ? '<span class="badge-pass">✓ ' + (opts.passLabel || 'Passed') + '</span>' : '') +
          '<p class="quiz-final">' + score + ' / ' + total + '</p>' +
          '<p class="quiz-msg">' + msg + '</p>' +
          (passed === false && opts.failHint ? '<p class="quiz-hint">' + opts.failHint + '</p>' : '') +
          '<button class="btn quiz-retry">Try again</button>' +
        '</div>';
      root.querySelector('.quiz-retry').addEventListener('click', start);
      if (opts.onFinish) opts.onFinish(score, total, passed);
    }

    start();
  };
})();
