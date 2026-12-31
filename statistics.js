'use strict';

let statsView = 'overview';

function exportProfile() {
  const { history, errorLog, cycle, format, lang, minutes, adaptive, layout } = state;
  const theme = document.documentElement.dataset.theme;
  const data = { app: 'ThinkType', version: 1, history, errorLog, cycle, format, lang, minutes, adaptive, layout, theme };
  const link = makeEl('a');
  link.download = 'ThinkType-' + new Date().toISOString().slice(0, 10) + '.json';
  link.href = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: 'application/json' }));
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

async function importProfile() {
  const input = $('profileFile');
  const file = input.files[0];
  if (!file) return;
  input.value = '';
  const notice = $('profileStatus');
  notice.textContent = '';
  let data;
  try {
    if (file.size > 10 * 1024 * 1024) throw new Error('File too large');
    data = Profile.parseBackup(await file.text());
    if (!Object.hasOwn(KEYBOARD_LAYOUTS, data.layout)) throw new Error('Unknown layout');
  } catch {
    notice.textContent = 'Не удалось прочитать профиль ThinkType. Проверьте формат и размер файла (до 10 МБ).';
    return;
  }
  if (!window.confirm('Заменить историю и настройки данными из файла? Сессий: ' + data.history.length + '. Текущий набор будет сброшен.')) return;
  const entries = [
    [HISTORY_KEY, JSON.stringify(Profile.trimHistory(data.history))], [ERRORLOG_KEY, JSON.stringify(data.errorLog)],
    [CYCLE_KEY, JSON.stringify(data.cycle)], [FORMAT_KEY, JSON.stringify(data.format)],
    [LANGUAGE_KEY, JSON.stringify(data.lang)], [MODE_KEY, String(data.minutes)],
    [ADAPT_KEY, String(data.adaptive)], [LAYOUT_KEY, data.layout],
  ];
  if (data.theme) entries.push(['thinktype-theme', data.theme]);
  const previous = [];
  try {
    const storage = window.localStorage;
    for (const [key, next] of entries) {
      const old = storage.getItem(key);
      storage.setItem(key, next);
      previous.push([key, old]);
    }
  } catch {
    notice.textContent = 'Не удалось записать профиль в хранилище браузера.';
    for (const [key, old] of previous.reverse()) {
      if (old === null) window.localStorage.removeItem(key);
      else window.localStorage.setItem(key, old);
    }
    return;
  }
  state.cycle = {};
  state.layout = data.layout;
  if (data.theme) setTheme(data.theme);
  loadStoredData();
  $('storageNotice').hidden = true;
  capitalsToggle.checked = state.format.capitals;
  punctuationToggle.checked = state.format.punctuation;
  $('adaptiveToggle').checked = state.adaptive;
  $('statsLanguage').value = state.lang;
  updateSelector(langSwitch, 'lang', state.lang);
  updateSelector(layoutSwitch, 'layout', state.layout);
  renderKeyboard();
  startSession();
  renderStatsPanel();
  notice.textContent = 'Профиль восстановлен. Сессий: ' + state.history.length + '.';
}

function bindStatistics() {
  $('adaptiveToggle').checked = state.adaptive;
  $('adaptiveToggle').addEventListener('change', () => {
    state.adaptive = $('adaptiveToggle').checked;
    const saved = saveJson(ADAPT_KEY, state.adaptive);
    if (!state.attempts && state.phase === TRAINING) startSession();
    $('profileStatus').textContent = state.adaptive ? 'Адаптация включена для новых тренировок.' : 'Адаптация отключена.';
    if (!saved) $('profileStatus').textContent += ' Изменение действует до закрытия страницы.';
    renderStatsPanel();
  });
  $('statsTabs').querySelectorAll('button').forEach(button => {
    button.addEventListener('click', () => {
      statsView = button.dataset.view;
      renderStatsPanel();
    });
  });
  $('statsFilters').querySelectorAll('select').forEach(select => select.addEventListener('change', renderStatsPanel));
  $('exportProfile').addEventListener('click', exportProfile);
  $('importProfile').addEventListener('click', () => $('profileFile').click());
  $('profileFile').addEventListener('change', importProfile);
}

function renderStatsPanel() {
  updateSelector($('statsTabs'), 'view', statsView);
  $('statsFilters').hidden = statsView === 'overview';
  $('chartMetric').hidden = $('chartPeriod').hidden = statsView !== 'progress';
  $('heatMetric').hidden = statsView !== 'keyboard';
  $('sequenceSize').hidden = statsView !== 'sequences';
  statsBody.replaceChildren();
  statsBody.scrollTop = 0;
  const lang = $('statsLanguage').value;
  if (statsView === 'overview') return renderOverview();
  if (statsView === 'progress') return renderProgress(lang);
  const profile = Profile.analyze(state.history, lang);
  if (statsView === 'keyboard') renderHeatmap(profile);
  else renderSequences(profile);
}

function statsSection(title) {
  const section = makeEl('section', 'stats-section');
  section.appendChild(makeEl('h3', null, title));
  statsBody.appendChild(section);
  return section;
}

function detailTable(section, columns, rows) {
  const wrap = makeEl('div', 'table-wrap');
  const table = makeEl('table', 'history-table');
  for (const [i, row] of [columns, ...rows].entries()) {
    const tr = makeEl('tr');
    row.forEach((cell, col) => tr.appendChild(makeEl(i ? 'td' : 'th', col ? 'num' : '', cell)));
    table.appendChild(tr);
  }
  wrap.appendChild(table);
  section.appendChild(wrap);
}

function renderProgress(lang) {
  const metric = $('chartMetric').value || 'cpm';
  const days = Number($('chartPeriod').value);
  const since = days ? Date.now() - days * 86400000 : 0;
  const rows = state.history.filter(row => row.lang === lang && row.t >= since && Number.isFinite(row[metric]));
  const labels = { cpm: 'Скорость, симв./мин', accuracy: 'Точность, %', rhythm: 'Ритмичность, из 100', durationMs: 'Время набора, с' };
  const section = statsSection(labels[metric]);
  if (!rows.length) {
    section.appendChild(makeEl('p', 'empty-note', 'Нет измерений за выбранный период.'));
    return;
  }
  const values = rows.map(row => metric === 'durationMs' ? row.durationMs / 1000 : row[metric]);
  const rolling = values.map((_, i) => {
    const recent = values.slice(Math.max(0, i - 4), i + 1);
    return recent.reduce((sum, value) => sum + value, 0) / recent.length;
  });
  const max = Math.max(1, ...values);
  const min = Math.max(0, Math.min(...values) - Math.max(1, Math.ceil(max * 0.05)));
  const width = 720;
  const x = i => values.length === 1 ? width / 2 : 6 + i * (width - 12) / (values.length - 1);
  const y = value => 172 - 160 * (value - min) / (max - min);
  const legend = makeEl('div', 'chart-legend');
  legend.append(makeEl('span', 'observed', 'Сессии: ' + values.length),
    makeEl('span', 'smoothed', 'Среднее за ' + Math.min(5, values.length) + ': ' + +rolling.at(-1).toFixed(1)));
  const plot = makeEl('div', 'plot');
  const axis = makeEl('div', 'plot-axis');
  for (let i = 0; i <= 4; i++) axis.appendChild(makeEl('span', null, +(max - (max - min) * i / 4).toFixed(1)));
  const graph = createSvgEl('svg', { viewBox: '0 0 720 184', preserveAspectRatio: 'none', role: 'img', 'aria-label': labels[metric] });
  for (let i = 0; i <= 4; i++) {
    const level = 12 + 40 * i;
    graph.appendChild(createSvgEl('line', { x1: 0, x2: width, y1: level, y2: level, stroke: 'var(--border)' }));
  }
  // Limit SVG detail to the number of horizontal pixels; summaries still use all sessions.
  const step = Math.max(1, Math.ceil(rows.length / width));
  const indices = rows.map((_, i) => i).filter(i => i % step === 0 || i === rows.length - 1);
  for (const [series, color] of [[values, 'var(--accent-2)'], [rolling, 'var(--accent)']]) {
    graph.appendChild(createSvgEl('polyline', { points: indices.map(i => x(i) + ',' + y(series[i])).join(' '),
      fill: 'none', stroke: color, 'stroke-width': 2, 'stroke-linejoin': 'round', 'vector-effect': 'non-scaling-stroke' }));
  }
  for (const i of indices) {
    const point = createSvgEl('circle', { cx: x(i), cy: y(values[i]), r: rows.length > 100 ? 2 : 4, fill: 'var(--accent-2)' });
    const title = createSvgEl('title', {});
    title.textContent = formatDateTime(rows[i].t) + ' · ' + +values[i].toFixed(1);
    point.appendChild(title);
    graph.appendChild(point);
  }
  plot.append(axis, graph);
  const dates = makeEl('div', 'plot-dates');
  dates.appendChild(makeEl('span', null, formatDateTime(rows[0].t)));
  if (rows.length > 1) dates.appendChild(makeEl('span', null, formatDateTime(rows.at(-1).t)));
  section.append(legend, plot, dates);
}

function renderSequences(profile) {
  const size = Number($('sequenceSize').value);
  const section = statsSection('Переход к последней букве · сессий: ' + profile.sessions);
  const entries = profile.sequences.filter(item => (!size || item.key.length === size) && item.count >= Profile.MIN_SAMPLES);
  if (entries.length) {
    detailTable(section, ['Сочетание', 'Замеров', 'Время', 'Ошибки', 'Точность'], entries.slice(0, 40).map(item =>
      [item.key, item.count, item.ms + ' мс', item.errors, item.accuracy + '%']));
  } else section.appendChild(makeEl('p', 'empty-note', 'Пока нет сочетаний с тремя и более замерами.'));
  const confusions = new Map();
  for (const entry of state.errorLog) {
    if (entry.lang !== profile.lang) continue;
    const pair = displayChar(entry.expected) + ' → ' + displayChar(entry.pressed);
    confusions.set(pair, (confusions.get(pair) || 0) + 1);
  }
  if (confusions.size) detailTable(statsSection('Частые замены в журнале'), ['Ожидалось → нажато', 'Ошибки'], orderedErrors(confusions).slice(0, 10));
}

function renderHeatmap(profile) {
  const speed = $('heatMetric').value === 'speed';
  const section = statsSection('Тепловая карта · сессий: ' + profile.sessions);
  const map = buildCharMap(profile.lang);
  const byKey = Profile.groupKeys(profile, key => map[key]?.code);
  const byFinger = Profile.groupKeys(profile, key => FINGER_BY_CODE[map[key]?.code]);
  const byHand = groupHands(profile, map);
  const legend = makeEl('div', 'heat-legend');
  const good = Math.round(profile.mean);
  const fair = Math.round(profile.mean * 1.3);
  const range = speed ? ['До ' + good + ' мс', 'До ' + fair + ' мс', 'Более ' + fair + ' мс'] : ['От 97%', '90–96%', 'Ниже 90%'];
  if (!speed || good) range.forEach((label, i) => legend.appendChild(makeEl('span', ['good', 'fair', 'poor'][i], label)));
  legend.appendChild(makeEl('span', 'unknown', 'Менее 3 замеров'));
  const scroll = makeEl('div', 'heat-scroll');
  const board = makeEl('div', 'keyboard heat-board');
  renderKeyboard(board, profile.lang);
  const detail = makeEl('p', 'heat-detail', profile.sessions ? 'Средний интервал: ' + (good ? good + ' мс' : '—') : 'Нет замеров для этого языка.');
  board.querySelectorAll('.key').forEach(key => {
    const entry = byKey.get(key.dataset.code);
    if (!entry) return;
    const ms = entry.timed ? Math.round(entry.total / entry.timed) : null;
    const accuracy = Math.round(100 * (1 - entry.errors / entry.count));
    if ((speed ? entry.timed : entry.count) >= Profile.MIN_SAMPLES) {
      const grade = speed ? (ms <= good ? 'good' : ms <= fair ? 'fair' : 'poor') :
        (accuracy >= 97 ? 'good' : accuracy >= 90 ? 'fair' : 'poor');
      key.classList.add(grade);
    }
    const label = key.querySelector('.key-main').textContent;
    key.title = label + ' · ' + accuracy + '% · ' + (ms === null ? '—' : ms + ' мс') + ' · ошибок: ' + entry.errors + ' из ' + entry.count;
    key.addEventListener('click', () => { detail.textContent = key.title; });
    key.addEventListener('mouseenter', () => { detail.textContent = key.title; });
  });
  scroll.appendChild(board);
  section.append(legend, scroll, detail);
  const rows = (groups, ids, label) => ids.filter(id => groups.has(id)).map(id => {
    const item = groups.get(id);
    return [label(id), item.count, item.timed ? Math.round(item.total / item.timed) + ' мс' : '—', item.errors];
  });
  if (byHand.size) detailTable(statsSection('По рукам без пробела'), ['Рука', 'Символы', 'Интервал', 'Ошибки'],
    rows(byHand, ['l', 'r'], id => id === 'l' ? 'Левая' : 'Правая'));
  if (byFinger.size) detailTable(statsSection('По назначенным пальцам'), ['Палец', 'Символы', 'Интервал', 'Ошибки'],
    rows(byFinger, FINGER_ORDER, id => FINGERS[id].full));
}
