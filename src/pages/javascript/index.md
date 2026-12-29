---
layout: ../../layouts/Layout.astro
title: JavaScript
description: Типы, функции, память, Promise, Event Loop, DOM, fetch, browser runtime и практические JavaScript-задачи
category: Frontend
kind: questions
order: 70
---

## JavaScript

### Значения, ссылки и память

<details>
<summary>Что такое shallow copy и deep copy?</summary><br>
<table><tr><td>

**Короткий ответ**

Shallow copy создает новый верхний объект, но вложенные объекты остаются общими. Deep copy рекурсивно создает
независимые вложенные значения. Полное копирование может быть дорогим и не всегда имеет смысл для immutable updates.

**Полный ответ**

Shallow copy копирует свойства одного уровня. Если значение свойства является объектом, копируется ссылка, а не
содержимое объекта. При глубоком копировании создаются новые вложенные объекты.

```js
const original = {settings: {theme: 'light'}};
const shallow = {...original};
const deep = structuredClone(original);

shallow.settings.theme = 'dark';

console.log(original.settings.theme); // dark
console.log(deep.settings.theme); // light
```

Вложенность не всегда является деревом: несколько свойств могут указывать на один объект, а объект может ссылаться на
себя. Поэтому корректный алгоритм глубокого копирования должен учитывать уже обработанные ссылки. Например,
`structuredClone` сохраняет циклы и общие ссылки внутри копии, но поддерживает не все типы.

При обновлении состояния UI обычно выгоднее structural sharing: создать новые объекты только вдоль изменяемого пути,
оставив остальные ссылки прежними. Это уменьшает объем копирования и позволяет потребителям заметить изменение по
identity. Полное глубокое копирование большого state на каждое изменение может создавать лишние аллокации и ломать
мемоизацию.

</td></tr></table>

</details>

<details>
<summary>Чем примитивы отличаются от объектов?</summary><br>
<table><tr><td>

**Короткий ответ**

Примитивы — string, number, bigint, boolean, symbol, undefined и null — являются неизменяемыми значениями. Объекты имеют
identity, свойства и могут изменяться. Переменная с объектом хранит значение, позволяющее обратиться к этому объекту.

**Полный ответ**

В терминах языка примитив — значение без объектной identity. Строку нельзя изменить по индексу: операции со строками
возвращают новые значения. Объект, напротив, может иметь свойства, прототип и методы. Массивы и функции тоже являются
объектами, хотя `typeof` для функции возвращает `"function"`.

```js
let first = 'cat';
let second = first;
second += 's';

console.log(first); // cat
console.log(second); // cats

const user = {name: 'Alice'};
user.name = 'Bob'; // допустимо, даже при const
console.log(user.name); // Bob
```

`const` запрещает переназначить переменную, но не делает сам объект неизменяемым. `Object.freeze` защищает собственные
свойства объекта, однако без дополнительной обработки не замораживает вложенные объекты.

Когда обращаемся к `'cat'.length` или вызываем метод строки, язык позволяет работать с примитивом через соответствующий
объект-обертку. Это не превращает исходное значение в объект. Не стоит создавать строки через `new String()`: результат
имеет объектную identity и отличается от обычной строки при строгом сравнении. Исторический edge case —
`typeof null === 'object'`, хотя `null` является примитивом.

См. [ECMAScript Language Types](https://tc39.es/ecma262/#sec-ecmascript-language-types).

</td></tr></table>

</details>

<details>
<summary>Что значит "передача по значению" в JavaScript?</summary><br>
<table><tr><td>

**Короткий ответ**

При вызове функции параметр получает копию значения аргумента. Для примитива копируется сам примитив, для объекта —
значение ссылки на объект. Переназначение параметра не меняет внешнюю переменную.

**Полный ответ**

При вызове функции вычисляется значение каждого аргумента, и на его основе инициализируется локальный параметр. Параметр
не является псевдонимом переменной в вызывающем коде.

```js
function increment(count) {
    count += 1;
    return count;
}

const count = 10;
const next = increment(count);

console.log(count); // 10
console.log(next); // 11
```

Тот же принцип действует для объектов: копирование значения аргумента не означает копирование всех его свойств. Функция
получает доступ к тому же объекту, поэтому может менять его состояние. Для массива это касается, например, `push` и
`sort`, которые изменяют исходный массив.

На практике важно описать контракт функции: мутирует ли она переданный объект или возвращает новый результат. Если
вызывающий код ожидает независимый снимок данных, простая передача аргумента такой независимости не обеспечивает.

</td></tr></table>

</details>

<details>
<summary>Передаются ли объекты по ссылке в JavaScript?</summary><br>
<table><tr><td>

**Короткий ответ**

Точнее говорить: объекты тоже передаются по значению, но этим значением является ссылка на объект. Функция и вызывающий
код получают две копии ссылки на один объект. Поэтому мутация объекта видна снаружи, а переназначение параметра — нет.

**Полный ответ**

В JavaScript нет передачи переменной как изменяемой ссылки на саму переменную вызывающего кода. Иногда эту семантику
называют pass-by-sharing: передается значение с identity объекта, а не возможность переназначить исходную переменную.

Если бы параметры передавались по ссылке на переменные в буквальном смысле, такой обмен поменял бы значения переменных
снаружи:

```js
function swap(a, b) {
    [a, b] = [b, a];
}

const a = {id: 1};
const b = {id: 2};
swap(a, b);

console.log(a.id, b.id); // 1 2
```

Чтобы обмен действительно произошел, функция может вернуть пару значений, а вызывающий код сам присвоит их своим
переменным. Если нужно изменить общий объект, достаточно изменить его свойства, но это уже другая операция.

На интервью полезно разделить три понятия: копирование значения аргумента, identity объекта и мутацию его свойств.
Путаница между ними приводит к ошибочным утверждениям, что JavaScript копирует объект при каждом вызове функции.

</td></tr></table>

</details>

<details>
<summary>Чем отличается ссылка на объект от самого объекта?</summary><br>
<table><tr><td>

**Короткий ответ**

Объект содержит состояние в памяти, а ссылка позволяет найти конкретный объект. Несколько переменных могут содержать
ссылки на один объект. Изменение через любую из них будет наблюдаться через остальные.

**Полный ответ**

Ссылка в обычном объяснении — способ говорить о значении с identity объекта, а не доступный числовой адрес памяти.
Спецификация языка не дает возможности читать адрес объекта или управлять его размещением в памяти.

Например, можно хранить дополнительные данные, связанные с конкретным экземпляром:

```js
const first = {id: 1};
const alias = first;
const other = {id: 1};
const metadata = new WeakMap([[first, 'selected']]);

console.log(metadata.get(alias)); // selected
console.log(metadata.get(other)); // undefined
```

Несмотря на одинаковый `id`, `other` имеет другую identity. Это важно при кешировании вычислений по объектам и
связывании метаданных с DOM-элементами. Если бизнес-ключ — `id`, нужен кеш по идентификатору, а не по identity целого
объекта.

Существование объекта не определяется одной конкретной переменной: переназначение одной ссылки не удаляет объект, пока
он остается доступен через другие сильные ссылки. `WeakMap` позволяет хранить метаданные без удержания ключа этой
коллекцией, но не дает контролировать момент сборки мусора.

</td></tr></table>

</details>

<details>
<summary>Почему изменение свойства объекта внутри функции видно снаружи?</summary><br>
<table><tr><td>

**Короткий ответ**

Скопированная ссылка параметра указывает на тот же объект, что и внешняя переменная. Запись свойства меняет этот общий
объект. Новый объект при этом не создается.

**Полный ответ**

При записи свойства функция работает с общим состоянием объекта. Если другим частям программы доступна та же identity,
они наблюдают новое значение, даже если локальная переменная параметра не стала другой.

```js
const state = {profile: {city: 'Rome'}};
const snapshot = state;

function updateCity(profile) {
    profile.city = 'Paris';
}

updateCity(state.profile);
console.log(snapshot.profile.city); // Paris
```

Такой `snapshot` не является независимым снимком: в нем осталась ссылка на исходный объект. Это особенно важно в
редакторах форм и отмене изменений, где черновик не должен менять сохраненное состояние.

Для независимого immutable update можно скопировать только изменяемые уровни:
`const next = {...state, profile: {...state.profile, city: 'London'}};`. Само значение `state` останется прежним. Если у
`city` был setter, запись могла бы вызвать дополнительную логику, поэтому не следует считать мутацию всегда безобидным
присваиванием.

</td></tr></table>

</details>

<details>
<summary>Почему переназначение параметра внутри функции не меняет внешнюю переменную?</summary><br>
<table><tr><td>

**Короткий ответ**

Параметр — локальная переменная функции. Присваивание заменяет только локальную копию ссылки, а внешняя переменная
продолжает указывать на прежний объект.

**Полный ответ**

Параметр имеет собственное локальное связывание имени со значением. Операция присваивания новому значению меняет только
это связывание. Она не имеет доступа к связыванию переменной в вызывающей области видимости.

```js
function replaceUser(user) {
    user = {name: 'Bob'};
    return user;
}

let user = {name: 'Alice'};
const original = user;

const replacement = replaceUser(user);
console.log(user === original); // true

user = replacement;
console.log(user === original); // false
console.log(original.name); // Alice
```

Важное отличие от присваивания `user.name = 'Bob'`: во втором случае изменяется свойство самого объекта, и все алиасы
видят изменение. Переназначение, напротив, создает новый путь к другому объекту.

В функциях преобразования данных удобнее явно возвращать результат, чтобы вызывающая сторона сама решила, когда заменить
ссылку (например, после успешного сохранения формы). Это также позволяет сохранять прежнее значение при отмене или
ошибке.

</td></tr></table>

</details>

<details>
<summary>Как работает сравнение объектов через <code>===</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

=== для объектов сравнивает identity: указывают ли значения на один объект. Два отдельных объекта с одинаковыми
свойствами не равны. Для структурного сравнения нужна отдельная функция с правилами для конкретного domain.

**Полный ответ**

Строгое равенство сравнивает объекты по identity, а не по набору или значениям свойств. Если создать два объекта с
одинаковой структурой, они не становятся одним экземпляром.

```js
const a = {id: 17};
const b = {...a};

console.log(a === b); // false
console.log(a === a); // true

const cache = new Map([[a, 'cached']]);
console.log(cache.get(b)); // undefined
```

Это свойство используют при мемоизации, проверке изменений и хранении объектов в `Map` или `Set`. Если нужны сравнение
записей по бизнес-ключу или структурное сравнение, правила должны быть явными: какие поля важны, как обрабатывать
массивы, даты и циклические ссылки. Сравнение через `JSON.stringify` не универсально: порядок ключей может различаться,
а часть значений не имеет JSON-представления.

`Object.is` также сравнивает объекты по identity. Его отличие от `===` относится к отдельным числовым случаям: `NaN`
считается равным себе, а `+0` отличается от `-0`.

См. [IsStrictlyEqual](https://tc39.es/ecma262/#sec-isstrictlyequal).

</td></tr></table>

</details>

<details>
<summary>Чем отличаются spread, <code>Object.assign</code> и <code>structuredClone</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Spread и Object.assign создают shallow copy enumerable own properties; первый удобен декларативно, второй умеет писать в
заданный target. structuredClone выполняет deep clone поддерживаемых structured-clone типов и сохраняет cycles. Функции,
DOM nodes и некоторые class semantics он не копирует.

**Полный ответ**

Объектный spread и `Object.assign` копируют собственные перечисляемые свойства источника, включая symbol keys. Они не
клонируют вложенные значения и не сохраняют дескрипторы исходных свойств. Однако spread определяет свойства нового
объекта, а `Object.assign` присваивает их существующему target, поэтому может вызвать setter.

```js
let assigned = 0;
const target = {
    set value(v) {
        assigned = v;
    },
};

Object.assign(target, {value: 42});
console.log(assigned); // 42

const copy = {...target, value: 7};
console.log(assigned, copy.value); // 42 7
```

`structuredClone` — отдельный Web API, а не синтаксис ECMAScript. Он поддерживает целый граф клонируемых данных:
например, `Date`, `Map`, `Set`, typed arrays и циклы. Функции и DOM-узлы не клонируются; прототип пользовательского
класса и его методы не сохраняются как при создании нового экземпляра этого класса. Неподдерживаемые значения могут
привести к `DataCloneError`.

Для больших `ArrayBuffer` можно использовать transfer list, если допустима передача владения: исходный буфер после
переноса становится недоступным для использования. Для обычного обновления объекта в UI достаточно spread; для
независимого состояния сложной формы нужно выбрать копирование по контракту данных.

См. [Object.assign](https://tc39.es/ecma262/#sec-object.assign) и
[Structured cloning API](https://html.spec.whatwg.org/multipage/structured-data.html#dom-structuredclone).

</td></tr></table>

</details>

<details>
<summary>Какие ограничения есть у <code>JSON.parse(JSON.stringify(...))</code> для deep copy?</summary><br>
<table><tr><td>

**Короткий ответ**

Метод теряет undefined, functions, symbols, prototype и типы вроде Date, Map, Set, а BigInt вызывает ошибку. Циклические
ссылки также не поддерживаются. Он подходит только для заведомо JSON-совместимых данных.

**Полный ответ**

JSON описывает только числа, строки, логические значения, `null`, массивы и объекты с текстовыми ключами. Сериализация
является преобразованием к этому формату, а не универсальным копированием объекта:

```js
const data = {
    absent: undefined,
    list: [undefined, NaN, Infinity],
    date: new Date('2026-01-01T00:00:00Z'),
    map: new Map([['a', 1]]),
};
const copy = JSON.parse(JSON.stringify(data));

console.log(Object.hasOwn(copy, 'absent')); // false
console.log(copy.list); // [null, null, null]
console.log(copy.date, copy.map); // 2026-01-01T00:00:00.000Z {}
```

Функции и symbol-значения в свойствах объектов пропускаются, а в массивах заменяются на `null`. Symbol keys не
сериализуются. `Date` стандартно преобразуется в строку через `toJSON`; `BigInt` без специального преобразования и
циклическая ссылка вызывают `TypeError`. Даже повторная ссылка на один объект после round trip становится двумя
независимыми объектами.

Replacer и reviver позволяют договориться о специальном формате для нестандартных типов, но это уже явная схема
сериализации, а не бесплатное сохранение всех свойств языка. Для DTO с заведомо JSON-совместимой структурой метод может
быть достаточен; для состояния с датами, коллекциями и графами ссылок лучше выбрать другой способ.

См. [JSON.stringify](https://tc39.es/ecma262/#sec-json.stringify) и
[JSON.parse](https://tc39.es/ecma262/#sec-json.parse).

</td></tr></table>

</details>

<details>
<summary>Почему стоимость <code>JSON.parse</code> и <code>JSON.stringify</code> важна?</summary><br>
<table><tr><td>

**Короткий ответ**

JSON.parse() и JSON.stringify() выполняют синхронную работу и могут блокировать main thread на больших payload. Большой
ответ API может быть быстрым по сети, но затем зависнуть на parsing, нормализации и rendering.

**Полный ответ**

Получение HTTP-ответа асинхронно, но явный вызов `JSON.parse(text)` или `JSON.stringify(data)` выполняется до возврата
управления вызывающему коду. В браузере длительная обработка на главном потоке может задержать input events и следующий
кадр. При большом объекте одновременно могут существовать исходный текст, разобранные данные и промежуточные
представления.

Сначала стоит отделить сетевую задержку от CPU-работы и измерить обработку на репрезентативном устройстве:

```js
function parseMeasured(payload) {
    const start = performance.now();
    const result = JSON.parse(payload);
    const parseDuration = performance.now() - start;

    console.log(parseDuration); // измеренное время разбора в миллисекундах
    return result;
}
```

Оборачивание синхронного разбора в `Promise.resolve().then(...)` не переносит его в другой поток. Если именно парсинг
дорогой, можно уменьшить payload или разбить его на независимо обрабатываемые части на уровне контракта API, например
страницы данных или поток записей. Обычный `JSON.parse` требует целый JSON-текст, нельзя просто разбирать произвольные
сетевые chunks независимо.

Web Worker позволяет выполнить разбор и тяжелое преобразование вне main thread, но передачу большого объекта обратно
тоже нужно учитывать: structured cloning и применение результата могут стоить дорого. Иногда достаточно возвращать
только агрегат или отображаемую часть данных. Не стоит вводить Worker или новый формат до измерений: выигрыш зависит от
объема, частоты, устройства и стоимости рендеринга.

См. [Optimize long tasks](https://web.dev/articles/optimize-long-tasks).

</td></tr></table>

</details>

### Типы, функции и область видимости

<details>
<summary>Что такое область видимости в JS?</summary><br>
<table><tr><td>

**Короткий ответ**

Область видимости в JavaScript — это правило, которое определяет, где переменная, функция или класс доступны в коде.

**Полный ответ**

Область видимости определяется местом объявления имени, а не местом вызова функции. Поиск идентификатора идет из
текущего лексического окружения к внешним; ближайшее объявление скрывает одноименное внешнее.

```js
const label = 'внешнее';

function read() {
    return label;
}

function render() {
    const label = 'внутреннее';
    return read();
}

console.log(render()); // внешнее
```

`var` объявляется в области функции (или классического скрипта), а `let` и `const` ограничены блоком. До выполнения
объявления `let` или `const` обращение к этой привязке приводит к ReferenceError, даже если внешняя одноименная
переменная существует. Это temporal dead zone.

В классическом браузерном скрипте глобальный `var` создает свойство глобального объекта, а глобальный `let` — отдельную
лексическую привязку:

```html
<script>
    var count = 1;
    let limit = 2;
    console.log(globalThis.count, globalThis.limit); // 1 undefined
</script>
```

В ES-модуле оба объявления остаются в области модуля. Поэтому при переносе классического скрипта в модуль нельзя
рассчитывать на прежнее появление имен в `globalThis`. В приложениях зависимости лучше передавать через import/export
или параметры функций, а не через случайные глобальные имена.

![Поиск имени во внешней области объявления функции и в области вызывающего кода](assets/lexical-scope-lookup.png)

См. [Environment Records](https://tc39.es/ecma262/2026/#sec-environment-records).

</td></tr></table>

</details>

<details>
<summary>Какие типы данных есть в JavaScript?</summary><br>
<table><tr><td>

**Короткий ответ**

В JavaScript есть семь примитивных типов: string, number, bigint, boolean, undefined, symbol и null.

**Полный ответ**

ECMAScript различает семь примитивных типов и тип Object. Примитивное значение неизменно; у объектов есть идентичность.
В частности, массив и функция относятся к Object, а не образуют отдельные языковые типы.

```js
const values = ['hello', 42, 123n, true, undefined, null, Symbol('id'), {}, [], () => {}];

console.log(values.map((value) => typeof value));
// ['string', 'number', 'bigint', 'boolean', 'undefined',
//  'object', 'symbol', 'object', 'object', 'function']
```

`typeof` не является полным классификатором типов. Для null нужна отдельная проверка `value === null`, а для массивов —
`Array.isArray(value)`. Последняя работает даже с массивами из другого окна браузера, где конструктор Array имеет другую
идентичность.

```js
function classify(value) {
    if (value === null) {
        return 'null';
    }

    if (Array.isArray(value)) {
        return 'array';
    }

    return typeof value;
}

console.log(classify(null), classify([]), classify({})); // null array object
```

При разборе JSON-данных эти проверки помогают выбрать ветку обработки, но не заменяют валидацию структуры: объект может
не содержать обязательных полей. Также не следует создавать обертки вроде `new Number(0)`: это объект, а не числовой
примитив, поэтому в логическом контексте он истинный.

![img.png](assets/data-types.png)

См. [ECMAScript Language Types](https://tc39.es/ecma262/2026/#sec-ecmascript-language-types) и
[оператор typeof](https://tc39.es/ecma262/2026/#sec-typeof-operator).

</td></tr></table>

</details>

<details>
<summary>В чем разница между call и apply, bind в JS?</summary><br>
<table><tr><td>

**Короткий ответ**

call и apply делают одно и то же: вызывают функцию с явно заданным this.

**Полный ответ**

`call` и `apply` сразу вызывают функцию и возвращают ее результат. `call` принимает отдельные аргументы, `apply` —
массивоподобный объект (не обязательно массив и не обязательно iterable). `bind` создает новую функцию, фиксируя
получателя и начальные аргументы.

```js
function greet(city, age) {
    return `${this.name}, ${city}, ${age}`;
}

const user = {name: 'Max'};
const bound = greet.bind(user, 'Moscow');

console.log(greet.call(user, 'Moscow', 32)); // Max, Moscow, 32
console.log(greet.apply(user, {0: 'Moscow', 1: 32, length: 2})); // Max, Moscow, 32
console.log(bound.call({name: 'Ada'}, 32)); // Max, Moscow, 32
```

В последней строке повторный call не заменяет уже зафиксированный this. У стрелочной функции собственной привязки this
нет, поэтому call/apply/bind не меняют ее this, хотя bind может частично применить аргументы.

Практический случай — метод компонента передается как callback. Если создавать bound-функцию при каждой регистрации и
удалении обработчика, ссылки будут отличаться:

```js
const target = new EventTarget();
const counter = {
    value: 0,
    increment() {
        this.value++;
    },
};
const listener = counter.increment.bind(counter);

target.addEventListener('tick', listener);
target.dispatchEvent(new Event('tick'));
target.removeEventListener('tick', listener);
target.dispatchEvent(new Event('tick'));

console.log(counter.value); // 1
```

Сохраняйте ссылку на bound callback, когда API удаляет обработчик по идентичности функции. Другой крайний случай — вызов
bound-конструктора через `new`: начальные аргументы сохраняются, но зафиксированный this игнорируется, поскольку
создается новый экземпляр.

См. [Function.prototype](https://tc39.es/ecma262/2026/#sec-properties-of-the-function-prototype-object).

</td></tr></table>

</details>

<details>
<summary>В чем отличие нативных (Native) объектов от хост-объектов (Host objects)?</summary><br>
<table><tr><td>

**Короткий ответ**

Нативные объекты — часть спецификации языка. Они доступны нам вне зависимости от того, на каком клиенте исполняется наш
код. Примеры: Array, Date и Math. Полный список нативных объектов.

**Полный ответ**

В современной терминологии стоит разделять встроенные объекты, определенные ECMAScript, и объекты или функции, которые
предоставляет среда выполнения. Array, Math, Promise, Map и JSON относятся к языку. DOM, файловая система и управление
процессом определяются другими спецификациями или средой.

```js
const capabilities = {
    arrays: typeof Array === 'function',
    dom: typeof globalThis.document?.createElement === 'function',
    network: typeof globalThis.fetch === 'function',
};
```

Array доступен в браузере, Web Worker и Node.js. DOM-дерево доступно в обычном браузерном окне, но не в Web Worker и не
в стандартном Node.js. Fetch, напротив, предоставляется и современным Node.js, поэтому наличие fetch не доказывает, что
код работает в браузере. `globalThis` описан в ECMAScript, а набор его дополнительных свойств зависит от среды.

Это важно для Angular SSR или тестов: доступ к document на уровне модуля может аварийно завершить импорт на сервере.
Проверяйте нужную возможность и отделяйте платформенную часть от переносимой логики; в Angular можно получать
платформенные зависимости через DI. Наличия метода недостаточно, если выполнение требует разрешения или защищенного
контекста браузера.

Обычные объекты, созданные в коде литералом или через класс, не становятся встроенными объектами языка.

См. [ECMAScript: Overview](https://tc39.es/ecma262/2026/#sec-overview),
[Node.js Globals](https://nodejs.org/api/globals.html#fetch) и
[HTML: Web Workers](https://html.spec.whatwg.org/multipage/workers.html).

</td></tr></table>

</details>

### Массивы, объекты и даты

<details>
<summary>Что такое Object.fromEntries?</summary><br>
<table><tr><td>

**Короткий ответ**

Object.fromEntries() преобразует iterable пар [key, value] в объект. Это обратная операция к Object.entries(); ее удобно
сочетать с map, filter, Map и URLSearchParams.

**Полный ответ**

`Object.fromEntries()` преобразует iterable пар `[key, value]` в объект. Это обратная операция к `Object.entries()`; ее
удобно сочетать с `map`, `filter`, `Map` и `URLSearchParams`.

```ts
const entries = [
    ['name', 'Max'],
    ['role', 'frontend'],
];

const user = Object.fromEntries(entries);
// { name: "Max", role: "frontend" }
```

Пример фильтрации свойств:

```ts
const params = {
    search: 'angular',
    page: 1,
    empty: undefined,
};

const cleaned = Object.fromEntries(
    Object.entries(params).filter(([, value]) => value !== undefined),
);

// { search: "angular", page: 1 }
```

Повторяющийся ключ перезаписывается последней парой. Ключи преобразуются в ключи свойств: число становится строкой, а
`Symbol` сохраняется. Например, это важно при преобразовании URL-параметров, где один фильтр может встречаться несколько
раз.

```js
const query = new URLSearchParams('tag=angular&tag=typescript');
const filters = Object.fromEntries(query);

console.log(filters.tag); // typescript
console.log(query.getAll('tag')); // ['angular', 'typescript']
```

Если повторяющиеся значения имеют смысл, используйте `getAll` или группируйте пары, а не теряйте их при преобразовании.
Пары со значением `undefined` создают собственное свойство; удаление пустых значений требует явного фильтра.

См. [Object.fromEntries](https://tc39.es/ecma262/#sec-object.fromentries).

</td></tr></table>

</details>

<details>
<summary>Что такое Array.prototype.reduce?</summary><br>
<table><tr><td>

**Короткий ответ**

reduce() последовательно сворачивает массив в одно значение. Результатом может быть число, объект, массив или Map.

**Полный ответ**

Reduce передает callback накопленный результат, текущее значение, индекс и исходный массив; возвращаемое callback
значение становится новым аккумулятором. В конце метод возвращает аккумулятор, не массив промежуточных результатов.

```js
const orders = [
    {currency: 'EUR', amount: 10},
    {currency: 'USD', amount: 5},
    {currency: 'EUR', amount: 20},
];

const totals = orders.reduce((result, {currency, amount}) => {
    result.set(currency, (result.get(currency) ?? 0) + amount);
    return result;
}, new Map());

console.log([...totals]); // [['EUR', 30], ['USD', 5]]
```

Здесь накапливается новая Map, исходные заказы не изменяются. В отличие от сложения всех чисел, группировка учитывает
валюту: не надо складывать несопоставимые величины. При использовании обычного объекта со spread на каждом шаге
копирование растущего аккумулятора может стоить квадратичной работы; сравните с локальным изменением нового Map/объекта
или обычным циклом.

Начальное значение определяет также поведение пустого массива: `[].reduce((a, b) => a + b, 0)` возвращает 0, а без
initialValue выбрасывает TypeError. Без начального значения первый присутствующий элемент становится аккумулятором,
callback для него не вызывается. Пустые слоты пропускаются (если соответствующего свойства нет и в prototype chain).
Reduce не прерывается по условию — для раннего выхода удобнее find/some/every или цикл.

</td></tr></table>

</details>

<details>
<summary>Что такое sparse array?</summary><br>
<table><tr><td>

**Короткий ответ**

Sparse array, разреженный массив, содержит пустые слоты, в которых нет свойства с соответствующим индексом. Это не то же
самое, что явное значение undefined.

**Полный ответ**

У разреженного массива length включает индексы, для которых свойство не создано. Например, `new Array(3)` имеет длину 3,
но не содержит трех собственных значений undefined. Присваивание за текущей длиной и delete также могут создать пустые
слоты.

```js
const holes = [1, , 3];
const dense = [1, undefined, 3];
console.log(Object.hasOwn(holes, 1), Object.hasOwn(dense, 1)); // false true

console.log(holes.map(() => 0)); // [0, <empty>, 0]
console.log(holes.filter(() => true)); // [1, 3]
console.log([...holes]); // [1, undefined, 3]
console.log(holes.includes(undefined), holes.indexOf(undefined)); // true -1
```

Методы выполняют разные операции: map/forEach/filter/reduce проверяют наличие свойства и пропускают отсутствующее;
find/includes и итератор массива читают индекс, поэтому обычный hole наблюдается как undefined. Если в prototype chain
есть свойство с этим индексом, его значение может быть прочитано: Object.hasOwn, в отличие от in, проверяет именно
собственный слот.

Практическая ошибка — `new Array(5).map(makeItem)` не вызовет makeItem ни разу на обычном массиве. Для генерации пяти
элементов используйте `Array.from({length: 5}, (_, i) => i)`. Удаляя строку из UI, применяйте splice/filter, а не
delete: delete не сдвигает элементы и не уменьшает length. См.
[Indexed Collections](https://tc39.es/ecma262/2025/multipage/indexed-collections.html).

</td></tr></table>

</details>

<details>
<summary>Что такое ISO-формат даты?</summary><br>
<table><tr><td>

**Короткий ответ**

ISO 8601 - распространенный стандарт записи даты и времени. В JavaScript часто встречается формат
YYYY-MM-DDTHH:mm:ss.sssZ.

**Полный ответ**

ISO 8601 описывает несколько представлений даты, времени и интервалов. ECMAScript определяет собственный совместимый
формат обмена для Date. Запись даты и времени с явным смещением описывает момент, который можно однозначно преобразовать
в timestamp.

```ts
const utc = new Date('2026-06-20T07:30:00.000Z');
const offset = new Date('2026-06-20T10:30:00+03:00');

utc.getTime() === offset.getTime(); // true
```

`T` отделяет время от даты, `Z` означает нулевое смещение UTC. Смещение `+03:00` не является названием часового пояса:
оно определяет конкретный момент, но не правила будущих переходов времени.

В Date строка `2026-06-20` без времени интерпретируется как полночь UTC, а `2026-06-20T10:30:00` без смещения - как
локальное время среды. Поэтому одинаковый timestamp ожидается только при явно согласованном контракте. Дни рождения,
даты отпусков и другие календарные даты без времени лучше передавать отдельным типом или проверенной строкой
`YYYY-MM-DD`, а не превращать их в UTC-момент. См.
[Date Time String Format](https://tc39.es/ecma262/multipage/numbers-and-dates.html#sec-date-time-string-format).

</td></tr></table>

</details>

<details>
<summary>Что такое Object.groupBy и когда его использовать?</summary><br>
<table><tr><td>

**Короткий ответ**

Object.groupBy() группирует элементы iterable по ключу, который возвращает callback. Результат - объект, поэтому API
удобно использовать, когда ключи группировки можно представить строками или symbols.

**Полный ответ**

`Object.groupBy()` группирует элементы iterable по ключу, который возвращает callback. Результат - объект, поэтому API
удобно использовать, когда ключи группировки можно представить строками или symbols.

```ts
const operations = [
    {date: '2017-07-31', amount: 5422},
    {date: '2018-03-31', amount: 5654},
    {date: '2017-08-31', amount: 5451},
];

const byYear = Object.groupBy(operations, ({date}) => date.slice(0, 4));

// {
//   "2017": [...],
//   "2018": [...]
// }
```

`Object.groupBy()` подходит, например, для группировки операций по году или задач по статусу. Возвращаемый объект имеет
`null` в качестве prototype, поэтому методы вроде `hasOwnProperty()` у него напрямую недоступны.

Метод создает новые массивы групп, но не копирует сами элементы. Ключ callback преобразуется через `ToPropertyKey`;
одинаковые строковые ключи попадут в одну группу. Пустой iterable создает пустой объект без прототипа.

```js
const tickets = [
    {status: '__proto__', id: 1},
    {status: 'open', id: 2},
];
const groups = Object.groupBy(tickets, ({status}) => status);

console.log(Object.getPrototypeOf(groups)); // null
console.log(groups.__proto__[0] === tickets[0]); // true
console.log(groups.closed); // undefined
```

В интерфейсе список закрытых задач можно получить как `groups.closed ?? []`: отсутствующая группа не является пустым
массивом. Если нужно только число элементов по статусу, достаточно счетчиков, не обязательно хранить массив каждой
группы.

См. [Object.groupBy](https://tc39.es/ecma262/#sec-object.groupby).

</td></tr></table>

</details>

<details>
<summary>Чем Object.groupBy отличается от Map.groupBy?</summary><br>
<table><tr><td>

**Короткий ответ**

Object.groupBy() возвращает объект и удобен для строковых ключей. Map.groupBy() возвращает Map и сохраняет ключ без
преобразования в строку: им может быть объект, дата или другое значение.

**Полный ответ**

`Object.groupBy()` возвращает объект и удобен для строковых ключей. `Map.groupBy()` возвращает `Map` и сохраняет ключ
без преобразования в строку: им может быть объект, дата или другое значение.

```ts
const active = {label: 'active'};
const archived = {label: 'archived'};

const users = [
    {name: 'Max', status: active},
    {name: 'Anna', status: archived},
    {name: 'Kate', status: active},
];

const grouped = Map.groupBy(users, ({status}) => status);

grouped.get(active);
// [{ name: "Max", ... }, { name: "Kate", ... }]
```

Выбор зависит от того, какие ключи нужны и будет ли результат дальше использоваться как объект или `Map`.

Для объектных ключей Map сравнивает identity, а не содержимое. Два разных объекта с одинаковым полем `label` образуют
разные группы. Object.groupBy преобразует такие объекты в строковые ключи, поэтому группы могут неожиданно слиться.

```js
const first = {id: 1};
const second = {id: 1};
const values = [first, second];

console.log(Map.groupBy(values, (value) => value).size); // 2
console.log(Object.keys(Object.groupBy(values, (value) => value)).length); // 1
console.log(Map.groupBy(values, ({id}) => id).size); // 1
```

Если группировка должна учитывать бизнес-идентификатор, возвращайте `id`, не сам объект. У `Map` ключи сохраняют порядок
первого появления; для объекта с индексными строковыми ключами этот порядок может измениться при перечислении. Также
`Map` нельзя напрямую сериализовать в JSON как обычный словарь.

![Как группировка по ссылке отличается от группировки по строке](assets/object-groupby-identity.png)

См. [Map.groupBy](https://tc39.es/ecma262/#sec-map.groupby).

</td></tr></table>

</details>

<details>
<summary>Что делает Object.hasOwn?</summary><br>
<table><tr><td>

**Короткий ответ**

Object.hasOwn(object, key) проверяет, есть ли свойство непосредственно у объекта, а не в его prototype chain.

**Полный ответ**

`Object.hasOwn(object, key)` проверяет, есть ли свойство непосредственно у объекта, а не в его prototype chain.

```ts
const user = Object.create({role: 'admin'}) as {
    name?: string;
    role: string;
};

user.name = 'Max';

Object.hasOwn(user, 'name'); // true
Object.hasOwn(user, 'role'); // false
'role' in user; // true
```

В отличие от `object.hasOwnProperty()`, статический метод работает с объектами без prototype и объектами,
переопределившими `hasOwnProperty`.

Наличие свойства не связано с его значением и перечислимостью. Проверка не вызывает getter обычного объекта.

```js
let reads = 0;
const record = Object.defineProperty({optional: undefined}, 'hidden', {
    get() {
        reads += 1;
    },
});

console.log(Object.hasOwn(record, 'optional')); // true
console.log(Object.hasOwn(record, 'hidden')); // true
console.log(Object.keys(record)); // ['optional']
console.log(reads); // 0
```

Это удобно для patch-запроса, где отсутствие поля означает «оставить прежнее значение», а присутствие поля с `undefined`
может означать другой сценарий. Сначала убедитесь, что входные данные являются объектом: вызов с `null` или `undefined`
бросает TypeError. Для Proxy возможно выполнение trap `getOwnPropertyDescriptor`.

См. [Object.hasOwn](https://tc39.es/ecma262/#sec-object.hasown).

</td></tr></table>

</details>

<details>
<summary>Чем Object.hasOwn отличается от оператора in?</summary><br>
<table><tr><td>

**Короткий ответ**

Object.hasOwn() проверяет только собственное свойство. Оператор in ищет ключ и в самом объекте, и во всей prototype
chain.

**Полный ответ**

`Object.hasOwn()` проверяет только собственное свойство. Оператор `in` ищет ключ и в самом объекте, и во всей prototype
chain.

`Object.hasOwn()` подходит для проверки входных данных и словарей. `in` полезен, когда наличие унаследованного свойства
тоже является частью контракта, а в TypeScript еще используется для narrowing union types.

Например, при проверке словаря из разрешенных полей унаследованный ключ не должен считаться явно заданным:

```js
const defaults = {enabled: true};
const config = Object.create(defaults);
config.enabled = undefined;

console.log(Object.hasOwn(config, 'enabled')); // true
delete config.enabled;
console.log(Object.hasOwn(config, 'enabled')); // false
console.log('enabled' in config); // true
```

Выражение `key in object` не читает значение, но проверяет цепочку прототипов. Для массивов оно различает пропуск и явно
установленное `undefined`: `0 in Array(1)` ложно, а `0 in [undefined]` истинно. Правая часть оператора должна быть
объектом; проверять примитив как словарь нельзя. Ни один из способов не проверяет тип значения, поэтому для валидации
входа понадобится дополнительная проверка.

См. [HasProperty](https://tc39.es/ecma262/#sec-hasproperty).

</td></tr></table>

</details>

<details>
<summary>Чем Object.entries отличается от Object.fromEntries?</summary><br>
<table><tr><td>

**Короткий ответ**

Object.entries() превращает собственные enumerable string-keyed свойства объекта в массив пар [key, value].
Object.fromEntries() выполняет обратное преобразование.

**Полный ответ**

`Object.entries()` превращает собственные enumerable string-keyed свойства объекта в массив пар `[key, value]`.
`Object.fromEntries()` выполняет обратное преобразование.

```ts
const user = {name: 'Max', role: 'frontend'};
const entries = Object.entries(user);
const copy = Object.fromEntries(entries);
```

Symbols не попадают в `Object.entries()`.

Обратное преобразование не восстанавливает объект целиком: теряются неперечислимые и унаследованные свойства,
дескрипторы, прототип и символы. Значения объектов остаются ссылками. Также `Object.entries` читает значения getter, а
`Object.fromEntries` создает обычные свойства данных.

```js
const key = Symbol('id');
const source = Object.create(
    {inherited: 1},
    {
        hidden: {value: 2},
        visible: {value: {count: 1}, enumerable: true},
        [key]: {value: 3, enumerable: true},
    },
);
const copy = Object.fromEntries(Object.entries(source));

console.log(Reflect.ownKeys(copy)); // ['visible']
console.log(copy.visible === source.visible); // true
console.log(Object.fromEntries([[key, 3]])[key]); // 3
```

Такой способ подходит для преобразования JSON-подобного DTO, а не для точного клонирования экземпляра класса. Для работы
с дескрипторами используйте `Object.getOwnPropertyDescriptors` и `Object.create`.

См. [Object.entries](https://tc39.es/ecma262/#sec-object.entries).

</td></tr></table>

</details>

<details>
<summary>Что возвращает Object.keys и в каком порядке?</summary><br>
<table><tr><td>

**Короткий ответ**

Object.keys() возвращает массив собственных enumerable строковых ключей. Symbol-ключи в результат не входят.

**Полный ответ**

`Object.keys()` возвращает массив собственных enumerable строковых ключей. Symbol-ключи в результат не входят.

Integer-like ключи идут по возрастанию, остальные строковые ключи - в порядке добавления:

```ts
const value = {10: 'ten', 2: 'two', name: 'Max'};

Object.keys(value); // ["2", "10", "name"]
```

Порядок определен спецификацией, но бизнес-логику сортировки лучше выражать явно, а не связывать со способом хранения
объекта.

Для обычного объекта точнее говорить об индексах массива: строка должна быть канонической записью целого числа от 0 до
2³² − 2. Например, `'01'`, `'-1'` и `'4294967295'` не относятся к этой группе.

```js
const value = {};
for (const key of ['01', '10', '2', '-1', '4294967295', '4294967294']) {
    value[key] = true;
}

console.log(Object.keys(value));
// ['2', '10', '4294967294', '01', '-1', '4294967295']
```

Удаление обычного строкового ключа и повторная вставка переносит его в конец строковой группы. Простое присваивание
нового значения порядок не меняет. Если пользовательский порядок должен совпадать с порядком вставки и ключи похожи на
индексы, храните последовательность в массиве или `Map`. Proxy также может задать собственный порядок через trap
`ownKeys` в рамках инвариантов.

См. [OrdinaryOwnPropertyKeys](https://tc39.es/ecma262/#sec-ordinaryownpropertykeys).

</td></tr></table>

</details>

<details>
<summary>Чем flat отличается от flatMap?</summary><br>
<table><tr><td>

**Короткий ответ**

flat(depth) создает новый массив, раскрывая вложенные массивы на указанную глубину. flatMap(callback) сначала
преобразует каждый элемент, затем раскрывает результат на один уровень.

**Полный ответ**

Flat раскрывает уже существующую структуру вложенных массивов, глубина по умолчанию равна 1. FlatMap совмещает
преобразование каждого присутствующего элемента с раскрытием возвращенного массива на один уровень. Оба возвращают новый
массив.

```js
const nested = [[1, [2]], [3]];
console.log(nested.flat()); // [1, [2], 3]
console.log(nested.flat(2)); // [1, 2, 3]

const items = [
    {id: 1, tags: ['a', 'b']},
    {id: 2, tags: ['c']},
];
console.log(items.flatMap(({id, tags}) => tags.map((tag) => ({id, tag}))));
// [{id: 1, tag: 'a'}, {id: 1, tag: 'b'}, {id: 2, tag: 'c'}]
```

Второй пример удобен для представления «одна сущность — несколько строк с тегами» без вложенных списков. Callback
flatMap может возвращать не только массив: одиночное значение попадет в результат как один элемент. Не любой iterable
автоматически раскрывается: возвращенный Set или массивоподобный объект останется самостоятельным элементом, поскольку
flatten раскрывает именно массивы.

Глубина Infinity полезна для конечного дерева массивов, но не предназначена для циклических ссылок. Методы не выполняют
глубокое копирование объектов внутри результата; изменения их полей могут затронуть исходные данные.

</td></tr></table>

</details>

<details>
<summary>Когда использовать flatMap вместо map().flat()?</summary><br>
<table><tr><td>

**Короткий ответ**

flatMap() короче выражает преобразование, при котором один входной элемент дает ноль, один или несколько выходных
элементов.

**Полный ответ**

Применяйте flatMap, если из каждого элемента нужно получить переменное число элементов результата. Например, превратить
событийные интервалы в отдельные подписи или пропустить пустые результаты без промежуточного массива массивов.

```js
const rows = [
    {id: 'A', values: [10, 20]},
    {id: 'B', values: []},
    {id: 'C', values: [30]},
];

const cells = rows.flatMap(({id, values}) => values.map((value) => id + ':' + value));
console.log(cells); // ['A:10', 'A:20', 'C:30']
```

При чистом callback для обычных массивов `flatMap(fn)` дает тот же результат, что `map(fn).flat(1)`, причем внешний
промежуточный массив не нужен. Но это не буквальное тождество всех наблюдаемых эффектов: flatMap раскрывает каждый
возвращенный массив сразу, а map().flat() раскрывает их после всех вызовов callback. Если callback возвращает одну и ту
же изменяемую коллекцию или есть getters с побочными эффектами, результат может отличаться.

Если нужен результат ровно из одного элемента на каждый вход, обычный map понятнее. Если только отбрасываем ненужные,
filter выражает намерение напрямую. Для большей глубины вложенности существует flat(depth). Не обещайте измеримое
ускорение от flatMap без профилирования: callback может сам создавать множество временных массивов.

</td></tr></table>

</details>

<details>
<summary>Чем toSorted отличается от sort?</summary><br>
<table><tr><td>

**Короткий ответ**

sort() сортирует массив на месте, а toSorted() возвращает новый массив. toSorted() удобнее для immutable state, Angular
signals и Redux-подобных подходов.

**Полный ответ**

Sort меняет порядок элементов исходного массива и возвращает ту же ссылку; toSorted (ES2023) возвращает новый массив с
этим порядком. Сравнение по умолчанию основано на строковом представлении значений, поэтому для чисел нужен comparator.

```js
const numbers = [10, 2, 30];
console.log(numbers.toSorted()); // [10, 2, 30]
console.log(numbers.toSorted((a, b) => a - b)); // [2, 10, 30]
console.log(numbers); // [10, 2, 30]

const tickets = [
    {id: 'a', rank: 2},
    {id: 'b', rank: 1},
    {id: 'c', rank: 2},
];
const sorted = tickets.toSorted((a, b) => a.rank - b.rank);
console.log(sorted.map((x) => x.id)); // ['b', 'a', 'c']
console.log(sorted[1] === tickets[0]); // true
```

Современная сортировка стабильна: равные по comparator элементы сохраняют взаимный порядок, поэтому a идет перед c.
Comparator должен выражать согласованный порядок (отрицательное число, ноль, положительное); булева функция `a > b` не
годится, поскольку не возвращает отрицательный результат, а асимметричный comparator может дать непредсказуемый порядок.

Копирование поверхностное: объекты в отсортированном массиве те же. При разреженных массивах sort оставляет
отсутствующие слоты в конце, а toSorted читает их как undefined и создает плотный массив (при обычном prototype).
Сложность и алгоритм реализации сортировки стандарт не фиксирует. Для immutable state стоимость дополнительного массива
оправданна, но не сортируйте огромный список повторно в каждом рендере.

</td></tr></table>

</details>

<details>
<summary>Чем reverse отличается от toReversed?</summary><br>
<table><tr><td>

**Короткий ответ**

reverse() меняет порядок элементов исходного массива. toReversed() возвращает новый массив и не мутирует источник.

**Полный ответ**

Reverse обращает порядок индексов в существующем массиве; возвращаемый результат идентичен источнику. ToReversed
(ES2023) создает новый массив. Это удобно, если один экран показывает события от старых к новым, а другой — наоборот:
обеим проекциям нужен исходный порядок.

```js
const history = [{id: 1}, {id: 2}];
const newestFirst = history.toReversed();
console.log(history.map((x) => x.id)); // [1, 2]
console.log(newestFirst.map((x) => x.id)); // [2, 1]
console.log(newestFirst[0] === history[1]); // true

const sparse = [1, , 3];
console.log(Object.hasOwn(sparse.toReversed(), 1)); // true
console.log(Object.hasOwn(sparse.reverse(), 1)); // false
```

Новая ссылка не означает копирование каждого объекта: newestFirst[0] и history[1] указывают на один объект. Еще одна
разница для обычных разреженных массивов: reverse переносит holes, а toReversed создает присутствующие значения
undefined. Для плотных массивов `[...history].reverse()` служит простой совместимой альтернативой при отсутствии нового
метода.

Если массив локальный, никем больше не используется и его значение после операции не нужно, мутация reverse допустима.
Для опубликованного состояния предпочтительнее новый массив, но при очень больших данных важно учитывать стоимость
копирования.

</td></tr></table>

</details>

<details>
<summary>Чем splice отличается от toSpliced?</summary><br>
<table><tr><td>

**Короткий ответ**

splice() изменяет исходный массив и возвращает удаленные элементы. toSpliced() возвращает новый массив с примененным
изменением.

**Полный ответ**

Один метод редактирует исходный массив и возвращает вырезанный фрагмент, другой формирует новый массив результата,
сохраняя исходный. Оба поддерживают удаление, вставку и замену по позиции; отрицательная позиция отсчитывается от конца.

```js
const items = ['a', 'b', 'c'];
const updated = items.toSpliced(1, 1, 'x', 'y');
console.log(updated, items); // ['a','x','y','c'] ['a','b','c']

const removed = items.splice(1, 1, 'x');
console.log(removed, items); // ['b'] ['a','x','c']

console.log(items.toSpliced(1)); // ['a']
console.log(items.toSpliced(1, undefined)); // ['a','x','c']
```

Здесь третий и четвертый выводы демонстрируют различие пропущенного deleteCount и явно переданного undefined: если
указан start, но не второй аргумент, удаляем остаток; undefined приводится к нулю и ничего не удаляет. Для вставки без
удаления явно передайте 0. Индекс за границей в splice/toSpliced ограничивается длиной массива, в отличие от with,
который требует существующую позицию.

Для изменения строки состояния по индексу toSpliced подготавливает новое значение, но не проверяет, та ли это
бизнес-сущность. Если список сортируется/фильтруется, сначала определите актуальный индекс по стабильному id. ToSpliced
создает плотный поверхностный массив; доступность ES2023 API зависит от целевых окружений.

</td></tr></table>

</details>

<details>
<summary>Что делает array.with?</summary><br>
<table><tr><td>

**Короткий ответ**

array.with(index, value) возвращает копию массива с замененным элементом. Исходный массив не меняется; поддерживаются и
отрицательные индексы.

**Полный ответ**

With заменяет значение в уже существующей позиции и возвращает новый поверхностный массив той же длины. Он не вставляет
и не удаляет элементы. Отрицательный индекс считается от конца, как у at; дробный индекс приводится к целому (в сторону
нуля).

```js
const rows = [
    {id: 1, done: false},
    {id: 2, done: false},
];
const updated = rows.with(-1, {...rows.at(-1), done: true});
console.log(rows[1].done, updated[1].done); // false true
console.log(updated[0] === rows[0]); // true

try {
    rows.with(2, {id: 3, done: true});
} catch (error) {
    console.log(error.name); // RangeError
}
```

Здесь создается новый объект только для обновляемой строки; остальные ссылки сохраняются. Если нужен append, используйте
spread/concat или toSpliced(length, 0, item). Особая ловушка: findIndex возвращает -1 при отсутствии элемента, а
with(-1, value) легально заменяет последний элемент. Поэтому при обновлении по id обязательно проверьте, что индекс не
отрицательный.

Метод ES2023 не мутирует исходный массив, но сам результат остается изменяемым и не защищен от записи в объекты. Пустые
слоты незамененных индексов в обычном разреженном массиве становятся присутствующим undefined. Для массовых изменений
map или один проход обычно яснее, чем множество последовательных with с копированием массива на каждом шаге.

</td></tr></table>

</details>

<details>
<summary>Почему immutable-методы массивов полезны в Angular?</summary><br>
<table><tr><td>

**Короткий ответ**

toSorted(), toReversed(), toSpliced() и with() создают новую ссылку. Это делает обновление signals, OnPush-компонентов и
store предсказуемым.

**Полный ответ**

Стандартное сравнение значений signals использует Object.is. Если update возвращает ту же ссылку на измененный массив,
зависимый computed может не быть инвалидирован. Такая же проблема возникает, когда OnPush-ребенок получает тот же объект
input: изменение поля само по себе не создает новый input; другие причины проверки (например, событие) могут всё же
обновить UI.

```ts
import {computed, signal} from '@angular/core';

const rows = signal([1, 2]);
const first = computed(() => rows()[0]);
console.log(first()); // 1

rows.update((items) => items.reverse()); // мутация и та же ссылка
console.log(rows()[0], first()); // 2 1

rows.update((items) => items.toReversed()); // новая ссылка
console.log(rows()[0], first()); // 1 1
rows.update((items) => items.with(0, 3));
console.log(first()); // 3
```

Пример намеренно показывает ошибку первого update: computed сохранил старое значение, хотя массив изменился. В
прикладном коде используйте ReadonlyArray для входов, copy-by-change (toSorted/toReversed/toSpliced/with) и при
необходимости замену измененного объекта. Readonly и asReadonly() ограничивают API/тип, но не замораживают вложенные
объекты.

Для типизации методов ES2023 в TypeScript нужны соответствующие декларации, например `lib: ["ES2023", "DOM"]` для
браузерного проекта. Настройка lib сама по себе не добавляет методы в старый браузер: отдельно проверьте runtime или
используйте совместимую альтернативу.

Новые ссылки помогают предсказуемо сравнивать состояния, но пользовательская equality-функция сигнала может признать
даже новую ссылку равной старой. Не создавайте новый массив без причины в template или при каждой проверке: вычисляйте
сортировку в memoized computed и отслеживайте DOM-строки по стабильному id через track. См.
[Angular Signals](https://angular.dev/guide/signals) и [OnPush](https://angular.dev/best-practices/skipping-subtrees).

</td></tr></table>

</details>

<details>
<summary>Какие базовые API есть у Date?</summary><br>
<table><tr><td>

**Короткий ответ**

Date хранит момент времени, а не календарную дату без времени.

**Полный ответ**

Валидный Date хранит число миллисекунд относительно Unix epoch. В объекте нет сохраненного имени часового пояса.
Локальные getters используют текущий часовой пояс среды, UTC-getters работают с UTC.

```ts
const date = new Date('2026-06-20T23:30:00Z');

date.getTime() === Date.UTC(2026, 5, 20, 23, 30); // true
date.getUTCMonth(); // 5 (июнь)
date.getUTCDate(); // 20

const next = new Date(date.getTime());
next.setUTCDate(next.getUTCDate() + 1);
next.toISOString(); // "2026-06-21T23:30:00.000Z"
```

`Date.now()` возвращает текущий timestamp, `getMonth()` и `getUTCMonth()` считают месяцы от 0, `getDate()` обозначает
день месяца, а `getDay()` - день недели (от 0, воскресенье). Setters изменяют объект и могут переносить переполненные
значения в следующий месяц или год.

Для отображения в выбранной зоне используйте `Intl.DateTimeFormat` с явным `timeZone`. Для измерения длительности
операции в браузере обычно предпочтительнее монотонный `performance.now()`, а не системные часы Date, которые могут быть
скорректированы. Невалидный Date можно обнаружить через `Number.isNaN(date.getTime())`.

</td></tr></table>

</details>

<details>
<summary>Что делает Date.prototype.toISOString?</summary><br>
<table><tr><td>

**Короткий ответ**

toISOString() возвращает строку в ISO-подобном формате YYYY-MM-DDTHH:mm:ss.sssZ. Результат всегда представлен в UTC.

**Полный ответ**

Метод возвращает UTC-представление момента времени с точностью Date до миллисекунд. Использованный при создании Date
исходный offset не сохраняется. Для обычных четырехзначных лет результат имеет вид `YYYY-MM-DDTHH:mm:ss.sssZ`; для лет
вне этого диапазона используется расширенная запись года.

```ts
const date = new Date('2026-06-20T10:30:00+03:00');

date.toISOString(); // "2026-06-20T07:30:00.000Z"
JSON.stringify({date}); // '{"date":"2026-06-20T07:30:00.000Z"}'

const invalid = new Date(NaN);
JSON.stringify({date: invalid}); // '{"date":null}'
// invalid.toISOString() выбросит RangeError
```

Для обмена между сервисами формат удобен тем, что не зависит от локали и локального времени машины, но он не сохраняет
правила часового пояса, по которому назначалось событие. Для повторяющихся локальных встреч обычно требуется отдельно
хранить календарное время и идентификатор зоны.

`toISOString().slice(0, 10)` дает дату в UTC, а не обязательно день, выбранный пользователем. Например, локальная
полночь при `+03:00` приходится на предыдущий день UTC. Для календарной даты необходимо использовать отдельный контракт.
См.
[Date.prototype.toISOString](https://tc39.es/ecma262/multipage/numbers-and-dates.html#sec-date.prototype.toisostring).

</td></tr></table>

</details>

<details>
<summary>Какие ошибки часто допускают при работе с Date?</summary><br>
<table><tr><td>

**Короткий ответ**

Для более сложной работы с датами развивается Temporal, но базовые вопросы обычно сфокусированы на Date.

**Полный ответ**

На практике проблемы возникают при смешивании трех разных понятий: момента времени, календарной даты и локального
времени в конкретной таймзоне. Также Date является изменяемым объектом, а не числовым примитивом.

```ts
// В среде с TZ=America/New_York переход на летнее время 8 марта 2026 года:
const start = new Date(2026, 2, 7, 12);
const tomorrow = new Date(start.getTime());

tomorrow.setDate(tomorrow.getDate() + 1);
(tomorrow.getTime() - start.getTime()) / 3_600_000; // 23

const after24Hours = new Date(start.getTime() + 24 * 3_600_000);
after24Hours.getHours(); // 13
```

Следующий календарный день в то же локальное время не всегда равен добавлению 24 часов. В зоне без перехода пример даст
24 часа и 12:00. Выбор зависит от продуктового требования.

Другие типичные ошибки:

- `getMonth()` начинается с нуля, а компонент Date с месяцем 12 переносится на январь следующего года.
- Строка `01/02/2026` неоднозначна; нестандартный разбор зависит от реализации.
- `new Date(year, month, day)` может нормализовать несуществующий день вместо ошибки, поэтому проверяйте календарные
  поля отдельно.
- Setters мутируют исходный объект; для immutable state создавайте новый экземпляр.
- Невалидный Date ведет себя как NaN в сравнении и может сериализоваться в null.

Для календарных вычислений с часовыми поясами подходят специализированные инструменты, например Temporal при
подтвержденной поддержке среды. Базовые правила определены в
[ECMAScript Date Objects](https://tc39.es/ecma262/multipage/numbers-and-dates.html#sec-date-objects).

</td></tr></table>

</details>

<details>
<summary>Как сравнивать даты в JavaScript?</summary><br>
<table><tr><td>

**Короткий ответ**

Моменты времени удобно сравнивать по timestamp через getTime():

**Полный ответ**

Для сравнения моментов используйте числовые timestamp. Равенство объектов Date через `===` проверяет identity
экземпляров, а не совпадение времени.

```ts
const first = new Date('2026-06-20T10:00:00Z');
const second = new Date('2026-06-20T13:00:00+03:00');

first === second; // false
first.getTime() === second.getTime(); // true

const invalid = new Date(NaN);
Number.isNaN(invalid.getTime()); // true
invalid.getTime() < first.getTime(); // false
```

Перед сортировкой или сравнением дедлайнов проверьте валидность timestamp, иначе NaN способен скрыть ошибочную дату: оба
сравнения меньше и больше дадут false. Для валидных дат comparator `(a, b) => a.getTime() - b.getTime()` сортирует по
моменту времени. Сортировать локализованный текст не следует: например, формат `DD.MM.YYYY` начинается с дня месяца, а
не с года.

Если нужно сравнить именно календарные дни, сначала определите часовой пояс бизнеса или храните валидированные даты
`YYYY-MM-DD` с одинаковой длиной. Равная UTC-дата не означает равный локальный день для всех пользователей.

</td></tr></table>

</details>

### Promise и асинхронность

<details>
<summary>Что такое Promise.try?</summary><br>
<table><tr><td>

**Короткий ответ**

Promise.try(callback, ...args) синхронно вызывает callback и возвращает promise. Обычное значение становится
fulfillment, возвращенный promise ожидается, а синхронная ошибка превращается в rejection.

**Полный ответ**

Метод приводит результат вызова функции к единому Promise-контракту. Вызов функции происходит сразу, а не в очереди
микрозадач. Если она возвращает thenable, итоговый promise принимает его состояние; если выбрасывает исключение,
итоговый promise отклоняется.

```js
const order = [];
const result = Promise.try(() => {
    order.push('callback');
    return 42;
});
result.then((value) => order.push(value));
order.push('outside');

await result;
console.log(order); // ['callback', 'outside', 42]
```

Важно отличие от `Promise.resolve(callback())`: там JavaScript сначала вычисляет аргумент, поэтому синхронное исключение
из callback вылетает еще до вызова resolve. У `Promise.resolve().then(callback)` ошибка становится rejection, но
callback выполняется позже. `Promise.try` удобен, когда требуется сохранить момент вызова синхронной функции, например
адаптировать обработчик плагина, который может вернуть значение или promise.

Метод входит в ECMAScript 2025; для старых браузеров и runtime нужны проверка поддержки и совместимая реализация. См.
[Promise.try в ECMAScript](https://tc39.es/ecma262/2025/multipage/control-abstraction-objects.html#sec-promise.try).

</td></tr></table>

</details>

<details>
<summary>Чем Promise.all отличается от Promise.allSettled?</summary><br>
<table><tr><td>

**Короткий ответ**

Promise.all() успешно завершается, когда выполнены все promises, и возвращает значения в исходном порядке. При первом
rejection итоговый promise сразу отклоняется: это fail-fast поведение.

**Полный ответ**

У этих методов разные условия завершения. `all` подходит для результата, без которого невозможно продолжить (например,
настройки и права пользователя). `allSettled` возвращает описание состояния каждого элемента, поэтому независимые части
экрана могут обновиться даже при ошибке соседнего запроса.

```js
const first = Promise.withResolvers();
const second = Promise.withResolvers();
const combined = Promise.all([first.promise, second.promise]);
second.resolve('B');
first.resolve('A');
console.log(await combined); // ['A', 'B']

const results = await Promise.allSettled([
    Promise.resolve('profile'),
    Promise.reject('offline'),
]);
console.log(results);
// [{status: 'fulfilled', value: 'profile'}, {status: 'rejected', reason: 'offline'}]
```

Порядок результатов соответствует входному iterable, а не времени завершения. Для обычного массива `allSettled` не
отклоняется из-за rejection одного элемента, но ошибку в самом iterable (например, бросающий исключение iterator) нужно
учитывать отдельно.

Оба метода принимают значения и promises, но сами не запускают функции, переданные как значения. Вызовы `loadProfile()`
и `loadSettings()` обычно уже стартовали при формировании массива. Ни один метод не ограничивает параллелизм: для сотен
запросов нужен пул или очередь с заданным лимитом. Пустой массив дает fulfilled promise с пустым массивом, а его
then-обработчик вызывается позже.

</td></tr></table>

</details>

<details>
<summary>Что произойдет при ошибке внутри Promise.all?</summary><br>
<table><tr><td>

**Короткий ответ**

Итоговый promise отклонится с причиной первого обнаруженного rejection. Остальные запущенные операции автоматически не
отменяются и могут продолжить работу.

**Полный ответ**

Fail-fast означает, что вызывающий код получает первую наблюдаемую ошибку без ожидания остальных результатов. Это не
отмена всей группы и не транзакция: начавшиеся операции могут завершиться, изменить состояние или отправить данные.

```js
const pending = Promise.withResolvers();
const effects = [];
const sideEffect = pending.promise.then(() => effects.push('saved'));

try {
    await Promise.all([Promise.reject(new Error('validation')), sideEffect]);
} catch (error) {
    console.log(error.message, effects); // validation []
}
pending.resolve();
await sideEffect;
console.log(effects); // ['saved']
```

Если все операции — независимое чтение, можно обработать частичные результаты через `allSettled`. Если общий результат
стал бесполезным, передайте связанной группе поддерживающих отмену запросов один AbortSignal и вызовите abort в catch.
Уже выполненную запись он не откатит; для нескольких согласованных изменений нужен серверный атомарный контракт или
явная компенсация.

Также не стоит ожидать, что причина rejection будет принадлежать первому элементу массива: это первая ошибка,
обработанная среди элементов, а не обязательно ошибка с индексом 0.

</td></tr></table>

</details>

<details>
<summary>Когда использовать Promise.race?</summary><br>
<table><tr><td>

**Короткий ответ**

Promise.race() возвращает результат первого settled promise: как fulfilled, так и rejected. Метод подходит для выбора
первого ответа, соревнования альтернативных источников или timeout-сигнала.

**Полный ответ**

Метод принимает первое завершение независимо от его судьбы: быстрое отклонение выигрывает у медленного успеха. Уместен
там, где бизнес-логика действительно выбирает самый ранний результат или прекращает ожидание по отдельному сигналу.

```js
const work = Promise.withResolvers();
const deadline = Promise.withResolvers();
const result = Promise.race([work.promise, deadline.promise]);

deadline.reject(new Error('timeout'));
try {
    await result;
} catch (error) {
    console.log(error.message); // timeout
}
work.resolve('late result');
console.log(await work.promise); // late result
```

Таким способом можно ограничить ожидание, но нельзя остановить саму work-операцию. При реальном таймере его нужно
очищать при любом завершении, а отмену транспорта делать через API, поддерживающий AbortSignal. Для HTTP обычно проще
передать сигнал с timeout самому fetch.

`Promise.race([])` остается pending навсегда; даже если во входном массиве уже завершенные promises, итоговый promise не
вызывает подписчиков синхронно. Если допустим только первый успешный источник, нужен `Promise.any`, а не race.

</td></tr></table>

</details>

<details>
<summary>Чем Promise.any отличается от Promise.race?</summary><br>
<table><tr><td>

**Короткий ответ**

Promise.any() возвращает первый fulfilled результат и игнорирует промежуточные rejections. Если отклонены все promises,
он завершается AggregateError.

**Полный ответ**

При гонке двух взаимозаменяемых источников `race` возвращает наиболее раннее завершение, включая ошибку, а `any`
продолжает ждать первого успеха. Это полезно, например, если два независимых read-only зеркала могут предоставить
одинаковые данные.

```js
const fast = Promise.reject(new Error('mirror A offline'));
const slow = Promise.withResolvers();

const firstSettled = Promise.race([fast, slow.promise]).catch((error) => error.message);
const firstSuccess = Promise.any([fast, slow.promise]);

console.log(await firstSettled); // mirror A offline
slow.resolve('mirror B data');
console.log(await firstSuccess); // mirror B data
```

Ни один из методов не прекращает проигравшие запросы. После успеха можно отдельно отменить лишние запросы, если
транспорт поддерживает отмену. Гонка дублирует нагрузку и не подходит для произвольных записей, у которых повторный
вызов имеет побочные эффекты.

`fetch` при HTTP 404 или 500 обычно становится fulfilled с Response: чтобы any действительно выбирал успешный
HTTP-ответ, проверьте response.ok и отклоните неподходящий ответ. В случае пустого массива any отклоняется с
AggregateError, тогда как race остается pending.

</td></tr></table>

</details>

<details>
<summary>С какой ошибкой завершится <code>Promise.any()</code>, если все promises будут отклонены?</summary><br>
<table><tr><td>

**Короткий ответ**

`AggregateError`.

**Полный ответ**

Причины отклонения доступны в `error.errors`. Их индексы соответствуют исходным элементам iterable; время ошибки не
изменяет порядок.

```js
const a = Promise.withResolvers();
const b = Promise.withResolvers();
const result = Promise.any([a.promise, b.promise]).catch((error) => error);

b.reject('B');
a.reject('A');
const error = await result;
console.log(error instanceof AggregateError); // true
console.log(error.errors); // ['A', 'B']
```

Это позволяет сопоставить ошибку конкретному зеркалу или источнику, даже когда они работали параллельно. Не следует
предполагать тип Error для каждого элемента: reject может получить строку или любое другое значение. Обычно в
диагностике сохраняют имя источника и безопасное представление его ошибки, не возвращая пользователю сырые внутренние
данные.

Пустой массив отклоняется с AggregateError, содержащим пустой массив errors: успешного кандидата не существует. Если
хотя бы один promise навсегда pending, а остальные отклонены, any тоже остается pending. Поэтому для внешних источников
нужны собственные дедлайны, а не ожидание AggregateError как гарантии завершения.

</td></tr></table>

</details>

<details>
<summary>Что такое Promise.withResolvers?</summary><br>
<table><tr><td>

**Короткий ответ**

Promise.withResolvers () создает promise и отдельно возвращает связанные функции resolve и reject.

**Полный ответ**

Метод возвращает объект с promise, resolve и reject без необходимости сохранять resolver-функции из executor
конструктора. Он удобен, когда установка ожидания и фактическое завершение происходят в разных местах, например при
адаптации события в одноразовую операцию.

```js
async function waitForEvent(target, signal) {
    signal.throwIfAborted();
    const {promise, resolve, reject} = Promise.withResolvers();
    const onEvent = (event) => resolve(event);
    const onAbort = () => reject(signal.reason);

    target.addEventListener('done', onEvent, {once: true});
    signal.addEventListener('abort', onAbort, {once: true});

    try {
        return await promise;
    } finally {
        target.removeEventListener('done', onEvent);
        signal.removeEventListener('abort', onAbort);
    }
}

const target = new EventTarget();
const controller = new AbortController();
const result = waitForEvent(target, controller.signal);
target.dispatchEvent(new Event('done'));
console.log((await result).type); // done
```

Здесь сигнал передан явно: без события или отмены promise не завершится, а слушатели могут остаться в памяти. Проверка
уже отмененного сигнала предотвращает зависание, cleanup нужен на обоих путях. После первого resolve/reject повторный
вызов уже не меняет судьбу этого promise (даже если resolve принял еще pending thenable). Для нового цикла нужен новый
объект; для потока событий чаще подходит Observable.

Метод стандартизирован в ECMAScript 2024. Проверяйте поддержку старых runtime; эквивалент можно реализовать обычным
Promise-конструктором.

</td></tr></table>

</details>

### URL и query params

<details>
<summary>Что такое URL и URLSearchParams?</summary><br>
<table><tr><td>

**Короткий ответ**

URL разбирает и изменяет адрес через структурированные свойства. URLSearchParams работает с query parameters и корректно
кодирует имена и значения.

**Полный ответ**

URL хранит структурированные компоненты адреса: protocol, hostname, port, pathname, search и hash. URLSearchParams
представляет список пар имени и значения из query. Объект `url.searchParams` связан с исходным URL, поэтому его
изменение сразу меняет адрес.

```ts
const url = new URL('/users', 'https://example.com/app/');
url.searchParams.set('page', '2');
url.searchParams.set('search', 'Angular & RxJS');
url.hash = 'results';

url.href; // "https://example.com/users?page=2&search=Angular+%26+RxJS#results"
url.origin; // "https://example.com"
```

Начальный slash игнорирует путь base URL, относительное имя без slash разрешается относительно него. `searchParams`
хранит логические значения и сериализует их как form-urlencoded: пробел записывается как `+`, literal plus как `%2B`.
Hash - фрагмент, который браузер не отправляет в HTTP-запросе.

Не преобразуйте signed URL или чувствительный cache key путем произвольной пересборки query: даже при равных параметрах
запись может поменяться (`%20` вместо `+`, порядок пар). Парсинг URL проверяет синтаксис, но не является проверкой
доверенности адреса. См. [WHATWG URL Standard](https://url.spec.whatwg.org/#api).

</td></tr></table>

</details>

<details>
<summary>Как добавлять, изменять и удалять query parameters?</summary><br>
<table><tr><td>

**Короткий ответ**

get(name) возвращает первое значение или null, если параметра нет. Все значения хранятся как строки.

**Полный ответ**

URLSearchParams работает со списком строковых пар, а не с объектом фиксированной структуры. `get` возвращает первую пару
или null, `has` проверяет присутствие, `set` заменяет значения для имени, `append` добавляет пару, `delete` удаляет пары
для имени.

```ts
const params = new URLSearchParams('page=1&draft=&tag=angular');
params.set('page', '2');
params.append('tag', 'rxjs');
params.delete('page');

params.get('page'); // null
params.get('draft'); // ""
params.getAll('tag'); // ["angular", "rxjs"]
params.toString(); // "draft=&tag=angular&tag=rxjs"
```

Отсутствующее значение отличается от пустого. При преобразовании страницы в число сначала проверяйте наличие и формат:
`Number(null)` и `Number('')` дадут 0, хотя пользователь не передавал номер страницы. Для фильтров со списком имена
могут повторяться; преобразование `Object.fromEntries(params)` потеряет все предыдущие значения одного ключа.

Параметры из адреса считаются пользовательским вводом. Их следует проверять по контракту API, например положительное
целое число в допустимом диапазоне для page. URLSearchParams обеспечивает кодирование, но не выполняет бизнес-валидацию.

</td></tr></table>

</details>

<details>
<summary>Чем URLSearchParams.append отличается от set?</summary><br>
<table><tr><td>

**Короткий ответ**

append() добавляет еще одно значение и сохраняет существующие. set() заменяет все значения параметра одним новым
значением.

**Полный ответ**

`append` добавляет пару в конец списка; `set` сохраняет или создает одну пару с указанным именем, удаляя остальные пары
с тем же именем. Удалять повторяющиеся значения нужно только если контракт параметра действительно допускает одно
значение.

```ts
const params = new URLSearchParams('tag=angular&page=1');
params.append('tag', 'rxjs');

params.get('tag'); // "angular"
params.getAll('tag'); // ["angular", "rxjs"]

params.set('tag', 'typescript');
params.toString(); // "tag=typescript&page=1"
```

Для мультивыбора фильтров в таблице `append` сохраняет все выбранные теги, а `set` удобен для единственного номера
страницы. Если сервер ожидает CSV или формат `tag[]=...`, используйте его явный контракт; повторяющиеся имена не
автоматически преобразуются сервером в массив.

Не сортируйте повторяющиеся параметры без необходимости: порядок может быть значимым (например, приоритеты сортировки).
`sort()` сортирует по именам стабильно, а не по значениям. Для вывода все пары доступны через итерацию или `getAll`.

</td></tr></table>

</details>

<details>
<summary>Какие Unicode-проблемы могут быть в URL?</summary><br>
<table><tr><td>

**Короткий ответ**

URL может содержать Unicode в hostname, path и query, но разные части кодируются по-разному. Hostname с не-ASCII
символами преобразуется через IDNA/Punycode, а path и query используют percent-encoding. Визуально похожие символы из
разных алфавитов могут создавать look-alike risks.

**Полный ответ**

Для HTTP(S) hostname стандарт URL применяет преобразование доменного имени в ASCII, а path/query кодируются отдельно.
При передаче текста из формы используйте URLSearchParams для query и кодирование отдельного сегмента для path.

```ts
const url = new URL('https://пример.рф/');
url.searchParams.set('q', 'C++ и чай');

url.hostname; // "xn--e1afmkfd.xn--p1ai"
url.searchParams.get('q'); // "C++ и чай"
url.search; // "?q=C%2B%2B+%D0%B8+%D1%87%D0%B0%D0%B9"
```

Кроме percent-encoding существует Unicode-нормализация: `'é'` и `'é'` выглядят похоже, но имеют разные code units и
могут дать разные сериализованные URL. Если продукт ожидает совпадение строк, согласуйте нормализацию (например NFC) для
поиска. Не нормализуйте произвольно opaque IDs или подписанные значения, которые определил другой сервис.

IDNA не защищает от визуально похожих доменов: проверяйте разобранный hostname/origin по правилам доверенности, а не по
сходству отображаемой строки. При разборе формы `+` означает пробел, поэтому literal plus нужно передавать как
закодированное значение, а не подставлять в query вручную. См.
[URL Standard: Hosts](<https://url.spec.whatwg.org/#hosts-(domains-and-ip-addresses)>).

</td></tr></table>

</details>

<details>
<summary>Почему нельзя собирать URL простой конкатенацией строк?</summary><br>
<table><tr><td>

**Короткий ответ**

Конкатенация легко ломает encoding, ?, &, #, пробелы, slash boundaries и значения с управляющими символами query.
Ошибочный URL может отправить неправильный query, сломать cache key, открыть redirect bug или привести к CORS-запросу не
на тот origin.

**Полный ответ**

Части URL имеют разные правила разбора. Если значение поиска содержит `&`, то ручная конкатенация превратит его часть в
другой параметр; `#` начнет фрагмент. Для path с пользовательским ID важно кодировать именно сегмент, а не полный URL.

```ts
function searchUrl(query: string, page: number) {
    const url = new URL('/api/search', 'https://example.com');
    url.searchParams.set('query', query);
    url.searchParams.set('page', String(page));
    return url;
}

function itemUrl(id: string) {
    return new URL('/items/' + encodeURIComponent(id), 'https://example.com');
}

searchUrl('a&b#c', 2).href; // "https://example.com/api/search?query=a%26b%23c&page=2"
itemUrl('a/b').pathname; // "/items/a%2Fb"
```

Не передавайте предварительно закодированную строку в `searchParams.set`, иначе знак процента будет закодирован
повторно. При формировании path соблюдайте контракт допустимых ID (URL parser нормализует dot segments; кодирование не
заменяет проверку). Сервер и proxy также могут по-разному обрабатывать закодированный slash.

Если адрес назначения поступает извне, `new URL(value, base)` сам по себе не ограничивает его origin: абсолютный или
начинающийся с `//` адрес может уйти на другой host. Перед redirect или запросом проверьте protocol и точный разрешенный
origin разобранного URL. Это отдельная проверка от encoding.

</td></tr></table>

</details>

### Отмена асинхронных операций

<details>
<summary>Что такое AbortController и AbortSignal?</summary><br>
<table><tr><td>

**Короткий ответ**

AbortController управляет отменой, а его signal передается поддерживающей отмену операции. Вызов abort() переводит
signal в состояние aborted и сообщает причину наблюдателям.

**Полный ответ**

AbortController — источник команды отмены, AbortSignal — наблюдаемый одноразовый объект. Состояние aborted становится
true навсегда, reason содержит причину; без аргумента abort использует AbortError. Сам promise от этого не прекращает
работу автоматически: операция обязана учитывать сигнал.

```js
const controller = new AbortController();
const signal = controller.signal;

signal.addEventListener('abort', () => console.log(signal.reason.name), {once: true});
controller.abort(); // AbortError
console.log(signal.aborted); // true

try {
    signal.throwIfAborted();
} catch (error) {
    console.log(error.name); // AbortError
}
```

Передайте один signal нескольким связанным операциям (например, загрузке профиля и справочников при уходе со страницы).
Для следующего независимого запроса создайте новый контроллер: передача уже отмененного сигнала немедленно отклоняет
fetch, а слушатель, установленный после abort, не получит прошедшее событие. Поэтому собственный API сначала проверяет
состояние, затем обрабатывает отмену и очищает слушатели.

AbortSignal.any объединяет несколько источников отмены (навигация, ручная отмена, дедлайн), передавая причину первого
сработавшего. См. [DOM Standard](https://dom.spec.whatwg.org/#aborting-ongoing-activities).

</td></tr></table>

</details>

<details>
<summary>Как сделать timeout для fetch?</summary><br>
<table><tr><td>

**Короткий ответ**

Современный вариант использует AbortSignal.timeout():

**Полный ответ**

Используйте сигнал отмены вместо простого `Promise.race` с таймером. При fetch важно, какую часть операции вы
ограничиваете: получение Response завершается после заголовков, тогда как получение тела еще может продолжаться. Сигнал
должен действовать и при чтении тела, если нужен дедлайн полного ответа.

```js
async function loadJson(url, userSignal, timeoutMs = 5_000) {
    const signal = AbortSignal.any([userSignal, AbortSignal.timeout(timeoutMs)]);
    const response = await fetch(url, {signal});
    if (!response.ok) {
        throw new Error('HTTP ' + response.status);
    }
    return await response.json();
}
```

Можно различать пользовательскую отмену и timeout по `signal.reason` у комбинированного сигнала: стандартный timeout —
DOMException TimeoutError, обычный abort без причины — AbortError. При чтении тела ошибка может иметь иное представление
в конкретном runtime, поэтому не полагайтесь только на текст ошибки.

Для старой среды тот же принцип реализуется контроллером, timer и clearTimeout в finally; timer следует очищать после
чтения тела или отказа, а не сразу после получения заголовков. Таймер не гарантирует завершение точно через заданное
число миллисекунд при блокировке event loop, а прерывание клиента не откатывает уже выполненную работу сервера. См.
[DOM Standard](https://dom.spec.whatwg.org/#dom-abortsignal-timeout) и
[Fetch Standard](https://fetch.spec.whatwg.org/#abort-fetch).

</td></tr></table>

</details>

<details>
<summary>Чем отмена запроса отличается от игнорирования результата?</summary><br>
<table><tr><td>

**Короткий ответ**

Игнорирование результата не останавливает сетевую работу и обработку ответа. Настоящая отмена через AbortSignal
позволяет поддерживающему API прекратить ненужную операцию и освободить ресурсы раньше.

**Полный ответ**

При вводе нового запроса в autocomplete старый ответ может приехать позже нового и затереть его. Проверка идентификатора
операции защищает UI от устаревших результатов, но не освобождает транспортные ресурсы. Отмена сокращает лишнюю работу
только там, где все задействованные API ее поддерживают.

```js
function latestSearch(load, render) {
    let active;
    async function search(query) {
        active?.abort();
        const controller = new AbortController();
        active = controller;

        try {
            const result = await load(query, controller.signal);
            if (active === controller && !controller.signal.aborted) {
                render(result);
            }
        } catch (error) {
            if (!controller.signal.aborted) throw error;
        } finally {
            if (active === controller) active = undefined;
        }
    }

    return {
        search,
        cancel() {
            active?.abort();
            active = undefined;
        },
    };
}
```

Передача сигнала позволяет остановить поддерживающий отмену load, а проверка идентичности остается страховкой на случай,
когда API проигнорировал сигнал или ответ уже был получен. Не подавляйте ошибки актуальной операции. При уничтожении
компонента вызовите `cancel()` и прекратите принимать новые запросы.

В Angular `switchMap` отписывается от предыдущего внутреннего Observable при новой эмиссии; стандартный HttpClient при
отписке отменяет выполняемый запрос. Для холодного Observable это не то же самое, что Promise, обернутый в from: отписка
от него может лишь прекратить доставку результата. Если debounce стоит до switchMap, отмена произойдет после debounce, а
не сразу при каждом вводе. См. [Angular HTTP guide](https://angular.dev/guide/http/making-requests).

</td></tr></table>

</details>

### Browser HTTP и fetch

<details>
<summary>Что такое AJAX и для чего его используют?</summary><br>
<table><tr><td>

**Короткий ответ**

AJAX (Asynchronous JavaScript and XML) — подход к созданию интерактивных веб-приложений, при котором JavaScript
обменивается данными с сервером в фоновом режиме без полной перезагрузки страницы.

**Полный ответ**

AJAX изменяет часть страницы после фонового HTTP-запроса. Современный `fetch` позволяет ждать заголовки ответа,
проверить статус и отдельно прочитать тело. JSON не обязателен, а слово XML осталось в историческом названии.

Например, загрузка данных для карточки товара:

```ts
async function loadProduct(signal: AbortSignal): Promise<unknown> {
    const response = await fetch('/api/product', {signal});

    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
    }

    return response.json();
}
```

HTTP 404 и 500 не отклоняют promise от `fetch`: сервер успел ответить. Сетевой сбой и отмена запроса, напротив, могут
привести к отклонению promise. Отдельно возможна ошибка чтения JSON.

При поиске по мере ввода полезно отменять предыдущий запрос через `AbortController` и не применять устаревший результат
к интерфейсу. Отмена на клиенте не гарантирует, что сервер не успел выполнить операцию записи.

[Стандарт Fetch](https://fetch.spec.whatwg.org/).

</td></tr></table>

</details>

<details>
<summary>Что такое HTTP?</summary><br>
<table><tr><td>

**Короткий ответ**

HTTP — прикладной протокол обмена сообщениями между client и server. Он определяет методы, URL, headers, body и status
codes, но не диктует внутреннюю архитектуру backend. Сам протокол stateless, а состояние сессии строится поверх него.

**Полный ответ**

HTTP задает общий контракт взаимодействия с ресурсами: клиент выбирает метод и адрес, передает условия и данные, а
сервер сообщает результат кодом статуса, заголовками и содержимым. Один и тот же ресурс может иметь разные представления
(например, JSON или HTML), согласуемые через Accept и Content-Type.

HTTP stateless означает, что смысл запроса не должен зависеть от того, по какому сетевому соединению он пришел. Это не
запрет на базу данных, пользовательские сессии или долговременное соединение. Например, браузер отправляет cookie с
идентификатором сессии, а сервер находит состояние пользователя в своем хранилище. Балансировщик при этом может
отправить следующий запрос на другой экземпляр сервиса, если тот имеет доступ к тому же состоянию.

Семантика HTTP сохраняется при переходе между HTTP/1.1, HTTP/2 и HTTP/3: меняются транспорт и представление сообщений, а
не смысл GET или 404. HTTPS добавляет защищенный транспорт, но не гарантирует, что сервер правильно авторизует действие.
Прокси, CDN или кеш также могут участвовать в обработке без изменения интерфейса приложения. См.
[RFC 9110, разделы 3 и 4](https://www.rfc-editor.org/rfc/rfc9110.html).

</td></tr></table>

</details>

<details>
<summary>Что такое request и response?</summary><br>
<table><tr><td>

**Короткий ответ**

Request отправляет method, target, headers и при необходимости body. Response возвращает status, headers и body. Browser
DevTools Network показывает обе части и timing.

**Полный ответ**

Запрос описывает намерение клиента, а ответ сообщает его результат. Например, frontend отправляет запрос GET
/api/products/42 с Accept: application/json. Backend возвращает 200, Content-Type: application/json и представление
товара. Если товара нет, тот же запрос может вернуть 404 с описанием ошибки.

В Fetch API эти части представлены отдельными объектами Request и Response. Ответ сначала предоставляет статус и
заголовки; получение и разбор тела — самостоятельная асинхронная операция. Это важно при больших ответах и обрыве
соединения после получения заголовков.

```js
async function readProduct(url) {
    const request = new Request(url, {
        headers: {Accept: 'application/json'},
    });
    const response = await fetch(request);

    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
    }

    return response.json();
}
```

Контракт функции предполагает успешный ответ с JSON, а не произвольный 2xx (например, у 204 нет тела). После чтения
поток тела обычно нельзя прочитать повторно: если два потребителя действительно нужны, копию Response создают до чтения,
учитывая затраты памяти.

В Network проверяют фактический URL, отправленные поля, статус, timing и тело. Если запрос не появился в Network,
сначала стоит проверить исключение до вызова fetch. Если заголовки пришли, но чтение тела упало, это другой сценарий,
чем HTTP 404. См. [Fetch Standard](https://fetch.spec.whatwg.org/).

</td></tr></table>

</details>

<details>
<summary>Что такое HTTP method?</summary><br>
<table><tr><td>

**Короткий ответ**

Method выражает намерение операции над resource. Семантика влияет на кеширование, idempotency, retries и поведение
proxies. Backend не должен использовать GET для изменения данных.

**Полный ответ**

Метод определяет семантику запроса, а не просто название функции сервера. Это контракт для клиента, сервера и
промежуточных узлов. GET и HEAD предназначены для чтения; POST может создать ресурс или выполнить команду, PUT задает
состояние ресурса по известному адресу, DELETE удаляет связь с ресурсом.

Полезно различать свойства методов:

- Safe: клиент не запрашивает изменение состояния ресурса. Логи и счетчики посещений не превращают GET в команду
  изменения данных.
- Idempotent: несколько одинаковых запросов имеют такой же целевой эффект, как один. PUT и DELETE идемпотентны по
  семантике, хотя второй DELETE может вернуть 404 вместо 204.
- Cacheable: возможность сохранить ответ в кеше зависит от метода, статуса, заголовков и правил кеширования. Safe не
  означает «всегда из кеша».

Например, при потере ответа PUT /preferences с одинаковой полной настройкой можно повторить согласно контракту. Повтор
POST /orders без механизма дедупликации может создать второй заказ. Даже идемпотентная операция требует учета
конкуренции с другими изменениями: для сохранения редактируемого ресурса полезна проверка версии через If-Match.

На интервью стоит отличать установленную HTTP семантику от фактических гарантий конкретной реализации. Называть endpoint
GET недостаточно, если он удаляет записи. См. [RFC 9110, 9.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2).

</td></tr></table>

</details>

<details>
<summary>Что такое status code?</summary><br>
<table><tr><td>

**Короткий ответ**

Это трехзначный код результата HTTP response. Он позволяет client и инфраструктуре отличать успех, redirect,
пользовательскую ошибку и server failure. Body добавляет machine-readable details.

**Полный ответ**

Статус сообщает класс результата по протоколу. На уровне интерфейса важно учитывать конкретный код, а не просто
сравнивать его с 200. 201 может означать создание ресурса, 202 — принятие на обработку, но не ее завершение, а 204 —
успех без тела. 304 при условном GET сообщает, что сохраненное представление можно использовать повторно.

Fetch не отклоняет Promise только из-за статуса 404 или 500: это полученный HTTP-ответ. Сетевая ошибка, например
недоступность сервера, и ошибка разбора JSON — отдельные виды сбоев. Обработчик должен различать их.

```js
async function readJsonOrEmpty(url) {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
    }

    return response.status === 204 ? null : response.json();
}
```

Для API из примера договоренность: успешные ответы содержат JSON либо имеют статус 204. Если контракт допускает HEAD или
205 без тела, их тоже нужно учесть.

Один статус не определяет весь бизнес-результат: например, 409 требует обновления данных или согласования конфликта, а
не универсального retry. 401 означает отсутствие действительных credentials, 403 — отказ выполнить запрос, не
обязательно подтверждение личности. Ошибки в body следует разбирать по документированному формату, но нельзя подменять
им статус. См. [RFC 9110, раздел 15](https://www.rfc-editor.org/rfc/rfc9110.html#section-15).

</td></tr></table>

</details>

<details>
<summary>Что такое headers?</summary><br>
<table><tr><td>

**Короткий ответ**

Headers передают metadata: формат body, авторизацию, кеширование, cookies, content negotiation и tracing. Имена
регистронезависимы. Чувствительные значения нельзя логировать без фильтрации.

**Полный ответ**

Заголовки передают метаданные сообщения и условия его обработки. Например, Accept задает предпочтительный формат ответа,
Content-Type описывает фактический формат содержимого, Authorization передает credentials, Cache-Control управляет
кешированием, а ETag идентифицирует представление ресурса.

Практический пример защиты от потерянного обновления: клиент получил представление ресурса с ETag "v1" и отправляет
изменение с If-Match. Сервер обязан проверять условие до изменения, иначе заголовок сам по себе ничего не защищает.

```js
async function saveProduct(url, etag, product) {
    const response = await fetch(url, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'If-Match': etag,
        },
        body: JSON.stringify(product),
    });

    if (response.status === 412) {
        return 'conflict';
    }

    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
    }

    return 'saved';
}
```

Клиенту нужно сохранить исходный ETag, включая кавычки; после конфликта предложить перезагрузку или объединение данных,
не молча перезаписать чужое изменение. Для браузерного cross-origin запроса сервер также должен разрешить
соответствующий request header, а для чтения ETag — exposed response header.

Не все заголовки можно выставить из JavaScript. Некоторые регулируются браузером (например, Cookie), а Set-Cookie не
предоставляется скрипту как обычный response header. Не логируйте Authorization или Cookie целиком. См.
[RFC 9110, раздел 13](https://www.rfc-editor.org/rfc/rfc9110.html#section-13) и
[Fetch Standard](https://fetch.spec.whatwg.org/).

</td></tr></table>

</details>

<details>
<summary>Что такое body запроса?</summary><br>
<table><tr><td>

**Короткий ответ**

Body содержит данные операции, например JSON, form data или файл. Формат описывает Content-Type. GET/HEAD body не
следует использовать в обычном browser API.

**Полный ответ**

Тело передает представление данных, которые сервер должен обработать. Это могут быть UTF-8 bytes JSON, параметры формы,
содержимое файла или поток. Тело отличается от query: query является частью URL, а body — содержимым HTTP-сообщения.

Например, при создании пользователя API принимает объект в JSON. В fetch нельзя передать произвольный объект как JSON
автоматически: нужно сериализовать его и выставить Content-Type.

```js
const request = new Request('https://api.example.test/users', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({name: 'Max', role: 'frontend'}),
});

console.log(await request.text());
```

Это создает объект запроса без сетевого вызова. В настоящем приложении передайте его fetch до чтения тела или создайте
копию заранее. Для загружаемых файлов обычно используют FormData, тогда браузер сам формирует multipart boundary. Для
больших файлов полезна потоковая обработка, если клиент и сервер поддерживают ее.

Body не является механизмом защиты: HTTPS и серверная авторизация нужны независимо от того, переданы данные в URL или
теле. Не следует помещать секреты в URL из-за истории и логов. Fetch запрещает тело у GET и HEAD, даже если отдельная
HTTP-библиотека его допускает. См. [Fetch Standard](https://fetch.spec.whatwg.org/).

</td></tr></table>

</details>

<details>
<summary>Что такое JSON body?</summary><br>
<table><tr><td>

**Короткий ответ**

Это body, сериализованный в JSON и обычно помеченный Content-Type: application/json. Он поддерживает objects, arrays,
strings, numbers, booleans и null. Dates и другие domain types передаются по согласованному строковому или числовому
контракту.

**Полный ответ**

JSON body — текстовое представление данных, определенное форматом JSON. JavaScript-значение не всегда сохраняется при
сериализации без потерь; сервер и клиент должны согласовать wire contract.

```js
const payload = {
    date: new Date('2026-01-02T03:04:05Z'),
    optional: undefined,
    items: [undefined, NaN],
    mapping: new Map([['a', 1]]),
};
const encoded = JSON.stringify(payload);
console.log(JSON.parse(encoded));
```

На выходе date станет ISO-строкой, optional исчезнет, элементы items станут null, а mapping по умолчанию станет пустым
объектом. BigInt по умолчанию вызовет ошибку сериализации; для больших идентификаторов обычно используют строки. Такой
выбор должен быть частью контракта, а не скрытой догадкой клиента.

После JSON.parse или response.json() результат еще не проверен на соответствие доменной схеме. Например, TypeScript cast
к Product не подтверждает наличие title или допустимый формат даты. Некорректный ответ следует обработать на границе
API. В JSON нет отдельного типа Date, а JSON.stringify не гарантирует каноническое представление для подписей или хешей.
См. [ECMAScript, JSON.stringify](https://tc39.es/ecma262/multipage/structured-data.html#sec-json.stringify).

</td></tr></table>

</details>

<details>
<summary>Что такое query params?</summary><br>
<table><tr><td>

**Короткий ответ**

Это пары после ? в URL, например ?page=2&sort=name. Они подходят для фильтров, пагинации и состояния, которое должно
попадать в ссылку. Значения нужно URL-encode и валидировать на server.

**Полный ответ**

Query params — часть URL между `?` и `#`. В HTTP API они часто описывают выборку: страницу, сортировку, фильтры. Порядок
и повторение параметров могут иметь значение, если это предусмотрено контрактом сервера.

```js
const url = new URL('https://example.test/products');

url.searchParams.set('q', 'a+b & c');
url.searchParams.append('tag', 'css');
url.searchParams.append('tag', 'js');

console.log(url.search); // ?q=a%2Bb+%26+c&tag=css&tag=js
console.log(url.searchParams.getAll('tag')); // ['css', 'js']
```

`URLSearchParams` самостоятельно кодирует значения, в частности пробелы как `+`. Передавать предварительно
закодированные строки в `set` не нужно: процентный знак будет закодирован повторно. `get` возвращает первое значение или
`null`, `getAll` сохраняет повторяющиеся значения.

На сервере параметры тоже нужно валидировать: например, ограничивать размер страницы и допустимые поля сортировки. URL
удобен для истории и ссылок, но может попасть в журналы и историю браузера, поэтому секреты туда не помещают.

Источник: [URL Standard: URLSearchParams](https://url.spec.whatwg.org/#interface-urlsearchparams).

</td></tr></table>

</details>

<details>
<summary>Что такое path params?</summary><br>
<table><tr><td>

**Короткий ответ**

Это динамические сегменты пути, например /users/:id. Они обычно идентифицируют resource или иерархию. Query params чаще
задают опции представления, но это API convention, а не ограничение HTTP.

**Полный ответ**

Path params — значения, которые роутер извлекает из сопоставленных сегментов пути. В шаблоне
`/users/:id/orders/:orderId` имена параметров задает роутер, а не стандарт URL; в фактическом адресе передаются
значения.

```js
const userId = 'team/42';
const orderId = 'a?b';

const path = `/users/${encodeURIComponent(userId)}/orders/${encodeURIComponent(orderId)}`;

console.log(path); // /users/team%2F42/orders/a%3Fb
```

Кодировать нужно отдельные значения, а не весь путь: иначе служебные разделители `/` тоже изменятся. Серверный роутер
может отклонять закодированный слеш или декодировать его раньше сопоставления; формат разрешенных идентификаторов должен
быть частью API. Не следует использовать произвольный пользовательский ввод как путь к файлу.

Обычно `/users/42/orders/15` идентифицирует конкретный заказ, а `?include=items` задает представление. Это соглашение
API, а не гарантия HTTP: полный URL участвует в выборе ресурса, проверке доступа и кешировании.

Источник: [URL Standard: path percent-encode set](https://url.spec.whatwg.org/#path-percent-encode-set).

</td></tr></table>

</details>

<details>
<summary>Что такое Content-Type?</summary><br>
<table><tr><td>

**Короткий ответ**

Header описывает media type отправленного body, например application/json. Server использует его для выбора parser. Для
response он сообщает browser, как интерпретировать данные.

**Полный ответ**

Content-Type описывает media type фактического содержимого сообщения. Например, application/json сообщает серверу, что
полученные байты следует интерпретировать как JSON. Accept, напротив, выражает предпочтения клиента для ответа; это не
описание отправляемого тела.

Тип тела влияет на работу Fetch API. Если body — строка без явно установленного Content-Type, браузер обычно задает
text/plain;charset=UTF-8. Если body — FormData, он формирует multipart/form-data с boundary, которая должна совпадать с
разделителями в теле.

```js
const form = new FormData();
form.append('name', 'Max');

const request = new Request('https://api.example.test/users', {
    method: 'POST',
    body: form,
});

console.log(request.headers.get('Content-Type'));
```

Не задавайте multipart/form-data вручную без boundary — сервер не сможет корректно разобрать сформированное браузером
сообщение. Аналогично, выставить application/json недостаточно: тело должно содержать валидный JSON.

Сервер может вернуть 415 Unsupported Media Type при неподдерживаемом формате запроса. При ответе даже правильный
Content-Type не гарантирует валидность тела, поэтому response.json() все равно может завершиться ошибкой. Для
cross-origin запросов application/json обычно требует CORS-preflight, если нет соответствующего кешированного
разрешения. См. [RFC 9110, 8.3](https://www.rfc-editor.org/rfc/rfc9110.html#section-8.3) и
[Fetch Standard](https://fetch.spec.whatwg.org/).

</td></tr></table>

</details>

<details>
<summary>Что такое same-origin policy?</summary><br>
<table><tr><td>

**Короткий ответ**

Same-origin policy ограничивает доступ JavaScript к данным другого origin, где origin определяется схемой, host и port.
Она защищает пользователя от чтения приватных данных с других сайтов через браузер. CORS не отключает эту модель, а
позволяет серверу явно разрешить отдельные cross-origin requests.

**Полный ответ**

Origin определяется тройкой scheme, host, port. https://app.example.test и https://api.example.test имеют разные
origins, как и https://app.example.test:8443 и https://app.example.test (default port 443). Разные пути одного origin
сами по себе не создают новую границу.

В браузере чужой origin нельзя произвольно читать через fetch или DOM другого окна. При этом многие cross-origin ресурсы
можно подключить, а некоторые запросы могут фактически уйти на сервер без права JavaScript прочитать ответ. Например,
сайт может загрузить изображение с CDN, но чтение пикселей через Canvas будет ограничено без подходящего разрешения
CORS.

CORS позволяет серверу указать, какие origin могут читать ответ. Это не замена аутентификации, авторизации или
CSRF-защите: сам запрос иногда выполняется до проверки возможности чтения. Префлайт проверяет разрешение до основного
запроса для несоответствующих safelist методов и заголовков. Opaque response при mode: 'no-cors' также не позволяет
читать body и не является способом починить API-доступ.

Для отладки сравните scheme, host и port фактического URL приложения и API, затем проверьте Origin, preflight и
заголовки ответа. Node.js и Postman не воспроизводят браузерную origin-политику. См.
[Fetch Standard, CORS protocol](https://fetch.spec.whatwg.org/#http-cors-protocol).

</td></tr></table>

</details>

<details>
<summary>Что такое REST API?</summary><br>
<table><tr><td>

**Короткий ответ**

REST — архитектурный стиль, в котором ресурсы имеют URL, а стандартные HTTP-методы выражают операции:

**Полный ответ**

REST — архитектурный стиль, в котором ресурсы имеют URL, а стандартные HTTP-методы выражают операции:

- `GET /users/42` — получить ресурс;
- `POST /users` — создать;
- `PUT /users/42` — заменить;
- `PATCH /users/42` — частично изменить;
- `DELETE /users/42` — удалить.

`POST` обычно создает подчиненный ресурс или запускает команду. `PUT` полностью заменяет ресурс по известному URL, а
`PATCH` изменяет отдельные поля. `GET` читает данные и в browser `fetch` не может иметь body.

Основные группы статусов:

- `2xx`: успех, например `200`, `201`, `204`;
- `3xx`: перенаправление и кеш, например `301`, `304`;
- `4xx`: ошибка клиента, например `400`, `401`, `403`, `404`, `409`, `422`, `429`;
- `5xx`: ошибка сервера, например `500`, `502`, `503`.

Частые значения:

- `200 OK` - успешный ответ;
- `201 Created` - ресурс создан;
- `400 Bad Request` - некорректный запрос;
- `401 Unauthorized` - нет действительной аутентификации;
- `403 Forbidden` - пользователь распознан, но доступ запрещен;
- `404 Not Found` - ресурс не найден;
- `409 Conflict` - конфликт с текущим состоянием;
- `422 Unprocessable Content` - данные синтаксически корректны, но не проходят validation;
- `429 Too Many Requests` - превышен rate limit;
- `500 Internal Server Error` - внутренняя ошибка сервера.

Частые заголовки: `Content-Type`, `Accept`, `Authorization`, `Cache-Control`, `ETag`, `Cookie`, `Set-Cookie`,
CORS-заголовки.

REST предполагает stateless-взаимодействие: каждый запрос содержит достаточно контекста для обработки. Идемпотентность
означает, что повторный одинаковый запрос имеет тот же итоговый эффект; обычно `GET`, `PUT` и `DELETE` проектируют
идемпотентными.

</td></tr></table>

</details>

<details>
<summary>Что такое JSON и какие форматы body используются?</summary><br>
<table><tr><td>

**Короткий ответ**

JSON представляет objects, arrays, strings, numbers, booleans и null. Он не хранит Date, Map, functions и undefined как
отдельные типы.

**Полный ответ**

JSON — текстовый формат обмена данными. Помимо объектов и массивов, корневым значением может быть строка, число,
логическое значение или `null`. В JSON нет самостоятельных типов для дат, функций и коллекций JavaScript.

```js
const body = JSON.stringify({
    date: new Date('2026-01-01T00:00:00Z'),
    missing: undefined,
    list: [undefined, NaN],
});

console.log(body);
// {"date":"2026-01-01T00:00:00.000Z","list":[null,null]}
```

После `JSON.parse` дата остается строкой, а поле `missing` отсутствует. `JSON.stringify` также выбрасывает ошибку для
циклических ссылок и необработанного `BigInt`. Даже успешный разбор JSON не подтверждает соответствие DTO: поля ответа
проверяют отдельно.

Выбор формата зависит от данных:

- `application/json` для DTO;
- `multipart/form-data` для файлов и сопутствующих полей (с `FormData` браузер формирует boundary сам);
- `application/x-www-form-urlencoded` для строковых полей;
- `application/octet-stream` для произвольных байтов.

`Content-Type` описывает переданное тело, `Accept` — желаемый формат ответа. Источник:
[RFC 8259](https://www.rfc-editor.org/rfc/rfc8259).

</td></tr></table>

</details>

<details>
<summary>Чем отличаются GET, POST, PUT, PATCH и DELETE?</summary><br>
<table><tr><td>

**Короткий ответ**

GET читает, POST создает ресурс или запускает команду, PUT полностью заменяет представление по известному URL, PATCH
частично изменяет, DELETE удаляет. Конкретный API документирует payload и повторяемость. Method сам по себе не заменяет
авторизацию.

**Полный ответ**

Метод HTTP описывает ожидаемую семантику запроса, а не форму JSON или имя функции контроллера.

| Метод  | Пример                          | Безопасный | Идемпотентный по семантике |
| ------ | ------------------------------- | ---------- | -------------------------- |
| GET    | Получить заказ                  | Да         | Да                         |
| POST   | Создать заказ                   | Нет        | Нет                        |
| PUT    | Заменить заказ по заданному URL | Нет        | Да                         |
| PATCH  | Изменить часть заказа           | Нет        | Не обязательно             |
| DELETE | Удалить заказ                   | Нет        | Да                         |

Безопасный метод не запрашивает изменение состояния ресурса; технические эффекты вроде записи в журнал допустимы.
Идемпотентность — одинаковый ожидаемый эффект повторов, а не одинаковый статус: второй DELETE может вернуть 404 после
первого 204.

После сетевого сбоя сервер мог выполнить операцию, не доставив ответ. Повтор PUT с тем же представлением обычно
сохраняет тот же результат, но повтор POST создания заказа может создать второй заказ. Для POST повтор разрешают только
при явном контракте дедупликации, например с ключом идемпотентности; хранение и проверку ключа обеспечивает сервер.

PATCH может быть повторяемым, если устанавливает абсолютное значение, и неповторяемым, если прибавляет число. Для защиты
от потерянных обновлений сервер может поддерживать `If-Match` с ETag. Ни один метод не заменяет авторизацию.

Источники: [RFC 9110: methods](https://www.rfc-editor.org/rfc/rfc9110.html#section-9),
[RFC 5789: PATCH](https://www.rfc-editor.org/rfc/rfc5789).

</td></tr></table>

</details>

<details>
<summary>Чем отличаются 2xx, 3xx, 4xx и 5xx?</summary><br>
<table><tr><td>

**Короткий ответ**

2xx означает успешную обработку, 3xx — redirect или работу кеша, 4xx — проблему запроса или доступа, 5xx — ошибку
server. Retry зависит от конкретного кода и idempotency. Например, 404 и 503 требуют разной реакции.

**Полный ответ**

Первая цифра HTTP-статуса обозначает класс результата; конкретный статус определяет действие клиента.

- 2xx: успех. 201 — создан ресурс, 204 — нет тела ответа.
- 3xx: перенаправление либо условный запрос (304 — использовать сохраненное представление).
- 4xx: запрос или доступ требуют внимания. 401 — отсутствует допустимая аутентификация, 403 — доступ запрещен, 409 —
  конфликт, 429 — превышен лимит.
- 5xx: сервер не смог обработать запрос. 503 может означать временную недоступность.

У Fetch API есть важное различие: HTTP-ошибка не отклоняет promise, если ответ доступен скрипту.

```js
async function readJson(url) {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
    }

    return response.status === 204 ? null : response.json();
}
```

Сетевые ошибки, отмена и блокировка CORS могут отклонить сам promise. Вызов `json()` тоже может завершиться ошибкой
независимо от статуса. Для 429/503 учитывают `Retry-After` и ограничивают число повторов; автоматически повторять
неидемпотентное изменение опасно.

Источник: [RFC 9110: status codes](https://www.rfc-editor.org/rfc/rfc9110.html#section-15).

</td></tr></table>

</details>

<details>
<summary>Может ли GET-запрос иметь body?</summary><br>
<table><tr><td>

**Короткий ответ**

Семантика body у GET не определена для обычного web-взаимодействия, многие servers и proxies его игнорируют, а browser
fetch запрещает body для GET и HEAD.

**Полный ответ**

HTTP-разметка сообщения технически допускает содержимое GET, но его общая семантика не определена. По RFC 9110 клиент не
должен отправлять такое тело без заранее известной поддержки со стороны origin-сервера. Посредники могут отклонить
запрос, а кеши не обязаны учитывать это тело при выборе представления.

В Fetch API запрет строже: создание GET или HEAD с ненулевым body выбрасывает `TypeError`, даже если сервер поддерживает
такой нестандартный запрос.

```js
const url = new URL('https://example.test/products');

url.searchParams.set('category', 'books');

const request = new Request(url, {method: 'GET'});

console.log(request.url); // https://example.test/products?category=books
console.log(request.body); // null
```

Для длинного или структурированного фильтра можно определить POST без изменения данных, например `POST /products/search`
с JSON. В отличие от GET, кеширование и повторяемость такого запроса не гарантируются автоматически. Перенос фильтра в
тело также не заменяет HTTPS, авторизацию или правила исключения чувствительных данных из журналов.

Источники: [RFC 9110: GET](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.3.1),
[Fetch Standard: Request](https://fetch.spec.whatwg.org/#dom-request).

</td></tr></table>

</details>

<details>
<summary>Что происходит после ввода URL в адресную строку браузера?</summary><br>
<table><tr><td>

**Короткий ответ**

Упрощенная последовательность:

**Полный ответ**

Для обычной навигации по HTTPS можно выделить несколько этапов:

1. Браузер определяет адрес, применяет правила безопасности (например HSTS) и проверяет возможность загрузить документ.
2. Если запрос перехватывает активный Service Worker, он может вернуть локальный ответ. В остальных случаях используется
   сетевой слой и HTTP-кеш: свежий кешированный ответ не обязан обращаться к серверу.
3. При необходимости сети DNS разрешает имя, браузер устанавливает новое или использует существующее соединение. Для
   HTTP/1.1 и HTTP/2 поверх TCP используется TLS, HTTP/3 работает через QUIC.
4. Сервер или промежуточный кеш возвращает ответ. Redirect может запустить новую загрузку по другому адресу.
5. Если результатом является HTML-документ, браузер разбирает его по мере поступления, запрашивает ресурсы и строит DOM
   и CSSOM. Layout определяет геометрию, paint рисует элементы, compositing собирает слои.

![Пути получения документа из локального ответа или через сеть](assets/navigation-response-path.png)

Это не строгий список последовательных операций: парсинг HTML, поиск и загрузка ресурсов могут перекрываться. При
переходе к фрагменту текущего документа новая загрузка документа не требуется. Возврат через историю может восстановить
документ из back/forward cache, а не заново выполнить все сетевые шаги.

На интервью полезно разделить время получения документа и время его отображения. В DevTools Network смотрят redirect,
DNS, соединение и ожидание первого байта, а в Performance — обработку JavaScript, layout и paint. Быстрый сетевой ответ
сам по себе не гарантирует быстрый первый экран.

Источники: [Fetch Standard](https://fetch.spec.whatwg.org/#concept-main-fetch),
[HTML Standard: navigation](https://html.spec.whatwg.org/multipage/browsing-the-web.html#navigate).

</td></tr></table>

</details>

<details>
<summary>Как браузер понимает, URL это или поисковый запрос?</summary><br>
<table><tr><td>

**Короткий ответ**

Браузер разбирает введенный текст: ищет явную схему (https://), валидный hostname, IP address, localhost, port, path и
другие URL-признаки. Если строка не выглядит как URL, она отправляется в поисковую систему по умолчанию.

**Полный ответ**

Адресная строка браузера и API `URL` решают разные задачи. Первая выбирает навигацию или поиск по эвристикам браузера и
настройкам пользователя. Например, одиночное слово может оказаться именем узла в корпоративной сети или поисковым
запросом. Единого алгоритма выбора поиска для всех браузеров нет.

В приложении `URL` разбирает абсолютный адрес либо разрешает относительный адрес относительно базы:

```ts
const base = 'https://example.com/catalog/';
const url = new URL('../search', base);
url.searchParams.set('q', 'a+b');

console.log(url.href); // https://example.com/search?q=a%2Bb
```

Сам факт успешного разбора не означает, что адрес безопасен или существует. Например, `new URL('javascript:alert(1)')`
создает объект URL. Для пользовательских ссылок дополнительно проверяют допустимую схему и, если требуется, origin. Не
следует передавать произвольный результат парсинга в навигацию.

[Стандарт URL](https://url.spec.whatwg.org/#url-class).

</td></tr></table>

</details>

<details>
<summary>Что такое CORS?</summary><br>
<table><tr><td>

**Короткий ответ**

CORS - browser security mechanism, который ограничивает JavaScript-запросы между разными origins. Сервер разрешает
доступ через Access-Control-Allow- headers, а для части запросов браузер сначала отправляет preflight OPTIONS.

**Полный ответ**

CORS — протокол, по которому сервер сообщает браузеру, может ли JavaScript одного origin читать ответ другого origin.
Origin определяется схемой, хостом и портом: например, `https://app.example.test` и `https://api.example.test`
различаются даже при общем родительском домене.

Некоторые запросы браузер отправляет сразу (например GET без нестандартных заголовков). Если ответ не содержит
разрешения для origin, JavaScript его не получит, но сервер уже мог выполнить запрос. Для запроса, который требует
предварительной проверки, браузер сначала делает preflight OPTIONS (если нет действующего разрешения в кеше preflight).
Например, JSON POST с `Content-Type: application/json` обычно требует preflight.

![Preflight и открытие ответа скрипту только после проверки CORS](assets/cors-preflight.png)

Сервер указывает разрешенный origin, а в preflight-ответе — методы и заголовки. При запросе с `credentials: 'include'`
для чтения ответа нужны явный origin вместо `*` и `Access-Control-Allow-Credentials: true`. Правила cookies, например
SameSite, действуют отдельно.

`mode: 'no-cors'` не дает прочитать ответ: он становится opaque, со статусом 0. CORS не заменяет проверку прав и защиту
от CSRF. В DevTools проверяют отдельно OPTIONS и основной запрос; Postman не применяет браузерную проверку CORS.

Источник: [Fetch Standard: CORS protocol](https://fetch.spec.whatwg.org/#http-cors-protocol).

</td></tr></table>

</details>

<details>
<summary>Какими способами frontend взаимодействует с backend?</summary><br>
<table><tr><td>

**Короткий ответ**

Выбор зависит от направления потока, задержки, cache, browser support и возможностей backend.

**Полный ответ**

Инструмент выбирают по направлению обмена и частоте событий, а не по популярности технологии:

- HTTP: клиент запрашивает ресурс, сервер отвечает. Подходит для CRUD, кеширования и загрузки страницы.
- GraphQL: клиент описывает нужные поля; запросы обычно идут по HTTP. Это модель API, а не отдельный сетевой транспорт.
- Polling: клиент периодически отправляет HTTP-запросы. Прост в эксплуатации, но создает лишние запросы при отсутствии
  изменений.
- SSE: клиент открывает HTTP-соединение, сервер отправляет новые события. Подходит для статуса фоновой задачи и
  уведомлений.
- WebSocket: сообщения идут в обе стороны по постоянному соединению. Подходит для совместного редактирования.
- gRPC-web: структурированный контракт на основе protobuf; требует совместимой серверной инфраструктуры.

Для прогресса экспорта файла можно использовать SSE, а отправку задания сделать обычным POST. Клиенту не нужен
двусторонний канал, пока он только наблюдает за выполнением.

```ts
const events = new EventSource('/api/progress');
events.addEventListener('message', (event) => {
    if (event.data === 'done') {
        events.close();
    }
});
```

Браузер может автоматически переподключать `EventSource` и передавать последний идентификатор события в `Last-Event-ID`.
Однако повтор пропущенных событий должен обеспечить сервер; клиенту может понадобиться дедупликация.

![Направление сетевых сообщений при HTTP, SSE и WebSocket](assets/network-message-directions.png)

[Стандарт SSE](https://html.spec.whatwg.org/multipage/server-sent-events.html).

</td></tr></table>

</details>

<details>
<summary>Как проектировать retry и timeout для frontend-запросов?</summary><br>
<table><tr><td>

**Короткий ответ**

Timeout ограничивает ожидание одного запроса, retry повторяет только ошибки, где повтор имеет смысл. Для frontend важно
не повторять неидемпотентные операции без idempotency key и не создавать лавину запросов при массовом сбое.

**Полный ответ**

Разделяйте сетевой сбой, HTTP-статус и отмену пользователем. `fetch` отклоняет promise при сетевой ошибке или отмене, но
ответ со статусом 503 успешно разрешает promise. Поэтому стратегия повторов должна проверять статус и учитывать
семантику операции: повтор отмененного запроса не нужен, повтор POST может создать дубликат, если сервер уже обработал
первый запрос. Ключ идемпотентности помогает только при поддержке сервером.

Ограничивайте число попыток и общий бюджет времени, применяйте exponential backoff с jitter и учитывайте `Retry-After`
при 429 или 503. Не повторяйте ошибки валидации, а при смене экрана отменяйте устаревшие запросы.

Следующий пример задает таймаут на одну попытку вместе с чтением JSON. Важно дожидаться тела внутри `try`: promise
`fetch` может разрешиться раньше, при поступлении заголовков.

```ts
async function load(url: string, timeoutMs = 5000) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

    try {
        const response = await fetch(url, {signal: controller.signal});

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        return await response.json();
    } finally {
        clearTimeout(timeoutId);
    }
}
```

Эта функция не выполняет retry: решение о повторе остается у вызывающего кода. Для полного бюджета нескольких попыток
учитывают также паузы между ними. Таймаут в клиенте не гарантирует, что сервер прекратил обработку запроса.

Источники: [Fetch Standard](https://fetch.spec.whatwg.org/#dom-global-fetch),
[RFC 9110: идемпотентные методы](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2),
[RFC 9110: Retry-After](https://www.rfc-editor.org/rfc/rfc9110.html#section-10.2.3).

</td></tr></table>

</details>

### HTTP и REST

<details>
<summary>Что такое REST?</summary><br>
<table><tr><td>

**Короткий ответ**

REST (Representational State Transfer) — это набор правил и принципов для построения взаимодействия между программами
(клиентом и сервером) через интернет. Обычно клиент (например, браузер или мобильное приложение) запрашивает данные у
сервера, а тот их возвращает, чаще всего по протоколу HTTP.

**Полный ответ**

REST — архитектурный стиль, а не протокол или синоним JSON API. Его ограничения в совокупности позволяют развивать
клиент, сервер и промежуточные компоненты независимо:

- клиент и сервер разделены;
- каждый запрос содержит необходимый контекст, не зависящий от сохраненного на сервере контекста предыдущих запросов;
- ответы явно определяют возможность кеширования;
- единый интерфейс идентифицирует ресурсы, работает с их представлениями, описывает сообщения и позволяет переходить по
  гипермедиа;
- промежуточные слои (например, прокси и кеш) не меняют контракт клиента;
- загрузка исполняемого кода на клиент необязательна.

Stateless не означает отсутствие базы данных: состояние заказа сохраняется как ресурс, а не как скрытая фаза клиентского
диалога.

Например, клиент получает представление заказа и ссылку на его состояние. При изменении ресурса используется
HTTP-семантика, а не выбор метода по названию CRUD-операции.

```js
async function getOrder(url) {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
    }

    return response.json();
}
```

Ответ может содержать ссылки на связанные ресурсы. Если клиент жестко задает все адреса, гипермедиа не управляет его
переходами. Один только URL с существительным и использование GET/POST недостаточны, чтобы подтвердить соответствие всем
ограничениям REST.

![Ресурс и его представление, доступные через единый интерфейс](assets/rest-resource-interface.png)

Источник: [Рой Филдинг, глава 5 диссертации](https://ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm).

</td></tr></table>

</details>

<details>
<summary>Что было до REST и после?</summary><br>
<table><tr><td>

**Короткий ответ**

REST (Representational State Transfer) — это набор правил и принципов для построения взаимодействия между программами
(клиентом и сервером) через интернет. Обычно клиент (например, браузер или мобильное приложение) запрашивает данные у
сервера, а тот их возвращает, чаще всего по протоколу HTTP.

**Полный ответ**

RPC существовал задолго до REST: клиент вызывает именованную операцию удаленного сервиса. SOAP появился как протокол
обмена XML-сообщениями; он не требует именно RPC-стиля. REST описан в 2000 году как архитектурный стиль Web. GraphQL и
gRPC появились позже, но эти подходы сосуществуют и решают разные задачи.

| Подход  | Контракт                                | Пример                                 |
| ------- | --------------------------------------- | -------------------------------------- |
| RPC     | Именованная операция                    | Получить заказ по идентификатору       |
| REST    | Ресурс и единый интерфейс               | `GET /orders/123`                      |
| GraphQL | Типизированная схема и запрошенные поля | Получить сумму заказа и имя покупателя |
| gRPC    | Типизированный сервис и сообщения       | Вызвать метод получения заказа         |

GraphQL позволяет клиенту выбрать поля одного или нескольких связанных объектов, не определяя отдельный HTTP endpoint
для каждого представления. Это не гарантирует оптимальный доступ к данным: серверу по-прежнему нужно учитывать стоимость
запроса и авторизацию полей.

```graphql
query Order {
    order(id: "123") {
        total
        customer {
            name
        }
    }
}
```

gRPC обычно описывает методы и сообщения в Protocol Buffers. В браузере часто используется gRPC-Web или прокси, а между
сервисами — обычный gRPC. RPC-подход удобен для операций с конкретной бизнес-семантикой; для публичных ресурсов
HTTP-интерфейс может упростить работу кешей и промежуточных компонентов.

Не следует выбирать архитектуру исключительно по эпохе появления: учитывайте контракт потребителей, характер
взаимодействия, необходимое кеширование и операционные ограничения.

Источники: [GraphQL](https://graphql.org/learn/execution/),
[gRPC: основные понятия](https://grpc.io/docs/what-is-grpc/core-concepts/),
[REST](https://ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm).

</td></tr></table>

</details>

### DOM, SSR и hydration

<details>
<summary>Что такое hydration в JavaScript?</summary><br>
<table><tr><td>

**Короткий ответ**

Hydration — это процесс, при котором JavaScript подключает интерактивное поведение к уже существующей HTML-разметке,
обычно полученной с сервера через SSR или prerender. Браузер сначала показывает готовый HTML, а затем клиентский код
находит нужные DOM-узлы, восстанавливает состояние и навешивает обработчики событий.

**Полный ответ**

Hydration — это процесс, при котором JavaScript подключает интерактивное поведение к уже существующей HTML-разметке,
обычно полученной с сервера через SSR или prerender. Браузер сначала показывает готовый HTML, а затем клиентский код
находит нужные DOM-узлы, восстанавливает состояние и навешивает обработчики событий.

Упрощенный пример:

```html
<button
    id="counter"
    data-count="0"
>
    0
</button>

<script type="module">
    const button = document.querySelector('#counter');

    if (button instanceof HTMLButtonElement) {
        let count = Number(button.dataset.count ?? 0);

        button.addEventListener('click', () => {
            count += 1;
            button.dataset.count = String(count);
            button.textContent = String(count);
        });
    }
</script>
```

До выполнения скрипта кнопка уже видна пользователю, но еще не интерактивна. После hydration обработчик `click`
подключается к существующей кнопке, а не создает ее заново.

Главное требование — клиентский код должен ожидать такую же начальную разметку, какую отдал сервер. Если сервер
отрендерил `0`, а клиент при старте ожидает `1`, framework может получить hydration mismatch и пересоздать часть DOM.

</td></tr></table>

</details>

### JavaScript runtime, CPU и потоки

<details>
<summary>Что CPU-bound задача?</summary><br>
<table><tr><td>

**Короткий ответ**

CPU-bound — это состояние системы или задачи в информатике, при котором время её выполнения определяется преимущественно
скоростью центрального процессора (CPU), а не другими ресурсами системы, такими как память или операции ввода-вывода
(I/O). При этом загрузка процессора высока, зачастую достигая 100% в течение нескольких секунд или минут.

**Полный ответ**

CPU-bound означает, что основное время уходит на вычисления: например, парсинг большого JSON, сортировку массива или
обработку изображения. В I/O-bound задаче время уходит преимущественно на ожидание сети или диска.

`async` не переносит вычисления в другой поток. В примере таймер не может прервать синхронный цикл, даже если функция
объявлена асинхронной:

```ts
async function calculate(): Promise<number> {
    let total = 0;

    for (let i = 0; i < 100_000; i++) {
        total += i;
    }

    console.log('расчет завершен');

    return total;
}

setTimeout(() => console.log('таймер'), 0);
const pending = calculate();
console.log('вызов вернулся');
console.log(await pending);
// расчет завершен, вызов вернулся, 4999950000, таймер
```

В браузере тяжелые вычисления на главном потоке задерживают обработку ввода и отрисовку. В профиле Performance ищут
длинные задачи с большой долей времени выполнения JavaScript. Если нельзя уменьшить сам объем вычислений, работу можно
разбить на части с возвратом управления браузеру или вынести в Web Worker. В Node.js для CPU-bound задач есть
[worker_threads](https://nodejs.org/api/worker_threads.html). Создавать worker на каждый небольшой расчет невыгодно:
запуск и передача данных имеют стоимость.

![Задача, ограниченная вычислениями](assets/cpu-bound.png)

</td></tr></table>

</details>

<details>
<summary>Что такое процесс и поток?</summary><br>
<table><tr><td>

**Короткий ответ**

Процесс имеет собственное адресное пространство и ресурсы операционной системы. Поток выполняет последовательность
инструкций внутри процесса и разделяет его память с другими потоками. Браузер использует несколько процессов и потоков,
хотя JavaScript страницы обычно выполняется на одном main thread.

**Полный ответ**

Процесс изолирует адресное пространство и ресурсы ОС. Потоки одного процесса обычно используют общее адресное
пространство, но имеют собственные стеки и независимо планируются операционной системой. Один процесс может работать с
несколькими потоками; число потоков не равно числу CPU-ядер.

Даже когда движок использует потоки внутри одного процесса, обычные JS-объекты разных workers не становятся общими
автоматически. В браузере Web Worker имеет отдельное окружение и не обращается к DOM страницы напрямую. Сообщения
используют structured clone; у передаваемых объектов, например `ArrayBuffer`, можно передать владение. Для общей памяти
существует `SharedArrayBuffer`, доступ к которому в браузере обычно требует cross-origin isolation.

Пример Node.js (сохраните как `worker.ts`, запустите `node worker.ts` в Node с поддержкой TypeScript):

```ts
import {isMainThread, parentPort, threadId, Worker} from 'node:worker_threads';

if (isMainThread) {
    const worker = new Worker(new URL(import.meta.url));

    worker.once('message', ({pid, id}: {pid: number; id: number}) => {
        console.log(pid === process.pid, id !== threadId); // true true
    });
} else {
    parentPort?.postMessage({pid: process.pid, id: threadId});
}
```

PID совпадает, идентификатор потока различается. Для отдельного процесса в Node.js используют `child_process`, для
вычислений внутри существующего процесса — `worker_threads`. Запуск отдельного процесса и обмен данными с ним могут быть
дороже, зато обычная память процесса не доступна другому процессу напрямую.

![Процесс и потоки](assets/process-vs-thread.png)

См. [Node.js Worker threads](https://nodejs.org/api/worker_threads.html) и
[HTML Standard: Web workers](https://html.spec.whatwg.org/multipage/workers.html).

</td></tr></table>

</details>

<details>
<summary>Чем concurrency (конкурентность) отличается от parallelism (параллелизм)?</summary><br>
<table><tr><td>

**Короткий ответ**

Concurrency (конкурентность или одновременность) означает, что несколько задач находятся в работе и чередуются во
времени.

**Полный ответ**

Конкурентность позволяет нескольким задачам продвигаться за один интервал времени: задачи могут чередоваться на одном
потоке. Параллелизм означает, что вычисления действительно выполняются одновременно, например на двух ядрах.

![Чередование задач на одном потоке и параллельное выполнение на двух ядрах](assets/task-execution-lanes.png)

Два независимых запроса можно запустить, не ожидая завершения первого, и дождаться результатов через `Promise.all`. Пока
один запрос ожидает ответ, другой может продвигаться; код обработки результатов в одном JS-агенте все равно исполняется
последовательно. В примере ожидание имитируется разрешенным Promise.

```ts
const order: string[] = [];

async function request(id: string): Promise<string> {
    order.push('start ' + id);
    await Promise.resolve();
    order.push('end ' + id);

    return id;
}

const result = await Promise.all([request('A'), request('B')]);

console.log(order); // ['start A', 'start B', 'end A', 'end B']
console.log(result); // ['A', 'B']
```

Здесь обе операции начаты до их завершения, но обработчики выполняются по очереди. `Promise.all` не распределяет
вычисления по CPU. Для тяжелых независимых расчетов нужны отдельные workers, причем ОС сама решает, будут ли они в
конкретный момент выполняться на разных ядрах. Если задачи обращаются к общей памяти, параллельное выполнение добавляет
риск гонок; для чтения и изменения общего состояния применяют соответствующие операции `Atomics`.

</td></tr></table>

</details>

### Event Loop

<details>
<summary>Чем отличается queueMicrotask от setTimeout?</summary><br>
<table><tr><td>

**Короткий ответ**

Вывод:

**Полный ответ**

`queueMicrotask` добавляет микрозадачу; браузер выполняет ее при ближайшем microtask checkpoint, когда текущий
синхронный код закончил работу. `setTimeout` после истечения задержки позволяет поставить обычную задачу в очередь;
нулевая задержка не гарантирует немедленный запуск.

```js
console.log('1');
setTimeout(() => console.log('таймер'), 0);
queueMicrotask(() => {
    console.log('микрозадача');
    queueMicrotask(() => console.log('вложенная'));
});
console.log('2');
// 1, 2, микрозадача, вложенная, таймер
```

Checkpoint опустошает очередь, включая добавленные во время ее обработки микрозадачи. Если каждая из них ставит
следующую, браузер может надолго не получить возможности обработать ввод или обновить экран.

Рендеринг не обязателен после каждой задачи. Микрозадача не является способом дождаться кадра; для работы перед
ближайшей отрисовкой используют `requestAnimationFrame`. Подробнее:
[HTML Standard](https://html.spec.whatwg.org/multipage/webappapis.html#event-loops).

</td></tr></table>

</details>

<details>
<summary>Что такое Event loop?</summary><br>
<table><tr><td>

**Короткий ответ**

JavaScript в браузере выполняется в основном в одном потоке. Поэтому ему нужен диспетчер, который по очереди
обрабатывает:

**Полный ответ**

JavaScript в браузере выполняется в основном в одном потоке. Поэтому ему нужен диспетчер, который по очереди
обрабатывает:

- обычный синхронный код;
- клики, ввод, события;
- setTimeout;
- Promise.then;
- queueMicrotask;
- рендер страницы.

```text
┌──────────────────────────────┐
│        Call Stack             │
│  выполняется текущий JS-код   │
└───────────────┬──────────────┘
                │
                ▼
┌──────────────────────────────┐
│       Microtask Queue         │
│  Promise.then                 │
│  queueMicrotask               │
└───────────────┬──────────────┘
                │
                ▼
┌──────────────────────────────┐
│      Browser Rendering        │
│  layout / paint / update UI   │
└───────────────┬──────────────┘
                │
                ▼
┌──────────────────────────────┐
│         Task Queue            │
│  setTimeout                   │
│  click                        │
│  input                        │
│  network events               │
└───────────────┬──────────────┘
                │
                └─────── снова в Call Stack
```

```ts
console.log('1');

setTimeout(() => {
    console.log('2');
}, 0);

Promise.resolve().then(() => {
    console.log('3');
});

queueMicrotask(() => {
    console.log('4');
});

console.log('5');
```

```ts
1;
5;
3;
4;
2;
```

</td></tr></table>

</details>

### Расширенные основы JavaScript

<details>
<summary>Что такое this и расскажите про область видимости?</summary><br>
<table><tr><td>

**Короткий ответ**

Область видимости определяет, где доступна переменная. В JavaScript есть глобальная, модульная, функциональная и блочная
область видимости. let и const имеют блочную область, var — функциональную.

**Полный ответ**

Область видимости определяет, где доступна переменная. В JavaScript есть глобальная, модульная, функциональная и блочная
область видимости. `let` и `const` имеют блочную область, `var` — функциональную.

`this` определяется способом вызова функции:

- `obj.method()` — `this` обычно равен `obj`;
- `fn.call(value)` / `apply` / `bind` — значение задается явно;
- `new Constructor()` — `this` указывает на создаваемый объект;
- при обычном вызове в strict mode — `undefined`;
- стрелочная функция не имеет собственного `this` и берет его из внешней области.

```ts
class Counter {
    count = 0;

    increment = (): void => {
        this.count += 1;
    };
}
```

Нельзя определять `this` только по месту объявления обычной функции: важно место и форма вызова.

</td></tr></table>

</details>

<details>
<summary>Что такое Promise и для чего используется в JS?</summary><br>
<table><tr><td>

**Короткий ответ**

Promise представляет будущий результат одной асинхронной операции. У него есть состояния pending, fulfilled и rejected;
после выполнения состояние изменить нельзя.

**Полный ответ**

`Promise<T>` представляет результат одной операции. Состояния `pending`, `fulfilled` и `rejected` описывают ожидание,
успех и ошибку. После успеха или ошибки исходный объект больше не меняет состояние. Однако каждый `then`, `catch` и
`finally` возвращает новый Promise со своим результатом.

```ts
const original = Promise.resolve(2);
const next = original.then((value) => value * 3);
const recovered = next
    .then(() => {
        throw new Error('Сбой');
    })
    .catch(() => 0);

console.log(await original, await next, await recovered); // 2 6 0
```

Возвращенное обработчиком обычное значение становится результатом нового Promise, исключение отклоняет его, а
возвращенный Promise связывает его с дальнейшей операцией. Обработчики запускаются как микрозадачи, даже если исходный
Promise уже выполнен.

![Результаты последовательных обработчиков](assets/promise-result-chain.png)

`finally` обычно сохраняет результат предыдущего этапа, но если сам выбрасывает исключение или возвращает отклоненный
Promise, следующий этап получит уже эту ошибку. Для нескольких операций используют `Promise.all`, `allSettled`, `race` и
`any`. Сам Promise не отменяет начатую работу: для запроса нужен поддерживаемый операцией механизм, например
`AbortController`.

[ECMAScript: Promise](https://tc39.es/ecma262/multipage/control-abstraction-objects.html#sec-promise-objects).

</td></tr></table>

</details>

<details>
<summary>Что такое макро и микро задачи в JS?</summary><br>
<table><tr><td>

**Короткий ответ**

Термин task часто неформально называют macrotask.

**Полный ответ**

Термин task часто неформально называют macrotask.

- Tasks: выполнение скрипта, `setTimeout`, `setInterval`, события UI, сетевые callbacks.
- Microtasks: обработчики Promise, `queueMicrotask`, `MutationObserver`.

После завершения текущей task движок полностью очищает очередь microtasks и только затем может выполнить рендер и
перейти к следующей task.

Если microtasks непрерывно добавляют новые microtasks, они могут задержать рендер и обработку событий. Поэтому тяжелую
работу нельзя бесконечно дробить только через Promise или `queueMicrotask`.

</td></tr></table>

</details>

<details>
<summary>Что такое класс и интерфейс?</summary><br>
<table><tr><td>

**Короткий ответ**

Класс описывает создание объектов, их состояние и поведение. Класс существует во время выполнения JavaScript.

**Полный ответ**

Класс описывает создание объектов, их состояние и поведение. Класс существует во время выполнения JavaScript.

Интерфейс TypeScript описывает контракт формы значения и используется только при проверке типов. После компиляции
интерфейс исчезает.

```ts
interface UserRepository {
    findById(id: string): Promise<User | null>;
}

class HttpUserRepository implements UserRepository {
    async findById(id: string): Promise<User | null> {
        return loadUser(id);
    }
}
```

Интерфейс нельзя напрямую использовать как Angular DI-токен, потому что его нет в runtime. Для DI используют класс,
`InjectionToken` или другой runtime-токен.

</td></tr></table>

</details>

<details>
<summary>Что такое конструктор класса?</summary><br>
<table><tr><td>

**Короткий ответ**

Конструктор — специальный метод, который выполняется при создании экземпляра через new. Он инициализирует обязательное
состояние объекта и принимает зависимости или параметры.

**Полный ответ**

Конструктор — специальный метод, который выполняется при создании экземпляра через `new`. Он инициализирует обязательное
состояние объекта и принимает зависимости или параметры.

```ts
class User {
    constructor(
        readonly id: string,
        readonly name: string,
    ) {}
}
```

В производном классе до обращения к `this` нужно вызвать `super()`.

В Angular конструктор класса не является lifecycle hook. Для компонентов он должен оставаться простым: DI и базовая
инициализация выполняются в конструкторе, а логика, зависящая от входных данных, размещается в соответствующем lifecycle
hook или реактивной модели.

</td></tr></table>

</details>

<details>
<summary>В чем отличие var от const, let?</summary><br>
<table><tr><td>

**Короткий ответ**

let и const тоже поднимаются, но до инициализации находятся в temporal dead zone.

**Полный ответ**

- `var` имеет функциональную область видимости, допускает повторное объявление и поднимается с начальным значением
  `undefined`.
- `let` имеет блочную область видимости, допускает повторное присваивание, но не повторное объявление в том же блоке.
- `const` имеет блочную область видимости и требует значение при объявлении; повторное присваивание запрещено.

`let` и `const` тоже поднимаются, но до инициализации находятся в temporal dead zone.

`const` запрещает изменить саму ссылку, но не делает объект неизменяемым:

```ts
const user = {name: 'Ann'};
user.name = 'Kate'; // Допустимо
```

По умолчанию используют `const`, а `let` — только когда переменную действительно нужно переназначить. `var` в
современном коде обычно не используют.

</td></tr></table>

</details>

<details>
<summary>Как устроено прототипное наследование в JavaScript?</summary><br>
<table><tr><td>

**Короткий ответ**

Каждый обычный объект может иметь внутреннюю ссылку [[Prototype]] на другой объект. Если свойства нет у самого объекта,
JavaScript ищет его в прототипе, затем в прототипе прототипа и так далее до null. Это и есть цепочка прототипов.

**Полный ответ**

Каждый обычный объект может иметь внутреннюю ссылку `[[Prototype]]` на другой объект. Если свойства нет у самого
объекта, JavaScript ищет его в прототипе, затем в прототипе прототипа и так далее до `null`. Это и есть цепочка
прототипов.

```ts
const animal = {moves: true};
const dog = Object.create(animal);

dog.barks = true;
console.log(dog.moves); // Найдено в прототипе
```

Синтаксис `class` появился в ECMAScript 2015. Он делает создание конструкторов, методов и наследования удобнее, но в
основе по-прежнему лежит прототипная модель.

Слишком глубокие и изменяемые цепочки усложняют код. В прикладной разработке часто предпочитают композицию небольших
объектов наследованию.

</td></tr></table>

</details>

<details>
<summary>Почему <code>Set.has</code> часто лучше <code>Array.includes</code> для частых проверок?</summary><br>
<table><tr><td>

**Короткий ответ**

Array.includes() проходит массив линейно, поэтому одна проверка стоит O(n). Если проверять принадлежность внутри
filter() или map() для большого списка, легко получить лишний вложенный перебор.

**Полный ответ**

Если нужно проверить m строк по n разрешенным идентификаторам, поиск через `includes` в худшем случае выполняет m × n
сравнений. Построение множества один раз вне цикла дает типичной хеш-реализации линейную подготовку и быстрые повторные
проверки. ECMAScript требует в среднем сублинейного доступа, но не гарантирует строго O(1).

```js
const ids = [1, 2, 2];
const rows = [{id: 2}, {id: 3}, {id: 1}];
const visibleIds = new Set(ids);

console.log(rows.filter((row) => visibleIds.has(row.id))); // [{id: 2}, {id: 1}]
console.log(visibleIds.size); // 2
console.log(visibleIds.has('2')); // false
```

Оба метода сравнивают значения по SameValueZero: NaN совпадает с NaN, а объекты сравниваются по идентичности ссылки.
Множество удаляет дубликаты и требует дополнительной памяти, поэтому не заменяет массив, если важны повторения или
индексы. При изменении исходного списка пересоздайте множество, иначе проверки будут выполняться по устаревшим данным.
Для единичного поиска по маленькому массиву оставьте `includes`.

</td></tr></table>

</details>

<details>
<summary>Когда <code>Map</code> лучше обычного объекта?</summary><br>
<table><tr><td>

**Короткий ответ**

Map полезен, когда ключи не только строки, когда важны частые set/get/delete, когда нужно сохранять порядок вставки или
явно хранить коллекцию пар ключ-значение.

**Полный ответ**

Объект удобен для записи с известными полями и передачи JSON. Map подходит для изменяемой коллекции пар, где ключи могут
быть объектами или числами, а не только строками и символами.

```js
const first = {id: 1};
const second = {id: 1};
const index = new Map([
    [first, undefined],
    [second, 'B'],
]);

console.log(index.size, index.has(first), index.get(first)); // 2 true undefined
console.log(index.has({id: 1})); // false
console.log(Object.keys({2: 'B', 1: 'A'})); // ['1', '2']
console.log([
    ...new Map([
        [2, 'B'],
        [1, 'A'],
    ]).keys(),
]); // [2, 1]
```

Map сравнивает ключи по SameValueZero: NaN равен NaN, +0 и -0 считаются одним ключом, объекты сравниваются по
идентичности. Метод has отличает отсутствующий ключ от записанного undefined. При обходе Map сохраняет порядок вставки,
а у объекта целочисленные ключи перечисляются сначала в порядке возрастания.

В отличие от обычного объекта, ключи Map не становятся свойствами прототипа. Для словаря со строковыми ключами также
подходит объект без прототипа, созданный Object.create(null). Стандарт обещает для Map среднее время доступа меньше
линейного, а не обязательно O(1). JSON.stringify не сериализует записи Map автоматически: при обмене данными явно
преобразуйте коллекцию в массив пар или объект, если допустимо потерять типы ключей.

См. [Map Objects](https://tc39.es/ecma262/2026/multipage/keyed-collections.html#sec-map-objects).

</td></tr></table>

</details>

<details>
<summary>Какие ошибки часто бывают в comparator для <code>sort</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Comparator должен возвращать отрицательное число, ноль или положительное число и быть согласованным. Частые ошибки:
возвращать boolean, мутировать элементы, зависеть от внешнего меняющегося состояния, забывать числовой comparator или не
обрабатывать равенство.

**Полный ответ**

Корректный comparator задает согласованный порядок: для равных элементов возвращает 0, при перестановке аргументов
меняется знак результата, а порядок транзитивен. Нарушение правил делает результат зависимым от реализации сортировки.

```js
const prices = [
    {id: 'a', price: 10},
    {id: 'b', price: 10},
    {id: 'c', price: 5},
];
const compare = (a, b) => a.price - b.price;

console.log(prices.toSorted(compare).map((row) => row.id)); // ['c', 'a', 'b']
console.log(compare(prices[0], prices[1])); // 0
```

Вариант `a.price > b.price ? 1 : -1` возвращает -1 даже для равных цен, поэтому не обеспечивает равенство и стабильность
группы. Булев результат тоже неверен: false преобразуется в 0, а отрицательного результата не бывает. Без comparator
числа сортируются по строковому представлению. Для строк с локализованным порядком используйте один `Intl.Collator` и
его метод compare; для чисел заранее определите правило обработки NaN. `sort` мутирует массив, тогда как `toSorted`
возвращает новую ссылку.

</td></tr></table>

</details>

<details>
<summary>Почему <code>string.length</code> в JavaScript не всегда равен количеству видимых символов?</summary><br>
<table><tr><td>

**Короткий ответ**

string.length считает UTF-16 code units, а не пользовательские символы. Emoji, некоторые редкие символы и символы с
combining marks могут занимать несколько code units.

**Полный ответ**

У строки есть три разных единицы измерения: кодовые единицы UTF-16, кодовые точки Unicode и графемные кластеры. Индекс в
строке и `slice` работают с кодовыми единицами, итератор строки — с кодовыми точками. Даже итератор может разделить
букву с комбинируемым знаком или составное emoji.

```js
const text = 'é!';
const segmenter = new Intl.Segmenter('ru', {granularity: 'grapheme'});
const segments = Array.from(segmenter.segment(text), ({segment}) => segment);

console.log(text.length); // 3
console.log([...text].length); // 3
console.log(segments.length); // 2
console.log(segments.slice(0, 1).join('')); // 'é'
```

![Кодовые единицы, кодовые точки и графемы строки с составной буквой](assets/grapheme-clusters.png)

При обрезке имени до одной графемы `slice(0, 1)` отбросит ударение, а сегментация сохранит всю букву. `Intl.Segmenter`
помогает считать воспринимаемые пользователем символы, но число графем не равно ширине текста на экране. Ограничение
размера сетевого сообщения, количество кодовых единиц для HTML maxlength и число графем в UI — разные требования.

</td></tr></table>

</details>

<details>
<summary>Почему <code>0.1 + 0.2 !== 0.3</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

JavaScript number использует IEEE 754 double precision floating point. Многие десятичные дроби нельзя представить точно
в двоичной форме, поэтому результат вычисления содержит маленькую погрешность.

**Полный ответ**

JavaScript `number` использует IEEE 754 double precision floating point. Многие десятичные дроби нельзя представить
точно в двоичной форме, поэтому результат вычисления содержит маленькую погрешность.

```ts
0.1 + 0.2; // 0.30000000000000004
```

Для отображения используют округление, например `Intl.NumberFormat`. Для денег лучше хранить minor units, например
копейки или центы целым числом, либо использовать decimal-библиотеку на границе расчетов.

```ts
const totalCents = 10 + 20;
const formatted = new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
}).format(totalCents / 100);
```

</td></tr></table>

</details>

<details>
<summary>Как использовать Intl API в frontend-приложении?</summary><br>
<table><tr><td>

**Короткий ответ**

Intl дает стандартные formatter APIs для дат, чисел, валют, plural rules, relative time, lists и collation. Это лучше,
чем вручную собирать строки с датами и валютами.

**Полный ответ**

Форматирование зависит от локали и параметров: например, число с одной и той же величиной может отображаться с разными
десятичными разделителями. Для денежной суммы хранят числовое значение и валюту, а форматируют только при выводе.
`Intl.NumberFormat` не конвертирует валюту и не выполняет финансовые расчеты.

```ts
const formatter = new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency: 'EUR',
});

const parts = formatter.formatToParts(1250.5);
console.log(parts.find((part) => part.type === 'decimal')?.value); // ,
console.log(parts.find((part) => part.type === 'currency')?.value); // €
```

`formatToParts()` позволяет оформить отдельные части суммы без разбиения строки регулярным выражением. Пробелы, символ
валюты и порядок частей зависят от локали, поэтому нельзя использовать отображаемую строку как данные для расчета.

Для дат лучше указывать `timeZone` явно, когда отображается время конкретного города. На сервере и клиенте разные локали
или часовые пояса могут сформировать разный HTML. При большом количестве однотипных значений переиспользуют экземпляры
форматтеров, а при смене языка или зоны создают новые.

[Спецификация ECMA-402](https://tc39.es/ecma402/#sec-numberformat-objects).

</td></tr></table>

</details>

<details>
<summary>Какие ограничения есть у bitwise operators в JavaScript?</summary><br>
<table><tr><td>

**Короткий ответ**

Bitwise operators приводят значения к 32-bit signed integer, кроме >>>, который возвращает unsigned 32-bit результат.
Из-за этого они могут неожиданно обрезать большие числа и дробную часть.

**Полный ответ**

Для операндов типа `number` побитовые операции работают с 32 битами: дробная часть отбрасывается, старшие биты теряются.
Результат `>>>` интерпретируется как беззнаковый, а `>>` сохраняет знак. Число позиций сдвига берется по модулю 32.

```ts
console.log((2 ** 40) | 0); // 0
console.log(-1 >>> 0); // 4294967295
console.log(1 << 32); // 1
console.log(Math.trunc(2 ** 40 + 0.5)); // 1099511627776
```

Поэтому `value | 0` не стоит использовать вместо `Math.trunc(value)`: идентификатор или размер файла может быть больше
32 бит. В двоичных протоколах нужно проверять размер поля; для маски разрешений более чем из 32 флагов можно
использовать `bigint` или `Set`.

```ts
const mask = (1n << 40n) | 1n;

console.log((mask & (1n << 40n)) !== 0n); // true
```

Нельзя смешивать `bigint` и `number` в побитовой операции; у `bigint` также нет оператора `>>>`. Подробнее:
[ECMAScript: побитовые сдвиги](https://tc39.es/ecma262/2026/multipage/ecmascript-language-expressions.html#sec-bitwise-shift-operators).

</td></tr></table>

</details>

<details>
<summary>Для чего нужны <code>ArrayBuffer</code>, <code>TypedArray</code> и <code>Blob</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

ArrayBuffer представляет участок бинарной памяти, TypedArray дает типизированный view поверх него, а Blob хранит
immutable file-like binary data. Эти API нужны для файлов, изображений, audio/video, WebSocket binary messages,
WebAssembly, canvas и stream processing.

**Полный ответ**

- `ArrayBuffer` содержит байты, но сам не предоставляет индексированный доступ к ним.
- `TypedArray` интерпретирует область буфера как последовательность чисел определенного формата. Несколько представлений
  могут изменять одни и те же байты.
- `DataView` позволяет читать поля разных форматов с явным порядком байтов, что удобно при разборе бинарного протокола.
- `Blob` представляет неизменяемую последовательность байтов, например данные для скачивания или загрузки файла.

```ts
const bytes = new Uint8Array([1, 2, 3, 4]);
const shared = bytes.subarray(1, 3);
const copy = bytes.slice(1, 3);
const snapshot = new Blob([bytes]);

shared[0] = 9;

console.log(bytes[1]); // 9
console.log(copy[0]); // 2
console.log(new Uint8Array(await snapshot.arrayBuffer())[1]); // 2

const view = new DataView(bytes.buffer);
console.log(view.getUint16(0, false)); // 265 (0x0109)
console.log(view.getUint16(0, true)); // 2305 (0x0901)
```

`subarray()` создает представление, а `slice()` копирует выбранные байты. Если передать `shared.buffer` вместо самого
представления, получатель увидит весь исходный буфер, а не только диапазон представления. Это существенно при отправке
части файла. Если нужен отдельный диапазон байтов, используйте `shared.slice()`.

Для скачивания файла можно использовать `URL.createObjectURL(blob)`; освобождайте URL через `URL.revokeObjectURL(url)`,
когда он больше не нужен. Для больших файлов стоит рассмотреть потоковое чтение, чтобы не держать все данные в памяти.

Спецификации: [ECMAScript: представления буфера](https://tc39.es/ecma262/2026/multipage/structured-data.html),
[File API](https://www.w3.org/TR/FileAPI/).

</td></tr></table>

</details>

### Память, stack, heap и GC

<details>
<summary>Что такое stack и heap?</summary><br>
<table><tr><td>

**Короткий ответ**

Stack хранит frames вызовов функций и имеет строгий порядок LIFO. Heap используется для динамически создаваемых объектов
с менее предсказуемым временем жизни. Конкретная реализация зависит от JavaScript engine, но эта модель полезна для
понимания рекурсии и утечек.

**Полный ответ**

В стеке вызовов отслеживается порядок контекстов выполнения: вложенный вызов завершается раньше вызвавшей его функции.
Кучу используют как модель памяти объектов, время жизни которых не обязано совпадать со временем жизни одного вызова.

```ts
function createCounter(): () => number {
    const state = {count: 0};

    return () => ++state.count;
}

const next = createCounter();

console.log(next(), next()); // 1 2
```

Вызов `createCounter` завершен, однако возвращенное замыкание все еще обращается к `state`. Объект остается достижимым,
пока существует соответствующая цепочка ссылок. Если перенести создание объекта в каждое исполнение возвращаемой
функции, счетчик будет сбрасываться при каждом вызове.

Связь между этими областями помогает диагностировать разные проблемы: глубокая рекурсия может переполнить стек, а
удерживаемые ссылки могут постепенно увеличивать потребление памяти. Это не правило о физическом размещении каждого
значения: движок может хранить данные в регистрах, устранять выделения памяти и применять другие оптимизации.
Спецификация описывает
[контексты выполнения](https://tc39.es/ecma262/multipage/executable-code-and-execution-contexts.html#sec-execution-contexts),
а не точную раскладку памяти.

![Стек вызовов и куча](assets/stack-vs-heap.png)

</td></tr></table>

</details>

<details>
<summary>Что обычно хранится в stack?</summary><br>
<table><tr><td>

**Короткий ответ**

В stack обычно находятся call frames: адрес возврата, локальный контекст и служебные данные вызова. Небольшие значения
движок также может хранить рядом с frame, но спецификация JavaScript не закрепляет физическое размещение. Важно, что
глубина stack ограничена.

**Полный ответ**

Стек вызовов отражает порядок выполнения функций. При вызове создается контекст выполнения, при возврате управление
переходит к предыдущему. Например, если `outer()` вызывает `inner()`, то на вершине находится inner. После возврата из
inner продолжает работать outer.

```ts
function inner(): number {
    return 2;
}

function outer(): number {
    return 1 + inner();
}

console.log(outer()); // 3
```

Движок может хранить параметры и локальные значения в регистрах, в стеке или оптимизировать их полностью. Спецификация
описывает контексты выполнения, но не гарантирует, что примитивы всегда физически лежат в стеке. Замыкание, например,
может сохранять доступ к переменной после выхода из функции.

При переполнении стека полезно проверить глубину вложенных вызовов, а не размер объекта: большой массив сам по себе не
добавляет тысячу кадров вызова.

![Контексты вызова и ссылки на объекты](assets/stack.png)

</td></tr></table>

</details>

<details>
<summary>Что обычно хранится в heap?</summary><br>
<table><tr><td>

**Короткий ответ**

В heap живут объекты, массивы, функции, замыкания и другие значения с динамическим lifetime. Сборщик мусора освобождает
их, когда они становятся недостижимыми. Большое число удерживаемых объектов увеличивает memory usage и паузы GC.

**Полный ответ**

Куча — область памяти, где движок обычно размещает объекты с произвольным временем жизни. Две переменные могут ссылаться
на один объект, а сам объект может пережить вызов создавшей его функции.

```ts
function createCounter() {
    const state = {value: 0};

    return () => ++state.value;
}

const next = createCounter();

console.log(next(), next()); // 1 2
```

После возврата createCounter его локальный контекст больше не выполняется, но функция next сохраняет доступ к state.
Если все сильные ссылки исчезнут, состояние станет кандидатом на сборку. Движок не обязан хранить весь контекст или
физически создавать объект, если оптимизация не меняет наблюдаемое поведение.

В DevTools различайте собственный размер объекта (shallow size) и удерживаемый размер (retained size). Одна ссылка в
маленьком объекте может удерживать большой граф. Не путайте размер JS-кучи с полной памятью процесса: изображения,
буферы и нативные структуры браузера тоже потребляют память.

![Объекты и переменные в модели памяти](assets/heap.png)

[Терминология профилировщика памяти Chrome](https://developer.chrome.com/docs/devtools/memory-problems/get-started).

</td></tr></table>

</details>

<details>
<summary>Почему объекты обычно живут в heap?</summary><br>
<table><tr><td>

**Короткий ответ**

Размер и lifetime объекта часто неизвестны во время входа в функцию. Heap позволяет нескольким ссылкам указывать на один
объект и сохранять его после завершения создавшего вызова. Stack с LIFO-порядком для такого времени жизни неудобен.

**Полный ответ**

У объекта есть идентичность и потенциально несколько владельцев. Его время жизни не обязано совпадать с временем жизни
вызова, который его создал.

```ts
function makeUser() {
    return {name: 'Alice'};
}

const first = makeUser();
const second = first;

second.name = 'Bob';
console.log(first.name); // Bob
```

При присваивании не создается копия объекта: обе переменные хранят одно объектное значение. После возврата makeUser
объект доступен вызывающему коду, поэтому размещение строго по LIFO было бы неудобно. Когда first перестает
использоваться, second может по-прежнему удерживать объект.

Это модель, а не требование ECMAScript к адресам памяти. Движок может устранить выделение временного объекта, если его
идентичность и состояние не наблюдаются извне. Поэтому по типу переменной нельзя надежно вычислить количество байтов в
стеке или куче.

![Один объект может иметь несколько ссылок](assets/data-in-heap.png)

</td></tr></table>

</details>

<details>
<summary>Почему рекурсия может привести к stack overflow?</summary><br>
<table><tr><td>

**Короткий ответ**

Каждый рекурсивный вызов добавляет новый frame. Если базовый случай отсутствует или глубина слишком велика, stack
заканчивается и runtime выбрасывает RangeError. Для больших входов используют итерацию, явный stack данных или разбиение
работы.

**Полный ответ**

Рекурсивный вызов откладывает продолжение текущей функции до возврата вложенного вызова. Даже при корректном базовом
случае глубина может превысить доступный стек. Универсального числа допустимых вызовов нет: оно зависит от движка,
настроек и размера кадров.

```ts
function sum(n: number): number {
    let result = 0;

    for (let i = 1; i <= n; i++) {
        result += i;
    }

    return result;
}

console.log(sum(100_000)); // 5000050000
```

Итерация не увеличивает глубину вызовов на каждом шаге. Для глубокого дерева можно хранить еще не посещенные узлы в
массиве и извлекать их в цикле. Это переносит расход памяти на явную структуру, которую можно контролировать; для обхода
графа дополнительно нужна отметка посещенных вершин, иначе возможен цикл.

Нельзя рассчитывать на оптимизацию хвостовых вызовов во всех браузерах и Node.js. Разбиение работы на задачи помогает
отзывчивости интерфейса, но не является заменой корректному базовому случаю.

![Рекурсивные вызовы и ограничение глубины стека](assets/maximum-recursive.png)

</td></tr></table>

</details>

<details>
<summary>Что такое memory leak?</summary><br>
<table><tr><td>

**Короткий ответ**

Это память, которая больше не нужна приложению, но остается достижимой и не освобождается GC. Утечка проявляется ростом
heap, замедлением работы и иногда падением вкладки. Причина обычно в забытых ссылках, а не в отсутствии сборщика мусора.

**Полный ответ**

Утечка — ситуация, когда приложение перестало нуждаться в ресурсе, но продолжает его удерживать. Для JS-объектов
типичная причина — сильная ссылка из долгоживущего владельца. Сборщик не знает, что данные больше не несут пользы.

Например, SPA открывает и закрывает карточку. Если после закрытия запись в глобальном Map ссылается на данные и DOM
карточки, новая карточка добавит следующую запись. Удаление DOM не очистит Map автоматически. Удалите запись при
завершении жизненного цикла или введите ограничение и политику вытеснения, если это кеш.

Пик использования памяти во время загрузки еще не доказывает утечку. Повторите одинаковый сценарий открытия и закрытия,
сравните снимки после сборки и найдите растущее число удерживаемых экземпляров. Стабильный кеш может намеренно занимать
память; важны ожидаемая граница и путь удержания.

![Удерживаемые объекты и рост памяти](assets/memory-leak.png)

[Диагностика памяти Chrome](https://developer.chrome.com/docs/devtools/memory-problems).

</td></tr></table>

</details>

<details>
<summary>Какие memory leaks бывают во frontend?</summary><br>
<table><tr><td>

**Короткий ответ**

Частые причины: неснятые event listeners, timers, subscriptions, глобальные коллекции, кеш без ограничения и detached
DOM nodes. Замыкание может удерживать большой объект через одну ненужную ссылку. Особенно важно очищать ресурсы
долгоживущих SPA-компонентов.

**Полный ответ**

Проверяйте, кто владеет ресурсом и когда он должен освобождаться:

| Ресурс       | Что удерживает данные               | Очистка                                    |
| ------------ | ----------------------------------- | ------------------------------------------ |
| Событие окна | Долгоживущий EventTarget и callback | removeEventListener или AbortSignal        |
| Таймер       | Планировщик и замыкание             | clearInterval                              |
| Подписка     | Producer и наблюдатель              | unsubscribe или привязка к lifecycle       |
| Кеш          | Сильные ссылки в Map                | delete, TTL или ограничение размера        |
| DOM          | Коллекция или замыкание со ссылкой  | Удаление ссылки и очистка внешних ресурсов |

```ts
function mount(target: EventTarget, onResize: () => void): () => void {
    const controller = new AbortController();

    target.addEventListener('resize', onResize, {signal: controller.signal});

    return () => controller.abort();
}
```

Возвращаемая функция завершает работу владельца подписки. Если обработчик зарегистрирован на самом удаленном узле и весь
граф недостижим, наличие listener само по себе не мешает GC. Опасны ссылки из живых объектов, например window. В Angular
аналогичную задачу для RxJS решают AsyncPipe или takeUntilDestroyed.

![Причины утечек во frontend](assets/memory-leak-example-1.png)

</td></tr></table>

</details>

<details>
<summary>Как найти memory leak в браузере?</summary><br>
<table><tr><td>

**Короткий ответ**

В Chrome DevTools используют Memory: Heap snapshot, Allocation instrumentation и сравнение snapshots после повторения
сценария. Ищут растущее число объектов, retaining paths и detached DOM nodes. Performance Monitor помогает увидеть
устойчивый рост JS heap и DOM nodes.

**Полный ответ**

В Chrome DevTools используют Memory: Heap snapshot, Allocation instrumentation и сравнение snapshots после повторения
сценария. Ищут растущее число объектов, retaining paths и detached DOM nodes. Performance Monitor помогает увидеть
устойчивый рост JS heap и DOM nodes.

![img.png](assets/find-memory-leak.png)

#### Пример с Detached Elements

Откройте [пример с карточками](/examples/computer-science/example1/memory-leak.html).

- **Шаг 1**. Открой: DevTools → Memory → Heap snapshot. Сделай первый snapshot.
- **Шаг 2**. Нажми: Create 20 leaky cards. Подожди, пока карточки исчезнут.
- **Шаг 3**. Сделай второй snapshot. Выбери: Comparison. Ищи: Detached HTMLDivElement
- **Шаг 4**. Нажми: Clear leaks. Потом в DevTools нажми: Collect garbage. Сделай третий snapshot. После этого количество
  удерживаемых объектов должно уменьшиться.

![img.png](assets/detached.png)

###### Главная мысль

Элемент исчез со страницы ≠ объект исчез из памяти. Утечка возникает не из-за setTimeout, а из-за этой строки:

```js
window.__leaks.push({
    node,
    payload,
    handleClick,
});
```

Именно она оставляет объект достижимым.

#### Пример с setInterval

Откройте [пример с setInterval](/examples/computer-science/example2/memory-leak-set-interval.html). Проделайте
аналогичные шаги примеру 1.

![img.png](assets/detached-dom-timer.png)

Главные строки:

```text
LeakyIntervalCard         # Delta +20
DOMTimer                  # Delta +20
ScheduledAction           # Delta +20
V8Function                # Delta +20
system / Context / scope  # Delta +20
Detached <div>            # Delta +20
```

| Строка в Heap snapshot         | Что означает                                                                                     | Почему важна для поиска leak                                                                                                              |
| ------------------------------ | ------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `LeakyIntervalCard`            | Instance нашего JS-класса. В примере каждая карточка создается как `new LeakyIntervalCard(...)`. | Если `# Delta +20`, значит после сценария в памяти осталось 20 instance класса. Это прямой признак, что объекты приложения не очистились. |
| `DOMTimer`                     | Внутренний объект браузера для `setInterval` / `setTimeout`.                                     | Если `DOMTimer # Delta +20`, значит появилось 20 активных timer/interval. Для `setInterval` leak это важный маркер.                       |
| `ScheduledAction`              | Запланированное действие, которое браузер должен выполнить по timer.                             | Показывает, что callback интервала все еще запланирован и не очищен.                                                                      |
| `V8Function`                   | JS-функция внутри движка V8. В нашем примере это callback, переданный в `setInterval`.           | Callback держит замыкание. Через него могут удерживаться `this`, `payload`, DOM node и другие данные.                                     |
| `system / Context / scope`     | Scope / closure, где хранятся захваченные переменные callback-функции.                           | Очень важный признак: interval callback может держать `this`, а `this` держит весь объект `LeakyIntervalCard`.                            |
| `Detached <div>`               | DOM-элемент `div`, который удален со страницы, но все еще находится в памяти.                    | Если `Detached <div> # Delta +20`, значит 20 карточек исчезли из DOM, но не были очищены GC.                                              |
| `Detached Text`                | Текстовый DOM-узел внутри удаленного DOM-элемента.                                               | Обычно идет рядом с `Detached <div>`. Сам по себе не главная причина, а следствие удержания DOM-элемента.                                 |
| `Detached CSSStyleDeclaration` | Внутренний объект стилей для удаленного DOM-элемента.                                            | Часто появляется вместе с detached DOM node. Это сопутствующий объект, а не основная причина leak.                                        |
| `Detached DOMTokenList`        | Объект для `classList` удаленного DOM-элемента.                                                  | В нашем примере карточка имеет классы `card`, `leaky`, `removing`, поэтому DevTools показывает связанный `DOMTokenList`.                  |
| `(concatenated string)`        | Строки, созданные через конкатенацию или template string.                                        | В примере большой `payload` создает много строк. Если они растут вместе с leak, значит данные тоже удерживаются в памяти.                 |
| `(string)`                     | Обычные строки в heap.                                                                           | Может быть частью payload, логов, текста DOM или служебных данных. Смотреть стоит только если `Size Delta` стабильно растет.              |
| `{id, index, marker, text}`    | Объекты payload из нашего примера.                                                               | Если таких объектов стало `+20001`, значит массивы данных остались в памяти вместе с `LeakyIntervalCard`.                                 |
| `Array` / `(array)`            | Массивы JS. В примере это массив `payload`.                                                      | Само по себе не значит leak. Нужно смотреть `# Delta`, `Size Delta` и `Retainers`.                                                        |
| `Object`                       | Обычные JS-объекты.                                                                              | Слишком общий тип. Полезен только вместе с `Retainers`, чтобы понять, кто держит эти объекты.                                             |
| `Function`                     | JS-функции.                                                                                      | Может указывать на callback, listener или closure. В interval leak полезно смотреть рядом с `DOMTimer` и `V8Function`.                    |
| `InternalNode`                 | Внутренний объект браузера / V8 / Blink.                                                         | Часто это шум DevTools или служебные структуры. Не считать leak без анализа `Retainers` и стабильного роста.                              |
| `Detached InternalNode`        | Внутренний объект браузера, который помечен как detached.                                        | Может выглядеть подозрительно, но часто не относится к твоему коду. Важнее смотреть на размер, рост и `Retainers`.                        |

| Что смотреть первым | Зачем                                                       |
| ------------------- | ----------------------------------------------------------- |
| `LeakyIntervalCard` | Показывает, что живы объекты твоего приложения              |
| `DOMTimer`          | Показывает, что interval не очищен                          |
| `Detached <div>`    | Показывает, что DOM удален со страницы, но остался в памяти |
| `# Delta`           | Показывает прирост количества объектов                      |
| `Size Delta`        | Показывает прирост памяти                                   |
| `Retainers`         | Показывает, кто именно держит объект                        |

![img.png](assets/retainers.png)

| Что видно в Retainers                   | Что означает                                                 | Почему это важно                                                                                         |
| --------------------------------------- | ------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| `this in system / Context / scope`      | В замыкании callback-функции сохранен `this`.                | Это главный признак: callback интервала держит instance `LeakyIntervalCard`.                             |
| `context in ()`                         | Scope / closure callback-функции.                            | В этом scope лежат захваченные значения, включая `this`.                                                 |
| `memory-leak-set-interval.html?...:125` | Строка кода, где создана или используется callback-функция.  | Это полезная привязка к исходному коду. Скорее всего, это место с `setInterval(() => this.tick(), ...)`. |
| `V8Function`                            | JS-функция внутри движка V8.                                 | Это callback, который браузер должен периодически выполнять.                                             |
| `ScheduledAction`                       | Запланированное действие таймера.                            | Показывает, что callback все еще запланирован и не очищен.                                               |
| `DOMTimer`                              | Внутренний объект браузера для `setInterval` / `setTimeout`. | Главный маркер interval leak. Пока `DOMTimer` жив, callback тоже жив.                                    |
| `Window / http://localhost:63342`       | Глобальный объект страницы.                                  | Через `Window` браузер держит активные таймеры страницы.                                                 |
| `LeakyIntervalCard @...`                | Instance твоего класса.                                      | Он не очищается, потому что его держит callback интервала.                                               |
| `node :: Detached <div ...>`            | DOM-элемент удален со страницы, но остался в памяти.         | Instance `LeakyIntervalCard` держит его через поле `this.node`.                                          |
| `intervalId :: smi number`              | ID активного interval.                                       | По нему можно вызвать `clearInterval(intervalId)`.                                                       |

</td></tr></table>

</details>

<details>
<summary>Что такое Garbage Collector?</summary><br>
<table><tr><td>

**Короткий ответ**

GC автоматически находит и освобождает память недостижимых объектов. Современные движки используют несколько поколений и
инкрементальные фазы, чтобы уменьшить длинные паузы. Автоматическая очистка не защищает от логически ненужных, но
достижимых данных.

**Полный ответ**

Сборщик мусора автоматически управляет временем жизни памяти. В упрощенной модели tracing GC обходит граф сильных ссылок
от корней, отмечает достижимые объекты и может освободить остальные. Объекты, которые ссылаются только друг на друга,
могут быть собраны целиком: наличие цикла не делает их достижимыми.

![Цикл ссылок с внешним владельцем и без него](assets/gc-unreachable-cycle.png)

V8 использует несколько стратегий: короткоживущие объекты часто собираются в молодой области, долгоживущие
обрабатываются отдельно. Часть работы выполняется конкурентно, но отдельные фазы могут приостанавливать выполнение JS.
Поэтому активное выделение объектов и большой живой граф влияют на отзывчивость интерфейса.

GC не заменяет очистку ресурсов, например остановку таймера или закрытие WebSocket. Спецификация не обещает момент
физического освобождения памяти, поэтому нельзя строить бизнес-логику с расчетом на конкретную сборку.

[Описание сборщика V8](https://v8.dev/blog/trash-talk).

</td></tr></table>

</details>

<details>
<summary>Как GC понимает, что объект больше не нужен?</summary><br>
<table><tr><td>

**Короткий ответ**

Движок начинает с roots: global objects, stack frames и внутренних ссылок runtime. Затем отмечает все объекты, до
которых можно дойти по ссылкам. Неотмеченные объекты считаются недостижимыми и могут быть освобождены.

**Полный ответ**

Движок не определяет, полезен ли объект приложению. Он анализирует достижимость: есть ли путь от корня через сильные
ссылки. В алгоритме mark-and-sweep сначала отмечают живые объекты, затем освобождают память неотмеченных. Конкретные
движки дополняют это копированием, уплотнением и другими оптимизациями.

Например, если `window.cache` ссылается на массив, а тот на большой объект, объект удерживается даже после удаления
локальной переменной. Удаление записи в cache убирает один путь, но может остаться другой: замыкание обработчика или
другая коллекция.

В heap snapshot проверьте Retainers: путь удержания объясняет, почему экземпляр жив. Слабые ссылки обрабатываются особым
образом; наличие записи WeakMap не эквивалентно сильному пути от корня к ключу. Нельзя ожидать, что все недостижимые
объекты исчезнут в тот же момент.

![Обход графа ссылок при сборке мусора](assets/gc.png)

</td></tr></table>

</details>

<details>
<summary>Что такое reachability?</summary><br>
<table><tr><td>

**Короткий ответ**

Reachability — возможность добраться до значения из корневых ссылок по цепочке объектов. Пока существует такая цепочка,
GC считает объект нужным. Поэтому одна ссылка из глобального кеша может удерживать большое дерево данных.

**Полный ответ**

Объект достижим, когда среда выполнения может добраться до него из корней по цепочке сильных ссылок. Такими корнями
могут быть глобальное окружение и активные контексты вызова; хост также удерживает активные слушатели и другие ресурсы.

```ts
const cache = new Map<string, {name: string}>();
const user = {name: 'Alice'};

cache.set('current', user);
cache.delete('current');

console.log(user.name); // Alice: ссылка все еще есть
```

Этот пример удаляет путь через Map, но переменная user продолжает обращаться к объекту. Когда объект имеет два
независимых пути от корней, очистка одного пути недостаточна. При анализе утечки важно найти их все, а не просто
установить одну переменную в null.

Недостижимость означает возможность освобождения памяти, но не гарантию немедленного удаления. Слабые ссылки не
считаются обычными сильными ребрами графа, а проверять момент сборки по WeakRef некорректно.

![Цепочки ссылок от корней к объектам](assets/reachability.png)

</td></tr></table>

</details>

<details>
<summary>Почему замыкания могут удерживать память?</summary><br>
<table><tr><td>

**Короткий ответ**

Функция сохраняет доступ к переменным внешней lexical scope даже после завершения внешнего вызова. Если callback живет
долго, связанные данные тоже могут оставаться достижимыми. Следует не захватывать крупный контекст без необходимости и
удалять долгоживущие callbacks.

**Полный ответ**

Замыкание сохраняет доступ к лексическому окружению, пока функция достижима. Если callback регистрируется в долгоживущем
объекте, то необходимые ему переменные могут пережить компонент.

```ts
function subscribe(
    target: EventTarget,
    data: readonly string[],
    report: (size: number) => void,
) {
    const handler = () => report(data.length);

    target.addEventListener('change', handler);

    return () => target.removeEventListener('change', handler);
}
```

Пока target жив и listener не снят, handler удерживает доступ к data. При удалении обработчика этот путь исчезает;
другие ссылки могут еще существовать. Если callback нужно знать только количество элементов, можно заранее вычислить
число и не захватывать массив вообще.

Движки оптимизируют окружения: замыкание не обязательно удерживает каждую переменную функции. Поэтому проверяйте
реальный retaining path, а не считайте любое замыкание утечкой.

![Путь удержания данных через замыкание](assets/closure-gc.png)

</td></tr></table>

</details>

<details>
<summary>Как event listeners могут создавать memory leaks?</summary><br>
<table><tr><td>

**Короткий ответ**

Event target хранит ссылку на handler, а handler через замыкание может удерживать компонент и данные. Listener нужно
удалять тем же function reference или регистрировать с AbortSignal.

**Полный ответ**

Долгоживущий объект, например `window`, хранит зарегистрированные обработчики. Если обработчик замыкает данные
компонента, удаление его разметки не разрывает эту цепочку ссылок. При каждом повторном открытии компонента может
возникать новая подписка: растут и память, и количество вызовов на одно событие.

При регистрации и удалении должны совпасть тип события, ссылка на функцию и значение `capture`. Два одинаково написанных
стрелочных выражения создают разные функции. Удобно связать несколько подписок с одним контроллером:

```ts
function mount(target: EventTarget, update: () => void): () => void {
    const controller = new AbortController();

    target.addEventListener('resize', update, {signal: controller.signal});
    target.addEventListener('scroll', update, {signal: controller.signal});

    return () => controller.abort();
}

const target = new EventTarget();
let updates = 0;
const unmount = mount(target, () => updates++);

target.dispatchEvent(new Event('resize'));
unmount();
target.dispatchEvent(new Event('scroll'));

console.log(updates); // 1
```

При следующем монтировании нужен новый контроллер: уже отмененный сигнал не зарегистрирует новый listener. `once: true`
подходит для события, которое должно сработать однажды, но не заменяет очистку, если событие так и не наступит. Listener
на удаленном узле, который сам недостижим, не является утечкой только из-за наличия callback.

![Цепочка удержания данных обработчиком и разрыв при отмене подписок](assets/listener-lifetime.png)

См. [DOM Standard: EventTarget](https://dom.spec.whatwg.org/#interface-eventtarget).

</td></tr></table>

</details>

<details>
<summary>Почему detached DOM nodes могут быть проблемой?</summary><br>
<table><tr><td>

**Короткий ответ**

Узел удален из документа, но JavaScript-ссылка или listener продолжает удерживать его и дочернее дерево. Он не виден
пользователю, но занимает память. DevTools показывает такие узлы как detached elements и помогает найти retaining path.

**Полный ответ**

Detached node удален из дерева документа, но еще доступен из JavaScript. Это бывает нормально, например библиотека
временно хранит элемент перед повторной вставкой. Утечка возникает, когда такой элемент больше не нужен, а владелец
продолжает его удерживать.

```ts
const retained = new Set<HTMLElement>();
const card = document.createElement('div');

document.body.append(card);
retained.add(card);
card.remove();

console.log(card.isConnected, retained.size); // false 1
retained.delete(card);
```

Удаление из DOM не удаляет ссылки из коллекции. В примере card тоже остается локальной ссылкой до окончания выполнения;
GC не обязан освободить его сразу после delete. Реальный компонент должен очистить внешние listeners, таймеры, коллекции
и другие объекты, удерживающие его DOM.

В Chrome DevTools профиль Detached elements помогает найти такие узлы; снимок кучи и Retainers показывают конкретную
цепочку удержания. Сам факт появления detached element не доказывает утечку — ищите рост после повторных циклов.

![Удаленный из документа элемент может оставаться достижимым](assets/detached-example.png)

[Профили памяти Chrome](https://developer.chrome.com/docs/devtools/memory).

</td></tr></table>

</details>

<details>
<summary>Как WeakMap и WeakSet помогают с памятью?</summary><br>
<table><tr><td>

**Короткий ответ**

Они не удерживают объект-ключ от сборки мусора. Это удобно для metadata и кеша, lifetime которого должен совпадать с
lifetime объекта. Их содержимое нельзя надежно перечислять, потому что GC работает недетерминированно.

**Полный ответ**

WeakMap хранит данные, привязанные к идентичности ключа; WeakSet хранит принадлежность значения множеству. Наличие ключа
или значения множества не должно само по себе сохранять его живым. Это удобно для метаданных объекта, которые не имеют
смысла без самого объекта.

```ts
const metadata = new WeakMap<object, {visited: boolean}>();
const visited = new WeakSet<object>();
const node = {};

metadata.set(node, {visited: true});
visited.add(node);

console.log(metadata.get(node)?.visited, visited.has(node)); // true true
```

В WeakMap значение удерживается условно, пока соответствующий ключ жив; даже обратная ссылка значения на ключ не должна
превращать одну слабую запись в источник вечного удержания. Но независимая сильная ссылка на ключ, например глобальный
массив, сохранит и метаданные.

Начиная с ECMAScript 2023 допускаются также незарегистрированные символы; строки и зарегистрированные Symbol.for не
подходят. У слабых коллекций нет size и итерации по ключам. Если нужно получить все записи, ограничить объем кеша или
выполнить обязательную очистку, используйте обычную коллекцию с явной политикой.

![Различия слабых коллекций](assets/weak-map-vs-weak-set.png)

[Спецификация WeakMap и WeakSet](https://tc39.es/ecma262/2026/multipage/keyed-collections.html).

</td></tr></table>

</details>

<details>
<summary>Можно ли вручную вызвать GC в JavaScript?</summary><br>
<table><tr><td>

**Короткий ответ**

В обычном web-коде нет стандартного API для принудительного GC. Движок сам выбирает момент сборки на основе давления на
память и внутренних эвристик. Правильное решение — удалить ненужные ссылки и ресурсы, а не пытаться управлять GC.

**Полный ответ**

Стандарт JavaScript не предоставляет функции, которая гарантированно освобождает память всех ненужных объектов. Даже
WeakRef и FinalizationRegistry не обещают, что сборка произойдет к заданному моменту.

В диагностических инструментах есть специальные команды. В Chrome DevTools можно запросить сборку перед очередным
снимком кучи; Node.js с флагом `--expose-gc` предоставляет `globalThis.gc()`. Это возможности конкретной среды, а не
переносимый API для приложения.

![Сравнение одинаковых состояний после повторения сценария](assets/gc-measurement-cycle.png)

Для проверки утечки снимите исходное состояние, выполните серию одинаковых действий с очисткой, запросите сборку и
сравните количество живых экземпляров и пути удержания. Повторите серию. Если после завершения действий растет число
экземпляров, найдите владельца и исправьте очистку. Не требуйте точного возврата RSS к исходному значению: движок может
удерживать уже выделенную память для следующих операций.

Тест на обязательное срабатывание FinalizationRegistry за конкретное время будет нестабильным. Надежнее проверять явное
прекращение подписок, таймеров и других действий.

</td></tr></table>

</details>

<details>
<summary>Как устроена память в JavaScript (memory heap, memory stack)?</summary><br>
<table><tr><td>

**Короткий ответ**

Упрощенная модель состоит из call stack и heap:

**Полный ответ**

Упрощенная модель состоит из call stack и heap:

- В стеке находятся контексты вызова функций, параметры и локальные данные, необходимые текущему вызову.
- В heap динамически размещаются объекты, функции, замыкания и другие значения с произвольным временем жизни.
- Переменная с объектом фактически хранит ссылку на область памяти.

Сборщик мусора освобождает объекты, которые больше недостижимы от корней приложения. Основная идея современных сборщиков
мусора — mark and sweep.

Типичные причины утечек: забытые подписки и обработчики, бесконечно растущий кеш, таймеры, замыкания и ссылки на
удаленные DOM-узлы. В Angular для подписок можно использовать `AsyncPipe`, `toSignal()` или `takeUntilDestroyed()`.

</td></tr></table>

</details>

<details>
<summary>Что такое call-stack, task-queue (приведите примеры работы)?</summary><br>
<table><tr><td>

**Короткий ответ**

Call stack хранит активные вызовы функций. JavaScript выполняет верхний frame стека и снимает его после возврата из
функции.

**Полный ответ**

Стек вызовов хранит активные вызовы функций. Пока выполняется верхний вызов, другой обычный callback не прерывает его.
При возврате из функции соответствующая запись снимается со стека.

```ts
console.log('A');

setTimeout(() => console.log('B'), 0);
Promise.resolve().then(() => {
    console.log('C');
    queueMicrotask(() => console.log('E'));
});

console.log('D');
```

Вывод: `A D C E B`. Текущий скрипт выполняется до конца. Затем браузер опустошает очередь микрозадач, включая новые
микрозадачи, поставленные во время ее обработки. Только потом выполняется следующая задача.

В браузере существует несколько источников задач, поэтому это не единая глобальная FIFO-очередь для всех событий. Таймер
с задержкой 0 не гарантирует немедленный запуск: он только делает callback доступным для планирования после допустимой
задержки. Браузер может обновлять представление между задачами.

Длинный синхронный цикл или непрерывная цепочка микрозадач задерживает обработку ввода и отрисовку. Для тяжелой работы
следует разбивать ее на части с уступкой управления или использовать Web Worker.

[HTML Standard: event loop](https://html.spec.whatwg.org/multipage/webappapis.html#event-loops).

</td></tr></table>

</details>

<details>
<summary>Почему event loop не спасает от плохой алгоритмической сложности?</summary><br>
<table><tr><td>

**Короткий ответ**

Event loop умеет чередовать задачи, но синхронный JavaScript все равно выполняется на main thread до завершения текущей
task. Если обработчик клика сортирует, фильтрует и рендерит огромный список за сотни миллисекунд, браузер не сможет
обработать input и paint посередине этой работы.

**Полный ответ**

Планировщик не прерывает синхронную функцию между итерациями цикла. Долгий поиск на главном потоке задерживает остальные
задачи, даже если его вызвать из `async`-функции. Promise сам по себе не переносит код в другой поток.

Например, при сопоставлении заказов со справочником сотрудников можно один раз построить индекс. Если идентификаторы
сотрудников уникальны, повторный линейный поиск по всему справочнику уже не нужен:

```ts
const employees = [
    {id: 1, name: 'Анна'},
    {id: 2, name: 'Иван'},
];
const orders = [{employeeId: 2}, {employeeId: 1}, {employeeId: 3}];

const byId = new Map(employees.map((employee) => [employee.id, employee]));

console.log(orders.map((order) => byId.get(order.employeeId)?.name ?? null));
// ['Иван', 'Анна', null]
```

При `M` заказах и `N` сотрудниках последовательный поиск требует до O(M × N) сравнений. Индекс на типичной реализации
Map дает ожидаемую O(M + N) суммарную работу и O(N) дополнительной памяти. При повторяющихся ID поведение `find` и `Map`
различается: первый вернет первую запись, а Map сохранит последнюю.

Если вычислений все равно много, нужно возвращать управление браузеру между порциями. `await Promise.resolve()`
продолжит работу в микрозадаче и не обеспечит возможность обработать следующий ввод или отрисовать кадр. Для уступки
управления используют `scheduler.yield()` при наличии API либо задачу с `setTimeout`. Это улучшает отзывчивость, но не
уменьшает объем вычислений. Web Worker может убрать вычисления с главного потока. См.
[Optimize long tasks](https://web.dev/articles/optimize-long-tasks).

</td></tr></table>

</details>

<details>
<summary>Почему network latency не описывают через Big O?</summary><br>
<table><tr><td>

**Короткий ответ**

Big O описывает рост вычислительной сложности относительно размера входа. Network latency зависит от расстояния,
маршрута, TLS, состояния соединения, сервера, CDN и качества сети пользователя.

**Полный ответ**

Big O описывает рост числа операций относительно входных данных, но не измеряет миллисекунды. Даже два запроса
одинакового размера могут иметь разную задержку из-за DNS, установки соединения, TLS, ожидания ответа сервера и передачи
данных.

Если два независимых запроса занимают условные 120 и 80 мс, последовательное ожидание потребует около 200 мс, а
параллельное при отсутствии конкуренции за ресурсы — около 120 мс. Число запросов одинаковое; критический путь разный.

![Последовательное и параллельное ожидание запросов](assets/network-request-waterfall.png)

В примере задачи возвращают результат после указанной задержки, имитируя независимые запросы:

```ts
const request = (value: string, delay: number): Promise<string> =>
    new Promise((resolve) => setTimeout(() => resolve(value), delay));

const results = await Promise.all([request('A', 120), request('B', 80)]);

console.log(results); // ['A', 'B']
```

`Promise.all` сохраняет порядок входного массива, а не порядок завершения. Если второй запрос зависит от результата
первого, параллельно запустить их нельзя. В реальной сети ограниченная пропускная способность и общие ресурсы сервера
могут увеличить время параллельных запросов.

В Network panel проверяют очередь запросов и фазы загрузки, а в Performance panel — время работы основного потока.
Сетевое ожидание и CPU-bound вычисление требуют разных исправлений.

[Resource Timing](https://www.w3.org/TR/resource-timing/).

</td></tr></table>

</details>

<details>
<summary>Когда нужны pagination, streaming или virtual scroll?</summary><br>
<table><tr><td>

**Короткий ответ**

Если данных много, проблема обычно не только в загрузке, но и в памяти, вычислениях и DOM rendering. Pagination
ограничивает размер страницы данных, streaming позволяет начать обработку до полного ответа, virtual scroll рендерит
только видимую часть списка.

**Полный ответ**

Выбор зависит от того, какой ресурс является узким местом: сеть, память/обработка данных или количество элементов в DOM.
Эти техники не заменяют друг друга.

| Подход                | Что ограничивает                                         | Чего не решает автоматически              |
| --------------------- | -------------------------------------------------------- | ----------------------------------------- |
| Пагинация на сервере  | Число записей в ответе                                   | Разбор и рендеринг очень большой страницы |
| Потоковая обработка   | Ожидание полного ответа и при поэтапной обработке память | Общее число переданных записей            |
| Виртуальная прокрутка | Количество элементов в DOM                               | Размер загруженного массива               |

Например, таблица на миллион строк не должна запрашивать все строки ради просмотра первой сотни. Сервер фильтрует и
сортирует данные до пагинации. Для последовательного чтения нужен стабильный порядок; cursor-based pagination позволяет
продолжить по ключу последней записи, но переход к произвольному номеру страницы сложнее. При изменениях данных между
запросами требуется определить политику согласованности.

Если уже загружен массив, для иллюстрации виртуальной прокрутки с одинаковой высотой строк можно вычислить видимый
полуинтервал индексов:

```ts
function visibleRange(
    total: number,
    top: number,
    height: number,
    rowHeight: number,
): [number, number] {
    return [
        Math.min(total, Math.floor(top / rowHeight)),
        Math.min(total, Math.ceil((top + height) / rowHeight)),
    ];
}

console.log(visibleRange(1000, 45, 100, 20)); // [2, 8]
```

При прокрутке на 45 px видны строки с индексами 2–7; первая и последняя видны частично. В примере предполагаются
положительная высота строки, неотрицательная прокрутка и высота viewport больше нуля. Реальная виртуализация добавляет
запас видимых строк, учитывает переменную высоту, фокус и доступность; полная высота контейнера сохраняется. Для Angular
есть [CDK scrolling](https://material.angular.dev/cdk/scrolling/overview).

Streaming полезен, если формат допускает обработку порций данных, например NDJSON. Обычный `response.json()` дожидается
полного тела. Сам по себе ReadableStream не разбивает байтовые чанки на законченные JSON-записи, для этого требуется
декодирование и разделение по границам записей.

</td></tr></table>

</details>

### JavaScript performance

<details>
<summary>Как DevTools Performance panel помогает найти long tasks?</summary><br>
<table><tr><td>

**Короткий ответ**

Performance panel показывает timeline main thread: scripting, style recalculation, layout, paint, long tasks и события
input. По flame chart можно увидеть, какая функция, framework render или forced layout заняли кадр. Для Angular полезно
сопоставлять эти данные с Angular DevTools Profiler и количеством change detection cycles.

**Полный ответ**

Начинайте запись с конкретного действия: например, пользователь вводит текст в поиске, а следующая отрисовка
задерживается. В Overview выделите этот интервал, затем в Main track найдите task, внутри которого проходит обработка.
Flame chart показывает вложенность вызовов; Bottom-up помогает найти операции с большим суммарным self time, Call tree —
путь от события до этой операции.

Например, обработчик занимает 8 мс, но после него браузер выполняет 90 мс layout. Сокращение JS-функции вдвое не решит
основную задержку: проверьте forced layout, повторные DOM reads после writes, размер дерева и CSS. Для Angular можно
дополнить запись Angular DevTools Profiler, чтобы отделить стоимость проверки шаблонов от браузерного rendering.

Сравнивайте до и после на одинаковых данных, CPU/network условиях и последовательности взаимодействий. Маркер long task
— сигнал для анализа, а не указание удалить любую функцию дольше 50 мс. Подробнее:
[Chrome DevTools Performance reference](https://developer.chrome.com/docs/devtools/performance/reference).

</td></tr></table>

</details>

<details>
<summary>Как JavaScript может замедлить первый render?</summary><br>
<table><tr><td>

**Короткий ответ**

Синхронный останавливает HTML parsing, потому что может изменить документ. Большой bundle также требует download, parse,
compile и execute на main thread, конкурируя со style calculation, layout и user input.

**Полный ответ**

У обычного скрипта, встретившегося при разборе HTML, есть две потенциальные задержки: ожидание загрузки и выполнение. До
исполнения такого скрипта парсер не продолжает обрабатывать документ. Даже кешированный bundle требует времени на разбор
и исполнение JS. Скрипт, который создает разметку основного контента, может дополнительно отложить ее появление.

Для уже существующего контента и скрипта, который только добавляет поведение, подойдет внешний classic script с `defer`:

```html
<head>
    <script
        defer
        src="/app.js"
    ></script>
</head>
<body>
    <button id="save">Сохранить</button>
</body>
```

Код файла `app.js`:

```js
document.querySelector('#save').textContent = 'Готово';
```

Браузер загружает файл параллельно разбору HTML и выполняет его после окончания разбора документа. При нескольких
deferred classic scripts сохраняется порядок объявления. `async` тоже позволяет загружать параллельно, но выполнение
может начаться раньше окончания разбора и порядок не гарантирован. Для module scripts отложенное выполнение является
поведением по умолчанию, если не указан `async`.

`defer` не гарантирует, что первый кадр появится до исполнения скрипта: тяжелое выполнение по-прежнему занимает главный
поток. В DevTools разделяйте интервал загрузки ресурса в Network и вычисления в Performance. Если проблема в объеме
начального JS, помогают разделение чанков и lazy routes; если основной контент зависит от JS, рассмотрите SSR/SSG. См.
[HTML Standard: script](https://html.spec.whatwg.org/multipage/scripting.html#the-script-element).

</td></tr></table>

</details>

<details>
<summary>Что такое performance budget?</summary><br>
<table><tr><td>

**Короткий ответ**

Performance budget — заранее заданный лимит на важные показатели: bundle size, LCP, CLS, INP, TTFB, количество запросов,
вес изображений или размер CSS. Он помогает не ухудшать продукт незаметно от релиза к релизу. Хороший budget проверяется
в CI, monitoring или регулярных performance reviews, а не только вручную перед релизом.

**Полный ответ**

Performance budget — измеримый контракт команды на скорость и объем работы. Он задает конкретный сценарий, единицу
измерения, границу и способ проверки. Например, initial JavaScript + CSS не больше 240 KiB в production build; отдельно
задан целевой INP по мобильным пользователям в production.

Для собственного CI gate можно суммировать размеры именно начальных артефактов и завершать проверку с ошибкой при
превышении. Предположим, сборщик уже определил список initial chunks и передал их размеры в bytes:

```js
function withinBudget(initialChunkBytes, limitBytes) {
    return initialChunkBytes.reduce((sum, bytes) => sum + bytes, 0) <= limitBytes;
}
```

При лимите 240 KiB чанки 180 и 60 KiB проходят, а дополнительный 1 KiB нарушает budget. В реальном pipeline следует
проверять наличие и полноту списка initial chunks, не считать неизвестный размер нулевым; не смешивать raw и compressed
bytes. В Angular CLI уже есть [build budgets](https://angular.dev/tools/cli/build#configuring-size-budgets), поэтому не
нужно писать собственный gate без причины.

Budget не заменяет тест на реальном устройстве: маленький bundle может выполнять дорогое вычисление. Нарушение должно
приводить к диагностике и явному решению, а не автоматическому повышению лимита.

</td></tr></table>

</details>

<details>
<summary>Какие метрики подходят для frontend performance budget?</summary><br>
<table><tr><td>

**Короткий ответ**

Для пользовательского опыта важны LCP, CLS, INP и TTFB. Для инженерного контроля полезны bundle size, количество
JavaScript, размер CSS, вес изображений и число network requests. Набор метрик зависит от продукта: content site,
dashboard, SPA, e-commerce, docs или design system.

**Полный ответ**

Для content site важен LCP основного изображения или текста; для dashboard с таблицами — latency конкретных действий,
INP по посещениям и плавность прокрутки; для checkout — время перехода между ключевыми состояниями и стабильность
layout. CLS полезен везде, где внезапные сдвиги мешают действию.

Разделяйте показатели устройства и сборки. Bundle bytes и число initial chunks можно проверять детерминированно при
каждом PR. LCP, INP и CLS зависят от окружения и сценария; в лаборатории фиксируют условия и сравнивают повторные
запуски, в production группируют RUM данные по устройствам, страницам и версии приложения.

Среднее время не показывает, какая доля пользователей столкнулась с задержкой. Для простой иллюстрации nearest-rank p75
на непустой выборке:

```js
function percentile75(samples) {
    if (!samples.length) throw new Error('Empty sample');
    const sorted = [...samples].sort((a, b) => a - b);
    return sorted[Math.ceil(sorted.length * 0.75) - 1];
}
```

На [100, 110, 150, 1000] p75 равен 150, а среднее — 340. Один небольшой synthetic набор не дает репрезентативного RUM.
Production aggregation должна применять единый алгоритм и учитывать размер выборки, пропуски и сегменты. Целевые Core
Web Vitals сравнивают с p75 page loads, отдельно для mobile и desktop. См.
[Web Vitals](https://web.dev/articles/vitals).

</td></tr></table>

</details>

<details>
<summary>Какими инструментами измерять frontend performance?</summary><br>
<table><tr><td>

**Короткий ответ**

Для лабораторных проверок подходят Lighthouse, WebPageTest и Chrome DevTools Performance. Для реальных пользователей
нужны RUM-инструменты и Web Vitals. Важно смотреть не только локальные замеры на мощном ноутбуке, но и реальные
устройства, сеть, регионы и браузеры пользователей.

**Полный ответ**

Выбор инструмента зависит от вопроса. Network panel помогает проверить cache, priorities, TTFB и payload. Performance
panel показывает timeline, input delay, CPU work, style/layout и кадры. Lighthouse запускает стандартизированный
лабораторный сценарий и подсказывает направления оптимизации, WebPageTest помогает сравнить loading на фиксированных
профилях сети и устройств.

В production используйте RUM: например, библиотеку web-vitals для измерения Core Web Vitals и отправки агрегируемых
метрик в monitoring. Это помогает обнаружить регрессию у мобильной аудитории, даже если локальный desktop Lighthouse
зеленый. Не собирайте персональные данные вместе с метриками без отдельного основания.

Для проверки гипотезы записывайте одинаковый сценарий несколько раз, например поиск на странице с 1000 строками.
Сравните конкретный event, self time, число layout и INP; не делайте вывод по случайному одному результату или одному
aggregate score.

</td></tr></table>

</details>

<details>
<summary>Почему performance tools должны быть частью workflow?</summary><br>
<table><tr><td>

**Короткий ответ**

Если performance проверяется только перед релизом, проблемы находят слишком поздно. Лучше встроить проверки в pull
request, CI, monitoring или регулярные performance reviews. Тогда performance становится частью engineering process, а
не разовой оптимизацией после жалоб пользователей.

**Полный ответ**

Performance регрессия обычно накапливается постепенно: одна зависимость увеличила initial JS, другая добавила layout на
каждом scroll. Если проверять только перед релизом, трудно связать регрессию с конкретным изменением.

В PR pipeline проверяйте повторяемые показатели: production build, bundle budgets, отсутствие лишних initial requests в
контролируемом сценарии. Браузерные timing checks должны учитывать разброс времени, фиксировать окружение и сохранять
trace при превышении. Не превращайте шумный единичный Lighthouse score в обязательный бинарный gate без
воспроизводимости.

В monitoring после релиза сравнивайте версии по p75 LCP/INP/CLS на сопоставимых сегментах. Если ухудшился только длинный
список на слабых мобильных устройствах, trace этого сценария полезнее общей оптимизации проекта. Назначьте владельца
budget, критерий rollback и способ проверки исправления.

</td></tr></table>

</details>

<details>
<summary>Что такое Web Vitals?</summary><br>
<table><tr><td>

**Короткий ответ**

Web Vitals - пользовательские метрики качества страницы:

**Полный ответ**

Core Web Vitals оценивают три разные стороны пользовательского опыта:

- LCP — время до отображения крупнейшего подходящего элемента основного контента в viewport; хороший ориентир 2.5 с или
  меньше.
- INP — отзывчивость на взаимодействия в течение посещения, до следующего paint; хороший ориентир 200 мс или меньше.
- CLS — накопленный показатель неожиданного layout shift в наиболее неблагоприятном окне сдвигов; хороший ориентир 0.1
  или меньше.

Для оценки используют 75-й перцентиль page loads, разделяя desktop и mobile. Например, высокий LCP при хорошем INP может
указывать на медленную загрузку hero image, а хороший LCP при плохом INP — на чрезмерный CPU work уже после загрузки.
Уменьшение размера картинки не устранит второй случай автоматически.

TTFB, FCP и TBT дополняют диагностику, но не заменяют эти три Core Web Vitals. В Lighthouse одиночный navigation не
воспроизводит все пользовательские взаимодействия; TBT помогает диагностировать main-thread blocking в лаборатории, а
INP оценивается по реальным взаимодействиям. См. [официальные Web Vitals](https://web.dev/articles/vitals).

</td></tr></table>

</details>

<details>
<summary>Какие инструменты использовать для поиска performance bug?</summary><br>
<table><tr><td>

**Короткий ответ**

Для диагностики используют Chrome DevTools Performance, Network, Lighthouse, Coverage, Memory, Angular DevTools и RUM
метрики из production. Lighthouse удобен как лабораторный smoke test, но реальные LCP, CLS и INP нужно смотреть по
пользовательским данным. Performance bug лучше искать от симптома и метрики, а не по случайной оптимизации bundle.

**Полный ответ**

Начните с наблюдаемого симптома. Например, каталог открывается быстро, но фильтр зависает при вводе на телефонах.
Network покажет, задерживает ли результат HTTP-запрос; Performance trace покажет, простаивает ли main thread в ожидании
сети или занят вычислениями, layout и отрисовкой. Для долгого взаимодействия в записи отдельно изучите input delay,
обработчик и задержку до следующего кадра.

Если начальная загрузка медленная, проверьте waterfall, момент обнаружения LCP-ресурса и его загрузку. Coverage помогает
найти неиспользованные в записанном сценарии байты, но не доказывает, что код можно удалить из приложения. Для роста
памяти снимите несколько heap snapshots после повторения одного сценария; ищите путь удержания объекта, а не просто
большое количество объектов.

Сравнивайте один и тот же сценарий до и после изменения с одинаковыми условиями сети, CPU и кеша. Затем проверяйте RUM в
production по странице и группе устройств. Один улучшившийся балл Lighthouse не доказывает, что исчезли зависания
фильтра. См.
[диагностику медленных взаимодействий](https://web.dev/articles/manually-diagnose-slow-interactions-in-the-lab).

</td></tr></table>

</details>

<details>
<summary>Как уменьшить perceived load time?</summary><br>
<table><tr><td>

**Короткий ответ**

Perceived load time уменьшают ранним показом meaningful content, skeleton или стабильного placeholder, SSR/SSG, critical
CSS, приоритизацией LCP resource и отложенной загрузкой второстепенного кода. Важно не имитировать скорость спиннером, а
дать пользователю полезный первый экран и быстрый путь к интерактивности.

**Полный ответ**

Пользователь не измеряет время загрузки всего bundle: он ждет, когда увидит нужную информацию и сможет выполнить
действие. Например, в каталоге сначала покажите название, навигацию и первые карточки, а рекомендации и сложные фильтры
загрузите позже. Не скрывайте уже полученные данные за общим индикатором загрузки.

Зарезервируйте размеры изображений и skeleton, чтобы замена placeholder не сдвигала кнопки под пальцем. Если данные
кешированы, покажите их с понятным состоянием обновления, но не выдавайте старую цену за актуальную. При SSR заранее
отрисованный экран может быть виден до hydration: не обещайте доступность действия, пока оно фактически не работает.

Проверяйте отдельно LCP, CLS и задержку первого реального действия (например, добавить товар в корзину). Skeleton,
который быстро появляется, не сокращает ожидание результата; его длительное мигание или анимация могут даже ухудшить
восприятие. Приоритет - устранить блокирующую работу и раньше показать полезное содержимое.

</td></tr></table>

</details>

<details>
<summary>Чем SSR отличается от CSR?</summary><br>
<table><tr><td>

**Короткий ответ**

CSR строит интерфейс в браузере после загрузки JavaScript, а SSR отдает HTML с сервера для текущего запроса. SSR может
улучшить first paint, SEO и previews, но добавляет серверную инфраструктуру, constraints на browser-only code и риск
hydration mismatch. CSR проще для внутренних приложений, где SEO и публичный first render не критичны.

**Полный ответ**

При CSR сервер возвращает HTML-оболочку и ссылки на клиентский код. Браузер загружает, выполняет JavaScript и создает
интерфейс, при необходимости запрашивая данные. При SSR сервер создает HTML для начального запроса. Браузер может
показать разметку до выполнения клиентского bundle; hydration связывает Angular или другой framework с уже созданными
DOM-узлами, чтобы интерфейс стал интерактивным.

![Путь начального запроса при CSR, SSR и статической генерации](assets/rendering-strategies.png)

Например, публичная карточка товара получает HTML с названием и описанием от SSR, а кнопки подключаются после hydration.
Внутренний кабинет за авторизацией может использовать CSR: поисковый робот не должен видеть его данные, а сложная
серверная отрисовка не обязательно оправдана.

SSR не гарантирует быстрый LCP: долгие запросы на сервере увеличивают TTFB, а большой клиентский bundle может оставить
видимые кнопки неотзывчивыми. Для hydration первоначальное дерево должно совпадать на сервере и клиенте; случайные
значения, часовые пояса и прямое обращение к DOM требуют внимания. Не храните пользовательские данные в общем серверном
состоянии или публичном кеше. См. [стратегии рендеринга Angular](https://angular.dev/guide/ssr) и
[hydration](https://angular.dev/guide/hydration).

</td></tr></table>

</details>

<details>
<summary>Что такое static rendering?</summary><br>
<table><tr><td>

**Короткий ответ**

Static rendering, или SSG/prerender, генерирует HTML заранее на build time или по заранее известным routes. Это хорошо
для документации, маркетинговых страниц и контента, который редко меняется. Для персонализированных данных нужен CSR,
SSR, incremental regeneration или отдельная загрузка данных на клиенте.

**Полный ответ**

SSG переносит создание HTML из обработки пользовательского запроса в подготовку сайта. Для известного набора путей,
например /docs/install и /docs/config, сборка создает готовые HTML-файлы. CDN может отдавать их без выполнения
серверного кода приложения при каждом визите.

Страница документации обычно подходит для SSG: содержимое одинаковое для всех, меняется вместе с релизом, а число путей
известно. Если каталог содержит миллион товаров, генерация всех страниц увеличивает время сборки и размер артефактов.
Изменение цены не попадет в уже сгенерированный HTML без обновления страниц или отдельной загрузки данных.

Персональные настройки можно получить после старта клиентского приложения; их нельзя включать в общий статический
артефакт. SSG не исключает JavaScript и hydration. Сравните с SSR: SSR создает HTML при запросе, SSG отдает ранее
созданный HTML. Выбирайте стратегию по частоте изменений, требованиям к свежести и персонализации, а не по абсолютному
рейтингу скорости.

</td></tr></table>

</details>

<details>
<summary>Что такое main thread?</summary><br>
<table><tr><td>

**Короткий ответ**

Это поток renderer process, где выполняются JavaScript, style calculation, layout и часть paint. User input и rendering
конкурируют с application code за его время. Поэтому тяжелая синхронная работа ухудшает отзывчивость.

**Полный ответ**

Main thread renderer process выполняет JavaScript страницы и координирует обработку событий, style calculation, layout и
подготовку rendering. Некоторые стадии (например, compositing или часть rasterization) могут выполняться на других
потоках, поэтому не вся работа браузера происходит здесь.

Если synchronous handler фильтрует огромный список 120 мс, новое событие input и обновление DOM не могут своевременно
получить выполнение на main thread. Promise сам по себе не переносит вычисление в другой поток: длинная цепочка
microtasks также может задержать следующий paint.

Для DOM работы полезно уменьшить объем изменений, виртуализировать список и группировать reads/writes. Чистое CPU
вычисление можно отправить в Web Worker, но надо учитывать сериализацию, передачу данных и синхронизацию с UI.
Проверяйте trace, чтобы выяснить, какой именно поток и какая стадия являются bottleneck.

</td></tr></table>

</details>

<details>
<summary>Какие задачи конкурируют за main thread?</summary><br>
<table><tr><td>

**Короткий ответ**

Event handlers, timers, framework rendering, parsing, style/layout, часть paint и browser callbacks. Если одна задача
занимает поток надолго, input и следующий кадр ждут. Вычисления можно разбивать, откладывать или переносить в Worker.

**Полный ответ**

За время main thread конкурируют выполнение JavaScript tasks, microtasks, input handlers, callbacks timers и framework
updates, а также браузерная работа по пересчету стилей, layout и подготовке paint. Event loop дает браузеру возможности
обновлять экран между tasks, но долгий синхронный код или цепочка microtasks задерживают это.

При 60 Hz кадр приходит примерно каждые 16.7 мс, но это не значит, что приложению целиком доступны все 16.7 мс: часть
времени нужна браузеру. При 120 Hz интервал еще короче. Не путайте пропущенный кадр и long task: даже task заметно
короче 50 мс может быть причиной jank.

Пример: обработчик scroll меняет высоту строки, затем сразу читает offsetHeight, вызывая forced synchronization layout.
Вместо переноса такого DOM кода в Worker группируйте reads до writes и сокращайте количество DOM узлов. Для тяжелого
чистого расчета Worker может быть полезен, но сначала измерьте расходы передачи данных.

</td></tr></table>

</details>

<details>
<summary>Что такое long task?</summary><br>
<table><tr><td>

**Короткий ответ**

Это задача main thread длительностью более 50ms. Внутри нее браузер не может своевременно обработать input или render.
Long Tasks API и Performance panel помогают найти источник.

**Полный ответ**

Long task — задача на main thread длительностью более 50 мс. Если она занимает 120 мс, пользовательское событие,
пришедшее во время нее, может ждать завершения; часть длительности сверх 50 мс составляет 70 мс blocking time для этой
задачи.

В Performance trace видны такие задачи, их начало, вложенные callbacks и стоимость rendering. Long Tasks API можно
использовать в браузерах, поддерживающих соответствующий PerformanceObserver entry type; неподдерживаемый API не
означает отсутствие long tasks.

Чтобы уменьшить задержку, разделите независимые операции на chunks и при необходимости отдавайте управление через await
scheduler.yield() там, где API доступен. Promise.resolve() обычно только ставит continuation в microtask и не дает
полноценной возможности обработать next task или paint. Для чистых тяжелых вычислений рассмотрите Worker.

50 мс — диагностический порог, а не универсальный frame budget. Разделение tasks уменьшает blocking, но может увеличить
суммарное время за счет scheduling overhead. См. [Optimize long tasks](https://web.dev/articles/optimize-long-tasks).

</td></tr></table>

</details>

<details>
<summary>Как long task влияет на INP?</summary><br>
<table><tr><td>

**Короткий ответ**

Interaction может ждать окончания уже выполняющейся long task, а затем сам handler и render добавят задержку. INP
учитывает полную latency взаимодействия до следующего отображенного кадра. Нужно сокращать blocking time, а не только
handler выбранной кнопки.

**Полный ответ**

Latency взаимодействия складывается из input delay, processing duration его event handlers и presentation delay до
следующего отображенного кадра. Long task, начавшийся до клика, может создать большой input delay даже при быстром
handler.

Например, событие ожидает main thread 80 мс, обработчики выполняются 20 мс, а ожидание следующего paint и rendering
занимают 40 мс. Общая latency около 140 мс; измерять только 20 мс handler недостаточно. В реальном Performance trace
стадии могут включать несколько событий, составляющих interaction, поэтому пользуйтесь Event Timing/Web Vitals
measurement, а не своей суммой как заменой INP.

Сократить input delay помогает уменьшение фоновой CPU нагрузки, processing — оптимизация обработчика, presentation delay
— уменьшение DOM/layout и дорогой отрисовки. Для diagnosis смотрите именно худшие взаимодействия в RUM и trace, а не
только время загрузки стартовой страницы.

</td></tr></table>

</details>

<details>
<summary>Что такое debounce и throttle с точки зрения performance?</summary><br>
<table><tr><td>

**Короткий ответ**

Debounce запускает работу после паузы в серии событий, throttle ограничивает частоту запусков. Они уменьшают число
дорогих обработок scroll, resize или input. Неправильная задержка может ухудшить ощущение отзывчивости и accessibility.

**Полный ответ**

Debounce сбрасывает таймер при каждом новом событии и запускает действие после паузы. Throttle ограничивает частоту
запусков даже при непрерывном потоке событий. Например, при вводе поиска с задержкой 300 мс debounce сократит число
запросов; при непрерывной прокрутке throttle может обновлять индикатор каждые 100 мс, не дожидаясь остановки.

Ниже простой trailing debounce. Метод cancel нужен, когда компонент уничтожается или пользователь очищает запрос:

```js
function debounce(fn, delay) {
    let timer;

    return {
        run(...args) {
            clearTimeout(timer);
            timer = setTimeout(() => fn(...args), delay);
        },
        cancel() {
            clearTimeout(timer);
        },
    };
}
```

Отложенный запуск не отменяет уже начатый HTTP-запрос. Защищайте результат от устаревания отдельно, например
AbortController или переключением observable при каждом новом запросе. При очистке поля отмените таймер и незавершенный
запрос сразу. Для throttle заранее определите, нужны ли первый и последний вызовы интервала; иначе можно потерять
финальное положение прокрутки. Не задерживайте сам ввод текста, фокус или обновление его отображаемого значения:
ограничивайте дорогую работу, а не обратную связь пользователю.

</td></tr></table>

</details>

<details>
<summary>Что такое virtualization списков?</summary><br>
<table><tr><td>

**Короткий ответ**

Virtualization рендерит только видимую часть большого списка и небольшой buffer. DOM остается компактным, уменьшая
layout, paint и memory usage. Нужно корректно поддержать высоты, прокрутку, focus и screen readers.

**Полный ответ**

Виртуальный список сохраняет scroll area полной высоты, но создает DOM только для диапазона видимых строк плюс overscan.
Например, у 10000 строк высотой по 40 px и viewport 400 px видны около 10 строк; остальные данные могут оставаться в
памяти, не требуя DOM для каждой записи.

Для фиксированной высоты и валидного scrollTop диапазон [start,end) можно рассчитать так:

```js
function visibleRange(count, scrollTop, viewport, rowHeight, overscan = 2) {
    const start = Math.max(0, Math.floor(scrollTop / rowHeight) - overscan);
    const end = Math.min(count, Math.ceil((scrollTop + viewport) / rowHeight) + overscan);
    return {start, end};
}
```

При count=10000, scrollTop=200, viewport=400, rowHeight=40 результат {start: 3, end: 17}. Near end overscan должен
ограничиваться count. Реальный алгоритм поддерживает также измерение динамической высоты, scroll offsets, пустой список
и изменение набора данных.

Важно хранить selection, draft, autosave по stable item id вне recycled row view. Иначе уход строки из viewport
уничтожит ее state или перенесет значения на соседнюю строку. Фокус, screen-reader semantics и переход к item требуют
отдельной проверки. Для Angular рассмотрите CDK Virtual Scroll вместо самописного renderer.

</td></tr></table>

</details>

<details>
<summary>Когда нужна виртуализация?</summary><br>
<table><tr><td>

**Короткий ответ**

Когда сотни или тысячи сложных строк заметно замедляют initial render и scrolling. Для короткого списка она добавляет
лишнюю сложность. Решение принимают после измерения DOM size и frame performance.

**Полный ответ**

Нужна, когда измерения показывают, что DOM size, style/layout, создание view и память растут с количеством отображаемых
строк. Сравните initial render и scroll с 100, 1000 и 10000 записей на реальном устройстве; количество элементов само по
себе не является универсальным порогом.

Если основной bottleneck — HTTP загрузка 10000 записей, virtualization ограничивает DOM, но не уменьшает network payload
или стоимость фильтрации всех записей. В таком случае используйте server pagination, incremental loading или отдельную
оптимизацию вычислений. Можно сочетать pagination и виртуализацию, не смешивая их задачи.

Trade-off: переменные высоты, sticky rows, keyboard navigation, scroll restoration, поиск в списке и редактирование
offscreen rows становятся сложнее. Для короткого списка rendering целиком обычно проще. Проверьте два сценария: ввод в
строку сохраняется после scroll туда-обратно; изменение фильтра или набора данных устанавливает согласованную позицию
согласно UX контракту.

</td></tr></table>

</details>

<details>
<summary>Чем Lighthouse отличается от реальных пользовательских метрик?</summary><br>
<table><tr><td>

**Короткий ответ**

Lighthouse выполняет воспроизводимый лабораторный запуск с заданным устройством и сетью. RUM показывает реальных
пользователей, устройства, кеши и взаимодействия, включая распределение Core Web Vitals. Для диагностики нужны оба
источника.

**Полный ответ**

Лабораторный Lighthouse navigation run измеряет одну загрузку в заданном окружении. Это полезно, чтобы воспроизвести
регрессию до релиза и исследовать конкретный waterfall или main-thread trace. RUM собирает измерения по реальным
посещениям, сетям, устройствам и действиям пользователей; сравнивать следует сопоставимые аудитории.

Предположим, что из 100 посещений 70 имеют LCP 1,4 с, а 30 - 4,2 с. Локальный прогон с LCP 1,4 с скрывает проблему
медленной группы. Для этого упрощенного набора 75-й перцентиль равен 4,2 с, поэтому хорошего среднего или единичного
результата недостаточно. В production сегментируйте метрики по типу страницы, устройствам и версии приложения.

Один navigation run не измеряет взаимодействия за всю сессию. TBT помогает обнаружить блокировку main thread при
загрузке, но не заменяет полевой INP. CLS в реальном визите может возникнуть позже, например при раскрытии фильтров.
Ищите различия в условиях вместо попытки сделать лабораторную оценку равной полевой. См.
[различия лабораторных и полевых данных](https://web.dev/articles/lab-and-field-data-differences).

</td></tr></table>

</details>

<details>
<summary>Как искать memory leak в frontend-приложении?</summary><br>
<table><tr><td>

**Короткий ответ**

Сначала воспроизводят сценарий роста памяти: навигация туда-обратно, открытие и закрытие modal, длинный список, polling.
Затем сравнивают heap snapshots, смотрят retained objects и allocation timeline.

**Полный ответ**

Сначала зафиксируйте контрольный сценарий: после загрузки страницы открыть и закрыть диалог десять раз, дождаться
завершения запросов и сборки мусора. Повторите тот же цикл и сравните снимки кучи. В Comparison ищите экземпляры, число
которых растет пропорционально числу повторов. В Retainers проследите цепочку до долгоживущего владельца, а не только до
удаленного DOM-узла.

Например, обработчик старого диалога продолжает получать события от общего объекта. Это можно проверить без ожидания GC:

```ts
const source = new EventTarget();
let calls = 0;

function mount(): () => void {
    const controller = new AbortController();

    source.addEventListener('change', () => calls++, {signal: controller.signal});

    return () => controller.abort();
}

for (let i = 0; i < 10; i++) {
    mount()();
}

source.dispatchEvent(new Event('change'));
console.log(calls); // 0
```

Если убрать вызов функции очистки после каждого открытия, событие вызовет десять старых обработчиков. Такой тест
проверяет жизненный цикл, но не доказывает, сколько байтов освободила сборка мусора.

![Сравнение повторных циклов открытия и закрытия](assets/memory-retention-cycles.png)

В снимках кучи shallow size — размер самого объекта, retained size — оценка памяти, которая могла бы освободиться вместе
с ним при исчезновении удерживающего пути. Небольшой обработчик может удерживать большой граф данных. Проверяйте также
ресурсы вне JS-кучи: например, использованный blob URL нужно освобождать через `URL.revokeObjectURL()`, когда
потребитель закончил с ним работать.

В Angular проверяйте время жизни подписок и сервисов; в React — cleanup эффекта. Ограниченный кеш может расти до заранее
известной границы, поэтому устойчивое плато отличается от неограниченного роста при одинаковом сценарии.

[Диагностика памяти в Chrome DevTools](https://developer.chrome.com/docs/devtools/memory-problems).

</td></tr></table>

</details>

<details>
<summary>Как построить performance budget для frontend?</summary><br>
<table><tr><td>

**Короткий ответ**

Performance budget фиксирует допустимые границы до релиза: размер initial JS/CSS, количество requests, LCP, INP, CLS,
время hydration, memory на ключевом flow. Бюджет должен быть связан с реальными устройствами и рынком продукта, а не
только с локальной машиной разработчика.

**Полный ответ**

Сначала выбирают сценарий пользователя и базовую конфигурацию: например, первый вход в каталог на мобильном устройстве с
холодным кешем. Измеряют существующую сборку, устанавливают лимиты в конкретных единицах и проверяют их автоматически.

- В CI: объем начальных JS/CSS в байтах, отдельно от lazy chunks; сравнивать один и тот же способ сжатия.
- В лаборатории: фиксированные устройство, сеть и сценарий; несколько запусков вместо одного удачного измерения.
- В production: p75 LCP, INP и CLS по посещениям, с разделением по устройствам и достаточным объемом выборки.

Например, критерии PR и production могут различаться. Следующий пример показывает проверку уже рассчитанного размера
сборки, а не заменяет анализатор сборщика:

```ts
function withinInitialBudget(bytes: number, limitKiB: number): boolean {
    return Number.isSafeInteger(bytes) && bytes >= 0 && bytes <= limitKiB * 1024;
}

console.log(withinInitialBudget(180 * 1024, 180)); // true
console.log(withinInitialBudget(180 * 1024 + 1, 180)); // false
```

В Angular CLI для таких проверок используют [budgets](https://angular.dev/tools/cli/build#configuring-size-budgets).
Порог CI не гарантирует соблюдение пользовательских метрик. При росте INP без роста bundle size следует проверить долгие
задачи и обработчики событий, а не увеличивать лимит JS. Если метрика выходит за пределы, локализуют изменение и решают,
оптимизировать его или явно пересогласовать порог.

[Web Vitals](https://web.dev/articles/vitals).

</td></tr></table>

</details>

### JavaScript interview questions

<details>
<summary>Что такое event delegation?</summary><br>
<table><tr><td>

**Короткий ответ**

Event delegation — это прием, при котором обработчик события ставят на общего родителя, а не на каждый дочерний элемент.
Событие всплывает вверх по DOM, а обработчик определяет исходный элемент через event.target. Это уменьшает число
listeners и удобно для динамических списков; в Angular template bindings обычно скрывают детали, но понимание DOM events
помогает писать directives и интеграции.

**Полный ответ**

Один listener на контейнере обрабатывает события подходящих потомков. При добавлении новых элементов в список не нужно
регистрировать новый listener. Для вложенной иконки внутри кнопки `event.target` может быть самой иконкой, поэтому ищут
ближайшую кнопку, а не читают dataset непосредственно с target.

```js
const list = document.createElement('div');
list.innerHTML = '<button data-id="7"><span>Выбрать</span></button>';
document.body.append(list);

list.addEventListener('click', (event) => {
    const button =
        event.target instanceof Element ? event.target.closest('button[data-id]') : null;

    if (!button || !list.contains(button)) {
        return;
    }

    console.log(button.dataset.id);
});

list.querySelector('span').click(); // 7
```

Проверка `contains` ограничивает поиск своим контейнером: `closest` может найти и предка контейнера. Если внутри
размещен отдельный виджет со своими действиями, дополнительно проверяют владельца найденной кнопки.

Bubbling должен быть доступен для выбранного события. `focus` не всплывает, но `focusin` всплывает; можно также слушать
`focus` в capture phase. Через Shadow DOM обычный target может быть перенаправлен на host, поэтому не считайте
внутренние элементы чужого компонента частью публичного контракта.

</td></tr></table>

</details>

<details>
<summary>Как работает prototypal inheritance?</summary><br>
<table><tr><td>

**Короткий ответ**

Объект имеет internal prototype, по которому JavaScript ищет свойство, если его нет на самом объекте. Этот поиск идет по
prototype chain до null. class в JavaScript — синтаксис поверх prototype model, а не отдельная модель наследования.

**Полный ответ**

Обычный объект сначала проверяет собственное свойство. Если его нет, операция чтения продолжает поиск по внутреннему
`[[Prototype]]`, пока не встретит свойство или `null`. При вызове унаследованного метода получателем остается исходный
объект, а не прототип.

```js
const defaults = {role: 'reader'};
const user = Object.create(defaults);

console.log(user.role, Object.hasOwn(user, 'role')); // reader false
user.role = 'admin';
console.log(user.role, defaults.role); // admin reader
delete user.role;
console.log(user.role); // reader
```

![Поиск user.role: переход к прототипу defaults при отсутствии собственного свойства](assets/prototype-property-lookup.png)

Присваивание в примере создает собственное свойство и скрывает унаследованное. У accessor с setter или у неизменяемого
свойства поведение иное: простое правило создания собственного свойства не универсально. Не стоит менять прототипы
встроенных объектов: это влияет на чужой код в том же realm.

Отличайте `Object.getPrototypeOf(instance)` от свойства `Constructor.prototype`: второе используется при создании
экземпляров через `new`, первое показывает фактический прототип объекта.

</td></tr></table>

</details>

<details>
<summary>Что такое closure и когда она полезна?</summary><br>
<table><tr><td>

**Короткий ответ**

Closure возникает, когда функция сохраняет доступ к переменным внешней lexical scope после завершения внешней функции.
Она полезна для callbacks, factories, инкапсуляции состояния и partial application. Нужно помнить, что closure
удерживает ссылки на значения и может продлить их жизнь в памяти.

**Полный ответ**

Функция сохраняет доступ к лексическим привязкам из окружения, в котором была создана. Это не снимок их значений: если
привязка изменится, замыкание прочитает новое значение.

```js
function counter() {
    let count = 0;

    return () => ++count;
}

const first = counter();
const second = counter();

console.log(first(), first(), second()); // 1 2 1
```

![Два вызова counter создают независимые окружения с отдельными count](assets/closure-independent-counters.png)

Каждый вызов фабрики создает отдельное окружение, поэтому счетчики независимы. Замыкание удобно для обработчика,
которому нужен локальный контекст, без глобальной переменной и без публичного mutable state.

Если callback сохраняется в долгоживущем listener или таймере, он может удерживать доступный ему объект. Освобождайте
подписки и слушатели, когда владелец больше не нужен. Само замыкание не означает утечку: важна достижимость захваченных
данных.

</td></tr></table>

</details>

<details>
<summary>Что такое hoisting?</summary><br>
<table><tr><td>

**Короткий ответ**

Hoisting — поведение, при котором declarations обрабатываются до выполнения кода в scope. Function declarations доступны
до объявления, var создается со значением undefined, а let, const и class находятся в temporal dead zone до строки
объявления. Поэтому порядок кода все равно важен для читаемости и корректности.

**Полный ответ**

До исполнения statements движок создает привязки объявлений для соответствующего scope. Function declaration в обычной
функции сразу инициализируется объектом функции, `var` получает `undefined`, а lexical declarations `let` и `const`
существуют, но не инициализированы до выполнения объявления.

```js
function example() {
    console.log(read()); // ready
    console.log(value); // undefined
    try {
        console.log(label);
    } catch (error) {
        console.log(error.name); // ReferenceError
    }
    function read() {
        return 'ready';
    }

    var value = 42;
    const label = 'done';
}

example();
```

Temporal dead zone распространяется и на `typeof label` до объявления, поэтому это не способ безопасно проверить такую
переменную. После объявления `let value;` значение уже равно `undefined`.

Hoisting не переносит исходные строки и не поднимает присваивания. На практике держите инициализацию рядом с
использованием, а функции объявляйте так, чтобы читатель видел поток выполнения.

</td></tr></table>

</details>

<details>
<summary>Что такое type coercion?</summary><br>
<table><tr><td>

**Короткий ответ**

Type coercion — неявное или явное преобразование значения к другому типу. JavaScript делает это в арифметике,
сравнениях, string concatenation и boolean context. Неявные правила бывают неожиданными, поэтому в application code
лучше явно преобразовывать данные на границах.

**Полный ответ**

Преобразование типа при выполнении операции зависит от самой операции. Например, бинарный `+` сначала получает
примитивные значения операндов. Если один из них строка, выполняется конкатенация; иначе используется числовая операция.
Условие `if` преобразует значение к логическому типу, а не к числу.

```js
console.log('5' + 1); // '51'
console.log('5' - 1); // 4
console.log(Boolean('false')); // true
console.log(Number('')); // 0
```

Непустая строка считается истинной независимо от ее текста. При чтении поля формы сначала проверьте пустую строку, потом
преобразуйте число и проверьте `Number.isFinite()`: иначе отсутствующее значение может превратиться в ноль, а ошибочный
ввод — в `NaN`. Типизация TypeScript сама по себе не проверяет данные, пришедшие во время выполнения.

[Абстрактные операции ECMAScript](https://tc39.es/ecma262/2026/multipage/abstract-operations.html).

</td></tr></table>

</details>

<details>
<summary>Что такое event bubbling?</summary><br>
<table><tr><td>

**Короткий ответ**

Bubbling — фаза события, когда оно идет от target вверх по ancestors до document/window. На этом основан event
delegation. Обработчик должен проверять event.target, event.currentTarget и границы контейнера, чтобы не обработать
чужой элемент.

**Полный ответ**

После обработки целевого элемента событие с `bubbles: true` идет по event path к предкам. В каждом listener значение
`currentTarget` меняется, а `target` для обычного light DOM остается исходным объектом.

```js
const parent = document.createElement('div');
const child = document.createElement('button');
parent.append(child);
document.body.append(parent);

child.addEventListener('demo', () => console.log('child'));
parent.addEventListener('demo', () => console.log('parent'));

child.dispatchEvent(new Event('demo', {bubbles: true})); // child parent
child.dispatchEvent(new Event('demo')); // child
```

По умолчанию произвольный `new Event(...)` не всплывает. Synthetic events надо создавать с нужными параметрами, иначе
тест обработчика на контейнере проверит не тот сценарий.

Bubbling не означает, что любое событие обязательно дойдет до document: listener может остановить распространение,
элемент может быть вне документа, а Shadow DOM ограничивает путь событий с `composed: false`. В UI лучше ограничивать
делегирование ближайшим осмысленным контейнером, а не переносить все listeners на document.

</td></tr></table>

</details>

<details>
<summary>Что такое event capturing?</summary><br>
<table><tr><td>

**Короткий ответ**

Capturing — фаза события до target, когда событие идет сверху вниз от window/document к целевому элементу. Обработчик
подключают через {capture: true}. Этот режим используют реже, например для инфраструктурного перехвата или сложных UI,
где порядок bubbling недостаточен.

**Полный ответ**

До listener целевого элемента DOM dispatch проходит по предкам от внешнего к внутреннему. Capture listener регистрируют
через `{capture: true}`. На target capture listeners также вызываются, но их `eventPhase` уже `AT_TARGET`, а не
`CAPTURING_PHASE`.

```js
const parent = document.createElement('div');
const child = document.createElement('button');
parent.append(child);
document.body.append(parent);

parent.addEventListener('demo', (event) => console.log('capture', event.eventPhase), {
    capture: true,
});
child.addEventListener('demo', (event) => console.log('target', event.eventPhase));
parent.addEventListener('demo', (event) => console.log('bubble', event.eventPhase));

child.dispatchEvent(new Event('demo', {bubbles: true}));
// capture 1, target 2, bubble 3
child.dispatchEvent(new Event('demo'));
// capture 1, target 2
```

![Порядок фаз DOM: capture на parent, target на child, затем bubble на parent; без bubbles последней фазы нет](assets/dom-event-phases.png)

Флаг `bubbles: false` отключает обход предков после target, но не capture. Это полезно, например, для регистрации фокуса
на потомках без отдельного listener для каждого поля.

Не используйте capture ради изменения порядка без объяснения инварианта: остановка распространения на предке может
лишить целевой компонент события. Для удаления listener передавайте тот же callback и значение capture.

</td></tr></table>

</details>

<details>
<summary>Что такое strict mode?</summary><br>
<table><tr><td>

**Короткий ответ**

Strict mode включает более строгие правила JavaScript: запрещает часть неявных globals, меняет this в обычном вызове на
undefined, делает некоторые ошибки явными и блокирует устаревшие конструкции. ES modules и class body работают в strict
mode автоматически. Минус обычно только в том, что старый небрежный код начинает падать раньше.

**Полный ответ**

Strict mode меняет семантику кода, а не включает оптимизацию по требованию. Директива `'use strict'` располагается в
начале script или function body; ES modules и тела классов уже строгие.

```js
function readReceiver() {
    'use strict';

    return this;
}

console.log(readReceiver()); // undefined
const config = Object.freeze({enabled: true});

try {
    config.enabled = false;
} catch (error) {
    console.log(error.name); // TypeError
}
```

В строгом коде запись в неизменяемое свойство бросает исключение вместо тихого игнорирования. Присваивание
несуществующей необъявленной переменной бросает `ReferenceError`; некоторые конструкции, например `with`, запрещены
синтаксически. Не путайте это с `tsconfig.strict`: настройки TypeScript проверяют типы при сборке, strict mode задает
поведение JavaScript во время исполнения.

При миграции старого script на ES module проверьте неявные globals и вызовы функций без объекта. Ошибки, незаметные
раньше, могут стать видимыми.

</td></tr></table>

</details>

<details>
<summary>Что такое mutable и immutable objects?</summary><br>
<table><tr><td>

**Короткий ответ**

Mutable object можно изменить на месте, сохранив ту же ссылку. Immutable-подход создает новое значение при изменении. В
Angular immutability помогает predictable state, signals, OnPush/change detection и простое сравнение предыдущего и
нового состояния.

**Полный ответ**

Мутация меняет существующий объект. Все переменные, содержащие ссылку на него, увидят новое состояние. При обновлении
без мутации создаем новый объект только по изменившимся веткам: неизменившиеся части можно разделять между версиями.

```js
const previous = {profile: {name: 'Анна'}, active: true};
const next = {...previous, profile: {...previous.profile, name: 'Ирина'}};

console.assert(previous.profile.name === 'Анна');
console.assert(previous !== next && previous.profile !== next.profile);
```

![Ссылки на объект при мутации и создании новой версии](assets/object-identity-updates.png)

Оператор spread копирует только один уровень. Если заменить лишь внешний объект и мутировать вложенный, старое состояние
тоже изменится. В Angular сигнал по умолчанию сравнивает значения через `Object.is`: передача той же ссылки после
мутации не уведомит потребителей об изменении. Новая ссылка помогает реактивному обновлению, но глубокое копирование
всего дерева при каждом действии избыточно.

См. [документацию Angular Signals](https://angular.dev/guide/signals#signal-equality-functions).

</td></tr></table>

</details>

<details>
<summary>Что такое higher-order function?</summary><br>
<table><tr><td>

**Короткий ответ**

Higher-order function принимает функцию как аргумент или возвращает функцию. Примеры: map, filter, middleware,
decorators и factories. Такой подход позволяет отделять общий алгоритм от конкретного действия, но чрезмерная
вложенность ухудшает читаемость.

**Полный ответ**

Higher-order function работает с функциями как со значениями. Она может передавать вызовы дальше, возвращать новый
callback и связывать общую операцию с конкретным поведением.

```js
function retryOnce(run) {
    return async () => {
        try {
            return await run();
        } catch {
            return run();
        }
    };
}

let attempts = 0;
const load = retryOnce(async () => {
    if (++attempts === 1) {
        throw new Error('Temporary error');
    }

    return 'ok';
});

console.log(await load(), attempts); // ok 2
```

Обертка не знает, откуда приходят данные, и отвечает только за повтор. Здесь первый `await` важен: без него rejected
Promise не попадет в `catch`. Повтор любой ошибки только ради примера допустим для безопасной операции; реальный запрос
требует классификации ошибки, ограничения повторов и учета идемпотентности.

Сравнивайте с прямой функцией: абстракция полезна, если централизует устойчивое правило, а не прячет один простой вызов
за цепочкой оберток.

</td></tr></table>

</details>

<details>
<summary>Что такое destructuring?</summary><br>
<table><tr><td>

**Короткий ответ**

Destructuring извлекает значения из массива или объекта в переменные по структуре. Он удобен для параметров функции, DTO
mapping и работы с tuples. Важно помнить про defaults и то, что destructuring не делает deep clone.

**Полный ответ**

Деструктуризация объекта читает свойства по именам, а массива — значения из итератора по порядку. Можно переименовать
переменную, задать значение по умолчанию и собрать оставшиеся свойства в новый объект.

```ts
const dto = {name: 'Max', role: null, settings: {theme: 'light'}};
const {name: userName, role = 'user', ...rest} = dto;
rest.settings.theme = 'dark';

console.log(userName, role, dto.settings.theme); // Max null dark
```

Значение по умолчанию срабатывает только для `undefined`, включая отсутствующее свойство. Для `null` оно не сработает:
если оба значения означают отсутствие данных, используйте `??`. Остаток `...rest` копирует собственные перечислимые
свойства, но вложенные объекты остаются общими. Это важно при преобразовании DTO в состояние формы.

При деструктуризации параметра функции можно задать значение по умолчанию всему объекту. Однако если передать `null`
вместо объекта, возникнет ошибка. Слишком глубокие вложенные шаблоны лучше заменить отдельными именованными шагами.

[Спецификация ECMAScript: BindingInitialization](https://tc39.es/ecma262/#sec-runtime-semantics-bindinginitialization).

</td></tr></table>

</details>

<details>
<summary>Что такое template literal?</summary><br>
<table><tr><td>

**Короткий ответ**

Template literal — строка в backticks с interpolation через ${...} и поддержкой многострочного текста. Он удобен для
сборки человекочитаемых строк, но не должен использоваться для небезопасной вставки HTML или SQL без escaping. Tagged
templates позволяют библиотекам контролировать обработку частей строки.

**Полный ответ**

Шаблонный литерал вычисляет выражения в `${...}` слева направо и собирает строку. Переносы внутри backticks сохраняются.
Tagged template работает иначе: функция-тег получает массив статических частей и отдельные значения выражений. Ей не
обязательно возвращать строку.

```js
function parts(strings, ...values) {
    return {strings: [...strings], values};
}

const name = 'Max';
console.log(`Hello, ${name}!`); // Hello, Max!
console.log(parts`Hello, ${name}!`); // {strings: ['Hello, ', '!'], values: ['Max']}
console.log(parts`${1}${2}`); // {strings: ['', '', ''], values: [1, 2]}
```

Раздельная передача частей позволяет, например, библиотеке SQL сформировать запрос с параметрами, а библиотеке UI
отдельно обработать текст и значения. Сам синтаксис тега не обеспечивает никакой защиты: это обязанность конкретной
функции. Не вставляйте произвольные значения в HTML или SQL как готовую строку. Для текстового DOM-узла используйте
`textContent`, для данных SQL — параметры драйвера.

[Спецификация шаблонных литералов](https://tc39.es/ecma262/2026/#sec-template-literals).

</td></tr></table>

</details>

<details>
<summary>Что такое currying?</summary><br>
<table><tr><td>

**Короткий ответ**

Currying превращает функцию от нескольких аргументов в цепочку функций по одному аргументу. Это удобно для частичного
применения, factories и композиции. В обычном application code его стоит использовать там, где он реально делает вызовы
понятнее, а не ради функционального стиля.

**Полный ответ**

Currying представляет функцию с несколькими параметрами как последовательность функций, каждая из которых принимает один
аргумент. Partial application фиксирует часть аргументов исходной функции; эти понятия связаны, но не эквивалентны.

```js
const format = (currency) => (amount) => `${amount} ${currency}`;
const formatRub = format('RUB');

console.log([10, 20].map(formatRub)); // ['10 RUB', '20 RUB']
```

Первый вызов связывает валюту, а следующий принимает сумму. Так можно один раз настроить преобразование для списка и
переиспользовать его в разных местах.

Не путайте currying с обязательным использованием `bind`: обычный частично примененный callback тоже может принимать
несколько оставшихся аргументов. Если значения всегда приходят одновременно, функция `format(currency, amount)` обычно
проще. Польза цепочки появляется при реальном разделении этапов настройки и вызова.

</td></tr></table>

</details>

<details>
<summary>Что такое Promise?</summary><br>
<table><tr><td>

**Короткий ответ**

Promise представляет будущий результат asynchronous operation: pending, fulfilled или rejected. Он позволяет строить
цепочки через then, обрабатывать ошибки через catch и писать последовательный async-код через async/await. Promise не
отменяет операцию сам по себе; для fetch используют AbortController.

**Полный ответ**

Promise хранит состояние результата: `pending`, `fulfilled` или `rejected`. Последние два состояния необратимы
(settled). Вызов конструктора запускает executor синхронно, но реакции `then` выполняются асинхронно.

```js
const events = [];
const promise = new Promise((resolve, reject) => {
    events.push('executor');
    resolve('готово');
    reject(new Error('поздно'));
});

promise.then((value) => events.push(value));
events.push('после конструктора');
await promise;
console.log(events); // ['executor', 'после конструктора', 'готово']
```

Вызов `resolve(otherPromise)` связывает результат с другим promise: внешний уже resolved, но может оставаться pending до
завершения внутреннего. Поэтому resolved и fulfilled не всегда синонимы. Повторные вызовы resolve/reject не меняют
выбранный результат.

Promise не представляет поток значений и не останавливает саму работу. Для отменяемого fetch передают `signal` от
AbortController; для нескольких значений нужен другой контракт, например AsyncIterable.

</td></tr></table>

</details>

<details>
<summary>Зачем команде нужны JavaScript principles?</summary><br>
<table><tr><td>

**Короткий ответ**

JavaScript principles фиксируют базовые договоренности: как писать modules, работать с async code, обрабатывать ошибки,
именовать функции, избегать side effects и организовывать shared utilities. Это уменьшает хаос в больших проектах и
делает поведение кода предсказуемым для review, testing и production debugging.

**Полный ответ**

Договоренности нужны вокруг поведения, которое трудно проверять на каждом review вручную. Например, функция должна либо
возвращать результат, либо сообщать об ошибке; функция загрузки данных не должна иногда возвращать undefined, а иногда
бросать исключение для одного и того же сбоя. Тогда вызывающий код может одинаково отобразить состояние ошибки и
выполнить повторную попытку.

Для асинхронных операций договоритесь, кто отменяет запрос, когда экран закрывается, и кто освобождает ресурсы. Для
данных определите границы, где проверяется вход из сети, а где уже можно полагаться на проверенный контракт. Для
shared-кода укажите допустимые направления зависимостей, чтобы бизнес-правила не начали импортировать UI.

То, что однозначно проверяется автоматически (форматирование, запрещенные импорты, часть правил типов), переносите в
линтер, компилятор или тест. Не запрещайте все side effects: отправка запроса или изменение DOM необходимы, но их
удобнее локализовать. Правило имеет смысл, если предотвращает конкретную ошибку, а не диктует вкус автора.

</td></tr></table>

</details>

<details>
<summary>Когда проекту нужны polyfills или shims?</summary><br>
<table><tr><td>

**Короткий ответ**

Polyfills нужны, когда приложение использует JavaScript-возможность или Web API, которых нет в целевых браузерах. Их
список должен зависеть от browser support policy и реальной аналитики, а не добавляться на всякий случай. Лишние
polyfills увеличивают bundle size и могут ухудшать startup performance.

**Полный ответ**

Polyfill реализует отсутствующий API с максимально близким к стандарту поведением, часто через библиотеку, а shim может
предоставлять адаптер с более узкой семантикой. Это отличается от трансформации синтаксиса: компиляция новой конструкции
в старый JavaScript не добавляет отсутствующий Web API автоматически.

Например, приложению нужно читать последний элемент обычного массива. Для этого частного случая достаточно локального
fallback без изменения `Array.prototype`.

```js
function last(items) {
    return typeof items.at === 'function' ? items.at(-1) : items[items.length - 1];
}

console.log(last([10, 20])); // 20
console.log(last([])); // undefined
```

Это не полная реализация `Array.prototype.at`: у API есть правила индексов, array-like объектов и преобразований. Если
библиотека обещает стандартный API, используйте проверенный polyfill и тестируйте соответствие, а не выдавайте частный
helper за полноценную замену.

Решайте по списку поддерживаемых браузеров, данным об аудитории и критичности сценария. Для CSS можно выбрать
progressive enhancement, для API с разрешениями или аппаратной поддержкой полная эмуляция часто невозможна. Проверяйте и
основной путь, и fallback.

</td></tr></table>

</details>

<details>
<summary>Почему third-party scripts нужно контролировать?</summary><br>
<table><tr><td>

**Короткий ответ**

Third-party scripts влияют на performance, security, privacy и стабильность приложения. Analytics, maps, chats, A/B
tools и widgets часто грузятся вне основного lifecycle приложения. Их нужно инвентаризировать, ограничивать, мониторить
и по возможности загружать лениво или после согласия пользователя.

**Полный ответ**

Скрипт внешней аналитики, чата или карты может скачать дополнительные ресурсы, занять main thread и изменять DOM. Даже
при async или defer загрузка и выполнение имеют стоимость. Например, если чат нужен только по нажатию кнопки, покажите
собственную кнопку и подключите SDK после действия пользователя; если загрузка не удалась, оставьте основной сценарий
страницы доступным.

Для обычных внешних classic scripts async разрешает выполнение по готовности ресурса, поэтому порядок не гарантирован;
defer откладывает выполнение до окончания разбора HTML и сохраняет порядок таких скриптов. Ни один атрибут не
гарантирует, что скрипт не будет мешать интерактивности. См.
[загрузку стороннего JavaScript](https://web.dev/articles/optimizing-content-efficiency-loading-third-party-javascript).

Ведите список поставщиков, целей и времени подключения; измеряйте их сетевой и CPU вклад сравнением трассировки с
отключенным конкретным ресурсом. CSP ограничивает допустимые источники, а SRI проверяет содержимое фиксированной версии
ресурса; ни одна мера не делает разрешенный сторонний код автоматически безопасным. Не передавайте персональные данные
без соответствующего разрешения; отказ в согласии, таймаут поставщика и блокировка скрипта не должны ломать основной
flow.

</td></tr></table>

</details>

<details>
<summary>Зачем команде договариваться о JavaScript commenting?</summary><br>
<table><tr><td>

**Короткий ответ**

Комментарии должны объяснять причину решения, ограничение, invariant или важный edge case, а не очевидный синтаксис.
Если код требует много комментариев, возможно, его стоит упростить. Для публичных API, shared utilities и сложной
бизнес-логики полезны JSDoc или TSDoc, если они поддерживаются командным workflow.

**Полный ответ**

Комментарий особенно полезен, когда корректное решение выглядит странным на первый взгляд. Например, наивное сравнение
двух дат по UTC может сменить календарный день пользователя; рядом с преобразованием стоит объяснить, в какой часовой
зоне определяется бизнес-день и почему.

```js
// API хранит дату рождения как календарную дату, а не момент времени.
// Не преобразуем ее через Date и UTC.
const birthdayLabel = (isoDate) => isoDate.split('-').reverse().join('.');

console.log(birthdayLabel('2000-02-29')); // 29.02.2000
```

Этот пример предполагает уже проверенную строку формата YYYY-MM-DD. Если формат или контракт меняется, нужно обновить и
комментарий, и тест. Комментарий к очевидному `return value` добавляет шум, а утверждение, которое можно проверить
машинно, лучше закрепить тестом. Для публичных функций JSDoc может описать единицы измерения, ошибки и допустимые
значения; не дублируйте в комментарии каждый очевидный тип TypeScript.

</td></tr></table>

</details>

<details>
<summary>Что значит следовать JavaScript patterns?</summary><br>
<table><tr><td>

**Короткий ответ**

Это значит использовать узнаваемые подходы к организации кода: modules, factories, observers, adapters, dependency
injection, immutable updates и другие patterns. Pattern полезен, когда упрощает понимание и расширение кода. Если он
добавляет только церемонию и не решает реальную проблему, maintainability ухудшается.

**Полный ответ**

Подход выбирают по изменению, которого ожидают. Например, UI загружает данные из HTTP в production и из памяти в тестах.
Вместо глобального сервиса, вызывающего fetch внутри каждой функции, можно передать функцию получения данных как
зависимость:

```js
function createLoadName(loadUser) {
    return async (id) => {
        const user = await loadUser(id);

        return user.name;
    };
}

const loadName = createLoadName(async (id) => ({id, name: 'Ada'}));

console.log(await loadName(7)); // Ada
```

Это простая dependency injection без контейнера. Код получения имени не зависит от транспорта, поэтому его можно
проверить без сети. Adapter уместен, если несколько внешних источников имеют разные контракты, а бизнес-функции должны
получать один и тот же формат.

Если реализация одна, не меняется и не требует изоляции, слои фабрик и абстракций могут усложнить чтение. Аналогично
Observer нужен, когда несколько независимых потребителей подписываются на изменения; для одного прямого действия
достаточно вызова функции. На интервью назовите конкретную проблему, механизм и стоимость паттерна, а не список названий
из GoF.

</td></tr></table>

</details>

<details>
<summary>Как работает <code>this</code> в JavaScript?</summary><br>
<table><tr><td>

**Короткий ответ**

this определяется способом вызова функции: как method, через call/apply/bind, через new или как обычная функция. В
strict mode обычный вызов дает undefined, а не global object. Для Angular это важно, когда class method передают
callback без привязки контекста.

**Полный ответ**

У обычной функции `this` определяется способом вызова. В выражении `obj.method()` получателем будет `obj`; сохранение
метода в переменную теряет эту связь. `call` и `apply` передают получателя для одного вызова, `bind` создает связанный
callback.

```js
'use strict';

const service = {
    id: 7,
    read() {
        return this?.id;
    },
};

const read = service.read;

console.log(service.read(), read(), read.call({id: 9})); // 7 undefined 9
const bound = read.bind(service);
console.log(bound()); // 7
```

![Значение this и результат у вызовов метода, извлеченной функции, call и bind](assets/this-call-receiver.png)

В JavaScript функция не привязана к объекту, из которого однажды была прочитана. Это проявляется при передаче метода
класса в `setTimeout`, event listener или компоненту. Используйте `bind` один раз либо callback `() => service.read()`;
если нужно снять listener, сохраните именно установленную функцию.

Стрелочные функции наследуют `this` внешнего окружения, а вызов через `new` имеет отдельную семантику построения
объекта.

</td></tr></table>

</details>

<details>
<summary>Как arrow function меняет поведение <code>this</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Arrow function не имеет собственного this, arguments и prototype; она лексически берет this из внешней области. Это
удобно для callbacks, где нужно сохранить context, но плохо подходит для prototype methods и constructors. В class
fields arrow methods создаются на instance, а не на prototype.

**Полный ответ**

Стрелочная функция не создает собственной привязки `this`, а берет ее из внешнего окружения. Поэтому она удобна для
вложенного callback внутри метода; `call`, `apply` и `bind` не могут подменить ее лексический `this`.

```js
const model = {
    id: 7,
    callback() {
        return () => this.id;
    },
};

const read = model.callback();
console.log(read.call({id: 9})); // 7
```

Если заменить внутреннюю стрелку на обычную функцию `function () { return this.id; }`, тот же вызов через `call`
вернет 9. Это показывает разницу не только на уровне синтаксиса.

Не используйте стрелку как объектный метод, если ожидаете динамического получателя из `obj.method()`: literal объекта не
задает собственный `this`. Стрелки также не являются конструкторами и не имеют собственного `arguments`; для аргументов
удобно использовать rest parameters.

</td></tr></table>

</details>

<details>
<summary>Чем <code>null</code>, <code>undefined</code> и undeclared variable отличаются?</summary><br>
<table><tr><td>

**Короткий ответ**

undefined означает, что значение не было задано или свойство отсутствует. null обычно явно выражает пустое значение.
Undeclared variable вообще не объявлена в доступной области; чтение такой переменной вызывает ReferenceError, кроме
безопасной проверки через typeof.

**Полный ответ**

Переменная может существовать со значением `undefined`, а может вообще не иметь объявления в доступной области. `null` —
отдельное значение, часто используемое для явно отсутствующего результата.

```js
const empty = undefined;
const user = {name: null};

console.log(typeof empty); // 'undefined'
console.log(typeof user.name); // 'object': историческая особенность
console.log(typeof missingVariable); // 'undefined'
```

Чтение missingVariable без typeof вызовет ReferenceError. Но typeof не спасает от временной мертвой зоны: если в той же
области есть более позднее объявление `let` или `const`, обращение до его инициализации также вызывает ReferenceError.

При обновлении DTO различайте отсутствие поля и явно переданный null: например, JSON.stringify пропускает свойство
объекта со значением undefined, но сохраняет null. Для проверки наличия собственного поля используйте Object.hasOwn, а
не только сравнение значения.

</td></tr></table>

</details>

<details>
<summary>Какие способы итерации по массивам и объектам есть в JavaScript?</summary><br>
<table><tr><td>

**Короткий ответ**

Для массивов используют for, for...of, forEach, map, filter, reduce, some, every, find и другие методы. Для объектов
часто применяют Object.keys, Object.values, Object.entries или for...in с проверкой own properties. Выбор должен
выражать намерение: преобразование, поиск, проверку или побочный эффект.

**Полный ответ**

Для поиска используйте `find` (первый подходящий элемент), для проверки — `some` или `every`: они прекращают обход, как
только результат определен. `filter` формирует все подходящие элементы, а `reduce` сводит их к одному значению. Если
нужен `break`, `continue` или последовательный `await`, удобен `for...of`.

```js
const rows = [
    {id: 1, active: false},
    {id: 2, active: true},
    {id: 3, active: true},
];
const visited = [];
const first = rows.find((row) => {
    visited.push(row.id);

    return row.active;
});

console.log(first.id, visited); // 2 [1, 2]
console.log(rows.filter((row) => row.active).length); // 2
```

`for...of` обходит значения iterable, а `for...in` — перечислимые строковые ключи, в том числе унаследованные. У массива
последний вариант может захватить дополнительные свойства вместо ожидаемого списка значений. У обычного объекта
используйте `Object.entries`, если нужны собственные перечислимые строковые ключи и их значения; для символов и
неперечислимых свойств есть `Reflect.ownKeys`.

При обходе с изменением массива учитывайте разницу: большинство методов массива запоминают исходную длину, а итератор
массива при очередном шаге читает текущую. Удаление и сдвиг элементов во время обхода способны пропустить следующие
записи. Для фильтрации обычно безопаснее собрать новый массив.

</td></tr></table>

</details>

<details>
<summary>Чем <code>forEach()</code> отличается от <code>map()</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

forEach() выполняет callback ради побочного эффекта и возвращает undefined. map() возвращает новый массив той же длины с
результатами преобразования. Если результат не используется, map() обычно выбран неправильно.

**Полный ответ**

Оба метода передают callback значение, индекс и исходный массив; `map` сохраняет результат callback, `forEach`
игнорирует его. Для обычного массива оба пропускают отсутствующие индексы, а результат `map` сохраняет пустые позиции.
Ни один метод не ожидает Promise, который вернул callback.

```js
const load = async (id) => id * 10;
const values = [];

await [1, 2].forEach(async (id) => {
    const value = await load(id);
    await Promise.resolve();
    values.push(value);
});
console.log(values.length); // 0: обработчики еще выполняются

const result = await Promise.all([1, 2].map(load));
console.log(result); // [10, 20]
```

![Почему forEach не ожидает завершения асинхронных обработчиков, а Promise.all ожидает результаты map](assets/array-async-iteration.png)

`await forEach(...)` ожидает только возвращенное `undefined`, а не завершение операций. Для параллельной загрузки
используйте `Promise.all(items.map(load))`, если допустим запуск всех операций сразу. Для последовательных запросов
выбирайте `for...of` с `await`; для большого списка ограничивайте число одновременных запросов. `Promise.all`
отклоняется при первой ошибке, но уже запущенные операции автоматически не отменяет.

[Алгоритмы методов массива в ECMAScript](https://tc39.es/ecma262/multipage/indexed-collections.html#sec-array.prototype.foreach).

</td></tr></table>

</details>

<details>
<summary>Когда использовать anonymous function?</summary><br>
<table><tr><td>

**Короткий ответ**

Anonymous function уместна для короткого одноразового callback, когда имя не добавляет смысла. Для сложной логики,
recursion, stack traces и тестирования лучше именованная функция. В review хороший критерий простой: понятно ли действие
из окружающего кода без отдельного имени.

**Полный ответ**

Короткий callback, который используют только один раз, удобно оставить рядом с операцией. Например,
`users.filter((user) => user.active)` понятен без дополнительной переменной. Длинную проверку с бизнес-условиями лучше
назвать `isEligibleForBonus`, чтобы повторно использовать ее и тестировать отдельно.

Для обработчика, который нужно снять, важна не столько запись имени, сколько identity функции.

```js
const target = new EventTarget();
let calls = 0;

const onChange = () => calls++;

target.addEventListener('change', onChange);
target.removeEventListener('change', () => calls++);
target.dispatchEvent(new Event('change'));

console.log(calls); // 1

target.removeEventListener('change', onChange);
target.dispatchEvent(new Event('change'));

console.log(calls); // 1
```

Новый callback с тем же телом является другим объектом. Для снятия нужен исходный callback и тот же capture-флаг;
альтернатива - передать AbortSignal при регистрации и отменить его при уничтожении компонента. Даже у выражения без
явного имени движок может вывести свойство name из присваивания. Arrow function также имеет лексический this, поэтому не
заменяйте ею обычную функцию только ради короткой записи.

</td></tr></table>

</details>

<details>
<summary>Что происходит при вызове функции с <code>new</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

new создает новый объект, связывает его prototype с Constructor.prototype, вызывает функцию с this, указывающим на новый
объект, и возвращает этот объект, если constructor явно не вернул другой объект. Вызов constructor без new может сломать
this или вернуть обычный результат функции.

**Полный ответ**

Для обычной constructable функции `new Constructor(...args)` создает объект с прототипом из `Constructor.prototype` (при
неподходящем значении используется стандартный прототип), вызывает функцию с этим объектом как `this` и возвращает его,
если конструктор не вернул другой объект явно.

```js
function User(name) {
    this.name = name;
}

User.prototype.greet = function () {
    return this.name;
};

const user = new User('Alex');

console.log(user.greet(), Object.getPrototypeOf(user) === User.prototype); // Alex true
function Override() {
    return {custom: true};
}

console.log(new Override().custom); // true
```

Возвращенный primitive для обычного конструктора игнорируется, а объект заменяет созданный экземпляр. У производного
класса есть дополнительные правила `super()` и инициализации `this`.

Не любая функция поддерживает `new`: стрелочные функции и методы из object literal не являются конструкторами. Если
нужен только результат без прототипного поведения, обычная factory function может быть проще.

</td></tr></table>

</details>

<details>
<summary>Чем function declaration отличается от function expression?</summary><br>
<table><tr><td>

**Короткий ответ**

Function declaration поднимается целиком и доступна до места объявления. Function expression создается во время
выполнения выражения; если она присвоена const или let, доступ до объявления попадает в temporal dead zone. Named
function expression улучшает stack traces.

**Полный ответ**

Function declaration объявляет имя функции в соответствующем scope и при входе в этот scope уже инициализируется
объектом функции. Function expression создает функцию только при вычислении expression; доступность переменной зависит
от объявления, которому присваивается результат.

```js
console.log(declared()); // ok
function declared() {
    return 'ok';
}

const read = function named() {
    return typeof named; // function
};

console.log(read(), typeof named); // function undefined
```

Имя `named` в named function expression доступно внутри функции, например для рекурсии и читаемого stack trace, но не
создается во внешнем scope. Вызов переменной `const read` до ее инициализации вызовет `ReferenceError`, а `var read` до
присваивания идет через `undefined`.

Declarations удобны для именованных операций модуля; expressions и стрелки подходят для callback, фабрик и
конфигурируемых функций. Выбор зависит от чтения и семантики вызова, а не от обещанной производительности.

</td></tr></table>

</details>

<details>
<summary>Чем feature detection отличается от проверки user agent?</summary><br>
<table><tr><td>

**Короткий ответ**

Feature detection проверяет наличие нужной возможности, например через CSS.supports() или 'IntersectionObserver' in
window. User agent sniffing пытается угадать браузер по строке и часто ломается из-за spoofing, версий и embedded
webviews. Проверка возможности обычно надежнее и лучше сочетается с progressive enhancement.

**Полный ответ**

Feature detection спрашивает о конкретном контракте, который требуется коду. User-agent string описывает браузер
косвенно: она может быть сокращена, переопределена, не отражать включенные возможности embedded webview.

```js
function layoutMode(css) {
    return css?.supports('display', 'grid') ? 'grid' : 'stack';
}

console.log(layoutMode(globalThis.CSS)); // grid в браузере с CSS Grid
console.log(layoutMode(undefined)); // stack
```

Для чистого CSS чаще достаточно `@supports (display: grid)`, а JS-проверка нужна, если от результата зависит код. Само
наличие API не гарантирует, что поддерживается нужный режим, доступно permission или операция успешно выполнится.
Проверяйте характерные параметры и обрабатывайте ошибки конкретного вызова.

Для прогрессивного улучшения сначала оставьте рабочий базовый сценарий, затем ветку с новой возможностью. UA-специфичный
обход оправдан для подтвержденного дефекта конкретной версии, когда корректный feature test невозможен; ограничьте его
область и срок жизни.

</td></tr></table>

</details>

<details>
<summary>Почему <code>==</code> может быть опасен?</summary><br>
<table><tr><td>

**Короткий ответ**

== сравнивает значения после неявного преобразования типов, что дает неожиданные результаты вроде '' == 0 и false == 0.
=== сравнивает без такого приведения и обычно безопаснее. Исключения должны быть осознанными и локальными, например
проверка value == null для null или undefined.

**Полный ответ**

Нестрогое равенство использует конкретный алгоритм преобразования, а не универсальное преобразование обоих значений к
одному типу. При сравнении строки с числом строка преобразуется в число; логическое значение преобразуется в 0 или 1.
Два объекта сравниваются по идентичности.

```js
console.log('' == 0); // true
console.log(false == 0); // true
console.log('0' == false); // true
console.log(null == undefined); // true
console.log(null == 0); // false
```

Например, проверка введенного идентификатора через `input == 0` принимает пустую строку. Лучше проверить формат и тип на
границе, затем сравнить через `===`. Для чисел нужно помнить, что `NaN === NaN` ложно; Number.isNaN проверяет именно
NaN, без преобразования. Выражение value == null удобно для null и undefined (в браузере есть историческое исключение
document.all).

[Алгоритмы равенства ECMAScript](https://tc39.es/ecma262/2026/multipage/abstract-operations.html).

</td></tr></table>

</details>

<details>
<summary>Чем HTML attribute отличается от DOM property?</summary><br>
<table><tr><td>

**Короткий ответ**

Attribute — текстовое значение в HTML-разметке, а DOM property — свойство объекта в памяти браузера. Некоторые значения
отражаются друг в друга, но не всегда одинаково: input.value меняется при вводе, а attribute value остается начальным. В
Angular property binding [value] обычно работает с DOM property, а attribute binding [attr.aria-label] пишет attribute.

**Полный ответ**

Content attribute хранится в DOM как часть разметки и доступен через `getAttribute` и `setAttribute`. IDL property
предоставляет JS-интерфейс элемента: иногда он отражает атрибут с преобразованием типа, иногда хранит независимое
текущее состояние.

```js
const form = document.createElement('form');
form.innerHTML = '<input value="initial">';
const input = form.querySelector('input');

input.value = 'edited';
console.log(input.getAttribute('value'), input.value); // initial edited
input.setAttribute('value', 'default');
console.log(input.defaultValue, input.value); // default edited
form.reset();
console.log(input.value); // default
```

У text input значение атрибута задает default value, а изменение property устанавливает dirty value flag; последующее
изменение атрибута не перезаписывает значение пользователя. С другой стороны, boolean attribute `disabled`
интерпретируется по наличию: `disabled="false"` все равно означает disabled. Для доступного элемента удалите атрибут или
присвойте `element.disabled = false`.

В Angular `[value]` у нативного input меняет property, а `[attr.aria-label]` меняет атрибут. Для программной проверки
значения формы читайте property или значение form model, а не начальный HTML.

</td></tr></table>

</details>

<details>
<summary>Почему не стоит расширять built-in prototypes?</summary><br>
<table><tr><td>

**Короткий ответ**

Добавление методов в Array.prototype или Object.prototype может конфликтовать с будущими стандартами, библиотеками и
чужим кодом. Такие изменения глобальны и трудны для диагностики. Лучше использовать обычные функции, modules или
локальные wrappers.

**Полный ответ**

Прототип встроенного объекта разделяют все его экземпляры. Добавленный туда метод становится доступен массивам из той же
области исполнения, включая массивы сторонних библиотек. Проблема не только в конфликте имен: свойство, созданное
простым присваиванием, обычно перечисляемое, поэтому оно попадет в `for...in`.

Безопасный вариант: обычная функция с явной зависимостью от входных данных.

```js
const first = (items) => items[0];

console.assert(first([10, 20]) === 10);
console.assert(first([]) === undefined);
console.assert(!Object.hasOwn(Array.prototype, 'first'));
```

Если нужна поддержка стандартизованного метода в старом браузере, применяют проверенный polyfill с проверкой наличия
метода и правильными дескрипторами. Это отдельное решение о совместимости, а не повод добавлять проектные функции в
глобальные прототипы.

</td></tr></table>

</details>

<details>
<summary>Какие плюсы и минусы у языков, которые компилируются в JavaScript?</summary><br>
<table><tr><td>

**Короткий ответ**

TypeScript, Elm, ClojureScript и другие языки могут дать типы, иные модели архитектуры и tooling. Цена — build step,
source maps, зависимость от компилятора и необходимость понимать итоговый JavaScript при debugging. Для Angular
TypeScript является стандартным выбором, но runtime-поведение все равно определяется JavaScript и браузером.

**Полный ответ**

TypeScript добавляет проверку типов перед выполнением, Elm предлагает другую модель построения интерфейса, а
ClojureScript привносит Lisp и функциональные структуры данных. У разных языков отличаются типизация, модель runtime,
зависимости и стоимость интеграции с JavaScript. Их нельзя оценивать только по синтаксису.

TypeScript, например, позволяет обнаружить часть ошибок при сборке, но не превращает тип в проверку данных с сервера.

```ts
const dto = JSON.parse('{"amount":"100"}') as {amount: number};

console.log(dto.amount + 1); // "1001"
```

Утверждение типа удаляется, строка остается строкой. На внешней границе нужны runtime-валидация или явное
преобразование, а source maps помогут связать ошибку итогового JavaScript с исходником. См.
[TypeScript Handbook о приведении типов](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#type-assertions).

При выборе языка для нового проекта проверяйте доступ к браузерным API и библиотекам, размер результирующего кода, время
сборки, отладку и возможность поддержки без автора исходного решения. Частичная миграция существующего кода часто
дешевле полной смены языка. Даже если компилятор гарантирует типовую корректность, бизнес-ошибки, доступность интерфейса
и сетевые сбои требуют тестов.

</td></tr></table>

</details>

<details>
<summary>Какие плюсы и минусы у immutability?</summary><br>
<table><tr><td>

**Короткий ответ**

Плюсы: проще reasoning, undo/redo, memoization, change detection и тестирование. Минусы: дополнительные allocations,
копирование больших структур и необходимость дисциплины при вложенных обновлениях. На практике immutable updates часто
сочетают с нормализованными данными и точечным controlled mutation внутри локального алгоритма.

**Полный ответ**

При неизменяемом обновлении создается новая версия данных, а старая сохраняет прежнее состояние. Это позволяет
сравнивать ссылки при memoization и использовать старую версию для отмены. Не требуется копировать все дерево:
достаточно заменить объекты по пути к измененному полю.

```js
const before = {user: {name: 'Max'}, settings: {dark: true}};
const after = {...before, user: {...before.user, name: 'Alex'}};

console.log(before.user.name, after.user.name); // Max Alex
console.log(before.settings === after.settings); // true
console.log(before.user === after.user); // false
```

Поверхностная копия без замены вложенного объекта не защищает исходное состояние. `const` запрещает переприсвоение
переменной, но не мутации объекта; `Object.freeze` действует поверхностно. Для коллекций с тысячами элементов
многократное копирование целого массива при каждой вставке может оказаться дороже локального `push` в новом, еще не
опубликованном массиве.

В UI удобнее строить новую версию только при фактическом изменении и сохранять ссылки на неизмененные ветви. Данные не
должны изменяться за спиной кода, который использует ссылочное сравнение.

</td></tr></table>

</details>

<details>
<summary>Чем synchronous и asynchronous functions отличаются?</summary><br>
<table><tr><td>

**Короткий ответ**

Synchronous function выполняется до завершения в текущей task и блокирует следующий код. Asynchronous function планирует
продолжение через Promise, callback, timer, event или stream, позволяя event loop выполнять другие задачи. Асинхронность
не означает parallelism: CPU-heavy работа все равно может блокировать main thread.

**Полный ответ**

Обычная синхронная функция возвращает значение или бросает исключение непосредственно вызывающему коду. Функция с
`async` всегда возвращает promise: синхронная часть ее тела выполняется сразу, а продолжение после `await` выполняется
позже, даже если ожидаемое значение уже доступно.

```js
const events = [];

async function run() {
    events.push('до await');
    await 1;
    events.push('после await');
    return 42;
}

const result = run();
events.push('вызывающий код');
console.log(events); // ['до await', 'вызывающий код']
console.log(await result); // 42
console.log(events); // ['до await', 'вызывающий код', 'после await']
```

Исключение внутри async-функции становится rejection возвращенного promise. Обычный try/catch вокруг вызова без await
его не перехватит.

Асинхронность сама по себе не распределяет CPU: долгий цикл до первого await все равно блокирует основной поток. Для
тяжелых вычислений используют Worker и передачу данных или разбивают работу на отдельные задачи, чтобы оставить браузеру
время на ввод и отрисовку.

</td></tr></table>

</details>

<details>
<summary>Можно ли изменить объект, объявленный через <code>const</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

const запрещает переназначить binding, но не делает объект immutable. Свойства объекта или элементы массива можно
изменить, если сам объект не заморожен и property descriptors позволяют запись. Для защиты используют Object.freeze,
readonly types в TypeScript и дисциплину immutable updates.

**Полный ответ**

Объявление `const` создает привязку, которую нельзя переназначить. Сам объект остается изменяемым, а несколько привязок
могут указывать на один объект. `Object.freeze` запрещает добавлять и удалять собственные свойства и делает собственные
свойства-данные незаписываемыми, но не замораживает вложенные объекты.

```js
const settings = {theme: {dark: false}};
Object.freeze(settings);

settings.theme.dark = true;
console.assert(settings.theme.dark === true);
console.assert(Object.isFrozen(settings));
console.assert(!Object.isFrozen(settings.theme));
```

В строгом режиме запись в замороженное собственное свойство-данные вызовет `TypeError`, в нестрогом может быть
проигнорирована. `readonly` в TypeScript проверяется компилятором и сам по себе не меняет дескрипторы JS-объекта. Для
предсказуемого состояния важно учитывать вложенные ссылки, а не только объявление переменной.

См.
[Object.freeze в спецификации ECMAScript](https://tc39.es/ecma262/multipage/fundamental-objects.html#sec-object.freeze).

</td></tr></table>

</details>

<details>
<summary>Чем ES6 class отличается от ES5 constructor function?</summary><br>
<table><tr><td>

**Короткий ответ**

ES6 class дает более строгий и читаемый синтаксис для constructor, prototype methods, inheritance, super, static
members. Методы экземпляра, объявленные в теле класса, находятся на prototype. Class нельзя вызвать без new, а class
body всегда strict mode.

**Полный ответ**

Оба способа создают экземпляры с прототипом. `new Counter()` использует `Counter.prototype`, а методы, объявленные на
прототипе, не копируются в каждый экземпляр. У класса тело выполняется в строгом режиме; методы класса неперечисляемые,
вызов конструктора без `new` запрещен. Объявление класса нельзя использовать до инициализации.

```js
class Counter {
    inc() {
        return 1;
    }
}

function LegacyCounter() {}
LegacyCounter.prototype.inc = function () {
    return 1;
};

console.assert(new Counter().inc === Counter.prototype.inc);
console.assert(new LegacyCounter().inc === LegacyCounter.prototype.inc);
console.assert(!Object.keys(Counter.prototype).includes('inc'));
console.assert(Object.keys(LegacyCounter.prototype).includes('inc'));
```

У функции-конструктора аналог наследования реализуется через цепочку прототипов и вызов родителя, а класс использует
`extends` и `super` с собственными правилами инициализации. Поля экземпляра и синтаксис приватных полей `#name`
появились позже ES2015. Поэтому класс нельзя полностью свести к присваиванию методов на прототип.

См.
[Class Definitions в ECMAScript](https://tc39.es/ecma262/multipage/ecmascript-language-functions-and-classes.html#sec-class-definitions).

</td></tr></table>

</details>

<details>
<summary>Чем spread отличается от rest?</summary><br>
<table><tr><td>

**Короткий ответ**

Spread раскладывает iterable или свойства объекта в месте вызова или создания значения: fn(...args), [...items]. Rest
собирает оставшиеся аргументы или свойства в одну переменную: function fn(...args) или const {id, ...rest}. Одинаковый
синтаксис ... означает противоположные направления данных в зависимости от контекста.

**Полный ответ**

В вызове функции и литерале массива spread потребляет iterable. В объектном литерале spread копирует собственные
перечислимые свойства, включая символы: прототип и дескрипторы исходного объекта не копируются. Rest работает в обратном
направлении: параметры после явно перечисленных аргументов собираются в массив, а остаток при деструктуризации объекта —
в новый объект.

```js
const sum = (...numbers) => numbers.reduce((a, b) => a + b, 0);
const args = new Set([2, 3]);

console.log(sum(...args)); // 5
const {id, ...payload} = {id: 1, name: 'Max', active: true};
console.log(id, payload); // 1 {name: 'Max', active: true}
const original = {user: {name: 'Max'}};
const copy = {...original};
console.log(copy.user === original.user); // true
```

Объект не обязан быть iterable: `{...obj}` может работать, хотя `[...obj]` бросит TypeError. Spread не создает глубокую
копию, поэтому вложенные объекты могут остаться общими. В параметрах функции rest должен быть последним. Не передавайте
огромный массив через `fn(...items)`: реализация ограничивает число аргументов, для агрегирования лучше использовать
перебор.

</td></tr></table>

</details>

<details>
<summary>Как делить код между файлами?</summary><br>
<table><tr><td>

**Короткий ответ**

В modern JavaScript используют ES modules: export и import. Module scope не загрязняет global object, а bundler может
делать tree shaking и code splitting. В Angular это основа lazy routes, standalone components и разделения feature code.

**Полный ответ**

ES modules создают отдельную область видимости. Имена ниже доступны через импорт, а переменная внутри модуля, которую не
экспортировали, остается его внутренней деталью. Импортируемая привязка указывает на экспортирующий модуль, поэтому
изменяемый экспорт не является снимком значения.

```js
// counter.js
export let count = 0;
export const increment = () => count++;

// app.js
import {count, increment} from './counter.js';

increment();
console.log(count); // 1
```

Размещайте связанный код рядом с feature, например форму, валидацию и запросы оформления заказа. Делитесь общими
функциями только после появления реального повторного использования; shared-код не должен зависеть от конкретной
страницы. См. [Angular Style Guide](https://angular.dev/style-guide).

![Направление зависимостей между функциональными модулями и общим кодом](assets/module-dependencies.png)

Циклический импорт допустим синтаксически, но верхнеуровневое чтение еще не инициализированной переменной из цикла может
привести к ReferenceError. Вынесите независимый контракт в третий модуль или устраните зависимость. Tree shaking и code
splitting зависят от сборщика и side effects: сам факт использования export не гарантирует удаление кода или загрузку
отдельного chunk. Динамический import позволяет отложить загрузку, но добавляет асинхронную границу и возможность сбоя
загрузки.

</td></tr></table>

</details>

<details>
<summary>Для чего нужны static class members?</summary><br>
<table><tr><td>

**Короткий ответ**

Static members принадлежат class constructor, а не instance. Их используют для factories, constants, cache, utility
methods и metadata, которая относится к типу в целом. Важно не превращать static state в скрытое глобальное состояние,
которое мешает тестам и SSR.

**Полный ответ**

Статический метод относится к конструктору, обычный метод класса — к его прототипу. При вызове через экземпляр поиск
свойства идет по цепочке прототипов экземпляра, а не по статическим свойствам конструктора.

```js
class Price {
    constructor(amount) {
        this.amount = amount;
    }

    static free() {
        return new Price(0);
    }
}

const price = Price.free();
console.assert(price.amount === 0);
console.assert(typeof Price.free === 'function');
console.assert(price.free === undefined);
```

Статическая фабрика уместна, когда несколько способов создания экземпляра принадлежат одному типу. Но изменяемый
статический кэш общий для всех экземпляров конструктора в этой области исполнения. В SSR он может сохранить данные между
запросами, а в тестах — между сценариями. Для состояния с отдельным жизненным циклом лучше передать зависимость или
создать отдельный экземпляр сервиса.

</td></tr></table>

</details>

<details>
<summary>Чем <code>while</code> отличается от <code>do while</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

while проверяет условие перед первой итерацией, поэтому тело может не выполниться ни разу. do while выполняет тело
сначала и проверяет условие после, значит минимум одна итерация будет всегда. В прикладном коде важно явно показать exit
condition, чтобы цикл не стал бесконечным.

**Полный ответ**

Выбор определяется моментом проверки: `while` подходит для обработки только существующих элементов, а `do while` — для
операции, которая нужна хотя бы один раз независимо от начального условия. Например, первый запрос страницы должен
состояться до проверки полученного курсора.

```js
const pages = {start: {next: 'second'}, second: {next: null}};
let cursor = 'start';
let requests = 0;

do {
    const page = pages[cursor];
    requests++;
    cursor = page.next;
} while (cursor !== null);

console.log(requests); // 2
```

Если начальное условие ложно, обычный `while` не выполняет тело. В цикле с постусловием оно выполнится один раз, поэтому
нельзя использовать его для чтения первого элемента заведомо пустого списка. Для реальной пагинации проверяйте повтор
курсора или устанавливайте предел числа страниц: неисправный сервер может бесконечно возвращать тот же курсор. `break`
завершает оба вида цикла без следующей проверки условия.

</td></tr></table>

</details>

<details>
<summary>Чем <code>event.target</code> отличается от <code>event.currentTarget</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

event.target — исходный элемент, на котором произошло событие. event.currentTarget — элемент, чей обработчик выполняется
сейчас. При bubbling и event delegation эти значения часто разные.

**Полный ответ**

`target` описывает цель события с учетом retargeting, а `currentTarget` обозначает EventTarget, listener которого
выполняется в этот момент. В делегировании target помогает найти действие, currentTarget определяет границы слушателя.

```js
const parent = document.createElement('button');
parent.innerHTML = '<span>Открыть</span>';
document.body.append(parent);

parent.addEventListener('click', (event) => {
    console.log(event.target.tagName, event.currentTarget.tagName); // SPAN BUTTON
});
const event = new MouseEvent('click', {bubbles: true});
parent.firstElementChild.dispatchEvent(event);
console.log(event.currentTarget); // null
```

![Клик по span: target указывает на span, currentTarget на button с обработчиком](assets/event-target-current-target.png)

Если обработчик продолжится после `await`, dispatch к этому моменту может завершиться и currentTarget станет null.
Сохраните нужную ссылку внутри синхронной части listener и проверьте тип объекта.

Снаружи shadow root target может быть host, хотя событие возникло на вложенном элементе. Для анализа открытой shadow
tree существует `composedPath()`, но closed shadow root скрывает внутренние узлы от внешнего слушателя. Не
привязывайтесь к закрытой структуре чужого компонента.

</td></tr></table>

</details>

<details>
<summary>Чем <code>preventDefault()</code> отличается от <code>stopPropagation()</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

preventDefault() отменяет browser default action, например отправку формы или переход по ссылке. stopPropagation()
останавливает дальнейшее распространение события по DOM. Эти методы решают разные задачи и не должны использоваться
автоматически в каждом обработчике.

**Полный ответ**

`preventDefault()` устанавливает canceled flag для cancelable event, если listener не passive. Он не меняет traversal
event path. `stopPropagation()` прекращает переход к следующим объектам пути, но не отменяет действие браузера и не
блокирует остальные listeners на текущем объекте. `stopImmediatePropagation()` также останавливает последующие listeners
на этом объекте.

```js
const container = document.createElement('div');
const button = document.createElement('button');
container.append(button);
document.body.append(container);
container.addEventListener('demo', () => console.log('container'));
button.addEventListener('demo', (event) => {
    event.preventDefault();
});
console.log(button.dispatchEvent(new Event('demo', {bubbles: true, cancelable: true})));
// container, false

button.addEventListener('stop', (event) => event.stopPropagation());
button.addEventListener('stop', () => console.log('second'));
container.addEventListener('stop', () => console.log('container'));
console.log(button.dispatchEvent(new Event('stop', {bubbles: true, cancelable: true})));
// second, true
```

![Сравнение отмены действия и остановки распространения: вызов container и результат dispatchEvent](assets/event-cancel-vs-propagation.png)

Возвращаемое значение `dispatchEvent` показывает, отменено ли событие, но synthetic event сам по себе не обязан
запускать browser default action. Для формы проверяйте `submit` и реальный переход или отправку, а не только вызов
функции.

У passive listener вызов preventDefault не отменяет событие. Если нужно предотвратить scroll gesture, сперва рассмотрите
декларативный CSS `touch-action`, а не безусловную отмену всех touch events. Не останавливайте bubbling там, где он
нужен делегированным обработчикам или доступности.

</td></tr></table>

</details>

<details>
<summary>Что такое generator function и когда она полезна?</summary><br>
<table><tr><td>

**Короткий ответ**

Generator function объявляется через function и может приостанавливать выполнение оператором yield. Ее вызов возвращает
iterator, у которого метод next() продолжает функцию до следующего yield и возвращает объект с полями value и done.

**Полный ответ**

Вызов `function*` создает генератор, но не выполняет тело функции. Первый `next()` запускает тело до `yield`, следующий
продолжает с сохраненной позиции. Итератор хранит собственное состояние; два вызова функции создают независимые
генераторы.

```ts
function* numbers(): Generator<number> {
    try {
        for (let i = 1; ; i++) {
            yield i;
        }
    } finally {
        console.log('closed');
    }
}

for (const value of numbers()) {
    console.log(value);

    if (value === 2) {
        break;
    }
}
// 1, 2, closed (отдельными строками)
```

`for...of` при выходе через `break` закрывает итератор через `return()`, поэтому выполняется `finally`. При ручном
использовании `next()` после досрочной остановки вызывающий код должен сам закрыть генератор, если тот удерживает
ресурс. После завершения генератор нельзя запустить заново: нужен новый экземпляр.

Так можно обрабатывать большой набор значений по одному вместо предварительного создания массива. Но генератор не делает
вычисления асинхронными и не переносит их в другой поток. Для асинхронной последовательности используют
`async function*` и `for await...of`.

![Последовательность вызовов и завершение генератора](assets/generator-iteration-lifecycle.png)

[Спецификация ECMAScript: Generator Objects](https://tc39.es/ecma262/#sec-generator-objects).

</td></tr></table>

</details>

<details>
<summary>Как правильно обрабатывать исключения в JavaScript?</summary><br>
<table><tr><td>

**Короткий ответ**

Синхронные исключения обрабатывают через try/catch/finally, а Promise rejection — через await внутри try или через
.catch(). В catch значение ошибки следует считать unknown: JavaScript позволяет выбросить не только экземпляр Error.

**Полный ответ**

Синхронное исключение перехватывает ближайший активный `catch`. Для Promise необходимо дождаться результата внутри
`try`: если запустить асинхронную операцию без `await`, ее отклонение не попадет в этот обработчик.

```ts
async function load(): Promise<string> {
    try {
        return await Promise.reject(new Error('Сбой'));
    } catch (error: unknown) {
        return error instanceof Error ? error.message : 'Неизвестная ошибка';
    } finally {
        console.log('Завершение');
    }
}

console.log(await load()); // Сбой
```

Если заменить `return await` на `return`, функция вернет отклоненный Promise, а не строку из `catch`. Блок `finally` все
равно выполнится. Обычный `return` из `finally` или новое исключение заменяет исходный результат. Поэтому в нем
освобождают ресурсы и снимают индикатор загрузки, но не подавляют исходную ошибку.

Ловить ошибку стоит там, где можно восстановиться, добавить контекст или отобразить состояние ошибки. Пустой `catch`
скрывает дефект; в TypeScript тип `unknown` требует проверки, поскольку JavaScript позволяет выбросить любое значение.

[ECMAScript: try statement](https://tc39.es/ecma262/multipage/ecmascript-language-statements-and-declarations.html#sec-try-statement).

</td></tr></table>

</details>

<details>
<summary>Чем private fields класса отличаются от обычных свойств?</summary><br>
<table><tr><td>

**Короткий ответ**

Поле с именем #value имеет runtime-приватность: обратиться к нему можно только из тела объявившего его класса. Оно не
является обычным строковым свойством, не доступно через bracket notation и не перечисляется методами вроде
Object.keys().

**Полный ответ**

Поле `#value` доступно только в лексической области класса, который его объявил. Это не ключ свойства: поле не попадает
в `Object.keys()`, а проверка наличия через `#value in object` проверяет принадлежность именно этому объявлению.

```ts
class Counter {
    #value = 0;

    static owns(value: object): boolean {
        return #value in value;
    }

    increment(): number {
        return ++this.#value;
    }
}

const counter = new Counter();
console.log(counter.increment(), Counter.owns(counter)); // 1 true
console.log(Counter.owns(Object.create(Counter.prototype))); // false
```

Смена прототипа сама по себе не добавляет private fields. Поэтому вызов метода на объекте с таким же прототипом или
обычном Proxy без подходящего получателя может завершиться `TypeError`. Аналогично извлеченный метод нельзя вызывать без
корректного `this`.

В TypeScript модификатор `private` без `#` проверяется системой типов, а соглашение `_value` вообще не ограничивает
доступ. Для внутреннего состояния счета удобен `#value`: его изменяют методы, которые сохраняют инвариант. Это не замена
контролю доступа к конфиденциальным данным на сервере.

[Спецификация ECMAScript: PrivateElementFind](https://tc39.es/ecma262/#sec-privateelementfind).

</td></tr></table>

</details>

<details>
<summary>Когда использовать Web Worker?</summary><br>
<table><tr><td>

**Короткий ответ**

Web Worker выполняет JavaScript в отдельном потоке и подходит для CPU-bound работы: парсинга больших данных, сложных
вычислений или обработки изображений. Это помогает не блокировать main thread и пользовательский ввод.

**Полный ответ**

Выносить в Web Worker полезно длительные вычисления, например обработку байтов изображения, чтобы главный поток мог
обрабатывать ввод и обновлять интерфейс. Worker не имеет прямого доступа к DOM, поэтому результат возвращается
сообщением, а изменения UI выполняются в основном потоке.

При обычном `postMessage()` данные сериализуются. Для крупных бинарных данных можно передать владение `ArrayBuffer`, а
не копировать его. После передачи отправитель больше не может использовать прежний буфер.

```ts
const script = new Blob(['onmessage = ({data}) => postMessage(data.byteLength);'], {
    type: 'text/javascript',
});
const url = URL.createObjectURL(script);
const worker = new Worker(url);
const buffer = new ArrayBuffer(1024);

const received = new Promise<number>((resolve, reject) => {
    worker.onmessage = ({data}) => resolve(data);
    worker.onerror = reject;
});

try {
    worker.postMessage(buffer, [buffer]);
    console.log(buffer.byteLength); // 0
    console.log(await received); // 1024
} finally {
    worker.terminate();
    URL.revokeObjectURL(url);
}
```

Пример использует Blob URL для самодостаточного запуска; в приложении обычно выносят код worker в отдельный модуль,
разрешенный политикой CSP. Если главный поток должен продолжать использовать исходные данные, передавайте копию, а не
оригинал. Сам worker не ускоряет сетевые запросы, а сериализация, запуск и обмен сообщениями могут перевесить пользу от
небольших вычислений. При частых задачах переиспользуйте worker и освобождайте его при завершении работы.

![Передача владения двоичным буфером между главным потоком и рабочим потоком](assets/worker-buffer-transfer.png)

Подробнее: [HTML Standard: Web Workers](https://html.spec.whatwg.org/multipage/workers.html).

</td></tr></table>

</details>

<details>
<summary>Чем <code>localStorage</code> отличается от <code>sessionStorage</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Оба API хранят строки в рамках origin и работают синхронно. localStorage сохраняется между сессиями браузера, а
sessionStorage привязан к конкретной вкладке и очищается после завершения ее сессии.

**Полный ответ**

В обычном first-party приложении `localStorage` доступен документам одного origin (схема, хост и порт), в том числе в
разных вкладках. `sessionStorage` дополнительно ограничен контекстом верхнего уровня: одна вкладка и ее iframe того же
origin используют общее хранилище, независимая вкладка имеет свое. При открытии окна с opener его сессионное хранилище
может получить начальную копию, но дальнейшие изменения независимы.

```ts
window.addEventListener('storage', (event) => {
    if (event.storageArea === localStorage && event.key === 'theme') {
        console.log(event.newValue);
    }
});
localStorage.setItem('theme', 'dark');
```

Событие получит другой документ, который использует ту же область хранения, но не документ, выполнивший запись. Для
обновления интерфейса текущей вкладки нужно обновить ее состояние сразу. Событие не обеспечивает атомарную
синхронизацию: конкурентные чтение, изменение и запись одного ключа могут потерять обновление.

В `localStorage` удобно держать небольшие настройки интерфейса, в `sessionStorage` — черновик, специфичный для вкладки.
Доступ может быть ограничен политикой браузера, а запись может завершиться исключением при исчерпании квоты. Данные не
гарантированно долговечны: пользователь может очистить хранилище. Для больших структур и транзакций используют
IndexedDB, а секреты не хранят в доступном JavaScript хранилище из-за XSS.

![Области хранения и события между вкладками](assets/browser-storage-scope.png)

[Стандарт HTML: Web Storage](https://html.spec.whatwg.org/multipage/webstorage.html).

</td></tr></table>

</details>

<details>
<summary>Когда WebSocket лучше обычных HTTP-запросов?</summary><br>
<table><tr><td>

**Короткий ответ**

WebSocket создает долговременный двусторонний канал между клиентом и сервером. Он полезен для чатов, совместного
редактирования, игр и других сценариев, где обе стороны часто отправляют события с низкой задержкой.

**Полный ответ**

WebSocket лучше подходит для частого обмена независимыми событиями в обе стороны. Например, в редакторе клиент
отправляет изменение текста сразу, не дожидаясь очередного опроса, а сервер рассылает изменения других участников.

Состояние соединения важно проверять до отправки. Сам вызов `send` не подтверждает обработку сообщения сервером: данные
могут оставаться в очереди `bufferedAmount`.

```ts
function sendUpdate(socket: WebSocket, text: string): boolean {
    if (socket.readyState !== WebSocket.OPEN || socket.bufferedAmount > 65_536) {
        return false;
    }

    socket.send(text);
    return true;
}
```

Порог очереди здесь условный. При превышении клиент должен отложить или объединить обновления, а не бесконечно
накапливать сообщения. Для подтверждения записи можно добавить идентификатор операции и ответ сервера с тем же ID. После
обрыва соединения нужны повторное подключение с задержкой, сверка актуального состояния и защита от дублей.

Если сервер лишь сообщает прогресс задачи, SSE проще. Если события редки, обычный HTTP или polling могут быть дешевле в
эксплуатации, поскольку не требуют поддержки множества открытых соединений.

[Стандарт WebSockets](https://websockets.spec.whatwg.org/).

</td></tr></table>

</details>

<details>
<summary>Как выбирать JavaScript framework или library для проекта?</summary><br>
<table><tr><td>

**Короткий ответ**

Framework или library выбирают по задаче, экосистеме, поддержке команды, долгосрочной maintainability, performance и
стоимости миграции. Хороший ответ сравнивает не только developer experience, но и риски: lock-in, bundle size,
тестируемость, accessibility, SSR и доступность специалистов.

**Полный ответ**

Сначала определите ограничения продукта. Для большой внутренней системы с формами, маршрутизацией, тестированием и
командой Angular обычно важнее готовые согласованные решения и опыт команды. Для небольшого виджета на чужой странице
большой framework может быть лишним, если нативные Web APIs покрывают задачу.

Сравните кандидатов на одном вертикальном срезе: список с загрузкой, фильтр, форма с ошибками, навигация и клавиатурное
управление. Замерьте начальный JS и время интерактивности на целевом устройстве; проверьте тестирование, SSR при
реальной необходимости, доступность компонентов и наличие специалистов. Измерение на одинаковых сценариях полезнее
популярности библиотеки и синтетических benchmark.

Учитывайте расход на поддержку: лицензии, период обновления, наличие security fixes, миграция собственных компонентов и
интеграций. Можно менять библиотеку по частям, если внешний контракт отделен от реализации. Выбор framework не
гарантирует ни производительность, ни доступность: они зависят от кода и требуют измерений и проверки.

</td></tr></table>

</details>

<details>
<summary>Чем call stack отличается от task queue?</summary><br>
<table><tr><td>

**Короткий ответ**

Call stack хранит текущую цепочку синхронных вызовов. Task queue содержит задачи, которые event loop возьмет позже:
timers, events, network callbacks. Promise callbacks попадают в microtask queue и выполняются после текущего stack перед
следующей macrotask.

**Полный ответ**

Call stack описывает активные вызовы в текущем потоке: функция кладет следующий frame поверх своего, а при возврате он
снимается. Очереди задач браузера хранят работу, которую event loop сможет выбрать позже. В браузере существуют разные
источники задач, поэтому это не одна общая FIFO-очередь для всех событий.

```js
const events = [];

function outer() {
    events.push('вход');
    queueMicrotask(() => events.push('микрозадача'));
    inner();
    events.push('выход');
}
function inner() {
    events.push('вложенный вызов');
}

outer();
console.log(events); // ['вход', 'вложенный вызов', 'выход']
await Promise.resolve();
console.log(events); // ['вход', 'вложенный вызов', 'выход', 'микрозадача']
```

Микрозадача не прерывает выполнение inner или outer. В типичном цикле браузера после задачи происходит microtask
checkpoint, затем при подходящем моменте браузер может обновить экран. Для конкретного порядка задач разных источников
не следует предполагать универсальный FIFO.

![Стек вызовов, очередь микрозадач и следующая задача браузера](assets/task-microtask-checkpoint.png)

В UI обработчик, который выполняет тяжелые вычисления, задерживает и новые задачи, и микрозадачи; перенос того же цикла
в `Promise.then` не избавляет от блокировки основного потока.

</td></tr></table>

</details>

### JavaScript coding questions

<details>
<summary>Что вернет <code>10 + '20'</code> и почему?</summary><br>
<table><tr><td>

**Короткий ответ**

Выражение вернет строку '1020'. Оператор + с участием строки выполняет string concatenation, поэтому число 10 приводится
к строке. Для числового сложения нужно явно преобразовать строку: 10 + Number('20').

**Полный ответ**

Результат — строка `'1020'`. Для бинарного плюса после получения примитивов достаточно одного строкового операнда, чтобы
вместо сложения произошла конкатенация. Цепочка операторов вычисляется слева направо.

```js
console.log(10 + '20'); // '1020'
console.log(1 + 2 + '3'); // '33'
console.log('1' + 2 + 3); // '123'
console.log(10 + Number('20')); // 30
```

В выражении `1 + 2 + '3'` сначала вычисляется число 3, а затем оно превращается в строку. В противоположном порядке уже
первое сложение возвращает строку, поэтому следующий плюс также выполняет конкатенацию. Если число приходит из поля
формы, проверяйте пустой ввод до Number: `Number('')` возвращает 0. Смешивание BigInt и Number при числовом сложении
вызывает TypeError.

</td></tr></table>

</details>

<details>
<summary>Почему <code>0.1 + 0.2 === 0.3</code> возвращает <code>false</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Десятичные дроби 0.1 и 0.2 нельзя точно представить в binary floating point IEEE 754. Результат равен
0.30000000000000004, поэтому строгое сравнение с 0.3 ложно. Для денег используют целые minor units или decimal подход, а
для display — округление.

**Полный ответ**

Тип Number хранит числа в двоичном формате IEEE 754 binary64. Десятичные 0.1 и 0.2 в этом формате округляются к
ближайшим представимым значениям. После сложения результат снова округляется и оказывается соседним представимым числом
относительно 0.3.

```js
console.log(0.1 + 0.2); // 0.30000000000000004
console.log(Math.abs(0.1 + 0.2 - 0.3) < 1e-12); // true
console.log(10 + 20 === 30); // true
```

Допуск 1e-12 применим лишь при выбранном масштабе и требованиях задачи. Для чисел разных порядков величины обычно нужна
относительная погрешность с абсолютным минимумом около нуля; Number.EPSILON не универсальный допуск для любых значений.
Для денег используйте целые минимальные единицы, проверяя безопасный диапазон Number, или точную десятичную арифметику.
Округление строки при отображении не устраняет погрешность в накопленных вычислениях.

[Числовые типы ECMAScript](https://tc39.es/ecma262/2026/).

</td></tr></table>

</details>

<details>
<summary>Реализуйте <code>add(2, 5)</code> и <code>add(2)(5)</code>.</summary><br>
<table><tr><td>

**Короткий ответ**

Функция может проверить, передан ли второй аргумент, и вернуть либо сумму, либо функцию, ожидающую второй операнд.

**Полный ответ**

Функция поддерживает два способа вызова: с двумя числами возвращает сумму, с одним создает замыкание. Лучше проверять
число аргументов, а не истинность второго значения. Ноль — корректное число, а явный `undefined` не равен отсутствующему
аргументу.

```js
function add(first, ...rest) {
    if (!Number.isFinite(first) || rest.length > 1) {
        throw new TypeError('Expected one or two finite numbers');
    }

    const sum = (second) => {
        if (!Number.isFinite(second)) {
            throw new TypeError('Expected a finite number');
        }

        return first + second;
    };

    return rest.length ? sum(rest[0]) : sum;
}

console.log(add(2, 5)); // 7
console.log(add(2)(5)); // 7
console.log(add(2, 0)); // 2

const increment = add(1);
console.log(increment(6), increment(9)); // 7 10
```

Этот вариант фиксирует контракт: только конечные числа, ровно один или два аргумента, без неявного преобразования строк.
Проверка второго числа выполняется при фактическом вызове замыкания. В отличие от проверки `second !== undefined`,
`rest.length` различает `add(2)` и ошибочный `add(2, undefined)`. Универсальный алгоритм каррирования здесь не нужен.

[Параметры функций ECMAScript](https://tc39.es/ecma262/2026/#sec-function-definitions).

</td></tr></table>

</details>

<details>
<summary>Как развернуть строку через <code>split</code>, <code>reverse</code>, <code>join</code> и какие ограничения у такого подхода?</summary><br>
<table><tr><td>

**Короткий ответ**

Базовый вариант:

**Полный ответ**

В JavaScript строка хранится как последовательность кодовых единиц UTF-16. `split('')` разбивает ее именно на эти
единицы, а не на видимые символы. Итератор строки (`[...text]`) учитывает суррогатные пары, но не объединяет букву и
диакритический знак или составные emoji.

```js
const text = 'Ae\u0301😀';
const segmenter = new Intl.Segmenter('ru', {granularity: 'grapheme'});
const reverseText = (value) =>
    Array.from(segmenter.segment(value), ({segment}) => segment)
        .reverse()
        .join('');

console.log('hello'.split('').reverse().join('')); // olleh
console.log(text.length, [...text].length); // 5 4
console.log(reverseText(text)); // 😀éA
```

![UTF-16, кодовые точки и графемы](assets/string-reversal-graphemes.png)

Графема — пользовательски воспринимаемая единица текста. `Intl.Segmenter` возвращает сегменты по правилам Unicode,
поэтому при перестановке целых сегментов сохраняются составные буквы и emoji. Для ASCII достаточно первого способа. Для
интерфейса, где пользователь редактирует или выделяет текст, выбирайте графемы; при работе с индексами DOM и JavaScript
API учитывайте, что они могут измеряться в UTF-16. Обе реализации разворота создают новый массив и строку, поэтому
требуют дополнительной памяти, пропорциональной входу.

[Сегментация ECMAScript Intl](https://tc39.es/ecma402/2026/#segmenter-objects).

</td></tr></table>

</details>

<details>
<summary>Что делает выражение <code>window.foo || (window.foo = 'bar')</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Если window.foo truthy, выражение вернет его значение и присваивание не выполнится из-за short-circuit. Если значение
falsy, будет выполнено присваивание 'bar', и результатом станет 'bar'. Такой прием короткий, но в application code часто
понятнее явный if или ??=, если нужно учитывать только null и undefined.

**Полный ответ**

Оператор || сначала вычисляет левую часть. Если ее значение истинно в логическом контексте, правая часть не выполняется;
иначе возвращается результат правой части, в данном случае присваивания.

```js
const settings = {limit: 0};
settings.limit || (settings.limit = 10);
console.log(settings.limit); // 10

const options = {limit: 0};
options.limit ??= 10;
console.log(options.limit); // 0
```

Первый вариант перезаписывает ноль, false и пустую строку. Это ошибка, если такие значения допустимы. Оператор ??=
присваивает только при null или undefined; ||= присваивает при любом ложном значении. Еще одно отличие: логическое
присваивание вычисляет ссылку на левый операнд один раз, что важно для вычисляемых ключей и геттеров.

</td></tr></table>

</details>

<details>
<summary>Почему переменная из IIFE недоступна снаружи?</summary><br>
<table><tr><td>

**Короткий ответ**

IIFE создает собственную function scope, поэтому переменные внутри нее не попадают во внешнюю область. До ES modules и
let/const это часто использовали для инкапсуляции и защиты от global pollution.

**Полный ответ**

При вызове функции создается окружение для ее параметров и локальных переменных. Внешний код не ищет имена во внутренних
окружениях, поэтому локальный идентификатор IIFE недоступен снаружи. Внутренняя функция может его читать, если
возвращена наружу: замыкание сохраняет ссылку на нужное окружение.

```js
const next = (() => {
    let count = 0;

    return () => ++count;
})();

console.assert(next() === 1);
console.assert(next() === 2);
console.assert(typeof count === 'undefined');
```

Последняя проверка справедлива, если внешнее окружение не содержит другое имя `count`. Скрытое состояние доступно через
публичную функцию, но не через присваивание `count` снаружи. В современных ES-модулях обычно достаточно области
видимости модуля; IIFE остается полезной для разовой инициализации, результат которой нужен в выражении.

</td></tr></table>

</details>

<details>
<summary>Что будет с <code>foo.length</code> после двух <code>push</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Если foo — массив, каждый push добавляет элемент в конец и увеличивает length на 1. Метод возвращает новую длину
массива. Например, после const foo = []; foo.push(1); foo.push(2); значение foo.length будет 2.

**Полный ответ**

Для массива `push(...items)` добавляет элементы с текущего индекса `length` и возвращает новую длину. Сам массив
меняется; возвращенное число не является ссылкой на него.

```js
const foo = [];
console.log(foo.push(1), foo.push(2), foo.length); // 1 2 2
foo[5] = 9;
console.log(foo.length, Object.keys(foo)); // 6 ['0', '1', '5']
console.log(foo.push(10), foo[6]); // 7 10
foo.length = 2;
console.log(foo, Object.hasOwn(foo, 5)); // [1, 2] false
```

Длина не равна количеству существующих элементов: запись по индексу 5 увеличивает ее до 6, оставляя пустые позиции.
Уменьшение `length` удаляет элементы за новой границей (для обычного изменяемого массива). Вызов `push()` без аргументов
возвращает текущую длину, а `push(a, b)` увеличивает ее сразу на два.

В UI не используйте `length` разреженного массива как число загруженных записей. Если нужна новая ссылка для change
detection, используйте `[...foo, value]` вместо присваивания результата `push`.

</td></tr></table>

</details>

<details>
<summary>Что произойдет в выражении <code>foo.x = foo = {n: 2}</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Левая ссылка foo.x вычисляется до переназначения foo. Затем foo начинает указывать на новый объект {n: 2}, а свойство x
записывается в старый объект, на который foo больше не указывает. Пример проверяет порядок вычисления assignment
expressions и отличие ссылки на объект от переменной.

**Полный ответ**

Сначала вычисляется ссылка для внешнего присваивания: свойство x старого объекта. Затем вычисляется правая часть
`foo = {n: 2}`, которая меняет переменную foo и возвращает новый объект. Этот результат записывается по ранее
вычисленной ссылке на старый объект.

```js
let foo = {n: 1};
const old = foo;

foo.x = foo = {n: 2};

console.log(foo.n, foo.x); // 2 undefined
console.log(old.n, old.x === foo); // 1 true
```

![Порядок вычисления двух присваиваний и итоговый граф ссылок](assets/assignment-reference-order.png)

Правоассоциативность присваивания задает группировку `foo.x = (foo = {n: 2})`, но не означает, что левая ссылка
вычисляется после правой части. В коде лучше разделить действия на отдельные операции: сохранить старый объект в
переменной, создать новый и явно записать свойство. Тогда изменение ссылки и мутация объекта видны отдельно.

</td></tr></table>

</details>

<details>
<summary>В каком порядке выведутся <code>console.log</code>, <code>setTimeout</code> и <code>Promise.then</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Порядок: one, four, three, two. Сначала выполняется синхронный код, затем microtask из Promise.then, затем macrotask из
setTimeout.

**Полный ответ**

```js
console.log('one');

setTimeout(() => {
    console.log('two');
}, 0);

Promise.resolve().then(() => {
    console.log('three');
});

console.log('four');
```

Порядок: `one`, `four`, `three`, `two`.

При регистрации таймера вызывающий скрипт не останавливается; `then` у уже fulfilled promise тоже не запускает callback
немедленно. Стек сначала освобождается, браузер обрабатывает реакции promise, затем может выбрать задачу таймера. Если
обработчик `then` ставит дополнительную микрозадачу, она также выполняется до этого таймера.

Однако для незавершенного promise порядок меняется. Например, если promise разрешается внутри таймера, его реакция не
попадет в очередь раньше вызова resolve:

```js
const pending = Promise.withResolvers();
pending.promise.then(() => console.log('реакция'));
setTimeout(() => {
    console.log('таймер');
    pending.resolve();
}, 0);
// таймер, реакция
```

В задаче на собеседовании важно определить, когда promise становится settled, а не только заметить слово `then`.
Относительный порядок зависит от момента постановки работы в очередь.

</td></tr></table>

</details>

<details>
<summary>Чем отличаются promise chain с <code>return</code>, без <code>return</code>, с вызовом функции и с передачей функции?</summary><br>
<table><tr><td>

**Короткий ответ**

Если then возвращает Promise или значение, следующий шаг ждет и получает этот результат. Если return забыли, следующий
then продолжится с undefined и не дождется вложенной async-операции. then(doWork) передает функцию для будущего вызова,
а then(doWork()) вызывает ее сразу и передает результат.

**Полный ответ**

Каждый `then` возвращает новый promise. Значение, возвращенное callback, становится результатом следующего звена; если
возвращен promise, цепочка принимает его результат. Отсутствие return возвращает `undefined`, даже если callback создал
незавершенный promise.

```js
const deferred = Promise.withResolvers();
const correct = Promise.resolve().then(() => deferred.promise);
const broken = Promise.resolve().then(() => {
    deferred.promise;
});

console.log(await broken); // undefined
deferred.resolve('данные');
console.log(await correct); // данные
```

При `then(doWork)` функция будет вызвана позже и получит результат предыдущего звена. При `then(doWork())` doWork
вызывается сразу: если результат не является функцией, `then` игнорирует его как обработчик и передает предыдущее
значение дальше.

Вложенную асинхронную операцию нужно вернуть, чтобы rejection дошел до общего catch. Иначе цепочка может показать
успешное сохранение до того, как запрос закончится, а его ошибка останется необработанной.

</td></tr></table>

</details>

<details>
<summary>Почему <code>var a = b = 3</code> может создать implicit global?</summary><br>
<table><tr><td>

**Короткий ответ**

Выражение читается как var a = (b = 3). Если b не объявлена, в sloppy mode присваивание создаст global property, что
приводит к утечке состояния. В strict mode такой код выбросит ReferenceError, поэтому переменные нужно объявлять явно.

**Полный ответ**

В объявлении `var a = b = 3` ключевое слово var относится только к a. Сначала вычисляется присваивание b, а его
результат используется как начальное значение a. При отсутствии привязки b обычный нестрогий скрипт может создать
свойство глобального объекта.

```js
const explicit = Function('var a = 3; var b = 3; return [a, b]');
console.log(explicit()); // [3, 3]

const strict = Function('"use strict"; var a = unknownBinding = 3;');
try {
    strict();
} catch (error) {
    console.log(error.name); // 'ReferenceError'
}
```

Если b уже объявлена во внешней области, присваивание изменит ее, даже если a локальна. ES-модули работают в строгом
режиме автоматически. Не используйте Function для исполнения внешних строк; здесь она нужна только для демонстрации
отдельного строгого контекста. В обычном коде объявляйте обе переменные независимо. Линтер no-undef помогает обнаружить
такие записи до запуска.

</td></tr></table>

</details>

<details>
<summary>Почему <code>return</code> и объект на следующей строке могут сломаться из-за ASI?</summary><br>
<table><tr><td>

**Короткий ответ**

Automatic Semicolon Insertion вставит semicolon после return, если expression начинается на следующей строке. Функция
вернет undefined, а object literal станет отдельным недостижимым блоком. Объект нужно писать на той же строке или
оборачивать перенос правильно.

**Полный ответ**

В грамматике `return Expression` между ключевым словом и выражением запрещен перенос строки. Если перенос есть, ASI
завершает инструкцию после `return`. Одно свойство вида `{name: 'Max'}` затем разбирается как блок с меткой, а не
возвращаемый объект. С несколькими свойствами возможна синтаксическая ошибка.

```js
// Строка исходника сохраняет перенос независимо от форматирования примера.
const broken = new Function("return\n{name: 'Max'}");
console.log(broken()); // undefined

function getUser() {
    return {
        name: 'Max',
    };
}

console.log(getUser()); // {name: 'Max'}
```

Другая безопасная форма — начать открывающую скобку на строке с return, например `return ( { name: 'Max' } );`. ASI не
вставляет точку с запятой после каждой строки: если следующая строка может продолжать выражение, она продолжит его.
Например, строка с `(` после выражения иногда становится вызовом функции вместо отдельной инструкции. Используйте
форматтер и линтер; в примере Function работает только с фиксированной строкой, а не с пользовательским вводом.

[Правила ASI](https://tc39.es/ecma262/2026/#sec-automatic-semicolon-insertion).

</td></tr></table>

</details>

<details>
<summary>Реализуйте <code>duplicate([1, 2, 3])</code>, чтобы получить <code>[1, 2, 3, 1, 2, 3]</code>.</summary><br>
<table><tr><td>

**Короткий ответ**

Это shallow copy: вложенные объекты не клонируются, а остаются теми же ссылками.

**Полный ответ**

Spread дважды обходит массив в порядке итерации и формирует новый массив. Исходный массив не меняется, но ссылки на
объекты повторяются. Не используйте этот прием для создания независимых объектов.

```js
function duplicate(items) {
    return [...items, ...items];
}

console.log(duplicate([1, 2, 3])); // [1, 2, 3, 1, 2, 3]

const original = [{id: 1}];
const result = duplicate(original);
result[0].id = 2;

console.log(result[1].id, original[0].id); // 2 2
console.log(duplicate([])); // []
```

Для обычного плотного массива временная сложность O(n), результат занимает 2n элементов. В разреженном массиве spread
превращает пропуски в явно записанные `undefined`. Если необходимо сохранить пропуски обычного массива,
`items.concat(items)` дает иной результат. Если задача требует дублировать данные независимо, сначала определите, какую
часть структуры нужно копировать; даже `structuredClone` всего результирующего массива сохраняет общие ссылки внутри
клона.

[Итератор массива ECMAScript](https://tc39.es/ecma262/2026/#sec-array-iterator-objects).

</td></tr></table>

</details>

<details>
<summary>Реализуйте FizzBuzz до 100.</summary><br>
<table><tr><td>

**Короткий ответ**

Задача проверяет порядок условий, modulo и читаемую структуру ветвлений.

**Полный ответ**

Для числа, кратного и трем, и пяти, подходят сразу два условия. Если первым проверить только делимость на три, ветка для
числа 15 выведет `fizz` и проверка на пять уже не выполнится. Поэтому совместное условие должно идти первым.

Выделите классификацию одного числа в чистую функцию, чтобы отдельно проверять результат и вывод:

```ts
function fizzBuzz(value: number): string {
    const isFizz = value % 3 === 0;
    const isBuzz = value % 5 === 0;

    if (isFizz && isBuzz) {
        return 'fizzbuzz';
    }

    if (isFizz) {
        return 'fizz';
    }

    if (isBuzz) {
        return 'buzz';
    }

    return String(value);
}

for (let value = 1; value <= 100; value++) {
    console.log(fizzBuzz(value));
}
```

![Четыре сочетания условий делимости](assets/fizzbuzz-divisibility.png)

Проверьте четыре класса: 1 дает `'1'`, 3 — `'fizz'`, 5 — `'buzz'`, 15 — `'fizzbuzz'`. Последовательность должна
содержать ровно 100 строк, начинаться с 1 и заканчиваться `'buzz'` для числа 100. Для диапазона положительных целых
чисел совместное условие эквивалентно `value % 15 === 0`, поскольку 3 и 5 взаимно просты.

Алгоритм делает O(n) шагов и использует O(1) дополнительной памяти, если сразу пишет каждую строку. Если вместо вывода
собирать массив для последующего отображения, результат займет O(n) памяти.

[Оператор остатка ECMAScript](https://tc39.es/ecma262/2026/#sec-numeric-types-number-remainder).

</td></tr></table>

</details>

<details>
<summary>Что вернут выражения <code>'hello' || 'world'</code> и <code>'foo' && 'bar'</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

'hello' || 'world' вернет 'hello', потому что || возвращает первое truthy значение. 'foo' && 'bar' вернет 'bar', потому
что && возвращает первое falsy значение или последний operand, если все truthy. Эти операторы возвращают исходные
значения, а не обязательно boolean.

**Полный ответ**

Оба оператора возвращают исходный операнд, а не результат преобразования к boolean. || прекращает вычисление на первом
истинном значении, && — на первом ложном. Если короткого замыкания нет, возвращается последний операнд.

```js
console.log('hello' || 'world'); // 'hello'
console.log('foo' && 'bar'); // 'bar'
console.log(0 || 5, 0 ?? 5); // 5 0
console.log(0 && 'visible'); // 0
```

Правая часть может не вызываться вообще: в `isReady && submit()` функция submit не запускается, если isReady ложно. Для
выбора значения по умолчанию ?? сохраняет ноль и пустую строку, тогда как || заменяет их. Если нужен именно boolean,
используйте Boolean(value) или явное условие. В JSX выражение с количеством `count && <List />` при count = 0 может
отрисовать число 0; лучше написать `count > 0 && <List />`.

</td></tr></table>

</details>

<details>
<summary>Напишите IIFE и объясните, зачем она раньше использовалась.</summary><br>
<table><tr><td>

**Короткий ответ**

IIFE выполняется сразу и создает отдельную scope для локальных переменных. До ES modules ее часто использовали, чтобы не
загрязнять global scope и скрывать implementation details.

**Полный ответ**

IIFE (Immediately Invoked Function Expression) — выражение функции с вызовом непосредственно после него. Оборачивающие
круглые скобки в классической записи помогают разобрать функцию как выражение, а не как объявление.

```js
const formatter = (function () {
    const suffix = ' ₽';

    return (amount) => amount + suffix;
})();

console.assert(formatter(100) === '100 ₽');
console.assert(typeof suffix === 'undefined');
```

В старых скриптах этот прием создавал отдельную область для локальных имен до появления `let`, `const` и ES-модулей. Он
не предотвращает побочные эффекты: функция все еще может обратиться к DOM или глобальным переменным. Если требуется
поделиться поведением между файлами, предпочтительнее явный `export` из модуля. Для разовой асинхронной инициализации
допустима async IIFE; ее результат — Promise, ошибку которого надо обработать.

</td></tr></table>

</details>

### Практика по JavaScript

<details>
<summary>Реализуйте <code>chunk(array, size)</code>.</summary><br>
<table><tr><td>

**Короткий ответ**

Что проверяет: работу с массивами, границы цикла, edge cases.

**Полный ответ**

Размер группы должен быть положительным целым числом. Проверки `size <= 0` недостаточно: дробное значение даст
неожиданные границы `slice`, а при `NaN` цикл не сможет перейти к следующей группе.

```js
function chunk(items, size) {
    if (!Number.isSafeInteger(size) || size <= 0) {
        throw new RangeError('Invalid chunk size');
    }

    const result = [];

    for (let index = 0; index < items.length; index += size) {
        result.push(items.slice(index, index + size));
    }

    return result;
}

chunk([1, 2, 3, 4, 5], 2); // [[1, 2], [3, 4], [5]]
chunk([], 2); // []
```

Последняя группа может быть короче. Исходный массив не изменяется, но объекты внутри групп сохраняют свою identity:
`slice` делает поверхностную копию. При обычном массиве сложность по времени O(n), по памяти O(n) для результата. Если
группы потребляются по одной, генератор позволяет не хранить весь результат одновременно.

</td></tr></table>

</details>

<details>
<summary>Реализуйте retry для асинхронной операции.</summary><br>
<table><tr><td>

**Короткий ответ**

Что проверяет: Promise, async/await, обработку ошибок, backoff и отмену.

**Полный ответ**

Сначала определите контракт: `attempts` включает первый вызов, а не только повторы. Если операция завершилась успешно,
новых попыток нет. При исчерпании лимита нужно пробросить последнюю ошибку, а при некорректном лимите — отклонить вызов
до запуска операции.

```js
async function retry(operation, {attempts, delayMs}) {
    if (!Number.isSafeInteger(attempts) || attempts < 1) {
        throw new RangeError('Invalid attempts');
    }

    for (let attempt = 1; ; attempt++) {
        try {
            return await operation();
        } catch (error) {
            if (attempt >= attempts) {
                throw error;
            }

            await new Promise((resolve) => setTimeout(resolve, delayMs * attempt));
        }
    }
}
```

Задержка здесь линейная: после первой ошибки `delayMs`, после второй — `2 * delayMs`. Exponential backoff увеличивает
задержку геометрически, обычно с верхней границей и jitter для снижения одновременной нагрузки. В реальном HTTP-клиенте
учитывают общий deadline, `Retry-After` и `AbortSignal` (включая ожидание между попытками).

Повторять следует только подходящие ошибки. Например, повтор POST после сетевого сбоя может дважды создать запись:
клиент еще не знает, успел ли сервер обработать первый запрос. Для операций записи нужен согласованный с сервером
контракт идемпотентности.

![Три попытки: после двух ошибок идет ожидание, после последней ошибки повторов нет](assets/retry-attempt-limit.png)

</td></tr></table>

</details>

<details>
<summary>Реализуйте простой <code>EventEmitter</code>.</summary><br>
<table><tr><td>

**Короткий ответ**

Что проверяет: структуры данных, callbacks, cleanup подписок.

**Полный ответ**

Храним набор обработчиков на имя события. В этом варианте одна и та же функция регистрируется один раз, а возвращенная
функция отменяет регистрацию. После удаления последнего обработчика удаляем и ключ события, чтобы не накапливать пустые
наборы.

```js
class EventEmitter {
    #listeners = new Map();

    on(eventName, listener) {
        const listeners = this.#listeners.get(eventName) ?? new Set();
        listeners.add(listener);
        this.#listeners.set(eventName, listeners);

        return () => {
            listeners.delete(listener);

            if (!listeners.size && this.#listeners.get(eventName) === listeners) {
                this.#listeners.delete(eventName);
            }
        };
    }

    emit(eventName, payload) {
        const listeners = this.#listeners.get(eventName) ?? [];

        for (const listener of [...listeners]) {
            listener(payload);
        }
    }
}
```

Копия набора определяет семантику одного вызова `emit`: обработчик, добавленный во время обхода, начнет получать только
следующее событие. Удаленный обработчик, уже находящийся в копии, еще получит текущее событие. Это сознательный выбор
контракта; другая реализация может проверять актуальность подписки перед вызовом.

Проверка identity набора при отписке нужна для случая, когда все обработчики уже удалены, а затем событие
зарегистрировано заново: повторная старая отписка не должна удалить новый набор. Исключение в callback здесь
останавливает синхронную рассылку; изоляция ошибок и асинхронные обработчики требуют отдельного контракта.

</td></tr></table>

</details>

<details>
<summary>Реализуйте безопасное чтение значения по строковому пути.</summary><br>
<table><tr><td>

**Короткий ответ**

Что проверяет: работу с объектами, optional access, защиту от некорректного пути.

**Полный ответ**

Сначала уточним контракт: путь состоит из непустых частей, разделенных точкой. Читаем только собственные свойства
обычных объектов и массивов, не вызываем getters. Отсутствующее свойство дает fallback, а существующее undefined
сохраняется.

```js
function getByPath(source, path, fallback) {
    if (typeof path !== 'string') {
        return fallback;
    }

    let current = source;

    for (const part of path.split('.')) {
        if (!part || current === null || typeof current !== 'object') {
            return fallback;
        }

        const descriptor = Object.getOwnPropertyDescriptor(current, part);

        if (!descriptor || !Object.hasOwn(descriptor, 'value')) {
            return fallback;
        }

        current = descriptor.value;
    }

    return current;
}

const data = {users: [{name: 'Ada', age: undefined}]};
console.log(getByPath(data, 'users.0.name', 'нет')); // Ada
console.log(getByPath(data, 'users.0.age', 'нет')); // undefined
console.log(getByPath(data, 'users.1.name', 'нет')); // нет
```

Object.hasOwn проверяет наличие собственного свойства, но следующее чтение через квадратные скобки может выполнить
getter. Здесь вместо этого читаем поле value дескриптора. Ограничение относится к обычным объектам: Proxy способен
выполнить код или выбросить исключение даже при запросе дескриптора. Не используйте эту функцию как песочницу для
произвольного объекта.

С этим форматом нельзя однозначно выразить ключ, содержащий точку; для таких ключей лучше принимать массив сегментов.
Чтение не выполняет запись. Для обновления по пути нужен отдельный контракт и защита от prototype pollution.

![Поиск собственного свойства без вызова getter](assets/own-data-property.png)

См.
[Object.getOwnPropertyDescriptor](https://tc39.es/ecma262/multipage/fundamental-objects.html#sec-object.getownpropertydescriptor).

</td></tr></table>

</details>

<details>
<summary>Как реализовать polyfill для <code>Promise.all</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Нужно сохранить порядок результатов, принять обычные значения вместе с promises и отклонить итоговый promise при первой
ошибке.

**Полный ответ**

Упрощенная реализация для обычного Promise должна принимать любой синхронный iterable, а не только плотный массив.
Порядок определяется индексом итерации; даже если второй promise завершился раньше первого, результат остается в порядке
входа. У пустого iterable результат сразу fulfilled с пустым массивом.

```js
function promiseAll(values) {
    return new Promise((resolve, reject) => {
        const results = [];
        let remaining = 1;

        for (const value of values) {
            const index = results.length;
            results.push(undefined);
            remaining += 1;

            Promise.resolve(value).then((result) => {
                results[index] = result;
                remaining -= 1;

                if (remaining === 0) {
                    resolve(results);
                }
            }, reject);
        }

        remaining -= 1;

        if (remaining === 0) {
            resolve(results);
        }
    });
}

const first = Promise.withResolvers();
const second = Promise.withResolvers();
const result = promiseAll(new Set([first.promise, second.promise, 3]));
second.resolve(2);
first.resolve(1);
console.log(await result); // [1, 2, 3]
console.log(await promiseAll(new Array(2))); // [undefined, undefined]
```

Счетчик начинается с одного, чтобы завершение обхода тоже учитывалось. `for...of` по разреженному массиву дает undefined
для пропущенных индексов, а forEach пропускает их: реализация через forEach и values.length тогда может навсегда
оставить общий promise в pending. Ошибка iterator или rejection элемента приводит к reject итогового promise, но не
отменяет остальные операции.

Это учебная реализация, а не полноценная замена встроенного метода: стандартный
[Promise.all](https://tc39.es/ecma262/multipage/control-abstraction-objects.html#sec-promise.all) поддерживает вызов на
подклассах Promise и использует соответствующий resolve.

</td></tr></table>

</details>
