---
layout: ../../layouts/Layout.astro
title: Node.js
description: Node.js basics, npm scripts, frontend tooling, HTTP server, networking, observability и рабочее окружение
category: Backend
kind: questions
order: 75
---

## Node.js

### Node.js basics

<details>
<summary>Что такое Node.js?</summary><br>
<table><tr><td>

**Короткий ответ**

Node.js — JavaScript runtime вне браузера, построенный вокруг V8 и системных API. Он используется для servers, CLI,
build tools и automation. Node предоставляет filesystem, processes и network APIs, которых нет в browser sandbox.

**Полный ответ**

Node.js связывает движок V8 (выполнение JavaScript и управление памятью), системные API и libuv (цикл событий и
асинхронная работа с ОС). Это среда выполнения, а не язык и не HTTP-фреймворк: Express и NestJS работают поверх нее.

Типичный сервер принимает запрос, запускает асинхронную операцию БД и освобождает цикл событий для других запросов, пока
ожидает результат. При этом синхронное чтение большого файла или длительный расчет в обработчике задерживает остальные
запросы того же процесса.

Поэтому Node удобен для сетевых сервисов, CLI и frontend tooling, но тяжелые вычисления требуют отдельной стратегии
(например, worker pool). На собеседовании полезно отделять возможности языка от API среды и отличать concurrency от
parallelism.

</td></tr></table>

</details>

<details>
<summary>Что такое ES Modules в Node.js?</summary><br>
<table><tr><td>

**Короткий ответ**

Это стандартная система import/export, включаемая расширением .mjs или "type": "module". Она поддерживает static
analysis, top-level await и browser-compatible syntax. Resolution и interop с CommonJS имеют отдельные правила.

**Полный ответ**

ESM связывает граф модулей до выполнения их кода. Экспортируемые bindings могут обновляться, а импортирующая сторона
наблюдает новое значение. Node определяет ESM по явному расширению `.mjs` или полю `"type": "module"` ближайшего
package.json для файлов `.js`; расширение `.cjs` явно означает CommonJS. Лучше задавать тип явно, а не полагаться на
распознавание синтаксиса.

Например, для локального ESM-файла пишут `import {sum} from './math.js'`: при стандартном разрешении в Node нужно
указывать расширение. Bundler может разрешать путь без расширения, поэтому успешная сборка не гарантирует, что прямой
запуск Node сработает.

Top-level await позволяет дождаться инициализации при загрузке модуля, но задерживает зависящие от него модули. При
импорте CommonJS default export надежнее эвристически обнаруживаемых именованных экспортов. Подробнее:
[ECMAScript modules](https://nodejs.org/api/esm.html).

</td></tr></table>

</details>

<details>
<summary>Что такое <code>process.env</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Это объект environment variables текущего процесса. Значения являются строками или undefined, поэтому их нужно
валидировать и преобразовывать. Секреты server process нельзя автоматически встраивать во frontend bundle.

**Полный ответ**

ОС передает окружение процессу при запуске. `process.env.PORT` содержит строку, а при отсутствующей переменной
возвращается `undefined`. Конфигурацию лучше разобрать один раз при старте и передавать далее типизированные значения.

```js
function parsePort(value = '3000') {
    if (!/^\d+$/.test(value)) throw new Error('Invalid PORT');
    const port = Number(value);
    if (!Number.isInteger(port) || port < 1 || port > 65535) {
        throw new Error('Invalid PORT');
    }
    return port;
}

const port = parsePort(process.env.PORT);
```

Пустая строка и `3000abc` здесь отвергаются, а не превращаются в число через `Number('')` или `parseInt`. Аналогично
`Boolean('false')` дает `true`, поэтому булевы настройки нужно разбирать явно.

Изменение окружения не изменяет окружение родительского процесса; дочернему процессу можно передать отдельный `env`. Не
выводите все окружение в лог и не передавайте секреты клиентскому приложению: в браузерной сборке подставленные значения
доступны пользователю.

</td></tr></table>

</details>

<details>
<summary>Что такое child process?</summary><br>
<table><tr><td>

**Короткий ответ**

Это отдельный процесс операционной системы, запущенный из Node через spawn, exec или fork. Он имеет отдельную память и
может выполнять внешнюю команду. Нужно обрабатывать exit code, stderr, signals и размер output.

**Полный ответ**

API `node:child_process` запускает отдельный процесс ОС. У него свои память, ресурсы и жизненный цикл. `spawn`
предоставляет потоки ввода-вывода, `exec` запускает команду через shell и буферизует результат, `fork` запускает другой
Node-процесс с каналом IPC. `execFile` по умолчанию запускает исполняемый файл без shell.

```js
import {spawn} from 'node:child_process';

const child = spawn(process.execPath, ['-e', 'console.log("done")'], {
    stdio: ['ignore', 'inherit', 'inherit'],
});

child.on('error', (error) => console.error(error));
child.on('close', (code, signal) => {
    if (code !== 0 || signal) process.exitCode = 1;
});
```

Событие `error` сообщает, например, что процесс не удалось запустить; `close` наступает после закрытия stdio, а не
только завершения процесса. При использовании pipe нужно потреблять stdout/stderr, иначе заполнение буфера может
задержать дочерний процесс. Для пользовательских аргументов избегают конкатенации shell-команды; передают аргументы
отдельно, проверяют допустимые значения и ограничивают время работы. Отправка сигнала не доказывает, что все дочернее
дерево уже завершилось. [Child process](https://nodejs.org/api/child_process.html).

</td></tr></table>

</details>

<details>
<summary>Чем Node.js отличается от браузера?</summary><br>
<table><tr><td>

**Короткий ответ**

В Node нет DOM, window и browser security model, но доступны process, filesystem и server sockets. Browser имеет UI, Web
APIs и origin restrictions. Общий JavaScript syntax не гарантирует совместимость окружений.

**Полный ответ**

Оба окружения могут выполнять один и тот же ECMAScript, но предоставляют разные host API. Браузер дает DOM, события
пользовательского интерфейса и rendering; Node предоставляет доступ к файловой системе, процессам и server sockets в
пределах прав ОС. Современный Node также реализует ряд Web APIs, например `fetch`, `URL` и `AbortController`, поэтому
наличие `fetch` не является проверкой браузерного окружения.

Практический пример: Angular SSR выполняет часть кода на сервере. Обращение к `window` при загрузке модуля может вызвать
ReferenceError еще до рендера; работу с DOM следует выполнять только на клиенте. Бизнес-логику, не зависящую от host
API, проще использовать и тестировать в обоих окружениях.

Node не применяет браузерную CORS-проверку исходящих запросов. Это не отменяет авторизацию сервера и не делает
безопасным перенос пользовательского доступа к файловой системе на backend.

</td></tr></table>

</details>

<details>
<summary>Почему Node.js называют event-driven runtime?</summary><br>
<table><tr><td>

**Короткий ответ**

Программа регистрирует handlers, а runtime вызывает их при событиях I/O, timers или завершении задач. Это позволяет
обслуживать много соединений без отдельного JavaScript thread на каждое. CPU-bound handler все равно блокирует event
loop.

**Полный ответ**

Node строит обработку I/O вокруг событий и callback. Вместо ожидания сетевого ответа синхронно программа регистрирует
продолжение, а цикл событий выполняет его, когда результат готов. Promise и async/await позволяют выражать эту модель
без явных callback, но не превращают синхронную операцию в фоновую.

```js
import {EventEmitter} from 'node:events';

const bus = new EventEmitter();
const order = [];
bus.on('ready', () => order.push('handler'));
bus.emit('ready');
order.push('after');
console.log(order); // ['handler', 'after']
```

`EventEmitter.emit` вызывает зарегистрированные handlers синхронно, поэтому «событийный» не означает «асинхронный».
Тяжелый handler блокирует другие callbacks. Кроме того, для `EventEmitter` событие `error` без обработчика приводит к
выбрасыванию ошибки. В реальном приложении важно контролировать длительность обработчиков, обработку ошибок и снятие
ненужных подписок.

</td></tr></table>

</details>

<details>
<summary>Чем <code>require</code> отличается от <code>import</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

require() — CommonJS function с синхронной загрузкой и runtime-вызовом. Static import анализируется до выполнения и
работает в ESM. Dynamic import() асинхронен и доступен в обоих современных контекстах.

**Полный ответ**

CommonJS `require()` является функцией: путь можно вычислять во время выполнения, а модуль загружается синхронно.
Статический `import` входит в синтаксис ESM, формирует граф зависимостей до выполнения и предоставляет live bindings.
Динамический `import()` возвращает Promise, поэтому подходит для ленивой загрузки и доступен в ESM и CommonJS.

В современном Node `require()` может загрузить синхронный ES-модуль, если весь граф его зависимостей не использует
top-level await. Это зависит от поддерживаемой версии Node; нельзя считать взаимозаменяемыми все ESM и CommonJS. При
top-level await используют `await import(...)`.

Например, при переходе CLI с CommonJS на ESM недостаточно заменить все require на import: нужно проверить тип файлов,
расширения относительных путей, форму экспортов зависимостей и минимальную версию Node.
[CommonJS modules](https://nodejs.org/api/modules.html) и [ESM](https://nodejs.org/api/esm.html).

</td></tr></table>

</details>

<details>
<summary>Что такое V8?</summary><br>
<table><tr><td>

**Короткий ответ**

V8 — JavaScript engine от Chromium, который парсит, интерпретирует и JIT-компилирует код. Node использует V8 для
выполнения ECMAScript. Browser APIs и Node APIs находятся вокруг engine, а не внутри языка.

**Полный ответ**

V8 — движок JavaScript, который использует Node и Chromium. Он разбирает код, исполняет его через интерпретатор и при
необходимости оптимизирует горячие участки JIT-компиляцией. Кроме того, V8 выделяет память для JavaScript объектов и
автоматически освобождает недостижимые объекты через garbage collector.

Отдельно Node предоставляет API I/O, а браузер — DOM и rendering. Например, ошибка `fs.readFile` относится к API Node,
тогда как создание объекта и выполнение функции относятся к JavaScript/V8.

Практическое следствие: память процесса не равна размеру JS heap (например, Buffer может хранить данные вне heap). При
диагностике утечки полезно сравнить heapUsed, external и RSS, а не считать рост RSS доказательством утечки JS-объектов.
Избегайте микроптимизаций, основанных только на предположениях о JIT: используйте профилирование реального workload.

</td></tr></table>

</details>

<details>
<summary>Что такое libuv?</summary><br>
<table><tr><td>

**Короткий ответ**

libuv — библиотека Node для event loop, async I/O, timers, filesystem и thread pool. Она скрывает различия операционных
систем. Не все операции выполняются на главном JavaScript thread.

**Полный ответ**

libuv предоставляет event loop, абстракции OS I/O, timers и общий thread pool для операций, которые нельзя удобно
выполнять через неблокирующие механизмы ОС. TCP I/O обычно обслуживается через готовность сокетов или завершение
операций ОС, а не через один поток на каждое соединение.

Асинхронные файловые операции, некоторые DNS-операции (например, `dns.lookup`) и часть криптографии используют thread
pool. Долгая операция в этом пуле может задержать другие операции пула, даже если сам event loop не занят вычислениями.

При высокой задержке полезно выяснить, заблокирован ли главный JavaScript-поток либо насыщен worker pool; увеличение
`UV_THREADPOOL_SIZE` без измерений не гарантирует улучшения и потребляет дополнительные ресурсы.
[Don't block the event loop or worker pool](https://nodejs.org/learn/asynchronous-work/dont-block-the-event-loop).

</td></tr></table>

</details>

<details>
<summary>Что такое event loop в Node.js?</summary><br>
<table><tr><td>

**Короткий ответ**

Event loop проходит фазы timers, pending callbacks, poll, check и close callbacks, обрабатывая готовые задачи.
Microtasks выполняются между соответствующими этапами. Детали важны при диагностике starvation и порядка callbacks.

**Полный ответ**

Event loop Node координирует готовые callbacks: timers выполняет callbacks по истечении минимальной задержки, poll
обрабатывает I/O, check выполняет `setImmediate`, close callbacks обслуживает закрытие некоторых ресурсов. Есть и
pending callbacks. В Node начиная с 20 изменилось положение обработки timers относительно poll; не стоит запоминать
старую схему как универсальный порядок исполнения.

```js
import {readFile} from 'node:fs';

readFile(new URL(import.meta.url), () => {
    setTimeout(() => console.log('timeout'), 0);
    setImmediate(() => console.log('immediate'));
});
```

Внутри I/O callback здесь `immediate` выполняется раньше `timeout`. При планировании из верхнего уровня модуля такой
порядок обещать нельзя. Таймер задает минимальный порог, а не точное время вызова. Очереди `process.nextTick` и Promise
microtasks обрабатываются отдельно от фаз; бесконечная цепочка nextTick или microtasks может оставить I/O без
возможности выполниться.
[Node.js event loop](https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick).

</td></tr></table>

</details>

<details>
<summary>Чем event loop в Node.js отличается от browser event loop?</summary><br>
<table><tr><td>

**Короткий ответ**

Оба координируют tasks и microtasks, но источники событий и фазы различаются. Browser привязан к rendering frames и Web
APIs, Node — к libuv phases и server I/O. Нельзя механически переносить весь порядок callbacks между окружениями.

**Полный ответ**

В обоих runtime есть задачи и microtasks, но браузер использует свой event loop с возможностью обновления изображения
между задачами, а Node использует фазы libuv и собственный `process.nextTick`. `requestAnimationFrame` предназначен для
браузерного рендера, `setImmediate` в Node связан с фазой check.

Даже внутри Node порядок зависит от контекста: при синхронном CommonJS entry point очередь nextTick обычно
обрабатывается прежде Promise microtasks, а ESM уже выполняется в контексте microtask. Поэтому тест на конкретный
порядок top-level callbacks не всегда переносим между CJS и ESM.

Практически длинная цепочка microtasks может задержать рендер в браузере или обработку запросов в Node. Не используйте
искусственный таймер для обеспечения порядка бизнес-операций: выразите зависимости через await, события завершения или
явную композицию.

</td></tr></table>

</details>

<details>
<summary>Что такое CommonJS?</summary><br>
<table><tr><td>

**Короткий ответ**

CommonJS — историческая module system Node с require() и module.exports. Модули загружаются синхронно и имеют
собственный wrapper scope. Экосистема постепенно переходит на стандартные ES Modules.

**Полный ответ**

CommonJS загружает модуль при вызове `require()`. Node оборачивает его в функцию, предоставляя `module`, `exports`,
`require`, `__filename` и `__dirname`; переменные верхнего уровня локальны для модуля. `exports` изначально ссылается на
тот же объект, что и `module.exports`, но переназначение самой переменной `exports` не заменяет экспортируемый объект.

```js
// settings.cjs
exports.port = 3000;
exports = {port: 4000}; // не заменяет module.exports
```

`require('./settings.cjs').port` вернет 3000. Для полной замены нужно присвоить `module.exports`. Загруженные модули
обычно кэшируются по разрешенному имени файла; повторный require не создает новый независимый экземпляр состояния. При
циклических зависимостях другой модуль может увидеть частично инициализированные exports. Это важно для проектирования
общего состояния и тестов.

</td></tr></table>

</details>

<details>
<summary>Что такое <code>__dirname</code> и почему его нет в ESM?</summary><br>
<table><tr><td>

**Короткий ответ**

В CommonJS это directory текущего module file. ESM использует стандартный import.meta.url, из которого путь получают
через fileURLToPath. Отсутствие dirname связано с другой module model, а не с невозможностью работать с путями.

**Полный ответ**

В CommonJS `__dirname` — путь к каталогу текущего файла, а `process.cwd()` — текущий рабочий каталог процесса. Они могут
различаться, например, если CLI запустили из другого проекта.

```js
import {readFile} from 'node:fs/promises';
import {dirname} from 'node:path';
import {fileURLToPath} from 'node:url';

const moduleDir = dirname(fileURLToPath(import.meta.url));
const contents = await readFile(new URL('./config.json', import.meta.url), 'utf8');
console.log(moduleDir, JSON.parse(contents));
```

`new URL` позволяет передать путь относительно ESM-модуля в поддерживающие URL файловые API. Для обычного пути
используйте `fileURLToPath`, а не чтение URL.pathname: пробелы, кодирование и Windows-пути требуют корректного
преобразования. В современных версиях Node для локальных file-модулей есть также `import.meta.dirname`; вариант выше
поддерживает более старые ESM версии. [ESM import.meta](https://nodejs.org/api/esm.html).

</td></tr></table>

</details>

<details>
<summary>Что такое stream?</summary><br>
<table><tr><td>

**Короткий ответ**

Stream обрабатывает данные частями вместо загрузки всего объема в память. Бывают readable, writable, duplex и transform
streams. Backpressure предотвращает переполнение медленного consumer.

**Полный ответ**

Streams передают данные частями: Readable производит, Writable потребляет, Duplex имеет оба направления, Transform
преобразует данные. Они подходят для больших файлов и сетевых ответов, где чтение целиком увеличивает память и
задерживает начало передачи.

```js
import {Readable, Writable} from 'node:stream';
import {pipeline} from 'node:stream/promises';

let result = '';
await pipeline(
    Readable.from(['hello', ' world']),
    new Writable({
        write(chunk, encoding, callback) {
            result += chunk.toString();
            callback();
        },
    }),
);
console.log(result); // hello world
```

Здесь строка накапливается только для демонстрации; реальный consumer должен обрабатывать порции без накопления всего
входа. Backpressure позволяет producer замедлиться: при ручной записи после `write() === false` следует дождаться drain.
`pipeline` координирует потоки, завершение и ошибки. `highWaterMark` — порог буферизации, а не жесткий лимит памяти,
поэтому поток сам по себе не гарантирует постоянное потребление памяти. [Streams](https://nodejs.org/api/stream.html).

</td></tr></table>

</details>

<details>
<summary>Что такое Buffer?</summary><br>
<table><tr><td>

**Короткий ответ**

Buffer представляет последовательность bytes в Node и используется для файлов, sockets и binary protocols. Encoding
нужно задавать явно при преобразовании в строку. В browser близкие primitives — ArrayBuffer и typed arrays.

**Полный ответ**

Buffer — разновидность Uint8Array для работы с байтами. Строка хранит текст, а ее длина в JavaScript (UTF-16 code units)
не равна числу байт UTF-8. Это важно при расчете длины сообщения и обработке бинарных протоколов.

```js
import {Buffer} from 'node:buffer';

const data = Buffer.from('Я', 'utf8');
console.log(data.length); // 2, а не 1
console.log(data.toString('utf8')); // Я

const view = data.subarray(0, 1);
const copy = Buffer.from(view);
view[0] = 0;
console.log(data[0], copy[0]); // 0, 208
```

`subarray` создает представление той же памяти, тогда как `Buffer.from(buffer)` создает копию. Отдельный кусок UTF-8
может обрываться посреди символа: для текстового потока нужен декодер с сохранением состояния. `Buffer.alloc` обнуляет
память; `allocUnsafe` нельзя отдавать наружу до полного заполнения. [Buffer](https://nodejs.org/api/buffer.html).

</td></tr></table>

</details>

<details>
<summary>Что такое worker_threads?</summary><br>
<table><tr><td>

**Короткий ответ**

Worker threads выполняют JavaScript параллельно внутри одного Node process с отдельными isolates. Они подходят для
CPU-bound вычислений, а не обычного async I/O. Обмен сообщениями и shared memory добавляют overhead.

**Полный ответ**

Worker threads запускают JavaScript в отдельных V8 isolates с собственными event loops внутри одного процесса. Это
позволяет разгрузить основной поток на CPU-bound задачах. Для обычного неблокирующего I/O как правило достаточно
встроенных асинхронных API.

```js
import {Worker} from 'node:worker_threads';
import {once} from 'node:events';

const worker = new Worker(
    'const {parentPort, workerData} = require("node:worker_threads"); parentPort.postMessage(workerData ** 2);',
    {eval: true, workerData: 7},
);
const exited = once(worker, 'exit');
const [result] = await once(worker, 'message');
const [code] = await exited;
if (code !== 0) throw new Error('Worker failed');
console.log(result); // 49
```

Здесь строка кода фиксированная; в приложении обычно используют отдельный файл worker, а не входной текст пользователя.
Данные передаются структурным клонированием, transfer list может передать владение ArrayBuffer, а SharedArrayBuffer
позволяет разделять память и требует синхронизации через Atomics. Создание worker и передача данных стоят времени,
поэтому для частых задач полезен ограниченный пул и обработка ошибок, завершения без результата и отмены.
[Worker threads](https://nodejs.org/api/worker_threads.html).

</td></tr></table>

</details>

### Многопоточность и синхронизация

<details>
<summary>Однопоточен ли Node.js?</summary><br>
<table><tr><td>

**Короткий ответ**

JavaScript-код внутри одного Node.js isolate обычно выполняется в одном потоке с одним event loop. Но сам runtime не
является полностью однопоточным: V8, libuv, операционная система и thread pool могут выполнять работу в других потоках.

**Полный ответ**

В одном V8 isolate JavaScript-обработчики выполняются последовательно. Пока синхронный обработчик занят, другой
обработчик запроса, таймер или продолжение Promise в этом же isolate не получит управление.

Когда сервер начинает асинхронный сетевой запрос, ожидание готовности сокета обычно берет на себя ОС. Для части
операций, например файловой системы и криптографии, используется пул потоков libuv. Готовый результат позже
обрабатывается в цикле событий. Пул libuv и `node:worker_threads` выполняют разные роли: первый обслуживает встроенные
операции runtime, второй позволяет запускать отдельные JS-задачи.

На Node.js 24.24.0 вызов `setImmediate` перед синхронным циклом сработал только после завершения цикла. Созданный
`Worker` сообщил тот же `process.pid`, но отличный `threadId`. Основной поток выполнил отдельный callback, пока worker
ожидал сообщения. Это проверка независимости циклов событий, а не замер ускорения вычислений.

![Один процесс и независимые циклы событий](assets/node-thread-ownership.png)

Источник: [Node.js: Don't block the event loop](https://nodejs.org/learn/asynchronous-work/dont-block-the-event-loop).

</td></tr></table>
</details>

<details>
<summary>Чем concurrency отличается от parallelism?</summary><br>
<table><tr><td>

**Короткий ответ**

Concurrency означает, что несколько задач находятся в работе одновременно и переключаются во времени. Например, один
event loop может ожидать несколько HTTP-запросов, не блокируя выполнение программы.

**Полный ответ**

Представим сервер, который отправил два запроса к базе и ждет ответы. Оба запроса остаются в работе, но основной
JS-поток может по очереди обрабатывать готовые callbacks. Это concurrency: управление несколькими незавершенными
операциями. Для независимых вычислений на нескольких ядрах понадобится параллельное исполнение, например
`worker_threads` или отдельные процессы.

`Promise.all([loadA(), loadB()])` удобно использовать для ожидания независимых операций I/O. Но если функции сначала
выполняют тяжелые синхронные вычисления, вызов первой вернет управление только после их завершения. Promise не создает
новый поток JavaScript. Для тысяч запросов также нужен предел одновременных операций, иначе рост concurrency перегрузит
пул соединений или память.

При выборе модели стоит измерять задержку и пропускную способность. Для I/O обычно выгоднее неблокирующие операции, для
CPU-bound работы — ограниченный пул workers. Число workers, размер входных данных и стоимость копирования могут изменить
итоговую производительность.

Источник: [Node.js Worker threads](https://nodejs.org/api/worker_threads.html).

</td></tr></table>
</details>

<details>
<summary>Чем <code>worker_threads</code> отличаются от <code>child_process</code> и <code>cluster</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Для CPU-bound вычислений внутри приложения обычно подходит pool из workerthreads. Для сильной изоляции и масштабирования
HTTP server по CPU cores часто используют несколько процессов или внешний process manager.

**Полный ответ**

| Механизм         | Граница выполнения                  | Типичный сценарий                                          |
| ---------------- | ----------------------------------- | ---------------------------------------------------------- |
| `worker_threads` | Отдельный isolate в том же процессе | Пул вычислений на JavaScript                               |
| `child_process`  | Отдельный процесс ОС                | Запуск внешней программы или независимого процесса Node.js |
| `cluster`        | Несколько процессов Node.js         | Обслуживание соединений на общем порту                     |

Worker имеет отдельную JS-кучу и цикл событий. Обычные объекты передаются копированием; `ArrayBuffer` можно передать с
переносом владения, а `SharedArrayBuffer` позволяет явно разделять память. Ошибка уровня процесса может затронуть все
его workers.

Дочерние процессы имеют разные PID и адресные пространства. `fork()` создает дочерний Node.js-процесс с IPC, а `spawn()`
подходит и для внешних программ. Cluster использует дочерние процессы и распределяет соединения между ними; сессии,
сохраненные только в памяти одного worker, не появляются в остальных. Изоляция процесса сама по себе не является
песочницей для недоверенного кода.

На Node.js 24.24.0 worker вернул тот же PID, а запуск Node.js через `execFileSync(process.execPath, ...)` дал другой
PID. В рабочем HTTP-обработчике для запуска внешних задач используют неблокирующий вариант, чтобы не задерживать цикл
событий.

Источники: [Worker threads](https://nodejs.org/api/worker_threads.html),
[Child process](https://nodejs.org/api/child_process.html), [Cluster](https://nodejs.org/api/cluster.html).

</td></tr></table>
</details>

<details>
<summary>Как выполнить CPU-bound задачу в отдельном Worker Thread?</summary><br>
<table><tr><td>

**Короткий ответ**

Основной поток создает Worker, передает входные данные и получает результат через message channel.

**Полный ответ**

Основной поток создает `Worker`, передает входные данные и получает результат через message channel.

`fibonacci-worker.mjs`:

```js
import {parentPort, workerData} from 'node:worker_threads';

const fibonacci = (value) => {
    if (value < 2) {
        return value;
    }

    return fibonacci(value - 1) + fibonacci(value - 2);
};

parentPort.postMessage(fibonacci(workerData));
```

`main.mjs`:

```js
import {Worker} from 'node:worker_threads';

const runFibonacci = (value) =>
    new Promise((resolve, reject) => {
        const worker = new Worker(new URL('./fibonacci-worker.mjs', import.meta.url), {
            workerData: value,
        });

        worker.once('message', resolve);
        worker.once('error', reject);
        worker.once('exit', (code) => {
            if (code !== 0) {
                reject(new Error(`Worker завершился с кодом ${code}`));
            }
        });
    });

console.log(await runFibonacci(42));
```

Создавать новый worker для каждой маленькой задачи дорого. В production обычно используют постоянный worker pool и
очередь задач.

</td></tr></table>
</details>

### Общая память и синхронизация

<details>
<summary>Как Worker Threads обмениваются данными?</summary><br>
<table><tr><td>

**Короткий ответ**

Основные варианты:

**Полный ответ**

У каждого worker собственный JavaScript heap. Передача сообщения через `worker.postMessage()` и `parentPort` не делает
обычные объекты общими.

| Способ              | Что получает worker                                | Что остается у отправителя                                           |
| ------------------- | -------------------------------------------------- | -------------------------------------------------------------------- |
| Structured clone    | Независимую копию объекта или данных `ArrayBuffer` | Исходные данные                                                      |
| Transfer list       | Владение переданным `ArrayBuffer`                  | Отсоединенный буфер, его представления больше не пригодны для работы |
| `SharedArrayBuffer` | Доступ к той же области памяти                     | Доступ к той же области памяти                                       |

Например, можно отправить выделенный буфер с пикселями на обработку и больше не читать его в исходном потоке:

```ts
const pixels = new Uint8Array(1024);
worker.postMessage(pixels, [pixels.buffer]);
console.log(pixels.byteLength); // 0
```

Без transfer list содержимое отдельного `ArrayBuffer` было бы скопировано. С `SharedArrayBuffer` запись worker видна
другому потоку; для согласованного доступа к общим целочисленным данным нужны `Atomics`. Не добавляй `SharedArrayBuffer`
в transfer list: он не передается во владение.

У Node.js есть нюанс: не всякий `Buffer` владеет отдельной памятью. Буферы из внутреннего пула нельзя считать безопасно
передаваемыми без копии. Для явного перемещения выделяй собственный `ArrayBuffer`.

По умолчанию выбирай сообщения. Transfer полезен для больших данных с единственным владельцем, shared memory требует
протокола синхронизации, а не только выбора типа буфера.

Источник: [Node.js Worker Threads](https://nodejs.org/api/worker_threads.html#portpostmessagevalue-transferlist).

</td></tr></table>
</details>

<details>
<summary>Что такое race condition в Node.js?</summary><br>
<table><tr><td>

**Короткий ответ**

Race condition возникает, когда результат зависит от порядка параллельного доступа к общему состоянию. Например,
операция counter[0] += 1 состоит из чтения, вычисления и записи. Два workers могут прочитать одно значение и потерять
одно из увеличений.

**Полный ответ**

Race condition возникает, когда результат зависит от порядка доступа к общему состоянию. Например, два worker
увеличивают счетчик с начальным значением 0. Оба читают 0, вычисляют 1 и записывают 1. Итог должен быть 2, но одно
увеличение потеряно.

Даже раздельные атомарные чтение и запись не решают проблему: между ними может вклиниться другой поток.

```ts
const counter = new Int32Array(new SharedArrayBuffer(4));

// Неатомарная последовательность: другой worker может прочитать тот же old.
const old = Atomics.load(counter, 0);
Atomics.store(counter, 0, old + 1);

// Одна неделимая операция чтения, изменения и записи.
Atomics.add(counter, 0, 1);
```

Если два worker выполнят только первую последовательность и оба успеют прочитать 0 до записи, результат будет 1. Если
оба выполнят только `Atomics.add` с начального 0, результат будет 2.

![Два потока обновляют счетчик: раздельная запись теряет увеличение, атомарное сложение сохраняет оба](assets/shared-counter-race.png)

В одном event loop тоже бывают гонки: обработчик читает остаток, ждет запрос через `await`, а другой обработчик за это
время изменяет остаток. Здесь задача не в одновременных инструкциях CPU, а в разрыве логической операции. Могут
требоваться последовательная очередь, транзакция или условное обновление в БД. `Atomics` сам по себе это не исправит.

Источники: [ECMAScript Atomics](https://tc39.es/ecma262/2026/multipage/structured-data.html#sec-atomics-object),
[Node.js Worker Threads](https://nodejs.org/api/worker_threads.html).

</td></tr></table>
</details>

<details>
<summary>Что такое <code>Atomics</code> и зачем он нужен?</summary><br>
<table><tr><td>

**Короткий ответ**

Atomics предоставляет неделимые операции над integer typed arrays, созданными поверх SharedArrayBuffer. Например:

**Полный ответ**

`Atomics` предоставляет неделимые операции над поддерживаемыми целочисленными typed arrays; для взаимодействия между
потоками они должны ссылаться на общую память.

- `load` и `store` читают и записывают одно значение;
- `add` возвращает прежнее значение и сохраняет сумму одной атомарной операцией;
- `compareExchange` записывает новое значение только при совпадении ожидаемого и текущего, возвращает прежнее значение;
- `wait` и `notify` позволяют согласовывать ожидание по определенной ячейке общей памяти.

Например, `Atomics.compareExchange(state, 0, 0, 1) === 0` означает, что состояние удалось сменить с 0 на 1. Если другой
поток уже сменил его на 1, операция не перезапишет значение.

`Atomics.wait` работает с `Int32Array` или `BigInt64Array` над `SharedArrayBuffer`. Если значение уже отличается от
ожидаемого, он сразу возвращает `not-equal`; при истечении времени возвращает `timed-out`, после уведомления — `ok`.
Уведомление не изменяет значение ячейки, поэтому после пробуждения условие проверяют снова в цикле.

Ожидание блокирует текущий поток. Не используй блокирующий `wait` в основном event loop сервера: для фоновых вычислений
есть workers, а для асинхронного ожидания — `Atomics.waitAsync` при наличии поддержки. Атомарность отдельных ячеек не
делает обновление нескольких полей единой транзакцией.

Источник: [ECMAScript Atomics](https://tc39.es/ecma262/2026/multipage/structured-data.html#sec-atomics-object).

</td></tr></table>
</details>

<details>
<summary>Чем mutex отличается от semaphore?</summary><br>
<table><tr><td>

**Короткий ответ**

Mutex разрешает вход в критическую секцию только одному участнику. Обычно освободить mutex должен тот же участник,
который его захватил.

**Полный ответ**

Mutex обеспечивает взаимное исключение: в критической секции находится один участник. Обычно освобождать блокировку
должен ее владелец. Semaphore управляет количеством разрешений; при начальном значении 4 внутрь одновременно могут войти
четыре участника.

| Сценарий                                                     | Механизм                                     |
| ------------------------------------------------------------ | -------------------------------------------- |
| Изменение общего объекта целиком                             | Mutex                                        |
| Ограничение параллельных операций до размера пула соединений | Counting semaphore                           |
| Ограничение параллельных HTTP-запросов до 4                  | Counting semaphore                           |
| Не более 4 запросов в секунду                                | Ограничитель частоты, semaphore недостаточен |

Binary semaphore с одним разрешением похож на mutex, но семантика владения и освобождения может отличаться. Ни один из
этих механизмов автоматически не обеспечивает справедливый порядок ожидания.

При ошибке или отмене после захвата разрешения его нужно вернуть (например, в `finally`). Если разрешение не возвращено,
очередь может зависнуть. Если освободить его дважды, нарушится заявленный лимит.

В асинхронном Node.js семафор на Promise ограничивает число активных задач внутри конкретного процесса. Несколько
экземпляров приложения под одним балансировщиком имеют независимые счетчики; для общего лимита нужна координация через
внешний ресурс, а для ограничения частоты — учет времени.

</td></tr></table>
</details>

<details>
<summary>Как реализовать асинхронный semaphore для ограничения Promise-задач?</summary><br>
<table><tr><td>

**Короткий ответ**

Такой semaphore ограничивает concurrency внутри одного event loop. Он полезен для HTTP requests, файловых операций или
доступа к connection pool, но не делает CPU-bound JavaScript параллельным.

**Полный ответ**

Такой semaphore ограничивает concurrency внутри одного event loop. Он полезен для HTTP requests, файловых операций или
доступа к connection pool, но не делает CPU-bound JavaScript параллельным.

```js
class Semaphore {
    #available;
    #queue = [];

    constructor(limit) {
        if (!Number.isInteger(limit) || limit < 1) {
            throw new TypeError('Semaphore limit must be a positive integer');
        }

        this.#available = limit;
    }

    acquire() {
        if (this.#available > 0) {
            this.#available -= 1;

            return Promise.resolve(this.#createRelease());
        }

        return new Promise((resolve) => {
            this.#queue.push(resolve);
        });
    }

    async run(task) {
        const release = await this.acquire();

        try {
            return await task();
        } finally {
            release();
        }
    }

    #createRelease() {
        let released = false;

        return () => {
            if (released) {
                return;
            }

            released = true;

            const next = this.#queue.shift();

            if (next) {
                next(this.#createRelease());
            } else {
                this.#available += 1;
            }
        };
    }
}
```

Использование с максимум двумя одновременными запросами:

```js
const semaphore = new Semaphore(2);
const urls = ['https://a.example', 'https://b.example', 'https://c.example'];

const responses = await Promise.all(urls.map((url) => semaphore.run(() => fetch(url))));
```

Освобождение находится в `finally`, поэтому permit вернется даже при ошибке задачи.

</td></tr></table>
</details>

<details>
<summary>Как реализовать semaphore между Worker Threads через <code>SharedArrayBuffer</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

В общей памяти можно хранить количество доступных permits. Захват выполняется через compare-and-swap, а ожидающие
workers блокируются через Atomics.wait().

**Полный ответ**

В общей памяти можно хранить количество доступных permits. Захват выполняется через compare-and-swap, а ожидающие
workers блокируются через `Atomics.wait()`.

`shared-semaphore.mjs`:

```js
export const acquire = (state) => {
    while (true) {
        const permits = Atomics.load(state, 0);

        if (
            permits > 0 &&
            Atomics.compareExchange(state, 0, permits, permits - 1) === permits
        ) {
            return;
        }

        Atomics.wait(state, 0, 0);
    }
};

export const release = (state) => {
    Atomics.add(state, 0, 1);
    Atomics.notify(state, 0, 1);
};
```

Основной поток создает shared state и передает его workers:

```js
import {Worker} from 'node:worker_threads';

const permits = 2;
const buffer = new SharedArrayBuffer(Int32Array.BYTES_PER_ELEMENT);
const state = new Int32Array(buffer);

Atomics.store(state, 0, permits);

const workers = Array.from(
    {length: 4},
    (_, id) =>
        new Worker(new URL('./worker.mjs', import.meta.url), {
            workerData: {id, semaphoreBuffer: buffer},
        }),
);

await Promise.all(
    workers.map(
        (worker) =>
            new Promise((resolve, reject) => {
                worker.once('exit', resolve);
                worker.once('error', reject);
            }),
    ),
);
```

`worker.mjs`:

```js
import {setTimeout} from 'node:timers/promises';
import {workerData} from 'node:worker_threads';
import {acquire, release} from './shared-semaphore.mjs';

const state = new Int32Array(workerData.semaphoreBuffer);

acquire(state);

try {
    console.log(`Worker ${workerData.id} получил permit`);
    await setTimeout(500);
} finally {
    release(state);
}
```

Этот пример учебный. В production нужно дополнительно продумать shutdown, timeout, cancellation, падение worker после
`acquire()`, максимальное число permits, fairness и восстановление утраченного permit.

</td></tr></table>
</details>

<details>
<summary>Какие ошибки часто допускают при работе с многопоточностью в Node.js?</summary><br>
<table><tr><td>

**Короткий ответ**

По умолчанию лучше использовать message passing и изолированное состояние. Shared memory и низкоуровневые primitives
нужны только после измерений и при понятной модели владения ресурсами.

**Полный ответ**

- отправляют обычный async I/O в workers, хотя event loop уже эффективно обрабатывает его;
- создают новый worker для каждой маленькой задачи вместо worker pool;
- копируют большие данные между threads и теряют выигрыш на serialization;
- изменяют `SharedArrayBuffer` без `Atomics`;
- вызывают blocking primitives в основном event loop;
- забывают освобождать mutex или semaphore в `finally`;
- не обрабатывают `error`, `exit`, timeout и отмену worker;
- предполагают, что semaphore автоматически гарантирует fairness и отсутствие deadlock.

По умолчанию лучше использовать message passing и изолированное состояние. Shared memory и низкоуровневые primitives
нужны только после измерений и при понятной модели владения ресурсами.

</td></tr></table>
</details>

### npm и package scripts

<details>
<summary>Что такое npm package?</summary><br>
<table><tr><td>

**Короткий ответ**

Это directory или опубликованный artifact с package.json и кодом. Package может быть библиотекой, CLI или приложением.
Имя и version определяют его identity в registry.

**Полный ответ**

npm package — единица распространения кода и ресурсов с manifest `package.json`. У пакета может быть публичный API,
исполняемый CLI, файлы типов, CSS и другие assets. Package не обязательно опубликован в npm registry: локальная папка и
tarball, созданный через `npm pack`, также могут быть источниками установки.

Например, библиотека экспортирует функцию через публичный entry point, а CLI объявляет команду в поле `bin`.
Установленный пакет может иметь внутренний файл `src/private.js`, который не является частью его публичного контракта.
Поле `exports` ограничивает доступные точки входа, в том числе для ESM и CommonJS.

Перед публикацией библиотеки полезно выполнить `npm pack --dry-run` и проверить список файлов. Успешные тесты исходников
не гарантируют работоспособность упакованного пакета: можно забыть включить dist, типы или CSS. Независимый consumer
test устанавливает tarball и импортирует именно опубликованный entry point. Это отделяет корректность исходного кода от
корректности поставки артефакта.

См. [Node.js Packages](https://nodejs.org/api/packages.html) и
[npm pack](https://docs.npmjs.com/cli/v11/commands/npm-pack/).

</td></tr></table>

</details>

<details>
<summary>Что такое <code>package.json</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Manifest проекта описывает metadata, scripts, dependencies, package exports и настройки tools. Он не фиксирует точное
дерево transitive dependencies. Для этого нужен lock-файл.

**Полный ответ**

`package.json` — декларативный manifest пакета. Помимо имени, версии и лицензии он описывает способ подключения кода,
команды и ограничение среды исполнения. Например, для маленького ESM-пакета:

```json
{
    "name": "interview-example",
    "version": "1.0.0",
    "type": "module",
    "exports": "./index.js",
    "files": ["index.js"],
    "scripts": {
        "check": "node --check index.js"
    }
}
```

`type: module` определяет интерпретацию файлов `.js` в данном package scope, `exports` объявляет публичный вход, а
`files` задает список файлов для упаковки (некоторые стандартные файлы npm включает дополнительно). Это не настройки
TypeScript compiler: его параметры задаются отдельно.

Manifest определяет совместимые диапазоны зависимостей, но точное разрешенное дерево находится в lock-файле. Например,
один и тот же `^1.2.0` со временем может означать разные установленные версии в проектах без lock. В приложении
`private: true` защищает от случайной публикации. Поле `engines` описывает поддерживаемую версию Node.js, но само по
себе обычно не является жестким запретом запуска несовместимого окружения.

См. [npm package.json](https://docs.npmjs.com/cli/v11/configuring-npm/package-json/).

</td></tr></table>

</details>

<details>
<summary>Что такое peerDependencies?</summary><br>
<table><tr><td>

**Короткий ответ**

Они объявляют, что package ожидает совместимую dependency от host-проекта. Это важно для frameworks и plugins, которым
нужен общий runtime instance. Например, Angular library обычно указывает Angular как peer dependency.

**Полный ответ**

`peerDependencies` выражают требование совместимости пакета с зависимостью, которую ожидается разделять с потребителем.
Для Angular-компонентной библиотеки это может быть диапазон Angular major, для ESLint-плагина — поддерживаемая версия
ESLint.

```json
{
    "name": "example-ui",
    "version": "1.0.0",
    "peerDependencies": {
        "@angular/core": "^22.0.0"
    }
}
```

При установке npm современных версий пытается подобрать и установить недостающие peers. Несовместимые диапазоны могут
привести к ошибке разрешения дерева (ERESOLVE). Не следует механически скрывать ее через `--legacy-peer-deps`: это
убирает проверку важного контракта, а не исправляет совместимость. Опциональный peer задают через
`peerDependenciesMeta`, если пакет действительно может работать без него.

Для разработки библиотеки Angular можно дополнительно указать в devDependencies, чтобы собирать и тестировать пакет в
собственной репозитории. Но делать его обычной runtime-зависимостью вместо peer не всегда правильно: лишний экземпляр
framework может создать несовместимый runtime или увеличить bundle. Peer range сам по себе не доказывает совместимость —
нужно проверить реальные поддерживаемые версии в независимых consumer-тестах.

См.
[npm package.json — peerDependencies](https://docs.npmjs.com/cli/v11/configuring-npm/package-json/#peerdependencies).

</td></tr></table>

</details>

<details>
<summary>Что такое npm scripts?</summary><br>
<table><tr><td>

**Короткий ответ**

Это именованные shell-команды в поле scripts, запускаемые через npm run. npm добавляет локальные binaries из
nodemodules/.bin в PATH. Lifecycle scripts могут запускаться автоматически, поэтому dependencies должны быть
доверенными.

**Полный ответ**

`scripts` — именованные shell-команды, которые npm выполняет в корне пакета и которым предоставляет `node_modules/.bin`
в PATH. Это помогает запускать именно локальную версию инструмента, зафиксированную проектом, а не случайно
установленную глобальную версию.

```json
{
    "name": "script-example",
    "version": "1.0.0",
    "scripts": {
        "pretest": "node -e \"console.log('prepare')\"",
        "test": "node -e \"console.log('check')\"",
        "posttest": "node -e \"console.log('finish')\""
    }
}
```

Команда `npm test` выполняет pretest, test и posttest в указанном порядке при успешном завершении предшествующих этапов.
Ненулевой exit code тестов приводит к ошибке CI. Дополнительные аргументы для команды передают через
`npm run test -- ...`.

Не стоит путать произвольные scripts с install lifecycle: `preinstall`, `install`, `postinstall` могут выполняться при
установке зависимости, поэтому источник пакетов должен быть доверенным. Кроме того, shell-синтаксис на Windows и POSIX
отличается. Для сложной переносимой логики лучше использовать небольшой Node.js-скрипт или явный cross-platform tool, а
не длинную цепочку платформозависимых команд.

См. [npm scripts](https://docs.npmjs.com/cli/v11/using-npm/scripts/).

</td></tr></table>

</details>

<details>
<summary>Что такое semantic versioning?</summary><br>
<table><tr><td>

**Короткий ответ**

SemVer использует major.minor.patch: major для breaking changes, minor для совместимой функциональности, patch для
совместимых fixes. До 1.0.0 гарантии часто трактуются осторожнее. Versioning полезно только при честном публичном
контракте.

**Полный ответ**

Semantic Versioning определяет правила изменения номера версии относительно публичного API: patch — исправления,
совместимые с прежним API; minor — новая совместимая функциональность (в том числе объявление deprecation); major —
несовместимые изменения. Семантика зависит от того, что автор объявил публичным контрактом.

Например, в библиотеке `2.4.0` добавление необязательного параметра функции может быть minor, а изменение обязательного
параметра или удаление публичного экспорта требует major. Исправление неверного результата может формально быть patch,
но нужно оценить, не полагались ли потребители на прежнее поведение как на контракт.

Версии до `1.0.0` предназначены для начальной разработки, где стабильность API не гарантирована. Prerelease (например,
`2.5.0-rc.1`) имеет меньший приоритет, чем соответствующий стабильный `2.5.0`, а build metadata (`+build.17`) не влияет
на порядок по SemVer. Диапазоны npm имеют дополнительные правила, особенно для prerelease и нулевого major.

Новый номер версии сам по себе ничего не гарантирует: необходимы changelog, тесты публичного API и проверка
consumer-проектов. Подробнее: [Semantic Versioning 2.0.0](https://semver.org/).

</td></tr></table>

</details>

<details>
<summary>Что значит <code>^</code>, <code>~</code> и exact version в package.json?</summary><br>
<table><tr><td>

**Короткий ответ**

Exact устанавливает только указанную версию. `~1.2.3` допускает patch-обновления, `^1.2.3` — minor и patch до следующего
major. Фактическую установленную версию фиксирует lock-файл.

**Полный ответ**

В npm exact version `1.2.3` допускает только эту версию. `~1.2.3` допускает совместимые patch-обновления до `1.3.0`, а
`^1.2.3` — также minor-обновления до `2.0.0`, не включая ее. У caret есть особенность: он не изменяет первый ненулевой
компонент слева, поэтому `^0.2.3` обычно ограничен версией ниже `0.3.0`, а `^0.0.3` — ниже `0.0.4`.

```js
import assert from 'node:assert/strict';
import semver from 'semver';

assert.equal(semver.satisfies('1.2.4', '1.2.3'), false);
assert.equal(semver.satisfies('1.2.4', '~1.2.3'), true);
assert.equal(semver.satisfies('1.3.0', '~1.2.3'), false);
assert.equal(semver.satisfies('1.9.9', '^1.2.3'), true);
assert.equal(semver.satisfies('2.0.0', '^1.2.3'), false);
assert.equal(semver.satisfies('0.3.0', '^0.2.3'), false);
assert.equal(semver.satisfies('0.0.4', '^0.0.3'), false);
assert.equal(semver.satisfies('1.3.0-rc.1', '^1.2.3'), false);
```

`semver` — сторонний пакет npm, используемый в примере. Prerelease специально исключаются из обычного диапазона, если он
не выражает намерение рассматривать такой prerelease.

Manifest отвечает на вопрос «какие версии допустимы», lock — «какие разрешены при данной установке». Даже exact для
прямой зависимости не фиксирует все transitive dependencies. В библиотеке слишком узкие ranges затрудняют интеграцию, а
для приложения lock и регулярные контролируемые обновления дают воспроизводимость. См.
[node-semver](https://github.com/npm/node-semver).

</td></tr></table>

</details>

<details>
<summary>Чем dependencies отличаются от devDependencies?</summary><br>
<table><tr><td>

**Короткий ответ**

dependencies нужны package во время runtime потребителя, devDependencies — для разработки, тестов и сборки. Для frontend
application обе группы обычно устанавливаются перед build. Для library правильная классификация влияет на потребителя.

**Полный ответ**

`dependencies` содержат пакеты, необходимые потребителю для использования опубликованного пакета, `devDependencies` —
инструменты его собственной разработки, сборки и тестирования. Когда пакет установлен как зависимость другого проекта,
devDependencies этого пакета обычно не устанавливаются.

Например, Node.js-библиотека при исполнении импортирует runtime-парсер, а тесты и TypeScript compiler используются
только в исходном репозитории. Парсер — dependency, compiler и тестовый раннер — devDependencies, если они не требуются
клиентскому runtime. Peer-зависимость отличается от обеих: она выражает совместимость с зависимостью хоста.

Для frontend-приложения сборочный сервер устанавливает обе группы: даже если Vite или Angular CLI — devDependencies, они
нужны, чтобы получить dist. После сборки на CDN могут попасть только HTML, JS, CSS и assets — npm пакеты и
devDependencies не нужны серверу статических файлов.

При `npm ci --omit=dev` devDependencies исключены из физической установки, но остаются в разрешенном lock-дереве. Если
production runtime действительно импортирует библиотеку, ошибочно помещенную в devDependencies, это может вылиться в
`ERR_MODULE_NOT_FOUND`, хотя разработка с полной установкой проходит. Проверяют упакованный consumer или чистый
production install, а не только исходный проект.

</td></tr></table>

</details>

<details>
<summary>Что такое package-lock.json?</summary><br>
<table><tr><td>

**Короткий ответ**

Lock-файл фиксирует точные версии и integrity всего установленного dependency tree. Он делает installs воспроизводимыми.
Ручное редактирование обычно не требуется.

**Полный ответ**

`package-lock.json` сохраняет результат разрешения зависимостей: позиции пакетов в дереве, точные версии, метаданные
источников и, когда применимо, integrity хеша артефакта. Он позволяет npm повторить выбранное дерево, не выполняя заново
произвольный подбор совместимых версий.

Например, manifest содержит `"foo": "^1.2.0"`, а lock фиксирует `foo@1.2.4` и его зависимости. Поздний релиз `foo@1.3.0`
не обязан попасть в следующую чистую установку с неизмененным согласованным lock. Однако ОС, архитектура, Node/npm
версии, optional dependencies и install flags могут влиять на состав фактически установленных файлов.

Integrity позволяет проверить, что полученный артефакт соответствует ожидаемому хешу, но не утверждает безопасность его
кода. Локальные зависимости и workspace имеют другие поля и не всегда хеш tarball. Кроме того, сам lock должен
происходить из доверенного репозитория.

Для npm package-lock действует в корне проекта, его не используют как универсальное принудительное дерево для всех
downstream-потребителей опубликованной библиотеки. Обновляют lock средствами npm и изучают diff. См.
[npm package-lock.json](https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/).

</td></tr></table>

</details>

<details>
<summary>Почему lock-файл важно коммитить?</summary><br>
<table><tr><td>

**Короткий ответ**

CI и разработчики получают одно и то же разрешенное дерево, а изменения dependencies видны в review. Без lock-файла
compatible ranges могут установить разные transitive versions. Это усложняет debugging и supply-chain audit.

**Полный ответ**

Закоммиченный lock-файл дает конкретную исходную точку для разработки, CI, анализа уязвимостей и диагностики: можно
восстановить выбранные прямые и транзитивные зависимости конкретного Git revision. Это особенно важно, когда manifest
разрешает диапазон и обновление какой-либо промежуточной библиотеки меняет поведение без правки прикладного кода.

Например, изменение `package.json` с добавлением функции может затронуть несколько сотен транзитивных записей в lock. В
review важно проверить неожиданные major-обновления, источник артефакта, добавленные install scripts и классификацию
зависимостей. CI должен делать установку по lock, а не тихо обновлять его при каждом прогоне.

Наличие lock не делает окружение полностью идентичным: нужно согласовать Node/npm версии, platform-specific dependencies
и flags вроде `--legacy-peer-deps`, если команда использовала их при создании lock. Не стоит переписывать чужой lock
другим package manager без осознанной миграции.

Для опубликованной библиотеки committed lock полезен для воспроизводимости ее собственных тестов и сборки, но интеграцию
с поддерживаемыми диапазонами нужно проверять отдельно в проектах-потребителях. См.
[npm ci](https://docs.npmjs.com/cli/v11/commands/npm-ci/).

</td></tr></table>

</details>

<details>
<summary>Что делает <code>npm install</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Разрешает dependencies, устанавливает их в nodemodules и обновляет lock-файл при необходимости. Он подходит для
локальной разработки и добавления packages. Результат может изменить lock при рассинхронизации manifest.

**Полный ответ**

Без указания пакета `npm install` устанавливает зависимости проекта. Если существующий lock согласован с manifest, npm
использует зафиксированные разрешения; если manifest изменился или lock отсутствует, npm разрешает необходимые
зависимости и может обновить lock. Команда `npm install <package>` обычно также меняет manifest.

Например:

```bash
npm install --save-exact semver@7.7.2
npm install
```

Первая команда добавляет точную зависимость и соответствующие lock-записи, вторая приводит локальную установку в
соответствие с проектом. `npm install` без специального запроса не является обещанием обновить все пакеты до новейшей
версии: для обновлений есть отдельные команды и контролируемый review.

Установка также может запускать lifecycle scripts; package source и настройки registry должны быть доверенными. Успешная
команда не подтверждает, что новая версия корректно компилируется и работает, поэтому после изменения зависимостей
проверяют релевантные tests, typecheck и build. Если lock изменился, его проверяют и включают в PR. См.
[npm install](https://docs.npmjs.com/cli/v11/commands/npm-install/).

</td></tr></table>

</details>

<details>
<summary>Что делает <code>npm ci</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Удаляет существующий nodemodules и устанавливает точно по lock-файлу. Команда завершится ошибкой, если package.json и
lock не согласованы. Она не переписывает dependency tree.

**Полный ответ**

`npm ci` предназначен для чистой автоматизированной установки на основе существующего lock-файла. Команда требует
`package-lock.json` или `npm-shrinkwrap.json`, проверяет согласованность зависимостей manifest с lock, удаляет
существующий `node_modules` и устанавливает проект целиком. Она не исправляет manifest или lock.

Например, в тестовом checkout разработчик добавил зависимость в manifest, но забыл обновить lock: локальный
`npm install` может синхронизировать их, а CI с `npm ci` падает. Это полезный сигнал, а не повод отключить проверку:
нужно обновить lock в development и проверить соответствующий diff.

`npm ci` тоже исполняет применимые lifecycle scripts и учитывает настройки установки, в частности `--omit=dev`,
platform-specific optional packages и install strategy. Если lock создавался с флагом, изменяющим форму дерева, его
обычно надо использовать и при `npm ci`. Не стоит ожидать одинаковых бинарников для разных ОС, даже если log показывает
одинаковые версии.

См. [npm ci](https://docs.npmjs.com/cli/v11/commands/npm-ci/).

</td></tr></table>

</details>

<details>
<summary>Чем <code>npm ci</code> лучше для CI?</summary><br>
<table><tr><td>

**Короткий ответ**

Дает чистую, воспроизводимую установку и быстро обнаруживает незакоммиченный lock update. Поведение меньше зависит от
предыдущего workspace state. Кеш npm downloads можно использовать отдельно от nodemodules.

**Полный ответ**

В CI важнее проверить определенный Git revision, а не незаметно подобрать новое dependency tree. `npm ci` делает чистую
установку по lock и сигнализирует о рассинхронизации, не исправляя входные файлы. Это помогает исключить случайный
эффект старого `node_modules` от предыдущего прогона.

Типовой pipeline: выбрать Node/npm версии, восстановить кеш загруженных артефактов npm, выполнить `npm ci`, затем
запустить отдельно lint/typecheck, tests и production build. Ключ кеша желательно связывать с ОС, версией Node и hash
lock. Кеш является ускорением, а не источником истины: потеря кеша не должна менять разрешенное дерево.

`npm ci` не всегда быстрее `npm install` на рабочей машине: он удаляет имеющиеся модули, а lifecycle scripts могут
доминировать по времени. И он не отменяет необходимость audit, проверок integrity и запуска тестов. В монорепозитории
важно использовать правильный корневой lock и одинаковую workspace-конфигурацию, иначе локальные сборки и CI могут
проверять разные наборы зависимостей.

См. [npm ci](https://docs.npmjs.com/cli/v11/commands/npm-ci/).

</td></tr></table>

</details>

<details>
<summary>Как npm scripts используются во frontend-проектах?</summary><br>
<table><tr><td>

**Короткий ответ**

Для start, build, test, lint, format, code generation и deployment wrappers. Они дают команде единый interface поверх
Angular CLI, Vite и других tools. Scripts должны оставаться понятными и composable.

**Полный ответ**

Команды из `scripts` в `package.json` служат единым интерфейсом для локальной разработки и CI. Например:

```json
{
    "scripts": {
        "start": "ng serve",
        "build": "ng build",
        "lint": "eslint .",
        "check": "npm run lint && npm run build"
    }
}
```

Команда `npm run check` сначала запускает линтер и только после его успешного завершения собирает проект. npm добавляет
локальный `node_modules/.bin` в PATH процесса, поэтому отдельная глобальная установка Angular CLI или ESLint не нужна,
если соответствующий инструмент установлен в проекте. Это позволяет разработчикам использовать одну версию CLI.

Для дополнительных аргументов используют `npm run build -- --configuration=production`: npm передает параметры целевому
скрипту. Скрипты с именами `prebuild` и `postbuild`, если они определены, выполняются до и после успешного основного
скрипта. Аргументы после `--` получают не они, а основной `build`.

Скрипты запускаются через системную оболочку, поэтому Linux-специфичные команды могут не работать на Windows. Для
сложной кроссплатформенной оркестрации проще использовать отдельный TypeScript-файл или возможности самого сборщика.
Проверки CI не должны скрывать код завершения команды.

Источники: [npm run](https://docs.npmjs.com/cli/v11/commands/npm-run/),
[npm scripts](https://docs.npmjs.com/cli/v11/using-npm/scripts/).

</td></tr></table>

</details>

<details>
<summary>Чем task runner отличается от package scripts?</summary><br>
<table><tr><td>

**Короткий ответ**

Task runner вроде Gulp или Grunt описывает pipeline через отдельный инструмент и плагины. Package scripts запускают
команды напрямую через npm, pnpm, Yarn или Bun. В современных frontend-проектах многие задачи закрываются framework CLI,
bundler и package scripts, но legacy-проекты могут все еще использовать task runners для сборки assets или интеграции.

**Полный ответ**

Package scripts из `package.json` предоставляют интерфейс запуска команд. Например, `npm run build` может вызывать
Angular CLI, Vite или другой сборщик, а `npm run lint && npm run build` задает простую последовательность с остановкой
при ошибке первой команды.

Task runner помогает, когда задач много и нужно описать порядок либо параллельность. Например, Gulp определяет задачи
как функции и позволяет объединить их через `series()` и `parallel()`. В монорепозитории Nx может строить граф задач и
использовать сохраненный результат сборки или проверки, если совпадают учитываемые входные данные. Кеширование требует
правильно определить inputs и outputs: изменение генератора кода должно инвалидировать зависящую от него задачу, даже
если собственные исходники проекта не изменились.

Для небольшого приложения нескольких npm-скриптов часто достаточно. При добавлении отдельного runner оценивают стоимость
его конфигурации, поддержку платформ и выигрыш в CI. Не нужно переносить обычную команду сборщика в новый слой
оркестрации только для единообразия.

Источники: [Gulp: Creating Tasks](https://gulpjs.com/docs/en/getting-started/creating-tasks/),
[Nx: Cache Task Results](https://nx.dev/docs/features/cache-task-results).

</td></tr></table>

</details>

### Node.js для frontend tooling

<details>
<summary>Что такое dev server?</summary><br>
<table><tr><td>

**Короткий ответ**

Локальный HTTP server для разработки с module transforms, source maps, watch и hot reload. Он оптимизирован для
feedback, а не безопасности, кеширования и production traffic. Его нельзя использовать как production hosting.

**Полный ответ**

Dev server запускает процесс Node, который следит за файлами, разрешает импорт и отдает преобразованный код браузеру.
Например, при изменении компонента Vite сообщает клиенту об обновленном модуле через HMR, а браузер получает только
необходимую часть графа. Сохранение состояния компонента зависит от интеграции с фреймворком; иногда нужна полная
перезагрузка.

В разработке удобно проксировать `/api` на локальный backend, избегая отдельных CORS-настроек для dev-среды. Однако
наличие такого proxy не означает, что запрос будет работать в production: там нужен свой reverse proxy или корректный
CORS. Dev server не должен быть открыт в публичную сеть с доступом к исходникам. См.
[Vite Features](https://vite.dev/guide/features.html).

</td></tr></table>

</details>

<details>
<summary>Почему frontend-проекту нужен Node.js?</summary><br>
<table><tr><td>

**Короткий ответ**

Node запускает package manager, compiler, linter, tests, dev server и production build. Результат затем выполняется в
browser и может не зависеть от Node. SSR-приложение дополнительно использует Node во время runtime.

**Полный ответ**

Node нужен прежде всего во время подготовки приложения. Например, npm устанавливает зависимости по lockfile, TypeScript
проверяет типы, Angular compiler анализирует шаблоны, а bundler пишет JavaScript и CSS. CI выполняет эти операции в
контролируемой версии Node. Сам браузер затем загружает статические файлы; установка Node на устройство пользователя не
нужна.

Граница меняется при SSR: серверный bundle выполняется в выбранном runtime, обрабатывает запросы и формирует HTML.
Поэтому версию runtime в production согласуют с зависимостями серверной сборки. Даже если приложение полностью
клиентское, стоит фиксировать версии Node и package manager в CI: несовместимость может изменить результат сборки до
первого запуска в браузере.

Node не является частью всякого frontend runtime: статический сайт можно отдать с CDN без Node-сервера. Подробнее:
[Angular SSR](https://angular.dev/guide/ssr).

</td></tr></table>

</details>

<details>
<summary>Как Node.js используется в Angular CLI?</summary><br>
<table><tr><td>

**Короткий ответ**

CLI запускается как Node program, читает workspace config и вызывает builders. TypeScript/Angular compiler, dev server и
test runner также работают в Node. Поддерживаемая Node version зависит от Angular version.

**Полный ответ**

Angular CLI читает `angular.json`, находит выбранный проект и запускает builder для target, например build, serve или
test. Builder получает конфигурацию проекта, пути и параметры из workspace; запускается в процессе Node. Angular
compiler проверяет шаблоны, современная application-сборка использует esbuild, а dev server Angular опирается на Vite. В
отличие от самостоятельного Vite-приложения, конфигурацией этого dev server управляет Angular builder.

Если проект работает на Angular 22, таблица совместимости требует Node ^22.22.3, ^24.15.0 или ^26.0.0 и
TypeScript >=6.0.0 <6.1.0; проверять нужно именно диапазоны установленной версии, а не только major. Использую локальную
версию CLI из проекта, а не случайную глобальную установку.

Когда `ng serve` работает, но `ng build` падает, проверяю выбранные targets и конфигурации, budgets, оптимизации и
типизацию. См. [Angular build](https://angular.dev/tools/cli/build),
[таблица совместимости](https://angular.dev/reference/versions).

</td></tr></table>

</details>

<details>
<summary>Как Node.js используется в Vite/Webpack/esbuild?</summary><br>
<table><tr><td>

**Короткий ответ**

Он запускает bundler process, читает файлы, разрешает modules и обслуживает plugins. Vite предоставляет dev server,
Webpack строит module graph, esbuild выполняет быстрые transforms/bundling. Production output предназначен для browser
или server target.

**Полный ответ**

У каждого инструмента есть собственная модель, но Node дает общие возможности: читать файлы и package.json, разрешать
зависимости, выполнять конфигурацию и plugins, обслуживать HTTP и watch. Webpack строит граф модулей с loaders и
plugins, esbuild выполняет трансформацию и сборку нативным кодом, Vite дает dev server и отдельный production build.
Реализация сборщика внутри Vite зависит от версии: нельзя считать, что все версии используют esbuild для всех стадий.

Например, при импорте CSS dev server может обновить стили без полного пересчета страницы, а production build выделить
CSS в отдельные файлы. TypeScript-трансформация не обязательно проверяет типы; проверку `tsc --noEmit` или проверку
шаблонов Angular выполняют отдельно.

Выбор инструмента зависит от framework integration, совместимости plugins, размера графа и результатов измерения, а не
только от скорости холодного старта. См. [Vite Features](https://vite.dev/guide/features.html).

</td></tr></table>

</details>

<details>
<summary>Чем dev server отличается от production build?</summary><br>
<table><tr><td>

**Короткий ответ**

Dev server часто преобразует modules по запросу и хранит часть данных в памяти. Production build минифицирует, хеширует,
оптимизирует и записывает deployable artifacts. Поведение окружения нужно проверять production build.

**Полный ответ**

Dev-режим оптимизирует скорость обратной связи, production-режим — доставку и выполнение готового приложения. Поэтому
код, который виден в dev, может быть удален при сборке, а ресурсы могут получить другие имена и пути.

В Vite переменная `import.meta.env.DEV` заменяется при сборке. Например:

```ts
if (import.meta.env.DEV) {
    console.log('dev-only-marker');
}

document.body.textContent = 'ready';
```

В стандартной production-сборке недостижимая ветка удаляется. Переменные `VITE_*` доступны клиентскому коду; их нельзя
использовать для передачи секретов. Если нужно менять URL backend после выкладки одного артефакта на несколько
окружений, использую публичный runtime config, а не рассчитываю на изменение переменной Node после сборки.

Проверяю именно production артефакт: загрузку assets по реальному base URL, lazy routes, кеширование и навигацию при
прямом открытии вложенного маршрута. См. [Vite env and modes](https://vite.dev/guide/env-and-mode).

</td></tr></table>

</details>

<details>
<summary>Почему код, который работает в Node.js, может не работать в браузере?</summary><br>
<table><tr><td>

**Короткий ответ**

Browser не предоставляет fs, process, CommonJS resolution и unrestricted sockets. Также действуют CORS, CSP и sandbox.
Bundler polyfills не следует считать автоматическими или бесплатными.

**Полный ответ**

Node и браузер исполняют JavaScript, но предоставляют разные API. В Node можно прочитать файл через `node:fs`; браузер
не может автоматически получить доступ к файловой системе компьютера, даже если исходник компилируется TypeScript.

Например, код загрузки конфигурации с диска размещаю в отдельном серверном модуле. Клиенту отдаю только публичные данные
через HTTP. Недостаточно спрятать обращение к файловой системе в ветке условия, если браузерный bundle все равно
импортирует серверную зависимость. Проверяю граф импортов и разные entry points.

Совместимость синтаксиса и совместимость API — разные задачи: transpiler может преобразовать современный синтаксис, но
не даст браузеру право читать произвольные файлы. Полноценная замена Node API в клиенте невозможна в общем случае. См.
[Node globals](https://nodejs.org/api/globals.html), [Vite Features](https://vite.dev/guide/features.html).

</td></tr></table>

</details>

<details>
<summary>Почему код, который работает в браузере, может не работать в Node.js?</summary><br>
<table><tr><td>

**Короткий ответ**

В Node обычно нет window, document, DOM, layout и browser storage. SSR-код должен изолировать browser-only API.
Некоторые Web APIs появляются в новых Node versions, но их поддержку нужно проверять.

**Полный ответ**

Node поддерживает многие Web API, например `fetch`, URL и AbortController, но не полноценный DOM и layout браузера. Даже
наличие одноименного API не гарантирует одинаковое поведение: запрос на сервере не подчиняется браузерной политике CORS,
а хранение данных на сервере не является изолированным хранилищем пользовательской вкладки.

Пример безопасной проверки доступности DOM:

```ts
export function viewportWidth(): number | undefined {
    return typeof window === 'undefined' ? undefined : window.innerWidth;
}
```

При SSR нельзя превращать результат такой проверки в различающийся HTML первого рендера, если это нарушит hydration. В
Angular операции чтения размеров можно выполнять после рендера через `afterNextRender`, а первоначальные данные и
разметку делать согласованными. Проверяю код и в Node, и в браузерном окружении. Для request-specific состояния не
использую глобальные переменные сервера. См. [Angular SSR](https://angular.dev/guide/ssr).

</td></tr></table>

</details>

<details>
<summary>Когда scaffolding tools полезны, а когда вредят?</summary><br>
<table><tr><td>

**Короткий ответ**

Scaffolding tools полезны, когда создают повторяемую структуру components, features, libraries или tests по текущим
командным conventions. Они вредят, если генерируют много непонятного boilerplate или закрепляют устаревшую архитектуру.
Генератор должен отражать живую codebase, а не исторические привычки.

**Полный ответ**

Scaffolding полезен для операций, которые повторяются и должны соблюсти одинаковые правила: создать
standalone-компонент, добавить тест или библиотеку с корректной конфигурацией. В Angular schematics описывают входные
параметры и преобразования дерева файлов; dry-run показывает ожидаемые изменения до их записи.

Например, перед созданием компонента выполняю `ng generate component account --dry-run` из Angular workspace и проверяю
выбранный проект, расположение и состав файлов. Затем генератор можно запускать без dry-run, а результат проверить
обычной сборкой и тестом. Если шаблон создает абстракции, которые никто не использует, их не стоит добавлять на всякий
случай.

Генератор должен уменьшать количество ручных действий, но не скрывать архитектурные решения. Для командного генератора
проверяю повторный запуск и конфликт имени: существующие файлы нельзя молча перезаписывать. См.
[Angular schematics authoring](https://angular.dev/tools/cli/schematics-authoring).

</td></tr></table>

</details>

### HTTP server, networking и curl

<details>
<summary>Что такое idempotency?</summary><br>
<table><tr><td>

**Короткий ответ**

Операция идемпотентна, если повтор одного и того же запроса имеет тот же ожидаемый итоговый эффект. Это важно для
retries при сетевой неопределенности. API может использовать idempotency key для безопасного повторения создания
платежа.

**Полный ответ**

Идемпотентность описывает итог операции, а не количество ее вызовов или идентичность ответов. Например, первый
`DELETE /drafts/42` может вернуть 204, повторный — 404. В обоих случаях черновика уже нет.

Если соединение оборвалось после отправки запроса, клиент не знает, успел ли сервер выполнить операцию. Для повторного
`POST /orders` без специального контракта это риск создания двух заказов. Сервер может поддерживать ключ
идемпотентности: сохранять результат вместе с ключом, владельцем и отпечатком тела запроса. Запись ключа и
бизнес-операция должны быть атомарны, иначе параллельные повторы могут создать дубликаты. Повтор с другим телом нельзя
считать той же операцией.

Даже идемпотентные запросы требуют ограниченного числа повторов и пауз между ними. Идемпотентность не гарантирует, что
ответ не изменится, что запрос пройдет авторизацию повторно или что параллельные изменения других клиентов сохранятся.

См. [RFC 9110, раздел 9.2.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2).

</td></tr></table>

</details>

<details>
<summary>Что такое HSTS и зачем браузер проверяет HSTS list?</summary><br>
<table><tr><td>

**Короткий ответ**

HSTS (HTTP Strict Transport Security) говорит браузеру обращаться к сайту только по HTTPS. Если domain есть в preloaded
HSTS list или браузер уже получил Strict-Transport-Security, попытка http:// будет локально повышена до https:// до
сетевого запроса.

**Полный ответ**

Политика HSTS хранится в браузере для имени хоста. Сервер передает ее в ответе по HTTPS, например:

```http
Strict-Transport-Security: max-age=31536000; includeSubDomains
```

После успешного защищенного соединения браузер запоминает политику на указанное время. Следующая попытка открыть
`http://` для этого хоста будет заменена на `https://` до отправки обычного HTTP-запроса. `includeSubDomains`
распространяет политику и на поддомены. Заголовок, полученный по незащищенному HTTP, не устанавливает HSTS.

Перенаправление 301 обычно требует первого HTTP-запроса к серверу. HSTS защищает последующие обращения, а встроенный в
браузер preload-список может защитить уже первое обращение к заранее известному домену. HSTS не устраняет необходимость
проверки TLS-сертификата.

Перед долгим `max-age` и `includeSubDomains` проверяют, что HTTPS действительно работает на всех затрагиваемых хостах.
Иначе после включения политики часть сервиса может стать недоступна, а простой откат серверной конфигурации не сразу
отменит уже сохраненную политику у клиентов. Preload требует отдельного штатного процесса добавления и удаления из
списков браузеров.

Источник: [RFC 6797: HTTP Strict Transport Security](https://www.rfc-editor.org/rfc/rfc6797.html).

</td></tr></table>

</details>

<details>
<summary>Что такое <code>ETag</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

ETag — validator версии ресурса. Клиент может отправить If-None-Match, и сервер вернет 304 Not Modified, если ресурс не
изменился. Это экономит body transfer, но оставляет network round trip, поэтому для content-hashed assets часто выгоднее
долгий cache lifetime.

**Полный ответ**

`ETag` (entity tag) идентифицирует конкретное представление ресурса. Сервер может строить его из номера ревизии или хеша
содержимого, но клиенту следует воспринимать значение как непрозрачную строку.

Например, для ответа на `GET /api/profile` сервер возвращает `ETag: "profile-v3"`. При повторной проверке клиент
передает `If-None-Match: "profile-v3"`. Если представление осталось прежним, сервер возвращает 304 без тела; после
изменения профиля — 200 с новым телом и ETag. Это экономит передачу данных, но сохраняет сетевой запрос.

Сильный ETag (`"v3"`) подходит и для защиты от конкурентной записи через `If-Match`. Если запрос обновления содержит
устаревший тег, сервер отклоняет его с 412. Слабый ETag (`W/"v3"`) может означать семантически эквивалентное
представление, даже если его байты различаются. Для `If-None-Match` применяется слабое сравнение, для `If-Match` —
сильное. Нельзя использовать общий тег для разных представлений, если это нарушает выбранный тип сравнения.

Подробнее: [RFC 9110, разделы 8.8.3 и 13](https://www.rfc-editor.org/rfc/rfc9110.html#section-8.8.3).

</td></tr></table>

</details>

<details>
<summary>Что такое <code>Expires</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Expires задает абсолютную дату, после которой response считается устаревшим. В современных приложениях чаще предпочитают
Cache-Control, потому что относительные правила проще и надежнее при разнице часов между системами. Если оба header
присутствуют, Cache-Control обычно имеет приоритет.

**Полный ответ**

`Expires` задает дату, после которой ответ перестает считаться свежим. При обычном расчете срока свежести кеш учитывает
разницу между `Expires` и `Date`, а при выдаче — уже накопленный возраст ответа.

```http
Date: Fri, 01 Jan 2027 12:00:00 GMT
Expires: Fri, 01 Jan 2027 12:10:00 GMT
Cache-Control: max-age=60
```

В этом примере срок свежести составляет 60 секунд, а не 10 минут. Если есть `max-age`, он имеет приоритет над `Expires`;
в общем кеше `s-maxage` имеет приоритет над обоими. Для свежего ответа повторный запрос может не понадобиться.
Устаревший ответ не обязательно удаляется: при наличии валидатора его можно заново проверить.

![Как кеш выбирает срок свежести при наличии нескольких заголовков](assets/http-cache-freshness.png)

При проверке заголовков в DevTools стоит смотреть не только дату истечения, но и фактическую политику, `Age` и сетевые
запросы. Серверу не нужно вручную синхронизировать часы клиента для работы `max-age`.

См. [RFC 9111, раздел 4.2.1](https://www.rfc-editor.org/rfc/rfc9111.html#section-4.2.1).

</td></tr></table>

</details>

<details>
<summary>Из чего состоит HTTP request?</summary><br>
<table><tr><td>

**Короткий ответ**

Request line содержит method, target и HTTP version, затем идут headers и optional body. URL включает path и query
params. Host, authorization и content metadata передаются headers.

**Полный ответ**

В HTTP/1.1 запрос начинается строкой метода, цели запроса и версии протокола. Затем идут заголовки, пустая строка и,
если предусмотрено семантикой метода и сообщением, тело. Например, для JSON:

```http
POST /api/items HTTP/1.1
Host: example.test
Content-Type: application/json
Content-Length: 11

{"count":2}
```

`Content-Length` измеряется в байтах; здесь ASCII-тело занимает 11 байт, а кириллица может занимать больше.
`Content-Type` описывает формат тела, но не гарантирует корректный JSON или соответствие бизнес-схеме. В Node.js
заголовки доступны до окончания чтения потока тела. Серверу следует ограничивать его размер и проверять данные только
после считывания необходимых байтов.

В HTTP/2 и HTTP/3 текстовой request line нет: метод, путь и authority передаются псевдозаголовками, тело — отдельными
фреймами или данными потока. Семантика метода и заголовков сохраняется.

См. [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html), [RFC 9112](https://www.rfc-editor.org/rfc/rfc9112.html).

</td></tr></table>

</details>

<details>
<summary>Из чего состоит HTTP response?</summary><br>
<table><tr><td>

**Короткий ответ**

Status line содержит HTTP version и status code, затем идут response headers и optional body. Headers описывают content,
cache, cookies и transport metadata. Body может содержать JSON, HTML, файл или stream.

**Полный ответ**

В HTTP/1.1 status line содержит версию, числовой статус и необязательную для интерпретации reason phrase. После
заголовков и пустой строки передается тело, если статус и метод допускают его.

```http
HTTP/1.1 200 OK
Content-Type: application/json
Content-Length: 11

{"count":2}
```

Статус и тело отвечают за разные вещи: 200 сообщает об успешном выполнении запроса, но JSON еще нужно проверить по
схеме. `Content-Length` описывает байты представления, а не число символов JavaScript. Для HEAD, 204 и 304 тело не
передается. Ответ HEAD может при этом сообщать длину представления, которое вернул бы GET.

В Node.js после отправки заголовков нельзя изменить статус поздней ошибкой. Поэтому сервер сначала проверяет необходимые
условия, затем начинает потоковую передачу. Если поток оборвался, клиенту нельзя считать частичные данные полным
ответом. HTTP/2 и HTTP/3 используют псевдозаголовок `:status`, а не текстовую строку статуса.

См. [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html), [RFC 9112](https://www.rfc-editor.org/rfc/rfc9112.html).

</td></tr></table>

</details>

<details>
<summary>Чем <code>OPTIONS</code> и <code>HEAD</code> отличаются от основных HTTP methods?</summary><br>
<table><tr><td>

**Короткий ответ**

OPTIONS запрашивает поддерживаемые возможности ресурса или используется браузером для CORS preflight. HEAD похож на GET,
но возвращает только headers без body, что полезно для проверки metadata, cache и доступности ресурса. Оба метода важны
для инфраструктуры, но редко являются основными product actions.

**Полный ответ**

Оба метода считаются безопасными: клиент не запрашивает изменение состояния ресурса.

- `HEAD` запрашивает метаданные того же представления, которое вернул бы `GET`, но без тела ответа. Например, сервер
  может вернуть `Content-Length: 5000000` для файла, не передавая эти 5 МБ. Заголовок не означает, что столько байтов
  пришло в ответе на `HEAD`. Сервер может опустить заголовки, вычисляемые только при генерации тела.
- `OPTIONS` позволяет запросить возможности ресурса. Для обычного `OPTIONS` сервер может указать
  `Allow: GET, HEAD, PUT`. При CORS preflight браузер проверяет другое: разрешает ли сервер конкретному origin выполнить
  запрос с выбранным методом и заголовками.

Например, перед cross-origin `PUT` с JSON браузер отправляет `OPTIONS` с `Origin`, `Access-Control-Request-Method: PUT`
и `Access-Control-Request-Headers: content-type`. Сервер может ответить:

```http
HTTP/1.1 204 No Content
Access-Control-Allow-Origin: https://app.example
Access-Control-Allow-Methods: PUT
Access-Control-Allow-Headers: content-type
```

Ответ `204` только с `Allow: PUT` не проходит эту проверку: браузер не отправит последующий `PUT`. Успешный preflight,
наоборот, еще не гарантирует авторизацию или успешность самого запроса. При обычном `GET` без специальных заголовков
preflight может вообще не понадобиться.

Источники: [RFC 9110, методы HEAD и OPTIONS](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.3.2),
[Fetch Standard, CORS-preflight fetch](https://fetch.spec.whatwg.org/#cors-preflight-fetch).

</td></tr></table>

</details>

<details>
<summary>Какие HTTP methods обычно идемпотентны?</summary><br>
<table><tr><td>

**Короткий ответ**

GET, HEAD, PUT, DELETE и OPTIONS определены как идемпотентные по семантике, PATCH может быть таким по контракту, POST
обычно нет. Идемпотентность не означает одинаковый response: DELETE повторно может вернуть другой status.

**Полный ответ**

GET, HEAD, OPTIONS и TRACE относятся к безопасным и идемпотентным методам; PUT и DELETE идемпотентны по семантике, но
меняют состояние ресурса. Безопасность метода означает, что клиент не запрашивает изменение состояния, хотя сервер может
вести журнал запросов. Идемпотентность относится к повторению ожидаемого эффекта.

Например, PUT с полным представлением `{"enabled":true}` дважды устанавливает одно состояние. PATCH с операцией
«увеличить счетчик на 1» изменяет результат при каждом повторе, а операция «установить значение true» может быть
идемпотентной по контракту. POST с надежным ключом идемпотентности также может поддерживать безопасный повтор именно
этой операции.

При сетевом сбое повтор PUT допустим по семантике, но может затереть промежуточную запись другого клиента. Для защиты от
такой гонки используют версию ресурса или условие `If-Match` с ETag. Ответ 412 требует обработать конфликт, а не
бесконечно повторять устаревшие данные.

См. [RFC 9110, раздел 9.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2).

</td></tr></table>

</details>

<details>
<summary>Как использовать curl для проверки HTTP API?</summary><br>
<table><tr><td>

**Короткий ответ**

curl позволяет отправить запрос вне приложения и увидеть, проблема находится в API, сети или frontend-коде.

**Полный ответ**

`curl` отправляет HTTP-запрос без браузера. Подходит для проверки статуса, заголовков, тела ответа и доступности API
независимо от frontend-кода.

```bash
curl -i https://api.example.com/users
curl -i -H 'If-None-Match: "v1"' https://api.example.com/catalog
curl --fail-with-body --json '{"name":"Max"}' https://api.example.com/users
```

`-i` выводит заголовки вместе с телом, `-v` показывает детали соединения и отправленные заголовки, `--json` задает
JSON-тело и соответствующие заголовки. С `-I` отправляется HEAD, поэтому по нему нельзя судить о наличии тела у GET.

Для CI проверь код завершения команды: по умолчанию успешная передача ответа HTTP 404 завершает curl с кодом 0. С
`--fail-with-body` для 404 получишь ненулевой код 22 и тело ошибки. Для диагностики времени можно вывести выбранные
показатели через `-w`, например:

```bash
curl -sS -o /dev/null -w 'HTTP %{http_code}, total %{time_total}s\n' https://api.example.com/users
```

Если прямой запрос работает, а frontend нет, проверь URL, cookies, заголовки, CORS и preflight в DevTools. curl не
применяет браузерную политику CORS, поэтому его успешный ответ еще не доказывает, что браузер разрешит прочитать этот
ответ. Не копируй реальные токены и cookies в общий лог `-v`.

Источник: [curl man page](https://curl.se/docs/manpage.html).

</td></tr></table>

</details>

<details>
<summary>Чем HTTP отличается от HTTPS?</summary><br>
<table><tr><td>

**Короткий ответ**

HTTPS передает HTTP внутри защищенного TLS-соединения. Оно шифрует трафик, подтверждает подлинность сервера сертификатом
и защищает данные от незаметного изменения в пути.

**Полный ответ**

HTTP определяет смысл запросов и ответов: методы, заголовки, коды статуса, кеширование. HTTPS сохраняет эту семантику,
но защищает обмен между клиентом и сервером. В HTTP/1.1 и HTTP/2 это TLS поверх TCP; HTTP/3 использует QUIC с TLS 1.3.

При установлении обычного нового TLS-соединения клиент проверяет сертификат, доверие к цепочке сертификатов, срок
действия и соответствие запрошенному имени сервера. Например, сертификат для `localhost` не подтверждает подлинность
`other.example`. Сам факт шифрования без проверки выбранного сервера не защищает от подмены.

TLS обеспечивает конфиденциальность и целостность передаваемых данных между участниками защищенного соединения. При
TLS-терминации на CDN или reverse proxy соединение от прокси до приложения является отдельным участком: его защиту нужно
настраивать отдельно. HTTPS не исправляет XSS, слабую авторизацию, утечку на сервере и не скрывает все сетевые
метаданные.

Источники: [RFC 9110: HTTPS](https://www.rfc-editor.org/rfc/rfc9110.html#section-4.2.2),
[RFC 8446](https://www.rfc-editor.org/rfc/rfc8446.html).

</td></tr></table>

</details>

<details>
<summary>Как устроены TCP/IP и HTTP?</summary><br>
<table><tr><td>

**Короткий ответ**

Упрощенная модель TCP/IP:

**Полный ответ**

Упрощенная модель TCP/IP:

1. Прикладной уровень: HTTP, DNS, WebSocket.
2. Транспортный уровень: TCP или UDP.
3. Сетевой уровень: IP и маршрутизация пакетов.
4. Канальный уровень: передача кадров внутри локальной сети.

HTTP — протокол прикладного уровня с моделью request/response. Клиент отправляет метод, URL, заголовки и при
необходимости body; сервер возвращает status code, заголовки и body.

HTTPS — HTTP поверх защищенного TLS-соединения. TCP обеспечивает надежную упорядоченную доставку для HTTP/1.1 и HTTP/2;
HTTP/3 использует QUIC поверх UDP.

TCP устанавливает соединение, гарантирует порядок и повторную доставку потерянных данных. UDP отправляет datagrams без
таких гарантий, но с меньшими накладными расходами.

В модели OSI HTTP относится к прикладному уровню, TCP/UDP - к транспортному, IP - к сетевому.

Для frontend-разработчика важны методы, коды ответа, заголовки, кеширование, cookies, CORS, TLS, сжатие и понимание
того, что количество и размер запросов влияют на производительность.

</td></tr></table>

</details>

<details>
<summary>Как работает DNS lookup?</summary><br>
<table><tr><td>

**Короткий ответ**

DNS lookup преобразует hostname в IP-адрес. Браузер и ОС сначала проверяют свои кеши, затем resolver обращается к
настроенному DNS-серверу, который может вернуть ответ из кеша или выполнить recursive lookup через DNS hierarchy.

**Полный ответ**

DNS сопоставляет доменное имя с записями разных типов. A содержит IPv4-адрес, AAAA — IPv6-адрес, CNAME связывает имя с
другим доменным именем. У приложения, браузера либо ОС может уже быть подходящий результат; иначе обращение передается
рекурсивному резолверу.

Если резолвер не знает ответа и не имеет нужных данных в кеше, он может последовательно обращаться к корневому серверу,
серверу доменной зоны верхнего уровня и авторитетному серверу домена. При попадании в кеш повторить всю цепочку не
требуется. TTL записи ограничивает срок использования кешированных данных, поэтому смена адреса не сбрасывает
сохраненные ответы у всех клиентов одновременно.

![Разрешение доменного имени и кеш](assets/dns-resolution.png)

В Node.js важно различать `dns.lookup()` и `dns.resolve4()`. Первый обращается к механизму разрешения имен ОС, который
может использовать локальные файлы и кеши. Второй отправляет DNS-запрос через DNS-резолвер; с `{ttl: true}` возвращает
IPv4-адреса и TTL отдельных записей.

На локальном DNS-стенде два вызова `Resolver.resolve4('example.test', {ttl: true})` получили разные тестовые адреса
`192.0.2.1` и `192.0.2.2` с TTL 30. Стенд получил два запроса, а `lookup('localhost')` не обращался к нему: отдельный
`Resolver` не меняет механизм ОС. Это не эксперимент с кешированием браузера или реального рекурсивного сервера.

Источники: [RFC 1034: Domain Names](https://www.rfc-editor.org/rfc/rfc1034.html),
[Node.js DNS](https://nodejs.org/api/dns.html#implementation-considerations).

</td></tr></table>

</details>

<details>
<summary>Зачем frontend-разработчику понимать DNS?</summary><br>
<table><tr><td>

**Короткий ответ**

DNS влияет на latency первого запроса к origin, API, CDN, fonts и analytics. Много разных domains увеличивает число DNS
lookup, TCP/TLS setup и риск частичных сбоев.

**Полный ответ**

Загрузка изображения, скрипта или данных с нового origin может потребовать разрешения доменного имени, создания
соединения и защищенного рукопожатия. Если соединение уже открыто, эти этапы могут отсутствовать. Поэтому задержку
первого запроса нельзя автоматически приписать медленному API.

Для диагностики в Resource Timing сравнивают `domainLookupEnd - domainLookupStart`, `connectEnd - connectStart` и время
от отправки запроса до начала ответа. Нулевая длительность DNS может означать кеш, локальный ресурс или повторное
использование соединения. Для ресурсов другого origin некоторые поля скрыты без разрешающего `Timing-Allow-Origin`.

Если шрифт или API критичны для первого экрана, `dns-prefetch` подсказывает браузеру заранее разрешить имя, а
`preconnect` позволяет заранее начать установление соединения. Это подсказки, а не гарантии. Не стоит добавлять
`preconnect` ко всем сторонним ресурсам: неиспользованные соединения тоже расходуют ресурсы браузера и сервера.

При смене CDN или IP полезно сравнить фактические ответы разных резолверов и оставшийся TTL, затем проверить TLS и
доступность API по тому адресу, который получил клиент. Это помогает отличить задержку DNS от ошибки уже на HTTP-уровне.

Источник: [W3C Resource Timing](https://www.w3.org/TR/resource-timing/).

</td></tr></table>

</details>

<details>
<summary>Что происходит перед отправкой HTTP-запроса по HTTPS?</summary><br>
<table><tr><td>

**Короткий ответ**

Браузер открывает или переиспользует соединение с origin. Если нового соединения избежать нельзя, сначала
устанавливается transport connection, затем выполняется TLS handshake: выбирается версия TLS и cipher suite, проверяется
certificate chain, согласуются ключи шифрования и имя сервера через SNI.

**Полный ответ**

Для нового соединения HTTP/1.1 или HTTP/2 обычно сначала нужно получить IP-адрес, открыть TCP-соединение и установить
TLS. Во время TLS handshake клиент передает имя сервера через SNI, согласует параметры защиты и проверяет подлинность
сервера. Расширение ALPN позволяет согласовать прикладной протокол, например `h2` или `http/1.1`.

При обычном полном рукопожатии запрос приложения следует после установления защищенного канала. Есть исключение: при
возобновлении TLS 1.3 возможно отправить early data (0-RTT), если обе стороны это поддерживают. У таких данных есть риск
повторного воспроизведения, поэтому нельзя считать произвольную изменяющую состояние операцию безопасной для ранней
отправки. HTTP/3 устанавливает соединение через QUIC, а не через отдельное TCP-соединение.

Для уже открытого подходящего соединения повторные DNS, TCP и TLS могут вообще не понадобиться. В DevTools смотрите на
DNS, соединение, SSL и ожидание первого байта отдельно: большая задержка до первого байта не доказывает, что
API-обработчик медленно исполняет бизнес-логику.

Источники: [RFC 8446: 0-RTT](https://www.rfc-editor.org/rfc/rfc8446.html#section-2.3),
[RFC 9113: HTTP/2 over TLS](https://www.rfc-editor.org/rfc/rfc9113.html#section-3.2).

</td></tr></table>

</details>

<details>
<summary>Чем TCP отличается от UDP в контексте HTTP?</summary><br>
<table><tr><td>

**Короткий ответ**

TCP дает надежный упорядоченный byte stream: потерянные данные повторно передаются, а приложение получает их в порядке.
HTTP/1.1 и HTTP/2 обычно работают поверх TCP.

**Полный ответ**

| Свойство              | TCP                                                          | UDP                  |
| --------------------- | ------------------------------------------------------------ | -------------------- |
| Данные для приложения | Поток байтов                                                 | Отдельные датаграммы |
| Доставка и порядок    | Надежная доставка по порядку в рамках работающего соединения | Не гарантируются     |
| Протоколы HTTP        | HTTP/1.1 и HTTP/2                                            | HTTP/3 через QUIC    |

В TCP границы двух вызовов `write()` не обязаны совпадать с границами событий чтения. Приложению нужен протокол, который
сам определяет, где заканчивается сообщение. UDP сохраняет границы каждой доставленной датаграммы, но порядок их
доставки и получение всех датаграмм не гарантирует.

QUIC использует UDP как транспорт и самостоятельно управляет надежными потоками, шифрованием и перегрузкой сети. Поэтому
HTTP/3 не становится ненадежным только из-за UDP. На локальном Node.js 24.24.0 две UDP-датаграммы `ab` и `cd` были
прочитаны как два отдельных сообщения; этот опыт не проверяет потери или порядок в реальной сети.

Источники: [RFC 9293 (TCP)](https://www.rfc-editor.org/rfc/rfc9293.html),
[RFC 768 (UDP)](https://www.rfc-editor.org/rfc/rfc768.html),
[RFC 9000 (QUIC)](https://www.rfc-editor.org/rfc/rfc9000.html).

</td></tr></table>

</details>

<details>
<summary>Что происходит, если сетевой пакет потерялся?</summary><br>
<table><tr><td>

**Короткий ответ**

Для TCP потеря приводит к повторной передаче и увеличению latency; данные выше по стеку будут ждать недостающий кусок. В
HTTP/2 поверх TCP потеря может задержать несколько streams на одном соединении.

**Полный ответ**

TCP восстанавливает недостающие данные: более поздние байты могут уже находиться у получателя, но приложение не получит
их в обход пропущенного участка. Если по этому соединению идут несколько запросов HTTP/2, задерживаются и другие потоки,
чьи данные находятся после пропуска в общем потоке TCP.

QUIC отслеживает порядок отдельно внутри каждого потока. При потере пакета с данными только одного потока другие могут
продолжить работу, если их данные получены. Потеря пакета с данными нескольких потоков затронет все эти потоки; общий
контроль перегрузки тоже способен снизить скорость всего соединения.

![Как потеря данных задерживает потоки HTTP/2 и HTTP/3](assets/packet-loss-streams.png)

Повторная передача на транспортном уровне не равна повторному HTTP-запросу. Если соединение оборвалось после обработки
POST, клиент может не получить ответ, хотя операция уже выполнена. На локальном HTTP-стенде сервер дважды увеличил
счетчик после двух одинаковых POST: каждый раз соединение закрывалось без ответа. Это имитация неполученного ответа
приложения, а не эксперимент с потерей сетевых пакетов.

При повторе создания заказа нужен согласованный с сервером механизм идемпотентности; один клиентский timeout не отменяет
уже совершенную операцию.

Источники: [RFC 9293](https://www.rfc-editor.org/rfc/rfc9293.html),
[RFC 9000, раздел 13](https://www.rfc-editor.org/rfc/rfc9000.html#section-13).

</td></tr></table>

</details>

<details>
<summary>Как выглядит минимальный HTTP request?</summary><br>
<table><tr><td>

**Короткий ответ**

Минимально важны method, request target, HTTP version и Host для HTTP/1.1:

**Полный ответ**

Для обычного GET в HTTP/1.1 достаточно строки запроса, обязательного заголовка Host и пустой строки после заголовков:

```http
GET /products?limit=10 HTTP/1.1
Host: example.com

```

Первая строка содержит метод, целевой ресурс (включая query string) и версию протокола. В сетевом представлении каждая
строка заканчивается `\r\n`, а конец заголовков обозначает `\r\n\r\n`. Host помогает серверу выбрать виртуальный хост,
когда один IP обслуживает несколько имен.

На локальном Node.js 24.24.0 этот запрос через TCP-сокет получил 200. Тот же запрос без Host получил 400 и не дошел до
HTTP-обработчика. Это проверка конкретной реализации на соответствие требованию HTTP/1.1.

Обычный браузер добавляет заголовки по ситуации: например, Accept, Cookie, Origin или If-None-Match. HTTP/2 и HTTP/3
передают заголовки в другом формате, поэтому эту текстовую запись нельзя воспринимать как описание их байтов на проводе.

Источник: [RFC 9112, структура HTTP/1.1 и строка запроса](https://www.rfc-editor.org/rfc/rfc9112.html).

</td></tr></table>

</details>

<details>
<summary>Что означают <code>Date</code> и <code>Age</code> в HTTP headers?</summary><br>
<table><tr><td>

**Короткий ответ**

Date показывает время формирования response на сервере или proxy. Age показывает, сколько секунд response уже находится
в cache, например в CDN. Эти headers помогают понять, пришел ли ответ из cache и насколько он свежий.

**Полный ответ**

Date — время формирования HTTP-сообщения, а Age — оценка возраста ответа в секундах. Age учитывает время нахождения в
промежуточных кешах и задержки передачи, а не только время работы последнего CDN.

Например, при `Cache-Control: max-age=60` и `Age: 45` у ответа остается примерно 15 секунд свежести, если получатель не
учел дополнительные задержки. Это не время жизни объекта в базе данных и не момент последнего изменения ресурса. Для
последнего существует отдельный заголовок Last-Modified.

Нельзя считать отсутствие Age доказательством обращения к origin: статус кеша зависит от всей цепочки. При отладке
расхождений полезно смотреть Cache-Control, Age, Date, ETag и Vary вместе. Серверу не следует заменять Age временем
обработки запроса или вычислять свежесть только как разность локальных часов и Date.

См. [RFC 9111, раздел 4.2.3](https://www.rfc-editor.org/rfc/rfc9111.html#section-4.2.3).

</td></tr></table>

</details>

<details>
<summary>Почему раньше ассеты разносили по нескольким доменам?</summary><br>
<table><tr><td>

**Короткий ответ**

В HTTP/1.1 браузеры ограничивали число одновременных соединений к одному host, поэтому domain sharding помогал качать
больше файлов параллельно. Цена — дополнительные DNS lookup, TLS handshakes, cookies и сложность кеширования. В
современных проектах этот прием чаще вреден.

**Полный ответ**

В HTTP/1.1 браузеры поддерживали ограниченное число TCP-соединений к одному серверу. Ответы на запросы, отправленные по
одному соединению с pipelining, должны сохранять порядок. Поэтому дополнительные соединения позволяли загружать больше
ресурсов параллельно, а отдельные имена вроде `img1.example.com` и `img2.example.com` использовали для обхода
ограничения конкретных реализаций браузеров.

Цена приема: дополнительные разрешения имен, установление соединений, TLS и нагрузка на сервер. Если файл доступен с
нескольких разных URL, кеш браузера не обязан считать их одним ресурсом. Разделение доменов также увеличивает число
конфигураций сертификатов и правила доступа к ресурсам.

Не переносите этот прием автоматически на HTTP/2 и HTTP/3. Отдельный CDN может быть оправдан географией, кешированием
или владельцем ресурса. Искусственное дробление одного набора статических файлов ради параллельности требует измерений.

Источник: [RFC 9112: Concurrency](https://www.rfc-editor.org/rfc/rfc9112.html#section-9.4).

</td></tr></table>

</details>

<details>
<summary>Что такое domain prefetch?</summary><br>
<table><tr><td>

**Короткий ответ**

Domain prefetch заранее выполняет DNS lookup для origin, который скоро может понадобиться. Это может сократить задержку
первого запроса к стороннему домену, но лишние hints расходуют ресурсы и могут раскрывать будущие переходы. Для более
критичных ресурсов иногда уместнее preconnect.

**Полный ответ**

Для предварительного разрешения имени стороннего сервера используют HTML-подсказку `dns-prefetch`:

```html
<link
    href="//cdn.example.com"
    rel="dns-prefetch"
/>
```

Браузер может начать DNS lookup до того, как встретит запрос к файлу с этого домена. Подсказка не загружает файл и не
требует открытия TLS-соединения. Для критически важного стороннего origin существует более дорогая подсказка
`preconnect`: браузер может заранее подготовить и соединение. А `preload` относится к конкретному ресурсу текущей
страницы.

Эффект зависит от DNS-кеша, открытых соединений, политики браузера и от того, действительно ли ресурс скоро понадобится.
Подсказки не гарантируют выполнение сетевой операции. Избыточные подсказки могут занимать ресурсы и заранее сообщать
DNS-инфраструктуре о возможных доменах назначения.

Проверяйте результат в сетевом профиле на холодном и обычном повторном посещениях, а не число добавленных элементов
`link`. Нулевая DNS-задержка при повторном посещении сама по себе не доказывает работу подсказки.

Источник: [HTML Standard: dns-prefetch](https://html.spec.whatwg.org/multipage/links.html#link-type-dns-prefetch).

</td></tr></table>

</details>

<details>
<summary>Что происходит, если HTML ссылается на ресурсы с других доменов?</summary><br>
<table><tr><td>

**Короткий ответ**

Для каждого нового origin браузеру могут понадобиться отдельные DNS lookup, connection setup и TLS handshake. CSS,
scripts, images, fonts и API-запросы также подчиняются mixed content, CORS, CORP/CORB, CSP и cookie rules.

**Полный ответ**

Браузер разрешает адрес ресурса, выбирает соединение и загружает данные. Другой origin определяется схемой, хостом и
портом; новый origin не обязательно требует нового физического соединения. Например, HTTP/2 поддерживает
переиспользование соединения при выполнении условий протокола и сертификата.

Способ использования ответа зависит от типа ресурса. Обычное изображение с другого origin может отобразиться без
разрешающего заголовка CORS, но чтение пикселей через canvas ограничено. Для `fetch()` в режиме CORS JavaScript получает
ответ только при успешной проверке разрешений. CSP, mixed content и CORP могут отдельно ограничивать загрузку ресурсов.

В локальном Chromium проверены два GET-запроса на другой порт. Оба дошли до сервера и получили JSON; JavaScript смог
прочитать ответ только там, где сервер вернул `Access-Control-Allow-Origin` с origin страницы. Поэтому сообщение CORS в
консоли само по себе не доказывает, что запрос не был отправлен. Серверу нельзя считать CORS заменой проверке доступа.

При диагностике смотрите Network: прислан ли запрос, есть ли preflight, какой status и заголовки вернул сервер. Для
запросов с credentials действуют дополнительные правила CORS и cookies; `Access-Control-Allow-Origin: *` нельзя
использовать для разрешенного чтения credentialed response.

Источники: [Fetch: CORS protocol](https://fetch.spec.whatwg.org/#http-cors-protocol),
[HTML: CORS settings attributes](https://html.spec.whatwg.org/multipage/urls-and-fetching.html#cors-settings-attributes).

</td></tr></table>

</details>

<details>
<summary>Что делает сервер после получения HTTP request?</summary><br>
<table><tr><td>

**Короткий ответ**

Server или edge layer принимает request, разбирает method, path, headers и body, применяет routing, authentication,
authorization, validation, business logic и обращение к данным. Затем формирует status code, response headers и body.

**Полный ответ**

До приложения запрос может пройти через балансировщик, обратный прокси или кеш. Например, кеш может ответить на GET
самостоятельно, а прокси вернуть 502, если не получил корректный ответ от upstream. Поэтому ошибка на стороне клиента не
всегда означает, что обработчик приложения вообще запустился.

В Node.js обработчик `http.createServer()` получает `IncomingMessage` и `ServerResponse`. HTTP-метод и заголовки
доступны через объект запроса, тело поступает потоком. Приложение выбирает маршрут, проверяет личность пользователя и
право на действие, валидирует данные, выполняет операцию и формирует ответ.

В синтетическом примере `DELETE /orders/42` проверялся прямыми HTTP-запросами, минуя интерфейс:

| Сценарий                                   | Код | Изменение данных |
| ------------------------------------------ | --- | ---------------- |
| Нет действительной тестовой учетной записи | 401 | Нет              |
| Пользователь без права удаления            | 403 | Нет              |
| Не передана требуемая версия               | 400 | Нет              |
| Маршрут отсутствует                        | 404 | Нет              |
| Метод не поддерживается                    | 405 | Нет              |
| Успешная операция                          | 204 | Да               |

401 сопровождается `WWW-Authenticate`, а 405 содержит `Allow` с поддерживаемыми методами. Сервер вправе вернуть 404
вместо 403, если не хочет раскрывать существование ресурса. Проверка актуальности версии данных может также использовать
условные запросы и 412, если это часть API-контракта.

Пример проверен на локальном Node.js: счетчик изменений остался равен нулю после всех пяти отрицательных запросов. Это
проверка последовательности действий, а не реализация production-аутентификации. В реальном API дополнительно нужны
проверка подлинности токена или сессии, ограничения размера запроса, обработка ошибок и корректная запись данных.

Источники: [Node.js: Anatomy of an HTTP Transaction](https://nodejs.org/learn/http/anatomy-of-an-http-transaction),
[RFC 9110: Status Codes](https://www.rfc-editor.org/rfc/rfc9110.html#section-15).

</td></tr></table>

</details>

<details>
<summary>Из чего состоят HTTP-запрос и ответ?</summary><br>
<table><tr><td>

**Короткий ответ**

Запрос содержит method, URL, headers и необязательный body. Ответ содержит status code, headers и необязательный body.

**Полный ответ**

HTTP определяет семантику: метод, цель запроса, статус, поля заголовков и необязательное содержимое. Сериализация
зависит от версии протокола. Например, в HTTP/1.1 запрос может выглядеть так:

```http
GET /api/users/42 HTTP/1.1
Host: api.example
Accept: application/json

```

Ответ сервера:

```http
HTTP/1.1 200 OK
Content-Type: application/json
Content-Length: 9

{"id":42}
```

`Accept` выражает предпочтительный формат ответа, `Content-Type` описывает фактический формат содержимого,
`Content-Length` указывает длину в байтах, а не количество символов JavaScript-строки. Между полями заголовков и телом в
HTTP/1.1 находится пустая строка. В HTTP/2 заголовки и содержимое передаются фреймами, поэтому этот текстовый вид нельзя
считать универсальным форматом сообщения.

Не путайте статус HTTP и успешное выполнение бизнес-операции. Например, `fetch()` обычно разрешает Promise для ответа
`404`; приложение должно проверить `response.ok` или `response.status`. У ответов на `HEAD` и со статусом `204` нет
тела, даже если обычный ответ приложения содержит JSON.

Источники: [RFC 9110, HTTP messages](https://www.rfc-editor.org/rfc/rfc9110.html#section-6),
[RFC 9112, message format](https://www.rfc-editor.org/rfc/rfc9112.html#section-2.1).

</td></tr></table>

</details>

<details>
<summary>Чем WebSocket отличается от SSE?</summary><br>
<table><tr><td>

**Короткий ответ**

WebSocket предоставляет постоянный двусторонний канал и подходит для чатов, multiplayer и совместного редактирования.

**Полный ответ**

SSE использует обычный HTTP-ответ с типом `text/event-stream`. Сервер дописывает текстовые события в открытый ответ, а
браузер разбирает их через `EventSource`. Клиент отправляет команды на сервер отдельными HTTP-запросами. Например, отчет
запускается через POST, а его прогресс поступает в EventSource.

```ts
const updates = new EventSource('/api/report/events');

updates.onmessage = (event) => {
    console.log(JSON.parse(event.data));
};

// При уничтожении экрана:
updates.close();
```

Сервер разделяет события пустой строкой, может задавать `event`, `id` и `retry`. В отличие от SSE, WebSocket допускает
текстовые и бинарные сообщения в обе стороны после установления канала. Браузерный `WebSocket` не открывает его повторно
сам: после разрыва клиенту нужен собственный механизм подключения.

Еще различается авторизация. У браузерных конструкторов EventSource и WebSocket нет параметра для произвольных
HTTP-заголовков. Сервер должен проверять доступ и, для WebSocket, допустимый Origin; при cookie-сессии следует учитывать
ее истечение и отзыв. Закрывайте соединения при уходе со страницы.

Источники:
[HTML Standard: EventSource](https://html.spec.whatwg.org/multipage/server-sent-events.html#the-eventsource-interface),
[WebSockets Standard](https://websockets.spec.whatwg.org/#the-websocket-interface).

</td></tr></table>

</details>

<details>
<summary>Когда выбрать polling, SSE или WebSocket?</summary><br>
<table><tr><td>

**Короткий ответ**

Учитывают инфраструктуру, reconnect, authentication, масштабирование, mobile network и реальную частоту событий.

**Полный ответ**

Если статусы меняются редко, начните с обычного polling. Например, 1000 открытых вкладок при интервале 10 секунд создают
около 100 запросов в секунду даже без новых событий. Не запускайте следующий запрос, пока предыдущий еще выполняется;
остановите опрос при уходе со страницы.

Для отчета с частыми обновлениями достаточно SSE: прогресс идет от сервера, а запуск и отмена остаются HTTP-командами.
Для совместного редактора с частыми изменениями от обеих сторон подойдет WebSocket. Чат тоже можно построить на SSE +
POST, если входящие и исходящие сообщения не требуют одного двустороннего канала.

При нескольких экземплярах сервера потребуется решить, куда доставлять события подписчиков. Например, один экземпляр
обрабатывает POST, а подключение браузера обслуживает другой. Прокси должен пропускать поток без накопления всего
ответа; для долгих соединений учитывают тайм-ауты и heartbeat. После восстановления сети клиенту может понадобиться
актуальный снимок состояния, независимо от выбранного способа доставки.

На собеседовании полезно сравнить допустимую задержку, частоту сообщений, число активных клиентов и требования к
восстановлению после разрыва, а не выбирать протокол только по его популярности.

Источник: [RFC 6202](https://www.rfc-editor.org/rfc/rfc6202.html).

</td></tr></table>

</details>

<details>
<summary>Чем Long Polling, WebSocket и Server-Sent Events отличаются?</summary><br>
<table><tr><td>

**Короткий ответ**

Long Polling держит HTTP-запрос открытым до появления события, затем клиент сразу открывает следующий запрос. SSE дает
постоянный однонаправленный поток server-to-client поверх HTTP и хорошо подходит для уведомлений. WebSocket открывает
двусторонний канал с низкой задержкой, но требует отдельного управления reconnect, auth, scaling и проксированием.

**Полный ответ**

При обычном polling сервер сразу возвращает текущее состояние. Long Polling оставляет запрос открытым до события или
тайм-аута. Получив ответ, клиент открывает следующий запрос. SSE позволяет передавать несколько событий в теле одного
HTTP-ответа; WebSocket позволяет обеим сторонам отправлять сообщения независимо.

У SSE встроено повторное подключение. Если сервер прислал `id: 1`, браузер при восстановлении отправит
`Last-Event-ID: 1` (если сохранен непустой идентификатор). Однако сервер сам решает, как восстановить пропущенные
события. Например, браузер уже видел событие 1, но во время разрыва появилось событие 2:

![Восстановление потока событий после разрыва связи](assets/sse-reconnect.png)

В первом случае сервер хранит историю и возвращает событие 2. Во втором он отдает только новое событие 3; автоматическое
переподключение произошло, но событие 2 потерялось. Для надежного восстановления нужен журнал с идентификаторами либо
отдельный запрос актуального снимка. Повтор события также возможен при повторной доставке, поэтому обработка должна
учитывать его идентификатор. Ответ HTTP 204 на запрос EventSource прекращает переподключения.

У WebSocket встроенного аналога `Last-Event-ID` нет: если приложению нужны восстановление, подтверждение и защита от
повторов, оно проектирует свой формат сообщений.

Источники: [RFC 6202: Long Polling](https://www.rfc-editor.org/rfc/rfc6202.html#section-2),
[HTML Standard: Last-Event-ID](https://html.spec.whatwg.org/multipage/server-sent-events.html#the-last-event-id-header).

</td></tr></table>

</details>

<details>
<summary>Что такое 304 Not Modified и как он связан с кешем?</summary><br>
<table><tr><td>

**Короткий ответ**

304 Not Modified означает, что cached response в browser HTTP cache еще можно использовать. Браузер отправляет
conditional request с If-None-Match или If-Modified-Since, а сервер отвечает 304 без полного body.

**Полный ответ**

Код `304 Not Modified` сообщает, что сохраненное представление ресурса остается актуальным: тело повторно передавать не
нужно. Например, первый GET вернул JSON и `ETag: "v1"`. Когда кешу снова нужна проверка свежести, он отправляет условный
GET с `If-None-Match: "v1"`.

```http
GET /catalog HTTP/1.1
Host: api.example.com
If-None-Match: "v1"
```

Если версия совпадает, сервер отвечает:

```http
HTTP/1.1 304 Not Modified
ETag: "v1"
Cache-Control: max-age=60
```

Кеш обновляет соответствующие метаданные сохраненного ответа и использует его тело. Если ресурс изменился, сервер вернет
200 с новым телом и ETag. Для GET и HEAD совпавший `If-None-Match` приводит к 304, для других методов — к 412, без
выполнения операции. При наличии `If-None-Match` дата `If-Modified-Since` не используется для этой проверки.

В DevTools можно увидеть 304, но при обычном fetch браузер использует сохраненное тело; JavaScript не обязан получать
статус 304 напрямую. Если вручную отправить условный запрос без сохраненной копии, у ответа 304 не будет данных для
восстановления тела.

304 экономит трафик, но требует сетевого запроса. Для файлов с хешем в имени обычно используют длинный TTL и
`immutable`, для `index.html` — проверку свежести, чтобы получить ссылки на новую версию файлов.

Источники: [RFC 9110, раздел 15.4.5](https://www.rfc-editor.org/rfc/rfc9110.html#section-15.4.5),
[RFC 9111, раздел 4.3.4](https://www.rfc-editor.org/rfc/rfc9111.html#section-4.3.4).

</td></tr></table>

</details>

<details>
<summary>Что такое <code>Cache-Control</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Cache-Control задает правила кеширования для browser cache, CDN и промежуточных caches: max-age, s-maxage, no-cache,
no-store, public, private, immutable. Для hashed assets обычно используют долгий max-age и immutable, а для HTML SPA —
короткое кеширование или revalidation, чтобы быстрее доставлять новые версии и rollback.

**Полный ответ**

`Cache-Control` содержит директивы, определяющие, может ли HTTP-кеш хранить и повторно выдавать представление. У
частного кеша браузера и общего кеша (например, CDN) могут быть разные правила.

| Директива ответа | Что меняется                                                                                  |
| ---------------- | --------------------------------------------------------------------------------------------- |
| `max-age=60`     | Срок свежести — 60 секунд с учетом возраста ответа                                            |
| `s-maxage=300`   | Для общего кеша срок свежести заменяется на 300 секунд                                        |
| `no-cache`       | Хранение допустимо, повторная выдача требует проверки                                         |
| `no-store`       | Не сохранять этот ответ в HTTP-кеше                                                           |
| `private`        | Общий кеш не должен хранить ответ, а частный может                                            |
| `public`         | Разрешение на хранение в общем кеше, в том числе в некоторых случаях, где оно иначе запрещено |

Реальный пример для SPA: HTML отдается с `no-cache`, чтобы проверять актуальность при повторном обращении; файлы с хешем
содержимого в имени можно отдавать с долгим `max-age` и `immutable`. При релизе важно не удалять сразу старые ассеты:
уже открытая страница может запросить прежний lazy chunk.

Для персональных данных нельзя считать `private` запретом хранения в самом браузере. Если чувствительный ответ не должен
попадать в HTTP-кеш, нужен `no-store`; и это не заменяет авторизацию, удаление данных приложения или управление Service
Worker Cache API.

Проверка: два последовательных обычных `fetch` в браузере для одного ресурса. При свежем `max-age` сервер может увидеть
один запрос; с `no-cache` — оба, второй с ETag-валидатором; с `no-store` — оба без повторного использования тела из
кеша.

См. [RFC 9111, раздел 5.2](https://www.rfc-editor.org/rfc/rfc9111.html#section-5.2).

</td></tr></table>

</details>

<details>
<summary>Для чего нужны <code>If-Modified-Since</code> и <code>If-None-Match</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Это conditional request headers для revalidation. If-Modified-Since сравнивает дату изменения ресурса, а If-None-Match
сравнивает ETag и обычно точнее. Если ресурс не изменился, сервер отвечает 304 без body, сохраняя bandwidth.

**Полный ответ**

При повторном запросе клиент может проверить ранее сохраненное представление вместо скачивания всего тела. Он передает
ETag из прошлого ответа в If-None-Match либо Last-Modified в If-Modified-Since. При наличии обоих заголовков приоритет у
If-None-Match.

```http
GET /api/items HTTP/1.1
Host: example.test
If-None-Match: "items-v2"
```

Если валидатор совпал, сервер возвращает 304 без тела, а кеш использует сохраненное представление и обновляет
метаданные. Если ресурс изменился, обычный GET возвращает 200 и новое тело с новым валидатором. Для If-None-Match
применяется слабое сравнение ETag; Last-Modified менее точен, поскольку HTTP-date имеет секундную гранулярность.

![Повторный запрос с ETag и выбор сохраненного или нового представления](assets/http-cache-validation.png)

`Cache-Control: no-cache` разрешает хранение, но требует валидации перед повторным использованием; `no-store` запрещает
хранить ответ. Ответ 304 нельзя воспринимать как пустой JSON. В обычном браузерном Fetch API кеш часто сам обрабатывает
304 и предоставляет вызывающему коду сохраненное тело; при ручной работе с HTTP нужно сохранять и связывать тело с
валидатором самостоятельно.

См. [RFC 9110, раздел 13](https://www.rfc-editor.org/rfc/rfc9110.html#section-13),
[RFC 9111, раздел 4.3](https://www.rfc-editor.org/rfc/rfc9111.html#section-4.3).

</td></tr></table>

</details>

<details>
<summary>Что такое <code>Transfer-Encoding</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Transfer-Encoding описывает, как body передается по соединению, например chunked encoding в HTTP/1.1. Chunked response
позволяет начинать отправку до того, как известен полный размер body. В HTTP/2 и HTTP/3 framing устроен иначе, но
семантика streaming response остается важной.

**Полный ответ**

В HTTP/1.1 заголовок `Transfer-Encoding: chunked` позволяет передать тело неизвестной заранее длины, сохраняя
возможность определить конец сообщения. Перед каждым фрагментом идет его размер в шестнадцатеричной записи, затем CRLF,
байты фрагмента и еще один CRLF. Нулевой размер завершает последовательность; за ним могут следовать trailer fields и
пустая строка.

Например, сервер передает пять байтов `abcde`:

```http
HTTP/1.1 200 OK
Content-Type: text/plain
Transfer-Encoding: chunked

5
abcde
0

```

![Передача тела HTTP/1.1 с длиной и с фрагментами](assets/http-message-framing.png)

HTTP-клиент снимает служебное обрамление: `await response.text()` вернет `abcde`, без `5` и `0`. В Node.js можно
вызывать `response.write()` по мере получения данных, но несколько вызовов могут попасть в один транспортный фрагмент.
Поэтому клиент не должен считать отдельный сетевой chunk логической записью: для NDJSON, например, нужен разделитель
строк и буфер для неполной строки.

`Transfer-Encoding` и `Content-Encoding` решают разные задачи. Первый описывает передачу сообщения на конкретном
соединении, второй — кодирование самого содержимого, например gzip. Сервер не должен посылать одновременно
`Transfer-Encoding` и `Content-Length` в одном HTTP/1.1 сообщении: у получателей могут возникнуть разные представления о
границе тела. При известной длине можно использовать `Content-Length`.

HTTP/2 и HTTP/3 определяют границы через собственный фрейминг; chunked transfer coding там не используется. Потоковые
ответы возможны и без этого заголовка.

Источник:
[RFC 9112, message body length и chunked transfer coding](https://www.rfc-editor.org/rfc/rfc9112.html#section-7.1).

</td></tr></table>

</details>

<details>
<summary>Как HTTP/2 и HTTP/3 изменили подход к domain sharding?</summary><br>
<table><tr><td>

**Короткий ответ**

HTTP/2 добавил multiplexing нескольких streams в одном соединении, а HTTP/3 поверх QUIC уменьшает влияние части
transport-level задержек. Поэтому много доменов обычно хуже: теряется reuse соединения и усложняется приоритизация.
Оптимизация сместилась к правильному кешированию, размеру ресурсов и CDN, а не к искусственному дроблению origins.

**Полный ответ**

HTTP/2 разделяет обмен на потоки с идентификаторами. Фреймы нескольких запросов и ответов могут чередоваться в одном
TCP-соединении; сервер не обязан полностью завершить один ответ перед началом другого. Например, в локальном тесте
Node.js один HTTP/1.1-сокет без pipelining обслуживал запросы по очереди, два сокета обслуживали два запроса
параллельно, а одна HTTP/2-сессия одновременно обрабатывала три потока.

![Параллельность запросов на одном соединении](assets/http-connection-multiplexing.png)

Это пример механизма, а не измерение ускорения браузера или фиксированный лимит протокола. В HTTP/2 потеря TCP-сегмента
все еще может задержать доставку данных из нескольких потоков. HTTP/3 переносит потоки на QUIC, где потеря данных одного
потока не требует ждать их перед доставкой данных другого; однако общий контроль перегрузки и зависимости внутри
приложения остаются.

При HTTP/2 и HTTP/3 много имен не обязательно означают много соединений: подходящее соединение иногда можно
переиспользовать для других origin при выполнении условий протокола, включая проверку подлинности сервера. Такое
переиспользование не гарантировано. В DevTools проверяйте фактический протокол, идентификаторы соединений и сетевой
waterfall. Обычно стоит начинать с нормального кеширования, размеров файлов и одного разумно организованного CDN, а
необходимость разделения проверять измерениями.

Источники: [RFC 9113: HTTP/2 connections](https://www.rfc-editor.org/rfc/rfc9113.html#section-9.1.1),
[RFC 9114: HTTP/3](https://www.rfc-editor.org/rfc/rfc9114.html).

</td></tr></table>

</details>

<details>
<summary>Что такое клиент-серверная архитектура?</summary><br>
<table><tr><td>

**Короткий ответ**

Клиент отвечает за интерфейс и отправляет запросы, сервер хранит данные, применяет бизнес-правила и возвращает ответы.

**Полный ответ**

Клиент управляет пользовательским интерфейсом и локальным состоянием. Сервер предоставляет API, применяет бизнес-правила
и владеет данными. Протокол взаимодействия может быть HTTP, WebSocket или другой: например, браузер отправляет изменение
заказа по HTTP, а сервер сообщает об изменении статуса через поток событий.

![Граница ответственности клиента и сервера](assets/client-server-boundary.png)

Допустим, кнопка «Удалить заказ» скрыта для пользователя без права удаления. Это упрощает интерфейс, но не обеспечивает
защиту: запрос к API можно отправить независимо от интерфейса. Сервер должен проверить, кто отправил запрос, имеет ли он
право удалить именно этот заказ и допустимо ли действие в текущем состоянии данных.

Клиент также должен учитывать задержки и ошибки: показать состояние ожидания, обработать отказ доступа и обновить экран
после ответа. Если применяется оптимистичное обновление, при отказе сервера нужно восстановить подтвержденное состояние.
Для повторных операций важно заранее согласовать правила повтора и разрешения конфликтов.

Разделение по ответственности позволяет менять отображение независимо от хранения данных, пока сохраняется контракт.
Если бизнес-правило скопировано в клиент ради удобства, серверная проверка остается обязательной.

</td></tr></table>

</details>

<details>
<summary>Чем CDN cache отличается от browser cache?</summary><br>
<table><tr><td>

**Короткий ответ**

Browser cache находится у конкретного пользователя и ускоряет повторные посещения. CDN cache находится ближе к
пользователям на edge-узлах и снижает latency, трафик до origin и нагрузку на backend.

**Полный ответ**

Browser cache хранит ответ локально. При свежем попадании браузеру не нужен сетевой запрос. CDN cache расположен на
промежуточных edge-узлах: браузер обращается по сети к CDN, но CDN может ответить без запроса к origin. Ответ из общего
кеша может использоваться для нескольких клиентов, если правила кеширования это разрешают.

Для публичного каталога можно задать разные сроки свежести:

```http
Cache-Control: public, max-age=60, s-maxage=600
Vary: Accept-Language
```

Браузер считает ответ свежим до 60 секунд с учетом возраста, а общий кеш использует 600 секунд вместо `max-age`.
Например, запись на edge может оставаться свежей, когда локальная копия уже требует проверки. `Vary` требует учитывать
значение указанного заголовка при выборе сохраненного ответа; конкретная конфигурация CDN также может влиять на состав
ключа, очистку и правила кеширования.

Персональные ответы с данными пользователя нельзя публиковать в общий кеш по одному URL. `Cache-Control: private`
запрещает shared cache хранить такой ответ, а `no-store` запрещает сохранять его и локально. Заголовок `Authorization`
по умолчанию ограничивает повторное использование общим кешем, но отдельные директивы (`public`, `s-maxage`,
`must-revalidate`) могут разрешить его при выполнении правил RFC; не добавляй их к персональному API без разбора данных
и ключа.

![Разные сроки свежести в браузере и общем кеше: попадание на edge без запроса к origin](assets/browser-edge-cache.png)

При деплое SPA удобно кешировать файлы с хешем содержимого на CDN и в браузере длительно, а HTML перепроверять. Очистка
конкретного CDN не удаляет автоматически копии из browser cache, поэтому новая версия имени статического файла надежнее
попытки принудительно очистить все устройства.

Источник: [RFC 9111](https://www.rfc-editor.org/rfc/rfc9111.html).

</td></tr></table>

</details>

### Node.js observability и RPS monitoring

<details>
<summary>Что такое RPS?</summary><br>
<table><tr><td>

**Короткий ответ**

RPS, или Requests Per Second, — количество запросов, которое сервер обрабатывает за секунду. Например, 120 RPS означает,
что сервер в среднем обрабатывает 120 HTTP-запросов в секунду.

**Полный ответ**

RPS (Requests Per Second) — частота запросов за выбранный интервал времени. Например, если сервер принял 600 запросов за
5 секунд, средняя входящая нагрузка составила 120 RPS. Это не число одновременных запросов и не гарантированный предел
производительности.

Важно определить точку измерения. Входящий RPS считают по началу обработки, завершенный throughput — по окончанию,
отдельно можно считать успешные ответы. При перегрузке сервер может принимать запросы быстрее, чем завершает: очередь и
число запросов в работе растут. Если считать только успешные ответы, можно не заметить, что доля ошибок увеличилась.

Одинаковый RPS для дешевых кешированных GET и тяжелых операций записи может означать совершенно разную нагрузку. Поэтому
при сравнении измерений фиксируют состав трафика, окно, конкурентность, latency и error rate.

</td></tr></table>

</details>

<details>
<summary>Что такое RPS monitor?</summary><br>
<table><tr><td>

**Короткий ответ**

RPS monitor измеряет количество запросов за единицу времени. Он помогает увидеть текущую нагрузку, всплески трафика и
связать их с деградацией производительности или доступности.

**Полный ответ**

RPS monitor периодически измеряет скорость изменения счетчика запросов и отображает ее как временной ряд. При
мониторинге важно заранее указать, какие события увеличивают счетчик: входящие HTTP-запросы, завершенные ответы или
только успешные операции.

Например, при счетчике `http_requests_total` в Prometheus пятиминутная оценка частоты для всех реплик выглядит так:
`sum(rate(http_requests_total[5m]))`. Сначала вычисляется скорость по каждому временному ряду, затем скорости
складываются, чтобы перезапуск одной реплики корректно учитывался как сброс ее счетчика.

Короткое окно быстрее показывает всплески, длинное сглаживает шум и полезно при малом трафике. Отсутствие свежих samples
не равнозначно нулевому RPS: система сбора метрик тоже может быть недоступна. См.
[Prometheus rate](https://prometheus.io/docs/prometheus/latest/querying/functions/#rate).

</td></tr></table>

</details>

<details>
<summary>Зачем frontend-разработчику понимать RPS?</summary><br>
<table><tr><td>

**Короткий ответ**

Frontend-разработчик может работать с SSR, BFF, dev server, Node.js tooling и API-интеграциями. RPS помогает оценивать
нагрузку на SSR, rate limits, кеширование, retry-логику и влияние frontend-кода на backend.

**Полный ответ**

Frontend изменяет характер нагрузки даже без изменения серверного API. Если 100 активных клиентов опрашивают endpoint
каждые 2 секунды, это примерно 50 RPS при равномерных независимых запросах. Если интервал уменьшить до 500 мс, средняя
частота вырастет до 200 RPS. Синхронный запуск клиентов может дополнительно создать короткие пики.

Для SSR/BFF важен fan-out: один пользовательский запрос может породить несколько обращений к внутренним сервисам. Кеш на
frontend/BFF, исключение дублирующих запросов, debounce, ограничение конкурентности и отмена устаревших запросов
уменьшают лишнюю работу. Но отмена на клиенте не гарантирует прекращения уже начатой серверной операции.

Сценарии с polling и retry нужно сравнивать на одинаковом профиле пользовательской нагрузки, проверяя не только RPS, но
и актуальность данных, пользовательскую latency, ошибки и нагрузку зависимостей. Цель не всегда снизить RPS: иногда
более высокий полезный throughput при том же SLO означает улучшение.

</td></tr></table>

</details>

<details>
<summary>Как может выглядеть простой RPS monitor в Node.js?</summary><br>
<table><tr><td>

**Короткий ответ**

Учебный HTTP-сервер считает запросы за интервалы около секунды и выводит результат в консоль:

**Полный ответ**

Небольшой учебный HTTP-сервер может считать входящие запросы, а затем делить их количество на реальную длительность
окна. Таймер Node.js не гарантирует вызов ровно через 1000 мс, особенно если event loop занят. Поэтому используется
монотонное время, а не предположение о фиксированной секунде.

```js
import http from 'node:http';
import {performance} from 'node:perf_hooks';

let requests = 0;
let previous = performance.now();

setInterval(() => {
    const now = performance.now();
    const seconds = (now - previous) / 1000;

    console.log(JSON.stringify({requests, seconds, rps: requests / seconds}));
    requests = 0;
    previous = now;
}, 1000).unref();

const server = http.createServer((_request, response) => {
    requests += 1;
    response.writeHead(200, {'Content-Type': 'application/json'});
    response.end(JSON.stringify({ok: true}));
});

server.listen(3000, '127.0.0.1', () => {
    console.log('Server started on http://127.0.0.1:3000');
});
```

Сохраните пример как `monitor.mjs`, выполните `node monitor.mjs` и остановите Ctrl+C. Счетчик увеличивается при вызове
обработчика, а не при успешной доставке ответа клиенту; для последнего потребовалась бы отдельная метрика. Начало окна и
обработчик выполняются в одном event loop, поэтому между синхронными операциями чтения и сброса обычный callback запроса
не вклинивается. Пример не предназначен для внешнего трафика или production.

</td></tr></table>

</details>

<details>
<summary>Как проверить RPS monitor через curl?</summary><br>
<table><tr><td>

**Короткий ответ**

После запуска сервера можно отправить несколько запросов вручную:

**Полный ответ**

Для smoke-проверки запустите учебный сервер из предыдущего ответа и в другом терминале выполните три последовательных
GET-запроса. Укажите ограничение времени и попросите curl возвращать ошибку для HTTP 4xx/5xx:

```bash
for _ in 1 2 3; do
  curl --fail --silent --show-error --max-time 2 -o /dev/null -w '%{http_code}\n' http://127.0.0.1:3000/
done
```

Ожидаются три строки `200`; в логах сервера сумма `requests` за окна, в которых пришли вызовы, должна быть равна трем.
Запросы могут попасть в разные окна, поэтому не следует требовать ровно 3 RPS в одном логе. Дробное значение RPS
нормально, поскольку используется фактическая длительность окна.

Такая проверка показывает правильность подсчета, а не пропускную способность. Для нагрузочного теста нужны
контролируемая интенсивность, достаточный интервал, профиль запросов и измерение ошибок/latency. Последовательные
curl-вызовы не обеспечивают заданный RPS: следующий запрос стартует после завершения предыдущего.

</td></tr></table>

</details>

<details>
<summary>Почему такой RPS monitor не production-ready?</summary><br>
<table><tr><td>

**Короткий ответ**

Он хранит счетчик только в памяти одного процесса и теряет данные при перезапуске. Несколько процессов или containers
будут считать RPS независимо. В production метрики агрегируют через Prometheus, OpenTelemetry, APM или другую систему
observability и визуализируют, например, в Grafana.

**Полный ответ**

Счетчик в памяти учебного процесса не сохраняет историю, не переживает рестарт и не описывает нагрузку нескольких
реплик. Окно может сдвигаться из-за занятого event loop. Логирование каждого измерения не заменяет сбор метрик, а при
большом объеме само имеет стоимость.

Обычно используют монотонный счетчик, например `http_requests_total`, который сбрасывается при рестарте, и периодический
сбор данных. У метрики может быть ограниченный набор labels: шаблон маршрута (не исходный URL с ID), HTTP method, класс
статуса. Нельзя добавлять идентификаторы пользователей или уникальные строки запроса в labels: это создает множество
временных рядов и может раскрыть данные.

Скорость вычисляют средствами системы мониторинга, отдельно проверяя свежесть данных и сбросы счетчиков. Сумма скоростей
по репликам отражает общий трафик, если они измеряют одинаковый тип события и один слой системы. RPS на ingress и RPS на
каждом downstream нельзя складывать как число уникальных пользовательских запросов. См.
[Prometheus metric types](https://prometheus.io/docs/concepts/metric_types/).

</td></tr></table>

</details>

<details>
<summary>Какие метрики кроме RPS важны для Node.js сервера?</summary><br>
<table><tr><td>

**Короткий ответ**

Метрики полезно связывать между собой: один RPS не объясняет состояние системы.

**Полный ответ**

Удобно разделять метрики по четырем группам: трафик, задержки, ошибки и насыщение ресурсов
([Google SRE: Monitoring Distributed Systems](https://sre.google/sre-book/monitoring-distributed-systems/)).

- Traffic: входящие/завершенные запросы в секунду, объем данных, число одновременных операций.
- Latency: распределение времени ответа по шаблонам маршрутов и измерительные точки (edge, сервер, зависимость).
- Errors: доля ошибок, таймаутов и отмен; HTTP-коды не всегда отражают корректность бизнес-результата.
- Saturation: CPU, память/heap, event loop delay и utilization, размер очередей, занятость пула соединений.

Например, при одинаковом входящем RPS рост p99 вместе с заполненным пулом БД говорит о вероятном ожидании соединений;
рост event loop delay и CPU скорее указывает на проблему в процессе Node.js. Это гипотезы, а не доказанная первопричина:
нужны трассировки, профилирование или контролируемый эксперимент.

Для latency используйте согласованные единицы и окна, а для error rate — один знаменатель с соответствующим числителем.
Не сравнивайте проценты/перцентили разных периодов без учета объема запросов.

</td></tr></table>

</details>

<details>
<summary>Чем RPS отличается от latency?</summary><br>
<table><tr><td>

**Короткий ответ**

RPS показывает количество обработанных запросов в секунду, а latency — время обработки отдельного запроса. Высокий RPS
сам по себе не является проблемой, но рост latency и error rate вместе с ним может указывать на перегрузку.

**Полный ответ**

RPS — частота событий, latency — длительность отдельной операции. Один измеряется в запросах/секунду, другой — во
времени (например, миллисекундах). Сервер может выполнять много независимых I/O-запросов конкурентно, поэтому RPS не
равен обратной величине средней latency.

При устойчивом потоке можно приблизительно применить закон Литтла: среднее число запросов в системе равно частоте
завершения, умноженной на среднее время пребывания в системе. Например, 100 завершенных запросов в секунду со средней
latency 0,2 секунды дают в среднем 20 запросов в работе или очереди. Нужна одна и та же граница системы и достаточно
стабильный поток; p95 вместо среднего подставлять в формулу нельзя.

При перегрузке входящая частота может превышать завершенную. Тогда очередь растет и latency увеличивается, даже если
завершенный RPS перестал расти. В нагрузочном тесте различайте заданную интенсивность и фактическую частоту завершения,
учитывайте ошибки и задержки.

</td></tr></table>

</details>

<details>
<summary>Что такое p95 и p99 latency?</summary><br>
<table><tr><td>

**Короткий ответ**

p95 — граница задержки для 95% наблюдений; p99 аналогично описывает 99% запросов. Перцентили лучше среднего показывают
медленный хвост распределения, хотя для полной картины также нужны размер выборки и временное окно.

**Полный ответ**

Перцентиль описывает распределение длительностей за заданное окно. Для эмпирического способа nearest rank `p95` —
элемент отсортированной выборки с рангом `ceil(0.95 * n)`, считая с единицы. Не менее 95% наблюдений не превышают эту
границу; равные значения и другие методы интерполяции могут менять формулировку.

```js
import assert from 'node:assert/strict';

const samples = [...Array(95).fill(50), ...Array(4).fill(300), 1000];
const sorted = samples.toSorted((a, b) => a - b);
const nearestRank = (p) => sorted[Math.ceil(p * sorted.length) - 1];

assert.equal(nearestRank(0.95), 50);
assert.equal(nearestRank(0.99), 300);
assert.equal(nearestRank(1), 1000);
assert.equal(samples.reduce((sum, value) => sum + value, 0) / sorted.length, 69.5);
```

Все значения в примере — миллисекунды. Среднее 69,5 мс скрывает 5 медленных ответов; p95 также не показывает
единственный ответ в 1000 мс. Поэтому нужны несколько перцентилей, размер выборки и период.

Нельзя просто усреднять p95 нескольких реплик: количество запросов и распределение у них могут различаться. Для общего
перцентиля объединяют исходные наблюдения или совместимые histogram buckets, например через `histogram_quantile` в
Prometheus. Такая квантиль будет оценкой с точностью, зависящей от buckets. См.
[Histograms and summaries](https://prometheus.io/docs/practices/histograms/).

</td></tr></table>

</details>

<details>
<summary>Как event loop delay связан с производительностью Node.js?</summary><br>
<table><tr><td>

**Короткий ответ**

JavaScript выполняется в основном потоке Node.js. CPU-bound работа и долгие синхронные операции блокируют event loop,
из-за чего callbacks и обработчики запросов запускаются позже. Event loop delay измеряет эту задержку и помогает найти
такие блокировки.

**Полный ответ**

Event loop delay показывает, насколько поздно выполняется работа относительно ожидаемого момента. Если основной JS-поток
долго выполняет синхронные вычисления, callback сетевого события или таймера не может начать выполнение своевременно.

В Node.js доступен `monitorEventLoopDelay` из `node:perf_hooks`: он собирает распределение задержек, значения выдаются в
наносекундах. Этот пример намеренно блокирует учебный процесс на 120 мс, чтобы увидеть задержку, а не демонстрирует
подход для production:

```js
import {monitorEventLoopDelay, performance} from 'node:perf_hooks';
import {setTimeout} from 'node:timers/promises';

const histogram = monitorEventLoopDelay({resolution: 10});
histogram.enable();
await setTimeout(50);

const until = performance.now() + 120;
while (performance.now() < until) {
    // Искусственная CPU-bound работа для локального эксперимента.
}

await setTimeout(50);
histogram.disable();

console.log({maxMs: histogram.max / 1e6, p99Ms: histogram.percentile(99) / 1e6});
```

Реальное значение зависит от планирования и разрешения мониторинга; `maxMs` должен показать заметную задержку. Высокая
end-to-end latency при низком event loop delay возможна, например, из-за ожидания базы или сети. Высокий delay не
доказывает конкретную функцию: используйте CPU profile и трассировку. См.
[Node.js Performance measurement APIs](https://nodejs.org/api/perf_hooks.html#perf_hooksmonitoreventloopdelayoptions).

</td></tr></table>

</details>

<details>
<summary>Что может увеличить RPS capacity Node.js приложения?</summary><br>
<table><tr><td>

**Короткий ответ**

Изменения нужно подтверждать нагрузочными тестами: увеличение RPS не должно ухудшать latency и error rate сверх SLO.

**Полный ответ**

Capacity — полезная интенсивность, которую система выдерживает при заданном профиле нагрузки и ограничениях на задержки,
ошибки и ресурсы. Оптимизировать стоит измеренное узкое место:

- CPU-bound: сократить дорогие синхронные операции, для подходящих вычислений использовать ограниченный пул workers или
  отдельный сервис. Передача данных и конкуренция за CPU тоже стоят ресурсов.
- I/O-bound: устранить N+1, проверить индексы и планы запросов, ограничить конкурентность; увеличение пула соединений
  без учета лимита БД может ухудшить состояние.
- Повторяемые чтения: кеширование и CDN с согласованной инвалидацией и правилами доступа к данным.
- Нехватка ресурсов процесса: несколько реплик с учетом пропускной способности зависимостей, распределения состояния и
  стоимости.

Сравнивайте до и после при одинаковом профиле запросов, объеме данных, прогреве, длительности и интенсивности. Пример
критерия: максимальный устойчивый завершенный RPS при p95 ≤ 300 мс и error rate ≤ 1% (условные цели, не универсальные
нормативы). Если входящая частота выросла, но успешные ответы сократились или увеличилась очередь, capacity не выросла.
Учитывайте хвост задержки, таймауты и ошибки самого генератора нагрузки.

</td></tr></table>

</details>

### Project tooling и рабочее окружение

<details>
<summary>Как <code>package.json</code> связан с рабочим окружением?</summary><br>
<table><tr><td>

**Короткий ответ**

package.json — manifest Node.js-проекта. В рабочем окружении важно понимать, какие scripts запускать, какой package
manager закреплен в проекте и какой lock-файл должен быть единственным источником воспроизводимой установки.

**Полный ответ**

В `package.json` хранят зависимости, команды проекта и требования к окружению. Например:

```json
{
    "private": true,
    "engines": {
        "node": ">=24 <25"
    },
    "packageManager": "npm@11.21.3"
}
```

Этот manifest сообщает, какие версии ожидает проект, но не устанавливает нужный Node.js автоматически. Конкретный способ
выбора runtime, например менеджер версий и CI setup, указывают в документации. Поле `packageManager` сообщает
инструментам о выбранном менеджере; фактическую версию следует проверить командами `node --version` и `npm --version`.

Ограничение `engines` по умолчанию в npm может быть предупреждением. На Node.js 24.24 и npm 11.21.3 проверено: проект с
несовместимым диапазоном получил EBADENGINE при подготовке lock-файла, а `npm ci --engine-strict` завершился ошибкой.
После смены диапазона на совместимый чистая установка прошла. Настройку `engine-strict=true` можно закрепить в проектном
`.npmrc`, если команда хочет отклонять неподходящее окружение.

Lock-файл и корректный runtime решают разные задачи: первый фиксирует дерево зависимостей, второй определяет среду
выполнения скриптов и зависимостей.

Источник: [npm package.json: engines](https://docs.npmjs.com/cli/v11/configuring-npm/package-json/#engines).

</td></tr></table>

</details>

<details>
<summary>Зачем frontend-проекту единый tooling?</summary><br>
<table><tr><td>

**Короткий ответ**

Единый tooling снижает расхождения между локальной разработкой, CI и production build. Команда должна понимать, какой
package manager используется, какие scripts являются основными, как запускать tests, lint, format, build и preview. Это
ускоряет onboarding и уменьшает проблемы класса works on my machine.

**Полный ответ**

Команда хранит настройки и версии инструментов в репозитории. Один разработчик может пользоваться WebStorm, другой VS
Code, но оба должны получить одинаковые правила форматирования, типизации и проверки кода.

Например, для npm-проекта фиксируют совместимые Node.js и npm, коммитят lock-файл, используют `npm ci` в CI и запускают
локально установленные CLI через `npm run`. Вариант структуры scripts:

```json
{
    "scripts": {
        "format:check": "prettier --check . --ignore-path .gitignore",
        "lint": "oxlint",
        "typecheck": "tsc --noEmit",
        "test": "node --test",
        "check": "npm run format:check && npm run lint && npm run typecheck && npm test"
    }
}
```

Это пример для простого Node.js/TypeScript-проекта. В Angular используют команды и конфигурацию проекта Angular, в
частности проверку шаблонов Angular compiler; один `tsc --noEmit` их не заменяет. Исполняемые файлы, конфигурация тестов
и список проверок должны соответствовать реальному проекту.

Если локальная сборка прошла, а CI нет, сначала сравните версии, lock-файл, переменные окружения, рабочую директорию и
конкретную команду. Глобально установленные пакеты, незакоммиченные настройки IDE и переиспользованный `node_modules`
способны скрыть проблему. Не устраняйте такое расхождение отключением проверки.

Источники: [npm ci](https://docs.npmjs.com/cli/v11/commands/npm-ci/), [Prettier CLI](https://prettier.io/docs/cli).

</td></tr></table>

</details>

<details>
<summary>Чем отличаются Bun, pnpm, Yarn и npm?</summary><br>
<table><tr><td>

**Короткий ответ**

Все эти инструменты устанавливают зависимости, работают с package.json, запускают scripts и фиксируют результат через
lock-файл. Отличаются скоростью, моделью nodemodules, строгостью dependency resolution, зрелостью экосистемы и
дополнительными возможностями.

**Полный ответ**

Все эти инструменты устанавливают зависимости, работают с `package.json`, запускают scripts и фиксируют результат через
lock-файл. Отличаются скоростью, моделью `node_modules`, строгостью dependency resolution, зрелостью экосистемы и
дополнительными возможностями.

- **npm** поставляется вместе с Node.js, использует `package-lock.json`, хорошо поддерживается большинством инструментов
  и понятен почти всем разработчикам. Плюсы: стандарт де-факто, простая интеграция, минимум сюрпризов. Минусы: обычно
  медленнее pnpm и Bun, а `node_modules` может занимать больше места.
- **pnpm** использует общий content-addressable store и связывает зависимости в `node_modules` через links. Плюсы:
  быстрая установка, экономия диска, строгая модель зависимостей, удобство для monorepo. Минусы: некоторые старые или
  некорректно написанные packages могут зависеть от плоского `node_modules` и требовать настройки.
- **Yarn** использует `yarn.lock`, поддерживает workspaces и может работать как с `node_modules`, так и с Plug'n'Play.
  Плюсы: сильные monorepo-workflows, гибкие политики установки, хороший контроль зависимостей. Минусы: различия между
  Yarn Classic и современным Yarn, а Plug'n'Play может требовать дополнительной настройки IDE, bundler и отдельных
  инструментов.
- **Bun** — более широкий toolkit: runtime, package manager, test runner и bundler. Плюсы: очень быстрая установка,
  удобные встроенные инструменты, совместимость с npm registry. Минусы: экосистема и совместимость с отдельными Node.js
  packages, native addons или enterprise tooling могут быть менее предсказуемыми, чем у npm/pnpm/Yarn.

Практическое правило: в одном проекте выбирают один package manager, фиксируют его через поле `packageManager`, коммитят
ровно один lock-файл и используют одинаковую команду в CI. Смешивание `package-lock.json`, `pnpm-lock.yaml`, `yarn.lock`
и `bun.lock` делает установку непредсказуемой.

</td></tr></table>

</details>

<details>
<summary>Зачем нужен package-lock.json?</summary><br>
<table><tr><td>

**Короткий ответ**

package-lock.json нужен для воспроизводимой установки npm-зависимостей в локальной разработке и CI.

**Полный ответ**

В `package.json` обычно указывают допустимые версии прямых зависимостей, например `"rxjs": "^7.8.0"`.
`package-lock.json` сохраняет результат разрешения зависимостей: выбранные версии прямых и транзитивных пакетов, их
расположение и, когда применимо, ссылку на артефакт и контрольную сумму.

Без lock-файла два разработчика могут установить разные версии в рамках одного диапазона. Даже точная версия прямой
зависимости не фиксирует диапазоны ее собственных зависимостей. Поэтому приложение обычно хранит `package-lock.json` в
Git вместе с `package.json` и проверяет его изменения при обновлении пакетов.

Один lock-файл не делает окружения побитово одинаковыми: optional dependencies могут различаться между ОС и
архитектурами, на установку влияют версия npm, настройки разрешения peer dependencies и install scripts. Для
воспроизводимого CI фиксируют совместимые Node.js/npm и сохраняют общие настройки проекта без секретов. Не стоит
исправлять конфликт lock-файла произвольным удалением: можно незаметно обновить транзитивные пакеты.

Контрольная сумма позволяет проверить соответствие установленного архива записанному, но не гарантирует, что его код
безопасен. Проверка зависимостей остается отдельной задачей.

Источник: [package-lock.json](https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/).

</td></tr></table>

</details>

<details>
<summary>Чем npm install отличается от npm ci?</summary><br>
<table><tr><td>

**Короткий ответ**

В рабочем процессе важно правило: локально чаще используют установку по правилам проекта, а в CI предпочитают
воспроизводимую установку по lock-файлу.

**Полный ответ**

Для изменения зависимостей используют `npm install`. Если существующие разрешенные версии в lock-файле удовлетворяют
требованиям `package.json`, npm может использовать их; при несовпадении разрешает зависимости и обновляет lock-файл.
Команда `npm ci` рассчитана на чистую установку всего проекта из уже согласованного lock-файла, а не на добавление
одного пакета.

![Проверка согласованности package.json и lock-файла](assets/npm-reproducible-install.png)

Сценарий: разработчик добавил зависимость в `package.json`, но забыл обновить `package-lock.json`. В CI `npm ci`
завершится с ошибкой, например `Missing: fixture-extra@2.0.0 from lock file`, и не перепишет lock-файл. Исправление
делают в ветке: запускают `npm install`, проверяют diff обоих файлов, коммитят их вместе и повторяют CI.

При согласованном lock-файле `npm ci` удаляет существующий `node_modules` и устанавливает зафиксированные зависимости.
Он не меняет `package.json` и lock-файл. При этом требуется совместимая конфигурация установки: если дерево сформировано
с `--legacy-peer-deps`, эти настройки должны совпадать и при `npm ci`.

```sh
npm ci
npm run lint
npm run build
npm test
```

Так установку отделяют от проверки: успешный `npm ci` подтверждает только согласованность зависимостей и завершение
установки, а не корректность кода или отсутствие уязвимостей.

Источники: [npm ci](https://docs.npmjs.com/cli/v11/commands/npm-ci/),
[npm install](https://docs.npmjs.com/cli/v11/commands/npm-install/).

</td></tr></table>

</details>

<details>
<summary>Чем ESLint, Stylelint и Prettier отличаются?</summary><br>
<table><tr><td>

**Короткий ответ**

ESLint анализирует код и находит потенциальные ошибки, небезопасные конструкции и нарушения правил проекта.

**Полный ответ**

У каждого инструмента свой набор проверок.

| Инструмент | Что проверяет                                              | Пример                                                              |
| ---------- | ---------------------------------------------------------- | ------------------------------------------------------------------- |
| ESLint     | Правила для JavaScript и TypeScript через parser и plugins | Запрещает `debugger` при включенном `no-debugger`                   |
| Stylelint  | Правила для CSS и поддерживаемых синтаксисов стилей        | Находит ошибочный цвет `#ggg` при включенном `color-no-invalid-hex` |
| Prettier   | Единое представление исходного кода                        | Расставляет пробелы, переносы, отступы                              |

Например, Prettier успешно отформатирует такой CSS:

```css
.card {
    color: #ggg;
}
```

Однако цвет не станет корректным. Stylelint 18.3.0 с правилом `color-no-invalid-hex` отвергает этот файл; при замене
значения на `#abc` проверка проходит. Это разные проверки, а не два способа форматировать CSS.

В CI запускай Prettier в режиме `--check`, линтеры с согласованными правилами и отдельно проверку типов и тесты. Отключи
конфликтующие с Prettier правила форматирования в линтерах, но не правила, которые обнаруживают ошибки. Типизированный
ESLint может дополнительно использовать сведения из TypeScript, если так настроен проект.

Источники: [ESLint](https://eslint.org/docs/latest/use/core-concepts),
[Stylelint](https://stylelint.io/user-guide/rules/color-no-invalid-hex/),
[Prettier](https://prettier.io/docs/comparison.html).

</td></tr></table>

</details>

<details>
<summary>Как вы поддерживаете единый стиль кода в команде?</summary><br>
<table><tr><td>

**Короткий ответ**

Команда фиксирует правила в formatter, linting, editor config, pull request checklist и CI. Важно автоматизировать
механические споры, а в review обсуждать читаемость, архитектуру и поведение. Если правило не проверяется автоматически,
его стоит описать в локальных соглашениях или пересмотреть.

**Полный ответ**

Храню конфигурацию форматтера, линтера и EditorConfig рядом с кодом. В IDE можно включить форматирование при сохранении,
а в CI проверять результат без записи в файлы. `prettier --check` возвращает ненулевой код при несоответствии формату,
поэтому шаг должен блокировать мерж, если команда договорилась о таком требовании.

Если общий форматтер и линтер предъявляют несовместимые требования к отступам и кавычкам, оставляю оформление
форматтеру, а линтеру правила анализа кода. Иначе сохранение файла может поочередно исправлять одни и те же строки
разными инструментами. Если правило линтера имеет предупреждения вместо ошибок, заранее договариваемся, должны ли
предупреждения блокировать CI.

При внедрении нового правила в большом проекте лучше отдельно провести механическую правку существующего кода и затем
включить обязательную проверку. Тогда функциональный PR не содержит тысяч изменений отступов, а ревьюер видит изменение
поведения.

Источники: [Prettier vs. Linters](https://prettier.io/docs/comparison), [Prettier CLI](https://prettier.io/docs/cli).

</td></tr></table>

</details>

<details>
<summary>Для чего нужен linting tool?</summary><br>
<table><tr><td>

**Короткий ответ**

Linting tool находит ошибки и risky patterns до runtime: неиспользуемый код, неправильные imports, нарушение
accessibility, небезопасные конструкции и несогласованный стиль. Он не заменяет тесты и review, но дает быстрый feedback
и делает качество менее зависимым от памяти конкретного разработчика.

**Полный ответ**

Линтер анализирует синтаксическое дерево исходного кода и проверяет настроенные правила. Некоторые правила используют
также информацию о типах, импортируемых модулях или разметке. Например, можно запретить `debugger`, найти неиспользуемую
переменную или нарушение границы между слоями.

У форматтера, линтера, компилятора и тестов разные задачи. Это легко проверить на маленьких файлах. В локальном
эксперименте Prettier 3.10.3, Oxlint 1.97.0 (включено правило `no-debugger`), TypeScript 6.0.3 и Node.js 24.24 дали
следующие результаты:

![Что находят форматтер, линтер, компилятор и тест](assets/tooling-checks.png)

Лишний пробел отловил форматтер, `debugger` обнаружил линтер, присваивание строки переменной типа number отклонил
TypeScript. Но функция с корректными типами, которая вычитала вместо сложения, прошла все три проверки. Ошибку нашел
тест с ожидаемой суммой. После замены оператора тест прошел.

Это результат конкретных настроек, а не утверждение, что другие линтеры или правила не могут обнаружить некоторые
дополнительные дефекты. Автоматические исправления тоже требуют внимания: исправление импорта или предложение заменить
оператор может влиять на поведение.

Источники: [Oxlint CLI](https://oxc.rs/docs/guide/usage/linter/cli),
[TypeScript noEmit](https://www.typescriptlang.org/tsconfig/noEmit.html).

</td></tr></table>

</details>

<details>
<summary>Чем Webpack отличается от Vite?</summary><br>
<table><tr><td>

**Короткий ответ**

Webpack строит dependency graph и создает bundles через loaders и plugins. Он гибкий, но development-сборка крупного
проекта может быть тяжелой.

**Полный ответ**

Webpack начинает с одной или нескольких точек входа, строит граф зависимостей и преобразует модули. Loaders отвечают за
преобразование отдельных файлов, plugins подключаются к этапам компиляции: например, генерируют HTML или анализируют
итоговые артефакты. В development обычно работает отдельный сервер со сборкой и HMR.

Vite в development использует ESM: сервер преобразует модули по запросу браузера, оптимизирует зависимости и обновляет
измененные участки графа через HMR. Не требуется заранее собрать весь исходный код приложения в один bundle. Скорость
зависит от проекта, плагинов, кеша и размера модуля; одного названия инструмента недостаточно для оценки
производительности.

В production Vite тоже создает bundles. Начиная с Vite 8, для этого используется Rolldown, а не Rollup, применявшийся в
Vite 7. В Angular CLI выбор инструментов и доступ к настройкам зависят от используемого builder.

Для сравнения в реальном проекте стоит измерять холодный старт dev-сервера, время обновления после изменения одного
компонента, размер начальных JS/CSS и время production build по отдельности.

Источники: [Webpack Concepts](https://webpack.js.org/concepts/), [Vite Features](https://vite.dev/guide/features),
[переход на Vite 8](https://vite.dev/guide/migration).

</td></tr></table>

</details>

<details>
<summary>Как код попадает в отдельный chunk?</summary><br>
<table><tr><td>

**Короткий ответ**

Основные сигналы для сборщика:

**Полный ответ**

Сборщик анализирует граф импортов. Статический импорт делает модуль частью графа, необходимого для начальной загрузки, а
вызов `import()` создает асинхронную границу, если модуль не нужен в другом месте раньше. Дополнительные точки входа,
lazy routes, Angular `@defer` и настройки code splitting тоже могут формировать отдельные chunks.

Например, загрузим отчет только по клику на кнопку:

```ts
document
    .querySelector<HTMLButtonElement>('#open')!
    .addEventListener('click', async () => {
        const {report} = await import('./report');
        document.querySelector('#out')!.textContent = report();
    });
```

В тестовом проекте Vite 8.4.3 с `report.ts` (экспорт `report` возвращает строку) получили два JS-файла. Chromium
загрузил только начальный файл при открытии страницы и второй после клика. При замене динамического импорта на
статический Vite создал один JS-файл, и дополнительного JS-запроса по клику не было. Это результат конкретной сборки;
общий код может быть вынесен в третий chunk, а если тот же модуль уже входит в начальный граф, отдельный ленивый файл не
гарантируется.

![Статический и динамический импорт при сборке](assets/bundle-splitting.png)

Асинхронный code splitting откладывает загрузку используемого кода. Tree shaking удаляет неиспользуемый код, когда это
безопасно для семантики. При большом числе мелких chunks учитывай сетевые задержки, кеширование и цепочки зависимостей.

Источники: [Vite building for production](https://vite.dev/guide/build),
[Webpack code splitting](https://webpack.js.org/guides/code-splitting/),
[Rollup tutorial](https://rollupjs.org/tutorial/).

</td></tr></table>

</details>

### Workflow и onboarding

<details>
<summary>Как выглядит обычный workflow при разработке страницы или фичи?</summary><br>
<table><tr><td>

**Короткий ответ**

Сначала уточняют цель, состояния UI, acceptance criteria, API-контракт, accessibility и способ проверки. Затем делают
минимальный инкремент, запускают локальные проверки, добавляют нужные тесты и отправляют маленький pull request. Хороший
workflow оставляет следы: описание решения, известные ограничения и понятные шаги проверки.

**Полный ответ**

На примере страницы со списком заказов сначала согласовываю контракт запроса, правила доступа, внешний вид при обычном
результате, пустом списке и ошибке. Если пользователь меняет фильтр, нужно также решить, что делать с предыдущим
запросом и его запоздалым ответом.

Затем выделяю небольшой инкремент: получение и отображение данных, управление состояниями, обработка ошибок. Проверяю
основной сценарий и отрицательные случаи: пустой ответ, тайм-аут, два последовательных запроса с обратным порядком
завершения. Уточняю доступность навигации с клавиатуры и видимый фокус после перерендера.

![От критерия приемки до проверки в PR](assets/feature-workflow.png)

Перед PR запускаю команды репозитория и проверяю изменения в diff. Описание должно объяснять, какая проблема решена и
как ревьюер может проверить результат. Если интеграционная среда недоступна, отмечаю это как непроверенный сценарий.
Успешный unit-тест с поддельным API не подтверждает корректность настоящего backend.

На собеседовании полезно рассказать про одну реальную задачу и ее критерий приемки: конкретный пример показывает, как
принимались технические решения и почему выбран именно такой набор проверок.

</td></tr></table>

</details>

<details>
<summary>Какое рабочее окружение вы предпочитаете?</summary><br>
<table><tr><td>

**Короткий ответ**

Хороший ответ описывает не любимую IDE как самоцель, а условия продуктивности: быстрый запуск проекта, стабильный
Node.js version, корректные extensions, formatter on save, debugger, терминал и доступ к DevTools. Важно уметь
подстроиться под командные стандарты, чтобы локальная среда не расходилась с CI.

**Полный ответ**

Выбор IDE зависит от работы. Например, для Angular удобно иметь навигацию между TypeScript и шаблоном, проверки
шаблонов, отладчик, интеграцию с тестами и Git. При этом проект должен запускаться из терминала без конкретного
редактора.

Сначала проверяю версию Node.js, менеджер пакетов, путь к локальным CLI и настройки форматирования. Если в терминале
работает одна версия Node.js, а IDE запускает другую, сборка или тесты могут давать разные результаты. Для
воспроизведения ошибки запускаю ту же команду, что и CI, из правильной директории.

В браузерном DevTools использую Network для анализа запросов, Performance для задержек интерфейса и отладчик для чтения
стека и значения переменных. Для сложной проблемы важно получить воспроизводимый сценарий, а не зависеть от ручных
исключений в конфигурации среды. При смене IDE оставляю в репозитории общие настройки проекта и не добавляю личные пути,
токены и парольные данные.

На интервью стоит назвать фактически используемые инструменты и пример, когда они помогли найти дефект. Если IDE можно
сменить без изменения команд проекта, рабочее окружение не содержит скрытых обязательных шагов.

</td></tr></table>

</details>

<details>
<summary>Что вы делаете, если проект использует tabs, а вы привыкли к spaces?</summary><br>
<table><tr><td>

**Короткий ответ**

Нужно следовать проектным настройкам, а не личной привычке. Форматирование должны задавать .editorconfig, Prettier или
другой formatter, чтобы файлы не менялись случайно из-за IDE. Если правила мешают, их обсуждают отдельно, а не меняют
попутно в feature pull request.

**Полный ответ**

Меняю настройку редактора для проекта, а не формат существующего файла вручную. Например, корневой `.editorconfig` может
выглядеть так:

```ini
root = true

[*]
indent_style = tab
indent_size = 4
insert_final_newline = true
```

В редакторе и форматтере должны применяться настройки проекта. Prettier читает поддерживаемые параметры EditorConfig, но
его собственный конфиг имеет приоритет. На Prettier 3.10.3 проверено: с этим EditorConfig внутри функции появился символ
табуляции, затем при добавлении `useTabs: false` и `tabWidth: 2` в конфигурацию Prettier появились два пробела.

Если IDE продолжает менять отступы, проверьте, какой форматтер запускается при сохранении, и откуда он читает настройки.
Не запускайте массовое переформатирование в PR с исправлением бага. Изменение общего стиля лучше согласовать и сделать
отдельным PR.

Источник: [Prettier: Configuration File](https://prettier.io/docs/configuration).

</td></tr></table>

</details>

<details>
<summary>Зачем frontend-команде documentation guidelines?</summary><br>
<table><tr><td>

**Короткий ответ**

Documentation guidelines объясняют, где описаны архитектура, conventions, design system, onboarding, troubleshooting и
решения по workflow. Без этого знания остаются в головах отдельных людей, а новые разработчики повторяют старые ошибки.
Практичный подход — обновлять docs вместе с кодом в том же pull request.

**Полный ответ**

Соглашения определяют, где хранить и как обновлять информацию, необходимую для работы команды. README описывает запуск
проекта, архитектурная документация отвечает на вопрос, где находится функциональность, а ADR сохраняет причину важного
технического решения и отвергнутые варианты.

Например, при переходе с ручного обновления данных на серверные события документация должна указывать контракт
подключения, правила переподключения и способ проверить поведение без production-сервера. Если меняется способ запуска
сервиса, обновляю команду запуска в той же ветке, чтобы инструкция не осталась привязана к старой версии.

Не дублируйте в документации весь список версий из lock-файла и команды из исходного кода. Ссылки на актуальные конфиги
сокращают расхождения, а пример следует проверить на чистом checkout. Для чувствительной информации документируют
название переменной, способ получить доступ и безопасный тестовый вариант, но не сам секрет.

Регулярно полезно проверять, может ли новый участник выполнить инструкцию без неописанных настроек и обращения к автору.

</td></tr></table>

</details>

<details>
<summary>Какие инструменты должны быть описаны в onboarding документации?</summary><br>
<table><tr><td>

**Короткий ответ**

Нужно описать Node.js version, package manager, install command, dev server, build, tests, lint, format, environment
variables, mock API и troubleshooting. Хорошая onboarding документация позволяет новому разработчику поднять проект без
долгих личных созвонов и не расходиться с CI.

**Полный ответ**

Минимальный набор для отдельного frontend-проекта: поддерживаемая версия Node.js, выбранный менеджер пакетов, команда
установки из lock-файла, команды dev-сервера, сборки и проверок. Дополнительно указывают порты, адрес локального API,
пример переменных окружения без секретов, способ запустить mock backend и типовые ошибки.

Например, у npm-проекта с проверенными scripts инструкция может содержать следующие команды:

```sh
node --version
npm --version
npm ci
npm run check
npm start
```

У конкретного Angular/Nx-проекта названия команд следует брать из его package scripts и конфигурации. Не стоит
предполагать, что `npm run check` существует во всех репозиториях. Инструкция также должна сказать, какой результат
ожидается: на каком адресе открывается приложение, какой тестовый сценарий должен работать и как остановить сервис.

Проверяйте onboarding в новом checkout, желательно без глобальных CLI и сохраненного `node_modules`. Если нужны закрытые
зависимости или доступ к тестовой среде, объясните способ получения доступа; не публикуйте секреты и реальные
пользовательские данные. Когда часть инфраструктуры недоступна, отметьте, какие проверки можно выполнить локально, а
какие остаются непроверенными.

Источник: [npm ci](https://docs.npmjs.com/cli/v11/commands/npm-ci/).

</td></tr></table>

</details>

### Frontend tooling

<details>
<summary>Чем Babel, SWC, esbuild и TypeScript compiler отличаются в frontend toolchain?</summary><br>
<table><tr><td>

**Короткий ответ**

TypeScript compiler умеет type checking и emit, но в современных frontend-сборках часто разделяют type checking и
transpile. Babel трансформирует syntax через plugins, SWC и esbuild делают быстрые transforms на native-реализациях.

**Полный ответ**

Трансформация синтаксиса, проверка типов, сборка графа модулей и минификация могут выполняться разными инструментами.

| Инструмент          | Роль                                                                                 |
| ------------------- | ------------------------------------------------------------------------------------ |
| Babel               | Преобразует синтаксис с помощью плагинов, поддерживает удаление TypeScript-аннотаций |
| SWC                 | Компилятор на Rust для быстрых преобразований JavaScript и TypeScript                |
| esbuild             | Преобразует код, собирает граф модулей и минифицирует результат                      |
| TypeScript compiler | Проверяет типы между файлами, может генерировать JavaScript и декларации             |

На простом примере видно, почему успешная трансформация не равна успешной проверке типов:

```ts
const count: number = '2';

console.log(count + 1);
```

esbuild 0.28.1 генерирует JavaScript, который выводит `21`: аннотация удалена, а строка осталась строкой. TypeScript
6.0.3 с `--noEmit --strict` сообщает TS2322. При замене `'2'` на `2` оба инструмента проходят проверку, а программа
выводит `3`.

![Один TypeScript-файл: трансформация сохраняет ошибочное значение, проверка типов останавливает проверку](assets/transpile-typecheck.png)

В проекте со сборщиком, который только трансформирует TypeScript, держи отдельную проверку типов:

```json
{
    "scripts": {
        "typecheck": "tsc --noEmit",
        "build": "npm run typecheck && vite build"
    }
}
```

`tsc` без `--noEmit` по умолчанию может записывать JavaScript даже при диагностике типов. Если требуется запретить
генерацию на ошибках, есть `noEmitOnError`. Для трансформеров, работающих отдельно с каждым файлом, полезен
`isolatedModules`: он предупреждает о конструкциях, требующих анализа других модулей.

При сборке Angular учитывай также проверку шаблонов Angular compiler: обычный `tsc` сам не проверяет выражения в
HTML-шаблонах. Сборка не заменяет тестирование поведения.

Источники: [Babel](https://babeljs.io/docs/babel-plugin-transform-typescript),
[SWC](https://swc.rs/docs/migrating-from-tsc), [esbuild](https://esbuild.github.io/content-types/#typescript),
[TypeScript](https://www.typescriptlang.org/tsconfig/noEmitOnError.html).

</td></tr></table>

</details>

<details>
<summary>Как объяснить Vite, Webpack и Rollup на интервью?</summary><br>
<table><tr><td>

**Короткий ответ**

Webpack - универсальный bundler с большим plugin ecosystem и исторически богатой настройкой. Rollup силен для libraries
и tree shaking ES modules. Vite использует быстрый dev server на native ESM и собирает production через Rollup-пайплайн
или framework-specific integration.

**Полный ответ**

| Инструмент | Когда полезен                                                           | Что проверять                                        |
| ---------- | ----------------------------------------------------------------------- | ---------------------------------------------------- |
| Webpack    | Приложение с существующей сложной конфигурацией трансформаций и plugins | Совместимость loaders, граф, кеширование, output     |
| Rollup     | Сборка библиотек или приложений с явным контролем форматов и модулей    | Tree shaking, external dependencies, форматы ESM/CJS |
| Vite       | Dev-сервер и production build веб-приложения                            | HMR, граф ESM, начальные и асинхронные chunks        |

Упоминание Rollup в контексте Vite верно для Vite 7 и более ранних production-сборок. В Vite 8 используется Rolldown;
для новых конфигураций следует сверять параметры с документацией этой версии, а не копировать старый
`build.rollupOptions.output.manualChunks`.

Tree shaking в Rollup основан на анализе используемых экспортов и побочных эффектов. Code splitting сохраняет нужный
код, но может вынести его из начальной загрузки; это отдельный механизм. В проверенной сборке Vite 8.4.3 неиспользуемая
функция `unused` исчезла из JS в обоих вариантах импорта, а нужная функция `report` оказалась в асинхронном файле только
при динамическом импорте.

Выбирать инструмент только по времени сборки неверно: для библиотеки важны публичные entry points и форматы, для
приложения с ленивыми маршрутами важны начальный пакет и сетевые запросы, для существующего проекта важна стоимость
миграции плагинов. Приведенный опыт проверяет Vite, а не сравнительный benchmark всех трех инструментов.

Источники: [Webpack Concepts](https://webpack.js.org/concepts/), [Rollup FAQ](https://rollupjs.org/faqs/),
[Vite 8 migration](https://vite.dev/guide/migration).

</td></tr></table>

</details>
