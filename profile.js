'use strict';

window.ThinkTypeProfile = (() => {
  const PROFILE_LIMIT = 50;
  const HISTORY_LIMIT = 10000;
  const MIN_SAMPLES = 3;

  const alphabet = lang => lang === 'ru' ? /^[а-яё .,!?:;-]+$/i : /^[a-z .,!?:;'-]+$/i;

  function validTrace(row) {
    const { text, gaps, misses } = row.trace || {};
    return typeof text === 'string' && alphabet(row.lang).test(text) &&
      Array.isArray(misses) && misses.length === row.errors &&
      (text.length === row.chars || (row.minutes && text.length === row.chars + 1 && misses.at(-1) === row.chars)) &&
      Array.isArray(gaps) && gaps.length === text.length && gaps[0] === 0 &&
      gaps.every(gap => Number.isInteger(gap) && gap >= 0 && gap <= 5000) &&
      misses.every((p, i) =>
        Number.isInteger(p) && p >= 0 && p < text.length && (!i || p > misses[i - 1]));
  }

  // Keep compact session summaries for charts, detailed traces only for recent lessons.
  function trimHistory(history, validate = false) {
    if (history.length > HISTORY_LIMIT) history = history.slice(-HISTORY_LIMIT);
    const count = { ru: 0, en: 0 };
    const positions = { ru: 0, en: 0 };
    for (let i = history.length - 1; i >= 0; i--) {
      const row = history[i];
      if (!row.trace) continue;
      if (validate && !validTrace(row)) {
        delete row.trace;
        continue;
      }
      positions[row.lang] += row.trace.text.length;
      if (++count[row.lang] > PROFILE_LIMIT || positions[row.lang] > 90000) delete row.trace;
    }
    return history;
  }

  function aggregate(samples, key, missed, delay) {
    if (!samples.has(key)) samples.set(key, { key, count: 0, errors: 0, total: 0, timed: 0 });
    const entry = samples.get(key);
    entry.count++;
    if (missed) entry.errors++;
    if (delay) {
      entry.total += delay;
      entry.timed++;
    }
  }

  function analyze(history, lang) {
    const samples = new Map();
    let total = 0;
    let timed = 0;
    const rows = history.filter(row => row.lang === lang && row.trace).slice(-PROFILE_LIMIT);
    for (const { trace } of rows) {
      const errors = new Set(trace.misses);
      let word = '';
      for (let i = 0; i < trace.text.length; i++) {
        const ch = trace.text[i].toLowerCase();
        const delay = trace.gaps[i];
        const missed = errors.has(i);
        aggregate(samples, ch, missed, delay);
        if (delay) {
          total += delay;
          timed++;
        }
        // A zero interval starts a fresh line or resumes after a pause.
        if (!delay) word = '';
        word = /^[а-яёa-z]$/.test(ch) ? (word + ch).slice(-4) : '';
        for (let size = 2; size <= word.length; size++) {
          aggregate(samples, word.slice(-size), missed, delay);
        }
      }
    }
    const mean = timed ? total / timed : 0;
    const keys = [];
    const sequences = [];
    for (const item of samples.values()) {
      item.ms = item.timed ? Math.round(item.total / item.timed) : null;
      item.accuracy = Math.round(100 * (1 - item.errors / item.count));
      const slow = item.timed >= MIN_SAMPLES && mean ? Math.max(0, item.ms / mean - 1.25) : 0;
      const mistakes = item.errors >= 2 ? item.errors / item.count : 0;
      item.score = item.count < MIN_SAMPLES ? 0 : (slow + 3 * mistakes) * item.count / (item.count + 5);
      (item.key.length === 1 ? keys : sequences).push(item);
    }
    const byDifficulty = (a, b) => b.score - a.score || b.count - a.count;
    keys.sort(byDifficulty);
    sequences.sort(byDifficulty);
    const targets = [];
    for (const item of sequences) {
      if (!item.score || targets.length === 2) break;
      if (!targets.some(key => key.includes(item.key) || item.key.includes(key))) targets.push(item.key);
    }
    const letters = keys.filter(item => item.score && /^[а-яёa-z]$/.test(item.key));
    targets.push(...letters.slice(0, 2).map(item => item.key));
    return { lang, sessions: rows.length, keys, sequences, targets, mean, samples };
  }

  function groupKeys(profile, getGroup) {
    const groups = new Map();
    for (const item of profile.keys) {
      const id = getGroup(item.key);
      if (!id) continue;
      if (!groups.has(id)) groups.set(id, { count: 0, timed: 0, total: 0, errors: 0 });
      const group = groups.get(id);
      for (const field of ['count', 'timed', 'total', 'errors']) group[field] += item[field];
    }
    return groups;
  }

  function insight(record, history, profile, hands) {
    const complete = row => !row.minutes || row.durationMs >= row.minutes * 60000;
    const previous = history.filter(row => row.lang === record.lang && row.phase === record.phase &&
      (row.minutes || 0) === (record.minutes || 0) && complete(row) && row.cpm > 0).slice(-10);
    const observations = [];
    if (record.cpm && complete(record) && previous.length >= 3) {
      const average = Math.round(previous.reduce((sum, row) => sum + row.cpm, 0) / previous.length);
      const delta = record.cpm - average;
      observations.push('Скорость: ' + (delta > 0 ? '+' : '') + delta + ' симв./мин к среднему за ' + previous.length + (previous.length < 5 ? ' занятия.' : ' занятий.'));
    }
    const hardest = profile.sequences.find(item => item.score > 0);
    if (hardest) {
      const detail = hardest.errors >= 2 ? 'ошибок: ' + hardest.errors + ' из ' + hardest.count :
        'переход ' + hardest.ms + ' мс при среднем ' + Math.round(profile.mean) + ' мс';
      observations.push('В сочетании «' + hardest.key + '» ' + detail + '.');
    } else {
      const problem = profile.keys.find(item => item.errors >= 2);
      if (problem) observations.push('«' + (problem.key === ' ' ? 'Пробел' : problem.key) + '»: ошибок ' + problem.errors + ' из ' + problem.count + '.');
    }
    const left = hands.get('l');
    const right = hands.get('r');
    if (observations.length < 2 && left?.timed >= 8 && right?.timed >= 8) {
      const l = Math.round(left.total / left.timed);
      const r = Math.round(right.total / right.timed);
      if (Math.max(l, r) > Math.min(l, r) * 1.15) {
        observations.push('Интервал перед клавишами левой руки: ' + l + ' мс, правой: ' + r + ' мс.');
      }
    }
    if (!observations.length && profile.mean) {
      const slower = profile.keys.filter(item => item.timed >= 3 && item.ms > profile.mean * 1.25).sort((a, b) => b.ms - a.ms)[0];
      observations.push(slower ? 'Перед «' + (slower.key === ' ' ? 'пробел' : slower.key) + '» в среднем ' + slower.ms + ' мс.' :
        'Средний интервал между нажатиями: ' + Math.round(profile.mean) + ' мс.');
    }
    return observations.join(' ');
  }

  function parseBackup(text) {
    const data = JSON.parse(text);
    const valid = condition => {
      if (!condition) throw new Error('Invalid ThinkType profile');
    };
    const language = lang => lang === 'ru' || lang === 'en';
    const number = (value, max = Number.MAX_SAFE_INTEGER) => Number.isSafeInteger(value) && value >= 0 && value <= max;
    const object = value => value && typeof value === 'object' && !Array.isArray(value);
    const minutes = value => [0, 1, 3, 5, 10].includes(value);
    const phase = value => value === 'training' || value === 'review';
    const validRow = row => language(row?.lang) && number(row.t, 8640000000000000) &&
      (row.phase === undefined || phase(row.phase)) && (row.minutes === undefined || minutes(row.minutes));
    valid(data?.app === 'ThinkType' && data.version === 1 && language(data.lang) && minutes(data.minutes));
    valid(typeof data.layout === 'string' && (data.theme === undefined || ['light', 'dark'].includes(data.theme)));
    valid(typeof data.format?.capitals === 'boolean' && typeof data.format.punctuation === 'boolean' && typeof data.adaptive === 'boolean');
    valid(Array.isArray(data.history) && data.history.length <= HISTORY_LIMIT && Array.isArray(data.errorLog) && data.errorLog.length <= 500);
    valid(object(data.cycle));
    for (const [lang, step] of Object.entries(data.cycle)) {
      valid(language(lang) && phase(step?.phase));
      valid(step.phase === 'training' ? step.focus === undefined : object(step.focus));
      for (const [key, value] of Object.entries(step.focus || {})) {
        valid(key.length === 1 && alphabet(lang).test(key) && Number.isSafeInteger(value) && value > 0);
      }
    }
    for (const row of data.history) {
      valid(validRow(row) && number(row.cpm) && number(row.durationMs) && number(row.accuracy, 100));
      valid(number(row.errors) && number(row.chars));
      valid((row.tempo == null || number(row.tempo)) && (row.rhythm == null || number(row.rhythm, 100)));
      if (row.minutes) valid(row.phase === 'training' && row.durationMs <= row.minutes * 60000);
      if (row.trace !== undefined) valid(phase(row.phase) && validTrace(row));
    }
    for (const entry of data.errorLog) {
      valid(validRow(entry) && typeof entry.expected === 'string' && typeof entry.pressed === 'string');
      valid(entry.expected.length <= 16 && entry.pressed.length <= 32 && (entry.finger == null || typeof entry.finger === 'string'));
    }
    return data;
  }

  return { analyze, groupKeys, insight, trimHistory, parseBackup, MIN_SAMPLES };
})();
