// Lesson page behaviour: tabs, "listen – record yourself – compare" boxes, and the exercises.
// The recording never leaves the browser.

type UI = Record<string, string>;
interface ChoiceItem { kind: 'choice'; show: string; hide: boolean; audio: string; correct: number; explain: string; after: string; options: { label: string; uk: boolean }[] }
interface BuildItem { kind: 'build'; target: string; tr: string; audio: string }
interface Part { title: string; question: string; sayTitle: string; sayText: string; say: { text: string; audio: string }[]; items: (ChoiceItem | BuildItem)[] }
interface Ex { id: string; title: string; teaser: string; ruleTitle: string; rule: string; parts: Part[] }

const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector(sel) as T | null;
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => Array.from(root.querySelectorAll(sel)) as T[];
const el = (tag: string, attrs: Record<string, string> = {}, ...kids: (Node | string)[]) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  for (const k of kids) n.append(k);
  return n;
};
const shuffle = <T,>(a: T[], seed: number) => {
  const r = a.slice(); let s = seed + 1;
  for (let i = r.length - 1; i > 0; i--) { s = (s * 9301 + 49297) % 233280; const j = Math.floor((s / 233280) * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
  return r;
};

/* ---------- audio ---------- */
let player: HTMLAudioElement | null = null;
const play = (url: string) => new Promise<void>((res) => {
  if (!url) return res();
  player?.pause();
  player = new Audio(url);
  player.onended = () => res(); player.onerror = () => res();
  player.play().catch(() => res());
});

/* ---------- practice box: listen, record yourself, compare ---------- */
class PracticeBox {
  root: HTMLElement; ui: UI; audio = ''; audio2 = ''; mine = ''; rec: MediaRecorder | null = null; chunks: Blob[] = [];
  constructor(root: HTMLElement, ui: UI) {
    this.root = root; this.ui = ui;
    root.addEventListener('click', (e) => {
      const b = (e.target as HTMLElement).closest('[data-act]') as HTMLElement | null;
      if (!b) return;
      const act = b.dataset.act;
      if (act === 'listen') play(this.audio);
      if (act === 'listen2') play(this.audio2);
      if (act === 'rec') this.toggleRec(b);
      if (act === 'you') play(this.mine);
      if (act === 'both') play(this.audio).then(() => play(this.mine));
    });
  }
  set(src: HTMLElement) {
    const d = src.dataset;
    const put = (k: string, v?: string) => { const n = $('[data-pb-' + k + ']', this.root); if (n && v !== undefined) n.textContent = v; };
    put('text', d.text); put('big', d.big); put('hint', d.hint); put('tr', d.tr); if (d.lat) put('lat', '[' + d.lat + ']');
    this.audio = d.audio ?? ''; this.audio2 = d.audio2 ?? '';
    this.mine = '';
    this.showMine(false);
    const soon = $('[data-pb-soon]', this.root); if (soon) soon.hidden = !!this.audio;
    $$<HTMLButtonElement>('[data-act="listen"],[data-act="listen2"]', this.root).forEach((b) => {
      const has = b.dataset.act === 'listen' ? !!this.audio : !!this.audio2;
      b.disabled = !has;
    });
  }
  showMine(on: boolean) {
    const you = $('[data-act="you"]', this.root); const both = $('[data-act="both"]', this.root);
    if (you) you.hidden = !on; if (both) both.hidden = !on || !this.audio;
  }
  async toggleRec(btn: HTMLElement) {
    const status = $('[data-pb-status]', this.root);
    if (this.rec && this.rec.state === 'recording') { this.rec.stop(); return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      this.chunks = [];
      this.rec = new MediaRecorder(stream);
      this.rec.ondataavailable = (e) => this.chunks.push(e.data);
      this.rec.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        if (this.mine) URL.revokeObjectURL(this.mine);
        this.mine = URL.createObjectURL(new Blob(this.chunks, { type: this.rec?.mimeType || 'audio/webm' }));
        btn.textContent = '● ' + this.ui.record; btn.classList.remove('is-rec');
        if (status) status.textContent = this.ui.recHelp ?? status.dataset.help ?? '';
        this.showMine(true);
        play(this.mine);
      };
      this.rec.start();
      btn.textContent = '■ ' + this.ui.stop; btn.classList.add('is-rec');
      const word = $('[data-pb-text]', this.root)?.textContent ?? '';
      if (status) { status.dataset.help ??= status.textContent ?? ''; status.textContent = this.ui.recording + ' ' + word; }
    } catch {
      if (status) status.textContent = this.ui.noMic;
    }
  }
}

/* ---------- tabs ---------- */
function initTabs() {
  const tabs = $$<HTMLButtonElement>('.tabs [role="tab"]');
  const show = (id: string, focus = false) => {
    tabs.forEach((t) => {
      const on = t.dataset.tab === id;
      t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1;
      const p = document.getElementById('panel-' + t.dataset.tab); if (p) p.hidden = !on;
      if (on && focus) t.focus();
    });
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => { show(t.dataset.tab!); history.replaceState(null, '', '#' + t.dataset.tab); });
    t.addEventListener('keydown', (e) => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!d) return;
      const n = tabs[(i + d + tabs.length) % tabs.length]; show(n.dataset.tab!, true); history.replaceState(null, '', '#' + n.dataset.tab);
    });
  });
  const h = location.hash.slice(1);
  if (tabs.some((t) => t.dataset.tab === h)) show(h);
}

/* ---------- exercises ---------- */
function initExercises(data: Ex[], ui: UI) {
  const area = document.getElementById('ex-area')!;
  const cards = $$<HTMLButtonElement>('.ex-card');
  let boxSeq = 0;

  const audioBtn = (url: string) => {
    const b = el('button', { class: 'btn btn-ghost', type: 'button' }, '▶ ' + ui.listen) as HTMLButtonElement;
    b.addEventListener('click', () => play(url));
    return b;
  };

  const renderSay = (part: Part) => {
    const id = 'pb-ex-' + (boxSeq++);
    const box = el('div', { class: 'pbox pbox-slim card', id, 'data-pbox': '' },
      el('span', { class: 'pb-cur', lang: 'uk', 'data-pb-text': '' }, part.say[0]?.text ?? ''),
      el('div', { class: 'pb-btns' },
        el('button', { class: 'btn btn-ghost', 'data-act': 'listen' }, '▶ ' + ui.listen),
        el('button', { class: 'btn btn-primary', 'data-act': 'rec' }, '● ' + ui.record),
        Object.assign(el('button', { class: 'btn btn-ghost', 'data-act': 'you' }, '▶ ' + ui.you), { hidden: true }),
        Object.assign(el('button', { class: 'btn btn-ghost', 'data-act': 'both' }, '▶ ' + ui.both), { hidden: true })),
      el('p', { class: 'pb-note', 'data-pb-status': '' }, ui.recHelp),
      Object.assign(el('p', { class: 'pb-soon', 'data-pb-soon': '' }, ui.audioSoon), { hidden: true }));
    const pb = new PracticeBox(box, ui);
    const list = el('div', { class: 'say-list' });
    part.say.forEach((s, k) => {
      const b = el('button', { type: 'button', lang: 'uk', 'data-text': s.text, 'data-audio': s.audio, 'aria-pressed': String(k === 0) }, s.text);
      b.addEventListener('click', () => { $$('[aria-pressed]', list).forEach((x) => x.setAttribute('aria-pressed', 'false')); b.setAttribute('aria-pressed', 'true'); pb.set(b); });
      list.append(b);
    });
    const first = list.firstElementChild as HTMLElement | null; if (first) pb.set(first);
    return el('div', { class: 'ex-part' },
      el('h3', {}, part.sayTitle), el('p', { class: 'muted' }, part.sayText), box, list);
  };

  const renderQuiz = (part: Part, onDone: () => void) => {
    const wrap = el('div', { class: 'ex-part' });
    if (part.title) wrap.append(el('h3', {}, part.title));
    let idx = 0; let score = 0;
    const head = el('div', { class: 'q-head' });
    const bar = el('div', { class: 'q-bar' }, el('i'));
    const body = el('div', { class: 'q-card card' });
    wrap.append(head, bar, body);

    const step = () => {
      const n = part.items.length;
      head.replaceChildren(el('span', {}, part.question), el('span', { class: 'muted' }, `${Math.min(idx + 1, n)} / ${n} · ${ui.score}: ${score}`));
      (bar.firstChild as HTMLElement).style.width = Math.round((idx / n) * 100) + '%';
      body.replaceChildren();
      if (idx >= n) {
        (bar.firstChild as HTMLElement).style.width = '100%';
        const again = el('button', { class: 'btn btn-ghost', type: 'button' }, ui.again);
        again.addEventListener('click', () => { idx = 0; score = 0; step(); });
        const next = el('button', { class: 'btn btn-primary', type: 'button' }, ui.continueTo + ' →');
        next.addEventListener('click', onDone);
        body.append(el('p', { class: 'q-done' }, `${ui.done} ${score} / ${n}`), el('div', { class: 'q-actions' }, again, next));
        return;
      }
      const it = part.items[idx];
      it.kind === 'build' ? buildItem(it) : choiceItem(it);
    };

    const feedback = (ok: boolean, text: string, afterAudio: string, afterText?: string) => {
      const fb = el('div', { class: 'q-fb ' + (ok ? 'ok' : 'no') }, el('strong', {}, ok ? ui.right : ui.wrong), ' ', text);
      const actions = el('div', { class: 'q-actions' });
      if (afterAudio) actions.append(audioBtn(afterAudio));
      else if (afterText) actions.append(el('span', { class: 'muted' }, ''));
      const next = el('button', { class: 'btn btn-primary', type: 'button' }, ui.next + ' →') as HTMLButtonElement;
      next.addEventListener('click', () => { idx++; step(); });
      actions.append(next);
      body.append(fb, actions);
      next.focus();
    };

    const promptRow = (it: { audio: string; show: string; hide?: boolean }) => {
      const row = el('div', { class: 'q-prompt' });
      if (it.audio) {
        const b = audioBtn(it.audio); b.classList.add('q-play'); row.append(b);
        if (it.show && !it.hide) row.append(el('span', { class: 'q-show', lang: 'uk' }, it.show));
        setTimeout(() => play(it.audio), 50);
      } else if (it.show) {
        if (it.hide) row.append(el('span', { class: 'q-soon' }, ui.audioSoon));
        row.append(el('span', { class: 'q-show', lang: 'uk' }, it.show));
      }
      return row;
    };

    const choiceItem = (it: ChoiceItem) => {
      // items with "after" (true/false friends, spelling, signs) play their audio only after the answer
      const pr = promptRow({ audio: it.after ? '' : it.audio, show: it.show, hide: it.hide });
      if (pr.childNodes.length) body.append(pr);
      const opts = el('div', { class: 'q-opts' });
      const btns = it.options.map((o, k) => {
        const b = el('button', { class: 'q-opt', type: 'button', ...(o.uk ? { lang: 'uk' } : {}) }, o.label) as HTMLButtonElement;
        b.addEventListener('click', () => {
          const ok = k === it.correct; if (ok) score++;
          btns.forEach((x, j) => { x.disabled = true; if (j === it.correct) x.classList.add('is-ok'); else if (j === k) x.classList.add('is-no'); });
          const show = $('.q-show', body); if (show && it.hide && it.audio) show.hidden = false;
          if (it.hide && it.audio && !$('.q-show', body)) $('.q-prompt', body)?.append(el('span', { class: 'q-show', lang: 'uk' }, it.show));
          feedback(ok, it.explain, it.audio && (it.after || it.hide) ? it.audio : '');
        });
        opts.append(b); return b;
      });
      body.append(opts);
    };

    const buildItem = (it: BuildItem) => {
      const target = Array.from(it.target.normalize('NFC').replace(/́/g, '').toUpperCase());
      body.append(promptRow({ audio: it.audio, show: '', hide: true }));
      body.append(el('p', { class: 'q-tr' }, it.tr));
      const slots = el('div', { class: 'b-slots', lang: 'uk' });
      const tiles = el('div', { class: 'b-tiles', lang: 'uk' });
      const picked: number[] = [];
      let letters = shuffle(target.map((c, i) => ({ c, i })), idx + target.length);
      // never show the tiles already in the right order
      for (let s = 1; letters.map((l) => l.c).join('') === target.join('') && s < 10; s++) letters = shuffle(letters, idx + s * 7);
      if (letters.map((l) => l.c).join('') === target.join('')) letters = [...letters.slice(1), letters[0]];
      const draw = () => {
        slots.replaceChildren(...target.map((_, k) => el('span', { class: 'b-slot' }, picked[k] !== undefined ? letters[picked[k]].c : '')));
        tiles.replaceChildren(...letters.map((l, k) => {
          const b = el('button', { type: 'button', class: 'b-tile' }, l.c) as HTMLButtonElement;
          b.disabled = picked.includes(k) || done;
          b.addEventListener('click', () => { if (picked.length < target.length) { picked.push(k); draw(); } });
          return b;
        }));
      };
      let done = false;
      const undo = el('button', { class: 'btn btn-ghost', type: 'button' }, ui.undo); undo.addEventListener('click', () => { picked.pop(); draw(); });
      const clear = el('button', { class: 'btn btn-ghost', type: 'button' }, ui.clear); clear.addEventListener('click', () => { picked.length = 0; draw(); });
      const check = el('button', { class: 'btn btn-primary', type: 'button' }, ui.check) as HTMLButtonElement;
      const ctr = el('div', { class: 'q-actions' }, undo, clear, check);
      check.addEventListener('click', () => {
        const word = picked.map((k) => letters[k].c).join('');
        const ok = word === target.join('');
        if (ok) score++;
        done = true; draw(); ctr.remove();
        feedback(ok, `${ui.theWord} ${it.target} – ${it.tr}`, it.audio);
      });
      draw();
      body.append(slots, tiles, ctr);
    };

    step();
    return wrap;
  };

  const open = (k: number) => {
    cards.forEach((c, j) => c.setAttribute('aria-pressed', String(j === k)));
    const ex = data[k];
    area.replaceChildren(el('h2', { class: 'ex-title' }, `${k + 1}. ${ex.title}`));
    if (ex.rule) area.append(el('div', { class: 'rule card' }, el('h3', {}, ex.ruleTitle), el('p', {}, ex.rule)));
    const parts = ex.parts.map((p, pi) => p.say.length ? renderSay(p) : renderQuiz(p, () => {
      const nextPart = parts[pi + 1];
      if (nextPart) nextPart.scrollIntoView({ behavior: 'smooth', block: 'start' });
      else if (k + 1 < data.length) { open(k + 1); area.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    }));
    area.append(...parts);
  };
  cards.forEach((c, k) => c.addEventListener('click', () => open(k)));
  open(0);
}

export function initLesson() {
  const raw = document.getElementById('lesson-data')?.textContent;
  if (!raw) return;
  const { ex, ui } = JSON.parse(raw) as { ex: Ex[]; ui: UI };
  initTabs();

  const boxes = new Map<string, PracticeBox>();
  $$('[data-pbox]').forEach((b) => boxes.set(b.id, new PracticeBox(b, ui)));

  // letter cards, syllables, chains and words all feed a practice box
  document.addEventListener('click', (e) => {
    const src = (e.target as HTMLElement).closest('[data-target]') as HTMLElement | null;
    if (!src) return;
    const box = boxes.get(src.dataset.target!);
    if (!box) return;
    box.set(src);
    if (src.classList.contains('lcard')) {
      $$('.lcard').forEach((c) => c.setAttribute('aria-pressed', String(c === src)));
      box.root.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    if (src.dataset.audio) play(src.dataset.audio);
  });
  const first = $('.lcard'); if (first) boxes.get('pb-letters')?.set(first);
  const firstSyl = $('.syl button'); if (firstSyl) boxes.get('pb-read')?.set(firstSyl);

  // letter chips in "Read words"
  $$<HTMLButtonElement>('[data-wl]').forEach((b) => b.addEventListener('click', () => {
    $$('[data-wl]').forEach((x) => x.setAttribute('aria-selected', String(x === b)));
    $$('[data-wl-panel]').forEach((p) => { p.hidden = p.dataset.wlPanel !== b.dataset.wl; });
  }));

  initExercises(ex, ui);
}
