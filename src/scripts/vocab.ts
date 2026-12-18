// Vocabulary lesson behaviour: tabs, audio by code, and the exercises.
// Data comes from <script type="application/json" id="vocab-data"> rendered by the page, already in the page language.

type Any = any; // eslint-disable-line @typescript-eslint/no-explicit-any
const dataEl = document.getElementById('vocab-data');
if (dataEl) init(JSON.parse(dataEl.textContent || '{}'));

function init(D: Any) {
  const ui: Record<string, string> = D.ui;
  const fmt = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ''));
  const plain = (s: string) => s.replace(/\u0301/g, '');
  const norm = (s: string) => plain(s).toLowerCase().replace(/['’`]/g, 'ʼ').replace(/\s+/g, ' ').trim();
  const shuffle = <T,>(a: T[]) => { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const cards: Any[] = D.cards;
  const byId: Record<string, Any> = Object.fromEntries(cards.map((c) => [c.id, c]));

  /* ---------- toast + audio ---------- */
  const toastEl = document.getElementById('vx-toast')!;
  let tt = 0;
  const toast = (m: string) => { toastEl.textContent = m; toastEl.classList.add('on'); clearTimeout(tt); tt = window.setTimeout(() => toastEl.classList.remove('on'), 2600); };
  let player: HTMLAudioElement | null = null;
  const say = (code?: string, quiet = false) => {
    if (!code) return;
    const url = D.audio[code];
    if (!url) { if (!quiet) toast(ui.audioSoon); return; }
    player?.pause(); player = new Audio(url); player.play().catch(() => {});
  };
  document.addEventListener('click', (e) => {
    const t = (e.target as HTMLElement).closest('[data-code]') as HTMLElement | null;
    if (t) say(t.dataset.code);
  });
  document.querySelectorAll<HTMLElement>('.house .room').forEach((r) => r.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); say(r.dataset.code); }
  }));
  const hide = document.getElementById('vx-hide');
  hide?.addEventListener('click', () => {
    const on = document.querySelector('.house')!.classList.toggle('hide');
    hide.setAttribute('aria-pressed', String(on)); hide.textContent = on ? ui.showNames : ui.hideNames;
  });

  /* ---------- tabs ---------- */
  const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>('.tabs [role="tab"]'));
  const show = (id: string, focus = false) => tabs.forEach((t) => {
    const on = t.dataset.tab === id;
    t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1;
    const p = document.getElementById('panel-' + t.dataset.tab); if (p) p.hidden = !on;
    if (on && focus) t.focus();
  });
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => { show(t.dataset.tab!); history.replaceState(null, '', '#' + t.dataset.tab); });
    t.addEventListener('keydown', (e) => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return;
      const n = tabs[(i + d + tabs.length) % tabs.length]; show(n.dataset.tab!, true); history.replaceState(null, '', '#' + n.dataset.tab);
    });
  });
  document.querySelectorAll<HTMLElement>('[data-go]').forEach((b) => b.addEventListener('click', () => { show(b.dataset.go!); scrollTo({ top: 0 }); history.replaceState(null, '', '#' + b.dataset.go); }));
  const h = location.hash.slice(1); if (tabs.some((t) => t.dataset.tab === h)) show(h);

  /* ---------- engines ---------- */
  type Score = (got: number, total: number) => void;
  const why = (ok: boolean, text: string) => `<b class="${ok ? 'okt' : 'badt'}">${ok ? ui.correct : ui.notQuite}</b> ${text || ''}`;

  function shell(parent: HTMLElement, n: number, ex: Any, run: (b: HTMLElement, s: Score) => void) {
    const s = document.createElement('section'); s.className = 'ex card';
    s.innerHTML = `<header><span class="num">${n}</span><div><h3>${ex.title}</h3><p>${ex.instr}</p></div><span class="score" aria-live="polite"></span><button class="btn btn-ghost sm" type="button">${ui.again}</button></header><div class="body"></div>`;
    parent.append(s);
    const b = s.querySelector<HTMLElement>('.body')!, sc = s.querySelector<HTMLElement>('.score')!;
    const go = () => { b.innerHTML = ''; sc.textContent = ''; run(b, (g, t) => (sc.textContent = `${g} / ${t}`)); };
    s.querySelector<HTMLButtonElement>('header .btn')!.onclick = go; go();
  }

  function mcq(b: HTMLElement, score: Score, qs: Any[]) {
    let got = 0;
    qs.forEach((q, i) => {
      const a = q.a ?? 0, d = document.createElement('div'); d.className = 'q';
      const os = q.o.map((t: string, k: number) => ({ t, k })), opts = q.fixed ? os : shuffle(os);
      d.innerHTML = `${q.pic ? `<div class="qpic">${q.pic}</div>` : ''}<div class="qt"><span class="qn">${i + 1}</span> <span lang="uk">${q.q}</span></div><div class="opts">${opts.map((o: Any) => `<button type="button" class="opt" lang="uk" data-k="${o.k}">${o.t}</button>`).join('')}</div><p class="why" hidden></p>`;
      d.querySelectorAll<HTMLButtonElement>('.opt').forEach((btn) => (btn.onclick = () => {
        if (d.dataset.done) return; d.dataset.done = '1';
        const ok = +btn.dataset.k! === a; if (ok) got++;
        btn.classList.add(ok ? 'ok' : 'bad'); if (!ok) d.querySelector(`.opt[data-k="${a}"]`)!.classList.add('ok');
        d.querySelectorAll<HTMLButtonElement>('.opt').forEach((x) => (x.disabled = true));
        const w = d.querySelector<HTMLElement>('.why')!; w.hidden = false; w.innerHTML = why(ok, q.why);
        score(got, qs.length);
      }));
      b.append(d);
    });
    score(0, qs.length);
  }

  function memory(b: HTMLElement, score: Score, items: Any[]) {
    const pick = shuffle(items).slice(0, 6);
    const cs = shuffle(pick.flatMap((p) => [{ k: p.id, h: `<span class="mp">${p.pic}</span>`, p }, { k: p.id, h: `<span class="mw" lang="uk">${p.uk}</span>`, p }]));
    b.innerHTML = `<div class="mem">${cs.map((c, i) => `<button type="button" class="mc" data-i="${i}" aria-label="${i + 1}"><span class="cv" aria-hidden="true">Ї</span><span class="fc">${c.h}</span></button>`).join('')}</div><p class="msg" aria-live="polite">${ui.moves}: 0</p>`;
    let open: HTMLElement[] = [], lock = false, moves = 0, m = 0;
    b.querySelectorAll<HTMLElement>('.mc').forEach((el) => (el.onclick = () => {
      if (lock || el.classList.contains('open') || el.classList.contains('done')) return;
      el.classList.add('open'); open.push(el); if (open.length < 2) return;
      moves++; const [x, y] = open; open = [];
      const A = cs[+x.dataset.i!], B = cs[+y.dataset.i!];
      if (A.k === B.k) { x.classList.add('done'); y.classList.add('done'); m++; score(m, 6); say(A.p.code, true); }
      else { lock = true; setTimeout(() => { x.classList.remove('open'); y.classList.remove('open'); lock = false; }, 950); }
      b.querySelector('.msg')!.textContent = m === 6 ? fmt(ui.allPairs, { n: moves }) : `${ui.moves}: ${moves}`;
    }));
    score(0, 6);
  }

  function scramble(b: HTMLElement, score: Score, words: Any[]) {
    let i = 0, got = 0;
    const draw = () => {
      if (i >= words.length) { b.innerHTML = `<p class="why">${why(true, fmt(ui.scrDone, { g: got, n: words.length }))}</p>`; return; }
      const w = words[i], target = [...plain(w.uk)];
      let tiles: string[]; do { tiles = shuffle(target); } while (tiles.join('') === target.join(''));
      let pick: { ch: string; el: HTMLButtonElement }[] = [], tries = 0, solved = false;
      b.innerHTML = `<div class="scr"><div class="scrpic">${w.pic}</div><div><p class="prog">${fmt(ui.wordOf, { i: i + 1, n: words.length })}</p><div class="slots" lang="uk">${target.map(() => '<span class="slot"></span>').join('')}</div><div class="tiles" lang="uk">${tiles.map((t, j) => `<button type="button" data-j="${j}">${t}</button>`).join('')}</div><div class="row"><button type="button" class="btn btn-ghost sm" data-a="back">⌫ ${ui.undo}</button><button type="button" class="btn btn-ghost sm" data-a="hint">${ui.hint}</button></div><p class="why" hidden></p></div></div>`;
      const slots = Array.from(b.querySelectorAll<HTMLElement>('.slot')), wEl = b.querySelector<HTMLElement>('.why')!, tileEls = Array.from(b.querySelectorAll<HTMLButtonElement>('.tiles button'));
      const paint = () => slots.forEach((s, k) => (s.textContent = pick[k]?.ch ?? ''));
      tileEls.forEach((el) => (el.onclick = () => {
        if (solved || pick.length >= target.length) return;
        el.disabled = true; pick.push({ ch: tiles[+el.dataset.j!], el }); paint();
        if (pick.length < target.length) return;
        if (pick.map((p) => p.ch).join('') === target.join('')) {
          solved = true; if (!tries) got++; score(got, words.length); slots.forEach((s) => s.classList.add('ok'));
          wEl.hidden = false; wEl.innerHTML = `${why(true, `<span lang="uk">${w.uk}</span> – ${w.tr}`)} <button type="button" class="btn btn-primary sm">${ui.nextWord}</button>`;
          say(w.code, true);
          wEl.querySelector<HTMLButtonElement>('button')!.onclick = () => { i++; draw(); };
          tileEls.forEach((t) => (t.disabled = true));
        } else { tries++; slots.forEach((s) => s.classList.add('bad')); wEl.hidden = false; wEl.innerHTML = why(false, ui.undoLetters); }
      }));
      b.querySelector<HTMLButtonElement>('[data-a=back]')!.onclick = () => {
        if (solved) return; const p = pick.pop();
        if (p) { p.el.disabled = false; paint(); slots.forEach((s) => s.classList.remove('bad')); wEl.hidden = true; }
      };
      b.querySelector<HTMLButtonElement>('[data-a=hint]')!.onclick = () => {
        if (solved) return; tries++;
        while (pick.length) pick.pop()!.el.disabled = false;
        paint(); slots.forEach((s) => s.classList.remove('bad'));
        tileEls.find((t) => !t.disabled && tiles[+t.dataset.j!] === target[0])?.click();
        wEl.hidden = false; wEl.innerHTML = fmt(ui.means, { w: w.tr });
      };
    };
    score(0, words.length); draw();
  }

  function sorter(b: HTMLElement, score: Score, items: Any[], bins: Any[]) {
    let sel: HTMLElement | null = null, got = 0;
    b.innerHTML = `<p class="muted hintline">${ui.sortHint}</p><div class="chips">${items.map((it, i) => `<button type="button" class="chip" data-i="${i}"><span lang="uk">${it.uk}</span><small>${it.tr}</small></button>`).join('')}</div><div class="bins">${bins.map((bn) => `<button type="button" class="bin" data-b="${bn.id}">${bn.pic}<b lang="uk">${bn.uk}</b><span class="in" lang="uk"></span></button>`).join('')}</div><p class="why" hidden aria-live="polite"></p>`;
    const w = b.querySelector<HTMLElement>('.why')!;
    b.querySelectorAll<HTMLElement>('.chip').forEach((c) => (c.onclick = () => { b.querySelectorAll('.chip').forEach((x) => x.classList.remove('sel')); sel = c; c.classList.add('sel'); }));
    b.querySelectorAll<HTMLElement>('.bin').forEach((bn) => (bn.onclick = () => {
      if (!sel) { toast(ui.chooseFirst); return; }
      const it = items[+sel.dataset.i!]; w.hidden = false;
      if (it.bin.includes(bn.dataset.b)) {
        bn.querySelector('.in')!.insertAdjacentHTML('beforeend', `<span>${it.uk}</span>`); sel.remove(); sel = null; got++; score(got, items.length);
        w.innerHTML = got === items.length ? `<b class="okt">${ui.allPlaced}</b>` : `<b class="okt">${ui.yes}</b> <span lang="uk">${it.uk}</span> – ${it.tr}.${it.note ? ' ' + it.note : ''}`;
        say(it.code, true);
      } else {
        bn.classList.add('bad'); setTimeout(() => bn.classList.remove('bad'), 700);
        w.innerHTML = `<b class="badt">${ui.notThere}</b> ${fmt(ui.whereUsually, { uk: it.uk, w: it.tr })}`;
      }
    }));
    score(0, items.length);
  }

  function orderer(b: HTMLElement, score: Score, sets: Any[]) {
    let got = 0;
    sets.forEach((st, si) => {
      const d = document.createElement('div'); d.className = 'q';
      const draw = () => {
        const seq: number[] = [];
        d.innerHTML = `<div class="qt"><span class="qn">${si + 1}</span> ${st.t}</div><div class="axis"><span>${st.from}</span><span>${st.to}</span></div><ol class="seq" lang="uk"></ol><div class="opts">${shuffle(st.i.map((t: string, k: number) => ({ t, k }))).map((o: Any) => `<button type="button" class="opt" lang="uk" data-k="${o.k}">${o.t}</button>`).join('')}</div><p class="why" hidden></p>`;
        const ol = d.querySelector<HTMLElement>('.seq')!, w = d.querySelector<HTMLElement>('.why')!;
        d.querySelectorAll<HTMLButtonElement>('.opt').forEach((btn) => (btn.onclick = () => {
          btn.disabled = true; btn.classList.add('used'); seq.push(+btn.dataset.k!); ol.insertAdjacentHTML('beforeend', `<li>${st.i[+btn.dataset.k!]}</li>`);
          if (seq.length < st.i.length) return;
          const ok = seq.every((k, j) => k === j); if (ok) got++; score(got, sets.length);
          ol.classList.add(ok ? 'ok' : 'bad'); w.hidden = false;
          w.innerHTML = ok ? why(true, st.why) : `${why(false, `${ui.orderIs} <span lang="uk">${st.i.join(' → ')}</span>. ${st.why}`)} <button type="button" class="btn btn-ghost sm">${ui.tryAgain}</button>`;
          w.querySelector<HTMLButtonElement>('button')?.addEventListener('click', draw);
        }));
      };
      draw(); b.append(d);
    });
    score(0, sets.length);
  }

  function gaps(b: HTMLElement, score: Score, g: Any) {
    const opts = shuffle(g.bank.map((t: string, k: number) => ({ t, k })));
    const html = g.text.replace(/\{(\d+)\}/g, (_: string, n: string) => `<span class="gap"><sup>${+n + 1}</sup><select data-n="${n}" aria-label="${+n + 1}"><option value="">…</option>${opts.map((o: Any) => `<option value="${o.k}">${o.t}</option>`).join('')}</select></span>`);
    b.innerHTML = `<div class="bank" lang="uk">${g.bank.map((t: string) => `<span>${t}</span>`).join('')}</div><p class="gt" lang="uk">${html}</p><div class="row"><button type="button" class="btn btn-primary">${ui.check}</button><button type="button" class="btn btn-ghost" data-code="${g.code}">▶ ${ui.listen}</button></div><ol class="whys"></ol>`;
    b.querySelector<HTMLButtonElement>('.btn-primary')!.onclick = () => {
      let got = 0; const out: string[] = [];
      b.querySelectorAll<HTMLSelectElement>('select').forEach((s) => {
        const n = +s.dataset.n!, ok = s.value !== '' && +s.value === g.ans[n];
        s.classList.toggle('ok', ok); s.classList.toggle('bad', !ok); if (ok) got++;
        out.push(`<li class="${ok ? 'k' : 'x'}"><b lang="uk">${n + 1}. ${g.bank[g.ans[n]]}</b> – ${g.why[n]}</li>`);
      });
      score(got, g.ans.length); b.querySelector('.whys')!.innerHTML = out.join('');
    };
    score(0, g.ans.length);
  }

  function family(b: HTMLElement, score: Score, f: Any) {
    b.innerHTML = `<div class="scroll"><table class="fam"><thead><tr>${f.heads.map((h: string) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${f.rows.map((r: Any[], i: number) => `<tr>${r.map((c, j) => typeof c === 'string' ? `<td class="given" lang="uk">${c}</td>` : `<td><input lang="uk" data-r="${i}" data-c="${j}" autocomplete="off" spellcheck="false" placeholder="${c[0][0]}…" aria-label="${f.heads[j]} ${i + 1}"></td>`).join('')}</tr>`).join('')}</tbody></table></div><div class="row"><button type="button" class="btn btn-primary">${ui.check}</button><button type="button" class="btn btn-ghost" data-a="show">${ui.showAnswers}</button></div><p class="why" hidden></p>`;
    const ins = Array.from(b.querySelectorAll<HTMLInputElement>('input')), cell = (inp: HTMLInputElement) => f.rows[+inp.dataset.r!][+inp.dataset.c!] as string[];
    b.querySelector<HTMLButtonElement>('.btn-primary')!.onclick = () => {
      let got = 0;
      ins.forEach((inp) => { const ok = cell(inp).some((a) => norm(a) === norm(inp.value)); inp.classList.toggle('ok', ok); inp.classList.toggle('bad', !ok); if (ok) got++; });
      score(got, ins.length);
      const w = b.querySelector<HTMLElement>('.why')!; w.hidden = false;
      w.innerHTML = got === ins.length ? `<b class="okt">${ui.allCorrect}</b>` : `<b class="badt">${fmt(ui.famBad, { n: ins.length - got })}</b>`;
    };
    b.querySelector<HTMLButtonElement>('[data-a=show]')!.onclick = () => ins.forEach((inp) => { inp.value = cell(inp).join(' / '); inp.classList.add('shown'); inp.classList.remove('bad'); });
    score(0, ins.length);
  }

  function quiz(b: HTMLElement, _s: Score, z: Any) {
    b.innerHTML = z.q.map((q: Any, i: number) => `<div class="q"><div class="qt"><span class="qn">${i + 1}</span> <span lang="uk">${q.t}</span></div><div class="opts">${z.a.map((a: string, k: number) => `<button type="button" class="opt" lang="uk" data-q="${i}" data-k="${k}" aria-pressed="false">${a}</button>`).join('')}</div></div>`).join('') + `<button type="button" class="btn btn-primary">${ui.result}</button><div class="res" hidden></div>`;
    const ans: Record<string, number> = {};
    b.querySelectorAll<HTMLButtonElement>('.opt').forEach((o) => (o.onclick = () => {
      const q = o.dataset.q!;
      b.querySelectorAll(`.opt[data-q="${q}"]`).forEach((x) => { x.classList.remove('pick'); x.setAttribute('aria-pressed', 'false'); });
      o.classList.add('pick'); o.setAttribute('aria-pressed', 'true'); ans[q] = +o.dataset.k!;
    }));
    b.querySelector<HTMLButtonElement>('.btn-primary')!.onclick = () => {
      if (Object.keys(ans).length < z.q.length) { toast(ui.answerAll); return; }
      let l = 0, o = 0; z.q.forEach((q: Any, i: number) => { const p = 2 - ans[i]; if (q.s === 'l') l += p; else o += p; });
      const r = l - o > 1 ? z.r[0] : o - l > 1 ? z.r[1] : z.r[2], res = b.querySelector<HTMLElement>('.res')!;
      res.hidden = false; res.innerHTML = `<h4 lang="uk">${r.t}</h4><p>${r.d}</p><p><b>${ui.nowSpeak}</b> ${r.talk ?? z.talk}</p>`;
    };
  }

  function writer(b: HTMLElement, _s: Score, w: Any) {
    b.innerHTML = `<p class="ukl" lang="uk">${w.task}</p><p class="tr muted">${w.taskTr}</p><textarea lang="uk" rows="8" placeholder="${w.ph}" aria-label="${w.title}"></textarea><div class="wc muted"></div><ul class="checks">${w.checks.map((c: Any) => `<li><span class="tick" aria-hidden="true"></span>${c.t}</li>`).join('')}</ul><details class="model"><summary>${ui.model}</summary><p lang="uk">${w.model}</p>${w.code ? `<button type="button" class="btn btn-ghost sm" data-code="${w.code}">▶ ${ui.listen}</button>` : ''}</details>`;
    const ta = b.querySelector('textarea')!, lis = Array.from(b.querySelectorAll('.checks li')), wc = b.querySelector('.wc')!;
    const ok = (c: Any, t: string, n: number) => c.words ? n >= c.words : c.re ? new RegExp(c.re).test(t) : c.any.filter((s: string) => t.includes(s)).length >= c.n;
    const upd = () => {
      const t = ' ' + norm(ta.value).replace(/[.,!?;:«»–()]/g, ' ').replace(/\s+/g, ' ') + ' ';
      const n = (ta.value.match(/[\p{L}\u0301ʼ'’-]+/gu) || []).length;
      wc.textContent = fmt(ui.wordCount, { n, min: w.min, max: w.max });
      w.checks.forEach((c: Any, i: number) => lis[i].classList.toggle('on', ok(c, t, n)));
    };
    ta.addEventListener('input', upd); upd();
  }

  /* ---------- build ---------- */
  const root = document.getElementById('vx-exercises');
  if (!root) return;
  D.exercises.forEach((ex: Any, i: number) => {
    const n = i + 1;
    if (ex.kind === 'memory') shell(root, n, ex, (b, s) => memory(b, s, cards));
    if (ex.kind === 'scramble') shell(root, n, ex, (b, s) => scramble(b, s, shuffle(ex.ids.map((id: string) => byId[id]))));
    if (ex.kind === 'sort') shell(root, n, ex, (b, s) => sorter(b, s, ex.items, ex.bins.map((id: string) => byId[id])));
    if (ex.kind === 'mcq') shell(root, n, ex, (b, s) => mcq(b, s, ex.qs));
    if (ex.kind === 'order') shell(root, n, ex, (b, s) => orderer(b, s, ex.sets));
    if (ex.kind === 'gaps') shell(root, n, ex, (b, s) => gaps(b, s, ex));
    if (ex.kind === 'family') shell(root, n, ex, (b, s) => family(b, s, ex));
    if (ex.kind === 'quiz') shell(root, n, ex, (b, s) => quiz(b, s, ex));
    if (ex.kind === 'write') shell(root, n, ex, (b, s) => writer(b, s, ex));
    if (ex.kind === 'faces') shell(root, n, ex, (b, s) => mcq(b, s, shuffle(cards).slice(0, 6).map((x) => ({
      pic: x.pic, q: 'Він…', o: [x.uk, ...shuffle(cards.filter((y) => y !== x)).slice(0, 3).map((y) => y.uk)], why: `<span lang="uk">${x.uk} / ${x.uk2}</span> – ${x.tr}.`,
    }))));
    if (ex.kind === 'calendar') shell(root, n, ex, (b, s) => {
      b.innerHTML = `<div class="scroll"><table class="cal" lang="uk"><thead><tr><th></th>${ex.days.map((d: string) => `<th>${d}</th>`).join('')}</tr></thead><tbody>${ex.rows.map(([ic, t, d]: Any) => `<tr><td>${ic}${t}</td>${d.map((x: number) => `<td>${x ? `<span class="dot" role="img" aria-label="✓"></span>` : ''}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
      const d = document.createElement('div'); b.append(d); mcq(d, s, ex.qs);
    });
    if (ex.kind === 'speak') shell(root, n, ex, (b) => {
      b.innerHTML = `<ol class="prompts" lang="uk">${ex.p.map((p: string) => `<li>${p}</li>`).join('')}</ol><details class="model"><summary>${ui.model}</summary><p lang="uk">${ex.model}</p></details>`;
    });
    if (ex.kind === 'plan') shell(root, n, ex, (b, s) => {
      b.innerHTML = `<div class="plan-wrap"><div class="ptext"><button type="button" class="btn btn-ghost sm" data-code="${ex.code}">▶ ${ui.listen}</button><p lang="uk">${ex.text}</p></div><div>${ex.svg}<div class="psel">${ex.cells.filter((c: Any) => c.n).map((c: Any) => `<label><b>${c.n}</b><select lang="uk" data-n="${c.n}" aria-label="${c.n}"><option value="">…</option>${ex.opts.map((id: string) => `<option value="${id}">${byId[id].uk}</option>`).join('')}</select></label>`).join('')}</div><button type="button" class="btn btn-primary">${ui.check}</button><p class="why" hidden></p></div></div><h4 class="tf-h">${ui.trueFalse}</h4><div class="tf"></div>`;
      b.querySelector<HTMLButtonElement>('.btn-primary')!.onclick = () => {
        let got = 0;
        b.querySelectorAll<HTMLSelectElement>('.psel select').forEach((sel) => {
          const c = ex.cells.find((c: Any) => String(c.n) === sel.dataset.n), ok = sel.value === c.a;
          sel.classList.toggle('ok', ok); sel.classList.toggle('bad', !ok); if (ok) got++;
        });
        s(got, 5); const w = b.querySelector<HTMLElement>('.why')!; w.hidden = false;
        w.innerHTML = got === 5 ? `<b class="okt">${ui.allCorrect}</b>` : `<b class="badt">${ui.planBad}</b>`;
      };
      mcq(b.querySelector<HTMLElement>('.tf')!, () => {}, ex.tf); s(0, 5);
    });
  });
}
