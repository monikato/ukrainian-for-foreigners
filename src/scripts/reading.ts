// Reading page exercises. Data comes from <script type="application/json" id="reading-data">,
// already in the page language (Ukrainian only from B1).

type Any = any; // eslint-disable-line @typescript-eslint/no-explicit-any
const el = document.getElementById('reading-data');
if (el) init(JSON.parse(el.textContent || '{}'));

function init(D: Any) {
  const ui: Record<string, string> = D.ui;
  const root = document.getElementById('rd-exercises');
  if (!root) return;
  const shuffle = <T,>(a: T[]) => { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const why = (ok: boolean, text: string) => `<b class="${ok ? 'okt' : 'badt'}">${ok ? ui.correct : ui.notQuite}</b> ${text || ''}`;
  type Score = (got: number, total: number) => void;

  function shell(n: number, ex: Any, run: (b: HTMLElement, s: Score) => void) {
    const s = document.createElement('section'); s.className = 'ex card';
    s.innerHTML = `<header><span class="num">${n}</span><div><h3>${ex.title}</h3>${ex.instr ? `<p>${ex.instr}</p>` : ''}</div><span class="score" aria-live="polite"></span><button class="btn btn-ghost sm" type="button">${ui.again}</button></header><div class="body"></div>`;
    root!.append(s);
    const b = s.querySelector<HTMLElement>('.body')!, sc = s.querySelector<HTMLElement>('.score')!;
    const go = () => { b.innerHTML = ''; sc.textContent = ''; run(b, (g, t) => (sc.textContent = `${g} / ${t}`)); };
    s.querySelector<HTMLButtonElement>('header .btn')!.onclick = go; go();
  }

  /** One question at a time: shared options (true/false, names, paragraphs) keep their order; own options are shuffled. */
  function choice(b: HTMLElement, score: Score, ex: Any) {
    let got = 0;
    ex.qs.forEach((q: Any, i: number) => {
      const d = document.createElement('div'); d.className = 'q';
      const fixed = !q.o; const list: string[] = q.o ?? ex.options;
      const os = list.map((t, k) => ({ t, k })), opts = fixed ? os : shuffle(os);
      d.innerHTML = `<div class="qt"><span class="qn">${i + 1}</span> <span lang="uk">${q.q}</span></div><div class="opts">${opts.map((o) => `<button type="button" class="opt" data-k="${o.k}">${o.t}</button>`).join('')}</div><p class="why" hidden></p>`;
      d.querySelectorAll<HTMLButtonElement>('.opt').forEach((btn) => (btn.onclick = () => {
        if (d.dataset.done) return; d.dataset.done = '1';
        const ok = +btn.dataset.k! === q.a; if (ok) got++;
        btn.classList.add(ok ? 'ok' : 'bad'); if (!ok) d.querySelector(`.opt[data-k="${q.a}"]`)!.classList.add('ok');
        d.querySelectorAll<HTMLButtonElement>('.opt').forEach((x) => (x.disabled = true));
        const w = d.querySelector<HTMLElement>('.why')!; w.hidden = false; w.innerHTML = why(ok, q.why);
        score(got, ex.qs.length);
      }));
      b.append(d);
    });
    score(0, ex.qs.length);
  }

  /** A partner for each item from one list, checked together. */
  function match(b: HTMLElement, score: Score, ex: Any) {
    const opts = shuffle(ex.choices.map((t: string, k: number) => ({ t, k })));
    b.innerHTML = ex.items.map((it: string, i: number) => `<div class="mrow"><b lang="uk">${it}</b><select data-i="${i}" aria-label="${it}"><option value="">${ui.choose}</option>${opts.map((o: Any) => `<option value="${o.k}">${o.t}</option>`).join('')}</select><p class="mwhy" hidden></p></div>`).join('')
      + `<div class="row"><button type="button" class="btn btn-primary">${ui.check}</button></div><p class="why" hidden aria-live="polite"></p>${ex.note ? `<p class="note" hidden>${ex.note}</p>` : ''}`;
    const sels = Array.from(b.querySelectorAll<HTMLSelectElement>('select'));
    b.querySelector<HTMLButtonElement>('.btn-primary')!.onclick = () => {
      const w = b.querySelector<HTMLElement>('.why')!; w.hidden = false;
      if (sels.some((s) => s.value === '')) { w.innerHTML = `<b class="badt">${ui.answerAll}</b>`; return; }
      let got = 0;
      sels.forEach((s) => {
        const i = +s.dataset.i!, ok = +s.value === ex.ans[i]; if (ok) got++;
        s.classList.toggle('ok', ok); s.classList.toggle('bad', !ok);
        const m = s.parentElement!.querySelector<HTMLElement>('.mwhy')!;
        const extra = ex.why?.[i] ?? '';
        m.hidden = ok && !extra; m.innerHTML = ok ? extra : `${ui.rightIs} <b>${ex.choices[ex.ans[i]]}</b>${extra ? ' – ' + extra : ''}`;
      });
      score(got, sels.length);
      w.innerHTML = got === sels.length ? `<b class="okt">${ui.allCorrect}</b>` : `<b class="badt">${ui.score}: ${got} / ${sels.length}</b>`;
      const note = b.querySelector<HTMLElement>('.note'); if (note) note.hidden = false;
    };
    score(0, sels.length);
  }

  /** Tap the items from first to last. */
  function order(b: HTMLElement, score: Score, ex: Any) {
    const draw = () => {
      const seq: number[] = [];
      b.innerHTML = `<ol class="seq" lang="uk"></ol><div class="opts">${shuffle(ex.items.map((t: string, k: number) => ({ t, k }))).map((o: Any) => `<button type="button" class="opt" lang="uk" data-k="${o.k}">${o.t}</button>`).join('')}</div><div class="row"><button type="button" class="btn btn-ghost sm" data-a="undo">⌫ ${ui.undo}</button></div><p class="why" hidden></p>`;
      const ol = b.querySelector<HTMLElement>('.seq')!, w = b.querySelector<HTMLElement>('.why')!;
      const btns = Array.from(b.querySelectorAll<HTMLButtonElement>('.opt'));
      const paint = () => { ol.innerHTML = seq.map((k) => `<li>${ex.items[k]}</li>`).join(''); };
      btns.forEach((btn) => (btn.onclick = () => {
        btn.disabled = true; btn.classList.add('used'); seq.push(+btn.dataset.k!); paint();
        if (seq.length < ex.items.length) return;
        const ok = seq.every((k, j) => k === j);
        score(ok ? 1 : 0, 1); ol.classList.add(ok ? 'ok' : 'bad'); w.hidden = false;
        b.querySelector<HTMLElement>('[data-a=undo]')!.hidden = true;
        w.innerHTML = ok ? why(true, ex.why)
          : `${why(false, `${ui.orderIs} <span lang="uk">${ex.items.join(' → ')}</span> ${ex.why}`)} <button type="button" class="btn btn-ghost sm">${ui.tryAgain}</button>`;
        w.querySelector<HTMLButtonElement>('button')?.addEventListener('click', draw);
      }));
      b.querySelector<HTMLButtonElement>('[data-a=undo]')!.onclick = () => {
        const k = seq.pop(); if (k === undefined) return;
        const btn = btns.find((x) => +x.dataset.k! === k)!; btn.disabled = false; btn.classList.remove('used'); paint();
      };
    };
    score(0, 1); draw();
  }

  D.tasks.forEach((ex: Any, i: number) => {
    if (ex.kind === 'choice') shell(i + 1, ex, (b, s) => choice(b, s, ex));
    if (ex.kind === 'match') shell(i + 1, ex, (b, s) => match(b, s, ex));
    if (ex.kind === 'order') shell(i + 1, ex, (b, s) => order(b, s, ex));
  });
}
