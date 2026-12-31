const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const source = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');

// Small DOM and clock adapters for exercising the shipped scripts without dependencies.
class Target {
  listeners = new Map();

  addEventListener(type, handler) {
    const handlers = this.listeners.get(type) || [];
    handlers.push(handler);
    this.listeners.set(type, handlers);
  }

  dispatch(type, properties = {}) {
    const event = {
      ...properties,
      type,
      target: this,
      preventDefault() { this.defaultPrevented = true; },
      stopPropagation() { this.cancelBubble = true; },
    };
    for (let target = this; target && !event.cancelBubble; target = target.parentNode) {
      event.currentTarget = target;
      for (const handler of target.listeners.get(type) || []) handler(event);
    }
    return event;
  }
}

const dataKey = name => name.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());

class Element extends Target {
  attributes = new Map();
  children = [];
  dataset = {};
  style = { setProperty(key, value) { this[key] = value; } };
  className = '';
  clientWidth = 4096;
  offsetWidth = 12;
  scrollLeft = 0;
  hidden = false;
  disabled = false;
  checked = false;
  value = '';
  _text = '';
  classList = {
    values: () => new Set(this.className.split(/\s+/).filter(Boolean)),
    contains: value => this.classList.values().has(value),
    add: (...values) => { this.className = [...new Set([...this.classList.values(), ...values])].join(' '); },
    remove: (...values) => { this.className = [...this.classList.values()].filter(value => !values.includes(value)).join(' '); },
    toggle: (value, force = !this.classList.contains(value)) => {
      this.classList[force ? 'add' : 'remove'](value);
      return force;
    },
  };

  constructor(tag, ownerDocument) {
    super();
    this.ownerDocument = ownerDocument;
    this.tagName = tag.toUpperCase();
  }

  setAttribute(key, value) {
    this.attributes.set(key, String(value));
    if (key.startsWith('data-')) this.dataset[dataKey(key.slice(5))] = String(value);
    if (key === 'class') this.className = String(value);
    if (key === 'hidden') this.hidden = true;
    if (key === 'checked') this.checked = true;
    if (key === 'id') this.id = String(value);
  }

  getAttribute(key) { return this.attributes.get(key) ?? null; }
  removeAttribute(key) { this.attributes.delete(key); }
  focus() { this.ownerDocument.activeElement = this; }
  blur() {
    if (this.ownerDocument.activeElement === this) this.ownerDocument.activeElement = this.ownerDocument.body;
  }
  get isConnected() { return Boolean(this.parentNode); }
  get offsetLeft() {
    // Simulate the line's left inset and fixed-width glyphs, including spaces.
    return this.classList.contains('char') ? 12 + this.offsetWidth * this.parentNode.children.indexOf(this) : 0;
  }
  get textContent() { return this._text + this.children.map(child => child.textContent).join(''); }
  set textContent(value) { this.replaceChildren(); this._text = String(value); }
  set innerHTML(value) { this.textContent = value; }
  append(...elements) {
    for (const element of elements) {
      if (typeof element === 'string') {
        const node = new Element('#text', this.ownerDocument);
        node.textContent = element;
        this.appendChild(node);
      } else {
        this.appendChild(element);
      }
    }
  }
  appendChild(element) {
    this.children.push(element);
    element.parentNode = this;
    return element;
  }
  removeChild(element) {
    this.children.splice(this.children.indexOf(element), 1);
    element.parentNode = null;
  }
  replaceChildren(...elements) {
    for (const child of this.children) child.parentNode = null;
    this.children = [];
    this._text = '';
    this.append(...elements);
  }
  matches(selector) {
    const tag = selector.match(/^[a-z]+/i)?.[0];
    const id = selector.match(/#([\w-]+)/)?.[1];
    const classes = [...selector.matchAll(/\.([\w-]+)/g)];
    const attributes = [...selector.matchAll(/\[([\w-]+)(?:="([^"]*)")?\]/g)];
    return (!tag || this.tagName === tag.toUpperCase()) && (!id || this.id === id)
      && classes.every(([, name]) => this.classList.contains(name))
      && attributes.every(([, name, value]) => {
        const actual = name.startsWith('data-') ? this.dataset[dataKey(name.slice(5))] : this.getAttribute(name);
        return value === undefined ? actual != null : actual === value;
      });
  }
  querySelectorAll(selectors) {
    const forms = selectors.split(',').map(selector => selector.trim());
    const found = [];
    const visit = element => {
      for (const child of element.children) {
        if (forms.some(form => child.matches(form))) found.push(child);
        visit(child);
      }
    };
    visit(this);
    return found;
  }
  querySelector(selector) { return this.querySelectorAll(selector)[0] || null; }
  closest(selectors) {
    if (selectors.split(',').some(selector => this.matches(selector.trim()))) return this;
    return this.parentNode?.closest?.(selectors) || null;
  }
  contains(element) { return element === this || this.children.some(child => child.contains(element)); }
}

class Document extends Target {
  documentElement = this.createElement('html');

  constructor(html) {
    super();
    this.documentElement.parentNode = this;
    const tags = [this.documentElement];
    const voidTags = new Set(['link', 'meta', 'input', 'img', 'hr', 'br']);
    for (const [, closing, tag, attributes] of html.matchAll(/<(\/?)([a-z][\w-]*)([^<>]*)>/gi)) {
      if (closing) {
        if (tags.at(-1).tagName === tag.toUpperCase() && tags.length > 1) tags.pop();
        continue;
      }
      const element = tag === 'html' ? this.documentElement : this.createElement(tag);
      for (const [, attribute, value = ''] of attributes.matchAll(/([\w-]+)(?:="([^"]*)")?/g)) {
        element.setAttribute(attribute, value);
      }
      if (tag === 'html') continue;
      tags.at(-1).appendChild(element);
      if (tag === 'body') this.body = element;
      if (!voidTags.has(tag) && !attributes.endsWith('/')) tags.push(element);
    }
    this.activeElement = this.body;
  }

  createElement(tag) { return new Element(tag, this); }
  createElementNS(_namespace, tag) { return this.createElement(tag); }
  createDocumentFragment() { return this.createElement('fragment'); }
  querySelectorAll(selector) { return this.documentElement.querySelectorAll(selector); }
  querySelector(selector) { return this.documentElement.querySelector(selector); }
  getElementById(id) { return this.querySelector('#' + id); }
}

const keyCodes = {
  а: 'KeyF', б: 'Comma', в: 'KeyD', г: 'KeyU', д: 'KeyL', е: 'KeyT', ё: 'Backquote',
  ж: 'Semicolon', щ: 'KeyO', и: 'KeyB', ' ': 'Space', '.': 'Slash', ',': 'Slash',
  Enter: 'Enter', Backspace: 'Backspace', Tab: 'Tab', Escape: 'Escape',
};

function createTrainer({ storage = new Map(), passages = { ru: 'аб ба', en: 'az za' }, rng, width = 4096, reducedMotion = false } = {}) {
  const document = new Document(source('index.html'));
  document.getElementById('textDisplay').clientWidth = width;
  const window = new Target();
  document.parentNode = window;
  let time = 1000;
  let timer = 0;
  const timers = new Map();
  function advance(ms) {
    const end = time + ms;
    while (timers.size) {
      const [id, next] = [...timers].sort((a, b) => a[1].at - b[1].at)[0];
      if (next.at > end) break;
      timers.delete(id);
      time = next.at;
      next.callback();
    }
    time = end;
  }
  const calls = [];
  const adaptiveTargets = [];
  Object.assign(window, {
    document,
    performance: { now: () => time },
    matchMedia: query => ({ matches: query.includes('prefers-reduced-motion') ? reducedMotion :
      query.startsWith('(max-width:') && width <= Number(query.match(/\d+/)[0]) }),
    localStorage: {
      getItem: key => storage.get(key) ?? null,
      setItem: (key, value) => storage.set(key, String(value)),
      removeItem: key => storage.delete(key),
    },
    setInterval: () => ++timer,
    clearInterval() {},
    setTimeout(callback, delay) {
      timers.set(++timer, { callback, at: time + delay });
      return timer;
    },
    clearTimeout: id => timers.delete(id),
  });
  window.window = window;
  const context = vm.createContext({ window, ...window });
  vm.runInContext(source('profile.js'), context, { filename: 'profile.js' });
  vm.runInContext(source('statistics.js'), context, { filename: 'statistics.js' });
  if (rng) vm.runInContext(source('content.js'), context, { filename: 'content.js' });
  const generate = window.THINKTYPE_CONTENT?.generateText;
  const settings = [];
  window.THINKTYPE_CONTENT = {
    generateText(lang, { focus, wordCount, capitals, punctuation, adaptive }) {
      adaptiveTargets.push([...adaptive]);
      calls.push({ lang, focus: focus == null ? null : { ...focus } });
      settings.push({ capitals, punctuation });
      return generate ? generate(lang, { wordCount, focus, rng, capitals, punctuation, adaptive }) : passages[lang];
    },
  };
  vm.runInContext(source('app.js'), context, { filename: 'app.js' });

  const element = id => document.getElementById(id);
  const selector = query => document.querySelector(query);
  const chars = () => element('textDisplay').querySelectorAll('.char');
  function stroke(key, options = {}) {
    const { elapsed = 300, ...extra } = options;
    advance(elapsed);
    const code = keyCodes[key] || keyCodes[key.toLowerCase()] || ('Key' + key.toUpperCase());
    const target = document.activeElement;
    target.dispatch('keydown', { key, code, shiftKey: false, ...extra });
    target.dispatch('keyup', { key, code, shiftKey: false, ...extra });
  }
  return {
    element, selector, stroke, calls, settings, advance, adaptiveTargets,
    async importData(data, confirm = true) {
      window.confirm = () => confirm;
      const input = element('profileFile');
      input.files = [{ size: 100, text: async () => JSON.stringify(data) }];
      await input.listeners.get('change')[0]();
    },
    select(id, value) {
      const field = element(id);
      field.value = String(value);
      field.dispatch('change');
    },
    resize(width) {
      element('textDisplay').clientWidth = width;
      window.dispatch('resize');
    },
    click: query => selector(query).dispatch('click'),
    setCheckbox(id, checked) {
      const checkbox = element(id);
      assert.equal(checkbox.tagName, 'INPUT');
      checkbox.focus();
      checkbox.checked = checked;
      checkbox.dispatch('change');
      checkbox.blur();
    },
    type: text => [...text].forEach(key => stroke(key)),
    nativeInput(char, properties = {}) {
      const input = element('typingInput');
      input.focus();
      input.value = char;
      advance(300);
      input.dispatch('input', { data: char, inputType: 'insertText', ...properties });
    },
    value: id => element(id).textContent,
    passage: () => chars().map(char => char.textContent).join(''),
    chars,
    marked: (className, key) => chars().flatMap((char, index) =>
      char.classList.contains(className) ? [[index, char.textContent, char.dataset[key]]] : []),
    current: () => selector('.char.current')?.textContent,
  };
}

test('inline results preserve first-attempt accuracy and direct the next session to expected symbols', () => {
  const app = createTrainer();
  assert.deepEqual(app.calls, [{ lang: 'ru', focus: null }]);
  assert.equal(app.current(), 'а');
  assert.equal(app.element('sessionResult').hidden, true);
  assert.equal(app.element('nextBtn').hidden, true);

  app.stroke('Tab');
  app.stroke('Backspace');
  app.stroke('Enter');
  assert.equal(app.value('errors'), '0 ошибок');
  assert.equal(app.current(), 'а');
  app.stroke('x');
  app.stroke('j');
  app.stroke('j', { repeat: true, elapsed: 0 });
  assert.equal(app.value('errors'), '1 ошибка');
  assert.equal(app.current(), 'а');
  assert.deepEqual(app.marked('char-issue', 'issue'), [[0, 'а', '2']]);

  app.stroke('f', { code: 'KeyF' }); // Same physical key under the English OS layout.
  assert.deepEqual(app.marked('char-issue', 'issue'), [[0, 'а', '2']]);
  app.stroke('б', { elapsed: 12_000 }); // A pause must not tank the rates.
  app.type(' ба');
  assert.equal(app.element('sessionResult').hidden, false);
  assert.equal(app.element('sessionInsightDetails').open, true);
  assert.equal(app.value('sessionInsightDetails'), app.value('sessionInsight'));
  assert.equal(app.element('nextBtn').hidden, false);
  assert.equal(app.value('progressLabel'), '100%');
  assert.equal(app.value('accuracy'), '80');
  assert.equal(app.value('cpm'), '200');
  assert.equal(app.element('tempo'), null, 'only one speed is shown during typing');
  assert.ok(Number(app.value('rhythm')) >= 90);
  assert.equal(app.passage(), 'аб ба', 'inline marks leave the target string intact');
  assert.deepEqual(app.marked('char-issue', 'issue'), [[0, 'а', '2']]);
  assert.equal(app.element('resultErrors'), null, 'there is no separate visible error list');
  assert.equal(app.calls.length, 1, 'finish leaves the result visible until the user continues');

  app.stroke('Enter');
  assert.deepEqual(app.calls.at(-1), { lang: 'ru', focus: { а: 1 } });
  assert.equal(app.element('sessionResult').hidden, true);
  assert.equal(app.element('sessionInsightDetails').hidden, true, 'the previous analysis is cleared before the next result');
  assert.equal(app.value('accuracy'), '100');
  assert.deepEqual(app.marked('char-issue', 'issue'), []);
  assert.deepEqual(app.marked('char-focus', 'reviewCount'), [[0, 'а', '1'], [4, 'а', '1']]);
  app.stroke('а');
  app.click('#restartBtn');
  assert.equal(app.current(), 'а');
  assert.equal(app.calls.length, 2, 'restarting a correction retains the exercise');
  app.stroke('x');
  app.type('аб ба');
  assert.deepEqual(app.marked('char-issue', 'issue'), [[0, 'а', '1']]);
  app.click('#nextBtn');
  assert.deepEqual(app.calls.at(-1), { lang: 'ru', focus: null });
  assert.deepEqual(app.marked('char-focus', 'reviewCount'), []);
});

test('live counters warm up and ease toward the latest sample without delaying errors or progress', () => {
  const app = createTrainer({ passages: { ru: 'аб ба аб ба' } });
  app.type('аб б');
  assert.equal(app.value('cpm'), '—');
  app.stroke('а');
  assert.equal(app.value('cpm'), '250');
  assert.equal(app.value('rhythm'), '100');
  app.stroke('x', { elapsed: 900 });
  assert.equal(app.value('errors'), '1 ошибка');
  assert.equal(app.value('cpm'), '250');
  app.advance(240);
  assert.ok(Number(app.value('cpm')) > 143 && Number(app.value('cpm')) < 250);
  assert.ok(Number(app.value('accuracy')) > 83 && Number(app.value('accuracy')) < 100);
  assert.ok(Number(app.value('rhythm')) < 100);
  for (const key of ' аб') app.stroke(key, { elapsed: 50 });
  assert.equal(app.value('progressLabel'), '72%');
  assert.ok(Number(app.value('cpm')) < 197, 'rapid strokes do not postpone a pending tick');
  app.advance(500);
  assert.equal(app.value('cpm'), String(Math.round(8 * 60000 / 2490)));
  assert.equal(app.value('accuracy'), '88');
});

test('completion and restart cancel pending updates and history gets the exact result', () => {
  const storage = new Map();
  const app = createTrainer({ storage, passages: { ru: 'аб ба а' } });
  app.type('аб ба');
  app.stroke('x');
  app.click('#restartBtn');
  app.advance(600);
  assert.equal(app.value('cpm'), '—');
  assert.equal(app.value('accuracy'), '100');
  app.type('аб ба');
  app.stroke('x');
  app.stroke(' ', { elapsed: 50 });
  app.stroke('а', { elapsed: 50 });
  const [record] = JSON.parse(storage.get('thinktype-history'));
  assert.equal(record.cpm, 263);
  assert.equal(record.accuracy, 86);
  for (const delay of [0, 600]) {
    app.advance(delay);
    for (const key of ['cpm', 'rhythm', 'accuracy']) assert.equal(app.value(key), String(record[key]));
  }
});

test('reduced motion skips the counter transition', () => {
  const app = createTrainer({ passages: { ru: 'аб ба а' }, reducedMotion: true });
  app.type('аб ба');
  app.stroke('x');
  assert.equal(app.value('cpm'), '200');
  assert.equal(app.value('accuracy'), '83');
});

test('history distinguishes completed characters from all attempts per minute', () => {
  const app = createTrainer();
  app.stroke('x');
  app.type('аб ба');
  app.click('#statsToggle');
  const table = app.selector('.history-table');
  assert.deepEqual(table.querySelectorAll('th').slice(4, 6).map(cell => cell.textContent), ['Симв./мин', 'Попыток/мин']);
  assert.deepEqual(table.querySelectorAll('td').slice(4, 6).map(cell => cell.textContent), ['200', '240']);
});

test('a timed lesson advances lines, pauses the deadline and reviews all mistakes once', () => {
  const storage = new Map();
  const app = createTrainer({ storage, passages: { ru: 'аб' } });
  app.select('modeSelect', 1);
  app.advance(70000);
  assert.equal(app.value('time'), '01:00');
  app.type('xxаб');
  assert.equal(app.current(), 'а');
  const beat = () => app.chars()[1].querySelector('.beat');
  assert.equal(beat().title, undefined, 'new line starts with empty bars');
  assert.equal(app.value('errors'), '1 ошибка');
  assert.equal(storage.has('thinktype-history'), false);
  app.click('#statsToggle');
  app.advance(61000);
  app.click('#statsClose');
  assert.equal(app.element('sessionResult').hidden, true);
  app.click('#pauseBtn');
  app.stroke('а');
  app.stroke('x', { elapsed: 650 });
  app.advance(60000);
  assert.equal(app.value('progressLabel'), '100%');
  const rows = JSON.parse(storage.get('thinktype-history'));
  assert.equal(rows.length, 1);
  assert.equal(rows[0].durationMs, 60000);
  assert.equal(rows[0].chars, 3);
  assert.equal(rows[0].accuracy, 50);
  assert.deepEqual(rows[0].trace.misses, [0, 3]);
  assert.equal(rows[0].trace.gaps[2], 0);
  assert.deepEqual(app.marked('char-selected-issue', 'issue'), [[0, 'а', '2']]);
  assert.equal(app.chars()[0].querySelector('.beat').dataset.repeatLabel, '2');
  assert.equal(beat().title, '300 мс');
  app.click('#findErrorBtn');
  assert.deepEqual(app.marked('char-selected-issue', 'issue'), [[1, 'б', '1']]);
  assert.equal(beat().title, '650 мс', 'unfinished error retains its own interval');
  app.click('#findErrorBtn');
  assert.deepEqual(app.marked('char-selected-issue', 'issue'), [[0, 'а', '2']]);
  assert.equal(beat().title, '300 мс');
  app.click('#nextBtn');
  assert.deepEqual(app.calls.at(-1).focus, { а: 1, б: 1 });
  assert.equal(app.element('modeSelect').hidden, true);
  app.type('аб');
  app.click('#nextBtn');
  assert.equal(app.value('time'), '01:00');
});

test('timed restart cancels the old deadline and early finish saves only active time', () => {
  const storage = new Map();
  const app = createTrainer({ storage });
  app.select('modeSelect', 3);
  app.type('аб');
  app.click('#restartBtn');
  app.advance(200000);
  assert.equal(app.value('time'), '03:00');
  assert.ok(app.chars().every(ch => !ch.querySelector('.beat').title));
  app.type('аб');
  app.click('#pauseBtn');
  app.advance(200000);
  app.click('#finishBtn');
  const [row] = JSON.parse(storage.get('thinktype-history'));
  assert.equal(row.durationMs, 300);
  assert.equal(row.chars, 2);
  assert.equal(app.value('progressLabel'), '0%');
  assert.match(app.value('lessonHint'), /Завершено досрочно/);
});

test('adaptive combinations survive a reload and remain separate from immediate review and English', () => {
  const storage = new Map();
  const app = createTrainer({ storage, passages: { ru: 'аб аб аб' } });
  app.type('аxб аxб аxб');
  assert.match(app.value('sessionInsight'), /аб/);
  app.click('#nextBtn');
  assert.deepEqual(app.adaptiveTargets.at(-1), []);
  app.type('аб аб аб');
  const next = createTrainer({ storage });
  assert.ok(next.adaptiveTargets[0].includes('аб'));
  next.click('#statsToggle');
  next.setCheckbox('adaptiveToggle', false);
  assert.deepEqual(next.adaptiveTargets.at(-1), []);
  assert.deepEqual(createTrainer({ storage }).adaptiveTargets[0], []);
  next.setCheckbox('adaptiveToggle', true);
  assert.ok(next.adaptiveTargets.at(-1).includes('аб'));
  next.click('#statsClose');
  next.click('button[data-lang="en"]');
  assert.deepEqual(next.adaptiveTargets.at(-1), []);
});

function getProfile() {
  const context = vm.createContext({ window: {} });
  vm.runInContext(source('profile.js'), context);
  return context.window.ThinkTypeProfile;
}

test('profile isolates the final transition, ignores breaks and avoids targeting isolated slips', () => {
  const profile = getProfile();
  const text = 'Абра абра,абраабра';
  const gaps = [...text].map((ch, i) => i === 0 || i === 14 ? 0 : ch === 'р' ? 500 : 100);
  const result = profile.analyze([{ lang: 'ru', trace: { text, gaps, misses: [1] } }], 'ru');
  assert.equal(result.samples.get('абра').count, 4);
  assert.equal(result.samples.get('абра').ms, 100);
  assert.equal(result.samples.get('абр').ms, 500);
  assert.equal(result.samples.has('аа'), false);
  assert.equal(result.samples.get('аб').accuracy, 75);
  assert.equal(result.samples.get('аб').score, 0);
  assert.ok(result.targets.includes('р'));
  assert.ok(result.targets.includes('бр') || result.targets.includes('абр'));
  assert.equal(result.targets.filter(key => key.endsWith('бр')).length, 1);
});

test('traces have independent per-language limits while older chart summaries are retained', () => {
  const profile = getProfile();
  const history = Array.from({ length: 51 }, (_, i) => ({ lang: 'en', cpm: i, trace: { text: 'a' } }));
  history.push({ lang: 'ru', trace: { text: 'а'.repeat(50000) } }, { lang: 'ru', trace: { text: 'б'.repeat(50000) } });
  const rows = profile.trimHistory(history);
  assert.equal(rows.length, 53);
  assert.equal(rows[0].cpm, 0);
  assert.ok(!rows[0].trace && rows[1].trace);
  assert.ok(!rows[51].trace && rows[52].trace);
  assert.equal(profile.trimHistory(Array.from({ length: 10001 }, (_, t) => ({ t })))[0].t, 1);
});

test('rhythm stays under each character, including spaces, after retries, resize and completion', () => {
  const text = 'аб '.repeat(20) + 'а';
  const app = createTrainer({ passages: { ru: text } });
  const beats = app.chars().map(ch => ch.querySelector('.beat'));
  assert.equal(beats.length, text.length);
  app.stroke('а');
  app.stroke('x', { elapsed: 600 });
  assert.equal(beats[1].dataset.repeatLabel, undefined);
  app.stroke('x');
  app.stroke('б');
  app.stroke(' ', { elapsed: 200 });
  assert.equal(beats[1].dataset.repeatLabel, '2');
  assert.ok(!beats[0].title, 'first character has no previous stroke');
  assert.equal(beats[1].title, '600 мс');
  assert.ok(beats[1].parentNode.classList.contains('char-issue'));
  assert.equal(beats[2].title, '200 мс');
  assert.ok(!beats[3].title);
  app.stroke('а', { elapsed: 6000 });
  assert.ok(!beats[3].title, 'pause does not invent an interval');
  app.resize(700);
  app.type(text.slice(4));
  assert.deepEqual(app.element('textDisplay').querySelectorAll('.beat'), beats);
  assert.equal(beats.at(-1).title, '300 мс');
  assert.equal(beats[1].title, '600 мс');
  assert.equal(beats[1].dataset.repeatLabel, '2');
  assert.equal(app.passage(), text);
});

test('timed speed includes idle seconds', () => {
  const app = createTrainer({ passages: { ru: 'а'.repeat(60) }, reducedMotion: true });
  app.select('modeSelect', 10);
  app.type('а'.repeat(55));
  app.stroke('x', { elapsed: 600 });
  const speed = Number(app.value('cpm'));
  app.advance(6000);
  assert.ok(Number(app.value('cpm')) < speed);
  assert.equal(app.value('time'), '09:38');
  app.advance(600000);
  assert.equal(app.value('time'), '10:00');
  assert.equal(app.value('cpm'), '6');
});

test('chart filters use language, period and available metrics, and average the last five samples', () => {
  const t = Date.now();
  const rows = [100, 110, 120, 130, 140, 150].map(cpm => ({ t, lang: 'ru', cpm, rhythm: null }));
  rows.unshift({ t: t - 9 * 86400000, lang: 'ru', cpm: 50, rhythm: 90 });
  rows.push({ t, lang: 'en', cpm: 400, durationMs: 13000 });
  const app = createTrainer({ storage: new Map([['thinktype-history', JSON.stringify(rows)]]) });
  app.click('#statsToggle');
  app.click('[data-view="progress"]');
  app.select('chartPeriod', 7);
  assert.equal(app.selector('.observed').textContent, 'Сессии: 6');
  assert.equal(app.selector('.smoothed').textContent, 'Среднее за 5: 130');
  app.select('chartMetric', 'rhythm');
  assert.match(app.value('statsBody'), /Нет измерений/);
  app.select('chartPeriod', 30);
  assert.equal(app.selector('.smoothed').textContent, 'Среднее за 1: 90');
  app.select('statsLanguage', 'en');
  app.select('chartMetric', 'durationMs');
  assert.equal(app.selector('.smoothed').textContent, 'Среднее за 1: 13');
});

test('keyboard grades and sequence filters use first attempts, not repeated corrections', () => {
  const app = createTrainer({ passages: { ru: 'абв абв абв' } });
  app.type('аxxбв аxбв абв');
  app.click('#statsToggle');
  app.click('[data-view="keyboard"]');
  const key = () => app.selector('.heat-board').querySelector('[data-code="Comma"]');
  assert.ok(key().classList.contains('poor'));
  key().dispatch('click');
  assert.match(app.selector('.heat-detail').textContent, /ошибок: 2 из 3/);
  app.select('heatMetric', 'speed');
  assert.ok(key().classList.contains('good'));
  app.click('[data-view="sequences"]');
  app.select('sequenceSize', 3);
  assert.equal(app.selector('.history-table').querySelector('td').textContent, 'абв');
  app.select('sequenceSize', 4);
  assert.match(app.value('statsBody'), /Пока нет сочетаний/);
  assert.match(app.value('statsBody'), /Частые замены/);
});

test('observations compare only complete sessions of the same type, language and duration', () => {
  const profile = getProfile();
  const summary = { phase: 'training', lang: 'ru', cpm: 200, durationMs: 60000, minutes: 1 };
  const history = [summary, summary, summary, ...[
    { phase: 'review' }, { lang: 'en' }, { minutes: 0 }, { durationMs: 1000 },
  ].map(change => ({ ...summary, cpm: 800, ...change }))];
  const hands = new Map([['l', { timed: 10, total: 2000 }], ['r', { timed: 9, total: 2700 }]]);
  const observe = durationMs => profile.insight({ ...summary, cpm: 250, durationMs }, history, profile.analyze([], 'ru'), hands);
  assert.match(observe(60000), /[+]50 симв.*3 занятия/);
  assert.match(observe(60000), /левой руки: 200 мс, правой: 300 мс/);
  assert.doesNotMatch(observe(2000), /Скорость/);
});

function backup() {
  const legacy = { t: 1, lang: 'ru', mode: 'words', chars: 10, errors: 0, durationMs: 3000, cpm: 200, accuracy: 100 };
  return {
    app: 'ThinkType', version: 1, lang: 'en', layout: 'mac', theme: 'light', minutes: 3, adaptive: false,
    format: { capitals: false, punctuation: true }, cycle: { en: { phase: 'review', focus: { a: 1 } } },
    history: [legacy, { t: 2, lang: 'en', phase: 'training', chars: 2, durationMs: 500, cpm: 240, errors: 1,
      accuracy: 50, trace: { text: 'ab', gaps: [0, 300], misses: [0] } }],
    errorLog: [{ t: 2, lang: 'en', expected: 'a', pressed: 'b' }],
  };
}

test('import validates the profile before replacement and restores legacy history and the review cycle', async () => {
  const storage = new Map();
  const app = createTrainer({ storage });
  app.type('аб ба');
  app.click('#statsToggle');
  const original = new Map(storage);
  for (const invalidate of [
    data => { data.version = 2; }, data => { data.layout = 'unknown'; },
    data => { data.cycle.en.focus = []; }, data => { data.history[1].trace.gaps = [0]; },
    data => { data.history[1].trace.misses = [2]; }, data => { data.history[1].trace.text = 'аб'; },
    data => { data.history[1].phase = 'invalid'; }, data => { data.minutes = -1; },
  ]) {
    const data = backup();
    invalidate(data);
    await app.importData(data);
    assert.match(app.value('profileStatus'), /Не удалось прочитать/);
    assert.deepEqual(storage, original);
  }
  await app.importData(backup(), false);
  assert.deepEqual(storage, original);
  await app.importData(backup());
  assert.match(app.value('profileStatus'), /восстановлен/);
  assert.deepEqual(JSON.parse(storage.get('thinktype-history')), backup().history);
  assert.equal(storage.get('thinktype-theme'), 'light');
  const reopened = createTrainer({ storage });
  assert.deepEqual(reopened.calls[0], { lang: 'en', focus: { a: 1 } });
  assert.equal(reopened.element('adaptiveToggle').checked, false);
  assert.equal(reopened.element('capitalsToggle').checked, false);
  assert.equal(reopened.element('modeSelect').value, '3');
});

test('failed import rolls back writes, and storage errors during training leave results available', async () => {
  const storage = new Map([['thinktype-history', '[]']]);
  const original = new Map(storage);
  let fail = 'thinktype-format';
  storage.set = (key, value) => {
    if (key === fail) throw new Error('Quota exceeded');
    Map.prototype.set.call(storage, key, value);
  };
  const app = createTrainer({ storage });
  app.click('#statsToggle');
  await app.importData(backup());
  assert.match(app.value('profileStatus'), /Не удалось записать/);
  assert.deepEqual([...storage], [...original]);
  app.click('#statsClose');
  fail = 'thinktype-history';
  app.type('аб ба');
  assert.equal(app.element('storageNotice').hidden, false);
  app.click('#statsToggle');
  assert.match(app.value('statsBody'), /Сессий1/);
});

test('generation emphasizes requested letter sequences without replacing the whole passage', () => {
  const context = vm.createContext({ window: {} });
  vm.runInContext(source('content.js'), context);
  for (const [lang, target] of [['ru', 'тель'], ['en', 'str']]) {
    const text = context.window.THINKTYPE_CONTENT.generateText(lang, { rng: random(405), adaptive: [target] });
    const words = text.toLowerCase().split(' ');
    const hits = words.filter(word => word.includes(target)).length;
    assert.ok(hits >= 3 && hits < words.length / 2, text);
  }
});

test('an optional adaptive target does not leave a large gap at the end of a narrow line', () => {
  const passages = { ru: 'аб аб аб' };
  const app = createTrainer({ passages, width: 144 });
  app.type('аxб аxб аxб');
  app.click('#nextBtn');
  app.type('аб аб аб');
  passages.ru = 'бвбвб вввв аб';
  app.click('#nextBtn');
  assert.ok(app.adaptiveTargets.at(-1).includes('аб'));
  assert.equal(app.passage(), 'бвбвб вввв');
});

test('a narrow exercise ends on a complete word without moving the text or hiding a suffix', () => {
  const passage = 'аб ава дельки рамочные тереми пристольный';
  const app = createTrainer({ passages: { ru: passage }, width: 200 });
  const display = app.element('textDisplay');
  assert.equal(display.children.length, 1);
  const line = display.children[0];
  assert.ok(line.classList.contains('line'));
  assert.deepEqual(line.children, app.chars(), 'all symbols and spaces are in the single line');
  const fitted = app.passage();
  assert.equal(fitted, 'аб ава дельки');
  assert.ok(line.classList.contains('justified'), 'the remaining pixels go between words');
  const last = line.children.at(-1);
  assert.ok(last.offsetLeft + last.offsetWidth + 12 <= display.clientWidth);
  assert.equal(display.scrollLeft, 0);

  app.type('аб');
  app.stroke('x'); // The intended space itself must carry the issue.
  for (const char of fitted.slice(2)) {
    app.nativeInput(char);
    assert.equal(display.scrollLeft, 0);
    assert.equal(app.passage(), fitted);
  }
  assert.equal(app.value('progressLabel'), '100%');
  assert.equal(app.element('sessionResult').hidden, false);
  assert.deepEqual(app.marked('char-issue', 'issue'), [[2, ' ', '1']]);
  app.click('#nextBtn');
  assert.equal(app.passage(), fitted);
  assert.deepEqual(app.marked('char-focus', 'reviewCount'), [[2, ' ', '1'], [6, ' ', '1']]);
});

test('English words, their final punctuation and both insets fit the width together', () => {
  const app = createTrainer({ passages: { ru: 'аб ба', en: 'Gray timble, silverine star!' }, width: 184 });
  app.click('button[data-lang="en"]');
  assert.equal(app.passage(), 'Timble, star!', 'a later pair fills all 13 available positions');
  app.resize(176);
  const fitted = app.passage();
  assert.equal(fitted, 'Gray timble!');
  const last = app.chars().at(-1);
  assert.ok(last.offsetLeft + last.offsetWidth + 12 <= app.element('textDisplay').clientWidth);
  for (const char of fitted) app.nativeInput(char);
  assert.equal(app.value('progressLabel'), '100%');
  assert.equal(app.value('errors'), '0 ошибок');
});

test('a review can skip an oversized word to fill the line without losing its target', () => {
  const passages = { ru: 'Шум.' };
  const app = createTrainer({ passages, width: 192 });
  app.nativeInput('щ');
  for (const char of passages.ru) app.nativeInput(char);
  passages.ru = 'Шум непрерывный тихий лес.';
  app.click('#nextBtn');
  assert.equal(app.passage(), 'Шум тихий лес.');
  assert.deepEqual(app.marked('char-focus', 'reviewCount'), [[0, 'Ш', '1']]);
});

test('a two-word line distributes the last two slots and a fractional glyph', () => {
  const ru = 'Подотыват забычно-зада!';
  const app = createTrainer({ passages: { ru }, width: 24 + 12 * (ru.length + 2) + 5 });
  assert.ok(app.element('textDisplay').children[0].classList.contains('justified'));
});

test('a short review retains a target that only occurs late in the generated passage', () => {
  const passages = { ru: 'Шум и шёлк.' };
  const app = createTrainer({ passages, width: 200 });
  for (const char of passages.ru) {
    if (char === 'ш') app.nativeInput('щ');
    app.nativeInput(char);
  }
  passages.ru = 'Новый обертон сукно ошей твой.';
  app.click('#nextBtn');
  const fitted = app.passage();
  assert.ok(fitted.includes('ошей'));
  assert.ok(fitted.length * 12 + 24 <= 200);
  assert.deepEqual(app.marked('char-focus', 'reviewCount'), [[fitted.indexOf('ш'), 'ш', '1']]);
});

test('an untouched line refits on resize and a started line retains its text and progress', () => {
  const passage = 'аб ава дельки рамочные тереми пристольный';
  const app = createTrainer({ passages: { ru: passage }, width: 720 });
  assert.equal(app.passage(), passage);
  app.resize(200);
  const fitted = app.passage();
  assert.equal(fitted, 'аб ава дельки');
  app.resize(175); // The original three words would fit only if one inset were ignored.
  assert.equal(app.passage(), 'Пристольный', 'the longest fitting word uses more space than the short prefix');
  app.resize(720);
  assert.equal(app.passage(), passage);
  app.resize(200);
  app.stroke('а');
  app.stroke('x');
  app.resize(120);
  assert.equal(app.passage(), fitted);
  assert.equal(app.element('textDisplay').scrollLeft, 0);
  const line = app.element('textDisplay').children[0];
  const scale = Number(line.style.transform.match(/^scale\(([\d.]+)\)$/)?.[1]);
  assert.ok(scale > 0 && scale < 1 && scale * fitted.length * 12 + 24 <= 120);
  assert.equal(app.chars().indexOf(app.selector('.char.current')), 1);
  assert.deepEqual(app.marked('char-issue', 'issue'), [[1, 'б', '1']]);
  app.resize(720);
  assert.equal(app.passage(), fitted);
  assert.equal(line.style.transform, '');
  assert.equal(line.classList.contains('justified'), false, 'do not stretch a short started line across a wide window');
  assert.equal(app.chars().indexOf(app.selector('.char.current')), 1);
  assert.deepEqual(app.marked('char-issue', 'issue'), [[1, 'б', '1']]);

  app.resize(200);
  app.click('#restartBtn');
  assert.equal(app.passage(), fitted);
  assert.equal(app.element('textDisplay').scrollLeft, 0);
  assert.equal(app.chars().indexOf(app.selector('.char.current')), 0);
  assert.deepEqual(app.marked('char-issue', 'issue'), []);
});

test('the coach shares the restart row with the report throughout a timed lesson', () => {
  const app = createTrainer({ passages: { ru: 'аб' } });
  const coach = app.element('coachPanel');
  const report = app.element('sessionResult');
  const restart = app.element('restartBtn');
  const footer = restart.closest('.typing-footer');
  assert.ok(footer.contains(coach));
  assert.equal(coach.parentNode, report.parentNode);
  const checkRow = completed => {
    assert.equal(coach.hidden, completed);
    assert.equal(restart.hidden, completed);
    assert.equal(report.hidden, !completed);
    assert.equal(app.element('nextBtn').hidden, !completed);
  };
  app.select('modeSelect', 1);
  app.stroke('x');
  checkRow(false);
  app.click('#restartBtn');
  app.type('аб');
  app.click('#pauseBtn');
  checkRow(false);
  app.click('#finishBtn');
  checkRow(true);
  app.stroke('Enter');
  checkRow(false);
  app.type('аб');
  checkRow(true);
});

test('mobile result keeps the controls compact and opens the analysis on demand', () => {
  const app = createTrainer({ width: 375, passages: { ru: 'аб' } });
  assert.equal(app.value('coachChar'), 'а');
  assert.equal(app.element('coachPanel').hidden, false);
  assert.equal(app.element('sessionResult').hidden, true);
  app.stroke('x');
  app.type('аб');
  assert.equal(app.element('coachPanel').hidden, true);
  assert.equal(app.element('sessionResult').hidden, false);
  assert.equal(app.element('sessionInsightDetails').open, false);
  assert.equal(app.element('sessionInsightDetails').hidden, false);
  assert.equal(app.selector('#findErrorBtn').parentNode, app.selector('#nextBtn').parentNode);
  assert.equal(app.value('statusMsg'), '');
  assert.match(app.value('lessonHint'), /В следующем задании/);
  app.element('sessionInsightDetails').open = true;
  assert.equal(app.element('sessionInsightDetails').open, true, 'the full statistical observation remains available');
  app.click('#findErrorBtn');
  assert.match(app.value('lessonHint'), /Ошибка 1 из 1/);
  app.click('#nextBtn');
  assert.equal(app.element('coachPanel').hidden, false);
  assert.equal(app.element('sessionResult').hidden, true);
  assert.equal(app.element('sessionInsightDetails').hidden, true);
  assert.equal(app.element('sessionInsightDetails').open, false);

  const clean = createTrainer({ width: 375, passages: { ru: 'а' } });
  clean.stroke('а');
  assert.equal(clean.element('sessionInsightDetails').hidden, true, 'the analysis affordance is omitted when there is nothing useful to show');
});

test('the result button visits each missed position once before wrapping, including repeated letters', () => {
  const passage = 'аб '.repeat(20) + 'аб';
  const app = createTrainer({ passages: { ru: passage }, width: 800 });
  const display = app.element('textDisplay');
  const find = app.element('findErrorBtn');
  const positions = [0, 30, 60];
  for (const [index, char] of [...passage].entries()) {
    if (positions.includes(index)) app.nativeInput('в');
    if (index === 30) app.nativeInput('г');
    app.nativeInput(char);
  }
  assert.deepEqual(app.marked('char-issue', 'issue'), [[0, 'а', '1'], [30, 'а', '2'], [60, 'а', '1']]);
  assert.equal(app.value('errors'), '3 ошибки');
  assert.equal(find.hidden, false);
  const chars = app.chars();
  for (const [step, index] of [...positions, 0].entries()) {
    if (step) app.click('#findErrorBtn');
    const selected = display.querySelectorAll('.char-selected-issue');
    assert.equal(selected.length, 1);
    assert.equal(selected[0], chars[index]);
    assert.equal(display.scrollLeft, 0, 'selecting an issue never shifts the line');
    assert.equal(app.passage(), passage);
  }
  assert.equal(app.calls.length, 1, 'finding an issue never advances the session');
  app.click('#nextBtn');
  assert.deepEqual(app.calls.at(-1), { lang: 'ru', focus: { а: 3 } });
  assert.deepEqual(app.marked('char-issue', 'issue'), []);
  assert.equal(app.selector('.char-selected-issue'), null);
  assert.equal(display.scrollLeft, 0);
  app.type(passage);
  assert.equal(find.hidden, true, 'a clean pass has no errors to find');
});

test('the two languages keep separate cycles even across reloads', () => {
  const storage = new Map();
  const app = createTrainer({ storage });
  app.stroke('x');
  app.stroke('а');
  app.stroke('x');
  app.type('б б');
  app.stroke('x');
  app.stroke('а');
  app.click('button[data-lang="en"]');
  assert.deepEqual(app.calls.at(-1), { lang: 'en', focus: null });
  app.type('az za');
  app.click('#nextBtn');
  assert.deepEqual(app.calls.at(-1), { lang: 'en', focus: {} });

  const reopened = createTrainer({ storage });
  reopened.click('button[data-lang="ru"]');
  assert.deepEqual(reopened.calls.at(-1), { lang: 'ru', focus: { а: 2, б: 1 } });
});

test('coach switches between fingers, both thumbs and the opposite Shift without stale hints', () => {
  const app = createTrainer({ passages: { ru: 'а БеЁ' } });
  const active = () => app.element('hands').querySelectorAll('.finger.active').map(el => el.dataset.finger);
  assert.equal(app.value('coachChar'), 'а');
  assert.equal(app.value('coachFinger'), 'Указательный');
  assert.equal(app.value('coachHand'), 'левая');
  assert.equal(app.value('coachSub'), '');
  assert.deepEqual(active(), ['l-index']);

  app.stroke('а');
  assert.equal(app.value('coachChar'), 'Пробел');
  assert.equal(app.value('coachHand'), 'любая рука');
  assert.deepEqual(active(), ['thumb', 'thumb']);
  app.stroke(' ');
  assert.equal(app.value('coachHand'), 'правая');
  assert.equal(app.value('coachSub'), 'Левый Shift');
  assert.equal(app.element('coachShift').hidden, false);
  assert.equal(app.selector('.shift-target').dataset.code, 'ShiftLeft');
  assert.deepEqual(active(), ['r-middle']);

  app.stroke('Б', { shiftKey: true });
  assert.equal(app.value('coachSub'), 'е или ё');
  assert.equal(app.element('coachShift').hidden, true);
  assert.equal(app.selector('.shift-target'), null);
  app.nativeInput('ё');
  assert.equal(app.value('coachSub'), 'Правый Shift · Е/Ё');
  assert.equal(app.selector('.shift-target').dataset.code, 'ShiftRight');
  assert.deepEqual(active(), ['l-index']);

  app.nativeInput('Е');
  assert.equal(app.element('coachPanel').hidden, true);
  assert.equal(app.element('sessionResult').hidden, false);
  assert.equal(app.selector('.shift-target'), null);
  assert.deepEqual(active(), []);
  app.click('#nextBtn');
  assert.equal(app.element('coachPanel').hidden, false);
  assert.equal(app.element('coachShift').hidden, true);
  assert.equal(app.value('coachSub'), '');
  assert.equal(app.value('coachChar'), 'а');
  assert.deepEqual(active(), ['l-index']);
});

test('English hints clear Shift when the next character is lowercase or the line restarts', () => {
  const app = createTrainer({ passages: { ru: 'аб', en: 'jFe' } });
  app.click('button[data-lang="en"]');
  app.stroke('j');
  assert.equal(app.value('coachSub'), 'Правый Shift');
  app.click('#restartBtn');
  assert.equal(app.value('coachHand'), 'правая');
  assert.equal(app.value('coachSub'), '');
  assert.equal(app.element('coachShift').hidden, true);
  app.stroke('j');
  app.stroke('F', { shiftKey: true });
  assert.equal(app.value('coachChar'), 'e');
  assert.equal(app.value('coachSub'), '');
  assert.equal(app.element('coachShift').hidden, true);
});

test('mobile input accepts same-case е and ё in both directions and rejects paste', () => {
  const app = createTrainer({ passages: { ru: 'Ёж, ель.', en: 'Az, ba.' } });
  app.nativeInput('Ёж, ель.', { inputType: 'insertFromPaste' });
  assert.equal(app.current(), 'Ё');
  app.nativeInput('Ёж, ель.');
  assert.equal(app.current(), 'Ё');
  app.nativeInput('е');
  assert.equal(app.current(), 'Ё');
  app.nativeInput('Е', { inputType: 'insertCompositionText', isComposing: true });
  assert.equal(app.current(), 'Ё');
  app.nativeInput('Е', { inputType: 'insertCompositionText' });
  for (const char of 'ж, ёль.') app.nativeInput(char);
  assert.equal(app.value('errors'), '1 ошибка');
  assert.deepEqual(app.marked('char-issue', 'issue'), [[0, 'Ё', '1']]);
  assert.equal(app.element('sessionResult').hidden, false);
});

test('desktop input accepts same-case physical е and ё in both directions', () => {
  const app = createTrainer({ passages: { ru: 'Ё Е е ё' } });
  app.stroke('t'); // Physical Е key with the OS in English and no Shift.
  assert.equal(app.current(), 'Ё');
  app.stroke('T', { shiftKey: true });
  app.stroke(' ');
  app.stroke('Ё', { shiftKey: true });
  app.stroke(' ');
  app.stroke('ё');
  app.stroke(' ');
  app.stroke('е');
  assert.equal(app.value('errors'), '1 ошибка');
  assert.equal(app.element('sessionResult').hidden, false);
});

test('independent settings preserve the current phase and survive a reload', () => {
  const storage = new Map();
  const app = createTrainer({ storage });
  assert.deepEqual(app.settings, [{ capitals: true, punctuation: true }]);
  assert.equal(app.element('capitalsToggle').checked, true);
  assert.equal(app.element('punctuationToggle').checked, true);
  assert.equal(app.element('settingsNotice').hidden, true);

  app.setCheckbox('capitalsToggle', false);
  assert.deepEqual(app.settings.at(-1), { capitals: false, punctuation: true });
  assert.deepEqual(app.calls.at(-1), { lang: 'ru', focus: null });
  assert.equal(app.calls.length, 2);

  app.stroke('x');
  app.setCheckbox('punctuationToggle', false);
  assert.equal(app.calls.length, 2, 'keep a passage after the first attempt, even before it advances');
  assert.equal(app.value('errors'), '1 ошибка');
  assert.equal(app.element('settingsNotice').hidden, false);
  app.type('аб ба');
  app.setCheckbox('capitalsToggle', true);
  assert.equal(app.element('sessionResult').hidden, false);
  assert.equal(app.calls.length, 2, 'leave the completed result visible');
  app.click('#nextBtn');
  assert.deepEqual(app.calls.at(-1), { lang: 'ru', focus: { а: 1 } });
  assert.deepEqual(app.settings.at(-1), { capitals: true, punctuation: false });
  assert.equal(app.element('settingsNotice').hidden, true);

  const reopened = createTrainer({ storage });
  assert.equal(reopened.element('capitalsToggle').checked, true);
  assert.equal(reopened.element('punctuationToggle').checked, false);
  assert.deepEqual(reopened.calls.at(-1), { lang: 'ru', focus: { а: 1 } });
  reopened.setCheckbox('capitalsToggle', false);
  assert.deepEqual(reopened.calls.at(-1), { lang: 'ru', focus: { а: 1 } });
  assert.deepEqual(reopened.settings.at(-1), { capitals: false, punctuation: false });
  reopened.click('button[data-lang="en"]');
  assert.deepEqual(reopened.calls.at(-1), { lang: 'en', focus: null });
  assert.deepEqual(reopened.settings.at(-1), { capitals: false, punctuation: false });
});

test('format changes keep only correction targets compatible with the new passage', () => {
  const app = createTrainer({ passages: { ru: 'Щ!' } });
  app.nativeInput('ш');
  app.nativeInput('Щ');
  app.nativeInput('?');
  app.nativeInput('!');
  assert.deepEqual(app.marked('char-issue', 'issue'), [[0, 'Щ', '1'], [1, '!', '1']]);
  app.setCheckbox('capitalsToggle', false);
  app.setCheckbox('punctuationToggle', false);
  app.click('#nextBtn');
  assert.deepEqual(app.calls.at(-1), { lang: 'ru', focus: { щ: 1 } });
  assert.deepEqual(app.marked('char-issue', 'issue'), []);
});

function random(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 2 ** 32;
  };
}

test('the shipped generator and trainer complete both phases of a real exercise', () => {
  const app = createTrainer({ rng: random(405) });
  const initial = app.passage();
  assert.ok(initial.length > 80);
  assert.ok(initial.includes('ъ'));
  for (const char of initial) {
    if (char === 'ъ') app.nativeInput('ь');
    app.nativeInput(char);
  }
  const expectedIssues = [...initial].flatMap((char, index) => char === 'ъ' ? [[index, char, '1']] : []);
  assert.deepEqual(app.marked('char-issue', 'issue'), expectedIssues);
  app.click('#nextBtn');
  const review = app.passage();
  const countHardSigns = text => [...text].filter(char => char === 'ъ').length;
  assert.ok(countHardSigns(review) > countHardSigns(initial));
  assert.deepEqual(app.marked('char-focus', 'reviewCount'), [...review].flatMap((char, index) =>
    char === 'ъ' ? [[index, char, String(expectedIssues.length)]] : []));
  for (const char of review) app.nativeInput(char);
  assert.equal(app.value('errors'), '0 ошибок');
  assert.equal(app.value('progressLabel'), '100%');
  app.click('#nextBtn');
  assert.deepEqual(app.calls.at(-1), { lang: 'ru', focus: null });
});

test('the bilingual generator produces varied passages and concentrates corrections on rare letters', () => {
  const context = vm.createContext({ window: {} });
  vm.runInContext(source('content.js'), context, { filename: 'content.js' });
  const { generateText } = context.window.THINKTYPE_CONTENT;
  for (const [lang, alphabet, focus] of [
    ['ru', 'абвгдеёжзийклмнопрстуфхцчшщъыьэюя', 'ъ'],
    ['en', 'abcdefghijklmnopqrstuvwxyz', 'q'],
  ]) {
    const languagePattern = new RegExp('^[' + alphabet + ' .,;:!?\-]+$', 'i');
    const words = new Set();
    const lowerCharCounts = Object.fromEntries([...alphabet].map(char => [char, 0]));
    let focusedOccurrences = 0;
    function distinctWords(passage) {
      assert.match(passage, languagePattern);
      assert.equal(passage.trim(), passage);
      const items = passage.split(' ').map(word => word.toLowerCase().replace(/[^\p{L}]/gu, ''));
      assert.equal(items.length, 24);
      assert.equal(new Set(items).size, items.length);
      assert.ok(items.every(Boolean));
      return items;
    }
    for (let seed = 1; seed <= 30; seed += 1) {
      const text = generateText(lang, { rng: random(seed), wordCount: 24 });
      for (const word of distinctWords(text)) words.add(word);
      for (const char of text.toLowerCase()) {
        if (Object.hasOwn(lowerCharCounts, char)) lowerCharCounts[char] += 1;
      }
      const correction = generateText(lang, { rng: random(seed), wordCount: 24, focus: { [focus]: 4 } });
      distinctWords(correction);
      focusedOccurrences += [...correction.toLowerCase()].filter(char => char === focus).length;
    }
    assert.ok(words.size > 300, lang + ' should yield hundreds of distinct pseudowords');
    assert.ok(Object.values(lowerCharCounts).every(Boolean), lang + ' should cover the full alphabet across sessions');
    assert.ok(focusedOccurrences > 2 * lowerCharCounts[focus] && focusedOccurrences > 100,
      lang + ' correction passages should contain substantially more ' + focus);
  }
});

test('capital letters and punctuation can be enabled independently, including in corrections', () => {
  const context = vm.createContext({ window: {} });
  vm.runInContext(source('content.js'), context, { filename: 'content.js' });
  const { generateText } = context.window.THINKTYPE_CONTENT;

  for (const [lang, lowercase] of [['ru', 'щ'], ['en', 'q']]) {
    const uppercase = lowercase.toUpperCase();
    const join = lang === 'ru' ? '-' : "'";
    const freq = (text, char) => [...text].filter(value => value === char).length;
    for (const capitals of [false, true]) {
      for (const punctuation of [false, true]) {
        const options = { wordCount: 24, capitals, punctuation };
        const ordinary = generateText(lang, { ...options, rng: random(201) });
        const correction = generateText(lang, { ...options, rng: random(201), focus: { [uppercase]: 5, '!': 2, [join]: 1 } });
        for (const text of [ordinary, correction]) {
          assert.equal(/[A-ZА-ЯЁ]/.test(text), capitals);
          assert.equal(/[.,;:!?'-]/.test(text), punctuation);
          assert.equal(text.split(' ').length, 24);
        }
        const expected = capitals ? uppercase : lowercase;
        assert.ok(freq(correction, expected) > freq(ordinary, expected), lang + ' correction should emphasize ' + expected);
        assert.equal(correction.includes('!'), punctuation);
        assert.equal(correction.includes(join), punctuation);
      }
    }
  }
});
