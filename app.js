/* ===== ThinkType — тренажёр слепой печати ===== */
'use strict';

/* ---------- Раскладки: физический код клавиши -> [без Shift, с Shift] ---------- */

const KEYMAPS = {
  en: {
    Backquote: ['`', '~'],
    Digit1: ['1', '!'],
    Digit2: ['2', '@'],
    Digit3: ['3', '#'],
    Digit4: ['4', '$'],
    Digit5: ['5', '%'],
    Digit6: ['6', '^'],
    Digit7: ['7', '&'],
    Digit8: ['8', '*'],
    Digit9: ['9', '('],
    Digit0: ['0', ')'],
    Minus: ['-', '_'],
    Equal: ['=', '+'],
    KeyQ: ['q', 'Q'],
    KeyW: ['w', 'W'],
    KeyE: ['e', 'E'],
    KeyR: ['r', 'R'],
    KeyT: ['t', 'T'],
    KeyY: ['y', 'Y'],
    KeyU: ['u', 'U'],
    KeyI: ['i', 'I'],
    KeyO: ['o', 'O'],
    KeyP: ['p', 'P'],
    BracketLeft: ['[', '{'],
    BracketRight: [']', '}'],
    Backslash: ['\\', '|'],
    KeyA: ['a', 'A'],
    KeyS: ['s', 'S'],
    KeyD: ['d', 'D'],
    KeyF: ['f', 'F'],
    KeyG: ['g', 'G'],
    KeyH: ['h', 'H'],
    KeyJ: ['j', 'J'],
    KeyK: ['k', 'K'],
    KeyL: ['l', 'L'],
    Semicolon: [';', ':'],
    Quote: ["'", '"'],
    KeyZ: ['z', 'Z'],
    KeyX: ['x', 'X'],
    KeyC: ['c', 'C'],
    KeyV: ['v', 'V'],
    KeyB: ['b', 'B'],
    KeyN: ['n', 'N'],
    KeyM: ['m', 'M'],
    Comma: [',', '<'],
    Period: ['.', '>'],
    Slash: ['/', '?'],
  },
  ru: {
    Backquote: ['ё', 'Ё'],
    Digit1: ['1', '!'],
    Digit2: ['2', '"'],
    Digit3: ['3', '№'],
    Digit4: ['4', ';'],
    Digit5: ['5', '%'],
    Digit6: ['6', ':'],
    Digit7: ['7', '?'],
    Digit8: ['8', '*'],
    Digit9: ['9', '('],
    Digit0: ['0', ')'],
    Minus: ['-', '_'],
    Equal: ['=', '+'],
    KeyQ: ['й', 'Й'],
    KeyW: ['ц', 'Ц'],
    KeyE: ['у', 'У'],
    KeyR: ['к', 'К'],
    KeyT: ['е', 'Е'],
    KeyY: ['н', 'Н'],
    KeyU: ['г', 'Г'],
    KeyI: ['ш', 'Ш'],
    KeyO: ['щ', 'Щ'],
    KeyP: ['з', 'З'],
    BracketLeft: ['х', 'Х'],
    BracketRight: ['ъ', 'Ъ'],
    KeyA: ['ф', 'Ф'],
    KeyS: ['ы', 'Ы'],
    KeyD: ['в', 'В'],
    KeyF: ['а', 'А'],
    KeyG: ['п', 'П'],
    KeyH: ['р', 'Р'],
    KeyJ: ['о', 'О'],
    KeyK: ['л', 'Л'],
    KeyL: ['д', 'Д'],
    Semicolon: ['ж', 'Ж'],
    Quote: ['э', 'Э'],
    KeyZ: ['я', 'Я'],
    KeyX: ['ч', 'Ч'],
    KeyC: ['с', 'С'],
    KeyV: ['м', 'М'],
    KeyB: ['и', 'И'],
    KeyN: ['т', 'Т'],
    KeyM: ['ь', 'Ь'],
    Comma: ['б', 'Б'],
    Period: ['ю', 'Ю'],
    Slash: ['.', ','],
    Backslash: ['\\', '/'],
  },
};

const SPECIAL_LABELS = {
  Escape: 'Esc',
  F1: 'F1', F2: 'F2', F3: 'F3', F4: 'F4', F5: 'F5', F6: 'F6',
  F7: 'F7', F8: 'F8', F9: 'F9', F10: 'F10', F11: 'F11', F12: 'F12',
  Insert: 'Ins', PrintScreen: 'PrtSc', Delete: 'Del',
  Backspace: '⌫', Tab: 'Tab', CapsLock: 'Caps', Enter: '↵ Enter',
  ShiftLeft: '⇧ Shift', ShiftRight: '⇧ Shift',
  ControlLeft: 'Ctrl', ControlRight: 'Ctrl', MetaLeft: 'Win',
  AltLeft: 'Alt', AltRight: 'Alt', Fn: 'Fn',
  Space: 'пробел',
  ArrowLeft: '←', ArrowUp: '↑', ArrowDown: '↓', ArrowRight: '→',
  PageUp: 'PgUp', PageDown: 'PgDn',
  Home: 'Home', End: 'End', ScrollLock: 'ScrLk', Pause: 'Pause', ContextMenu: 'Menu',
};

/* ---------- Пальцы ---------- */

const FINGERS = {
  'l-pinky':  { color: '#fb7185', short: 'мизинец Л',      full: 'мизинец левой руки' },
  'l-ring':   { color: '#fb923c', short: 'безымянный Л',   full: 'безымянный палец левой руки' },
  'l-middle': { color: '#facc15', short: 'средний Л',      full: 'средний палец левой руки' },
  'l-index':  { color: '#4ade80', short: 'указательный Л', full: 'указательный палец левой руки' },
  'thumb':    { color: '#38bdf8', short: 'большой',        full: 'большой палец' },
  'r-index':  { color: '#2dd4bf', short: 'указательный П', full: 'указательный палец правой руки' },
  'r-middle': { color: '#60a5fa', short: 'средний П',      full: 'средний палец правой руки' },
  'r-ring':   { color: '#818cf8', short: 'безымянный П',   full: 'безымянный палец правой руки' },
  'r-pinky':  { color: '#c084fc', short: 'мизинец П',      full: 'мизинец правой руки' },
};

const FINGER_ORDER = ['l-pinky', 'l-ring', 'l-middle', 'l-index', 'thumb', 'r-index', 'r-middle', 'r-ring', 'r-pinky'];

const FINGER_BY_CODE = {};
(function buildFingerMap() {
  const assign = (codes, finger) => codes.forEach(code => { FINGER_BY_CODE[code] = finger; });

  assign(['Escape', 'F1', 'Backquote', 'Digit1', 'Tab', 'KeyQ', 'CapsLock', 'KeyA', 'ShiftLeft', 'KeyZ',
    'ControlLeft', 'MetaLeft', 'AltLeft', 'Fn'], 'l-pinky');
  assign(['F2', 'Digit2', 'KeyW', 'KeyS', 'KeyX'], 'l-ring');
  assign(['F3', 'Digit3', 'KeyE', 'KeyD', 'KeyC'], 'l-middle');
  assign(['F4', 'F5', 'Digit4', 'Digit5', 'KeyR', 'KeyT', 'KeyF', 'KeyG', 'KeyV', 'KeyB'], 'l-index');
  assign(['Space'], 'thumb');
  assign(['F6', 'F7', 'Digit6', 'Digit7', 'KeyY', 'KeyU', 'KeyH', 'KeyJ', 'KeyN', 'KeyM'], 'r-index');
  assign(['F8', 'Digit8', 'KeyI', 'KeyK', 'Comma'], 'r-middle');
  assign(['F9', 'Digit9', 'KeyO', 'KeyL', 'Period'], 'r-ring');
  assign(['F10', 'F11', 'F12', 'Insert', 'PrintScreen', 'Delete', 'Digit0', 'Minus', 'Equal', 'Backspace',
    'KeyP', 'BracketLeft', 'BracketRight', 'Backslash', 'Semicolon', 'Quote', 'Enter', 'ShiftRight', 'Slash',
    'AltRight', 'ControlRight', 'MetaRight', 'ContextMenu', 'PageUp', 'PageDown', 'ArrowUp', 'ArrowDown',
    'ArrowLeft', 'ArrowRight', 'Home', 'End', 'ScrollLock', 'Pause'], 'r-pinky');
})();

/* ---------- Клавиатуры: ThinkPad T495s, механика TKL, Mac, механика 60% ---------- */

const THINKPAD_ROWS = [
  {
    cls: 'fn-row',
    keys: [
      { c: 'Escape', w: 1 },
      { c: 'F1', w: 0.9 }, { c: 'F2', w: 0.9 }, { c: 'F3', w: 0.9 }, { c: 'F4', w: 0.9 },
      { c: 'F5', w: 0.9 }, { c: 'F6', w: 0.9 }, { c: 'F7', w: 0.9 }, { c: 'F8', w: 0.9 },
      { c: 'F9', w: 0.9 }, { c: 'F10', w: 0.9 }, { c: 'F11', w: 0.9 }, { c: 'F12', w: 0.9 },
      { c: 'Insert', w: 1 }, { c: 'PrintScreen', w: 1 }, { c: 'Delete', w: 1 },
    ],
  },
  {
    keys: [
      { c: 'Backquote' }, { c: 'Digit1' }, { c: 'Digit2' }, { c: 'Digit3' }, { c: 'Digit4' },
      { c: 'Digit5' }, { c: 'Digit6' }, { c: 'Digit7' }, { c: 'Digit8' }, { c: 'Digit9' },
      { c: 'Digit0' }, { c: 'Minus' }, { c: 'Equal' }, { c: 'Backspace', w: 1.8 },
    ],
  },
  {
    keys: [
      { c: 'Tab', w: 1.5 }, { c: 'KeyQ' }, { c: 'KeyW' }, { c: 'KeyE' }, { c: 'KeyR' },
      { c: 'KeyT' }, { c: 'KeyY' }, { c: 'KeyU' }, { c: 'KeyI' }, { c: 'KeyO' }, { c: 'KeyP' },
      { c: 'BracketLeft' }, { c: 'BracketRight' }, { c: 'Backslash', w: 1.3 },
    ],
  },
  {
    keys: [
      { c: 'CapsLock', w: 1.75 }, { c: 'KeyA' }, { c: 'KeyS' }, { c: 'KeyD' }, { c: 'KeyF' },
      { c: 'KeyG' }, { c: 'KeyH' }, { c: 'KeyJ' }, { c: 'KeyK' }, { c: 'KeyL' },
      { c: 'Semicolon' }, { c: 'Quote' }, { c: 'Enter', w: 1.9 },
    ],
  },
  {
    keys: [
      { c: 'ShiftLeft', w: 2.25 }, { c: 'KeyZ' }, { c: 'KeyX' }, { c: 'KeyC' }, { c: 'KeyV' },
      { c: 'KeyB' }, { c: 'KeyN' }, { c: 'KeyM' }, { c: 'Comma' }, { c: 'Period' },
      { c: 'Slash' }, { c: 'ShiftRight', w: 2.1 },
    ],
  },
  {
    keys: [
      { c: 'Fn', w: 1.1 }, { c: 'ControlLeft', w: 1.3 }, { c: 'MetaLeft' }, { c: 'AltLeft' },
      { c: 'Space', w: 5 }, { c: 'AltRight' }, { c: 'ControlRight', w: 1.3 },
      { arrows: 'thinkpad' },
    ],
  },
];

const MECH_ROWS = [
  {
    cls: 'fn-row',
    keys: [
      { c: 'Escape' }, { c: 'F1' }, { c: 'F2' }, { c: 'F3' }, { c: 'F4' }, { c: 'F5' }, { c: 'F6' },
      { c: 'F7' }, { c: 'F8' }, { c: 'F9' }, { c: 'F10' }, { c: 'F11' }, { c: 'F12' },
      { sp: 2.5 }, { c: 'PrintScreen' }, { c: 'ScrollLock' }, { c: 'Pause' },
    ],
  },
  {
    keys: [
      { c: 'Backquote' }, { c: 'Digit1' }, { c: 'Digit2' }, { c: 'Digit3' }, { c: 'Digit4' },
      { c: 'Digit5' }, { c: 'Digit6' }, { c: 'Digit7' }, { c: 'Digit8' }, { c: 'Digit9' },
      { c: 'Digit0' }, { c: 'Minus' }, { c: 'Equal' }, { c: 'Backspace', w: 2 },
      { sp: 0.5 }, { c: 'Insert' }, { c: 'Home' }, { c: 'PageUp' },
    ],
  },
  {
    keys: [
      { c: 'Tab', w: 1.5 }, { c: 'KeyQ' }, { c: 'KeyW' }, { c: 'KeyE' }, { c: 'KeyR' },
      { c: 'KeyT' }, { c: 'KeyY' }, { c: 'KeyU' }, { c: 'KeyI' }, { c: 'KeyO' }, { c: 'KeyP' },
      { c: 'BracketLeft' }, { c: 'BracketRight' }, { c: 'Backslash', w: 1.5 },
      { sp: 0.5 }, { c: 'Delete' }, { c: 'End' }, { c: 'PageDown' },
    ],
  },
  {
    keys: [
      { c: 'CapsLock', w: 1.75 }, { c: 'KeyA' }, { c: 'KeyS' }, { c: 'KeyD' }, { c: 'KeyF' },
      { c: 'KeyG' }, { c: 'KeyH' }, { c: 'KeyJ' }, { c: 'KeyK' }, { c: 'KeyL' },
      { c: 'Semicolon' }, { c: 'Quote' }, { c: 'Enter', w: 2.25 },
      { sp: 3.5 },
    ],
  },
  {
    keys: [
      { c: 'ShiftLeft', w: 2.25 }, { c: 'KeyZ' }, { c: 'KeyX' }, { c: 'KeyC' }, { c: 'KeyV' },
      { c: 'KeyB' }, { c: 'KeyN' }, { c: 'KeyM' }, { c: 'Comma' }, { c: 'Period' },
      { c: 'Slash' }, { c: 'ShiftRight', w: 2.75 },
      { sp: 0.5 }, { sp: 1 }, { c: 'ArrowUp' }, { sp: 1 },
    ],
  },
  {
    keys: [
      { c: 'ControlLeft', w: 1.25 }, { c: 'MetaLeft', w: 1.25 }, { c: 'AltLeft', w: 1.25 },
      { c: 'Space', w: 6.25 }, { c: 'AltRight', w: 1.25 }, { c: 'MetaRight', w: 1.25 },
      { c: 'ContextMenu', w: 1.25 }, { c: 'ControlRight', w: 1.25 },
      { sp: 0.5 }, { c: 'ArrowLeft' }, { c: 'ArrowDown' }, { c: 'ArrowRight' },
    ],
  },
];

const MAC_ROWS = [
  {
    cls: 'fn-row',
    keys: [
      { c: 'Escape' }, { c: 'F1' }, { c: 'F2' }, { c: 'F3' }, { c: 'F4' }, { c: 'F5' }, { c: 'F6' },
      { c: 'F7' }, { c: 'F8' }, { c: 'F9' }, { c: 'F10' }, { c: 'F11' }, { c: 'F12' },
      { sp: 2 },
    ],
  },
  {
    keys: [
      { c: 'Backquote' }, { c: 'Digit1' }, { c: 'Digit2' }, { c: 'Digit3' }, { c: 'Digit4' },
      { c: 'Digit5' }, { c: 'Digit6' }, { c: 'Digit7' }, { c: 'Digit8' }, { c: 'Digit9' },
      { c: 'Digit0' }, { c: 'Minus' }, { c: 'Equal' }, { c: 'Backspace', w: 2 },
    ],
  },
  {
    keys: [
      { c: 'Tab', w: 1.5 }, { c: 'KeyQ' }, { c: 'KeyW' }, { c: 'KeyE' }, { c: 'KeyR' },
      { c: 'KeyT' }, { c: 'KeyY' }, { c: 'KeyU' }, { c: 'KeyI' }, { c: 'KeyO' }, { c: 'KeyP' },
      { c: 'BracketLeft' }, { c: 'BracketRight' }, { c: 'Backslash', w: 1.5 },
    ],
  },
  {
    keys: [
      { c: 'CapsLock', w: 1.75 }, { c: 'KeyA' }, { c: 'KeyS' }, { c: 'KeyD' }, { c: 'KeyF' },
      { c: 'KeyG' }, { c: 'KeyH' }, { c: 'KeyJ' }, { c: 'KeyK' }, { c: 'KeyL' },
      { c: 'Semicolon' }, { c: 'Quote' }, { c: 'Enter', w: 2.25 },
    ],
  },
  {
    keys: [
      { c: 'ShiftLeft', w: 2.25 }, { c: 'KeyZ' }, { c: 'KeyX' }, { c: 'KeyC' }, { c: 'KeyV' },
      { c: 'KeyB' }, { c: 'KeyN' }, { c: 'KeyM' }, { c: 'Comma' }, { c: 'Period' },
      { c: 'Slash' }, { c: 'ShiftRight', w: 2.75 },
    ],
  },
  {
    keys: [
      { c: 'Fn' }, { c: 'ControlLeft' }, { c: 'AltLeft' }, { c: 'MetaLeft', w: 1.25 },
      { c: 'Space', w: 5.5 }, { c: 'MetaRight', w: 1.25 }, { c: 'AltRight' },
      { arrows: 'mac' },
    ],
  },
];

const COMPACT_ROWS = [
  {
    keys: [
      { c: 'Backquote', alt: 'Escape' }, { c: 'Digit1' }, { c: 'Digit2' }, { c: 'Digit3' },
      { c: 'Digit4' }, { c: 'Digit5' }, { c: 'Digit6' }, { c: 'Digit7' }, { c: 'Digit8' },
      { c: 'Digit9' }, { c: 'Digit0' }, { c: 'Minus' }, { c: 'Equal' }, { c: 'Backspace', w: 1.8 },
    ],
  },
  {
    keys: [
      { c: 'Tab', w: 1.5 }, { c: 'KeyQ' }, { c: 'KeyW' }, { c: 'KeyE' }, { c: 'KeyR' },
      { c: 'KeyT' }, { c: 'KeyY' }, { c: 'KeyU' }, { c: 'KeyI' }, { c: 'KeyO' }, { c: 'KeyP' },
      { c: 'BracketLeft' }, { c: 'BracketRight' }, { c: 'Backslash', w: 1.5 },
    ],
  },
  {
    keys: [
      { c: 'CapsLock', w: 1.75 }, { c: 'KeyA' }, { c: 'KeyS' }, { c: 'KeyD' }, { c: 'KeyF' },
      { c: 'KeyG' }, { c: 'KeyH' }, { c: 'KeyJ' }, { c: 'KeyK' }, { c: 'KeyL' },
      { c: 'Semicolon' }, { c: 'Quote' }, { c: 'Enter', w: 2.25 },
    ],
  },
  {
    keys: [
      { c: 'ShiftLeft', w: 2.25 }, { c: 'KeyZ' }, { c: 'KeyX' }, { c: 'KeyC' }, { c: 'KeyV' },
      { c: 'KeyB' }, { c: 'KeyN' }, { c: 'KeyM' }, { c: 'Comma' }, { c: 'Period' },
      { c: 'Slash' }, { c: 'ShiftRight', w: 2.75 },
    ],
  },
  {
    keys: [
      { c: 'ControlLeft', w: 1.25 }, { c: 'MetaLeft', w: 1.25 }, { c: 'AltLeft', w: 1.25 },
      { c: 'Space', w: 6.25 }, { c: 'AltRight', w: 1.25 }, { c: 'MetaRight', w: 1.25 },
      { c: 'ContextMenu', w: 1.25 }, { c: 'ControlRight', w: 1.25 },
    ],
  },
];

const MAC_LABELS = {
  MetaLeft: '⌘ Cmd', MetaRight: '⌘ Cmd',
  AltLeft: '⌥ Opt', AltRight: '⌥ Opt',
  ControlLeft: '⌃ Ctrl', ControlRight: '⌃ Ctrl',
  Enter: '↩ Return', Backspace: '⌫ Delete', CapsLock: '⇪ Caps',
};

const KEYBOARD_LAYOUTS = {
  thinkpad: {
    name: 'Lenovo ThinkPad T495s',
    note: 'Раскладка Lenovo ThinkPad T495s: Fn-ряд, Fn и Ctrl слева внизу, блок PgUp/стрелки справа. Клавиша определяется по физической позиции, поэтому тренажёр работает при любой раскладке ОС.',
    rows: THINKPAD_ROWS,
  },
  mech: {
    name: 'Стандартная механика (TKL)',
    note: 'Стандартная механика без цифрового блока (TKL, 87 клавиш): F-ряд, Insert/Home/PgUp, Delete/End/PgDn, стрелки и Win-клавиши. Клавиша определяется по физической позиции.',
    rows: MECH_ROWS,
  },
  mac: {
    name: 'Apple Mac',
    note: 'Раскладка Apple (MacBook / Magic Keyboard): ⌘ Command, ⌥ Option, Return и стрелки Apple. Клавиша определяется по физической позиции.',
    rows: MAC_ROWS,
    labels: MAC_LABELS,
  },
  compact: {
    name: 'Механика 60%',
    note: 'Компактная механика 60% без F-ряда, цифрового блока и стрелок. Вместо «ё» можно нажать «е».',
    rows: COMPACT_ROWS,
  },
};

const ARROW_CLUSTERS = {
  thinkpad: ['PageUp', 'ArrowUp', 'PageDown', 'ArrowLeft', 'ArrowDown', 'ArrowRight'],
  mac: ['ArrowLeft', 'ArrowUp', 'ArrowDown', 'ArrowRight'],
};


/* ---------- Сессии ---------- */

const HISTORY_KEY = 'thinktype-history';
const ERRORLOG_KEY = 'thinktype-errorlog';
const LAYOUT_KEY = 'thinktype-layout';
const LANGUAGE_KEY = 'thinktype-language';
const CYCLE_KEY = 'thinktype-cycle';
const FORMAT_KEY = 'thinktype-format';
const MODE_KEY = 'thinktype-minutes';
const ADAPT_KEY = 'thinktype-adaptive';
const Profile = window.ThinkTypeProfile;
const MAX_ERRORLOG = 500;
const PAUSE_MS = 5000;
const MIN_STAT_INTERVALS = 4;
const COUNTER_TICK_MS = 120;
const WORD_COUNT = 22;
const TRAINING = 'training';
const REVIEW = 'review';

const state = {
  lang: 'ru',
  phase: TRAINING,
  cycle: {},
  reviewFocus: {},
  adaptive: true,
  targets: [],
  minutes: 0,
  limitMs: 0,
  deadline: null,
  remaining: 0,
  timer: null,
  previousChars: 0,
  format: { capitals: true, punctuation: true },
  sessionFormat: null,
  layout: 'thinkpad',
  sourceText: '',
  chars: [],
  spans: [],
  index: 0,
  completed: false,
  attempts: 0,
  elapsed: 0,
  lastStroke: null,
  intervalCount: 0,
  intervalSquares: 0,
  errors: [],
  errorCounts: new Map(),
  issues: [],
  issueLine: null,
  issueCursor: -1,
  currentMissed: false,
  charMap: null,
  history: [],
  errorLog: [],
};

/* ---------- DOM ---------- */

const $ = id => document.getElementById(id);
const textDisplay = $('textDisplay');
const keyboard = $('keyboard');
const handsContainer = $('hands');
const fingerLegend = $('fingerLegend');
const typingCard = $('typingCard');
const sessionPhase = $('sessionPhase');
const modeSelect = $('modeSelect');
const pauseBtn = $('pauseBtn');
const finishBtn = $('finishBtn');
const lessonTitle = $('lessonTitle');
const lessonHint = $('lessonHint');
const settingsNotice = $('settingsNotice');
const typingInput = $('typingInput');
const capitalsToggle = $('capitalsToggle');
const punctuationToggle = $('punctuationToggle');
const statusMsg = $('statusMsg');
const sessionResult = $('sessionResult');
const resultTitle = $('resultTitle');
const resultSummary = $('resultSummary');
const findErrorBtn = $('findErrorBtn');
const showSpeed = createCounter($('cpm'));
const showRhythm = createCounter($('rhythm'));
const showAccuracy = createCounter($('accuracy'));
const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
const errorsEl = $('errors');
const timeEl = $('time');
const progressFill = $('progressFill');
const progressLabel = $('progressLabel');
const progressTrack = $('progressTrack');
const coachBadge = $('coachBadge');
const coachShift = $('coachShift');
const coachChar = $('coachChar');
const coachDot = $('coachDot');
const coachFinger = $('coachFinger');
const coachSub = $('coachSub');
const langSwitch = $('langSwitch');
const themeToggle = $('themeToggle');
const themeIcon = $('themeIcon');
const restartBtn = $('restartBtn');
const nextBtn = $('nextBtn');
const statsToggle = $('statsToggle');
const statsModal = $('statsModal');
const statsBody = $('statsBody');
const statsClose = $('statsClose');
const clearStatsBtn = $('clearStatsBtn');
const layoutSwitch = $('layoutSwitch');
const keyboardNote = $('keyboardNote');

/* ---------- Утилиты ---------- */

function hexToRgba(hex, alpha) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function setFingerVars(el, finger) {
  const color = FINGERS[finger].color;
  el.style.setProperty('--fc', color);
  el.style.setProperty('--fc-soft', hexToRgba(color, 0.26));
  el.style.setProperty('--fc-strong', hexToRgba(color, 0.72));
  el.style.setProperty('--fc-glow', hexToRgba(color, 0.28));
}

function randomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function findKey(code) {
  return keyboard.querySelector(`.key[data-code="${code}"], .key[data-alt-code="${code}"]`);
}

function makeEl(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

/* ---------- Хранилище (localStorage) ---------- */

function loadJson(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const value = JSON.parse(raw);
    return value == null ? fallback : value;
  } catch (_) {
    return fallback;
  }
}

function saveJson(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (_) {
    $('storageNotice').hidden = false;
    return false;
  }
}

function loadStoredData() {
  const minutes = loadJson(MODE_KEY, 0);
  state.minutes = [1, 3, 5, 10].includes(minutes) ? minutes : 0;
  state.adaptive = loadJson(ADAPT_KEY, true) !== false;
  const hist = loadJson(HISTORY_KEY, []);
  const log = loadJson(ERRORLOG_KEY, []);
  state.history = Array.isArray(hist) ? Profile.trimHistory(hist.filter(h => h && typeof h === 'object'), true) : [];
  state.errorLog = Array.isArray(log) ? log.filter(e => e && typeof e === 'object') : [];
  const cycle = loadJson(CYCLE_KEY, {});
  for (const lang of ['ru', 'en']) {
    if (cycle[lang]?.phase === REVIEW) {
      const allowed = buildCharMap(lang);
      const focus = Object.fromEntries(Object.entries(cycle[lang].focus || {}).filter(([ch, count]) =>
        Object.hasOwn(allowed, ch) && Number.isInteger(count) && count > 0));
      state.cycle[lang] = { phase: REVIEW, focus };
    }
  }
  state.lang = loadJson(LANGUAGE_KEY, 'ru') === 'en' ? 'en' : 'ru';
  const format = loadJson(FORMAT_KEY, {});
  state.format = { capitals: format.capitals !== false, punctuation: format.punctuation !== false };
}

function phaseLabel(phase) {
  return phase === REVIEW ? 'Разбор ошибок' : 'Тренировка';
}

function recordLabel(entry) {
  if (entry.minutes) return entry.minutes + ' мин';
  if (entry.phase) return phaseLabel(entry.phase);
  return { words: 'Слова', text: 'Текст или код', symbols: 'Символы', drill: 'Ошибки' }[entry.mode] || '—';
}

function errorCountText(count) {
  const tens = count % 100;
  const ones = count % 10;
  const noun = tens >= 11 && tens <= 14 ? 'ошибок' : ones === 1 ? 'ошибка' :
    ones >= 2 && ones <= 4 ? 'ошибки' : 'ошибок';
  return count + ' ' + noun;
}


function formatDuration(ms) {
  const total = Math.round((ms || 0) / 1000);
  if (total < 60) return `${total} с`;
  const m = Math.floor(total / 60);
  const s = total % 60;
  return s ? `${m} мин ${s} с` : `${m} мин`;
}

function formatDateTime(ts) {
  try {
    return new Date(ts).toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
  } catch (_) {
    return '';
  }
}

function formatClock(ts) {
  try {
    return new Date(ts).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
  } catch (_) {
    return '';
  }
}

function displayChar(ch) {
  if (ch === ' ' || ch === 'Пробел') return 'Пробел';
  if (ch === '\n' || ch === 'Enter') return 'Enter';
  return ch;
}

function comparableChar(ch) {
  if (state.lang === 'ru' && ch === 'ё') return 'е';
  if (state.lang === 'ru' && ch === 'Ё') return 'Е';
  return ch;
}


/* ---------- Клавиатура ---------- */

function isSpecialCode(code) {
  return Object.prototype.hasOwnProperty.call(SPECIAL_LABELS, code) && !KEYMAPS.en[code] && !KEYMAPS.ru[code];
}

function getKeyLabels(code, lang, layout) {
  const pair = KEYMAPS[lang][code];
  if (!pair) {
    const special = (layout && layout.labels && layout.labels[code]) || SPECIAL_LABELS[code] || '';
    return { main: special, top: '', sub: '' };
  }
  const other = KEYMAPS[lang === 'ru' ? 'en' : 'ru'][code];
  const [un, sh] = pair;
  const isLetter = un.length === 1 && /[a-zа-яё]/i.test(un) && sh !== un;

  if (isLetter) {
    return {
      main: un.toUpperCase(),
      top: '',
      sub: other && other[0].length === 1 ? other[0].toUpperCase() : '',
    };
  }

  let sub = '';
  if (other) {
    const o = other[0];
    if (o !== un && /[а-яё]/i.test(o)) sub = o.toUpperCase();
  }
  return {
    main: un,
    top: sh !== un ? sh : '',
    sub,
  };
}

function buildKeyEl(code, width, layout, altCode, lang = state.lang) {
  const key = document.createElement('div');
  key.className = 'key';
  key.dataset.code = code;
  if (altCode) {
    key.dataset.altCode = altCode;
    key.classList.add('has-alt');
  }
  if (width) key.style.setProperty('--w', width);

  const finger = FINGER_BY_CODE[code] || 'r-pinky';
  key.dataset.finger = finger;
  setFingerVars(key, finger);

  if (isSpecialCode(code) || (layout && layout.labels && layout.labels[code])) key.classList.add('special');
  if (code === 'Space') key.classList.add('space-key');
  if (['Backspace', 'Enter', 'ShiftLeft', 'ShiftRight', 'Tab', 'CapsLock', 'ControlLeft', 'ControlRight',
    'AltLeft', 'AltRight', 'MetaLeft', 'MetaRight', 'Fn', 'Space', 'Insert', 'PrintScreen', 'Delete'].includes(code)) {
    key.classList.add('main-wide');
  }

  const labels = getKeyLabels(code, lang, layout);
  if (labels.top) {
    const top = document.createElement('span');
    top.className = 'key-top';
    top.textContent = labels.top;
    key.appendChild(top);
    key.classList.add('has-top');
  }
  const main = document.createElement('span');
  main.className = 'key-main';
  main.textContent = labels.main;
  key.appendChild(main);
  if (labels.sub) {
    const sub = document.createElement('span');
    sub.className = 'key-sub';
    sub.textContent = labels.sub;
    key.appendChild(sub);
  }
  let altLabel = '';
  if (altCode) {
    altLabel = (layout && layout.labels && layout.labels[altCode]) || SPECIAL_LABELS[altCode] || altCode;
    const alt = document.createElement('span');
    alt.className = 'key-alt';
    alt.textContent = altLabel;
    key.appendChild(alt);
  }
  key.title = `${labels.main}${labels.top ? ' / ' + labels.top : ''}${altLabel ? ' · ' + altLabel : ''} — ${FINGERS[finger].full}`;
  return key;
}

function getLayout() {
  return KEYBOARD_LAYOUTS[state.layout] || KEYBOARD_LAYOUTS.thinkpad;
}

function buildArrowCluster(kind) {
  const cluster = document.createElement('div');
  cluster.className = 'arrow-cluster' + (kind === 'mac' ? ' mac-arrows' : '');
  (ARROW_CLUSTERS[kind] || ARROW_CLUSTERS.thinkpad).forEach(code => {
    cluster.appendChild(buildKeyEl(code, 1, getLayout()));
  });
  return cluster;
}

function renderKeyboard(container = keyboard, lang = state.lang) {
  const layout = getLayout();
  container.replaceChildren();
  container.dataset.layout = state.layout;
  layout.rows.forEach(rowDef => {
    const row = document.createElement('div');
    row.className = 'krow' + (rowDef.cls ? ' ' + rowDef.cls : '');
    rowDef.keys.forEach(k => {
      if (k.arrows) {
        row.appendChild(buildArrowCluster(k.arrows));
      } else if (k.sp) {
        const spacer = document.createElement('div');
        spacer.className = 'kspace';
        spacer.style.setProperty('--w', k.sp);
        row.appendChild(spacer);
      } else {
        row.appendChild(buildKeyEl(k.c, k.w || 1, layout, k.alt, lang));
      }
    });
    container.appendChild(row);
  });
  if (container === keyboard && keyboardNote) keyboardNote.textContent = layout.note;
}

/* ---------- Руки (SVG) ---------- */

function createSvgEl(tag, attrs) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
  return el;
}

function buildHands() {
  handsContainer.replaceChildren();

  // Один контур для силуэта и подсветки. Дуга base замыкает только активный палец.
  const fingers = [
    {
      name: 'pinky', start: '21 77',
      edge: 'C18 67 10 53 8 45 C6 36 16 32 21 40 C25 46 30 59 34 64',
      base: 'C40 74 29 81 21 77',
    },
    {
      name: 'ring', web: 'Q38 69', start: '37 61',
      edge: 'C36 51 30 31 29 23 C28 13 41 11 44 21 C46 28 49 47 51 56',
      base: 'C53 68 40 72 37 61',
    },
    {
      name: 'middle', web: 'Q54 62', start: '54 55',
      edge: 'C54 42 53 22 54 13 C55 2 69 3 70 14 C71 23 70 43 70 55',
      base: 'C70 67 54 67 54 55',
    },
    {
      name: 'index', web: 'Q71 62', start: '74 56',
      edge: 'C76 46 79 29 81 22 C84 12 97 15 96 25 C95 36 91 52 91 63',
      base: 'C90 74 72 70 74 56',
    },
    {
      name: 'thumb', web: 'C91 69 90 74 92 77 Q94 80', start: '99 73',
      edge: 'C104 66 109 59 116 59 C123 59 125 65 121 71 C112 83 112 90 103 101',
      base: 'C89 107 83 93 99 73',
    },
  ];
  const silhouette = fingers.map(f => [f.web || 'M', f.start, f.edge].join(' ')).join(' ')
    + ' C94 112 86 116 86 129 Q86 134 81 134 H45 Q40 134 40 129 C40 116 28 112 24 94 Q22 87 21 77 Z';

  ['l', 'r'].forEach(side => {
    const svg = createSvgEl('svg', { viewBox: '0 0 130 140', class: 'hand-svg', 'aria-hidden': 'true' });
    const gradient = createSvgEl('linearGradient', { id: 'hand-' + side, x2: 0, y2: 1 });
    gradient.append(
      createSvgEl('stop', { offset: '0%', 'stop-color': 'var(--hand-finger)' }),
      createSvgEl('stop', { offset: '100%', 'stop-color': 'var(--hand-palm)' }),
    );
    const g = createSvgEl('g', {});
    if (side === 'r') g.setAttribute('transform', 'translate(130 0) scale(-1 1)');
    g.appendChild(createSvgEl('path', { d: silhouette, class: 'palm', fill: 'url(#hand-' + side + ')' }));

    fingers.forEach(({ name, start, edge, base }) => {
      const finger = name === 'thumb' ? name : side + '-' + name;
      g.appendChild(createSvgEl('path', {
        class: 'finger', 'data-finger': finger, d: 'M' + start + ' ' + edge + ' ' + base + ' Z',
      }));
    });

    g.appendChild(createSvgEl('path', {
      class: 'nails',
      d: 'M11 44 Q10 40 14 39 Q17 38 19 42 L21 47 Q18 50 13 49 Z '
        + 'M32 23 Q32 18 36 18 Q41 17 41 22 L42 28 Q38 31 33 29 Z '
        + 'M57 15 Q57 9 62 9 Q67 9 67 15 V21 Q62 23 57 21 Z '
        + 'M84 24 Q85 19 90 20 Q94 21 93 26 L92 32 Q87 33 83 30 Z '
        + 'M111 65 Q116 60 120 64 Q122 66 118 71 L115 75 Q110 74 108 69 Z',
    }));
    g.appendChild(createSvgEl('path', {
      class: 'knuckles',
      d: 'M18 59 Q21 56 25 56 M36 43 Q40 41 45 41 M57 36 Q62 34 67 36 '
        + 'M80 43 Q84 42 89 45 M102 80 Q106 81 109 85',
    }));
    svg.append(gradient, g);
    handsContainer.appendChild(svg);
  });
}

function buildLegend() {
  fingerLegend.innerHTML = '';
  FINGER_ORDER.forEach(finger => {
    const f = FINGERS[finger];
    const item = document.createElement('div');
    item.className = 'legend-item';
    item.dataset.finger = finger;
    item.title = f.full;
    setFingerVars(item, finger);

    const dot = document.createElement('span');
    dot.className = 'legend-dot';
    const label = document.createElement('span');
    label.textContent = f.short;
    item.appendChild(dot);
    item.appendChild(label);
    fingerLegend.appendChild(item);
  });
}

/* ---------- Карта символов ---------- */

function buildCharMap(lang) {
  const map = {};
  const keys = KEYMAPS[lang];
  Object.keys(keys).forEach(code => {
    const [un, sh] = keys[code];
    if (!un || un === ' ') return;
    if (!map[un]) map[un] = { code, shift: false };
    if (sh && sh !== un && !map[sh]) map[sh] = { code, shift: true };
  });
  map[' '] = { code: 'Space', shift: false };
  return map;
}

function groupHands(profile, map) {
  return Profile.groupKeys(profile, key => {
    const finger = FINGER_BY_CODE[map[key]?.code];
    return finger && finger !== 'thumb' ? finger[0] : null;
  });
}

/* ---------- Отрисовка текста ---------- */

function makeCharSpan(ch, index, focusCount) {
  const span = document.createElement('span');
  span.className = 'char';
  span.dataset.index = String(index);
  if (ch === ' ') {
    span.classList.add('space');
    span.textContent = ' ';
  } else {
    span.textContent = ch;
  }
  if (focusCount) {
    span.classList.add('char-focus');
    span.dataset.reviewCount = String(focusCount);
    span.title = '«' + displayChar(ch) + '» в разборе · ' + errorCountText(focusCount);
  }
  const beat = makeEl('span', 'beat');
  beat.setAttribute('aria-hidden', 'true');
  span.appendChild(beat);
  return span;
}

function showBeat(span, gap) {
  if (!gap) return;
  const beat = span.querySelector('.beat');
  beat.style.height = Math.min(15, Math.max(3, gap * 15 / 700)) + 'px';
  beat.title = gap + ' мс';
}

// Keep review targets mandatory. For adaptive training, prefer lines that can fill the width.
function fitPassage(source, limit, reviewMarks) {
  if (source.length <= limit) return source;
  const words = source.split(' ');
  const stop = source.match(/[.!?]$/)?.[0] || '';
  const targets = reviewMarks ? Object.entries(reviewMarks) : state.targets.map(key => [key, key.length]);
  const totalWeight = targets.reduce((sum, [, weight]) => sum + weight, 0);
  let best = '';
  let bestWeight = -1;
  for (let start = 0; start < words.length; start++) {
    let run = '';
    let candidate = '';
    for (let i = start; i < words.length; i++) {
      const next = run ? run + ' ' + words[i] : words[i];
      const ended = /[.!?]$/.test(next) ? next : next.replace(/[,:;]$/, '') + stop;
      // A shorter word later in the passage can still fit the remaining space.
      if (ended.length > limit) continue;
      run = next;
      candidate = ended;
      if (candidate.length === limit) break;
    }
    if (!candidate) continue;
    if (start && state.sessionFormat.capitals) candidate = candidate[0].toUpperCase() + candidate.slice(1);
    const match = reviewMarks ? candidate : candidate.toLowerCase();
    const matched = targets.reduce((sum, [ch, count]) => sum + (match.includes(ch) ? count : 0), 0);
    const fillsLine = limit - candidate.length <= 2 * (candidate.split(' ').length - 1);
    const weight = matched + (!reviewMarks && targets.length && fillsLine ? totalWeight + 1 : 0);
    if (weight > bestWeight || (weight === bestWeight && candidate.length > best.length)) {
      best = candidate;
      bestWeight = weight;
    }
    if (matched === totalWeight && candidate.length === limit) break;
  }
  // Even a very small window gets a complete word.
  return best || words.reduce((a, b) => a.length <= b.length ? a : b);
}

function renderText(text, reviewMarks) {
  state.chars = Array.from(text);
  const line = makeEl('div', 'line');
  state.spans = state.chars.map((ch, i) => {
    const span = makeCharSpan(ch, i, reviewMarks?.[ch]);
    line.appendChild(span);
    return span;
  });
  textDisplay.lang = state.lang;
  textDisplay.replaceChildren(line);
  moveCursor();
}

function fitExercise() {
  const width = textDisplay.clientWidth;
  if (!width || !state.spans.length) return;
  // Measure natural spaces, including after a resize of an already fitted line.
  state.spans[0].parentNode.classList.remove('justified');
  const inset = state.spans[0].offsetLeft;
  const available = Math.max(1, width - 2 * inset);
  // Average over the whole monospace line to keep fractional glyph widths.
  const contentWidth = () => {
    const last = state.spans.at(-1);
    return last.offsetLeft + last.offsetWidth - inset;
  };
  if (!state.index && !state.currentMissed && !state.completed) {
    const capacity = Math.floor(available * state.spans.length / contentWidth());
    const marks = state.phase === REVIEW ? focusForFormat() : null;
    const fitted = fitPassage(state.sourceText, capacity, marks);
    if (fitted !== state.chars.join('')) renderText(fitted, marks);
    updateLessonHint(marks);
    updateHint();
  }
  const line = state.spans[0].parentNode;
  const natural = contentWidth();
  const spaces = state.chars.filter(ch => ch === ' ').length;
  const spare = available - natural;
  // Count only whole unused slots. A fractional glyph is normal even on a full line.
  const emptySlots = Math.floor(spare * state.chars.length / natural);
  line.classList.toggle('justified', spare > 0 && spaces > 0 && emptySlots <= 2 * spaces);
  // If the window shrinks mid-exercise, keep the original positions and score.
  line.style.transform = natural > available ? 'scale(' + available / natural + ')' : '';
}

function moveCursor(previous) {
  if (previous) {
    previous.classList.remove('current', 'error');
    previous.classList.add('done');
  }
  const current = state.spans[state.index];
  if (current) current.classList.add('current');
}


/* ---------- Подсказка: клавиша + палец ---------- */

function clearKeyHighlights() {
  keyboard.querySelectorAll('.key.next, .key.finger-target, .key.shift-target').forEach(el => {
    el.classList.remove('next', 'finger-target', 'shift-target');
  });
}

function updateHint() {
  clearKeyHighlights();
  handsContainer.querySelectorAll('.finger.active').forEach(el => el.classList.remove('active'));
  fingerLegend.querySelectorAll('.legend-item.active').forEach(el => el.classList.remove('active'));

  if (state.completed) {
    const green = '#4ade80';
    coachBadge.style.setProperty('--fc', green);
    coachBadge.style.setProperty('--fc-soft', hexToRgba(green, 0.25));
    coachBadge.style.setProperty('--fc-strong', hexToRgba(green, 0.7));
    coachBadge.style.setProperty('--fc-glow', hexToRgba(green, 0.3));
    coachBadge.classList.add('wide');
    coachChar.textContent = '✓';
    coachShift.classList.add('hidden');
    coachDot.style.setProperty('--fc', green);
    coachFinger.textContent = 'Задание выполнено!';
    coachSub.textContent = 'Нажмите Enter, чтобы продолжить.';
    return;
  }

  const target = state.chars[state.index];
  if (target === undefined) return;
  const preferred = comparableChar(target);
  const info = state.charMap[preferred];
  if (!info) return;

  const finger = FINGER_BY_CODE[info.code] || 'thumb';
  const f = FINGERS[finger];
  const color = f.color;

  const display = displayChar(target);

  coachBadge.style.setProperty('--fc', color);
  coachBadge.style.setProperty('--fc-soft', hexToRgba(color, 0.26));
  coachBadge.style.setProperty('--fc-strong', hexToRgba(color, 0.72));
  coachBadge.style.setProperty('--fc-glow', hexToRgba(color, 0.3));
  coachBadge.classList.toggle('wide', display.length > 1);
  coachChar.textContent = display;
  coachShift.classList.toggle('hidden', !info.shift);
  coachDot.style.setProperty('--fc', color);
  coachFinger.textContent = f.full;

  if (state.lang === 'ru' && /^[её]$/i.test(target)) {
    coachSub.textContent = info.shift ? 'Подойдут «Е» и «Ё» с Shift.' : 'Подойдут «е» и «ё».';
  } else if (info.shift) {
    const side = finger.startsWith('l-') ? 'правой рукой' : 'левой рукой';
    coachSub.textContent = `Удерживайте Shift ${side} и нажмите «${display}»`;
  } else if (target === ' ') {
    coachSub.textContent = 'Пробел — можно нажать большим пальцем любой руки';
  } else {
    coachSub.textContent = state.lang === 'ru'
      ? 'Исходная позиция: ФЫВА — ОЛДЖ'
      : 'Исходная позиция: ASDF — JKL;';
  }

  handsContainer.querySelectorAll(`[data-finger="${finger}"]`).forEach(el => {
    el.classList.add('active');
    el.style.setProperty('--fc', color);
  });

  const legendItem = fingerLegend.querySelector(`.legend-item[data-finger="${finger}"]`);
  if (legendItem) legendItem.classList.add('active');

  const nextKey = findKey(info.code);
  if (nextKey) nextKey.classList.add('next');

  keyboard.querySelectorAll(`.key[data-finger="${finger}"]`).forEach(k => k.classList.add('finger-target'));

  if (info.shift) {
    const shiftCode = finger.startsWith('l-') ? 'ShiftRight' : 'ShiftLeft';
    const shiftKey = findKey(shiftCode);
    if (shiftKey) shiftKey.classList.add('shift-target');
  }
}


/* ---------- Показатели сессии ---------- */

function formatTime(ms) {
  const total = Math.floor(ms / 1000);
  return String(Math.floor(total / 60)).padStart(2, '0') + ':' + String(total % 60).padStart(2, '0');
}

function recordStroke(now, target, correct) {
  let gap = 0;
  if (state.lastStroke !== null) {
    const interval = now - state.lastStroke;
    if (interval > 0 && interval <= PAUSE_MS) {
      state.elapsed += interval;
      state.intervalCount++;
      state.intervalSquares += interval * interval;
      gap = Math.max(1, Math.round(interval));
    }
  }
  if (!state.currentMissed) {
    if (!state.index) gap = 0;
    if (!correct) state.trace.misses.push(state.trace.text.length);
    state.trace.text += target;
    state.trace.gaps.push(gap);
    showBeat(state.spans[state.index], gap);
  }
  state.lastStroke = now;
  state.attempts++;
}

function sessionStats() {
  const { elapsed, intervalCount, intervalSquares, attempts, index, currentMissed, errors } = state;
  const duration = state.limitMs ? state.limitMs - remainingTime() : elapsed;
  const speed = count => duration >= 300 ? Math.round(count * 60000 / duration) : 0;
  const chars = state.previousChars + index;
  const seen = chars + Number(currentMissed);
  let rhythm = null;
  if (intervalCount >= MIN_STAT_INTERVALS) {
    // 100 / (1 + CV²), calculated without rescanning a long timed session on every key.
    rhythm = Math.round(100 * elapsed * elapsed / (intervalCount * intervalSquares));
  }
  return {
    cpm: speed(chars),
    tempo: speed(attempts),
    rhythm,
    accuracy: seen ? Math.min(errors.length ? 99 : 100, Math.round((seen - errors.length) / seen * 100)) : 100,
    errors: errors.length,
    durationMs: Math.round(duration),
  };
}

function createCounter(element) {
  let current = null;
  let target = null;
  let steps = 0;
  let timer = null;

  function paint(value) {
    current = value;
    const text = value === null ? '—' : String(Math.round(value));
    if (element.textContent !== text) element.textContent = text;
  }

  function advance() {
    paint(current + (target - current) / steps);
    steps--;
    timer = steps ? window.setTimeout(advance, COUNTER_TICK_MS) : null;
  }

  return (value, animate) => {
    if (!animate || current === null || value === null) {
      window.clearTimeout(timer);
      timer = null;
      target = value;
      paint(value);
    } else if (value !== target) {
      // Retarget without postponing the next tick during fast typing.
      target = value;
      steps = 4;
      if (timer === null) timer = window.setTimeout(advance, COUNTER_TICK_MS);
    }
  };
}

function updateStats(metrics = sessionStats()) {
  const live = !state.completed && state.attempts > 0;
  const animate = live && !reducedMotion?.matches;
  const warmingUp = !state.completed && state.intervalCount < MIN_STAT_INTERVALS;
  showSpeed(warmingUp ? null : metrics.cpm, animate);
  showRhythm(metrics.rhythm, animate);
  showAccuracy(metrics.accuracy, animate);
  errorsEl.textContent = errorCountText(metrics.errors);
  errorsEl.classList.toggle('has-errors', metrics.errors > 0);
  updateProgress(metrics.durationMs);
}

function updateProgress(duration) {
  const remaining = remainingTime();
  const progress = state.limitMs ? 100 * (state.limitMs - remaining) / state.limitMs :
    state.index / state.chars.length * 100;
  const pct = Math.floor(progress);
  timeEl.textContent = formatTime(state.limitMs && !state.completed ? Math.ceil(remaining / 1000) * 1000 : duration);
  progressFill.style.width = progress.toFixed(1) + '%';
  progressLabel.textContent = pct + '%';
  progressTrack.setAttribute('aria-valuenow', String(pct));
}

/* ---------- Цикл тренировки ---------- */

function remainingTime() {
  return state.deadline === null ? state.remaining : Math.max(0, state.deadline - performance.now());
}

function tickTimer() {
  if (state.deadline === null) return;
  const left = remainingTime();
  if (!left) return finishSession();
  if (state.lastStroke !== null && performance.now() - state.lastStroke >= 1000) updateStats();
  else updateProgress();
  state.timer = window.setTimeout(tickTimer, Math.min(250, left));
}

function resumeTimer() {
  state.deadline = performance.now() + state.remaining;
  pauseBtn.hidden = finishBtn.hidden = false;
  pauseBtn.textContent = 'Пауза';
  statusMsg.textContent = '';
  tickTimer();
}

function stopClock() {
  window.clearTimeout(state.timer);
  state.remaining = remainingTime();
  state.deadline = null;
  state.lastStroke = null;
}

function orderedErrors(counts) {
  return [...counts].sort((a, b) => b[1] - a[1]);
}

function markIssue(span, char, count) {
  span.classList.add('char-issue');
  span.dataset.issue = String(count);
  if (count > 1) span.querySelector('.beat').dataset.repeatLabel = count < 10 ? String(count) : '9+';
  span.title = '«' + displayChar(char) + '» · неверных нажатий: ' + count;
}

function showNextIssue(announce = true) {
  if (!state.completed || !state.issues.length) return;
  const previous = state.issues[state.issueCursor];
  if (previous) state.spans[previous.position].classList.remove('char-selected-issue');
  state.issueCursor = (state.issueCursor + 1) % state.issues.length;
  const { position, line } = state.issues[state.issueCursor];
  if (line !== state.issueLine) {
    state.issueLine = line;
    renderText(line.text, null);
    state.spans.forEach((el, i) => {
      el.classList.remove('current');
      if (i < line.typed) el.classList.add('done');
      showBeat(el, state.trace.gaps[line.offset + i]);
    });
    for (const [i, count] of line.misses) markIssue(state.spans[i], state.chars[i], count);
    fitExercise();
    updateLessonHint(null);
  }
  const span = state.spans[position];
  span.classList.add('char-selected-issue');
  if (announce) {
    const char = displayChar(state.chars[position]);
    statusMsg.className = 'status-msg';
    statusMsg.textContent = 'Ошибка ' + (state.issueCursor + 1) + ' из ' + state.issues.length +
      '. «' + char + '» на позиции ' + (line.offset + position + 1) + '. Неверных нажатий — ' + span.dataset.issue + '.';
  }
}

function finishSession() {
  if (state.completed) return;
  stopClock();
  state.completed = true;
  if (state.issueLine) state.issueLine.typed = state.index;
  state.spans[state.index]?.classList.remove('current');
  pauseBtn.hidden = finishBtn.hidden = true;
  const metrics = sessionStats();
  updateStats(metrics);
  if (state.limitMs) updateLessonHint(null);
  updateHint();

  const errors = orderedErrors(state.errorCounts);
  const wasTraining = state.phase === TRAINING;
  state.cycle[state.lang] = wasTraining ? { phase: REVIEW, focus: Object.fromEntries(errors) } : { phase: TRAINING };
  saveJson(CYCLE_KEY, state.cycle);

  // Подтверждённую сессию записываем один раз, вместе с её ошибками.
  const record = { t: Date.now(), lang: state.lang, phase: state.phase, chars: state.previousChars + state.index,
    minutes: state.limitMs / 60000, trace: state.trace, ...metrics };
  const profile = Profile.analyze([record], state.lang);
  const insight = Profile.insight(record, state.history, profile, groupHands(profile, state.charMap));
  state.history = Profile.trimHistory([...state.history, record]);
  state.errorLog = [...state.errorLog, ...state.errors].slice(-MAX_ERRORLOG);
  saveJson(HISTORY_KEY, state.history);
  saveJson(ERRORLOG_KEY, state.errorLog);

  resultTitle.textContent = state.limitMs || errors.length
    ? 'Набрано символов: ' + record.chars + ' · ' + errorCountText(metrics.errors) : 'Без ошибок';
  $('sessionInsight').textContent = insight;
  resultSummary.textContent = wasTraining
    ? (errors.length ? 'Следующее задание сделает упор на символы с ошибками.' : 'Дальше будет разбор без акцента на отдельных символах.')
    : 'Дальше будет новая тренировка.';
  findErrorBtn.hidden = !state.issues.length;
  findErrorBtn.textContent = state.issues.length > 1 ? 'Следующая ошибка' : 'Показать ошибку';
  showNextIssue(false);
  sessionResult.hidden = false;
  const arrow = makeEl('span', null, '→');
  arrow.setAttribute('aria-hidden', 'true');
  nextBtn.replaceChildren(wasTraining ? 'К разбору ошибок' : 'К тренировке', arrow);
  nextBtn.hidden = false;
  restartBtn.hidden = true;
  statusMsg.textContent = 'Сессия завершена. Нажмите Enter, чтобы продолжить.';
  statusMsg.className = 'status-msg success';
  if (document.activeElement === typingInput) nextBtn.focus({ preventScroll: true });
  typingCard.classList.add('completed');
}

function startSession(keepText = false) {
  stopClock();
  state.completed = false;
  state.previousChars = 0;
  state.attempts = 0;
  state.elapsed = 0;
  state.lastStroke = null;
  state.intervalCount = 0;
  state.intervalSquares = 0;
  state.errors = [];
  state.errorCounts = new Map();
  state.issues = [];
  state.issueCursor = -1;
  state.trace = { text: '', gaps: [], misses: [] };
  state.charMap = buildCharMap(state.lang);
  if (!keepText) {
    const next = state.cycle[state.lang];
    state.phase = next?.phase || TRAINING;
    state.reviewFocus = next?.focus || {};
    state.sessionFormat = { ...state.format };
    state.targets = state.phase === TRAINING && state.adaptive ? Profile.analyze(state.history, state.lang).targets : [];
  }

  const isReview = state.phase === REVIEW;
  state.limitMs = isReview ? 0 : state.minutes * 60000;
  state.remaining = state.limitMs;
  modeSelect.value = String(state.minutes);
  modeSelect.hidden = isReview;
  modeSelect.disabled = false;
  pauseBtn.hidden = finishBtn.hidden = true;
  sessionPhase.textContent = phaseLabel(state.phase);
  sessionPhase.classList.toggle('is-review', isReview);
  lessonTitle.textContent = state.lang === 'ru' ? 'Русские псевдослова' : 'Английские псевдослова';
  typingCard.classList.remove('completed');
  typingInput.lang = state.lang;
  typingInput.value = '';
  sessionResult.hidden = true;
  findErrorBtn.hidden = true;
  nextBtn.hidden = true;
  restartBtn.hidden = false;
  statusMsg.textContent = '';
  statusMsg.className = 'status-msg';
  keyboard.querySelectorAll('.key.wrong, .key.correct-flash, .key.pressed').forEach(el =>
    el.classList.remove('wrong', 'correct-flash', 'pressed'));

  startLine(keepText);
  updateSettingsNotice();
}

function startLine(keepText = false) {
  state.index = 0;
  state.issueLine = null;
  state.currentMissed = false;
  const focus = state.phase === REVIEW ? focusForFormat() : null;
  state.sourceText = keepText ? state.chars.join('') : window.THINKTYPE_CONTENT.generateText(state.lang, {
    wordCount: WORD_COUNT, focus, adaptive: state.targets, ...state.sessionFormat,
  });
  renderText(state.sourceText, focus);
  fitExercise();
  updateStats();
}

function updateLessonHint(reviewMarks) {
  if (state.completed && state.limitMs && state.remaining) {
    lessonHint.textContent = 'Завершено досрочно · ' + formatDuration(state.limitMs - state.remaining) + ' из ' + state.minutes + ' мин';
  } else if (!reviewMarks) {
    const line = state.chars.join('').toLowerCase();
    const emphasis = state.targets.filter(key => line.includes(key));
    lessonHint.textContent = emphasis.length ? 'Акцент по истории: ' + emphasis.join(', ') :
      state.limitMs ? 'Непрерывная тренировка · ' + state.minutes + ' мин' :
      'При ошибке курсор остаётся на месте. Нажмите нужную клавишу, чтобы продолжить.';
  } else if (state.chars.some(ch => reviewMarks[ch])) {
    lessonHint.textContent = 'Синие отметки под символами показывают, что стоит потренировать.';
  } else if (!Object.keys(state.reviewFocus).length) {
    lessonHint.textContent = 'В предыдущей тренировке не было ошибок. Наберите новую строку.';
  } else if (!Object.keys(reviewMarks).length) {
    lessonHint.textContent = 'Ошибки были на знаках, которые сейчас отключены. Наберите новую строку.';
  } else {
    lessonHint.textContent = 'В этой строке нет символов из предыдущей тренировки.';
  }
}

function focusForFormat() {
  const { capitals, punctuation } = state.sessionFormat;
  const focus = new Map();
  for (const [ch, count] of Object.entries(state.reviewFocus)) {
    if (!punctuation && !/^[а-яёa-z ]$/i.test(ch)) continue;
    const target = capitals ? ch : ch.toLowerCase();
    focus.set(target, (focus.get(target) || 0) + count);
  }
  return Object.fromEntries(focus);
}

function updateSettingsNotice() {
  settingsNotice.hidden = state.format.capitals === state.sessionFormat.capitals &&
    state.format.punctuation === state.sessionFormat.punctuation;
}

function nextSession() {
  if (state.completed) startSession();
}

/* ---------- Нажатия ---------- */

function flash(element, className, duration) {
  if (!element) return;
  element.classList.remove(className);
  void element.offsetWidth;
  element.classList.add(className);
  const timer = className + 'Timer';
  window.clearTimeout(element[timer]);
  element[timer] = window.setTimeout(() => element.classList.remove(className), duration);
}

function acceptStroke(pressed, correct, codeKey, code = '') {
  if (state.completed) return;
  if (state.limitMs) {
    if (!remainingTime()) return finishSession();
    if (state.deadline === null) resumeTimer();
  }
  modeSelect.disabled = true;
  const target = state.chars[state.index];
  const current = state.spans[state.index];
  recordStroke(performance.now(), target, correct);
  if (correct) {
    state.index++;
    state.currentMissed = false;
    flash(codeKey, 'correct-flash', 320);
    moveCursor(current);
    statusMsg.textContent = '';
    statusMsg.className = 'status-msg';
    if (state.index === state.chars.length) {
      if (state.limitMs) {
        state.previousChars += state.index;
        startLine();
      } else finishSession();
      return;
    }
    updateHint();
  } else {
    const count = Number(current.dataset.issue || 0) + 1;
    markIssue(current, target, count);
    state.issueLine ??= { text: state.chars.join(''), offset: state.previousChars, typed: state.chars.length, misses: new Map() };
    state.issueLine.misses.set(state.index, count);
    if (!state.currentMissed) {
      state.currentMissed = true;
      state.issues.push({ position: state.index, line: state.issueLine });
      state.errorCounts.set(target, (state.errorCounts.get(target) || 0) + 1);
      state.errors.push({
        t: Date.now(), lang: state.lang, phase: state.phase,
        minutes: state.limitMs / 60000,
        expected: target, pressed,
        finger: FINGER_BY_CODE[state.charMap[comparableChar(target)]?.code] || null,
        pressedFinger: FINGER_BY_CODE[code] || null,
      });
    }
    flash(codeKey, 'wrong', 430);
    flash(current, 'error', 430);
    if (state.lang === 'ru' && /^[её]$/i.test(target)) {
      statusMsg.textContent = comparableChar(target) === 'Е' ? 'Нажмите «Е» или «Ё» с Shift.' : 'Нажмите «е» или «ё».';
    } else {
      statusMsg.textContent = 'Нужна клавиша «' + displayChar(target) + '»' +
        (state.charMap[target]?.shift ? ' с Shift.' : '.');
    }
    statusMsg.className = 'status-msg error';
  }
  updateStats();
}

function onKeyDown(event) {
  if (!statsModal.hidden) {
    if (event.key === 'Escape') {
      event.preventDefault();
      closeStats();
    } else if (event.key === 'Tab') {
      if (event.shiftKey && document.activeElement === statsClose) {
        event.preventDefault();
        clearStatsBtn.focus();
      } else if (!event.shiftKey && document.activeElement === clearStatsBtn) {
        event.preventDefault();
        statsClose.focus();
      }
    }
    return;
  }
  if (event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return;
  const fromOption = event.target === capitalsToggle || event.target === punctuationToggle;
  if (event.target !== typingInput) {
    if (!fromOption && event.target?.closest?.('input, textarea, select, [contenteditable]')) return;
    if ((event.key === ' ' || event.key === 'Enter') && (fromOption || event.target?.closest?.('button, a'))) return;
  }
  if (state.completed) {
    if (event.key === 'Enter' && !event.repeat) {
      event.preventDefault();
      nextSession();
    }
    return;
  }
  const codeKey = KEYMAPS[state.lang][event.code] || ['ShiftLeft', 'ShiftRight', 'Space', 'Escape'].includes(event.code)
    ? findKey(event.code) : null;
  if (event.key === 'Shift') {
    if (codeKey) codeKey.classList.add('pressed');
    return;
  }
  const target = state.chars[state.index];
  const info = state.charMap[target];
  const physical = KEYMAPS[state.lang][event.code];
  const compactYo = state.layout === 'compact' && state.lang === 'ru' && /[ёЁ]/.test(target) && event.code === 'Escape';
  if (event.key.length !== 1 && !compactYo) return;
  if (event.target === typingInput && (!event.code || event.code === 'Unidentified')) return;
  event.preventDefault();
  if (event.repeat) return;
  if (fromOption) event.target.blur();
  event.target?.closest?.('button, a')?.blur();
  if (codeKey) codeKey.classList.add('pressed');
  const upper = Boolean(event.shiftKey) !== Boolean(event.getModifierState?.('CapsLock'));
  const shift = physical && /[a-zа-яё]/i.test(physical[0]) ? upper : Boolean(event.shiftKey);
  const mapped = compactYo ? (upper ? 'Ё' : 'ё') : physical ? physical[Number(shift)] : event.key;
  const correct = comparableChar(mapped) === comparableChar(target) || (event.code === info?.code && event.key === target);
  acceptStroke(mapped, correct, codeKey, event.code);
}

function onKeyUp(event) {
  const codeKey = findKey(event.code);
  if (codeKey) codeKey.classList.remove('pressed');
}

function onNativeInput(event) {
  if (event.isComposing) return;
  const chars = Array.from(typingInput.value || event.data || '');
  typingInput.value = '';
  if (state.completed || !statsModal.hidden || chars.length !== 1 || !(/^[^\s\p{C}]$/u.test(chars[0]) || chars[0] === ' ') ||
    (event.inputType && event.inputType !== 'insertText' && event.inputType !== 'insertCompositionText')) return;
  const char = chars[0];
  const code = state.charMap[char]?.code;
  acceptStroke(char, comparableChar(char) === comparableChar(state.chars[state.index]), code ? findKey(code) : null, code);
}

function pauseTiming() {
  if (state.deadline !== null) {
    stopClock();
    if (!state.remaining) return finishSession();
    pauseBtn.textContent = 'Продолжить';
    statusMsg.className = 'status-msg';
    statusMsg.textContent = 'Пауза';
  }
  state.lastStroke = null;
  keyboard.querySelectorAll('.key.pressed').forEach(el => el.classList.remove('pressed'));
}


/* ---------- Тема ---------- */

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeIcon.textContent = theme === 'dark' ? '☀' : '☾';
}

function initTheme() {
  let saved = null;
  try {
    saved = window.localStorage.getItem('thinktype-theme');
  } catch (_) {
    saved = null;
  }
  setTheme(saved === 'light' ? 'light' : 'dark');
}


/* ---------- История ---------- */

function renderOverview() {
  const history = state.history;
  const summary = makeEl('section', 'stats-section');
  summary.appendChild(makeEl('h3', null, 'Итоги'));
  const grid = makeEl('div', 'summary-grid');
  const total = field => history.reduce((sum, entry) => sum + (Number(entry[field]) || 0), 0);
  const best = history.reduce((max, entry) => Math.max(max, Number(entry.cpm) || 0), 0);
  [
    ['Сессий', history.length, ''],
    ['Время набора', formatDuration(total('durationMs')), ''],
    ['Лучшая скорость', best, 'симв./мин'],
    ['Средняя точность', history.length ? +(total('accuracy') / history.length).toFixed(1) : '—', '%'],
    ['Ошибок всего', total('errors'), ''],
  ].forEach(([label, value, unit]) => {
    const card = makeEl('div', 'summary-card');
    const val = makeEl('span', 's-value', String(value));
    if (unit && value !== '—') val.appendChild(makeEl('small', null, unit));
    card.append(makeEl('span', 's-label', label), val);
    grid.appendChild(card);
  });
  summary.appendChild(grid);

  const latest = makeEl('section', 'stats-section');
  latest.appendChild(makeEl('h3', null, 'Последние сессии'));
  if (!history.length) {
    latest.appendChild(makeEl('p', 'empty-note', 'Завершите первое задание, чтобы увидеть результаты.'));
  } else {
    const wrap = makeEl('div', 'table-wrap');
    const table = makeEl('table', 'history-table');
    const head = document.createElement('thead');
    const header = document.createElement('tr');
    ['Когда', 'Язык', 'Сессия', 'Время', 'Симв./мин', 'Попыток/мин', 'Ритмичность', 'Точность', 'Ошибки'].forEach((label, i) => {
      const cell = makeEl('th', i >= 3 ? 'num' : null, label);
      cell.scope = 'col';
      header.appendChild(cell);
    });
    head.appendChild(header);
    const body = document.createElement('tbody');
    history.slice(-15).reverse().forEach(entry => {
      const row = document.createElement('tr');
      [formatDateTime(entry.t), String(entry.lang || '').toUpperCase(), recordLabel(entry),
        formatDuration(entry.durationMs), entry.cpm, entry.tempo, entry.rhythm,
        entry.accuracy == null ? null : entry.accuracy + '%', entry.errors]
        .forEach((value, i) => row.appendChild(makeEl('td', i >= 3 ? 'num' : null, String(value ?? '—'))));
      body.appendChild(row);
    });
    table.append(head, body);
    wrap.appendChild(table);
    latest.appendChild(wrap);
  }

  const log = makeEl('section', 'stats-section');
  log.appendChild(makeEl('h3', null, 'Журнал ошибок'));
  if (!state.errorLog.length) {
    log.appendChild(makeEl('p', 'empty-note', 'В завершённых сессиях ещё нет ошибок.'));
  } else {
    const list = makeEl('div', 'error-log');
    state.errorLog.slice(-30).reverse().forEach(entry => {
      const row = makeEl('div', 'error-row');
      row.append(makeEl('span', 'err-detail', 'Нужно было'), makeEl('span', 'err-expected', '«' + displayChar(entry.expected) + '»'),
        makeEl('span', 'err-detail', 'нажато'), makeEl('span', 'err-pressed', '«' + displayChar(entry.pressed) + '»'));
      const finger = FINGERS[entry.finger];
      if (finger) row.appendChild(makeEl('span', 'err-detail', '· ' + finger.full));
      row.appendChild(makeEl('span', 'err-meta', String(entry.lang || '').toUpperCase() + ' · ' + recordLabel(entry) + ' · ' + formatClock(entry.t)));
      list.appendChild(row);
    });
    log.appendChild(list);
  }
  statsBody.replaceChildren(summary, latest, log);
}

function openStats() {
  pauseTiming();
  $('statsLanguage').value = state.lang;
  $('profileStatus').textContent = '';
  renderStatsPanel();
  statsModal.hidden = false;
  statsClose.focus();
}

function closeStats() {
  statsModal.hidden = true;
  statsToggle.focus();
}

function clearStats() {
  if (!window.confirm('Очистить историю, журнал ошибок и профиль обоих языков?')) return;
  state.history = [];
  state.errorLog = [];
  const historySaved = saveJson(HISTORY_KEY, state.history);
  const logSaved = saveJson(ERRORLOG_KEY, state.errorLog);
  state.targets = [];
  if (!state.attempts && state.phase === TRAINING) startSession();
  $('profileStatus').textContent = historySaved && logSaved ? 'Статистика очищена.' : 'Не удалось очистить хранилище браузера.';
  renderStatsPanel();
}

/* ---------- Управление ---------- */

function updateSelector(control, field, value) {
  control.querySelectorAll('button[data-' + field + ']').forEach(button => {
    const selected = button.dataset[field] === value;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
}

function bindControls() {
  bindStatistics();
  modeSelect.addEventListener('change', () => {
    state.minutes = Number(modeSelect.value);
    saveJson(MODE_KEY, state.minutes);
    modeSelect.blur();
    startSession();
  });
  pauseBtn.addEventListener('click', () => {
    if (state.deadline === null) resumeTimer();
    else pauseTiming();
    pauseBtn.blur();
  });
  finishBtn.addEventListener('click', finishSession);
  [[capitalsToggle, 'capitals'], [punctuationToggle, 'punctuation']].forEach(([toggle, option]) => {
    toggle.checked = state.format[option];
    toggle.addEventListener('change', () => {
      state.format[option] = toggle.checked;
      saveJson(FORMAT_KEY, state.format);
      if (!state.completed && state.attempts === 0) startSession();
      else updateSettingsNotice();
    });
  });
  langSwitch.querySelectorAll('button[data-lang]').forEach(button => {
    button.addEventListener('click', () => {
      const lang = button.dataset.lang;
      if (lang === state.lang) return;
      state.lang = lang;
      saveJson(LANGUAGE_KEY, lang);
      updateSelector(langSwitch, 'lang', lang);
      renderKeyboard();
      startSession();
      button.blur();
    });
  });
  layoutSwitch.querySelectorAll('button[data-layout]').forEach(button => {
    button.addEventListener('click', () => {
      const layout = button.dataset.layout;
      if (layout === state.layout) return;
      state.layout = layout;
      try { window.localStorage.setItem(LAYOUT_KEY, layout); } catch (_) { /* локальное хранилище недоступно */ }
      updateSelector(layoutSwitch, 'layout', layout);
      renderKeyboard();
      updateHint();
      button.blur();
    });
  });
  nextBtn.addEventListener('click', nextSession);
  findErrorBtn.addEventListener('click', () => showNextIssue());
  restartBtn.addEventListener('click', () => {
    if (!state.completed) startSession(true);
    restartBtn.blur();
  });
  themeToggle.addEventListener('click', () => {
    const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(theme);
    try { window.localStorage.setItem('thinktype-theme', theme); } catch (_) { /* локальное хранилище недоступно */ }
    themeToggle.blur();
  });
  statsToggle.addEventListener('click', openStats);
  statsClose.addEventListener('click', closeStats);
  statsModal.addEventListener('click', event => {
    if (event.target === statsModal) closeStats();
  });
  clearStatsBtn.addEventListener('click', clearStats);
  textDisplay.addEventListener('click', () => {
    if (!state.completed) typingInput.focus({ preventScroll: true });
  });
  window.addEventListener('resize', fitExercise);
  if (window.ResizeObserver) new window.ResizeObserver(fitExercise).observe(textDisplay);
  typingInput.addEventListener('input', onNativeInput);
  typingInput.addEventListener('paste', event => event.preventDefault());
  typingInput.addEventListener('drop', event => event.preventDefault());
}

function init() {
  initTheme();
  loadStoredData();
  try {
    const layout = window.localStorage.getItem(LAYOUT_KEY);
    if (Object.hasOwn(KEYBOARD_LAYOUTS, layout)) state.layout = layout;
  } catch (_) { /* локальное хранилище недоступно */ }
  updateSelector(langSwitch, 'lang', state.lang);
  updateSelector(layoutSwitch, 'layout', state.layout);
  statsModal.hidden = true;
  buildHands();
  buildLegend();
  renderKeyboard();
  bindControls();
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', pauseTiming);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pauseTiming();
  });
  startSession();
}

init();
