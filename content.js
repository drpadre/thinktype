/* ThinkType — локальная генерация псевдослов */
'use strict';

(() => {
  // Основа моделей — слова из прежних словарей и предложений ThinkType.
  // Разговорные формы весят больше, редкие сочетания дополнены вручную.
  const DATA = {
    ru: {
      words: `
        а абзац абстрагирование абстрактные абстрактный абстракции абстракция автобус автозагрузка
        автозагрузчик автоматически автоочистка агент агента агенту агрегат агрегатная агрегатных агрегаты
        агрегация адаптер адрес адресов аккуратно активируют актёром алгоритм альтернативу анализ анализа
        анализировать анимация аннотации аннотация аптека аптеку аргумент аргументами аргументы архитектура
        асинхронная асинхронность ассоциативный атрибут атрибуты аутентификация база базе базой базу базы
        байт байткод байты балансировка беды без безопасно безопасность безопасный береги берут берёза
        бесконечны библиотека библиотеку билет билеты ближайшая ближайшего близко блок блока блокировать
        блокировка блокировки блокировок блоком бобр больше больших большое большой большую будет будешь
        будто булево буфер буфера буферизация бывает быстрее быть в важная важнее вайбкодинг вакуум валидатор
        валидация вариант вариантам вариантами вариантов ввод ввода веб вебхук ведомые вектор версии версий
        версия версиями версиях весна ветвление ветер вечер вечера вечером вещь взаимоблокировка взъерошить
        взял видел видимости видимость виноватого виртуализация виртуальное виртуальный включается включение
        вкусно владелец владельца владение владением владеть вложенность вложенный вложенных вместе внедрение
        внедрения внешнего внешние внешний внимание внутри во вода воды возврат возврата возвращаемое
        возвращаемых возвращает возвращать возможно возникает возникают вопрос вопроса вопросительного
        воскресенье воспроизводилась восстановление восстановлением врач времена времени временно временный
        время врёт все всем всемирному вслепую вставка вставке вставки вставлять вставь встретимся встреча
        встроенный всё вторичный второе входа вхождения вчера вчерашняя въезд выбери выбирать выбор выборка
        выборки выборку вывод вывода выводит выдаёт вызов вызывает вызываться вызывающему выключи выполнение
        выполнении выполнения выполняет выполняется выражается выражение выражению выражения выручил
        выспаться выхода выходит выходной выходные выходных вычисленного вычисляет вычислять вьюга
        галлюцинации гарантирует где генератор генераторное генерация генерируемый гипертекст гипотеза
        гистограмма глобальное глубине говорить гонка гонки город городу горячо гость готов готовить
        готовности готовое готовый готовых графический грозу группам группировать группировка группировки
        гулять давай давно даже дай дальше данные данным данными данных дат даты даёт дверь движка движок
        двоичного двоичный двойному двух декоратор делает делать делают делегирование день дерева дерево
        десериализация деструктор десятью дешевле диаграмма диалог диапазон диапазона диапазонов диапазону
        динамический директива диспетчер дифф длинный длины для до добавлением добавляет добавляй добавляют
        добейся доброе доверяй договорились дождь доказывает докстрока документ документа документам
        документация документирование документируйте долго долговечность должен должна должно доллара дольше
        домен домой дополнение допускает допустим допущения дорога дороге доступ доступны друг других другое
        дубликат дублирование дёшев его еда единого если есть ещё её же жизни жизнь жить журнал жёлудь
        жёрдочка за забирает забудь забыл зависимостей зависимости зависимость зависимостями зависит завтра
        завтрак заголовка заголовки заголовок заготовка загружает загрузки задавай задача задачу задают
        задаёт задаётся заехать заимствование заимствований заимствованный заимствовать зайду закажем заказ
        закрывает закрыт замедляет заменили замените замену заменяет заменяют заменён заметка заметках
        замыкание замыкания заново занят записи запись запрещает запрос запроса запросами запросов запросы
        запуск запуска запускает запускается запускал запускать запусти запустить застряла зафиксируй
        захватывать зачем защита защищает звонок здесь здорово зелёным зима знаешь знака значение значением
        значении значений значению значения зонт и игнорируйте идеальный идемпотентную идентификатор
        идентификация идея из избавляет избыточность извини изменение изменений изменения изменить изменяемая
        изменяемости изменяемость изменяемый изменяемым изменяемыми изменённые изолирует изоляции изоляция
        изъян или имеет имени именованные импорт импорта имя имён иначе индекс индекса индексация индексе
        индексирование индексированным индексировать индексом индексы инкапсуляция инструмент интеграция
        интервал интересно интерполяция интерпретатор интерфейс интерфейсы исключение исключения исполняемый
        использовать использует используют исправление исправь историю источника итеративный итератор
        итерации итерационный итерация их ищет ищут к кавычка каждая каждое каждому кажется как камилятор
        канал каналы кардинальность карта кафе качество квартира кеш кино клавиша класс класса классов классы
        кластер кластерном кластерный клиент клиентов клонирование ключ ключа ключами ключевое ключевым
        ключей ключи ключом ключу клён книга кнопка когда код кода кодировка кодировки кодом коду коллекции
        коллекцию коллекция команда командой команды комбинаций комментариев комментарии комментарий коммит
        коммите коммитом коммиты компилировать компилятор компилятора компоновка конвейер конечно
        конкатенацией конкатенация конкретика конкурентность консистентность консоль константа конструктор
        контейнер контекст контекста контекстный контекстным контракт контроллер конфигурация
        конфигурирование конца концепт концепция копирование копирования копировать копируй копируются копию
        копия коридоре короткая коротким короткое кортеж кортежи который кофе крайних красиво крейт кресло
        криптография критерий куда купи куплю куртка куртку кухне кухня куча куче кэш кэша лаконично левого
        левой левый легко легче лежит лекарство лекарством лениво ленивый лето летом лету либо лимит лимон
        лимоном ловит ловят логи логика логирование логов ложном ложь локализация локальной ломать лучше
        лучший любой любую любые людей лямбда магазин магические магия макрос маленькая маленькие мало малым
        мама маме манифеста маршрут маршрутизатор массив массива массивам массивы массовой масштабирование
        машина медленнее медленно между межъярусный мемоизация менеджер менеджером меня менять места месте
        местное место метаданные метакласс метод методы метро мешает миграция минуту мне много
        многоверсионность многопоточность множества множество могут модели модель модификатор модуле модули
        модуль модуля может можно молоко молча момент момента мониторинг монолит мост мосту мудрёное музей
        музею музыка мусора мы мёртвые на набережной набор набросок наверное наверх наводка нагрузку над
        надень надо надёжного надёжной назвать называется называют накладных наличие напиток напишет нарезать
        наследник наследование наследуется наследуют настроек настроение настройка настройки начала начало
        начинается начинают начни не неверной него неделя незнакомый неизменяема неизменяемого неизменяемость
        неизменяемый нейронка нельзя немного необъятный необязательного неочевидные неправильный
        непредсказуемым непрерывный непустой несколько неудобна нить них ничего но новую новый новых
        нормализация нравится нужен нужно нужны нужным нулевой нуля нумерации нумерует о об оба обед обеда
        обещание обещают области область обновление обновлении обновления обновляется обновлять обобщение
        обобщённые обозначают обрабатывать обработка обработчик образцу обратимой обратная обращаться обсудим
        общаются общее общий общим общих общую объединение объединения объединять объект объекта объектом
        объехать объявление объявления объявляется объявлять объявляют объяснение объяснения объяснит
        объяснить объясняет объём обычная обычно обязан обязательно обёртка овощи ограничение ограничения
        ограничено ограничивают одежда один одинаковых одна одним одного одной одном одному однопоточный одну
        ожидаемого ожидание означает окна окно оконная оконные окружение он она оператор операций операцию
        операция описание описывает описывают опиши опоздаю определять оптимизатор оптимизация
        оптимизированной оптимизировать опыт организуют оркестрация освобождается освобождение осень основы
        особого оставил останавливается остановка остановки осторожно от ответ ответа ответственность
        отвечает отвечать отделить отдельном отдельным отдых отказоустойчивость откат отката откати откатить
        откатов откатывать отключить открывают открывающего открывающий отладка отладке отладки отладочном
        отладчик отличается отлично отменяет отправки отправляет отправь отпуск отрицательный отступ
        отступами отступы отсутствие отъезд очевидные очень очередь очистка очистки ошибаться ошибка ошибками
        ошибке ошибки ошибку ошибок падать пакет пакета пакетов пакеты памяти память папа папок параметр парк
        пароль пароля пары пасту паттерн патч первая первичного первичному первичный первичным первой первый
        перебирает перебор перебора перегрузка перед передай передают передаёт перезвонить переиспользование
        переменная переменной переменные переместить перемещать перемещение переписывай пересборки пересказ
        переформулировать перехвата перечисление перечисления перечислить перешла персистентность печати
        печенье пиковую писать письмо пить пицца пиццу пишите пишут план плана плейсхолдер плюсом по побочный
        поведение повтор повторить повторного повторное повторяй погода под подавить подарок подготовленные
        подготовленный поддерживает поддерживать подзапрос подключают подключение подключений подожди
        подскажи подсказать подсказка подставляют подсчёта подтверждать подтверждение подтверждения
        подтверждённую подтверждённые подход подходит подчёркивание подчёркиваний подчёркивания подъезд
        подъём поедем поезд пожалуйста пожелание позволяет позвони поздно позже поиск поиска пойти пока
        покажет показывает показывать показывают покрывающий покупка полезный полиморфизм полиморфный полная
        полнотекстовый получилось пользователь пользовательский пользователя пользы поменять помогает
        помогают помощник помощь понедельник понедельника понравилась понятное понятной понятный понятным
        понятными попробовать попроси порядка порядок после последовательности последовательность посмотри
        посмотрим посуда поток потока потоками потоки потом похож почему почти пошагово появились появилось
        пояс поясом права правилами правило правилу правильной правит правка правку праздник практика
        превращает предел предикат предлагает предложит предок предположения предпочтение предсказуем
        представление предупреждений предупреждения прежде преждевременная преобразование преобразования
        прерывает префикс префикса при приватные приватный приведение привет приглашение приготовить приду
        приеду применяет пример примеры примесь принимает приоритет присваивании присваивания причине пробка
        пробки пробрасывает проверка проверки проверку проверь проверяемые проверяет проверяется проверяй
        проверять проверяют проверяются программирования прогулка продукты проект проекта производительность
        пройти прокси промпт промптить проси просила просит просить простой пространства пространство простые
        простыми просят протокол прототип прототипный прототипы профилировщик процент процесс прочитает
        прочитайте прошлый прошёл публичный пул пунктах пустое пустота пустым пусть путь путях пью пятница
        работа работает работают работой работы равенства равенство равенству равносильна раз разбей
        разбирает развёртывание разговор разделения различает размер размером разметка размещают разного
        разных разрешает разрешай разъярить разъяснение разъём ранжирование рано распаковка распаковки
        расписанию распределённый расслышал расходов расширение расширения расширяемый реактивный реализация
        реализовать реализует ревью регистра регрессия регулярное режим режиме резервная резервную результат
        результата результаты рекурсивный рекурсии рекурсия репликации репликация репозитории репозиторий
        ресторан ресурса рефакторинг рецепт решение решений решения решил риск рисков ровно родителем
        родителя родные ругани ручеёк ручных рынок рядом с сад сам самого самой сборка сборки сборку сборщик
        сборщика сборщиком сбрасывать сбруя свет своего своими свой свойств свойства свойство своя связь
        свёкла сгенерированный сгенерировать сглаживает сгруппированные сделай себя сегодня секционирование
        селективность семь семья сервер сервера серверу серверы сериализация сериализуемый сессия сестра
        сжатие сжимать сигнатура сильный символ символов символы синтаксис синтаксиса синхронный системе
        системного скобка скобками скользко сколько скопировать скорее скоро скорости скриншот скрипт скрипта
        скрывать скрытие скрыты скрыть слайс следующего следующее слишком слияние слияния слова словами
        словари словарь слово словом сложнее сложность сломала служебную случаев случай случайное слушать
        смешивай смешно сначала снег снижает снимают снимок снова со собирает собирается собирать собрание
        событие событийный согласованно согласованность согласовать содержит соединение соединений соединения
        соединяет соединять соединяют созвонимся созвониться создавать создания создают создаёт сократить
        солнце соль сообщает сообщение сопоставление сопоставления сопоставляет сопрограмма сортировать
        сортировка сортировки сортирует составной состояние сохранение сохранения сохраняет сохраняют спалось
        спасают спасибо спецификация списка списки списком список списочное спокойной спорт спрашивать спроси
        спросить спрятанной сравнение сравнений сравнения сравнивается сравнивать сравнить сразу срез срезом
        ссылается ссылаться ссылка ссылке ссылку ссылок стабильность ставка стакан стандартный станет станция
        старую старые старых статистика статистики статистику статический статическим стек стемминг стемминга
        стиле стилем стиль стирает стоит стол столбец столбца столбце столбцом столбцу столбцы страниц
        страница стрелочные строгий строгого строгое строится строк строка строкам строки строковый строку
        структура структуры стул суббота субботу субд суммирует суп суперглобальные суть существующий
        сущность сформулируй схема схему схлопывания сценарий счастливый считает считать считают счётчик
        счётчика съедобный съезд съел съёжился съёмка съёмный таблиц таблица таблице таблицу таблицы
        табличный таймаут так там твой тебя тег тега тегов текст текста текстовое текущего текущий тела
        телефон тем тепло терминала теряет тест теста тестами тесте тестирование тестировать тесты тетрадь
        техзадание тип типа типах типизация типов типу типы тихий товарищ токен токенизация токены только том
        тот точечную точка точкой точнее трамвай транзакции транзакций транзакцию транзакция трансляция
        трассировка требование требованием требует требуют тревога трейт трейты три триггер триггера триггеры
        трудно трёх трёхъярусный ты у уведомление уверенно удаление удалении удаления удаляет удалять удачный
        удачу удивляет удобен уже ужин указатели указатель улица улице улыбка умные умный умолчанию
        уникальность уникальные уникальный уникальным упаковка упорядоченная упорядоченный упорядоченных
        управляет управляют упреждающей упрощает уровень уровни ускоряет условие условием условий условию
        условно успех устал усталый установкой устаревшие устаревший утверждение утверждений утечка утилита
        уточнение уточни уточнить уточняй уточняют утро утром участок учебник учёта учётом фазан файл файла
        файлов файловая файлом файлы факел факты фиксирует филин фильм фильтр фильтра фильтрации фильтрация
        фильтровать фильтрует флаг флейта флюгер фонарь фоновая форма формат формата форматирование
        форматировать форматные формулировка формулировок форточка фрагмент фрегат фреймворк функцией функции
        функций функциональный функцию функция хитрых хлеб холодно хорошая хорошее хороший хороших хорошо
        хотел хранения хранилище хранит хранить хранят хэш цапля цветы цедра целиком целостность цель центр
        центра цепочка цех цикада цикл циклический циклы цитрус цокот чай часовой часовым частей части
        частичный часто частые частью часы чат человек человека человеком чем через черновик черты чечётка
        чиж числа число числом читаемость читает читается читать читают чтение чтения что чтобы чудесно
        шаблон шаблона шаблоне шаблонизатор шаблонный шаг шага шагам шаги шифрование школа шлюз шум шёлк
        шёпот щавель щепка щетина щука щёголь щёлка щёлочь щётка экватор экземпляр экономит экономичнее экран
        экранирование экранирования эксперимент элемент элемента элементов элементу элементы эмаль эмулятор
        эргономика эскиз эстафета эта этаж эталон этим это этого этой этом этот этюд эхо юг юла юнит юность
        юркий я яблоко является являются явная явно явного явной ядро язык языка языке ярус ясного ясности
        ячейка ящерица
      `,
      common: `
        а автобус адрес актёром аптека аптеку билет билеты ближайшая близко больше большое большой будешь в
        важная весна ветер вечер вечера вечером взял видел вкусно вместе внимание вода вопрос воскресенье
        врач встретимся встреча всё вчера вчерашняя выключи выручил выспаться выходной выходные выходных где
        город городу горячо гость готов готовить готовый грозу гулять давай давно дверь день до доброе
        договорились дождь долго домой дорога дороге друг еда же за забудь забыл завтра завтрак заехать зайду
        закажем заказ занят звонок здесь здорово зима знаешь зонт и извини или интересно к кажется как кафе
        квартира кино ключи книга конечно коридоре кофе красиво кресло куда купи куплю куртка куртку кухне
        кухня легко лекарство лекарством лето летом лимон лимоном магазин мама маме машина медленно меня
        места месте метро минуту мне молоко мост мосту музей музею музыка мы на набережной наверное надень
        надо называется напиток настроение начало не неделя немного новый нравится нужно обед обеда обещание
        обещают обсудим обязательно овощи одежда окна окно она опоздаю осень оставил остановка осторожно
        ответ отдых отлично отправки отправь отпуск очень папа парк пасту первой передай перезвонить письмо
        пить пицца пиццу по погода подарок подожди подскажи поедем поезд пожалуйста позвони поздно покупка
        получилось помощь понедельник понедельника понравилась попробовать после посмотри посмотрим посуда
        почти праздник привет приглашение приготовить приду приеду пробка пробки прогулка продукты пройти
        просила просить прошлый прошёл путь пью пятница работа работы раз разговор рано расслышал ресторан
        рецепт решил родные рынок с сад свет сегодня семь семья сестра сильный скользко сколько скорее скоро
        слова слушать смешно снег снова собрание созвонимся созвониться солнце соль спалось спасибо спокойной
        спорт стакан станция стоит стол стул суббота субботу суп счастливый считать твой тебя телефон тепло
        тетрадь товарищ том трамвай тревога трудно ты у уже ужин улица улице улыбка устал усталый утро утром
        учебник фильм хлеб холодно хороших хорошо хотел цветы центр центра чай часы человек читать что
        чудесно школа шум экран эта этаж этим это этот юг я яблоко язык
      `,
    },
    en: {
      words: `
        a aborts absent abstract abstraction acceptance access accuracy action activate actor adapt adapter
        add added address addresses adds adjust advice after again against agent agentic aggregate agreement
        airport algorithm alias all allocation allow allows almost along alter alternative always am
        ambiguity an analyze and anger animal annotation annotations another answer answers any apartment
        append apple applies approach approval arc architecture are argument arguments around arrange array
        arrays arrive arrived arrow artifact as ask asked asking asks assert assertion assertions assignment
        assigns assistant associative assumption assumptions async at attempt attribute attributes
        authenticate authentication authorization authorize autocommit autoincrement autoload autoloader
        automatically automation autonomy autovacuum autumn available await away awkward axiom b back backend
        background backslash backup bad bag bakery balancing balcony bank baseline basket batch be beach
        beats beautiful bedroom before begins behavior bench benchmark benchmarking best bet better between
        bicycle big bigint binary binding birthday blame blanket blindly blizzard block blocks boilerplate
        book bookshop bool boolean borrow borrower borrowing both bottle bound box boxer brace bracket
        brainstorm branching bread break breakfast breeze bridge brin broke brother browse btree budget
        buffer buffers bug bugfix bugs build building builds built bulk bullets bundle bus butter buy buzz by
        bytecode bytes cache caching cafe cake call callable callback called caller camera can candle cannot
        capability caps capture car cardinality careful cargo carpet carrot carry case cases cash cast
        casting catch catches caught cell center certainty chained chaining chair change changed changelog
        changes changing channel channels character characters charset chat cheap cheaper check checked
        checklist checkpoint checks checksum cheese chicken child chocolate choice chose chunk cinema city
        clarification clarify clarity class classification clean cleanup clear cleared clever client clients
        clock closes closure closures clothes cloud cluster clustered coalesce coax code codebase codegen
        coffee cold collapsing collation collection colon column columns combinations come coming comma
        command commands comment comments commit commits committed common compare compares comparison
        comparisons compilation compile compiler completion complex complexity compose composer composite
        composition comprehension compress compression computed computes concat concatenation concise
        concurrency concurrent condition conditional conditions confidence config configuration confirmation
        confirmed conflict connection consistency consistently console const constant constraint constraints
        construct constructor container context contextual contiguous continuation contract control
        controller convention conversation conversion cook cookie copied copy copying coroutine correction
        correctness could count counts coupling cousin covering covers crate create credentials criteria
        criterion cryptography cte ctes cup cursor curtain customer daemon dashboard data database dataclass
        dataclasses datetime daughter day dead deadlock debug debugger debugging decided decimal decision
        decisions declaration declare declared decoding decorator decorators decoupling decrypt deep def
        default define defined definition delegation delete delivery demand demonstration dependencies
        dependency depends deploy deployment deprecation derive describe describes description
        deserialization destruction destructor destructure destructuring detail detect deterministic
        deviation diagnose diagnostics dict dictionaries dictionary did diff different dinner directive
        directory disabled discussion dispatcher distribution do docblock docstring docstrings doctor
        document documentation does dollar domain done door dot double down download dozen draft driver
        drizzle drop dump dunder duplicate duplication durable duration early easier easy echo edge edit
        efficiency effort egg element elements elevator elif else email emptiness empty encode encoding
        encrypt encryption end endpoint engine entry enum enumerate enumeration enums environment eq equality
        erases error errors escape escapes evaluation evening every everyone everything exact exactly example
        examples exception exceptions excite excludes execution exert existing expand expectation explain
        explains explanation explicit explicitly exploration expression extend extends extension extensions
        extern extraction facts fail failure false family faster father favourite features feedback festival
        fetching few file files filesort filter filtering filters fine fires first fix fjord float floating
        flow flower fluff fly followup food for forbids foreach foreign forest forget fork form format
        formatted formatting fox fragment framework freed freeze friday friend from front frontend fruit full
        fulltext function functionality functions funny fuzz gain galaxy garbage garden gaze generate
        generated generating generation generator generators generic generics gift gin gist give gives glass
        global go goal goes good got graceful grandmother grants grape graph great green group grouping
        groups guard guest guidance guideline hair hall hallucination hallucinations hallway handle handler
        handles handling handy happens happy hard harder hardware has hash hashing hat have having haze head
        header healthy heap heart hello help helped helps hidden hide hierarchy highlighting hint history
        hoax hold holds holiday home hospital hosting hot hotel hour house how html htmlspecialchars human
        hungry husband hydration hypothesis i idea idempotency idempotent identifier if ignore immutability
        immutable impl implement implementation implements import important imports improvement in include
        increment indent indentation index indexed indexes indexing inherit inheritance initialization
        injection inline innodb input insert inserted insertion inside inspection installation installing
        installs instance instant instead instruction int integer integration integrity intent interface
        interpolation interpret interpretation interpreter interrupt interval into invitation is isolates
        isolation it items iterable iterate iterates iteration iterator iterators itertools its itself jacket
        jagged jam jasmine jazz jewel jig jigsaw jingle join joining joins joint joke jolt journal journey
        joyful json jsonb judge juggle juice junction junior juniper keep keeps kernel key keys keyword
        kitchen knife know lambda lamp language large last late latency laugh launch layout lazy leak left
        leftmost legacy lemon len length let lets letter level levels library lies lifetime light like liked
        limit limitation limits lines linking linting list listing lists literal little live lizard load
        loading loads local localization locally lock locking log logger logging logic logs long longer looks
        lookup lookups loop loses loud low luck lunch lynx machine macro magazine magic maintaining
        maintenance make makes manage manager manual many map mapping mark market markup marshalling match
        matches matching matrix may maybe maze mb me meal means meat mechanism medicine meet meeting memory
        merging message metadata method methods metrics metro migrate migration milk minute mirror mismatch
        missing mix mixer mocking mod mode model modification modular module modules monday money monitoring
        month more morning mother mountain mounting move moved movie much multithreading multiversion museum
        music mut mutability mutable mutation mvcc my myisam name named names namespace namespaces navigation
        near nearest neck need needed needs negative neighbor neighbour nested nesting never new newer
        newspaper next nextval nice night no noise non none noon nose not notation notebook notes nothing
        notification notify notion null nullability nullable number numbers object objects observation
        observe obvious ocean of off office offline offset often oil old on once one ones onion online only
        onyx opcode opening operand operation operator optimization optimize optimized optimizer option
        options or orange orchestration order ordered ordering other out outcome outline outlive output
        outside over overflow overhead override own owner ownership oxygen package packet page paginate
        pagination paint pairs panic paper paragraph parallelism parameter parent park parse parser parsing
        part partial partition partitions parts party pass passenger passing password pasta paste patch path
        patient pattern pay payload pdo peace pen pencil people pepper per percent perfect performance
        permission persistence pg pharmacy phone photo php phpinfo piano pick picture piece pillow pip
        pipeline pixel pizza place placeholder plan planning plate platform please pocket poem point pointer
        pointers police polling polymorphism pool pooling portability postgresql potato precision predicate
        prediction preference prefetch prefix premature prepared preprocessing present pretty prevents price
        primary print println priority private probability probe problem procedure process processing produce
        profiler profiling program project promise prompt propagation properties property proposal protect
        protected protocol prototype proves provider provisioning public publish publishing purge put python
        quail quaint quake quartz quay queen quench queries query quest question questions queue quiet quill
        quilt quince quit quiver quiz quota quote race races radio rain raise range ranking razor rc read
        reading readme readonly reads ready real reallocation really reason reasoning rebasing rebuild
        receipt receiving recipe recognition recommend recommendation record recovery recursion recursive red
        redirect redo reduces refactor reference references refers refinement reflection reflex refresh
        refreshed regex region register registration regression regular relation relax release releases
        reload relying remember removes rendering repeat repeatable repeated repetition rephrase replace
        replaced replacement replicas replicate replication repository representation reproducible request
        requests require required requirement reservation reset resolution resource response responsibility
        rest restart restate restaurant restoration restore restores restoring restriction result retention
        retried retrieval return returned returning returns reuse reversal reversible revert review revision
        rewrite rice rich ride right ring risk risks river road roll rollback rollbacks room rotation round
        route routing row rows rule rules run runs runtime rust sad safely safety salad salt same sample sand
        sandwich sanitization sanitize saturation saturday sauce save savepoint saves say scaling scanner
        scenario schedules scheduling schema school scope screenshot script search searches searching season
        seat seats second secondary secret section security see seen sees select selection selectivity
        semantics semicolon send sending sentence separate sequence serializable serialization serialize
        server serves service session set sets setter setting seven several shadowing shall sharding shared
        sharing she shell ships shirt shoe shop short should show shown shows sick side sign signal signature
        silent silently silver simplify single sister sit six size sizzle ski sleep slice slow slower slows
        small smart smile smoke snack snapshot snippet snow so soap sock socket sofa soft solution some
        something soon sorry sort sorted sorting soup source south space speak spec special specification
        speed speeds spelled spend split splits spoon sport spring sprintf sql squad squall square squirrel
        stack staging stairs standard start starts stat state statement statements static staticmethod
        station statistics status stay stemming step steps still stone stop stopping stops storage store
        stored stores storm story stranger strategy stream streaming street strict string strings strlen
        strong struct structure stuck student study style subclass submission subquery subscribe subscription
        substitution success sugar suggest suggestion suggests suit suits summary summer sums sun sunday
        superglobals supermarket supports suppressed sure surprising sweet swim synchronization synchronous
        syntax sys system table tables tag tagging take taken takes talk target task tax taxi tea teacher
        telephone television tell tells temperature template temporary ten terminal terrible test testcase
        testing tests text than thank thanks that the theatre their them then thing think thinking thirsty
        this thread threading threads three threshold throttling through throughput throws ticket tickets
        time timeout timer times timestamp timestamptz timings tired to today together token tolerance tomato
        toml tomorrow tone too tool tooling tooth topaz town trace tracing tracking tracks traffic train
        trait traits transaction transactions transfer transfers transform transformation transition
        translation transmission transport travel traversal tree tricky trigger trip trouble troubleshooting
        trousers true trust try tuple turn turns tutorial tweak two type typed types typing umbrella
        uncertainty uncle under underscore understand understanding unification union unique uniqueness
        university unpack unpacking unpredictable unsafe unset until unwrap up update updating upgrade upload
        urls us usage use user uses using usual utc utility uuid vacation vacuum validate validates
        validation value values var varchar variable variables variant variants vector vegetable vegetables
        vehicle vendor verbosity verifiable verification verified version versioning versions vex vibe viewer
        virtual virtualenv visibility visit voice wait wake wal walk walking wall wallet walrus want warm
        warning warnings was wash watch water wax way we weather webhook webroot week weekend well were what
        wheel when where which while whole why wife will wind window wine winter wish with without wizard
        woman wonder word wording work worked worker workflow works world worry would wrap wrapper write
        writes writing written wrong xenon xeric xylem xylophone year yellow yesterday yield yields you young your zeal zebra zenith
        zigzag zinc zipper zippy zone
      `,
      common: `
        a actor address after again airport almost along am an and animal answer apartment apple around
        arrive as asked at autumn bad bag bakery balcony bank basket be beach beautiful bedroom before bench
        better bicycle birthday blanket book bookshop bottle bread breakfast bridge brother building bus
        butter buy by cafe cake call camera candle car careful carpet carrot cash catch center chair check
        cheese chicken child chocolate cinema city clean clever clock clothes cloud coffee cold come coming
        cook could cousin cup curtain customer daughter day decided did dinner do doctor door driver early
        easy egg elevator email empty evening everyone everything family father favourite festival fine first
        flower food for forest forget friday friend fruit funny garden gift glass go good got grandmother
        grape great guest hair hall hallway happy hat have head healthy heart hello help helped holiday home
        hospital hot hotel hour house how hungry husband i idea important in invitation is it jacket jam
        journey juice key keys kitchen knife know lamp last late laugh left lemon let letter library light
        like liked little looks lunch magazine map market maybe me meal meat medicine meet meeting message
        metro milk minute mirror monday money month morning mother mountain movie much museum music my name
        near nearest neck need neighbor neighbour new newspaper nice night noon nose not notebook ocean off
        office oil on one onion or orange order out outside over page paint paper parent park party passenger
        pasta patient pay peace pen pencil people pepper perfect pharmacy phone photo piano picture piece
        pillow pizza place plate platform please pocket poem police potato present pretty price problem
        promise put question quiet radio rain ready really reason receipt recipe recommend red remember rest
        restaurant rice rich ride ring river road room round sad salad salt same sand sandwich saturday sauce
        school season seat seats secret see seen send sentence seven shall she shirt shoe shop short show
        sick side sign silver sister sit size ski sleep slow small smile smoke snack snow so soap sock sofa
        soft some soon sorry soup south space speak special spend spoon sport spring square stairs station
        stay still stone stop store storm story street strong student study style sugar suit summer sun
        sunday supermarket sure sweet swim table take talk taxi tea teacher telephone television tell
        temperature terrible than thank thanks that the theatre thing think thirsty this ticket tickets time
        tired to today together tomato tomorrow tooth town traffic train travel tree trip trouble trousers
        true try turn umbrella uncle understand university until us usual vacation vegetable vegetables
        vehicle visit voice wait wake walk walking wall wallet want warm was wash watch water way we weather
        week weekend well what where wife will wind window wine winter wish with woman wonder word work
        worked world worry would write wrong year yellow yesterday you young your
      `,
    },
  };

  const START = '^^^';
  const END = '$';
  const ALPHABETS = { ru: 'абвгдеёжзийклмнопрстуфхцчшщъыьэюя', en: 'abcdefghijklmnopqrstuvwxyz' };
  const STOPS = '.?!';
  const CLAUSE_MARKS = ',:;';
  const LENGTHS = [2, 3, 4, 4, 5, 5, 5, 6, 6, 6, 7, 7, 8, 9, 10];
  const CONNECTORS = {
    ru: {
      opening: ['когда', 'если', 'пока', 'хотя'],
      hinge: ['а', 'но', 'зато', 'поэтому', 'словно'],
      inside: ['через', 'после', 'вместо', 'около', 'перед', 'между'],
    },
    en: {
      opening: ['when', 'if', 'while', 'although'],
      hinge: ['but', 'and', 'yet', 'so', 'though'],
      inside: ['under', 'beyond', 'before', 'after', 'inside', 'around'],
    },
  };
  const models = new Map();

  function buildModel(lang) {
    const { words, common } = DATA[lang];
    const lexicon = new Set(words.trim().split(/\s+/));
    const commonWords = new Set(common.trim().split(/\s+/));
    const transitions = new Map();
    const anchors = new Map(Array.from(ALPHABETS[lang], char => [char, []]));

    for (const word of lexicon) {
      const weight = commonWords.has(word) ? 4 : 1;
      const sample = START + word + END;
      for (let index = START.length; index < sample.length; index++) {
        const next = sample[index];
        for (let size = 1; size <= START.length; size++) {
          const context = sample.slice(index - size, index);
          if (!transitions.has(context)) transitions.set(context, new Map());
          const counts = transitions.get(context);
          counts.set(next, (counts.get(next) || 0) + weight);
        }
        if (anchors.has(next) && word.length >= 3) {
          anchors.get(next).push({ prefix: word.slice(0, index - START.length + 1), weight });
        }
      }
    }

    const conventional = [...lexicon, ...Object.values(CONNECTORS[lang]).flat()];
    const dictionary = new Set(lang === 'ru' ? conventional.map(word => word.replaceAll('ё', 'е')) : conventional);
    return { dictionary, transitions, anchors };
  }

  function weightedPick(items, rng) {
    if (items.length < 2) return items[0];
    let left = rng() * items.reduce((sum, item) => sum + item.weight, 0);
    for (const item of items) {
      left -= item.weight;
      if (left < 0) return item;
    }
    return items[items.length - 1];
  }

  function randomItem(items, rng) {
    return items[Math.floor(rng() * items.length)];
  }

  function growWord(model, rng, prefix, minimum, maximum) {
    let word = prefix;
    let context = (START + word).slice(-START.length);

    while (word.length <= maximum) {
      const choices = [];
      for (let size = START.length; size >= 1; size--) {
        if (size === 1 && word.length === 1 && choices.length) continue;
        const counts = model.transitions.get(context.slice(-size));
        if (!counts) continue;
        const options = [];
        for (const [char, weight] of counts) {
          if (char === END ? word.length >= minimum && size > 1 : word.length < maximum) {
            options.push({ char, weight });
          }
        }
        if (options.length) choices.push({ options, weight: size === 3 ? 26 : size === 2 ? 8 : 1 });
      }
      const available = weightedPick(choices, rng);
      if (!available) return '';
      const { char } = weightedPick(available.options, rng);
      if (char === END) return word;
      word += char;
      context = (context + char).slice(-START.length);
    }
    return '';
  }

  function createWords(model, lang, rng) {
    const used = new Set();
    const alphabet = ALPHABETS[lang];
    const plausible = lang === 'ru'
      ? word => /[аеёиоуыэюя]/.test(word) && !/^[ъыь]|ъ(?![еёюя])|[ъь]{2}|(.)\1\1/.test(word)
      : word => /[aeiouy]/.test(word) && !/q(?!u)|([a-z])\1\1/.test(word);
    const isNovel = word => !used.has(word) && !model.dictionary.has(lang === 'ru' ? word.replaceAll('ё', 'е') : word);

    function makeWord(focus = '', short = false) {
      const letter = focus.toLowerCase();
      const uppercase = focus !== letter;
      let anchors = model.anchors.get(letter.at(-1)) || [];
      if (letter.length > 1) {
        anchors = anchors.filter(item => item.prefix.endsWith(letter) && item.prefix.length <= 8);
        if (!anchors.length) anchors = [{ prefix: letter, weight: 1 }];
      }
      // Start from an observed spelling around a rare letter, then grow a new ending.
      const prefixes = uppercase && anchors.some(item => item.prefix === letter) ? [{ prefix: letter, weight: 1 }] : anchors;
      for (let attempt = 0; attempt < 48; attempt++) {
        const desired = short ? randomItem([2, 3, 3, 4, 5], rng) : randomItem(LENGTHS, rng);
        const prefix = weightedPick(prefixes, rng)?.prefix || '';
        if (prefix.length > 8) continue;
        const minimum = Math.max(2, desired - 1, prefix.length);
        const maximum = Math.max(desired + 1, prefix.length + 2);
        const word = growWord(model, rng, prefix, minimum, maximum);
        if (!word || !plausible(word) || !isNovel(word)) continue;
        if (focus && (uppercase ? !word.startsWith(letter) : !word.includes(letter))) continue;
        return word;
      }
      return '';
    }

    return function next(focus = '', short = false) {
      const word = makeWord(focus, short) || (focus ? makeWord('', short) : '');
      if (word) {
        used.add(word);
        return word;
      }
      // Keep generation finite even with a constant injected RNG.
      for (const first of alphabet) {
        for (const last of alphabet) {
          const fallback = first + (lang === 'ru' ? 'але' : 'ala') + last;
          if (plausible(fallback) && isNovel(fallback)) {
            used.add(fallback);
            return fallback;
          }
        }
      }
      return lang === 'ru' ? 'алерева' : 'alerave';
    };
  }

  function readFocus(lang, focus, capitals, punctuation) {
    const alphabet = ALPHABETS[lang];
    const validSymbols = ' ' + (punctuation ? STOPS + CLAUSE_MARKS + '-' + (lang === 'en' ? "'" : '') : '');
    const weights = new Map();
    const entries = Array.isArray(focus)
      ? focus.map(item => Array.isArray(item) ? item : [item?.char ?? item, item?.count ?? 1])
      : focus && typeof focus.entries === 'function' ? focus.entries() : Object.entries(focus || {});
    for (const [key, raw] of entries) {
      const count = Number(raw);
      if (typeof key !== 'string' || key.length !== 1 || !Number.isFinite(count) || count <= 0) continue;
      const char = capitals ? key : key.toLowerCase();
      if (alphabet.includes(char.toLowerCase()) || validSymbols.includes(char)) {
        weights.set(char, (weights.get(char) || 0) + count);
      }
    }
    return Array.from(weights, ([char, weight]) => ({ char, weight })).sort((a, b) => b.weight - a.weight);
  }

  function shuffle(items, rng) {
    for (let index = items.length - 1; index > 0; index--) {
      const other = Math.floor(rng() * (index + 1));
      [items[index], items[other]] = [items[other], items[index]];
    }
    return items;
  }

  function pickFocus(items, slots, rng) {
    const picks = items.slice(0, slots).map(item => item.char);
    while (picks.length < slots && items.length) picks.push(weightedPick(items, rng).char);
    return shuffle(picks, rng);
  }

  function coverAlphabet(words, alphabet, next, rng, connectors) {
    const counts = new Map(Array.from(alphabet, char => [char, 0]));
    const count = (word, increment) => {
      for (const char of new Set(word)) counts.set(char, counts.get(char) + increment);
    };
    words.forEach(word => count(word, 1));
    const positions = shuffle(words.map((_, index) => index).filter(index => !connectors.has(index)), rng);
    for (const char of alphabet) {
      if (counts.get(char)) continue;
      const index = positions.find(position => Array.from(words[position]).every(letter => counts.get(letter) > 1));
      if (index === undefined) break;
      const replacement = next(char);
      if (!replacement.includes(char)) continue;
      count(words[index], -1);
      words[index] = replacement;
      count(replacement, 1);
    }
  }

  function sentenceStops(count, isDrill, rng) {
    const stops = [];
    const minimum = isDrill ? 4 : 6;
    let sentenceEnd = minimum + Math.floor(rng() * 4);
    while (sentenceEnd < count - 2) {
      stops.push(sentenceEnd - 1);
      sentenceEnd += minimum + Math.floor(rng() * 5);
    }
    stops.push(count - 1);
    return stops;
  }

  function planConnectors(lang, targets, stops, rng) {
    const connectors = new Map();
    const commaPositions = new Map();
    const used = new Set();
    const groups = CONNECTORS[lang];
    const budget = Math.floor(targets.length / (targets.some(Boolean) ? 10 : 7));
    let start = 0;

    for (const end of stops) {
      if (connectors.size >= budget) break;
      if (end - start >= 4) {
        const middle = start + 2 + Math.floor(rng() * (end - start - 3));
        const candidates = shuffle([
          { position: start, comma: middle, type: 'opening' },
          { position: middle, comma: middle - 1, type: 'hinge' },
          { position: end - 1, type: 'inside' },
        ], rng);
        for (const { position, comma, type } of candidates) {
          if (targets[position]) continue;
          const choices = groups[type].filter(word => !used.has(word));
          if (!choices.length) continue;
          const connector = randomItem(choices, rng);
          connectors.set(position, connector);
          if (comma !== undefined) commaPositions.set(end, comma);
          used.add(connector);
          break;
        }
      }
      start = end + 1;
    }
    return { connectors, commaPositions };
  }

  function formatPassage(words, targets, stopTargets, clauseTargets, stops, commaPositions, capitals, punctuation, rng) {
    const stopDrill = pickFocus(stopTargets, stops.length, rng);
    const clauseSlots = [];
    let start = 0;
    for (const stop of stops) {
      if (stop - start > 2) {
        const options = Math.max(1, stop - start - 2);
        const index = commaPositions.get(stop) ?? (start + 1 + Math.floor(rng() * options));
        clauseSlots.push(index);
        if (clauseTargets.length && stop - start > 4) {
          clauseSlots.push(index === start + 1 ? stop - 1 : start + 1);
        }
      }
      start = stop + 1;
    }

    const clauseDrill = pickFocus(clauseTargets, clauseSlots.length, rng);
    const naturalCommas = new Set(commaPositions.values());
    const clauseIndices = new Map(clauseSlots.map((index, position) => [index, clauseDrill[position] || (naturalCommas.has(index) ? ',' : '')]));
    const stopIndices = new Map(stops.map((index, position) => [index, stopDrill[position]]));
    return words.map((word, index) => {
      if (capitals && (index === 0 || stopIndices.has(index - 1) || (targets[index] && targets[index] !== targets[index].toLowerCase()))) {
        word = word[0].toUpperCase() + word.slice(1);
      }
      if (!punctuation) return word;
      if (stopIndices.has(index)) {
        return word + (stopIndices.get(index) || randomItem(['.', '.', '.', '.', '?', '!'], rng));
      }
      if (clauseIndices.has(index) && (clauseIndices.get(index) || rng() < 0.78)) {
        return word + (clauseIndices.get(index) || randomItem([',', ',', ',', ',', ',', ':', ';'], rng));
      }
      return word;
    }).join(' ');
  }

  function generateText(lang, { wordCount = 24, focus = [], adaptive = [], rng = Math.random, capitals = true, punctuation = true } = {}) {
    lang = lang === 'en' ? 'en' : 'ru';
    const count = Math.min(200, Math.max(1, Math.floor(Number(wordCount)) || 24));
    const alphabet = ALPHABETS[lang];
    if (!models.has(lang)) models.set(lang, buildModel(lang));
    const next = createWords(models.get(lang), lang, rng);
    const marks = readFocus(lang, focus, capitals, punctuation);
    const letters = marks.filter(item => alphabet.includes(item.char.toLowerCase()));
    const joins = marks.filter(item => item.char === '-' || item.char === "'");
    const short = marks.some(item => item.char === ' ');
    const targets = pickFocus(letters, Math.ceil(count * 0.62), rng);
    const practice = adaptive.filter(key => key.length >= 1 && key.length <= 4 && [...key].every(ch => alphabet.includes(ch)));
    if (!marks.length && practice.length) {
      for (let i = 0; i < Math.ceil(count / 4); i++) targets.push(practice[i % practice.length]);
    }
    while (targets.length < count) targets.push('');
    shuffle(targets, rng);
    const stopTargets = marks.filter(item => STOPS.includes(item.char));
    const clauseTargets = marks.filter(item => CLAUSE_MARKS.includes(item.char));
    const stops = sentenceStops(count, stopTargets.length > 0, rng);
    const { connectors, commaPositions } = planConnectors(lang, targets, stops, rng);
    const words = targets.map((char, index) => connectors.get(index) ?? next(char, short));
    if (!marks.length && !practice.length && count >= 16) coverAlphabet(words, alphabet, next, rng, connectors);

    if (punctuation && (joins.length || (count > 7 && rng() < 0.2))) {
      const positions = shuffle(words.map((_, index) => index).filter(index => !connectors.has(index)), rng);
      const joinTargets = joins.length ? pickFocus(joins, Math.min(positions.length, Math.ceil(count / 5)), rng) : ['-'];
      joinTargets.forEach((char, index) => {
        const position = positions[index];
        words[position] += char + next('', true);
      });
    }
    return formatPassage(words, targets, stopTargets, clauseTargets, stops, commaPositions, capitals, punctuation, rng);
  }

  window.THINKTYPE_CONTENT = { generateText };
})();
