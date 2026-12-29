/* ===== ThinkType — тренажёр слепой печати для программистов ===== */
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
    note: 'Компактная механика 60%: без F-ряда, цифрового блока, блока навигации и стрелок — только основной блок. Верхняя левая клавиша совмещает Esc и «ё»/`; клавиша определяется по физической позиции.',
    rows: COMPACT_ROWS,
  },
};

const ARROW_CLUSTERS = {
  thinkpad: ['PageUp', 'ArrowUp', 'PageDown', 'ArrowLeft', 'ArrowDown', 'ArrowRight'],
  mac: ['ArrowLeft', 'ArrowUp', 'ArrowDown', 'ArrowRight'],
};

/* ---------- Учебные тексты ---------- */

const RU_WORDS = [
  'программа', 'функция', 'переменная', 'массив', 'объект', 'строка', 'число', 'класс', 'метод',
  'свойство', 'событие', 'сервер', 'клиент', 'запрос', 'ответ', 'данные', 'память', 'поток', 'ветка',
  'коммит', 'шаблон', 'модуль', 'пакет', 'проект', 'отладка', 'тест', 'код', 'алгоритм', 'интерфейс',
  'консоль', 'терминал', 'клавиатура', 'ошибка', 'решение', 'задача', 'система', 'файл', 'папка',
  'сеть', 'база', 'таблица', 'запись', 'поле', 'ключ', 'значение', 'список', 'очередь', 'стек',
  'график', 'окно', 'кнопка', 'меню', 'форма', 'стиль', 'цвет', 'шрифт', 'экран', 'ввод', 'вывод',
  'печать', 'регистр', 'пробел', 'синтаксис', 'логика', 'процесс', 'перевод', 'оператор', 'условие',
  'цикл', 'выход', 'вход', 'поиск', 'сортировка', 'проверка', 'настройка', 'запуск', 'сборка',
  'исправление', 'результат', 'пример', 'задание', 'урок', 'палец', 'рука', 'символ', 'цифра',
  'буква', 'слово', 'текст', 'скорость', 'точность', 'ошибка', 'решение', 'проект', 'команда',
  'библиотека', 'фреймворк', 'компилятор', 'интерпретатор', 'переменная', 'константа', 'аргумент',
  'параметр', 'рекурсия', 'итерация', 'коллекция', 'словарь', 'кортеж', 'множество', 'указатель',
  'ссылка', 'структура', 'наследование', 'полиморфизм', 'инкапсуляция', 'абстракция',
];

// Дополнительные слова для проработки ошибок: покрывают все буквы, включая редкие (щ, ъ, ё, э, ю, я)
const RU_DRILL_WORDS = [
  'щит', 'щелчок', 'защита', 'площадь', 'ищет', 'помощь', 'вещь', 'мощность', 'сообщение',
  'защищённый', 'ящик', 'товарищ', 'пищит', 'щупать', 'помещение', 'щавель', 'щёлкать',
  'объём', 'подъём', 'съезд', 'разъяснить', 'объявить', 'предъявить', 'подъезд', 'съёмка',
  'объединение', 'субъект', 'объект', 'инъекция', 'конъюнкция', 'необъяснимый', 'съесть',
  'ещё', 'тёплый', 'жёлтый', 'зелёный', 'надёжный', 'вёрстка', 'шлёт', 'ждёт', 'берёт',
  'найдёт', 'поймёт', 'ёмкость', 'ёлка', 'лёгкий', 'тёмный', 'свёртка', 'чётный', 'учёт',
  'отчёт', 'зачёт', 'расчёт', 'счёт', 'шёпот', 'щёлка', 'мёд', 'всё', 'её', 'своё', 'моё',
  'экран', 'элемент', 'электрон', 'этап', 'эскиз', 'эффект', 'экземпляр', 'эхо', 'энергия',
  'юзер', 'юнит', 'юникод', 'компьютер', 'меню', 'ключ', 'люди', 'любой', 'бюджет', 'плюс',
  'язык', 'ядро', 'ярлык', 'ячейка', 'ясно', 'прямой', 'ряд', 'снять', 'пять', 'десять',
  'функция', 'файл', 'форма', 'факт', 'фильтр', 'флаг', 'фокус', 'формат', 'шрифт', 'цифра',
  'фронт', 'форум', 'кофе', 'физика', 'хранилище', 'хеш', 'хвост', 'хитрый', 'архив', 'штрих',
  'цикл', 'цена', 'центр', 'цель', 'конец', 'танец', 'операция', 'станция', 'специальный',
  'число', 'час', 'чтение', 'точка', 'участок', 'печать', 'значит', 'чемодан',
  'шаг', 'шум', 'шлюз', 'шкала', 'шина', 'штамп', 'машина', 'больше', 'шпаргалка',
  'жизнь', 'ждать', 'железо', 'журнал', 'жёсткий', 'режим', 'можно', 'нужно', 'держать',
  'йод', 'свой', 'индекс', 'май', 'край', 'случай', 'настройка', 'действующий', 'работающий',
  'мышь', 'мысль', 'данные', 'вызов', 'серверы', 'файлы', 'путь', 'память', 'сеть', 'роль',
  'пароль', 'ноль', 'сколько', 'только', 'нельзя', 'степь', 'мыслить', 'выборка',
];

// Дополнительные английские слова для проработки редких букв (q, j, z, x, v, w, k, y)
const EN_DRILL_WORDS = [
  'quick', 'quote', 'queue', 'query', 'equal', 'unique', 'sequence', 'require',
  'jump', 'project', 'reject', 'adjust', 'major', 'json', 'join', 'object',
  'zip', 'zoom', 'lazy', 'gzip', 'hazard', 'customize', 'lizard', 'amazing',
  'zero', 'zone', 'freeze', 'frozen', 'puzzle', 'quiz', 'fuzzy', 'dozen',
  'jazz', 'jeans', 'jungle', 'jacket', 'enjoy', 'inject', 'jigsaw', 'major',
  'quick', 'quote', 'quota', 'liquid', 'square', 'squad', 'query', 'equal',
  'syntax', 'axis', 'fix', 'flex', 'hex', 'max', 'mix', 'next', 'text', 'xor',
  'view', 'value', 'verify', 'vector', 'version', 'virtual', 'verbose', 'vite',
  'wrap', 'widget', 'window', 'worker', 'weight', 'width', 'swap', 'switch', 'webpack',
  'yaml', 'yield', 'type', 'copy', 'apply', 'proxy', 'async', 'binary', 'key', 'byte',
];

const EN_WORDS = [
  'function', 'variable', 'const', 'array', 'object', 'string', 'number', 'boolean', 'class',
  'method', 'return', 'import', 'export', 'async', 'await', 'promise', 'callback', 'event',
  'listener', 'render', 'component', 'state', 'props', 'server', 'client', 'request', 'response',
  'header', 'cookie', 'buffer', 'stream', 'socket', 'thread', 'process', 'memory', 'pointer',
  'struct', 'enum', 'template', 'vector', 'matrix', 'index', 'queue', 'stack', 'heap', 'cache',
  'token', 'parser', 'compiler', 'runtime', 'debug', 'error', 'exception', 'logger', 'config',
  'router', 'database', 'query', 'schema', 'migration', 'commit', 'branch', 'merge', 'rebase',
  'docker', 'deploy', 'container', 'network', 'protocol', 'package', 'module', 'static', 'public',
  'private', 'interface', 'generic', 'iterator', 'generator', 'closure', 'scope', 'immutable',
  'recursive', 'algorithm', 'complexity', 'optimize', 'refactor', 'format', 'console', 'terminal',
  'keyboard', 'shortcut', 'debugger', 'profiler', 'benchmark', 'snapshot', 'checkpoint', 'pipeline',
  'worker', 'thread', 'storage', 'session', 'gateway', 'service', 'handler', 'trigger', 'webhook',
  'payload', 'serialize', 'validate', 'transform', 'publish', 'subscribe', 'observe', 'notify',
];

const RU_SENTENCES = [
  'Программа состоит из функций и данных.',
  'Если возникла ошибка, проверь условие и вывод.',
  'Цикл повторяет действие, пока условие верно.',
  'Массив хранит элементы одного типа.',
  'Функция возвращает результат после вычисления.',
  'Класс описывает свойства и методы объекта.',
  'Запрос уходит на сервер, ответ возвращается клиенту.',
  'Коммит сохраняет изменения в ветке проекта.',
  'Тест проверяет поведение программы.',
  'Отладка помогает найти причину ошибки.',
  'Не забывай сохранять файл перед запуском.',
  'Сначала подумай, потом пиши код.',
  'Короткие имена переменных легче читать.',
  'Сложную задачу раздели на простые шаги.',
  'Проверь ввод, прежде чем считать результат.',
  'Хороший код легко читать и менять.',
  'Что делает эта функция?',
  'Почему программа выдала ошибку?',
  'Где лежит файл настроек?',
  'Не забудь проверить результат!',
];

// Короткие фразы для проработки ошибок — с редкими буквами и знаками препинания
const RU_DRILL_PHRASES = [
  'Защита данных - важный этап.',
  'Проверь объём и учёт памяти.',
  'Объявление модуля откроет доступ.',
  'Разъясни причину ошибки.',
  'Щёлкни по кнопке и проверь отчёт.',
  'Жёсткий диск хранит данные.',
  'Ёмкость буфера ограничена.',
  'Вёрстка и шрифты настроены.',
  'Экран показывает результат.',
  'Компьютер считает быстро.',
  'Функция возвращает значение.',
  'Что? Да! Код: 42.',
  'Файл: путь/к/файлу.',
  'Мышь, клавиатура, экран.',
  'Тест: ок. Итог: 10 из 10.',
  'Пять ячеек, десять цифр.',
  'Съёмка и монтаж готовы.',
  'Почему это работает?',
  'Найди ошибку в строке!',
  'Сколько стоит решение?',
];

const EN_CODE_SNIPPETS = [
  'function sum(a, b) {\n  return a + b;\n}',
  'const items = [1, 2, 3];\nitems.forEach((item) => {\n  console.log(item);\n});',
  'if (count > 0) {\n  result = count * 2;\n} else {\n  result = 0;\n}',
  'def greet(name):\n    print(f"Hello, {name}!")',
  'for (let i = 0; i < 10; i++) {\n  total += i;\n}',
  'class Node {\n  constructor(value) {\n    this.value = value;\n  }\n}',
  'int main() {\n    std::cout << "Hi" << std::endl;\n    return 0;\n}',
  'data = {"name": "Ada", "age": 36}\nfor key, value in data.items():\n    print(key, value)',
  'type User = {\n  id: number;\n  name: string;\n};',
  'SELECT id, name FROM users\nWHERE active = true\nORDER BY name;',
  'try {\n  await save(data);\n} catch (err) {\n  console.error(err);\n}',
  'const total = items\n  .filter((x) => x > 0)\n  .reduce((a, b) => a + b, 0);',
  'interface Point {\n  x: number;\n  y: number;\n}',
  'git commit -m "Fix parser bug"\ngit push origin feature',
  'func main() {\n    fmt.Println("Hello, Go!")\n}',
  'function debounce(fn, ms) {\n  let id;\n  return (...args) => {\n    clearTimeout(id);\n    id = setTimeout(() => fn(...args), ms);\n  };\n}',
  'const [first, ...rest] = items;\nconsole.log(first, rest.length);',
  'for (const [key, value] of Object.entries(obj)) {\n  console.log(key, value);\n}',
  'async function load(url) {\n  const res = await fetch(url);\n  return res.json();\n}',
  'export function clamp(n, min, max) {\n  return Math.min(Math.max(n, min), max);\n}',
  'const grouped = items.reduce((acc, item) => {\n  (acc[item.type] ||= []).push(item);\n  return acc;\n}, {});',
  'switch (status) {\n  case \'ok\':\n    return true;\n  default:\n    return false;\n}',
  'const user = { id: 1, name: \'Ada\', roles: [\'admin\'] };\nconst { name, roles } = user;',
  'class Stack {\n  #items = [];\n  push(x) { this.#items.push(x); }\n  pop() { return this.#items.pop(); }\n}',
  'const unique = [...new Set(list)];\nconst sorted = unique.sort((a, b) => a - b);',
  'import { readFile } from \'node:fs/promises\';\nconst text = await readFile(\'data.txt\', \'utf8\');',
  'const ok = items.every((x) => x > 0);\nconst bad = items.some((x) => x < 0);',
];

// Короткие фразы кода для проработки ошибок (символы и сочетания)
const EN_DRILL_PHRASES = [
  'let x = 0;',
  'if (a && b) {',
  'return items[0];',
  'const map = {};',
  'value: "text",',
  'x += 1;',
  'a ? b : c',
  'path/to/file.txt',
  'a != b',
  'count <= 10',
  'key => value',
  'arr[i] = x;',
  '// comment',
  '/* block */',
  'name: "test"',
  'for (;;) {',
  'if (!ok) {',
  'x && y',
  'items.push(x);',
  'obj?.key',
];

const EN_SYMBOLS = [
  '()', '{}', '[]', '<>', '=>', '->', '===', '!==', '<=', '>=', '&&', '||', '::', '++', '--',
  '+=', '-=', '*=', '/=', '!=', '==', '${}', '() =>', 'a[i]', 'x = y;', 'if (x) {', 'return 0;',
  '// comment', '/* code */', 'name: "test",', 'path/to/file', 'key: value', 'a + b', 'x * y',
  '0xFF', '100%', 'a != b', '`key`', 'cond ? a : b', 'for (;;) {', 'if (!ok) {', 'x && y',
];

const RU_SYMBOLS = [
  '()', '.,', '?!', '::', ';;', '""', '_-', '+=', '1 + 2 = 3', 'х = 5;', 'а, б, в, г.',
  'Что? Да!', 'Код: 42.', '(а + б)', 'Итог: 10;', 'Верно?', 'Да!', '"строка"', 'а, б, в.',
  '10 - 3 = 7', 'х += 1;', 'Тест: ок.', 'Привет!', 'Это код?', '(1 + 2) * 3',
];

const MODE_TITLES = {
  ru: {
    words: 'Русские слова',
    text: 'Текст о программировании',
    symbols: 'Знаки и символы',
    drill: 'Проработка ошибок',
  },
  en: {
    words: 'Английские слова',
    text: 'Фрагменты кода',
    symbols: 'Символы кода',
    drill: 'Проработка ошибок',
  },
};

const HISTORY_KEY = 'thinktype-history';
const TOPIC_KEY = 'thinktype-topic';
const ERRORLOG_KEY = 'thinktype-errorlog';
const LAYOUT_KEY = 'thinktype-layout';
const MAX_HISTORY = 100;
const MAX_ERRORLOG = 500;

/* ---------- Состояние ---------- */

const state = {
  lang: 'ru',
  mode: 'words',
  topic: 'dev',
  layout: 'thinkpad',
  text: '',
  chars: [],
  index: 0,
  startedAt: null,
  finishedAt: null,
  errors: 0,
  correctKeystrokes: 0,
  errored: new Set(),
  completed: false,
  timerId: null,
  errorTimer: null,
  lastSnippet: -1,
  charMap: null,
  history: [],
  errorLog: [],
  drillFallback: false,
};

/* ---------- DOM ---------- */

const $ = id => document.getElementById(id);
const textDisplay = $('textDisplay');
const keyboard = $('keyboard');
const handsContainer = $('hands');
const fingerLegend = $('fingerLegend');
const typingCard = $('typingCard');
const lessonTitle = $('lessonTitle');
const statusMsg = $('statusMsg');
const cpmEl = $('cpm');
const accuracyEl = $('accuracy');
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
const modeSwitch = $('modeSwitch');
const themeToggle = $('themeToggle');
const themeIcon = $('themeIcon');
const restartBtn = $('restartBtn');
const nextBtn = $('nextBtn');
const statsToggle = $('statsToggle');
const statsModal = $('statsModal');
const statsBody = $('statsBody');
const statsClose = $('statsClose');
const clearStatsBtn = $('clearStatsBtn');
const drillFromStatsBtn = $('drillFromStatsBtn');
const layoutSwitch = $('layoutSwitch');
const keyboardNote = $('keyboardNote');
const topicSwitch = $('topicSwitch');
const topicLabelEl = $('topicLabel');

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
  } catch (_) {
    /* localStorage может быть недоступен на file:// или в приватном режиме */
  }
}

function loadStoredData() {
  const hist = loadJson(HISTORY_KEY, []);
  state.history = Array.isArray(hist) ? hist.filter(h => h && typeof h === 'object') : [];
  const log = loadJson(ERRORLOG_KEY, []);
  state.errorLog = Array.isArray(log) ? log.filter(x => x && typeof x === 'object') : [];
}

function saveHistory() {
  saveJson(HISTORY_KEY, state.history);
}

function saveErrorLog() {
  saveJson(ERRORLOG_KEY, state.errorLog);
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

function modeName(mode, lang) {
  if (mode === 'words') return 'Слова';
  if (mode === 'text') return lang === 'en' ? 'Код' : 'Текст';
  if (mode === 'symbols') return 'Символы';
  if (mode === 'drill') return 'Ошибки';
  return mode;
}

function displayChar(ch) {
  if (ch === ' ' || ch === 'Пробел') return 'Пробел';
  if (ch === '\n' || ch === 'Enter') return 'Enter';
  return ch;
}

/* ---------- Генерация текстов ---------- */

/* ---------- Темы и большие словари (content.js) ---------- */

const CONTENT = (typeof window !== 'undefined' && window.THINKTYPE_CONTENT) || null;
const poolCache = new Map();
const queueCache = new Map();

function topicList() {
  if (CONTENT && Array.isArray(CONTENT.topics) && CONTENT.topics.length) return CONTENT.topics;
  return [{ id: 'dev', ru: 'Программирование', en: 'Programming' }];
}

function topicLabel(id, lang) {
  const t = topicList().find(x => x.id === id);
  if (!t) return '';
  return t[lang] || t.ru || '';
}

function topicWords(lang, topic) {
  if (!CONTENT) return [];
  const src = lang === 'ru' ? CONTENT.ruWords : CONTENT.enWords;
  return src && Array.isArray(src[topic]) ? src[topic] : [];
}

function topicTexts(lang, topic) {
  if (!CONTENT) return [];
  const src = lang === 'ru' ? CONTENT.ruText : CONTENT.enText;
  return src && Array.isArray(src[topic]) ? src[topic] : [];
}

function topicCode(topic) {
  if (!CONTENT || !CONTENT.enCode) return [];
  return Array.isArray(CONTENT.enCode[topic]) ? CONTENT.enCode[topic] : [];
}

function allTopicWords(lang) {
  if (!CONTENT) return [];
  const src = lang === 'ru' ? CONTENT.ruWords : CONTENT.enWords;
  return src ? Object.values(src).flat() : [];
}

function allTopicTexts(lang) {
  if (!CONTENT) return [];
  const src = lang === 'ru' ? CONTENT.ruText : CONTENT.enText;
  return src ? Object.values(src).flat() : [];
}

function cachedPool(key, build) {
  if (!poolCache.has(key)) poolCache.set(key, build());
  return poolCache.get(key);
}

// Очередь без повторов: элементы выдаются в случайном порядке, пока не кончатся,
// затем колода перемешивается заново — задания не повторяются подряд.
function nextFromQueue(key, items) {
  if (!items || !items.length) return '';
  let q = queueCache.get(key);
  if (!q || q.src !== items) {
    q = {
      src: items,
      order: shuffleCopy(items.map((_, i) => i)),
      pos: 0,
      last: '',
    };
    queueCache.set(key, q);
  }
  if (q.pos >= q.order.length) {
    q.order = shuffleCopy(q.order);
    q.pos = 0;
    if (q.order.length > 1 && items[q.order[0]] === q.last) {
      q.order.push(q.order.shift());
    }
  }
  const item = items[q.order[q.pos]];
  q.pos += 1;
  q.last = item;
  return item;
}

function wordsPoolFor(lang) {
  return cachedPool(`words:${lang}:${state.topic}`, () => {
    const own = topicWords(lang, state.topic);
    const base = lang === 'ru' ? RU_WORDS : EN_WORDS;
    const drill = lang === 'ru' ? RU_DRILL_WORDS : EN_DRILL_WORDS;
    let pool;
    if (state.topic === 'dev') {
      pool = [...own, ...base, ...drill];
    } else if (own.length >= 24) {
      pool = own;
    } else {
      pool = [...own, ...base, ...allTopicWords(lang), ...drill];
    }
    return [...new Set(pool)];
  });
}

function textPoolFor(lang) {
  return cachedPool(`text:${lang}:${state.topic}`, () => {
    const own = topicTexts(lang, state.topic);
    if (lang === 'en') {
      const code = state.topic === 'dev' ? EN_CODE_SNIPPETS : topicCode(state.topic);
      if (code.length) {
        if (state.topic === 'dev' && own.length) {
          return { kind: 'mixed', code, texts: own };
        }
        return { kind: 'code', items: code };
      }
      return { kind: 'text', items: own.length ? own : EN_CODE_SNIPPETS };
    }
    const base = state.topic === 'dev' ? RU_SENTENCES : [];
    const items = [...new Set([...own, ...base])];
    return { kind: 'text', items: items.length ? items : RU_SENTENCES };
  });
}

function buildSentencePack(key, items) {
  const parts = [];
  const used = new Set();
  let len = 0;
  const limit = Math.min(3, items.length);
  let guard = 0;
  while (parts.length < limit && guard < 40) {
    guard += 1;
    const sentence = nextFromQueue(key, items);
    if (!sentence) break;
    if (used.has(sentence)) {
      if (used.size >= items.length) break;
      continue;
    }
    used.add(sentence);
    parts.push(sentence);
    len += sentence.length + 1;
    if (parts.length >= 2 && len >= 95) break;
  }
  return parts.join(' ');
}

function generateWords(lang) {
  const pool = wordsPoolFor(lang);
  const used = new Set();
  const parts = [];
  let len = 0;
  let guard = 0;
  while (len < 140 && guard < 800) {
    guard += 1;
    const word = nextFromQueue(`words:${lang}:${state.topic}`, pool);
    if (!word) break;
    if (used.has(word)) {
      if (used.size >= pool.length) break;
      continue;
    }
    used.add(word);
    if (parts.length) {
      parts.push(' ');
      len += 1;
    }
    parts.push(word);
    len += word.length;
  }
  return parts.join('');
}

function generateSentences() {
  const pack = textPoolFor('ru');
  return buildSentencePack(`text:ru:${state.topic}`, pack.items || []);
}

function pickCodeSnippet() {
  const pack = textPoolFor('en');
  if (pack.kind === 'code') {
    return nextFromQueue(`text:en:${state.topic}`, pack.items);
  }
  if (pack.kind === 'mixed') {
    if (Math.random() < 0.55) {
      return nextFromQueue(`text:en:${state.topic}:code`, pack.code);
    }
    return buildSentencePack(`text:en:${state.topic}:text`, pack.texts);
  }
  return buildSentencePack(`text:en:${state.topic}`, pack.items);
}

function generateSymbols(lang) {
  const source = lang === 'ru' ? RU_SYMBOLS : EN_SYMBOLS;
  const pool = source.filter(tok => isTypeable(tok, lang));
  if (!pool.length) return generateWords(lang);
  const parts = [];
  let len = 0;
  let last = '';
  const targetLen = lang === 'ru' ? 78 : 86;
  while (len < targetLen) {
    let token;
    do {
      token = randomItem(pool);
    } while (token === last);
    last = token;
    if (parts.length) {
      parts.push(' ');
      len += 1;
    }
    parts.push(token);
    len += token.length;
  }
  return parts.join('');
}

/* ---------- Разбор ошибок и режим проработки ---------- */

function wordAt(text, index) {
  if (!text || index == null || index < 0 || index >= text.length) return '';
  let i = index;
  if (/\s/.test(text[i])) {
    while (i < text.length && /\s/.test(text[i])) i += 1;
    if (i >= text.length) return '';
  }
  let start = i;
  let end = i;
  while (start > 0 && !/\s/.test(text[start - 1])) start -= 1;
  while (end < text.length && !/\s/.test(text[end])) end += 1;
  return text.slice(start, end);
}

function isTypeable(token, lang) {
  const map = buildCharMap(lang);
  for (const ch of token) {
    if (ch === ' ' || ch === '\n') continue;
    if (!map[ch]) return false;
  }
  return true;
}

function getProblemTokens(lang, limit) {
  const weights = new Map();
  for (let i = state.errorLog.length - 1; i >= 0; i--) {
    const e = state.errorLog[i];
    if (!e || e.lang !== lang) continue;
    let token = e.word || '';
    if (!token && e.expected && e.expected !== ' ' && e.expected !== 'Enter') token = e.expected;
    if (!token || !isTypeable(token, lang)) continue;
    const rec = weights.get(token) || { token, count: 0, last: 0 };
    rec.count += 1;
    rec.last = Math.max(rec.last, e.t || 0);
    weights.set(token, rec);
  }
  return [...weights.values()]
    .sort((a, b) => b.count - a.count || b.last - a.last)
    .slice(0, limit || 12);
}

function getProblemChars(lang, limit) {
  const stats = new Map();
  for (let i = state.errorLog.length - 1; i >= 0; i--) {
    const e = state.errorLog[i];
    if (!e || e.lang !== lang) continue;
    const ch = e.expected;
    if (!ch || ch === 'Enter') continue;
    const rec = stats.get(ch) || { ch, count: 0, last: 0 };
    rec.count += 1;
    rec.last = Math.max(rec.last, e.t || 0);
    stats.set(ch, rec);
  }
  return [...stats.values()]
    .sort((a, b) => b.count - a.count || b.last - a.last)
    .slice(0, limit || 8);
}

// Пары символов вокруг места ошибки — «проблемные сочетания» (например, «бъ», «ъе», «->», «()»).
function getProblemBigrams(lang) {
  const out = new Map();
  for (let i = state.errorLog.length - 1; i >= 0; i--) {
    const e = state.errorLog[i];
    if (!e || e.lang !== lang) continue;
    const word = e.word || '';
    const ch = e.expected;
    if (!word || !ch || ch === ' ' || ch === 'Enter') continue;
    for (let j = 0; j < word.length; j++) {
      if (word[j] !== ch) continue;
      const prev = word[j - 1];
      const next = word[j + 1];
      if (prev && prev !== ch) out.set(prev + ch, (out.get(prev + ch) || 0) + 1);
      if (next && next !== ch) out.set(ch + next, (out.get(ch + next) || 0) + 1);
    }
  }
  return out;
}

function drillWordPool(lang) {
  return cachedPool(`drillwords:${lang}`, () => {
    const base = lang === 'ru' ? [...RU_WORDS, ...RU_DRILL_WORDS] : [...EN_WORDS, ...EN_DRILL_WORDS];
    return [...new Set([...allTopicWords(lang), ...base])];
  });
}

function drillPhrasePool(lang) {
  return cachedPool(`drillphrases:${lang}`, () => {
    const base = lang === 'ru' ? [...RU_SENTENCES, ...RU_DRILL_PHRASES] : [...EN_DRILL_PHRASES];
    return [...new Set([...base, ...allTopicTexts(lang)])];
  });
}

function shuffleCopy(list) {
  const arr = list.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function pickSome(list, count) {
  return shuffleCopy(list).slice(0, count);
}

// Собирает пул кандидатов для проработки: слова, фразы и сочетания с проблемными
// символами и парами символов. Каждый кандидат получает вес по частоте ошибок.
function collectDrillCandidates(lang) {
  const problems = getProblemChars(lang, 8);
  if (!problems.length) return [];
  const bigrams = getProblemBigrams(lang);
  const wordPool = drillWordPool(lang);
  const phrasePool = drillPhrasePool(lang);
  const symbolPool = lang === 'ru' ? RU_SYMBOLS : EN_SYMBOLS;
  const problemWords = getProblemTokens(lang, 6).map(t => t.token);
  const charMap = buildCharMap(lang);
  const scores = new Map();

  const add = (token, score) => {
    if (!token || token.length > 30) return;
    for (const ch of token) {
      if (!charMap[ch]) return;
    }
    scores.set(token, (scores.get(token) || 0) + score);
  };
  const isLetter = ch => /[a-zа-яё]/i.test(ch);

  problems.forEach(({ ch, count }) => {
    const w = Math.min(3, count);
    if (ch === ' ') {
      // Пробел: подойдут любые слова — они и так разделены пробелами
      pickSome(wordPool, 12).forEach(word => add(word, w));
      return;
    }
    if (isLetter(ch)) {
      const words = wordPool.filter(x => x.includes(ch));
      pickSome(words, 12).forEach(x => add(x, w));
      const phrases = phrasePool.filter(x => x.includes(ch));
      pickSome(phrases, 4).forEach(x => add(x, w * 1.3));
    } else {
      const syms = symbolPool.filter(x => x.includes(ch));
      pickSome(syms, 8).forEach(x => add(x, w * 1.5));
      const phrases = phrasePool.filter(x => x.includes(ch));
      pickSome(phrases, 4).forEach(x => add(x, w * 1.2));
      const words = wordPool.filter(x => x.includes(ch));
      pickSome(words, 4).forEach(x => add(x, w));
    }
  });

  // Сочетания, в которых была ошибка, — даём слова и фразы с этой парой
  bigrams.forEach((cnt, bg) => {
    const w = Math.min(3, cnt) * 2;
    pickSome(wordPool.filter(x => x.includes(bg)), 5).forEach(x => add(x, w));
    pickSome(phrasePool.filter(x => x.includes(bg)), 3).forEach(x => add(x, w * 1.2));
    pickSome(symbolPool.filter(x => x.includes(bg)), 3).forEach(x => add(x, w * 1.3));
  });

  // Сами слова с ошибками — по одному разу в пуле, без навязчивого повтора
  problemWords.forEach(tok => add(tok, 2));

  // Убираем короткие фрагменты, которые целиком входят в более длинные фразы
  // (чтобы «Код:» не повторялся отдельно перед «Код: 42.»)
  const all = [...scores.entries()].map(([token, score]) => ({ token, score }));
  const kept = [];
  all.slice().sort((a, b) => b.token.length - a.token.length).forEach(c => {
    if (kept.some(k => k.token.includes(c.token))) return;
    kept.push(c);
  });
  kept.forEach(c => { c.sortKey = c.score * (0.55 + Math.random() * 0.95); });
  kept.sort((a, b) => b.sortKey - a.sortKey);
  return kept.slice(0, 44);
}

function buildDrillText(candidates, targetLen) {
  if (!candidates.length) return '';
  const parts = [];
  let len = 0;
  const limit = targetLen || 110;
  // Если пул кандидатов невелик, не повторяем слова: останавливаемся, когда все использованы
  const cycleLen = candidates.reduce((sum, c) => sum + c.token.length, 0) + Math.max(0, candidates.length - 1);
  const effectiveLimit = candidates.length >= 4 ? Math.min(limit, cycleLen) : limit;
  let remaining = [];
  let last = '';
  const refill = () => {
    remaining = shuffleCopy(candidates);
    if (remaining.length > 1 && remaining[0].token === last) {
      remaining.push(remaining.shift());
    }
  };
  let guard = 0;
  while (len < effectiveLimit && guard < 2000) {
    guard += 1;
    if (!remaining.length) refill();
    let idx = 0;
    if (remaining[idx].token === last && remaining.length > 1) idx = 1;
    const item = remaining.splice(idx, 1)[0];
    last = item.token;
    if (parts.length) {
      parts.push(' ');
      len += 1;
    }
    parts.push(item.token);
    len += item.token.length;
  }
  return parts.join('');
}

function generateDrill(lang) {
  return buildDrillText(collectDrillCandidates(lang));
}

function generateText() {
  state.drillFallback = false;
  if (state.mode === 'drill') {
    const drill = generateDrill(state.lang);
    if (drill) return drill;
    state.drillFallback = true;
    return generateWords(state.lang);
  }
  if (state.mode === 'words') return generateWords(state.lang);
  if (state.mode === 'symbols') return generateSymbols(state.lang);
  // mode === 'text'
  if (state.lang === 'en') return pickCodeSnippet();
  return generateSentences();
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

function buildKeyEl(code, width, layout, altCode) {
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

  const labels = getKeyLabels(code, state.lang, layout);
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

function renderKeyboard() {
  const layout = getLayout();
  keyboard.innerHTML = '';
  keyboard.dataset.layout = state.layout;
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
        row.appendChild(buildKeyEl(k.c, k.w || 1, layout, k.alt));
      }
    });
    keyboard.appendChild(row);
  });
  if (keyboardNote) keyboardNote.textContent = layout.note;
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
  map[' '] = { code: 'Space', shift: false, ignoreShift: true };
  map['\n'] = { code: 'Enter', shift: false, ignoreShift: true };
  return map;
}

/* ---------- Отрисовка текста ---------- */

function makeCharSpan(ch, index) {
  const span = document.createElement('span');
  span.className = 'char';
  span.dataset.index = String(index);
  if (ch === ' ') {
    span.classList.add('space');
    span.textContent = ' ';
  } else if (ch === '\n') {
    span.classList.add('newline');
    span.textContent = '↵';
  } else {
    span.textContent = ch;
  }
  return span;
}

function renderText() {
  textDisplay.innerHTML = '';
  let line = document.createElement('div');
  line.className = 'line';

  state.chars.forEach((ch, i) => {
    if (ch === '\n') {
      line.appendChild(makeCharSpan('\n', i));
      textDisplay.appendChild(line);
      line = document.createElement('div');
      line.className = 'line';
    } else {
      line.appendChild(makeCharSpan(ch, i));
    }
  });
  textDisplay.appendChild(line);
  refreshCharStates();
}

function ensureVisible(el) {
  const display = textDisplay;
  const top = el.offsetTop - display.offsetTop;
  const bottom = top + el.offsetHeight;
  if (top < display.scrollTop) {
    display.scrollTop = Math.max(0, top - 10);
  } else if (bottom > display.scrollTop + display.clientHeight) {
    display.scrollTop = bottom - display.clientHeight + 10;
  }
}

function refreshCharStates() {
  const spans = textDisplay.querySelectorAll('.char');
  spans.forEach((el, i) => {
    el.classList.remove('error');
    el.classList.toggle('done', i < state.index);
    el.classList.toggle('current', i === state.index && !state.completed);
  });
  const current = spans[state.index];
  if (current && !state.completed) ensureVisible(current);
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
    coachSub.textContent = 'Нажмите Enter или «Другое задание», чтобы продолжить.';
    return;
  }

  const target = state.chars[state.index];
  if (target === undefined) return;
  const yoAsE = isRuYo(target);
  const info = yoAsE ? { code: 'KeyT', shift: target === 'Ё' } : state.charMap[target];
  if (!info) return;

  const finger = FINGER_BY_CODE[info.code] || 'thumb';
  const f = FINGERS[finger];
  const color = f.color;

  const display = target === ' ' ? 'Пробел' : target === '\n' ? 'Enter' : target;

  coachBadge.style.setProperty('--fc', color);
  coachBadge.style.setProperty('--fc-soft', hexToRgba(color, 0.26));
  coachBadge.style.setProperty('--fc-strong', hexToRgba(color, 0.72));
  coachBadge.style.setProperty('--fc-glow', hexToRgba(color, 0.3));
  coachBadge.classList.toggle('wide', display.length > 1);
  coachChar.textContent = display === 'Enter' ? '↵' : display;
  coachShift.classList.toggle('hidden', !info.shift);
  coachDot.style.setProperty('--fc', color);
  coachFinger.textContent = f.full;

  if (yoAsE) {
    const compactAlt = state.layout === 'compact' ? ' или Esc (совмещена с «ё»)' : '';
    if (info.shift) {
      coachSub.textContent = `«Ё» засчитывается как «Е»: удерживайте Shift и нажмите «е»${compactAlt ? ' или Esc' : ''}`;
    } else {
      coachSub.textContent = `«ё» засчитывается как «е» — можно нажать «е», «ё»${compactAlt}`;
    }
  } else if (info.shift) {
    const side = finger.startsWith('l-') ? 'правой рукой' : 'левой рукой';
    coachSub.textContent = `Удерживайте Shift ${side} и нажмите «${display}»`;
  } else if (target === ' ') {
    coachSub.textContent = 'Пробел — можно нажать большим пальцем любой руки';
  } else if (target === '\n') {
    coachSub.textContent = state.layout === 'mac' ? 'Return (Enter) — правый мизинец' : 'Enter — правый мизинец';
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

/* ---------- Статистика ---------- */

function formatTime(ms) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const m = String(Math.floor(total / 60)).padStart(2, '0');
  const s = String(total % 60).padStart(2, '0');
  return `${m}:${s}`;
}

function updateStats() {
  const now = performance.now();
  const end = state.completed ? state.finishedAt : now;
  const elapsed = state.startedAt ? Math.max(0, end - state.startedAt) : 0;

  // Скорость — в знаках (символах) в минуту; в зачёт идут только верно набранные символы.
  let cpm = 0;
  if (state.startedAt && elapsed > 0) {
    const minMs = state.completed ? 1 : 1200;
    if (elapsed >= minMs) {
      cpm = Math.round(state.correctKeystrokes / (elapsed / 60000));
    }
  }
  if (!Number.isFinite(cpm) || cpm < 0) cpm = 0;

  // Точность — доля символов, набранных без ошибки с первой попытки.
  // Каждая ошибочная позиция считается один раз, сколько бы неверных клавиш
  // ни было нажато, пока курсор ждёт правильную.
  const attempts = state.correctKeystrokes + state.errors;
  const accuracy = attempts > 0
    ? Math.round((state.correctKeystrokes / attempts) * 100)
    : 100;

  const progress = state.chars.length ? state.index / state.chars.length : 0;
  const pct = Math.round(progress * 100);

  cpmEl.textContent = String(cpm);
  accuracyEl.textContent = String(accuracy);
  errorsEl.textContent = String(state.errors);
  errorsEl.classList.toggle('has-errors', state.errors > 0);
  timeEl.textContent = formatTime(elapsed);
  progressFill.style.width = `${(progress * 100).toFixed(1)}%`;
  progressLabel.textContent = `${pct}%`;
  progressTrack.setAttribute('aria-valuenow', String(pct));
}

/* ---------- Таймер ---------- */

function startTimer() {
  stopTimer();
  state.timerId = window.setInterval(() => {
    if (state.startedAt && !state.completed) updateStats();
  }, 200);
}

function stopTimer() {
  if (state.timerId !== null) {
    window.clearInterval(state.timerId);
    state.timerId = null;
  }
}

/* ---------- Проверка нажатия ---------- */

function isRuYo(target) {
  return state.lang === 'ru' && (target === 'ё' || target === 'Ё');
}

function isCorrectKeyEvent(e, target, info) {
  if (target === '\n') return e.code === 'Enter';
  // На русском «ё» засчитывается и при нажатии клавиши «е» (KeyT)
  if (isRuYo(target)) {
    const wantShift = target === 'Ё';
    if (e.key === (wantShift ? 'Е' : 'е')) return true;
    if (e.code === 'KeyT' && e.shiftKey === wantShift) return true;
    // На 60% клавиша Esc совмещена с «ё»/`
    if (state.layout === 'compact' && e.code === 'Escape' && e.shiftKey === wantShift) return true;
  }
  if (!info) return e.key === target;
  if (e.code !== info.code) return false;
  // e.key === target покрывает Caps Lock и нестандартные раскладки
  if (e.key === target) return true;
  if (info.ignoreShift) return true;
  return e.shiftKey === info.shift;
}

function logError(e, target, info) {
  const expectedChar = target === '\n' ? 'Enter' : target === ' ' ? ' ' : target;
  const entry = {
    t: Date.now(),
    lang: state.lang,
    mode: state.mode,
    topic: state.topic,
    pos: state.index,
    expected: expectedChar,
    pressed: e.key === ' ' ? ' ' : e.key,
    pressedCode: e.code || '',
    shift: !!e.shiftKey,
    expectedShift: info ? !!info.shift : false,
    finger: info ? (FINGER_BY_CODE[info.code] || 'thumb') : null,
    pressedFinger: FINGER_BY_CODE[e.code] || null,
    word: wordAt(state.text, state.index),
  };
  state.errorLog.push(entry);
  if (state.errorLog.length > MAX_ERRORLOG) {
    state.errorLog.splice(0, state.errorLog.length - MAX_ERRORLOG);
  }
  saveErrorLog();
  if (statsModal && !statsModal.hidden) renderStatsPanel();
}

function recordLesson() {
  const durationMs = state.startedAt && state.finishedAt ? Math.max(0, state.finishedAt - state.startedAt) : 0;
  const entry = {
    t: Date.now(),
    lang: state.lang,
    mode: state.mode,
    topic: state.topic,
    cpm: Number(cpmEl.textContent) || 0,
    accuracy: Number(accuracyEl.textContent) || 100,
    errors: state.errors,
    chars: state.chars.length,
    durationMs: Math.round(durationMs),
  };
  state.history.push(entry);
  if (state.history.length > MAX_HISTORY) {
    state.history.splice(0, state.history.length - MAX_HISTORY);
  }
  saveHistory();
  if (statsModal && !statsModal.hidden) renderStatsPanel();
}

function handleError(e, target, info, codeKey) {
  if (codeKey) {
    codeKey.classList.remove('wrong');
    void codeKey.offsetWidth;
    codeKey.classList.add('wrong');
    window.clearTimeout(codeKey._wrongTimer);
    codeKey._wrongTimer = window.setTimeout(() => codeKey.classList.remove('wrong'), 430);
  }

  const current = textDisplay.querySelector('.char.current');
  if (current) {
    current.classList.remove('error');
    void current.offsetWidth;
    current.classList.add('error');
    window.clearTimeout(state.errorTimer);
    state.errorTimer = window.setTimeout(() => {
      if (current.isConnected) current.classList.remove('error');
    }, 430);
  }

  const finger = info ? (FINGER_BY_CODE[info.code] || 'thumb') : null;
  const f = finger ? FINGERS[finger] : null;
  const display = target === ' ' ? 'Пробел' : target === '\n' ? 'Enter' : target;

  let msg;
  if (e.key === 'Backspace') {
    msg = `Backspace не нужен: исправления не предусмотрены. Просто нажмите «${display}».`;
  } else if (info && info.shift && e.code === info.code && e.shiftKey !== info.shift) {
    const side = finger && finger.startsWith('l-') ? 'правой рукой' : 'левой рукой';
    msg = `Нужен Shift: удерживайте Shift ${side} и нажмите «${display}».`;
  } else if (info && !info.shift && !info.ignoreShift && e.code === info.code && e.shiftKey) {
    msg = `Shift не нужен: отпустите Shift и нажмите «${display}».`;
  } else if (info) {
    msg = `Ошибка! Нужна клавиша «${display}»${info.shift ? ' с Shift' : ''}${f ? ' — ' + f.full : ''}.`;
  } else {
    msg = 'Ошибка! Попробуйте ещё раз.';
  }

  statusMsg.textContent = msg;
  statusMsg.className = 'status-msg error';
}

/* ---------- Завершение задания ---------- */

function finishLesson() {
  state.completed = true;
  state.finishedAt = performance.now();
  stopTimer();

  refreshCharStates();
  updateStats();
  updateHint();

  typingCard.classList.add('completed');
  const cpm = cpmEl.textContent;
  const acc = accuracyEl.textContent;
  statusMsg.className = 'status-msg success';
  statusMsg.textContent = `Готово! ${cpm} знаков/мин · точность ${acc}% · ошибок: ${state.errors}`;
  recordLesson();
}

/* ---------- Запуск задания ---------- */

function startLesson(keepText) {
  stopTimer();
  window.clearTimeout(state.errorTimer);

  state.completed = false;
  state.startedAt = null;
  state.finishedAt = null;
  state.errors = 0;
  state.correctKeystrokes = 0;
  state.errored = new Set();
  state.index = 0;
  state.timerId = null;
  state.charMap = buildCharMap(state.lang);

  if (!keepText || !state.text) {
    state.text = generateText();
  }
  state.chars = Array.from(state.text);

  writingCleanup();
  lessonTitle.textContent = lessonTitleText(state.lang, state.mode);
  typingCard.classList.remove('completed');
  statusMsg.textContent = '';
  statusMsg.className = 'status-msg';

  if (state.mode === 'drill' && state.drillFallback) {
    statusMsg.textContent = `Пока нет ошибок для языка ${state.lang.toUpperCase()} — наберите пару заданий, и проблемные слова появятся здесь.`;
  }

  renderText();
  updateHint();
  updateStats();
}

function writingCleanup() {
  keyboard.querySelectorAll('.key.wrong, .key.correct-flash, .key.pressed').forEach(el => {
    el.classList.remove('wrong', 'correct-flash', 'pressed');
  });
  if (document.activeElement && typeof document.activeElement.blur === 'function') {
    const ae = document.activeElement;
    if (ae.tagName === 'BUTTON') ae.blur();
  }
}

/* ---------- Нажатия ---------- */

const MODIFIER_KEYS = new Set(['Shift', 'Control', 'Alt', 'Meta', 'CapsLock', 'AltGraph', 'OS', 'Fn']);
const IGNORED_NAV_KEYS = new Set([
  'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End',
  'Insert', 'Delete', 'Escape', 'F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F9', 'F10', 'F11', 'F12',
]);

function onKeyDown(e) {
  if (statsModal && !statsModal.hidden) {
    if (e.key === 'Escape') {
      e.preventDefault();
      closeStats();
    }
    return;
  }

  if (e.ctrlKey || e.metaKey || e.altKey) return;

  const codeKey = findKey(e.code);
  const isModifier = MODIFIER_KEYS.has(e.key);

  if (isModifier) {
    if (codeKey) codeKey.classList.add('pressed');
    return;
  }

  const shouldPrevent = e.key.length === 1 || e.key === 'Enter' || e.key === 'Backspace' ||
    e.key === 'Tab' || e.key === 'Space';
  if (shouldPrevent) e.preventDefault();

  if (e.repeat) return;

  if (codeKey) {
    codeKey.classList.add('pressed');
    window.clearTimeout(codeKey._pressTimer);
    codeKey._pressTimer = window.setTimeout(() => codeKey.classList.remove('pressed'), 220);
  }

  if (state.completed) {
    if (e.key === 'Enter') startLesson(false);
    return;
  }

  const curTarget = state.chars[state.index];
  const compactYo = state.layout === 'compact' && curTarget !== undefined && isRuYo(curTarget) &&
    e.code === 'Escape' && e.key === 'Escape';
  if (IGNORED_NAV_KEYS.has(e.key) && !compactYo) return;

  if (state.startedAt === null) {
    state.startedAt = performance.now();
    startTimer();
  }

  const target = state.chars[state.index];
  const info = state.charMap[target];
  const correct = isCorrectKeyEvent(e, target, info);

  if (correct) {
    state.correctKeystrokes += 1;
    state.index += 1;

    if (codeKey) {
      codeKey.classList.remove('correct-flash');
      void codeKey.offsetWidth;
      codeKey.classList.add('correct-flash');
      window.clearTimeout(codeKey._correctTimer);
      codeKey._correctTimer = window.setTimeout(() => codeKey.classList.remove('correct-flash'), 320);
    }

    statusMsg.textContent = '';
    statusMsg.className = 'status-msg';

    if (state.index >= state.chars.length) {
      finishLesson();
    } else {
      refreshCharStates();
      updateHint();
      updateStats();
    }
  } else {
    if (!state.errored.has(state.index)) {
      state.errored.add(state.index);
      state.errors += 1;
      logError(e, target, info);
    }
    handleError(e, target, info, codeKey);
    updateStats();
  }
}

function onKeyUp(e) {
  const codeKey = findKey(e.code);
  if (codeKey) codeKey.classList.remove('pressed');
}

function clearPressedKeys() {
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

/* ---------- Панель статистики и разбор ошибок ---------- */

function renderStatsPanel() {
  if (!statsBody) return;
  statsBody.innerHTML = '';

  const history = state.history;
  const totalMs = history.reduce((sum, h) => sum + (h.durationMs || 0), 0);
  const bestCpm = history.reduce((max, h) => Math.max(max, h.cpm || 0), 0);
  const avgAcc = history.length
    ? Math.round(history.reduce((sum, h) => sum + (h.accuracy || 0), 0) / history.length)
    : 0;
  const totalErrors = history.reduce((sum, h) => sum + (h.errors || 0), 0);

  /* --- Итоги --- */
  const summary = makeEl('section', 'stats-section');
  summary.appendChild(makeEl('h3', null, 'Итоги'));
  const grid = makeEl('div', 'summary-grid');
  [
    ['Занятий', String(history.length), ''],
    ['Общее время', formatDuration(totalMs), ''],
    ['Лучшая скорость', String(bestCpm), 'зн/мин'],
    ['Средняя точность', String(avgAcc), '%'],
    ['Ошибок всего', String(totalErrors), ''],
  ].forEach(([label, value, unit]) => {
    const card = makeEl('div', 'summary-card');
    card.appendChild(makeEl('span', 's-label', label));
    const val = makeEl('span', 's-value', value);
    if (unit) val.appendChild(makeEl('small', null, unit));
    card.appendChild(val);
    grid.appendChild(card);
  });
  summary.appendChild(grid);
  statsBody.appendChild(summary);

  /* --- Проблемные символы, сочетания и слова --- */
  const problemSection = makeEl('section', 'stats-section');
  problemSection.appendChild(makeEl('h3', null, 'Что прорабатывать: символы, сочетания и слова'));
  let anyProblems = false;
  ['ru', 'en'].forEach(lang => {
    const chars = getProblemChars(lang, 12);
    const tokens = getProblemTokens(lang, 24);
    const bigrams = [...getProblemBigrams(lang).entries()]
      .sort((a, b) => b[1] - a[1]).slice(0, 8).map(([bg, cnt]) => ({ token: bg, count: cnt }));
    if (!chars.length && !tokens.length) return;
    anyProblems = true;
    const group = makeEl('div', 'problem-group');
    group.appendChild(makeEl('span', 'problem-lang', lang.toUpperCase()));
    const body = makeEl('div', 'problem-body');

    const makeChip = (token, count, extraClass, title) => {
      const chip = makeEl('div', `problem-chip${extraClass ? ' ' + extraClass : ''}`);
      chip.title = title;
      chip.appendChild(makeEl('span', 'problem-token', token));
      chip.appendChild(makeEl('span', 'problem-count', `×${count}`));
      return chip;
    };

    const charList = makeEl('div', 'problem-list');
    chars.forEach(rec => {
      const shown = rec.ch === ' ' ? 'Пробел' : rec.ch;
      charList.appendChild(makeChip(shown, rec.count, 'char-chip', `Ошибок на этом символе: ${rec.count}`));
    });
    body.appendChild(charList);

    const wordRow = makeEl('div', 'problem-subrow');
    const wordLabel = makeEl('span', 'problem-sublabel', 'слова и сочетания');
    const wordList = makeEl('div', 'problem-list');
    const seen = new Set();
    bigrams.forEach(rec => {
      if (seen.has(rec.token)) return;
      seen.add(rec.token);
      wordList.appendChild(makeChip(rec.token, rec.count, 'combo-chip', `Ошибок в этом сочетании: ${rec.count}`));
    });
    tokens.forEach(rec => {
      if (seen.has(rec.token)) return;
      seen.add(rec.token);
      wordList.appendChild(makeChip(rec.token, rec.count, null, `Ошибок в этом слове: ${rec.count}`));
    });
    if (wordList.children.length) {
      wordRow.appendChild(wordLabel);
      wordRow.appendChild(wordList);
      body.appendChild(wordRow);
    }
    group.appendChild(body);
    problemSection.appendChild(group);
  });
  if (!anyProblems) {
    problemSection.appendChild(makeEl('p', 'empty-note',
      'Пока нет ошибок. Как только ошибётесь в символе или слове — здесь появится, что именно проработать в режиме «Ошибки».'));
  }
  problemSection.appendChild(makeEl('p', 'empty-note',
    'В режиме «Ошибки» собираются слова и фразы с этими символами и сочетаниями — каждое слово встречается один раз за цикл, без повторов.'));
  statsBody.appendChild(problemSection);

  /* --- Ошибки по пальцам --- */
  const fingerSection = makeEl('section', 'stats-section');
  fingerSection.appendChild(makeEl('h3', null, 'Ошибки по пальцам'));
  const fingerCounts = new Map();
  state.errorLog.forEach(e => {
    if (!e || !e.finger) return;
    fingerCounts.set(e.finger, (fingerCounts.get(e.finger) || 0) + 1);
  });
  if (!fingerCounts.size) {
    fingerSection.appendChild(makeEl('p', 'empty-note', 'Данных пока нет.'));
  } else {
    const rows = makeEl('div', 'finger-rows');
    const maxCount = Math.max(...fingerCounts.values());
    [...fingerCounts.entries()]
      .sort((a, b) => b[1] - a[1])
      .forEach(([finger, count]) => {
        const f = FINGERS[finger] || { color: '#94a3b8', short: finger, full: finger };
        const row = makeEl('div', 'finger-row');
        setFingerVars(row, finger);
        row.title = `${f.full}: ошибок ${count}`;
        row.appendChild(makeEl('span', 'f-dot'));
        row.appendChild(makeEl('span', 'f-name', f.short));
        const track = makeEl('span', 'f-track');
        const fill = makeEl('span', 'f-fill');
        fill.style.width = `${Math.max(6, Math.round((count / maxCount) * 100))}%`;
        track.appendChild(fill);
        row.appendChild(track);
        row.appendChild(makeEl('span', 'f-count', String(count)));
        rows.appendChild(row);
      });
    fingerSection.appendChild(rows);
  }
  statsBody.appendChild(fingerSection);

  /* --- История занятий --- */
  const historySection = makeEl('section', 'stats-section');
  historySection.appendChild(makeEl('h3', null, 'Последние занятия'));
  if (!history.length) {
    historySection.appendChild(makeEl('p', 'empty-note', 'Завершите хотя бы одно задание — оно появится здесь.'));
  } else {
    const wrap = makeEl('div', 'table-wrap');
    const table = makeEl('table', 'history-table');
    const thead = document.createElement('thead');
    const headRow = document.createElement('tr');
    ['Когда', 'Язык', 'Режим', 'Время', 'Скорость', 'Точность', 'Ошибки'].forEach((title, i) => {
      const th = makeEl('th', i >= 3 ? 'num' : null, title);
      headRow.appendChild(th);
    });
    thead.appendChild(headRow);
    table.appendChild(thead);
    const tbody = document.createElement('tbody');
    history.slice().reverse().slice(0, 15).forEach(h => {
      const tr = document.createElement('tr');
      tr.appendChild(makeEl('td', 'muted', formatDateTime(h.t)));
      tr.appendChild(makeEl('td', null, (h.lang || '').toUpperCase()));
      const topicSuffix = h.topic && (h.mode === 'text' || h.mode === 'words')
        ? ` · ${topicLabel(h.topic, h.lang || 'ru')}` : '';
      tr.appendChild(makeEl('td', null, `${modeName(h.mode, h.lang)}${topicSuffix}`));
      tr.appendChild(makeEl('td', 'num', formatDuration(h.durationMs)));
      tr.appendChild(makeEl('td', 'num', `${h.cpm || 0} зн/мин`));
      tr.appendChild(makeEl('td', 'num', `${h.accuracy || 0}%`));
      tr.appendChild(makeEl('td', `num${(h.errors || 0) > 0 ? ' err-nonzero' : ''}`, String(h.errors || 0)));
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    wrap.appendChild(table);
    historySection.appendChild(wrap);
  }
  statsBody.appendChild(historySection);

  /* --- Журнал ошибок --- */
  const logSection = makeEl('section', 'stats-section');
  logSection.appendChild(makeEl('h3', null, 'Журнал ошибок'));
  const recentErrors = state.errorLog.slice().reverse().slice(0, 30);
  if (!recentErrors.length) {
    logSection.appendChild(makeEl('p', 'empty-note', 'Журнал пуст — ни одной ошибки. Отличный результат!'));
  } else {
    const list = makeEl('div', 'error-log');
    recentErrors.forEach(e => {
      const row = makeEl('div', 'error-row');
      const exp = makeEl('span');
      exp.appendChild(makeEl('span', 'err-detail', 'нужна '));
      exp.appendChild(makeEl('span', 'err-expected', `«${displayChar(e.expected)}»`));
      row.appendChild(exp);
      row.appendChild(makeEl('span', 'err-detail', 'нажата'));
      row.appendChild(makeEl('span', 'err-pressed', `«${displayChar(e.pressed)}»`));
      if (e.finger && FINGERS[e.finger]) {
        row.appendChild(makeEl('span', 'err-detail', `· нужен ${FINGERS[e.finger].full}`));
      }
      if (e.pressedFinger && e.pressedFinger !== e.finger && FINGERS[e.pressedFinger]) {
        row.appendChild(makeEl('span', 'err-detail', `· нажат ${FINGERS[e.pressedFinger].full}`));
      }
      row.appendChild(makeEl('span', 'err-meta',
        `${(e.lang || '').toUpperCase()} · ${modeName(e.mode, e.lang)} · ${formatClock(e.t)}`));
      list.appendChild(row);
    });
    logSection.appendChild(list);
  }
  statsBody.appendChild(logSection);
}

function openStats() {
  if (!statsModal) return;
  statsModal.hidden = false;
  renderStatsPanel();
}

function closeStats() {
  if (!statsModal) return;
  statsModal.hidden = true;
  if (document.activeElement && typeof document.activeElement.blur === 'function') {
    document.activeElement.blur();
  }
}

function clearStats() {
  state.history = [];
  state.errorLog = [];
  saveHistory();
  saveErrorLog();
  renderStatsPanel();
}

function startDrillFromStats() {
  closeStats();
  if (!collectDrillCandidates(state.lang).length) {
    // Переключаемся на язык, где есть ошибки (самый свежий по журналу)
    let bestLang = null;
    let bestTime = -1;
    state.errorLog.forEach(e => {
      if (e && e.lang && (e.t || 0) >= bestTime) {
        bestTime = e.t || 0;
        bestLang = e.lang;
      }
    });
    if (bestLang && bestLang !== state.lang) setLang(bestLang);
  }
  setMode('drill');
  startLesson(false);
}

/* ---------- Переключатели ---------- */

function textModeName(lang) {
  if (lang === 'ru') return 'Текст';
  const code = state.topic === 'dev' ? EN_CODE_SNIPPETS : topicCode(state.topic);
  return code.length ? 'Код' : 'Текст';
}

function lessonTitleText(lang, mode) {
  const topic = topicLabel(state.topic, lang);
  if (mode === 'text') {
    const base = textModeName(lang);
    return topic ? `${base} · ${topic}` : base;
  }
  if (mode === 'words') {
    const base = MODE_TITLES[lang].words;
    return topic ? `${base} · ${topic}` : base;
  }
  return MODE_TITLES[lang][mode] || mode;
}

function updateModeLabels() {
  const textModeBtn = modeSwitch.querySelector('button[data-mode="text"]');
  if (textModeBtn) textModeBtn.textContent = textModeName(state.lang);
}

function buildTopicSwitch() {
  if (!topicSwitch) return;
  topicSwitch.innerHTML = '';
  topicList().forEach(t => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.dataset.topic = t.id;
    btn.textContent = t[state.lang] || t.ru;
    btn.classList.toggle('active', t.id === state.topic);
    btn.addEventListener('click', () => {
      if (t.id === state.topic) return;
      setTopic(t.id);
      startLesson(false);
      btn.blur();
    });
    topicSwitch.appendChild(btn);
  });
}

function updateTopicLabels() {
  if (topicSwitch) {
    topicSwitch.querySelectorAll('button[data-topic]').forEach(btn => {
      const t = topicList().find(x => x.id === btn.dataset.topic);
      if (t) btn.textContent = t[state.lang] || t.ru;
    });
  }
  if (topicLabelEl) topicLabelEl.textContent = state.lang === 'ru' ? 'Тема' : 'Topic';
}

function initTopic() {
  let saved = null;
  try {
    saved = window.localStorage.getItem(TOPIC_KEY);
  } catch (_) {
    saved = null;
  }
  if (saved && topicList().some(t => t.id === saved)) state.topic = saved;
  buildTopicSwitch();
  updateTopicLabels();
}

function setTopic(topic) {
  if (!topicList().some(t => t.id === topic) || topic === state.topic) return;
  state.topic = topic;
  if (topicSwitch) {
    topicSwitch.querySelectorAll('button[data-topic]').forEach(b => {
      b.classList.toggle('active', b.dataset.topic === topic);
    });
  }
  try {
    window.localStorage.setItem(TOPIC_KEY, topic);
  } catch (_) {
    /* localStorage может быть недоступен на file:// */
  }
  updateTopicLabels();
  updateModeLabels();
}

function setLang(lang) {
  if (lang === state.lang) return;
  state.lang = lang;
  langSwitch.querySelectorAll('button[data-lang]').forEach(b => {
    b.classList.toggle('active', b.dataset.lang === lang);
  });
  updateModeLabels();
  updateTopicLabels();
  renderKeyboard();
}

function initLayout() {
  let saved = null;
  try {
    saved = window.localStorage.getItem(LAYOUT_KEY);
  } catch (_) {
    saved = null;
  }
  if (saved && KEYBOARD_LAYOUTS[saved]) state.layout = saved;
  if (layoutSwitch) {
    layoutSwitch.querySelectorAll('button[data-layout]').forEach(b => {
      b.classList.toggle('active', b.dataset.layout === state.layout);
    });
  }
}

function setLayout(layout) {
  if (!KEYBOARD_LAYOUTS[layout] || layout === state.layout) return;
  state.layout = layout;
  if (layoutSwitch) {
    layoutSwitch.querySelectorAll('button[data-layout]').forEach(b => {
      b.classList.toggle('active', b.dataset.layout === layout);
    });
  }
  try {
    window.localStorage.setItem(LAYOUT_KEY, layout);
  } catch (_) {
    /* localStorage может быть недоступен на file:// */
  }
  renderKeyboard();
  updateHint();
}

function setMode(mode) {
  if (mode === state.mode) return;
  state.mode = mode;
  modeSwitch.querySelectorAll('button[data-mode]').forEach(b => {
    b.classList.toggle('active', b.dataset.mode === mode);
  });
}

function bindControls() {
  langSwitch.querySelectorAll('button[data-lang]').forEach(btn => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.lang;
      if (lang === state.lang) return;
      setLang(lang);
      startLesson(false);
      btn.blur();
    });
  });

  modeSwitch.querySelectorAll('button[data-mode]').forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.mode;
      if (mode === state.mode) return;
      setMode(mode);
      startLesson(false);
      btn.blur();
    });
  });

  if (layoutSwitch) {
    layoutSwitch.querySelectorAll('button[data-layout]').forEach(btn => {
      btn.addEventListener('click', () => {
        setLayout(btn.dataset.layout);
        btn.blur();
      });
    });
  }

  restartBtn.addEventListener('click', () => {
    startLesson(true);
    restartBtn.blur();
  });

  nextBtn.addEventListener('click', () => {
    startLesson(false);
    nextBtn.blur();
  });

  themeToggle.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try {
      window.localStorage.setItem('thinktype-theme', next);
    } catch (_) {
      /* localStorage can be unavailable on file:// */
    }
    themeToggle.blur();
  });

  if (statsToggle) {
    statsToggle.addEventListener('click', () => {
      openStats();
      statsToggle.blur();
    });
  }
  if (statsClose) statsClose.addEventListener('click', closeStats);
  if (statsModal) {
    statsModal.addEventListener('click', e => {
      if (e.target === statsModal) closeStats();
    });
  }
  if (clearStatsBtn) {
    clearStatsBtn.addEventListener('click', () => {
      clearStats();
      clearStatsBtn.blur();
    });
  }
  if (drillFromStatsBtn) {
    drillFromStatsBtn.addEventListener('click', () => {
      startDrillFromStats();
    });
  }
}

/* ---------- Старт ---------- */

function init() {
  initTheme();
  loadStoredData();
  initLayout();
  initTopic();
  if (statsModal) statsModal.hidden = true;
  buildHands();
  buildLegend();
  updateModeLabels();
  renderKeyboard();
  bindControls();

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', clearPressedKeys);

  startLesson(false);
}

init();
