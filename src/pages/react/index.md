---
layout: ../../layouts/Layout.astro
title: React
description:
  React core, hooks, state, forms, data fetching, routing, ecosystem, отличия от Angular и практические задачи
category: Frontend
kind: questions
order: 130
---

## React

### Зачем Angular-разработчику знать React

<details>
<summary>Зачем Angular-разработчику знать React?</summary><br>
<table><tr><td>

**Короткий ответ**

React не заменяет Angular в этой подборке. Это соседняя модель UI, которую полезно понимать frontend-разработчику,
особенно если на интервью обсуждают не только Angular, но и архитектуру интерфейсов в целом.

**Полный ответ**

React не заменяет Angular в этой подборке. Это соседняя модель UI, которую полезно понимать frontend-разработчику,
особенно если на интервью обсуждают не только Angular, но и архитектуру интерфейсов в целом.

- React часто встречается в вакансиях и смежных командах.
- Даже если разработчик работает на Angular, полезно понимать другую модель UI и другой набор trade-offs.
- React помогает лучше понять state updates, immutability, controlled components и render как функцию от состояния.
- На архитектурных интервью могут спрашивать сравнение Angular и React.
- В enterprise-командах могут быть micro frontends, где часть приложений написана на Angular, а часть на React.
- Знание React помогает обсуждать trade-offs без фанатизма.

</td></tr></table>

</details>

### Короткая карта Angular -> React

<details>
<summary>Как быстро сопоставить Angular-понятия с React?</summary><br>
<table><tr><td>

**Короткий ответ**

Краткая суть раскрыта в полном ответе с кодом или практическим примером.

**Полный ответ**

| Angular                    | React                                 |
| -------------------------- | ------------------------------------- |
| `@Input()`                 | `props`                               |
| `@Output()`                | callback prop                         |
| template                   | JSX                                   |
| `@if` / `*ngIf`            | conditional rendering                 |
| `@for` / `*ngFor`          | `array.map()`                         |
| `trackBy`                  | `key`                                 |
| service + DI               | module function / hook / context      |
| `ngOnInit`                 | sometimes `useEffect`, but not always |
| Reactive Forms             | controlled / uncontrolled inputs      |
| Angular Router             | React Router                          |
| RxJS stream                | often Promise / hook / query library  |
| OnPush + immutable updates | React re-render + immutable state     |
| signals                    | state / derived values / memoization  |

</td></tr></table>

</details>

### React Core

<details>
<summary>Что такое React component?</summary><br>
<table><tr><td>

**Короткий ответ**

React component - это функция, которая возвращает JSX и описывает часть UI. Компонент получает входные данные через
props и может хранить локальное состояние через hooks.

**Полный ответ**

Функциональный компонент описывает UI через входные данные. React сам вызывает функцию, сопоставляет полученное дерево
элементов с предыдущим и применяет необходимые изменения к DOM. Компонент не является готовым DOM-узлом.

```tsx
type TripCardProps = {
    title: string;
    country: string;
};

function TripCard({title, country}: TripCardProps) {
    return (
        <article>
            <h3>{title}</h3>
            <p>{country}</p>
        </article>
    );
}
```

Два экземпляра `<TripCard />` могут получить разные props. Название компонента начинается с заглавной буквы:
`<TripCard />` указывает на функцию, а `<article />` - на встроенный HTML-элемент.

Render должен быть чистым: нельзя, например, отправлять POST-запрос или менять глобальный счетчик прямо в теле
компонента. React может вычислить дерево повторно или отказаться от результатов вычисления. Действия пользователя
обрабатывают event handlers, синхронизацию с внешней системой выполняют effects.

Компоненты нужно объявлять на уровне модуля, а не создавать новую функцию компонента внутри каждого render родителя:
новый тип компонента приведет к потере локального состояния. Подробнее:
[чистота компонентов](https://react.dev/learn/keeping-components-pure).

</td></tr></table>

</details>

<details>
<summary>Что такое JSX?</summary><br>
<table><tr><td>

**Короткий ответ**

JSX - это синтаксис, похожий на HTML внутри JavaScript или TypeScript. Он компилируется в вызовы React и позволяет
описывать UI рядом с логикой компонента.

**Полный ответ**

JSX - представление дерева элементов, которое сборщик преобразует в JavaScript. При современном JSX transform
генерируются вызовы JSX runtime; это не HTML-строка и не прямое создание DOM.

```tsx
function TripSummary({count}: {count: number}) {
    return (
        <>
            <h2 className="title">Поездки</h2>
            {count > 0 && <span>{count}</span>}
        </>
    );
}
```

Фрагмент позволяет вернуть несколько соседних элементов без лишней DOM-обертки. В фигурных скобках допустимы выражения
JavaScript, а не произвольные инструкции. Обычный текст, переданный как значение, React экранирует; вставка сырого HTML
через `dangerouslySetInnerHTML` требует отдельной проверки доверенности и безопасности данных.

В условии выше нельзя бездумно заменить `count > 0` на `count`: выражение `0 && ...` возвращает число 0, которое React
отобразит. Для пустого состояния выбирайте явную булеву проверку или тернарный оператор. См.
[JSX](https://react.dev/learn/writing-markup-with-jsx) и
[условный render](https://react.dev/learn/conditional-rendering).

</td></tr></table>

</details>

<details>
<summary>Что такое props?</summary><br>
<table><tr><td>

**Короткий ответ**

Props - это входные данные компонента, практический аналог @Input() в Angular. Child component не должен менять props,
потому что они принадлежат parent component.

**Полный ответ**

Props представляют входные данные конкретного render. Они могут содержать значения, объекты, функции и JSX. Родитель
определяет их, а дочерний компонент не должен мутировать полученный объект или считать props своим изменяемым state.

```tsx
function TripLabel({title, note = 'Без описания'}: {title: string; note?: string}) {
    return (
        <p>
            {title}: {note}
        </p>
    );
}
```

При отсутствующем `note` или `note={undefined}` сработает значение по умолчанию. Пустая строка остается пустой строкой.
`null` не входит в этот TypeScript-контракт и в общем случае не заменяется значением по умолчанию.

Если имя поездки может меняться снаружи, не стоит копировать `title` в `useState(title)` без специального контракта:
initializer применяется при создании состояния, а последующие изменения props сами его не обновят. Используйте
актуальный prop напрямую, либо явно определите, что компонент принимает только начальное значение. В Angular аналогичный
принцип применяется к inputs, но механизм рендеринга и сравнения отличается. См.
[Passing Props](https://react.dev/learn/passing-props-to-a-component).

</td></tr></table>

</details>

<details>
<summary>Как передать событие от child к parent?</summary><br>
<table><tr><td>

**Короткий ответ**

Parent передает функцию через callback prop, а child вызывает ее в нужный момент. Это похоже на @Output(), но без
EventEmitter.

**Полный ответ**

Родитель передает callback через props. Дочерний компонент сообщает о намерении пользователя, а родитель решает, как
изменить данные. Это позволяет оставить единственный источник истины.

```tsx
function AddTripButton({onAddTrip}: {onAddTrip: (title: string) => void}) {
    return <button onClick={() => onAddTrip('Москва')}>Добавить</button>;
}

function TripCounter() {
    const [titles, setTitles] = useState<string[]>([]);

    return (
        <>
            <AddTripButton onAddTrip={(title) => setTitles((previous) => [...previous, title])} />
            <output>{titles.length}</output>
        </>
    );
}
```

`onClick={() => onAddTrip('Москва')}` передает функцию, а не вызывает callback при render. Functional updater корректно
добавляет элементы даже при нескольких обновлениях в очереди. Callback prop не создает автоматического потока событий и
не означает всплытие произвольного события DOM: его вызов - обычный вызов JavaScript-функции. В отличие от Angular
`EventEmitter`, родитель сам выбирает реализацию обработчика. В callback удобно передавать ID или DTO, а не DOM-узел,
если это бизнес-событие.

</td></tr></table>

</details>

<details>
<summary>Как вывести список?</summary><br>
<table><tr><td>

**Короткий ответ**

Обычно через array.map(). Для каждого элемента нужен стабильный key, чтобы React корректно сопоставлял элементы между
render-ами.

**Полный ответ**

Обычно данные преобразуют через `filter` и `map` в массив React-элементов. Ключ задают на внешнем элементе, который
возвращается из `map`, а не внутри дочернего компонента.

```tsx
type Trip = {id: string; title: string; country: string; archived: boolean};

function TripList({trips}: {trips: Trip[]}) {
    const active = trips.filter((trip) => !trip.archived);

    return active.length ? (
        <ul>
            {active.map((trip) => (
                <li key={trip.id}>{trip.title}</li>
            ))}
        </ul>
    ) : (
        <p>Нет активных поездок</p>
    );
}
```

Фильтрация не меняет исходный массив, поэтому родитель может использовать все поездки в другом месте. Если один элемент
списка должен вернуть несколько DOM-узлов, используйте `<Fragment key={trip.id}>` вместо сокращенной записи фрагмента,
которая не принимает key.

Для динамических списков стабильный ID сохраняет соответствие строк при вставке и сортировке. Однако `key` не является
оптимизацией количества DOM-узлов: для десятков тысяч записей могут потребоваться пагинация либо виртуализация. См.
[Rendering Lists](https://react.dev/learn/rendering-lists).

</td></tr></table>

</details>

<details>
<summary>Зачем нужен <code>key</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

key помогает React сопоставлять элементы между render-ами во время reconciliation. По смыслу это похоже на trackBy: ключ
нужен не для красоты, а для сохранения identity элемента.

**Полный ответ**

React сопоставляет соседние элементы между render по типу и ключу (без ключа важна позиция). Это определяет, где
сохранить состояние, а где создать новый экземпляр компонента.

```tsx
function EditableRow({id}: {id: string}) {
    const [draft, setDraft] = useState(id);
    return (
        <input
            aria-label={id}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
        />
    );
}

function EditableList({ids}: {ids: string[]}) {
    return (
        <>
            {ids.map((id) => (
                <EditableRow
                    key={id}
                    id={id}
                />
            ))}
        </>
    );
}
```

Если пользователь редактирует строку A, а затем список A, B сортируется в B, A, черновик должен остаться у A.
Ключ-индекс при такой сортировке связывает состояние с позицией, и текст может оказаться у B. Случайный ключ на каждом
render, напротив, сбрасывает состояние, фокус и DOM при каждом обновлении.

Ключ должен быть стабильным и уникальным среди соседей, не во всем приложении. `key` не доступен через обычные props,
поэтому ID передается отдельно. Меняя ключ намеренно, можно сбросить локальное состояние формы при переходе к другой
сущности. См. [Preserving and Resetting State](https://react.dev/learn/preserving-and-resetting-state).

</td></tr></table>

</details>

### State и rendering

<details>
<summary>Что такое state?</summary><br>
<table><tr><td>

**Короткий ответ**

State - это данные компонента, изменение которых вызывает новый render. В function components state обычно создают через
useState.

**Полный ответ**

State хранится React между вызовами функции компонента, а не в локальной переменной JavaScript. Каждый экземпляр
компонента получает свое состояние. Setter ставит обновление в очередь, после чего React может вычислить новый UI.

```tsx
function Counter() {
    const [count, setCount] = useState(0);

    return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
```

Два экземпляра `<Counter />` имеют независимые счетчики. Обычная локальная переменная при каждом render создается
заново, а `useRef` сохраняет значение между render, но изменение `current` не запрашивает обновление UI.

При размонтировании компонента его локальное состояние теряется. Поэтому черновик, который должен пережить закрытие
вкладки внутри приложения, можно хранить выше в дереве или в подходящем хранилище. Изменение значения на идентичное по
`Object.is` позволяет React пропустить лишнее обновление.

</td></tr></table>

</details>

<details>
<summary>Чем props отличаются от state?</summary><br>
<table><tr><td>

**Короткий ответ**

Props приходят снаружи и принадлежат parent component. State принадлежит самому компоненту. Если данные должен менять
child, обычно parent передает callback.

**Полный ответ**

Props задаются родителем и доступны дочернему компоненту только для чтения. State изменяет его владелец, используя
setter или dispatch. Если несколько компонентов должны видеть одно значение, его поднимают к ближайшему общему родителю.

```tsx
function Switch({enabled, onToggle}: {enabled: boolean; onToggle: () => void}) {
    return <button onClick={onToggle}>{enabled ? 'On' : 'Off'}</button>;
}

function Settings() {
    const [enabled, setEnabled] = useState(false);

    return (
        <Switch
            enabled={enabled}
            onToggle={() => setEnabled((value) => !value)}
        />
    );
}
```

Информация течет вниз через `enabled`, а событие наверх через `onToggle`. Такой контролируемый компонент не хранит
вторую копию значения, которая могла бы разойтись с родительской.

Запись `useState(props.initialValue)` допустима, если prop действительно означает начальное значение: последующее
изменение prop само по себе не сбрасывает state. Для данных, которыми владеет родитель, обычно лучше использовать prop
напрямую, чем синхронизировать две копии через effect.

</td></tr></table>

</details>

<details>
<summary>Что такое render в React?</summary><br>
<table><tr><td>

**Короткий ответ**

Render - это вычисление UI для текущих props и state. Важно думать о render как о чистом описании: при одних и тех же
входных данных компонент должен вернуть один и тот же UI.

**Полный ответ**

Render — это вычисление нового дерева элементов, а не обязательное изменение DOM. React вызывает функции компонентов и
определяет, что должно быть отображено. На этапе commit он применяет только необходимые изменения к DOM, после чего
браузер может отрисовать экран.

```tsx
function ProductLabel({name, price}: {name: string; price: number}) {
    return (
        <p>
            {name}: {price.toFixed(2)}
        </p>
    );
}
```

Если React повторно вызовет `ProductLabel` с теми же данными, результат останется прежним. Даже при повторном render
узел `p` может не измениться. Поэтому число вызовов функции и число реальных обновлений DOM не равны.

React может повторить или отбросить вычисление, прежде чем выполнить commit. В development Strict Mode дополнительно
проверяет чистоту компонентов. Нельзя отправлять POST-запрос или менять внешний объект прямо в теле render: действие
может выполниться больше одного раза или для UI, который так и не будет показан. Действия пользователя оформляют в
handlers, синхронизацию с внешней системой — в effects.

</td></tr></table>

</details>

<details>
<summary>Почему state считается snapshot?</summary><br>
<table><tr><td>

**Короткий ответ**

Во время render-а значение state фиксировано. Если внутри одного обработчика написать несколько обновлений на основе
переменной count, все они видят один и тот же snapshot.

**Полный ответ**

Вызов setter не меняет переменную из уже выполняющегося render. Обработчик замыкает значения того render, в котором он
был создан. Даже асинхронный callback продолжает видеть этот snapshot.

```tsx
function SnapshotCounter({report}: {report: (value: number) => void}) {
    const [count, setCount] = useState(0);

    return (
        <button
            onClick={() => {
                report(count);
                setCount(count + 1);
                setCount(count + 1);
                setCount(count + 1);
                report(count);
            }}
        >
            {count}
        </button>
    );
}
```

После первого клика оба вызова `report` получают `0`, а в DOM появляется `1`. Каждый setter получил готовое значение
`1`, а не команду добавить единицу. Следующий клик уже использует новый обработчик со snapshot `1`.

Это важно не только для счетчика: если пользователь отправил форму, а затем изменил ее до завершения запроса, callback
отправки может намеренно работать с исходным снимком. Если нужна именно последняя версия, ее необходимо явно получить из
подходящего источника, а не считать, что замыкание автоматически обновилось.

</td></tr></table>

</details>

<details>
<summary>Когда использовать functional updater в <code>setState</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Когда новое состояние зависит от предыдущего. Updater получает актуальное промежуточное значение, поэтому серия
обновлений работает предсказуемо.

**Полный ответ**

Functional updater нужен, когда значение зависит от предыдущего состояния: он получает промежуточный результат обработки
очереди, даже если несколько обновлений поставлены до нового render.

```tsx
function QueuedCounter() {
    const [count, setCount] = useState(0);

    return (
        <button
            onClick={() => {
                setCount((value) => value + 1);
                setCount(10);
                setCount((value) => value * 2);
            }}
        >
            {count}
        </button>
    );
}
```

При первом клике очередь даст `0 → 1 → 10 → 20`: готовое значение заменяет накопленный результат, updater преобразует
его. Три последовательных `setCount(value => value + 1)` аналогично добавят три к исходному значению.

Updater должен оставаться чистым: React может вызвать его повторно для проверки чистоты в Strict Mode. Запрос к API или
запись аналитики внутри updater могут выполниться повторно. Updater также не делает автоматически актуальными другие
значения из замыкания, например `price` из props; если несколько полей должны обновляться согласованно, полезен общий
state или reducer.

</td></tr></table>

</details>

<details>
<summary>Как batching влияет на обновления state?</summary><br>
<table><tr><td>

**Короткий ответ**

React может группировать несколько state updates в один render, чтобы не перерисовывать UI после каждого setter-а.
Batching не означает, что state мутируется сразу. Setter планирует обновление, а компонент получает новое значение на
следующем render-е.

**Полный ответ**

Batching объединяет несколько обновлений до следующего commit. В современных приложениях с `createRoot` он применяется
не только в React-обработчиках, но и во многих асинхронных callbacks, например в одном `setTimeout`.

```tsx
function BatchExample() {
    const [quantity, setQuantity] = useState(1);
    const [discount, setDiscount] = useState(false);

    return (
        <button
            onClick={() => {
                setQuantity(2);
                setDiscount(true);
            }}
        >
            {quantity}:{String(discount)}
        </button>
    );
}
```

В одном клике React обычно применит оба изменения одним commit: UI перейдет из `1:false` в `2:true`, не показывая
промежуточную комбинацию. Это не означает, что setter выполняется синхронно: читать `quantity` сразу после setter в том
же обработчике по-прежнему означает читать snapshot.

Разные намеренные события, например два отдельных клика, не следует считать одним batch. Если интеграция со сторонним
DOM API требует увидеть изменение немедленно, существует `flushSync`, но он может принудительно выполнить дополнительные
обновления и ухудшить производительность. Обычной бизнес-логике лучше не зависеть от количества render или точного
момента commit.

</td></tr></table>

</details>

<details>
<summary>Почему нельзя писать <code>count++</code> и ждать корректный render?</summary><br>
<table><tr><td>

**Короткий ответ**

count++ меняет локальную переменную из текущего render snapshot, но не сообщает React о новом состоянии. React не
узнает, что нужно сделать render. Состояние нужно обновлять через setter.

**Полный ответ**

Обычный `count++` изменяет только локальное значение, не добавляя обновление в очередь React. Если `count` объявлен
через `const`, эта попытка вообще недопустима в TypeScript. Даже с `let` состояние компонента не изменится.

```tsx
function LocalCounter() {
    const [savedCount, setSavedCount] = useState(0);
    let count = savedCount;

    return (
        <>
            <span>{savedCount}</span>
            <button
                onClick={() => {
                    count++;
                }}
            >
                Wrong
            </button>
            <button onClick={() => setSavedCount((value) => value + 1)}>Right</button>
        </>
    );
}
```

Клик по Wrong изменит лишь переменную в замыкании, но текст останется `0`. Right запланирует обновление состояния, после
чего текст станет `1`, независимо от предыдущих кликов Wrong.

Локальные переменные полезны для вычислений внутри одного render, а `useRef` — для значений, не требующих отображения,
например ID таймера. Если значение участвует в UI и должно меняться по действию пользователя, его обычно хранят в state
и обновляют через setter.

</td></tr></table>

</details>

<details>
<summary>Чем immutable update отличается от прямой мутации?</summary><br>
<table><tr><td>

**Короткий ответ**

Прямая мутация меняет объект или массив на месте, но React сравнивает ссылки и планирует render через setter. Поэтому
массивы и объекты в state обновляют иммутабельно.

**Полный ответ**

Иммутабельное обновление создает новые ссылки для измененных частей state, сохраняя ссылки на неизмененные. React
сравнивает старое и новое состояние через `Object.is`: передача того же мутированного объекта может привести к пропуску
обновления. Кроме того, мутация портит данные, доступные старым snapshots.

```tsx
type Trip = {id: number; city: string; details: {paid: boolean}};

function markPaid(trips: Trip[], id: number): Trip[] {
    return trips.map((trip) => (trip.id === id ? {...trip, details: {...trip.details, paid: true}} : trip));
}

// В обработчике компонента:
// setTrips(current => markPaid(current, selectedId));
```

Новая ссылка нужна и для массива, и для измененного объекта, и для его вложенного `details`. Один spread массива после
`trip.details.paid = true` не защищает исходный объект. При этом незатронутые элементы остаются прежними, что полезно
при memoization дочерних компонентов.

Копирование всего дерева через глубокий clone обычно избыточно: структурное разделение измененных и неизмененных
элементов уменьшает работу и сохраняет ссылки. Похожий принцип применяют при обновлении объектов через Angular signals.

</td></tr></table>

</details>

<details>
<summary>Как отфильтровать список без мутации?</summary><br>
<table><tr><td>

**Короткий ответ**

filter возвращает новый массив и не меняет исходный state.

**Полный ответ**

Метод `filter` создает новый массив ссылок на элементы, удовлетворяющие условию. Если фильтрация нужна только для
отображения, результат является производным значением, а не отдельным state.

```tsx
function TravelList({trips}: {trips: {id: number; country: string}[]}) {
    const [query, setQuery] = useState('');
    const normalized = query.trim().toLowerCase();
    const visibleTrips = trips.filter((trip) => trip.country.toLowerCase().includes(normalized));

    return (
        <>
            <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
            />
            <ul>
                {visibleTrips.map((trip) => (
                    <li key={trip.id}>{trip.country}</li>
                ))}
            </ul>
        </>
    );
}
```

При изменении `trips` родителем список автоматически вычисляется заново с текущим запросом. Если хранить `visibleTrips`
в отдельном state и обновлять его только в обработчике поля, новые поездки могут не появиться. Нет необходимости
добавлять effect для вычисления обычного фильтра.

`filter` не клонирует сами объекты, поэтому изменение элемента результата также может изменить объект в исходном
массиве. Для большого списка стоимость прохода — O(n) без учета стоимости самого предиката; сначала измеряют нагрузку и
лишь при необходимости применяют memoization, виртуализацию или серверный поиск.

</td></tr></table>

</details>

### Hooks

<details>
<summary>Что такое hook?</summary><br>
<table><tr><td>

**Короткий ответ**

Hook - это функция React, которая позволяет component или custom hook использовать state, effects, context и другие
возможности React. Hooks вызывают только на верхнем уровне component или другого hook.

**Полный ответ**

Hooks дают React-компоненту доступ к состоянию, эффектам и другим возможностям. Для обычных hooks React связывает данные
с порядком вызовов в конкретном экземпляре компонента.

```tsx
function OptionalCounter({visible}: {visible: boolean}) {
    const [count, setCount] = useState(0);

    if (!visible) return null;

    return <button onClick={() => setCount((value) => value + 1)}>{count}</button>;
}
```

Даже при `visible=false` вызов `useState` остается на прежнем месте. Если поставить его после условного return, порядок
hooks будет зависеть от props, что нарушает Rules of Hooks. Обычные hooks нельзя вызывать в циклах, условиях,
обработчиках событий или произвольных функциях. Отдельное исключение - API `use`, которое допускает условный вызов и
вызов в цикле, но имеет собственные ограничения.

Если условно скрытый компонент продолжает присутствовать в дереве, его состояние сохраняется. Если родитель вообще
перестает его рендерить, состояние уничтожается. Для статической проверки порядка используют ESLint plugin для React
hooks. См. [Rules of Hooks](https://react.dev/reference/rules/rules-of-hooks).

</td></tr></table>

</details>

<details>
<summary>Что такое <code>useEffect</code> и когда он не нужен?</summary><br>
<table><tr><td>

**Короткий ответ**

useEffect запускает side effect после render-а: подписку, запрос, синхронизацию с внешней системой, работу с DOM API. Он
не нужен для обычных вычислений, которые можно сделать во время render-а.

**Полный ответ**

Effect синхронизирует уже примененное React-дерево с внешней системой. React запускает setup после commit, при изменении
зависимости сначала выполняет прежний cleanup, затем новый setup; при удалении компонента также запускается cleanup.

```tsx
function ChatConnection({roomId, connect}: {roomId: string; connect: (id: string) => () => void}) {
    useEffect(() => connect(roomId), [roomId, connect]);
    return <p>{roomId}</p>;
}
```

При смене комнаты нужно отписаться от старой и подписаться на новую. Все reactive values, прочитанные effect, должны
учитываться в зависимостях. React сравнивает их через `Object.is`: новая функция `connect` на каждом render родителя
вызовет повторное подключение. Если подписке это не требуется, стабилизируйте функцию или пересмотрите место владения
подключением, а не подавляйте lint.

Отфильтрованный список, вычисляемый из props, можно получить прямо при render; отдельный effect с setter создаст лишний
промежуточный render и риск рассинхронизации. POST по нажатию кнопки тоже место обработчика, а не effect, ведь причина
действия - конкретное событие. См. [You Might Not Need an Effect](https://react.dev/learn/you-might-not-need-an-effect).

</td></tr></table>

</details>

<details>
<summary>Что такое custom hook?</summary><br>
<table><tr><td>

**Короткий ответ**

Custom hook - это функция, которая выносит reusable stateful logic из компонентов. Это не сервис Angular один к одному:
hook живет в React-дереве и подчиняется правилам hooks.

**Полный ответ**

Custom hook выделяет повторяемую логику, использующую React hooks. Имя начинается с `use`, а вызовы внутри подчиняются
Rules of Hooks. Это способ повторно использовать поведение, а не автоматически разделить одно состояние между
компонентами.

```tsx
function useCounter(initial = 0) {
    const [count, setCount] = useState(initial);
    return {count, increment: () => setCount((value) => value + 1)};
}

function HookCounter() {
    const {count, increment} = useCounter();
    return <button onClick={increment}>{count}</button>;
}
```

Два экземпляра `HookCounter` имеют независимое состояние. Если им нужен общий счетчик, переместите его в ближайшего
общего родителя, используйте Context или внешнее хранилище. Hook может скрывать детали подписки и cleanup, но не
превращает состояние в singleton как некоторые сервисы Angular.

Простая чистая функция форматирования цены не требует префикса `use`: она не использует возможности React и может
вызываться в любом обычном JavaScript-коде. См.
[Reusing Logic with Custom Hooks](https://react.dev/learn/reusing-logic-with-custom-hooks).

</td></tr></table>

</details>

<details>
<summary>Чем <code>useEffect(..., [])</code> похож и не похож на <code>ngOnInit</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Похож тем, что часто запускается один раз после первого render-а. Не похож тем, что useEffect завязан на render и
dependency array, а не на class lifecycle. В React многие вещи, которые Angular-разработчик положил бы в ngOnInit, лучше
вычислить прямо в render или вынести в hook.

**Полный ответ**

Пустой массив зависимостей означает, что effect не читает изменяющиеся reactive values компонента. Это не обещание
«вызвать ровно один раз за жизнь приложения». После mount выполняется setup, при unmount - cleanup, а повторный mount
подключается заново. Effects не выполняются при серверном render.

```tsx
function WindowListener({onResize}: {onResize: () => void}) {
    useEffect(() => {
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
    }, [onResize]);

    return null;
}
```

Здесь нельзя ставить `[]`, если `onResize` может измениться: обработчик сохранит старое замыкание. В development при
корневом StrictMode React дополнительно выполняет setup, cleanup и повторный setup для проверки симметрии; корректная
подписка оставляет ровно один активный обработчик. Попытка подавить второй setup с помощью ref может скрыть
отсутствующий cleanup.

На интервью полезнее объяснять зависимость эффекта и внешний ресурс, а не сопоставлять методы жизненного цикла один к
одному. См. [Synchronizing with Effects](https://react.dev/learn/synchronizing-with-effects).

</td></tr></table>

</details>

<details>
<summary>Как отменять fetch в <code>useEffect</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Через AbortController и cleanup function.

**Полный ответ**

Для каждого запуска effect создайте отдельный AbortController. В cleanup отменяйте запрос и помечайте результат
устаревшим, чтобы не применить данные, пришедшие после смены параметра или unmount.

```tsx
function TripSearch({query}: {query: string}) {
    const [result, setResult] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        const controller = new AbortController();
        let active = true;
        setResult('');
        setError('');

        async function load() {
            try {
                const response = await fetch('/api/trips?q=' + encodeURIComponent(query), {
                    signal: controller.signal,
                });
                if (!response.ok) throw new Error('HTTP ' + response.status);
                const text = await response.text();
                if (active) setResult(text);
            } catch (reason) {
                if (active && !controller.signal.aborted) setError(String(reason));
            }
        }

        void load();
        return () => {
            active = false;
            controller.abort();
        };
    }, [query]);

    return <p>{error || result}</p>;
}
```

Если поиск A еще выполняется, а пользователь уже ввел B, поздний ответ A не должен заменить B. Отмена уменьшает ненужную
работу клиента; флаг защищает от результата асинхронного этапа, который отмену не поддерживает. Проверка `response.ok`
важна: HTTP 404 и 500 сами по себе не отклоняют Promise fetch.

AbortController не гарантирует отмену серверной операции, уже начатой сервером. В промышленном приложении query library
или router loader могут также предоставить кеш, deduplication и управление повторными запросами. Для полноценного UI
отдельно моделируйте loading, empty и error текущего запроса. См.
[Synchronizing with Effects](https://react.dev/learn/synchronizing-with-effects).

</td></tr></table>

</details>

### Forms

<details>
<summary>Что такое controlled input?</summary><br>
<table><tr><td>

**Короткий ответ**

Controlled input - это input, значение которого хранится в React state и обновляется через onChange.

**Полный ответ**

В controlled input источник истины — значение, полученное через props или состояние. React передает его в DOM при
рендере; обработчик должен синхронно принять новое значение пользователя, иначе React восстановит прежнее. Для checkbox
используется `checked`, а не текстовый `value`.

```tsx
import {useState} from 'react';

export function TitleInput() {
    const [title, setTitle] = useState('');

    return (
        <>
            <label>
                Название
                <input
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                />
            </label>
            <output>{title.length}</output>
        </>
    );
}
```

Счетчик вычисляется из названия, а не хранится вторым состоянием. Пока сервер проверяет уникальность, ввод должен
оставаться отзывчивым: сетевой запрос не должен задерживать запись `title`. Для данных, которые приходят позже, не
переключайся между `undefined` и строкой в `value`: выбери начальную пустую строку или покажи форму после загрузки.

[React: input](https://react.dev/reference/react-dom/components/input).

</td></tr></table>

</details>

<details>
<summary>Чем controlled forms отличаются от Angular Reactive Forms?</summary><br>
<table><tr><td>

**Короткий ответ**

В Angular Reactive Forms есть отдельная модель формы: FormControl, FormGroup, validators, status, touched, dirty. В
React controlled form часто начинается с обычного state и обработчиков. Для сложных форм обычно берут React Hook Form
или другую form library.

**Полный ответ**

В Angular Reactive Forms модель содержит дерево контролов, состояние валидации и потоки изменений. UI подключается к
этой модели через директивы форм; Angular также поддерживает собственные контракты пользовательских контролов. В React
механизм controlled input определяет лишь связь значения с рендером, а не жизненный цикл всей формы.

Например, для формы с датами начала и конца в Angular удобно задать валидатор на `FormGroup`. В React можно вычислять
ошибку из двух полей на рендере или использовать form-level validator выбранной библиотеки. Дублировать оба значения в
отдельном объекте ошибок не нужно.

Еще один контраст — сброс: Angular имеет операции `reset` и `setValue` модели, а ручной React state требует явного
перехода к исходному снимку. Не переноси сервисы или RxJS-потоки для каждого поля в React только ради сходства с
Angular. Когда появляются вложенные формы, массивы и единые правила валидации, выбирай библиотеку с нужным контрактом, а
не собственный аналог FormGroup.

[Angular Reactive Forms](https://angular.dev/guide/forms/reactive-forms),
[React input](https://react.dev/reference/react-dom/components/input).

</td></tr></table>

</details>

<details>
<summary>Какие частые ошибки бывают при работе с forms в React?</summary><br>
<table><tr><td>

**Короткий ответ**

Делать каждый field controlled без причины в большой форме и получать лишнюю сложность. - Мутировать объект формы
напрямую. - Держать validation rules вперемешку с разметкой, когда форма уже стала сложной. - Не различать submit state,
validation state и server error.

**Полный ответ**

Проверяй форму по наблюдаемым переходам, а не по числу hooks:

- Мутация объекта: `fields.name = value; setFields(fields)` может сохранить прежнюю ссылку. Для ручного state обновляй
  новый снимок, а производные ошибки рассчитывай из него.
- Смена controlled/uncontrolled: `value={undefined}` при первом рендере и строка после загрузки. Установи согласованное
  начальное состояние.
- Смешение `isSubmitting` и валидности: ошибка API не означает, что пользователь ввел синтаксически неверное значение.
  Сохрани его черновик и дай исправить нужное поле.
- Для динамических строк не используй индекс как идентичность записи при перестановке: фокус и локальное состояние могут
  остаться у другого элемента.

На интервью предложи сценарий: ввести две разные строки, удалить первую, дождаться запоздавшего ответа проверки и
отправить оставшуюся. Тест должен сверять фактический payload, принадлежность ошибки строке и доступность повторной
отправки. Количество рендеров измеряй отдельно, а не считай controlled inputs ошибкой сами по себе.

[React: input](https://react.dev/reference/react-dom/components/input),
[React: updating objects in state](https://react.dev/learn/updating-objects-in-state).

</td></tr></table>

</details>

### Data fetching

<details>
<summary>Как организовать data fetching?</summary><br>
<table><tr><td>

**Короткий ответ**

Для маленького примера достаточно useEffect + fetch. В приложении с cache, refetch, retry и синхронизацией server state
чаще используют TanStack Query или похожую библиотеку.

**Полный ответ**

Сначала определите, кому принадлежат данные и когда они нужны. Если это независимая загрузка на странице SPA, может
хватить fetch и custom hook. Если одну сущность читают несколько экранов, понадобится общая модель cache keys,
invalidation и повторной загрузки.

Например, каталог товаров запрашивается с фильтром и номером страницы. Выбранные фильтры относятся к client state или
URL, а сами результаты принадлежат server state. Query layer принимает фильтр как часть ключа, переиспользует результаты
и знает, какие данные пометить устаревшими после изменения товара.

Если приложение использует SSR/fullstack framework, данные часто лучше загружать на уровне route или server component:
запрос может выполняться до первого клиентского render, без цепочки запросов на mount дочерних компонентов. Client query
cache тогда нужен для дальнейших интерактивных запросов, а не для обязательного повторения всех серверных загрузок.

Ручной fetch ценен для простых локальных сценариев, но ему не следует скрывать race conditions: при изменении параметра
старый ответ не должен заменить новый. См.
[React: fetching data with Effects](https://react.dev/reference/react/useEffect#fetching-data-with-effects).

</td></tr></table>

</details>

<details>
<summary>Чем server state отличается от client state?</summary><br>
<table><tr><td>

**Короткий ответ**

Server state приходит с сервера, может устаревать, требует cache, refetch и обработки loading/error. Client state
принадлежит UI: открытая панель, текущий фильтр, выбранная вкладка, локальный draft.

**Полный ответ**

Разница определяется владельцем истины, а не тем, лежат ли данные в JavaScript object или Redux store. Server state
может измениться вне приложения (другим клиентом или backend), поэтому копия на клиенте имеет срок актуальности и
требует стратегии синхронизации.

Например, заказ с сервера имеет id, статус и сумму. Локально пользователь редактирует форму комментария: это draft,
который можно отменить без обращения к API. После успешного PUT комментарий становится частью server state, и cache
записи нужно обновить или инвалидировать. Не храните две независимые «главные» копии заказа одновременно в query cache и
global client store.

URL может быть источником истины для фильтра и страницы, чтобы работали Back/Forward и deep link. Query cache тогда
индексируется по этим параметрам. Состояние открытого popover можно оставить локальным.

Проверяйте переходы: старый cache еще доступен при refetch; optimistic mutation не гарантирует сохранение на сервере;
если сервер отвергает изменение, UI должен обработать ошибку и восстановить согласованное состояние.

</td></tr></table>

</details>

<details>
<summary>Где хранить loading, error и empty?</summary><br>
<table><tr><td>

**Короткий ответ**

Рядом с источником данных. Если запрос локальный для страницы, можно держать state в hook страницы. Если данные
переиспользуются, лучше вынести загрузку в custom hook или query layer.

**Полный ответ**

Загрузка и ошибка относятся к конкретному запросу и его ключу. Не используйте один глобальный boolean loading для всех
параллельных операций: при завершении A он станет false, пока B еще выполняется. Empty — частный случай успешного
результата, например пустой массив, а не состояние ошибки или еще не полученного ответа.

В TanStack Query можно отличать первый запрос, успешные данные, которые обновляются в фоне, и ошибку обновления при
сохраненной копии.

```tsx
import {useQuery} from '@tanstack/react-query';

export function Products({load}: {load: () => Promise<string[]>}) {
    const query = useQuery({queryKey: ['products'], queryFn: load, retry: false});

    if (query.data === undefined) {
        return <p>{query.isError ? 'Ошибка' : query.isFetching ? 'Загрузка' : 'Ожидание сети или параметров'}</p>;
    }

    return (
        <>
            {query.isFetching && <span>Обновление</span>}
            {query.isError && <p role="alert">Не удалось обновить</p>}
            <p>{query.data.length ? query.data.join(', ') : 'Нет товаров'}</p>
        </>
    );
}
```

Компонент ожидает настроенный QueryClientProvider. Он не скрывает уже полученные данные при background refetch. В
продукте настройку retries и сообщение об ошибке выбирают по контракту. Если сменился пользователь или набор фильтров,
соответствующий query key должен измениться; не показывайте старый результат для нового пользователя.

Состояния query описаны в
[TanStack Query: Queries](https://tanstack.com/query/latest/docs/framework/react/guides/queries).

</td></tr></table>

</details>

### Routing

<details>
<summary>Как React Router отличается от Angular Router?</summary><br>
<table><tr><td>

**Короткий ответ**

Angular Router - часть Angular platform, он тесно связан с DI, guards, resolvers и lazy loading. React Router -
отдельная библиотека для client-side routing. Ее выбирают и настраивают отдельно от React.

**Полный ответ**

Angular Router входит в платформу и использует DI для guard, resolver и сервисов. В React Router поведение зависит от
выбранного режима. Например, Data Mode позволяет загрузить данные прямо при переходе, а не после монтирования
компонента.

При переходе с `/trips/a` на `/trips/b` роутер отменяет предыдущий переход через `request.signal`. Передай этот сигнал в
сетевой запрос внутри loader:

```ts
import type {LoaderFunctionArgs} from 'react-router';

export async function tripLoader({params, request}: LoaderFunctionArgs) {
    const response = await fetch(
        `/api/trips/${encodeURIComponent(params.tripId ?? '')}`,
        {
            signal: request.signal,
        },
    );

    if (!response.ok) {
        throw new Response('Trip unavailable', {status: response.status});
    }

    return response.json();
}
```

Если транспорт игнорирует отмену, роутер все равно не должен показать запоздалые данные первого маршрута. Это не отмена
уже выполненной серверной мутации. При миграции проверяй не только навигацию по Link, но и смену параметров до
завершения loader, состояние загрузки и обработку HTTP-ошибок. См.
[React Router: Race Conditions](https://reactrouter.com/explanation/race-conditions).

</td></tr></table>

</details>

### Context и state management

<details>
<summary>Когда нужен Context?</summary><br>
<table><tr><td>

**Короткий ответ**

Context нужен, когда значение нужно передать глубоко по дереву без prop drilling: theme, locale, текущий пользователь,
настройки приложения. Это ближе к scoped provider, чем к полноценному store.

**Полный ответ**

Context передает значение через дерево React. Компонент, вызвавший `useContext`, получает значение ближайшего провайдера
**выше** него. Провайдер в JSX, возвращаемом самим компонентом, влияет только на потомков.

```tsx
import {createContext, useContext} from 'react';

const Locale = createContext('ru');

function Label() {
    return <span>{useContext(Locale)}</span>;
}

export function Screen() {
    return (
        <Locale value="en">
            <Label />
            <Locale value="de">
                <Label />
            </Locale>
            <Label />
        </Locale>
    );
}
```

Результат: `en`, `de`, `en`. Без провайдера `Label` выведет `ru`. Значение по умолчанию не обновляется, а явный
`value={undefined}` не заменяется этим значением. С React 19 можно писать `<Locale value={...}>`, в более ранних версиях
используется `<Locale.Provider>`.

![Ближайший провайдер определяет значение контекста для каждой ветви дерева](assets/context-provider-scope.png)

Если данные нужны только одному соседнему компоненту, достаточно props. Если промежуточный компонент лишь раскладывает
интерфейс, иногда помогает композиция через `children` без Context. Контекст полезен, когда согласованное значение
действительно требуется нескольким независимым потомкам.

См. [React: useContext](https://react.dev/reference/react/useContext).

</td></tr></table>

</details>

<details>
<summary>Почему Context не всегда замена state manager?</summary><br>
<table><tr><td>

**Короткий ответ**

Context решает передачу значения, но не дает из коробки нормализованную модель данных, devtools, middleware, cache,
optimistic updates или granular subscriptions. Для сложного client state чаще смотрят на Redux Toolkit или Zustand, а
для server state - на TanStack Query.

**Полный ответ**

Context отвечает за доставку значения, но не определяет, где хранится состояние и как оно обновляется. Например,
провайдер может хранить корзину в `useReducer`, а потом передавать ее через Context. Сам объект Context корзину не
хранит.

React сравнивает старый и новый `value` через `Object.is`. Если передать `{user, logout}` заново при каждом render
провайдера, ссылка изменится даже при неизменном пользователе. Компоненты, читающие этот Context, получают обновление;
`memo` не отменяет обновление самого контекста. Стабилизация объекта через `useMemo` полезна при неизменившихся
составляющих, но не превращает Context в подписку на отдельные поля.

При частых обновлениях разделяйте значения с разной частотой изменений (например, данные корзины и редко меняющиеся
настройки). Если нужен выбор отдельных полей большого внешнего состояния, уместен store с селекторами и правилами
подписки. Для данных сервера отдельно нужны ключи запросов, повторная загрузка, время актуальности и invalidation;
Context может передавать клиент такого кеша, но не реализует эти правила.

См.
[React: оптимизация обновлений Context](https://react.dev/reference/react/useContext#optimizing-re-renders-when-passing-objects-and-functions).

</td></tr></table>

</details>

<details>
<summary>Как сравнить Angular DI и React Context?</summary><br>
<table><tr><td>

**Короткий ответ**

Angular DI создает и резолвит зависимости по injector tree, умеет работать с class services, tokens и providers. React
Context передает value через component tree. В Context можно положить service-like object, но lifecycle и границы будут
React-овыми.

**Полный ответ**

Angular DI разрешает зависимость по токену. Провайдер может создать экземпляр класса, вызвать фабрику с зависимостями,
вернуть готовое значение или переадресовать токен. Компонент указывает контракт через `inject(TOKEN)`, а состав
зависимостей определяется конфигурацией инжектора. Один экземпляр сервиса обычно переиспользуется в области инжектора,
который его создал.

В React `createContext` обозначает канал передачи значения, а `useContext` читает переданное значение. React не создает
сервис по токену и не разрешает автоматически зависимости конструктора. Можно передать объект API-клиента, созданный в
точке композиции приложения, и подменить его тестовым клиентом в провайдере.

Для обоих механизмов важно место объявления: более близкий провайдер может скрыть внешний. Но Angular также имеет
`EnvironmentInjector` и `ElementInjector`, модификаторы поиска и правила видимости `viewProviders`. Это не всегда
эквивалентно поиску ближайшего React-провайдера.

См. [Angular: иерархические инжекторы](https://angular.dev/guide/di/hierarchical-dependency-injection),
[React: createContext](https://react.dev/reference/react/createContext).

</td></tr></table>

</details>

### Отличия React от Angular

<details>
<summary>Чем props отличаются от <code>@Input()</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Обе механики передают данные сверху вниз. В Angular @Input() является частью component metadata и change detection
контракта. В React props - обычный объект аргументов component function.

**Полный ответ**

В React компонент-функция получает объект props, тип которого задает TypeScript. Родитель может передать строку, объект,
функцию или JSX. Дочерний компонент не должен изменять переданные props: новый render получает новый снимок входных
данных.

```tsx
type Props = Readonly<{title: string; count?: number}>;

export function Badge({title, count = 0}: Props) {
    return (
        <span>
            {title}: {count}
        </span>
    );
}
```

Значение по умолчанию применяется к отсутствующему свойству или `undefined`, но не к `null`. При строгой типизации
`null` в данном примере не допускается.

В Angular входы регистрируются в метаданных компонента; современный API `input.required<string>()` возвращает readonly
signal, который читается вызовом, и проверяется компилятором шаблонов. Декоратор `@Input()` регистрирует обычное
свойство класса. В отличие от React, Angular может задать alias и transform входного значения через API компонента. Оба
подхода поддерживают однонаправленную передачу данных и явные контракты.

См. [React: передача props](https://react.dev/learn/passing-props-to-a-component),
[Angular: входные свойства](https://angular.dev/guide/components/inputs).

</td></tr></table>

</details>

<details>
<summary>Чем React component отличается от Angular component?</summary><br>
<table><tr><td>

**Короткий ответ**

В React это чаще function + JSX + hooks. В Angular - class + metadata + template + DI. React component обычно ближе к
функции отображения, а Angular component встроен в более широкий framework lifecycle.

**Полный ответ**

У React функция компонента получает снимок `props`, `state` и контекста для текущего рендера. Вызов функции вычисляет
JSX; React применяет изменения к DOM отдельно, на этапе commit. Рендер может быть повторен или прерван, поэтому в теле
компонента нельзя отправлять запросы, менять общий объект или подписываться на события без соответствующего механизма
очистки.

В Angular экземпляр класса сохраняется между проверками представления. Angular создает его вместе с контекстом DI,
связывает шаблон с данными и вызывает lifecycle hooks. Например, локальное состояние Angular-компонента может быть
сигналом, а вычисляемое значение — `computed`. В React аналогичное локальное состояние часто хранится через `useState`,
а недорогое производное значение вычисляется непосредственно при рендере.

У React вызов custom hook повторно использует логику, но два независимых вызова `useState` внутри него не создают общий
сервис. У Angular сервис может иметь общий или локальный экземпляр в зависимости от места регистрации провайдера.
Поэтому решение о хранении состояния нужно принимать по его области жизни, а не по похожести синтаксиса.

[React: render and commit](https://react.dev/learn/render-and-commit),
[Angular: lifecycle](https://angular.dev/guide/components/lifecycle),
[Angular: providers](https://angular.dev/guide/di/defining-dependency-providers).

</td></tr></table>

</details>

<details>
<summary>Чем callback prop отличается от <code>@Output()</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

@Output() обычно основан на EventEmitter или output API Angular. В React parent передает функцию, child вызывает ее. Это
проще механически, но требует дисциплины в именовании и направлении data flow.

**Полный ответ**

Callback prop — обычная функция, которую родитель передает потомку. Потомок решает, когда вызвать функцию и с каким
аргументом. Владелец состояния остается родителем.

```tsx
import {useState} from 'react';

function Counter({onChange}: Readonly<{onChange: (delta: number) => void}>) {
    return <button onClick={() => onChange(1)}>+1</button>;
}

export function Page() {
    const [count, setCount] = useState(0);

    return (
        <>
            <span>{count}</span>
            <Counter onChange={(delta) => setCount((previous) => previous + delta)} />
        </>
    );
}
```

В Angular современный `output<number>()` регистрирует выход компонента: потомок вызывает `changed.emit(1)`, а родитель
обрабатывает событие через `(changed)="increment($event)"`. Angular custom outputs не всплывают по DOM. Callback prop
тоже не становится DOM-событием автоматически; по цепочке компонентов его нужно передать явно.

Описывайте в контракте события намерение пользователя, например `onRemove(id)`, а не предоставляйте произвольный setter
внутреннего состояния родителя. Это уменьшает связность компонента и упрощает тестирование.

См. [React: обработка событий](https://react.dev/learn/responding-to-events),
[Angular: outputs](https://angular.dev/guide/components/outputs).

</td></tr></table>

</details>

<details>
<summary>Чем <code>useEffect</code> отличается от lifecycle hooks?</summary><br>
<table><tr><td>

**Короткий ответ**

Lifecycle hooks Angular привязаны к lifecycle class component/directive. useEffect описывает синхронизацию с внешним
миром после render-а и повторяется при изменении dependencies. Он не является полным аналогом ngOnInit.

**Полный ответ**

В Angular `ngOnInit` вызывается один раз после инициализации входных параметров, а `ngOnDestroy` перед уничтожением
компонента. `useEffect` в React привязан к синхронизации с внешней системой: React выполняет setup после commit, а при
изменении зависимости сначала вызывает предыдущий cleanup.

Например, подписка должна переключиться вместе с выбранной комнатой:

```tsx
import {useEffect} from 'react';

export function Room({room, source}: {room: string; source: EventTarget}) {
    useEffect(() => {
        const receive = () => console.log(room);

        source.addEventListener(room, receive);

        return () => source.removeEventListener(room, receive);
    }, [room, source]);

    return <p>{room}</p>;
}
```

При переходе из комнаты A в B обработчик A снимается; при размонтировании снимается обработчик B. Если удалить `room` из
зависимостей, подписка может остаться на старой комнате. В Angular аналогичную смену подписки можно выразить через
`effect` с cleanup или `switchMap`; одного `ngOnInit` недостаточно.

В Strict Mode React в разработке дополнительно проверяет симметрию setup/cleanup. Эффект не должен отправлять платеж или
другую необратимую команду только потому, что компонент отобразился. Для таких операций нужен обработчик
пользовательского действия.

Подробнее: [жизненный цикл эффектов React](https://react.dev/learn/lifecycle-of-reactive-effects),
[жизненный цикл Angular-компонентов](https://angular.dev/guide/components/lifecycle).

</td></tr></table>

</details>

<details>
<summary>Почему в React нельзя мутировать state напрямую?</summary><br>
<table><tr><td>

**Короткий ответ**

React должен получить новое значение через setter, чтобы запланировать render. При мутации на месте ссылка может
остаться той же, а UI и memoization начнут вести себя непредсказуемо.

**Полный ответ**

React сравнивает новое значение с предыдущим через `Object.is`. Если передать объект обратно после мутации, React может
пропустить обновление. Старые обработчики получат измененный объект, а кеш вычислений при прежней ссылке может сохранить
старый результат.

```tsx
const [cart, setCart] = useState({quantity: 1});

// Ошибочный обработчик: ссылка не меняется.
const wrongIncrease = () => {
    cart.quantity += 1;
    setCart(cart);
};

// Правильный обработчик:
const increase = () => setCart((previous) => ({...previous, quantity: previous.quantity + 1}));
```

Для вложенных значений копируем только изменяемый путь. Например, при изменении позиции заказа создаем новый массив,
новый объект позиции и при необходимости новый объект ее вложенных полей. Остальные позиции сохраняют ссылки, что
позволяет `memo` и другим механизмам сравнения пропускать ненужную работу. Глубокое клонирование всего дерева не
требуется.

![Одинаковая ссылка на измененный объект и новая ссылка при неизменяемом обновлении](assets/state-reference-update.png)

На интервью полезно отличать мутацию своего нового локального объекта от мутации объекта, уже переданного в state.
Первая допустима, пока объект никому не доступен; вторая нарушает семантику снимка состояния.
[Документация React](https://react.dev/learn/updating-objects-in-state).

</td></tr></table>

</details>

<details>
<summary>Почему Angular-разработчику важно не пытаться писать React как Angular?</summary><br>
<table><tr><td>

**Короткий ответ**

Если переносить Angular-привычки напрямую, можно получить лишние service abstractions, неуместный Context, effects для
обычных вычислений и тяжелые формы без нужды. Лучше принять React-модель: props down, callbacks up, immutable state,
hooks для reusable UI logic.

**Полный ответ**

Сначала определите, кто владеет изменяемыми данными. Если корзина нужна одному экрану, ее состояние можно оставить
локальным; если нескольким соседним компонентам — поднять к ближайшему общему родителю. Context удобен для передачи
зависимостей или настроек по дереву, но сам по себе не является менеджером состояния.

Типичная ошибка — завести отдельное состояние для отфильтрованного списка и синхронизировать его с массивом и поисковой
строкой через `useEffect`. При смене строки рендер сначала получает старый список, а затем эффект запускает еще одно
обновление. Если фильтрация недорогая, вычисляйте список при рендере. Это та же задача, которую в Angular часто решают с
помощью `computed`, хотя модель выполнения отличается.

Для подписки на внешний источник `useEffect` уместен: нужно синхронизировать подписку с актуальными параметрами и
вернуть cleanup. Операцию, вызванную нажатием кнопки, лучше выполнить в обработчике события, чтобы повторный рендер не
означал повторное выполнение операции. Custom hook имеет смысл, когда у логики есть повторное применение или
самостоятельный контракт; отдельный класс-сервис не обязателен.

[Когда эффект не нужен](https://react.dev/learn/you-might-not-need-an-effect).

</td></tr></table>

</details>

<details>
<summary>React - это framework или library?</summary><br>
<table><tr><td>

**Короткий ответ**

React чаще называют library для UI layer. Он помогает описывать component tree и rendering, но routing, forms, HTTP,
state management и project architecture выбираются отдельно. Angular дает больше решений из коробки: router, forms, DI,
HTTP integration, CLI conventions.

**Полный ответ**

React описывает, как построить и обновить дерево компонентов на основании props, state и context. `react-dom` связывает
это дерево с DOM; другой renderer может использовать ту же модель компонентов для другой платформы. React не назначает
URL компонентам и не определяет, где хранить сессию пользователя.

Например, `createRoot` может смонтировать виджет корзины внутри HTML-страницы, обслуживаемой вообще не
React-приложением. Если затем нужен отдельный экран товара по `/products/42`, библиотека рендеринга не начнет сама
разбирать URL: нужна маршрутизация, код приложения или готовый framework. React Router в declarative mode сопоставляет
путь с компонентом, а Next.js добавляет правила маршрутизации, серверного исполнения и сборки.

На интервью полезно различать React, renderer и framework на его основе. Vite тоже не заменяет framework: он отвечает
прежде всего за разработку и сборку.
[Рекомендации React по созданию приложений](https://react.dev/learn/creating-a-react-app) описывают обе возможности:
готовый framework и самостоятельную сборку стека.

</td></tr></table>

</details>

<details>
<summary>Чем React Context отличается от Angular DI?</summary><br>
<table><tr><td>

**Короткий ответ**

Context передает конкретное значение через React tree. Angular DI резолвит зависимости через injectors и tokens. DI
лучше подходит для сервисов и инфраструктурных зависимостей, Context - для значений, связанных с UI-деревом.

**Полный ответ**

Практическое отличие проявляется при выборе области жизни зависимости. В Angular провайдер на уровне компонента может
создать отдельный сервис для каждого экземпляра этого компонента; дочерние инжекторы разрешают токен в пределах своей
видимости. При уничтожении инжектора Angular уничтожает связанные с ним зарегистрированные экземпляры.

В React провайдер не владеет созданием и уничтожением объекта, который получает в `value`. Допустим, два экземпляра
редактора используют один внешний API-клиент, но отдельные черновики. Клиент можно передать общим Context, а черновик
хранить в состоянии каждого редактора. Если редактор удален из дерева, React удалит его состояние и выполнит cleanup
эффектов. Но удаление провайдера само по себе не вызовет метод `dispose` произвольного объекта в `value`.

Поэтому при подключении подписок или сокетов в React ответственность за регистрацию и очистку лежит на владельце ресурса
(например, на effect с cleanup). В Angular для привязки очистки к жизни контекста инжекции предусмотрен `DestroyRef`.
При тестировании обоих подходов проверяйте не только подмену зависимости, но и освобождение ресурса.

См. [Angular: DestroyRef](https://angular.dev/api/core/DestroyRef),
[React: useEffect](https://react.dev/reference/react/useEffect).

</td></tr></table>

</details>

<details>
<summary>Чем React forms отличаются от Angular Reactive Forms?</summary><br>
<table><tr><td>

**Короткий ответ**

React не дает встроенной формы уровня Angular Reactive Forms. Можно собрать controlled inputs на state, использовать
uncontrolled inputs или взять библиотеку. В Angular Reactive Forms модель формы является частью framework API.

**Полный ответ**

У управляемого поля в React источником значения является состояние компонента: `value` передается в input, а `onChange`
обновляет состояние. Неуправляемое поле хранит текущее значение в DOM; `defaultValue` задает начальное значение, а при
отправке можно прочитать `FormData`.

В Angular Reactive Forms источником значения, статуса и флагов служит `FormControl` (или группа контролов). Директива
`[formControl]` синхронизирует модель с полем; валидация и события являются контрактом Forms API. В React проверки,
признаки посещения и правила сброса нужно реализовать или взять у библиотеки. Для простой формы достаточно локального
состояния.

```tsx
import React, {useState} from 'react';

export function NameEditor() {
    const [name, setName] = useState('Анна');
    const valid = name.trim().length > 0;

    return (
        <form onReset={() => setName('Анна')}>
            <label>
                Имя
                <input
                    name="name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                />
            </label>
            <label>
                Комментарий
                <input
                    name="comment"
                    defaultValue=""
                />
            </label>
            <button
                type="submit"
                disabled={!valid}
            >
                Сохранить
            </button>
            <button type="reset">Сбросить</button>
        </form>
    );
}
```

Пример показывает ввод и сброс, обработчик сохранения опущен. Кнопка сохранения зависит от текущего имени. Если убрать
обновление в `onChange`, введенный текст будет возвращаться к значению из состояния. Комментарий можно прочитать через
`new FormData(form).get('comment')`. У управляемого поля сброс должен изменить состояние: это делает `onReset`. У
неуправляемого комментария сброс выполняет браузер.

![Источники значения в управляемом и неуправляемом поле](assets/react-form-ownership.png)

В Angular аналогичный сброс модели:

```ts
import {FormControl, Validators} from '@angular/forms';

const name = new FormControl('Анна', {
    nonNullable: true,
    validators: Validators.required,
});

name.setValue('');
name.markAsTouched();
name.reset(); // Анна, valid, untouched
```

Здесь `nonNullable` также определяет значение сброса без аргумента. Без него контрол по умолчанию сбрасывается в `null`.
Проверка на пробельное имя в примере React намеренно строже стандартного `Validators.required`, который проверяет
отсутствие значения, а не пробелы. Для реального сохранения в обоих случаях отдельно обрабатывайте ожидающий запрос,
ошибку сервера и повторную отправку.

[React: input](https://react.dev/reference/react-dom/components/input),
[React: form reset](https://react.dev/reference/react-dom/requestFormReset),
[Angular: Reactive Forms](https://angular.dev/guide/forms/reactive-forms).

</td></tr></table>

</details>

<details>
<summary>Что важно учесть при выборе React Router после Angular Router?</summary><br>
<table><tr><td>

**Короткий ответ**

React Router - отдельный выбор стека. Angular Router - официальный router с guards, resolvers, DI и lazy loading как
частью Angular architecture.

**Полный ответ**

Не переноси Angular guard механически в родительский loader React Router. Родительский и дочерний loaders могут
выполняться параллельно; пока первый проверяет доступ, второй уже может начать загрузку данных.

Например, при открытии `/private/42` родительский loader возвращает redirect на страницу входа. Это предотвращает показ
итогового маршрута, но не гарантирует, что дочерняя загрузка не началась. Каждый защищенный серверный loader/action или
API должен самостоятельно проверять полномочия, если эта проверка не выполнена подходящим серверным middleware.

![Почему redirect из родительского loader не останавливает дочернюю загрузку](assets/react-router-parent-redirect.png)

В тесте с `createMemoryRouter` задержи ответ родительского loader и проверь число обращений к дочернему. После redirect
URL должен стать `/login`, но отдельный тест должен доказать отсутствие чтения защищенных данных при отказе в доступе.
См. [React Router: Data Loading](https://reactrouter.com/start/framework/data-loading).

</td></tr></table>

</details>

<details>
<summary>Чем React state отличается от Angular signals?</summary><br>
<table><tr><td>

**Короткий ответ**

React state обновляется setter-ом и вызывает render component subtree. Angular signals хранят reactive value и точнее
связывают чтения с зависимостями. В обоих случаях важно не мутировать объекты незаметно.

**Полный ответ**

React передает функции компонента снимок состояния текущего render. Setter ставит обновление в очередь; локальная
переменная из этого render не меняется. Angular Signal предоставляет функцию чтения текущего значения, а `set` и
`update` синхронно изменяют значение сигнала (это не означает немедленную перерисовку DOM).

```tsx
import {useState} from 'react';

export function Counter() {
    const [count, setCount] = useState(0);

    function addTwo() {
        setCount(count + 1);
        setCount(count + 1);
    }

    return <button onClick={addTwo}>{count}</button>;
}
```

При начальном нуле один клик покажет 1: оба вызова передали одно и то же число. Чтобы прибавить два, используйте два
функциональных обновления `setCount(previous => previous + 1)`: React применит их последовательно.

```ts
import {signal} from '@angular/core';

const count = signal(0);

count.update((value) => value + 1);
count.update((value) => value + 1);

console.log(count()); // 2
```

Если сигнал читается в шаблоне, Angular учитывает эту зависимость при обновлении представления. В React setter планирует
новый render; он не меняет уже созданные замыкания. Обе модели требуют аккуратности при изменении объектов, потому что
идентичность ссылки может участвовать в проверке изменений.

![Два обновления состояния React и Angular](assets/react-angular-state-updates.png)

Подробнее: [очередь обновлений React](https://react.dev/learn/queueing-a-series-of-state-updates),
[Angular Signals](https://angular.dev/guide/signals).

</td></tr></table>

</details>

<details>
<summary>Почему React-приложения чаще имеют больше вариантов архитектуры?</summary><br>
<table><tr><td>

**Короткий ответ**

React намеренно покрывает меньше слоев. Команда сама выбирает router, data fetching, forms, state manager, styling и SSR
framework. Это гибко, но требует явных соглашений.

**Полный ответ**

Причина в отсутствии единственного обязательного контракта для уровня приложения. В SPA маршрутизатор может управлять
только выбором экрана, а загрузку и кеширование данных выполняет отдельный слой. В framework другой вариант: маршрут
объединяет данные, обработку ошибок, loading UI и разбиение кода. Оба используют React-компоненты.

Например, для внутреннего каталога с REST API можно оставить обычный браузерный router и кешировать запрос товара
отдельно. Если тот же каталог должен отдавать поисковому роботу готовую страницу, потребуется серверный рендеринг или
генерация HTML. Выбор влияет на то, где выполняются запросы и доступны ли секреты сервера, а не только на синтаксис
компонентов.

Договоренности нужны на границе ответственности: кто владеет маршрутом, где находится состояние запроса, какие операции
выполняются на сервере. Иначе при смене библиотеки придется менять не только импорты, но и логику экранов, обработку
ошибок и тесты.
[Руководство React по самостоятельной сборке приложения](https://react.dev/learn/build-a-react-app-from-scratch)
разбирает эти связи.

</td></tr></table>

</details>

### Разные React-стеки

<details>
<summary>Какие технологии чаще встречаются вокруг React?</summary><br>
<table><tr><td>

**Короткий ответ**

React сам по себе закрывает UI layer, поэтому вокруг него команда выбирает router, data fetching, forms, styling,
testing, auth, hosting и иногда fullstack framework. Это не список библиотек для заучивания. На интервью важнее
объяснить, какие требования продукта влияют на выбор и чем этот подход отличается от Angular platform.

**Полный ответ**

Удобнее перечислять технологии по задаче, а не составлять универсальный список зависимостей.

| Задача                 | Возможное решение | За что отвечает                        |
| ---------------------- | ----------------- | -------------------------------------- |
| URL и переходы         | React Router      | Сопоставление пути, параметры, история |
| Общие серверные данные | TanStack Query    | Кеш, повторный запрос, сброс кеша      |
| Сложные формы          | React Hook Form   | Регистрация полей и управление формой  |
| Сборка SPA             | Vite              | Dev server, модули, production bundles |
| Серверный рендеринг    | Next.js           | Маршруты и исполнение на сервере       |
| Проверка интеграции    | Playwright        | Действия пользователя в браузере       |

Не все уровни нужны в каждом проекте. Например, если на странице одна форма из двух полей, состояния React и нативного
`form` может хватить. Для личного кабинета с авторизацией важно отдельно решить, кто проверяет доступ к данным: наличие
роутера или state manager не делает клиентскую проверку безопасной. Сервер обязан проверять права на каждый защищенный
запрос.

</td></tr></table>

</details>

### Выбор React-стека

<details>
<summary>Почему в React нужно выбирать больше библиотек, чем в Angular?</summary><br>
<table><tr><td>

**Короткий ответ**

Angular - framework с большим количеством официальных решений: router, forms, DI, HTTP integration, CLI conventions.
React чаще является UI library, вокруг которой команда собирает стек. Поэтому в React-интервью часто спрашивают не
только React Core, но и routing, server state, forms, styling, testing, SSR, auth и hosting.

**Полный ответ**

Различается прежде всего место, где принимается решение. Angular Router поставляется как официальный пакет
`@angular/router`, но его все равно надо подключить через `provideRouter`. React-компонент ничего не знает о URL, пока
приложение не подключит маршрутизатор.

Например, минимальный маршрут товара в React Router:

```tsx
import {BrowserRouter, Route, Routes, useParams} from 'react-router';

function Product() {
    const {id} = useParams();

    return <h1>Товар {id}</h1>;
}

export function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route
                    path="/products/:id"
                    element={<Product />}
                />
            </Routes>
        </BrowserRouter>
    );
}
```

При открытии `/products/42` параметр `id` получит значение `42`. Сам `React` эту возможность не предоставляет. Чтобы
прямая загрузка вложенного адреса работала у SPA, HTTP-сервер также должен вернуть HTML приложения на этом пути.
Маршрутизатор сработает уже после загрузки JavaScript, а не вместо серверной настройки.
[React Router: routing](https://reactrouter.com/start/declarative/routing).

![Маршрут товара: связь браузера, маршрутизатора и компонента](assets/react-routing-layer.png)

</td></tr></table>

</details>

<details>
<summary>Какие решения Angular дает из коробки, а React оставляет команде?</summary><br>
<table><tr><td>

**Короткий ответ**

Angular дает официальный router, forms API, DI, HttpClient, CLI, application builder и opinionated project structure. В
React обычно отдельно выбирают React Router или framework router, TanStack Query или другой data layer, form library,
styling strategy, test stack и deployment model.

**Полный ответ**

Angular предлагает согласованный набор пакетов: `@angular/router` для навигации, `@angular/forms` для форм,
`@angular/common/http` для HTTP-запросов, встроенный механизм DI и Angular CLI для жизненного цикла проекта. Это
отдельные модули платформы, а не обещание, что каждый используется во всех приложениях.

Например, Angular-клиент может подключить `provideHttpClient` и передать общий interceptor для обработки технических
заголовков. В React можно использовать стандартный `fetch`, собственный клиент или библиотеку запросов. Если команда
выбрала TanStack Query, он управляет состоянием и кешем запроса, но само HTTP-взаимодействие все равно задается функцией
запроса. В обоих случаях правила доступа остаются серверными.

У Angular тоже есть пространство выбора: дизайн-система, сложный глобальный store, мониторинг, E2E и интеграция с
backend не обязательно определены framework. Сравнивать следует состав платформы и объем дополнительных командных
соглашений, а не считать количество импортов. [Пакеты Angular](https://angular.dev/reference/configs/npm-packages),
[HTTP-клиент](https://angular.dev/guide/http).

</td></tr></table>

</details>

<details>
<summary>Почему это одновременно плюс и минус?</summary><br>
<table><tr><td>

**Короткий ответ**

Плюс в том, что можно подобрать стек под продукт: SPA, content site, dashboard, fullstack app или mobile. Минус в том,
что команда должна принимать больше архитектурных решений и поддерживать их consistency. Без соглашений React-проект
быстро превращается в набор локальных предпочтений.

**Полный ответ**

Плюс в том, что можно подобрать стек под продукт: SPA, content site, dashboard, fullstack app или mobile. Минус в том,
что команда должна принимать больше архитектурных решений и поддерживать их consistency. Без соглашений React-проект
быстро превращается в набор локальных предпочтений.

</td></tr></table>

</details>

<details>
<summary>Как отвечать на интервью, если спрашивают "какой React-стек выбрать"?</summary><br>
<table><tr><td>

**Короткий ответ**

Начните с требований: SPA или SSR, SEO, сложность форм, объем server state, дизайн-система, уровень команды, monorepo,
deployment target, accessibility и testing. Хороший ответ не называет одну любимую библиотеку, а показывает критерии
выбора и trade-offs.

**Полный ответ**

Начните с двух уточнений: какой продукт строим и кто будет поддерживать его после запуска. Затем назовите конкретное
решение и его границы. Например, для внутреннего кабинета с существующим REST API, авторизацией на сервере и без
публичных индексируемых страниц я бы начал с React, Vite, TypeScript, роутера, одного query layer и существующей
дизайн-системы. Полноценный SSR-сервер добавляет операционную стоимость, которую в этом сценарии еще нужно оправдать.

Для публичного каталога со страницами, которые должны быть доступны поисковому роботу и быстро показывать основное
содержание, рассмотрел бы фреймворк с серверным или статическим рендерингом. Выбор конкретного способа зависит от того,
как часто меняются данные и нужны ли персональные результаты первого запроса.

Хороший ответ включает проверяемые условия: допустимое время появления контента, работу прямой ссылки, ошибки API,
доступность и возможность выпуска или отката. Назовите также одну альтернативу, которую сознательно отвергаете, и
почему. Если интервьюер меняет условия задачи, пересмотрите решение вместо защиты любимого пакета.

</td></tr></table>

</details>

<details>
<summary>Почему Angular-разработчику важно понимать React ecosystem?</summary><br>
<table><tr><td>

**Короткий ответ**

Даже без перехода на React это помогает обсуждать micro frontends, shared design systems, hiring, architecture reviews и
frontend platform decisions. Angular-разработчику важно понимать, где Angular дает встроенный контракт, а где React
команда создает контракт сама.

**Полный ответ**

На уровне архитектуры это позволяет сопоставлять реальные границы ответственности, а не названия API. Angular DI,
например, дает иерархию областей жизни и разрешение зависимостей; React Context передает значение через дерево
компонентов. Передача одних и тех же данных возможна в обоих случаях, но механизмы уничтожения и обновления отличаются.

Если общая дизайн-система нужна двум командам, договоритесь о результате, понятном без знания фреймворка: контракте
событий, доступном имени, поведении при отключенном состоянии, теме и фокусе. Проверить проблему можно на DOM и в
браузере, даже если исходный компонент написан на другом стеке.

На интервью полезно уметь назвать, чего не знаете. Понимание того, кто отвечает за роутер, запросы, формы и lifecycle,
помогает читать чужой PR, выбирать способ интеграции и оценивать реальные затраты перехода. Оно не означает, что Context
является заменой всего Angular DI, а сравнение двух компонентных библиотек само по себе доказывает преимущество
фреймворка.

</td></tr></table>

</details>

### Старт проекта

<details>
<summary>Как выбрать старт проекта?</summary><br>
<table><tr><td>

**Короткий ответ**

Краткая суть раскрыта в полном ответе с кодом или практическим примером.

**Полный ответ**

| Ситуация                                           | Подход                      |
| -------------------------------------------------- | --------------------------- |
| SPA, админка, internal app                         | Vite + React + TypeScript   |
| SSR, SSG, SEO, fullstack routing                   | Next.js                     |
| Content/static site с минимумом JS                 | Astro                       |
| Type-safe fullstack routing вокруг TanStack Router | TanStack Start              |
| Router с loaders/actions и framework mode          | React Router framework mode |

</td></tr></table>

</details>

<details>
<summary>Когда выбрать Vite + React + TypeScript?</summary><br>
<table><tr><td>

**Короткий ответ**

Когда нужен быстрый SPA-проект: админка, внутренний интерфейс, кабинет, прототип или учебный проект. Vite дает простой
dev server и build setup, но не решает SSR, file-based routing и backend-задачи сам по себе.

**Полный ответ**

Если личный кабинет уже получает данные из отдельного API, а серверный HTML для каждой страницы не требуется, достаточно
обычной SPA. Vite отвечает за сборку и сервер разработки; маршруты, авторизация и кэш запросов выбираются отдельно.
TypeScript помогает описывать контракты, но сервер все равно должен проверять входные данные.

При публикации по адресу `/cabinet/` стоит настроить публичный путь для ресурсов сборки:

```ts
import {defineConfig} from 'vite';

export default defineConfig({
    base: '/cabinet/',
});
```

При таком конфиге Vite формирует ссылки вроде `/cabinet/assets/index-....js`. Для React Router отдельно задается
`basename="/cabinet"`, если используется BrowserRouter. Иначе роутер и сервер могут по-разному трактовать путь.
Проверьте прямое открытие `/cabinet/orders/42` и обновление страницы на production-хостинге. Даже рабочий dev server не
гарантирует, что этот сценарий пройдет после сборки.

Еще одно ограничение: значения `import.meta.env.VITE_*` подставляются в клиентский bundle. URL API можно туда
передавать, секретный ключ нельзя. Для смены окружения без пересборки нужна отдельная публичная runtime-конфигурация.

[Vite: production build](https://vite.dev/guide/build), [переменные и режимы](https://vite.dev/guide/env-and-mode.html),
[BrowserRouter](https://reactrouter.com/api/declarative-routers/BrowserRouter).

</td></tr></table>

</details>

<details>
<summary>Когда выбрать Next.js?</summary><br>
<table><tr><td>

**Короткий ответ**

Next.js подходит, когда важны SSR, SSG, SEO, file-based routing, server-side data fetching или fullstack-подход в одном
репозитории. В отличие от Vite SPA, это framework вокруг React со своими routing, cache и deployment trade-offs.

**Полный ответ**

Next.js стоит рассматривать, когда одному приложению нужны публичные страницы с исходным HTML, серверные данные и
интерактивные личные кабинеты. Например, каталог магазина можно отрисовать на сервере, а в корзине держать локальное
состояние React.

В App Router страницы и layout по умолчанию являются серверными компонентами. Они могут читать данные на сервере, но не
используют `useState` и обработчики браузерных событий. Клиентский компонент с `'use client'` нужен для интерактивности.
Его первоначальный HTML тоже может быть сгенерирован на сервере.

Перед выбором проверяют режимы рендеринга и кеширования конкретных маршрутов, изоляцию персонализированных данных,
возможность деплоя на выбранном хостинге. SSR не гарантирует высокую скорость: большой клиентский бандл и медленные
запросы останутся проблемой. Для статического HTML без серверных функций возможен static export, но у него есть
ограничения.

[Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components) ·
[Static exports](https://nextjs.org/docs/app/guides/static-exports)

</td></tr></table>

</details>

<details>
<summary>Чем Next.js отличается от Vite SPA?</summary><br>
<table><tr><td>

**Короткий ответ**

Vite SPA обычно рендерит приложение на клиенте и требует отдельного решения для routing/data/backend. Next.js добавляет
server rendering, file-based routing, server components и server functions. Это больше возможностей, но и больше
framework-specific правил.

**Полный ответ**

Обычная Vite SPA загружает HTML с точкой монтирования React и клиентский bundle. Vite сам по себе не обязывает
использовать CSR: у него есть и SSR API, однако приложение и его сервер нужно собрать отдельно.

В Next.js App Router маршруты определяются файлами, а серверные компоненты могут выполняться в серверном окружении.
Интерактивные части выделяются в клиентские компоненты с директивой `'use client'`. Это граница графа модулей, а не
обещание, что компонент никогда не участвует в серверном рендеринге.

| Что требуется                                    | Вариант                                                  |
| ------------------------------------------------ | -------------------------------------------------------- |
| Личный кабинет, существующий REST API            | Vite SPA, если запросы можно выполнять из браузера       |
| Документация с заранее известными страницами     | Next.js static export может сформировать HTML при сборке |
| Персональная страница по cookie на каждый запрос | Next.js с серверным runtime или другое приложение с SSR  |

Важная деталь: Server Components не означают, что обязательно нужен работающий Node.js-сервер. При статическом экспорте
Next.js выполняет их на этапе сборки и выпускает HTML, CSS и JS. Но возможности, зависящие от запроса, например чтение
cookie пользователя для персонализации, требуют сервера и недоступны просто в папке `out`. Отдельно нужно проверить
политику кэширования и отсутствие персональных данных в общих статических артефактах.

[Next.js: Server и Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components),
[static exports](https://nextjs.org/docs/app/guides/static-exports), [Vite SSR](https://vite.dev/guide/ssr).

</td></tr></table>

</details>

<details>
<summary>Когда может подойти Astro?</summary><br>
<table><tr><td>

**Короткий ответ**

Astro уместен для content-heavy и static сайтов, где важно доставлять минимум JavaScript. React-компоненты можно
использовать точечно как islands, но приложение не обязано становиться полноценной React SPA.

**Полный ответ**

Например, в каталоге статей почти вся страница состоит из текста, иллюстраций и ссылок. React нужен только для
калькулятора или поиска. Astro позволяет сгенерировать HTML для всей страницы, а гидратировать только интерактивные
участки. Отдельные острова имеют самостоятельный жизненный цикл.

```tsx
import {useState} from 'react';

export default function Counter({name}: {name: string}) {
    const [count, setCount] = useState(0);

    return (
        <button onClick={() => setCount((value) => value + 1)}>
            {name}: {count}
        </button>
    );
}
```

В шаблоне Astro (`index.astro`) можно выбрать, какой из двух экземпляров получит гидратацию:

```astro
---
import Counter from '../components/Counter';
---

<Counter name="Статический" />
<Counter
    name="Интерактивный"
    client:load
/>
```

Оба счетчика присутствуют в сгенерированном HTML. Но первый остается статической кнопкой без обработчика React, а второй
после загрузки JS увеличивает число при нажатии. Статическую кнопку в примере оставили специально для сравнения; в
реальном интерфейсе не нужно показывать неработающие интерактивные элементы.

Для виджета ниже первого экрана может подойти `client:visible`; необходимо проверить доступность и момент, когда
становятся доступны обработчики. Если почти вся страница представляет собой сложный рабочий экран с общим состоянием,
разделение на множество независимых островов может усложнить передачу состояния. Astro также поддерживает рендеринг по
запросу с адаптером: выбирать его только как статический генератор неправильно.

[Astro Islands](https://docs.astro.build/en/concepts/islands/),
[client-директивы](https://docs.astro.build/en/reference/directives-reference/#client-directives).

</td></tr></table>

</details>

<details>
<summary>Почему React fundamentals все равно нужны, даже если проект на Next.js?</summary><br>
<table><tr><td>

**Короткий ответ**

Next.js добавляет routing, server rendering, cache и fullstack conventions, но компоненты, props, state, hooks, events,
keys и composition остаются React. Без React fundamentals разработчик будет путать framework-specific правила с базовой
моделью UI.

**Полный ответ**

Фреймворк управляет маршрутами, серверной частью и загрузкой ресурсов, но не отменяет модель React. Например, если
карточка товара использует индекс массива как `key`, то после сортировки ее локальное состояние может оказаться в другой
карточке. Next.js не исправит идентичность компонентов.

В клиентских компонентах остаются правила работы со state, props, хуками и эффектами. Серверный компонент не может
вызвать `useState`: интерактивное состояние надо переместить в клиентский компонент. При переходе через
серверно-клиентскую границу props должны поддерживать сериализацию React; нельзя передать произвольное замыкание с
секретом.

На интервью разделяйте две задачи: как React сохраняет состояние элемента и как Next.js определяет, где этот элемент
выполняется. Например, изменение `key` сбрасывает состояние React независимо от маршрутизатора.

[Preserving and Resetting State](https://react.dev/learn/preserving-and-resetting-state) ·
[Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components)

</td></tr></table>

</details>

<details>
<summary>Что такое TanStack Start?</summary><br>
<table><tr><td>

**Короткий ответ**

TanStack Start - fullstack framework из TanStack ecosystem вокруг TanStack Router. Его обычно рассматривают, когда
команде важны type-safe routing, loaders и интеграция с TanStack Query без перехода в Next.js-модель.

**Полный ответ**

TanStack Router задает типизированные маршруты, параметры поиска и loaders. TanStack Start добавляет серверный рендеринг
документа, streaming, серверные функции и сборку для клиента и сервера. TanStack Query можно использовать для кеша
серверных данных, но он не заменяет router.

Пример: маршрут списка заявок получает фильтры из валидированных search params, loader загружает список, а серверная
функция меняет статус заявки. На сервере необходимо проверить доступ пользователя к заявке независимо от того, была ли
кнопка доступна в UI.

Если проект уже состоит из SPA на TanStack Router и отдельного API, переход на Start оправдан конкретной потребностью в
серверном рендеринге или серверных функциях. Иначе достаточно router и HTTP-клиента. При сравнении с Next.js проверьте
требования к runtime, деплою, кешу, streaming и тестированию.

[Документация TanStack Start](https://tanstack.com/start/latest/docs/framework/react/overview)

</td></tr></table>

</details>

<details>
<summary>Чем React Router library mode отличается от framework mode?</summary><br>
<table><tr><td>

**Короткий ответ**

В library mode React Router - это router для client-side navigation внутри приложения. В framework mode он становится
ближе к application framework: появляются file routes, loaders, actions, server rendering и conventions вокруг данных.

**Полный ответ**

У React Router три режима. Термин library mode обычно объединяет варианты, где разработчик сам подключает роутер к
приложению.

| Режим       | Что добавляет                                                                                      | Кто управляет сборкой   |
| ----------- | -------------------------------------------------------------------------------------------------- | ----------------------- |
| Declarative | Сопоставление URL, Link, Navigate, Outlet                                                          | Приложение              |
| Data        | Loader, action, pending state, fetcher, обработка ошибок                                           | Приложение              |
| Framework   | Data Mode и Vite-плагин с модулями маршрутов, генерацией типов, splitting и стратегиями рендеринга | Интеграция React Router |

Например, внутреннему SPA с отдельным API может хватить Data Mode: loader читает список до рендера, action обновляет
запись, router повторно загружает данные. Для этого не нужны file routes и серверный runtime React Router.

Framework Mode выбирают ради соглашений сборки, загрузки и рендеринга. При отключенном SSR возможен SPA-режим, но
серверные и клиентские loaders/actions отличаются: в браузере нельзя размещать секреты или напрямую обращаться к
серверной БД. См. [Picking a Mode](https://reactrouter.com/start/modes) и
[SPA Mode](https://reactrouter.com/how-to/spa).

</td></tr></table>

</details>

### Package manager и monorepo

<details>
<summary>Чем npm, pnpm и Bun отличаются на уровне выбора для проекта?</summary><br>
<table><tr><td>

**Короткий ответ**

npm - самый стандартный и предсказуемый выбор. pnpm часто выбирают за скорость, строгую модель зависимостей и экономию
места. Bun - более широкий toolchain, но перед выбором нужно оценить зрелость, совместимость и CI/deployment.

**Полный ответ**

Все три могут устанавливать пакеты из npm-реестра. Разница для проекта в раскладке зависимостей, файле фиксации версий,
работе со скриптами установки и поддержке окружения:

| Инструмент | Файл фиксации       | Установка в CI                   | Особенность                                                                             |
| ---------- | ------------------- | -------------------------------- | --------------------------------------------------------------------------------------- |
| npm        | `package-lock.json` | `npm ci`                         | Поставляется с Node.js, обычно поднимает совместимые зависимости в общий `node_modules` |
| pnpm       | `pnpm-lock.yaml`    | `pnpm install --frozen-lockfile` | Хранилище содержимого и изолированное дерево по умолчанию                               |
| Bun        | `bun.lock`          | `bun install --frozen-lockfile`  | Помимо менеджера пакетов содержит среду исполнения, сборщик и тестовый раннер           |

Bun можно использовать только для установки и оставить Node.js для выполнения приложения. Переход на другой runtime
является отдельным решением: проверьте нативные зависимости, сборку React, тесты, SSR и production-контейнер.

Выбирайте по холодной и повторной установке в вашем CI, объему кэша, поведению peer-зависимостей и совместимости
скриптов, а не по чужому бенчмарку. Зафиксируйте версию менеджера и один lockfile в репозитории. Не смешивайте
обновления через npm и pnpm в одном проекте.

Документация: [npm ci](https://docs.npmjs.com/cli/commands/npm-ci/), [pnpm install](https://pnpm.io/cli/install),
[Bun install](https://bun.com/docs/pm/cli/install).

</td></tr></table>

</details>

<details>
<summary>Когда достаточно npm?</summary><br>
<table><tr><td>

**Короткий ответ**

Когда проект небольшой, команда не упирается в скорость install, нет сложного monorepo и важна максимальная
предсказуемость окружения. Для интервью это нормальный boring default, а не признак слабого стека.

**Полный ответ**

Для одного Vite/React-приложения, где установка занимает приемлемое время, обычно нет причины менять менеджер пакетов.
npm поддерживает workspaces, поэтому даже несколько пакетов не требуют автоматически переходить на pnpm.

Разделите две операции: разработчик обновляет зависимости и коммитит новый `package-lock.json`; CI воспроизводит
установку из него:

```bash
npm ci
npm run build
npm test
```

`npm ci` начинает с чистого `node_modules` и не обновляет lockfile. Если в манифесте появилась новая отсутствующая в
зафиксированном графе зависимость, установка завершится ошибкой. В локальной проверке npm 11.21.3 это подтвердилось;
однако изменение прямой зависимости, которая уже была зафиксирована транзитивно в той же версии, не обязательно вызовет
ошибку. Поэтому прохождение `npm ci` не заменяет ревью изменений манифеста и lockfile.

На CI важна также одинаковая версия Node.js и npm, конфигурация peer-зависимостей и одинаковые настройки установки.
Lockfile фиксирует зависимости, но не делает идентичными разные операционные системы и нативные сборки. Если установка
действительно стала узким местом, измерьте ее на реальном проекте и только потом сравните альтернативы.

</td></tr></table>

</details>

<details>
<summary>Когда pnpm может быть лучше?</summary><br>
<table><tr><td>

**Короткий ответ**

pnpm хорош для monorepo, больших dependency trees и команд, где важны быстрые install и строгая проверка неявных
зависимостей. Angular-разработчику это обычно понятно через workspace-мышление и shared tooling.

**Полный ответ**

В большом workspace pnpm хранит файлы пакетов по содержимому, переиспользуя их между установками. В проектах с типичной
изолированной раскладкой прямые зависимости доступны в `node_modules` приложения через ссылки, а транзитивные
зависимости доступны пакетам, которые их объявили. При этом можно настроить и другие варианты раскладки.

Например, учебное приложение объявило только `demo-wrapper`, а `demo-wrapper` зависит от `demo-leaf`. Сам `demo-wrapper`
импортирует `demo-leaf` корректно. Если приложение напрямую импортирует `demo-leaf`, этот импорт может случайно работать
после поднятия пакета в общий каталог npm, но в изолированной раскладке pnpm он завершится ошибкой. Такую зависимость
называют неявной (phantom dependency).

![Разница поднятой и изолированной раскладки зависимостей](assets/react-dependency-layout.png)

В локальном примере с npm 11.21.3 и pnpm 11.25.0 обертка работала в обоих случаях; прямой доступ к необъявленному пакету
работал в npm, а pnpm возвращал `MODULE_NOT_FOUND`. После явного добавления `demo-leaf` в зависимости приложения импорт
заработал и в pnpm.

Это полезная причина выбрать pnpm для workspace с публикуемыми библиотеками: локальная сборка должна использовать
зависимости, объявленные в манифесте пакета. Но изолированная раскладка не заменяет проверку опубликованного архива в
отдельном потребителе. Не исправляйте каждый сломанный импорт глобальным поднятием зависимостей: сначала проверьте
манифест и совместимость инструмента. Подробнее:
[структура node_modules в pnpm](https://pnpm.io/symlinked-node-modules-structure).

</td></tr></table>

</details>

<details>
<summary>Когда нужен monorepo?</summary><br>
<table><tr><td>

**Короткий ответ**

Когда несколько приложений и библиотек должны вместе версионироваться, переиспользовать design tokens, shared UI, domain
logic или tooling. Если в репозитории один маленький app, monorepo может добавить лишнюю сложность.

**Полный ответ**

Monorepo оправдан, когда изменение общего контракта часто требует небольших правок сразу в нескольких приложениях.
Например, команда меняет тип цены в общей библиотеке и адаптирует React-витрину и Angular-админку в одном PR. CI
проверяет оба потребителя до мержа.

В одном репозитории проще поддерживать общие линтеры, версии инструментов и правила архитектуры. Это не обязывает
выпускать приложения одновременно: каждое может иметь собственный deployment и жизненный цикл. Если библиотеки
публикуются отдельно, им по-прежнему нужны публичные контракты и версия.

Если продукты почти не связаны, имеют разные права доступа или редко меняют общие пакеты, несколько репозиториев могут
быть проще. Начните с обычного workspace менеджера пакетов; отдельный оркестратор задач нужен, когда появляются
зависимости задач, повторные сборки и дорогой CI.

</td></tr></table>

</details>

<details>
<summary>Чем Turborepo отличается от Nx?</summary><br>
<table><tr><td>

**Короткий ответ**

Turborepo чаще воспринимается как task pipeline и cache для JS/TS monorepo. Nx - более полноценная monorepo platform с
project graph, generators, affected commands и сильной историей в Angular. Поэтому Angular-разработчику часто проще
понять Nx в mixed Angular + React workspace.

**Полный ответ**

Оба инструмента умеют запускать задачи с учетом зависимостей, параллельно выполнять независимые задачи и
переиспользовать результаты из кэша. Отличается модель проекта и объем встроенной инфраструктуры.

Turborepo строит граф пакетов из workspace-зависимостей в `package.json`, а порядок задач определяет конфигурация
`turbo.json`. Например, зависимость задачи `build` от `^build` означает, что сначала нужны сборки пакетов, от которых
зависит текущий пакет. Nx дополнительно строит граф проектов, анализируя исходные импорты и конфигурации, поддерживает
плагины, генераторы и ограничения модульных границ.

Оба умеют выбирать изменившиеся проекты и задачи. Выбор зависит от структуры workspace: в React-репозитории с обычными
пакетами и скриптами может хватить Turbo, а в смешанном Angular/React workspace с генераторами и контролем импортов
удобен Nx. Не путайте оркестрацию с установкой зависимостей: ее выполняет менеджер пакетов.

Документация: [графы Turborepo](https://turborepo.dev/docs/core-concepts/package-and-task-graph),
[графы и задачи Nx](https://nx.dev/docs/getting-started/how-nx-works),
[affected в Turborepo](https://turborepo.dev/docs/crafting-your-repository/constructing-ci).

</td></tr></table>

</details>

<details>
<summary>Какие риски есть у monorepo?</summary><br>
<table><tr><td>

**Короткий ответ**

Риски: медленный CI без affected/cache, неясные boundaries, случайные зависимости между features, сложный ownership и
обновления tooling. Monorepo полезен только тогда, когда команда реально поддерживает правила архитектуры.

**Полный ответ**

Самый неприятный риск - зеленый CI при изменении общей библиотеки, которую проверка ошибочно не включила в граф. Другой
вариант: кэш возвращает старый результат, потому что в хеш не попала значимая переменная окружения или конфигурация
сборки. Настраивайте входы, выходы, зависимости задач и базовый Git-коммит по фактическим данным проекта. Для изменения
глобальной конфигурации может потребоваться проверка всего workspace.

Архитектурные риски: импорты через внутренние файлы соседних приложений, циклические зависимости, отсутствие
ответственных. Помогают публичные entry points библиотек, направленные зависимости, правила lint и CODEOWNERS. Удаленный
кэш также требует контроля доступа: не кладите в кэш артефакты с секретами.

Проверяйте архитектуру отрицательными примерами: запрещенный импорт должен ломать lint; изменение публичного типа общей
библиотеки должно запускать проверку потребителей. Подробнее:
[affected и входы задач Nx](https://nx.dev/docs/features/ci-features/affected).

</td></tr></table>

</details>

### Routing и fullstack frameworks

<details>
<summary>Что выбрать для routing и fullstack?</summary><br>
<table><tr><td>

**Короткий ответ**

Краткая суть раскрыта в полном ответе с кодом или практическим примером.

**Полный ответ**

| Ситуация                                     | Подход                      |
| -------------------------------------------- | --------------------------- |
| Обычная SPA-навигация                        | React Router library mode   |
| Type-safe routes и loaders                   | TanStack Router             |
| SSR/SSG, SEO, App Router                     | Next.js                     |
| Loaders/actions/server rendering без Next.js | React Router framework mode |
| Content site с островами интерактива         | Astro                       |

</td></tr></table>

</details>

<details>
<summary>Что такое client-side routing?</summary><br>
<table><tr><td>

**Короткий ответ**

Это навигация, где URL меняется без полной перезагрузки страницы, а React перерисовывает нужный route на клиенте. Для
SPA это привычная модель, но SEO, initial load и data fetching нужно продумывать отдельно.

**Полный ответ**

Router сопоставляет новый URL с деревом маршрутов, выбирает компоненты и управляет историей переходов. При клике по
внутренней ссылке браузеру не нужно запрашивать новый HTML-документ. При этом прямой переход по адресу и обновление
страницы по-прежнему начинаются с HTTP-запроса.

Например, для SPA по адресу `/orders/42` сервер должен вернуть entry point приложения, если это допустимый маршрут, а не
только на корневом URL. Иначе ссылка работает при клике внутри приложения, но после обновления страницы пользователь
получает 404. Статические файлы и API не следует перенаправлять на HTML.

Проверяю переходы через Link, Back/Forward, открытие deep link и перезагрузку. Для поиска и фильтров полезно хранить
состояние в query parameters, если страницу надо воспроизводить по ссылке. См.
[React Router modes](https://reactrouter.com/start/modes).

</td></tr></table>

</details>

<details>
<summary>Что такое file-based routing?</summary><br>
<table><tr><td>

**Короткий ответ**

Это подход, где структура файлов определяет routes. Он привычен в Next.js и некоторых fullstack/framework режимах:
меньше ручной конфигурации, но больше зависимости от conventions конкретного framework.

**Полный ответ**

Файлы и каталоги описывают дерево маршрутов через соглашения конкретного инструмента. Например, в Next.js App Router:

| Файл                     | Назначение                                |
| ------------------------ | ----------------------------------------- |
| `app/shop/page.tsx`      | Страница /shop                            |
| `app/shop/[id]/page.tsx` | Страница товара с динамическим параметром |
| `app/shop/layout.tsx`    | Общий layout для вложенных страниц        |

Переименование каталога может изменить публичный URL, поэтому при реорганизации проверяют ссылки и redirects. Файл
layout задает общую оболочку, но сам по себе не обязан создавать страницу. В TanStack Router правила именования другие:
генератор строит типизированное дерево маршрутов, которое затем использует TypeScript.

Плюс соглашений — меньше ручной регистрации маршрутов; минус — структура исходников становится частью контракта
приложения. См. [Next.js dynamic segments](https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes) и
[TanStack file-based routing](https://tanstack.com/router/latest/docs/routing/file-based-routing).

</td></tr></table>

</details>

<details>
<summary>Что такое loader/action подход?</summary><br>
<table><tr><td>

**Короткий ответ**

Loader загружает данные для route, action обрабатывает mutation или form submission. Это похоже на route-level contract:
данные и навигация проектируются вместе, а не размазываются по useEffect в компонентах.

**Полный ответ**

В Data Mode React Router маршрут содержит функции загрузки и изменения данных, поэтому router знает о запросах до
отображения компонента. Например, минимальный маршрут для списка с добавлением элементов:

```ts
import {createMemoryRouter} from 'react-router';

const items: string[] = [];

export const router = createMemoryRouter(
    [
        {
            path: '/items',
            loader: () => [...items],
            action: async ({request}) => {
                const value = (await request.formData()).get('name');

                if (typeof value !== 'string' || !value.trim()) {
                    throw new Response('Name required', {status: 400});
                }

                items.push(value.trim());

                return null;
            },
        },
    ],
    {initialEntries: ['/items']},
);
```

Это тестовый пример с памятью вместо backend. После успешной отправки Form с POST router по умолчанию повторно загружает
данные маршрута; fetcher позволяет отправить форму без нового перехода. В реальном приложении action вызывает API, а
сервер проверяет права и валидирует данные независимо.

При сетевой загрузке передают `request.signal` в fetch: отмененный переход не должен оставлять ненужный запрос. Ошибки и
pending state обрабатывают на границе маршрута. См. [React Router actions](https://reactrouter.com/start/data/actions).

</td></tr></table>

</details>

<details>
<summary>Что такое React Server Components?</summary><br>
<table><tr><td>

**Короткий ответ**

React Server Components позволяют части component tree выполняться на сервере и не попадать в client bundle. Это мощно
для data fetching и bundle size, но требует понимать границы server/client code, cache, serialization и ограничения
framework-а.

**Полный ответ**

React Server Components выполняются вне браузера, например при сборке или на сервере по запросу. Они могут читать данные
из серверных источников, а клиент получает результат их рендера в специальном представлении дерева React. Реализация
Server Component не нужна в браузерном bundle.

Например, список каталога загружается на сервере, а кнопка добавления в избранное находится в отдельном Client
Component. Server Component может передать ему поддерживаемые сериализуемые данные, но не обычный callback, замкнувший
серверное подключение. Директива `'use client'` обозначает границу клиентского модульного графа; Server Components не
требуют директивы `'use server'`.

RSC и SSR решают разные задачи: SSR формирует HTML, RSC определяет, где исполняются компоненты и какие модули попадают
на клиент. Framework может сочетать оба механизма. См.
[React Server Components](https://react.dev/reference/rsc/server-components).

</td></tr></table>

</details>

<details>
<summary>Какие риски у RSC для команды?</summary><br>
<table><tr><td>

**Короткий ответ**

Риски: новая mental model, путаница server/client boundaries, framework lock-in, сложнее debugging и миграции. Перед
выбором важно понять, есть ли реальные требования к SSR, SEO, cache и bundle size.

**Полный ответ**

При выборе RSC стоит сначала выделить страницы с тяжелыми зависимостями, серверным чтением и интерактивностью. Например,
перенос чтения каталога на сервер может уменьшить клиентский JavaScript; перенос всего dashboard ради RSC может
усложнить частые обновления и локальные фильтры без заметного выигрыша.

Особенно важна граница импорта: модуль с `'use client'` и его транзитивные зависимости относятся к клиентскому графу.
Нельзя импортировать туда серверный код с секретами. Даже результат серверного запроса может попасть в браузер, если
передать его в props или отрендерить, поэтому нужна фильтрация данных на сервере.

При пилоте измеряю размер клиентского JS, время ответа сервера, hydration и интерактивность; отдельно проверяю
обновление кеша, совместимость библиотек и ошибки после перехода. Правила кеширования зависят от framework и версии, а
не только от React. См. [use client](https://react.dev/reference/rsc/use-client).

</td></tr></table>

</details>

<details>
<summary>Чем React Router отличается от Angular Router?</summary><br>
<table><tr><td>

**Короткий ответ**

Angular Router - официальный router framework-а с DI, guards, resolvers и lazy loading. React Router - отдельная
библиотека или framework mode, которую команда подключает и настраивает отдельно от React Core.

**Полный ответ**

В Angular маршруты обычно задаются массивом Routes, DI позволяет получать сервисы в guard/resolver, а RouterOutlet
отображает дочерний маршрут. В React Router Declarative Mode используются Route/Outlet и навигационные hooks; Data Mode
добавляет loader/action с состояниями загрузки и ошибок.

Например, Angular resolver может прочитать заказ до активации компонента. React Router loader решает похожую задачу, но
action дополнительно связывает мутацию с повторной загрузкой. Redirect из loader может не допустить показ страницы до
входа, однако не является полным аналогом Angular guard: жизненный цикл и способы отмены перехода различаются.

В обоих случаях защиту данных реализуют на сервере, а не только правилами навигации. При миграции я сравнил бы deep
links, вложенные layout, обработку 404, pending UI и отмену запросов, а не механически перевел guard в hook. См.
[Angular guards](https://angular.dev/guide/routing/route-guards) и
[React Router modes](https://reactrouter.com/start/modes).

</td></tr></table>

</details>

<details>
<summary>Что такое SSR и hydration?</summary><br>
<table><tr><td>

**Короткий ответ**

SSR рендерит HTML на сервере, чтобы пользователь и поисковик раньше получили содержимое. Hydration подключает React на
клиенте к уже полученному HTML. Риски начинаются, когда server HTML и первый client render не совпадают.

**Полный ответ**

SSR формирует начальную HTML-разметку на сервере; hydration связывает эту разметку с клиентским React, подключая
интерактивность. Первый клиентский рендер должен соответствовать HTML, даже если позже UI изменится.

Типичная ошибка — вычислять `Date.now()` или читать `localStorage` прямо во время рендера: сервер и браузер могут
получить разные значения. Для времени можно передать общий снимок данных с сервера; для клиентской настройки — вывести
одинаковое начальное состояние, а после hydration прочитать ее в effect. Не следует скрывать систематические расхождения
через suppressHydrationWarning.

SSR не гарантирует быстрый отклик на ввод: до загрузки и выполнения клиентского JS часть интерфейса может оставаться
неинтерактивной. На приемке измеряю начальный HTML, JS, ошибки hydration и задержку взаимодействия. См.
[hydrateRoot](https://react.dev/reference/react-dom/client/hydrateRoot).

</td></tr></table>

</details>

<details>
<summary>Что спросить у команды перед выбором React Router, TanStack Router или Next.js?</summary><br>
<table><tr><td>

**Короткий ответ**

Нужны ли SSR/SSG, SEO, route-level data loading, type-safe routes, server functions, file-based routing и какой
deployment target. Если нужен только client-side routing, framework может быть лишним; если нужен fullstack rendering,
обычной router library может не хватить.

**Полный ответ**

Начинаю с требований, а не популярности библиотеки. Например, внутренний кабинет с отдельным API и статическим hosting
может начать с React Router Declarative/Data Mode. Если много сложных связей между параметрами маршрутов и query string,
проверяю типизацию TanStack Router на одном сценарии. Для публичного каталога со статическими страницами, серверным
рендерингом и RSC сравниваю Next.js и альтернативные framework-режимы.

Затем спрашиваю, где выполняются loader/action, допускает ли инфраструктура длительный Node-процесс или только
статические файлы, как устроены авторизация и кеширование, кто отвечает за обновления framework. Сам TanStack Router не
обязательно требует fullstack framework; TanStack Start добавляет соответствующие серверные возможности.

Сравниваю не количество функций, а прототип одного маршрута: прямой URL, вложенная навигация, загрузка, мутация, 404,
ошибки, сборка и deployment. Так становятся видны стоимость интеграции и ограничения. См.
[React Router modes](https://reactrouter.com/start/modes) и
[TanStack Router overview](https://tanstack.com/router/latest).

</td></tr></table>

</details>

### State management

<details>
<summary>Как выбрать state management?</summary><br>
<table><tr><td>

**Короткий ответ**

Краткая суть раскрыта в полном ответе с кодом или практическим примером.

**Полный ответ**

| Ситуация                                     | Подход              |
| -------------------------------------------- | ------------------- |
| Local UI state                               | `useState`          |
| Несколько связанных transitions              | `useReducer`        |
| Theme, locale, current user value            | Context             |
| Shared client state без большого boilerplate | Zustand             |
| Сложный client state, debug flow, middleware | Redux Toolkit       |
| Server state                                 | TanStack Query      |
| Filters, pagination, tabs в URL              | query params / nuqs |
| Явная state machine                          | XState              |

</td></tr></table>

</details>

<details>
<summary>Когда достаточно <code>useState</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Когда состояние локально для одного компонента или небольшой ветки: открыта модалка, выбран tab, текст input. Если state
не нужен другим distant features, не стоит сразу добавлять global store.

**Полный ответ**

Хранить локальный черновик формы в `useState` удобно до момента сохранения. Если несколько полей редактируются вместе,
можно хранить объект; если соседнему компоненту нужен тот же черновик, поднимаем состояние к их общему родителю.
Вычисляемые значения, например признак пустого заголовка, получаем при рендере, а не синхронизируем через отдельный
state и effect.

Есть важная особенность: начальное значение `useState` используется при создании экземпляра компонента. Если редактор с
черновиком документа A получит props документа B в том же месте дерева, React сохранит старый черновик. Когда смена
документа должна означать новый сеанс редактирования, укажите его идентификатор в `key`.

```tsx
import {useState, type ReactNode} from 'react';

interface DocumentData {
    id: string;
    title: string;
}

function Editor({initialTitle}: {initialTitle: string}): ReactNode {
    const [title, setTitle] = useState(initialTitle);

    return (
        <input
            aria-label="Заголовок"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
        />
    );
}

function DocumentEditor({document}: {document: DocumentData}): ReactNode {
    return (
        <Editor
            key={document.id}
            initialTitle={document.title}
        />
    );
}
```

![Как ключ документа управляет временем жизни черновика](assets/react-draft-identity.png)

При обновлении props для того же документа ключ не меняется и пользовательский черновик сохраняется. При переходе к
другому документу сбрасывается состояние всего поддерева редактора, включая DOM и фокус. Если нужно сохранять
несохраненные изменения для нескольких документов, ключ уже недостаточен: храните отдельные черновики по ID выше
редактора. Не используйте случайный ключ при каждом рендере.

[Документация React: сохранение и сброс состояния](https://react.dev/learn/preserving-and-resetting-state),
[выбор структуры состояния](https://react.dev/learn/choosing-the-state-structure).

</td></tr></table>

</details>

<details>
<summary>Когда нужен <code>useReducer</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Когда обновления связаны правилами и transitions становятся важнее отдельных setters: wizard, сложный фильтр, локальная
state machine. Это не замена Redux, а способ сделать локальные изменения предсказуемее.

**Полный ответ**

Когда несколько событий изменяют связанные поля или должны соблюдать общие правила, удобнее описать переходы в одном
reducer. Компонент вызывает `dispatch(action)`, а React передает reducer текущее состояние и действие. Результат
становится новым состоянием.

Например, количество товара ограничено доступным остатком. Если товар есть в наличии, обычное уменьшение не опускает
количество ниже единицы:

```tsx
type Cart = {quantity: number; stock: number};
type Action = {type: 'add' | 'remove'} | {type: 'stock'; value: number};

function cartReducer(state: Cart, action: Action): Cart {
    switch (action.type) {
        case 'stock':
            return {stock: action.value, quantity: Math.min(state.quantity, action.value)};
        case 'add':
            return state.quantity < state.stock ? {...state, quantity: state.quantity + 1} : state;
        case 'remove':
            return state.quantity > 1 ? {...state, quantity: state.quantity - 1} : state;
    }
}

function CartQuantity() {
    const [cart, dispatch] = useReducer(cartReducer, {quantity: 1, stock: 2});

    return (
        <>
            <button
                type="button"
                aria-label="Уменьшить количество"
                onClick={() => dispatch({type: 'remove'})}
            >
                −
            </button>
            <span>{cart.quantity}</span>
            <button
                type="button"
                aria-label="Увеличить количество"
                onClick={() => dispatch({type: 'add'})}
            >
                +
            </button>
        </>
    );
}
```

Если остаток стал нулевым, reducer устанавливает количество в ноль. При восстановлении остатка пользователь снова может
добавить товар. В реальном приложении значения остатка нужно предварительно валидировать на границе API.

![Переходы количества товара при изменении остатка](assets/cart-reducer-transitions.png)

Reducer должен быть чистым: без запросов, таймеров и мутации предыдущего состояния. Это позволяет проверить правила
отдельно от DOM. `useReducer` не делает состояние глобальным и не нужен для простого независимого флага.

См. [Extracting State Logic into a Reducer](https://react.dev/learn/extracting-state-logic-into-a-reducer).

</td></tr></table>

</details>

<details>
<summary>Когда выбрать Redux Toolkit, Zustand, Jotai или XState?</summary><br>
<table><tr><td>

**Короткий ответ**

Redux Toolkit подходит для сложного shared client state, strict conventions и devtools. Zustand проще для небольшого
shared state. Jotai может быть удобен для atom-based модели. XState стоит брать, когда домен естественно описывается
состояниями и переходами.

**Полный ответ**

Выбор определяется формой общего клиентского состояния и требованиями к изменениям, а не числом компонентов.

| Библиотека    | Когда уместна                                                               | Что нужно спроектировать                                              |
| ------------- | --------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| Redux Toolkit | Общие сущности, согласованные обновления, middleware и диагностика действий | Срезы, события, селекторы и минимальный набор хранимых данных         |
| Zustand       | Общий клиентский store с подписками на выбранные части состояния            | Границы store, селекторы, правила обновления и время жизни экземпляра |
| Jotai         | Независимые атомы и вычисляемые зависимости между ними                      | Состав атомов, их идентичность и область Provider                     |
| XState        | Процесс с допустимыми переходами, событиями и состояниями                   | События, guard-условия, обработку ошибок и асинхронных операций       |

Например, складской экран может показывать список товаров из серверного кэша и держать выбранные ID в локальном
состоянии. Если панель массового редактирования и таблица находятся в разных ветках, Zustand или Redux Toolkit помогут
разделить общий набор выбранных ID. Хранить в нем вторую копию товара необязательно.

У мастера оформления заказа другой тип задачи. Когда запрос уже отправлен, повторное нажатие кнопки не должно запустить
второй заказ. У состояния `submitting` нет разрешенного перехода по событию `SUBMIT`; ответ сервера должен привести к
`success` или `error`. Для такого процесса явная машина состояний может быть удобнее набора булевых флагов. Она
описывает локальные переходы, но не заменяет идемпотентность и валидацию на сервере.

Ссылки: [Redux Style Guide](https://redux.js.org/style-guide/),
[Zustand](https://zustand.docs.pmnd.rs/learn/guides/initialize-state-with-props),
[Jotai atoms](https://jotai.org/docs/core/atom), [XState transitions](https://stately.ai/docs/xstate/v5/transitions).

</td></tr></table>

</details>

<details>
<summary>Почему filters/pagination/tabs иногда лучше хранить в URL?</summary><br>
<table><tr><td>

**Короткий ответ**

URL state можно шарить ссылкой, восстанавливать после reload и использовать в browser history. Для React есть обычные
query params и специализированные helpers вроде nuqs; в Angular похожая идея живет в Router query params.

**Полный ответ**

Параметры, которые определяют открытый экран каталога, удобно восстанавливать из адресной строки:
`?q=angular&page=3&tab=all`. Пользователь может отправить ссылку коллеге, перезагрузить страницу и вернуться назад к
предыдущему набору фильтров. Не нужно хранить те же значения в отдельном глобальном store и затем синхронизировать его с
URL.

Содержимое query string приходит извне: `page=-1`, `page=1e2` или очень большое число не должно уходить в API как
корректный номер страницы. При изменении поиска страницу нужно сбросить в той же операции, сохранив параметры, которыми
владеют соседние части экрана.

```ts
export function readCatalogParams(params: URLSearchParams) {
    const raw = params.get('page') ?? '';
    const page = /^[1-9]\d*$/.test(raw) ? Number(raw) : 1;

    return {
        query: params.get('q') ?? '',
        page: Number.isSafeInteger(page) ? page : 1,
    };
}

export function changeQuery(params: URLSearchParams, query: string) {
    const next = new URLSearchParams(params);

    next.set('q', query);
    next.delete('page');

    return next;
}
```

В React Router можно читать `readCatalogParams(searchParams)` из `useSearchParams()` и применять
`setSearchParams(changeQuery(searchParams, value))` одним вызовом. Не мутируйте исходный объект без вызова setter: URL
не изменится. Несколько вызовов setter за один tick не накапливают обновления так, как функциональные обновления React
state.

![Изменение фильтра и сброс страницы одной навигацией](assets/react-url-filter-page.png)

Для последовательных правок поисковой строки можно использовать `replace: true`, чтобы не создавать запись истории на
каждый символ. Для отдельного подтвержденного изменения фильтра выбирайте обычную навигацию, если пользователю нужно
возвращаться к нему через Back. Черновик незаконченного ввода может оставаться локальным состоянием до применения
фильтра. Пароли, токены и чувствительные персональные данные не помещают в URL, поскольку адрес может попасть в историю,
логи и аналитику.

[React Router: useSearchParams](https://reactrouter.com/api/hooks/useSearchParams).

</td></tr></table>

</details>

<details>
<summary>Чем React state management отличается от Angular services + RxJS/signals?</summary><br>
<table><tr><td>

**Короткий ответ**

В Angular shared state часто живет в injectable services и опирается на RxJS или signals. В React shared state обычно
собирается из hooks, Context, store libraries и query layer. Главное в обоих мирах - разделять local UI state, server
state, URL state и domain transitions.

**Полный ответ**

В Angular DI определяет, какой экземпляр сервиса получит потребитель. Signals или RxJS определяют, как потребитель
узнает об изменении данных. В React контекст может передать экземпляр store в поддерево, а библиотека store отвечает за
подписку на изменения. Поэтому `providedIn: 'root'` и один модульный store похожи по области жизни, но DI и store решают
разные задачи.

Рассмотрим две независимые панели редактирования. Сервис, предоставленный только в root, будет общим: изменение
черновика в первой панели попадет во вторую. Провайдер компонента позволяет каждой панели получить свой экземпляр.

```ts
import {Component, Injectable, inject, signal} from '@angular/core';

@Injectable({providedIn: 'root'})
class DraftStore {
    public readonly title = signal('');
}

@Component({
    selector: 'draft-panel',
    providers: [DraftStore],
    template: `
        <button (click)="store.title.set('Изменено')">Изменить</button>
        <output>{{ store.title() }}</output>
    `,
})
class DraftPanel {
    protected readonly store = inject(DraftStore);
}
```

Два экземпляра `<draft-panel />` имеют разные `DraftStore`, поэтому кнопка первой панели не меняет вывод во второй. В
React для подобной изоляции можно создать отдельный store внутри Provider с ленивым инициализатором
`useState(() => createStore(...))`. Дочерние компоненты используют его через Context и выбранный state selector. Один
модульный store вне Provider эту изоляцию не обеспечит.

При SSR модульный глобальный store с пользовательскими данными может оказаться общим для нескольких запросов одного
процесса. Нужны отдельные экземпляры на запрос и согласованное начальное состояние при hydration.

[Angular: иерархия инжекторов](https://angular.dev/guide/di/hierarchical-dependency-injection),
[Zustand: создание store из props](https://zustand.docs.pmnd.rs/learn/guides/initialize-state-with-props),
[Zustand и Next.js](https://zustand.docs.pmnd.rs/learn/guides/nextjs).

</td></tr></table>

</details>

### Data fetching

<details>
<summary>Что такое server state?</summary><br>
<table><tr><td>

**Короткий ответ**

Server state принадлежит серверу, может устаревать, требует cache, refetch, retry, invalidation и обработки concurrent
updates. Это не то же самое, что global client state вроде открытого sidebar или выбранной темы.

**Полный ответ**

Server state — это локальное представление данных, авторитетное состояние которых находится на сервере. Например, список
задач в таблице некоторое время хранится в кеше, но другой пользователь может добавить строку без участия нашего
браузера.

Cache key описывает идентичность запроса, а не только endpoint. Списки `['tasks', {status: 'active'}]` и
`['tasks', {status: 'done'}]` не должны конкурировать за один cache entry. После изменения задачи могут устареть и
подробности записи, и оба списка.

У кеширования две независимые задачи: freshness (когда разрешено переиспользовать представление без нового запроса) и
retention (как долго хранить запись, когда она не используется). В TanStack Query это staleTime и gcTime. В RTK Query
retention задается keepUnusedDataFor, а повторная загрузка регулируется отдельно.

Кеш не заменяет серверную авторизацию и контроль конкурентных обновлений. Разделяйте представления разных аккаунтов и
очищайте/изолируйте их на logout/switch tenant. На сервере SSR cache клиента должен быть привязан к запросу, а не
разделяться между независимыми пользователями.

</td></tr></table>

</details>

<details>
<summary>Как выбрать data fetching?</summary><br>
<table><tr><td>

**Короткий ответ**

Краткая суть раскрыта в полном ответе с кодом или практическим примером.

**Полный ответ**

| Ситуация                                                | Подход                                                  |
| ------------------------------------------------------- | ------------------------------------------------------- |
| Учебный пример, локальный одноразовый запрос            | `useEffect + fetch`                                     |
| SPA с REST API и shared server cache                    | TanStack Query                                          |
| Проект уже на Redux Toolkit                             | RTK Query                                               |
| GraphQL app                                             | Apollo Client / urql / Relay                            |
| Fullstack TypeScript app с согласованным API-контрактом | tRPC вместе с поддерживаемым клиентским query layer     |
| Next.js App Router с server components                  | server-side data fetching в рамках routing/server model |

Это не взаимоисключающие технологии. tRPC определяет типизированный API contract, но само наличие типов не решает stale
cache или optimistic update. TanStack Query не привязан к REST: его query function может вызвать GraphQL или иной
Promise-based client.

Перед выбором ответьте, где должны появиться данные в первый раз (сервер, route, mounted component), какие экраны читают
одну сущность, какие mutations требуют invalidation, нужен ли offline/retry и как обеспечивается ошибка или отмена. Если
нужно только одно чтение справочника без переиспользования, сложный глобальный store может быть лишним.

При миграции с ручных Effects сначала перенесите один endpoint с четким cache key, сравните запросы, loading/error и
refetch, затем расширяйте слой. Не переносите server data одновременно в две системы с независимым кешем.

</td></tr></table>

</details>

<details>
<summary>Когда достаточно <code>useEffect + fetch</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Для маленького учебного примера или одноразового запроса без cache, retry, invalidation и shared ownership. В продукте
эта схема быстро обрастает ручной логикой loading/error/refetch и начинает дублироваться.

**Полный ответ**

Effect подходит, если запрос действительно зависит от отображения этого компонента: например, локальная справка при
открытии панели без дальнейшего переиспользования. В dependency array должны быть параметры запроса, а cleanup должен
отменять операцию или игнорировать поздний ответ. Проверяйте `response.ok`: fetch не отклоняет promise только из-за
HTTP 404.

При быстром переходе A → B старый ответ A может прийти уже после B. AbortController экономит работу, если транспорт
поддерживает abort, но логика должна также не применять устаревший результат (например, cleanup помечает конкретную
операцию неактуальной). В StrictMode разработческий дополнительный setup/cleanup не должен нарушать итоговое состояние.

Если нужно дедуплицировать запросы двух компонентов, переиспользовать результат после возврата на экран, фоново
обновлять его и инвалидировать после mutations, эффект превращается в собственную query-библиотеку. Для этих требований
разумно использовать query layer.

Для framework с SSR или route loaders предпочтите его data mechanism, когда запрос нужен до render. Effect работает на
клиенте после commit, что может создать network waterfall. См.
[React: Synchronizing with Effects](https://react.dev/learn/synchronizing-with-effects).

</td></tr></table>

</details>

<details>
<summary>Когда использовать RTK Query?</summary><br>
<table><tr><td>

**Короткий ответ**

RTK Query логичен, если команда уже использует Redux Toolkit и хочет держать API layer рядом с Redux conventions. Если
Redux в проекте не нужен, TanStack Query часто будет проще как отдельный server-state layer.

**Полный ответ**

RTK Query — специализированный server-state слой внутри Redux Toolkit. API slice описывает endpoints, аргументы, cache
lifecycle и tags; reducer и middleware регистрируются в Redux store. При использовании React entry point доступны
сгенерированные hooks.

Пример ниже без HTTP: два подписанных потребителя читают один endpoint и аргумент. Они разделяют cache entry, а реальный
baseQuery вызывается один раз.

```js
import {configureStore} from '@reduxjs/toolkit';
import {createApi} from '@reduxjs/toolkit/query';

let calls = 0;
const api = createApi({
    reducerPath: 'usersApi',
    baseQuery: async (id) => {
        calls++;
        return {data: {id, name: 'Alex'}};
    },
    endpoints: (build) => ({
        user: build.query({query: (id) => id}),
    }),
});
const store = configureStore({
    reducer: {[api.reducerPath]: api.reducer},
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(api.middleware),
});

const first = store.dispatch(api.endpoints.user.initiate(1));
const second = store.dispatch(api.endpoints.user.initiate(1));
try {
    console.log(await first.unwrap(), await second.unwrap(), calls); // calls === 1
} finally {
    first.unsubscribe();
    second.unsubscribe();
    store.dispatch(api.util.resetApiState());
}
```

В React hooks обычно управляют подпиской автоматически. В настоящем API вместо custom baseQuery можно использовать
fetchBaseQuery, а после mutation — invalidatesTags для согласованного refetch активных запросов. Tags не превращают
результат каждого endpoint в единую нормализованную таблицу.

Если приложение уже использует Redux для client state, API slice дает общий lifecycle и DevTools. Если Redux больше не
нужен, добавлять весь store только ради сервера необязательно. Подробности:
[RTK Query cache behavior](https://redux-toolkit.js.org/rtk-query/usage/cache-behavior).

</td></tr></table>

</details>

<details>
<summary>Когда нужны Apollo Client, urql или Relay?</summary><br>
<table><tr><td>

**Короткий ответ**

Это GraphQL-клиенты. Apollo часто выбирают за ecosystem и привычный DX, urql - за более легкий и модульный подход,
Relay - за строгую модель data requirements и масштабирование больших GraphQL-приложений.

**Полный ответ**

Эти библиотеки применяются, когда API построен на GraphQL и полезно учитывать структуру операций, fragments, variables и
общий граф данных.

Apollo Client по умолчанию использует нормализованный cache: объект обычно идентифицируется по __typename и id. Если
mutation возвращает обновленное поле той же сущности, другие queries могут увидеть изменение через общий cache record.
Но изменение состава списка (например, создание задачи) иногда требует явного обновления relation или refetch.

urql по умолчанию предлагает document cache и систему exchanges. Если приложение читает много пересекающихся GraphQL
сущностей, можно подключить Graphcache для нормализации. Relay использует fragments и compiler: компоненты декларативно
описывают требуемые поля, а tooling помогает соблюдать выбранную schema и data masking. Это дает строгую модель данных,
но требует соответствующего GraphQL tooling и schema conventions.

Выбор зависит от модели данных и требований команды, а не просто размера приложения. Для малого числа изолированных
GraphQL queries достаточно обычного query cache; для пересекающихся объектов с mutations нормализация снижает
необходимость ручной синхронизации. Но даже normalized cache не гарантирует корректное добавление/удаление элементов
всех фильтрованных коллекций.

Источники: [Apollo caching](https://www.apollographql.com/docs/react/caching/overview),
[urql Graphcache](https://urql.dev/docs/graphcache/), [Relay fragments](https://relay.dev/docs/tutorial/fragments-1/).

</td></tr></table>

</details>

<details>
<summary>Какие задачи решает TanStack Query?</summary><br>
<table><tr><td>

**Короткий ответ**

TanStack Query управляет server state: loading/error, cache, refetch, invalidation, retries, pagination и optimistic
updates. Это не replacement для Redux Toolkit, потому что Redux Toolkit обычно отвечает за client state и business flow.

**Полный ответ**

TanStack Query связывает Promise-based query function с декларативным cache key. Компоненты наблюдают состояние запроса,
а QueryClient управляет переиспользованием, stale/refetch, invalidation и отменой.

Параметры, меняющие результат, должны быть частью key. Следующий пример показывает различие кешированных страниц и
повторное получение после invalidation.

```js
import {QueryClient} from '@tanstack/react-query';

let calls = 0;
const client = new QueryClient();
const page = (number) =>
    client.fetchQuery({
        queryKey: ['products', number],
        queryFn: async () => ({page: number, call: ++calls}),
        staleTime: Infinity,
    });

try {
    console.log(await page(1)); // {page: 1, call: 1}
    console.log(await page(2)); // {page: 2, call: 2}
    console.log(await page(1)); // {page: 1, call: 1}
    await client.invalidateQueries({queryKey: ['products', 1], exact: true});
    console.log(await page(1)); // {page: 1, call: 3}
} finally {
    client.clear();
}
```

В компонентах используют useQuery, а для записи — useMutation. Invalidation помечает данные stale и по умолчанию фоново
перезапрашивает активные matching queries. gcTime управляет временем хранения неактивного кеша, не временем
актуальности. Promise query function получает AbortSignal, но фактическое прекращение сетевого запроса требует передать
этот signal в transport.

Optimistic update требует rollback или reconciliation после неуспеха, а retry mutation должен учитывать идемпотентность.
Query cache не должен заменять UI state открытого меню, transient draft или navigation state. См.
[Query keys](https://tanstack.com/query/latest/docs/framework/react/guides/query-keys),
[Invalidation](https://tanstack.com/query/latest/docs/framework/react/guides/query-invalidation).

</td></tr></table>

</details>

<details>
<summary>Как это сравнить с Angular <code>HttpClient</code> + service + RxJS?</summary><br>
<table><tr><td>

**Короткий ответ**

В Angular запросы часто оформляют в services на HttpClient, а orchestration делают через RxJS или signals. В React нет
встроенного HttpClient, поэтому команда выбирает fetch, axios, query library, GraphQL client, tRPC или server functions.

**Полный ответ**

Angular HttpClient решает транспортную часть: HTTP request/response, interceptors, typed API и cancellation через
unsubscribe. RxJS дает способ композиции и управления потоками. Например, switchMap может отписаться от предыдущего
запроса поиска при изменении параметра.

TanStack Query и RTK Query решают задачу уровнем выше: shared cache identity, lifecycle подписчиков, freshness, retry и
invalidation после mutations. Сам `HttpClient.get()` возвращает cold Observable: две независимые подписки обычно
приводят к двум запросам. `shareReplay` может разделить поток, но его lifetime, keying, invalidation и error policy все
равно требуется определить.

React без собственного HTTP client использует fetch или сторонний transport, а server-state layer может управлять его
результатами. Аналогично Angular может применять интеграции TanStack Query или собственный service-level cache, но
выбирать их стоит по наблюдаемой потребности. Signals удобны для представления reactive UI, но не автоматически
превращают данные сервера в coherent cache.

При поиске с быстрыми изменениями важна отмена старого процесса; при общей таблице и карточке товара — согласованная
invalidation. Это разные задачи. Сравнение должно учитывать обе, а не сводиться к «RxJS против React hooks».

</td></tr></table>

</details>

### Forms

<details>
<summary>Как выбрать forms layer?</summary><br>
<table><tr><td>

**Короткий ответ**

Краткая суть раскрыта в полном ответе с кодом или практическим примером.

**Полный ответ**

Начни с контракта, а не с названия библиотеки. Для одного поискового поля достаточно controlled input, для простой формы
отправки — нативного HTML и FormData. Для большого редактора с массивами и зависимыми полями полезна библиотека, которая
уже поддерживает их состояния и подписки.

| Потребность                                      | Подход                             |
| ------------------------------------------------ | ---------------------------------- |
| Живой preview от пары полей                      | React state                        |
| Отправка набора нативных полей                   | HTML form + FormData               |
| Сложные формы и UI-компоненты                    | React Hook Form                    |
| Типизированная модель полей, зависимая валидация | TanStack Form                      |
| Валидация по общей схеме                         | Schema validator, например Zod     |
| Server-first отправка                            | Conform при подходящей архитектуре |

Проведи пилот на реальной форме: поле с асинхронной проверкой, reset при смене записи, массив строк, серверная ошибка и
ненативный select. Измерь количество рендеров при изменении одного поля и проверь, что ошибок нет после повторного
открытия. Не смешивай выбор формы с выбором схемы или транспорта: Zod не хранит черновик, библиотека формы не отменяет
серверную валидацию.

</td></tr></table>

</details>

<details>
<summary>Что такое controlled и uncontrolled input?</summary><br>
<table><tr><td>

**Короткий ответ**

Controlled input хранит значение в React state и обновляет его через onChange. Uncontrolled input хранит значение в DOM
и читается через ref или form submit. Junior должен понимать controlled input, но в больших формах не всегда нужно
контролировать каждый символ вручную.

**Полный ответ**

У controlled поля текущее значение приходит из React через `value` или `checked`; у uncontrolled поля DOM хранит
изменяемое значение, а `defaultValue` или `defaultChecked` задают начальное. Обновление defaultValue не является
командой заменить введенный пользователем текст.

```ts
export function readSearch(form: HTMLFormElement): string {
    const value = new FormData(form).get('query');

    return typeof value === 'string' ? value.trim() : '';
}
```

Этот обработчик можно использовать при отправке формы с `<input name="query" defaultValue="" />`. Не забудь `name`: без
него контрол не попадает в FormData, а отключенный контрол также пропускается. Для checkbox важны checked и name, а для
файлов FormData возвращает File, не строку.

Uncontrolled удобно, если значение нужно только при submit; controlled подходит для мгновенного preview и внешнего
управления. При reset или смене записи проверь явно, какое значение должно стать исходным. Не переключай режим поля на
протяжении его жизни.

[React: input](https://react.dev/reference/react-dom/components/input).

</td></tr></table>

</details>

<details>
<summary>Почему большие формы неудобно писать только на <code>useState</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Появляется много boilerplate: touched/dirty, validation, nested fields, arrays, server errors, submit state и
accessibility. Form library помогает держать эти состояния явно и не смешивать validation с JSX.

**Полный ответ**

Каждое поле в общей модели может влиять на несколько независимых аспектов: значение, первое взаимодействие, результат
проверки и состояние отправки. Если реализовать это вручную, появляются переходы, которые легко забыть. Например, после
загрузки новой записи старый dirty-флаг или асинхронная ошибка не должны наследоваться новой записью.

Другая задача — гранулярность подписок. Изменение поля в общей верхнеуровневой модели может запускать рендер большого
дерева. Это не обязательно узкое место; сначала измерь реальный редактор React Profiler. Для независимых полей помогают
локальные состояния или подписки на нужную часть form model.

Библиотека полезна, когда много полей, повторяющиеся массивы, валидаторы между полями и интеграции с кастомными
контролами. Она не освобождает от определения reset-семантики и обработки отказа сервера. Для небольшой формы ручной
state с несколькими явными переходами проще, чем универсальная обертка с собственным DSL.

</td></tr></table>

</details>

<details>
<summary>Что дает React Hook Form?</summary><br>
<table><tr><td>

**Короткий ответ**

React Hook Form упрощает регистрацию полей, validation, errors и submit flow, часто с меньшим количеством re-render-ов.
Его часто комбинируют с Zod, чтобы одна schema описывала форму и типы.

**Полный ответ**

React Hook Form разделяет регистрацию поля, валидацию и подписки на состояние формы. Для нативного input `register` дает
обработчики, имя и ref; для компонента с собственными `value` и `onChange` есть `Controller` или `useController`.

Укажи `defaultValues` при создании формы, а при выборе другой записи определись с `reset` или реактивным `values`:
входное значение с сервера не должно случайно заменить измененный пользователем черновик. Ошибку HTTP 409 можно отнести
к конкретному полю после ответа сервера, а сбой сети оставить ошибкой отправки.

Для ускорения большого экрана полезно подписывать дочерние компоненты на нужные поля и состояния, а не читать все
значения в корне на каждое изменение. Измеряй эффект: библиотека не гарантирует отсутствие рендеров, особенно если
кастомный input controlled или родитель подписан на все данные.

[useForm](https://react-hook-form.com/docs/useform), [register](https://react-hook-form.com/docs/useform/register),
[Controller](https://react-hook-form.com/docs/usecontroller/controller).

</td></tr></table>

</details>

<details>
<summary>Когда смотреть в сторону TanStack Form или Conform?</summary><br>
<table><tr><td>

**Короткий ответ**

TanStack Form интересен, когда нужна строгая typed form model и хороший field-level API. Conform полезен в server-first
подходах, где form submission и validation тесно связаны с route actions или server actions.

**Полный ответ**

TanStack Form полезен, когда продукт требует typed field model, проверки при разных событиях и явных подписок на
состояние поля. Например, для адреса можно проверить обязательность при blur, зависимость индекса от страны на уровне
формы и асинхронную проверку при вводе с debounce.

Conform рассматривай, когда нативная отправка и серверный ответ являются основой архитектуры, а клиентская валидация
улучшает UX. Проверяй конкретную интеграцию с выбранным маршрутизатором и форматом server validation; сам факт, что
приложение использует SSR, не делает Conform обязательным.

Сравни на прототипе reset, массивы, контрол UI-kit и повторную отправку после серверной ошибки. Типизированная модель не
означает автоматически типизированный ответ API, а сервер не должен доверять клиентской схеме.

[TanStack Form: validation](https://tanstack.com/form/latest/docs/framework/react/guides/validation),
[Conform](https://conform.guide/).

</td></tr></table>

</details>

<details>
<summary>Как выбирать form-подход в React после Angular Reactive Forms?</summary><br>
<table><tr><td>

**Короткий ответ**

Angular Reactive Forms дают официальную модель FormControl, FormGroup, validators и statuses. React не имеет такого
встроенного слоя, поэтому команда выбирает между ручным state, uncontrolled-подходом и form libraries.

**Полный ответ**

Сначала выдели гарантии, которые раньше давал Angular: модель значений, dirty/touched, синхронная и асинхронная
валидация, массивы, disabled и reset. Не все они нужны каждой форме. Например, форма фильтра с одним полем часто не
требует аналога FormGroup.

Для переноса сложной формы проверь, как новая модель считает валидность вложенных элементов и читает отключенные поля,
как обновляет исходный снимок при reset и что происходит при размонтировании скрытого поля. HTML FormData, Angular
`getRawValue()` и payload React form library имеют разные правила включения значений.

Перед миграцией запиши тесты на существующий контракт, затем реализуй те же сценарии на новом стеке: загруженные
значения, успешная отправка, ошибка в отдельном поле и восстановление черновика. Сохраняй бизнес-валидаторы отдельно от
фреймворка там, где это обычные функции над данными; не воспроизводи Angular API поверх React без потребности.

</td></tr></table>

</details>

### Styling и UI libraries

<details>
<summary>Что такое runtime CSS-in-JS и какие у него минусы?</summary><br>
<table><tr><td>

**Короткий ответ**

Runtime CSS-in-JS генерирует стили во время выполнения приложения. В современных SSR/RSC-приложениях это может добавить
runtime cost, усложнить streaming/rendering и создать интеграционные ограничения. Поэтому CSS Modules, Tailwind и
build-time варианты часто проще.

**Полный ответ**

Библиотека вычисляет нужные CSS-правила по свойствам компонентов и теме во время исполнения. Например, styled-components
может сгенерировать имя класса для варианта кнопки и добавить правило в таблицу стилей. Это удобно для темизации, когда
набор правил действительно зависит от данных приложения.

Цена зависит от реализации: вычисление правил, кэширование, вставка стилей и размер клиентского кода. При SSR нужно
собрать стили отдельно для запроса и восстановить их на клиенте, чтобы избежать мигания или расхождения результатов.
Совместимость с React Server Components и streaming зависит от библиотеки и ее интеграции с фреймворком.

Не нужно генерировать уникальное правило для каждого значения координаты при перетаскивании. Оставьте общий статический
класс, а меняющееся значение передайте через CSS custom property или inline style. Если правила известны заранее, CSS
Modules или build-time решение снимут часть работы с клиента. Подробности реализации SSR:
[styled-components](https://styled-components.com/docs/advanced#server-side-rendering).

</td></tr></table>

</details>

<details>
<summary>Как выбрать styling и UI layer?</summary><br>
<table><tr><td>

**Короткий ответ**

Краткая суть раскрыта в полном ответе с кодом или практическим примером.

**Полный ответ**

| Ситуация                                    | Подход                                          |
| ------------------------------------------- | ----------------------------------------------- |
| Простая app-level стилизация                | plain CSS / CSS Modules                         |
| Быстрый product UI и utility-first workflow | Tailwind CSS + clsx                             |
| Typed build-time styles                     | vanilla-extract / PandaCSS                      |
| Готовые enterprise components               | MUI / Ant Design / PrimeReact                   |
| Собственная дизайн-система                  | Radix / Base UI / React Aria / Ark UI / Ariakit |
| Старый или специфичный стек                 | styled-components / Emotion                     |

</td></tr></table>

</details>

<details>
<summary>Какие подходы к styling есть в React?</summary><br>
<table><tr><td>

**Короткий ответ**

Обычный CSS, CSS Modules, Tailwind, build-time CSS-in-JS, runtime CSS-in-JS, design tokens и готовые UI libraries. Это
общие frontend-решения, не только React-темы; React лишь задает способ привязать их к component tree.

**Полный ответ**

React не определяет собственную модель изоляции стилей: `className` задает CSS-класс, а `style` позволяет задать
свойства непосредственно на элементе. Основные варианты различаются тем, когда формируются правила:

| Подход               | Где формируются правила                        | Как выбираются           |
| -------------------- | ---------------------------------------------- | ------------------------ |
| Обычный CSS          | В CSS-файлах                                   | Имена классов, каскад    |
| CSS Modules          | При сборке                                     | Импорт локальных классов |
| Tailwind             | При сборке по именам классов в исходниках      | Готовые утилиты          |
| Runtime CSS-in-JS    | При исполнении                                 | Свойства и тема          |
| Build-time CSS-in-JS | При сборке (для статически извлекаемых правил) | Сгенерированные классы   |

Дизайн-токены можно применять с любым из этих подходов, например через CSS-переменные. Готовая UI-библиотека определяет
доступные компоненты, темы и контракты настройки; это отдельное решение.

При выборе проверьте SSR, темы, динамические значения, размеры CSS/JS и то, как легко команде отличить переиспользуемый
компонент от локальной разметки. Не стоит менять весь подход только из-за нескольких сложных анимаций или одной
динамической темы.

</td></tr></table>

</details>

<details>
<summary>Когда достаточно plain CSS или CSS Modules?</summary><br>
<table><tr><td>

**Короткий ответ**

Plain CSS подходит для небольших проектов и глобальных слоев. CSS Modules дают локальный scope классов без runtime cost
и хорошо работают в долгоживущих продуктах, где не нужен тяжелый styling framework.

**Полный ответ**

Обычный CSS хорошо подходит для базовых стилей документа, дизайн-токенов и общих правил layout. При росте числа
компонентов одинаковые имена классов могут пересекаться: два файла с `.button` влияют на обе кнопки, а победителя
определяет каскад.

В Vite импорт CSS Modules возвращает объект соответствия локальных имен фактически сгенерированным классам:

```tsx
import styles from './button.module.css';

export function Button() {
    return <button className={styles.button}>Сохранить</button>;
}
```

![Одинаковые классы в обычном CSS и CSS Modules](assets/react-css-module-scope.png)

В локальном примере React 19.3.1 и Vite 8.4.3 обе кнопки с одним глобальным классом оказались синими. После перехода на
два модуля одноименные локальные классы получили разные имена, и браузер отобразил красную и синюю кнопки независимо.

Модуль не является Shadow DOM: глобальные селекторы, наследование, переменные и каскад по-прежнему работают. CSS Modules
достаточно, когда нужно разделить стили компонентов, но нет необходимости создавать правила из произвольных значений во
время выполнения. [CSS Modules в Vite](https://vite.dev/guide/features.html#css-modules).

</td></tr></table>

</details>

<details>
<summary>Почему Tailwind часто выбирают в React-проектах?</summary><br>
<table><tr><td>

**Короткий ответ**

Tailwind ускоряет сборку UI, хорошо сочетается с headless libraries и уменьшает переключение между JSX и CSS-файлами.
Минус - риск шумной разметки и необходимость дисциплины в design tokens и component boundaries.

**Полный ответ**

Утилиты описывают отступы, цвета и адаптивность рядом с JSX. Согласованные значения темы помогают не изобретать размеры
в каждом компоненте. Повторяющееся поведение лучше спрятать в компоненте, а не копировать длинные списки классов по
приложению.

Сборщик должен увидеть полные имена классов в исходниках. В Tailwind 4 динамически собранная строка вроде
`bg-${color}-500` сама по себе не дает сборщику информацию о нужном правиле. Варианты задавайте явным отображением:

```tsx
const variants = {
    primary: 'bg-blue-500',
    danger: 'bg-rose-500',
} as const;

export function Action({variant}: {variant: keyof typeof variants}) {
    return <button className={variants[variant]}>Сохранить</button>;
}
```

В сборке Tailwind 4.3.5 с источником, ограниченным этим примером, динамическая строка появилась в DOM как `bg-red-500`,
но фон остался прозрачным. Для статического варианта правило было сгенерировано, и фон стал синим. Это проверено в
Chromium, а не только по наличию класса в DOM.

Для значений, которые нельзя перечислить заранее, подходят CSS-переменные или обычный `style`. Не выбирайте Tailwind
только из-за популярности: если проект уже использует согласованную систему компонентов и CSS Modules, переход может не
дать выигрыша. [Как Tailwind находит классы](https://tailwindcss.com/docs/detecting-classes-in-source-files).

</td></tr></table>

</details>

<details>
<summary>Чем component library отличается от headless UI library?</summary><br>
<table><tr><td>

**Короткий ответ**

Component library вроде MUI, Ant Design, Mantine или PrimeReact дает готовый внешний вид и поведение.
Headless/primitives подход вроде Radix, Base UI, React Aria, Ark UI, Ariakit или Headless UI дает accessibility и state
behavior, но внешний вид команда строит сама.

**Полный ответ**

Готовая библиотека компонентов обычно объединяет поведение, внешний вид и тему. Например, кнопка и диалог используют
одни design tokens, размеры и состояния. Это сокращает время разработки типового интерфейса.

Headless-библиотека предоставляет примитивы поведения: открытие и закрытие, управление фокусом, обработку клавиатуры и
ARIA-атрибуты. Команда сама определяет разметку, CSS и визуальные состояния там, где библиотека позволяет их менять.
Например, в [Radix Tabs](https://www.radix-ui.com/primitives/docs/components/tabs) есть `data-state` для оформления
выбранной вкладки, а клавиатурная навигация уже реализована.

Выбор зависит от дизайн-системы:

- Если продукт принимает внешний вид готового набора, не нужно заново проектировать каждое состояние.
- Если у компании собственные токены и сложные требования к внешнему виду, headless-примитивы уменьшают количество
  переопределений стилей. Но оформление, контраст, состояния ошибки и документация остаются работой команды.
- Для простого раскрывающегося блока сначала стоит проверить нативный `<details>`. Сложный компонент нужен, если есть
  дополнительные требования к поведению.

Headless не означает отсутствие DOM и не гарантирует доступность после произвольной замены разметки. Например, при
использовании [asChild в Radix](https://www.radix-ui.com/primitives/docs/guides/composition) пользовательский компонент
должен передать полученные свойства и ref на подходящий DOM-элемент. Замена кнопки на нефокусируемый `<div>` может
сломать работу с клавиатуры.

</td></tr></table>

</details>

<details>
<summary>Почему accessibility нельзя перекладывать только на UI library?</summary><br>
<table><tr><td>

**Короткий ответ**

Library может помочь с keyboard behavior и ARIA patterns, но не знает ваш контент, labels, error messages, focus flow и
product context. Как и в Angular, ответственность за итоговую доступность остается у команды.

**Полный ответ**

Библиотека может расставить роли, связать элементы через ARIA и реализовать переходы фокуса. Смысл конкретных элементов
знает только приложение.

Например, в компоненте вкладок библиотека создает `role="tab"`, связывает вкладку с панелью и управляет `aria-selected`.
Если разработчик заменит текст кнопки на декоративную иконку с `aria-hidden="true"`, вкладка останется без доступного
имени. Нужно добавить видимый текст или подходящий `aria-label`.

В [шаблоне WAI-ARIA для вкладок](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/) различаются фокус и выбор. При ручной
активации стрелка перемещает фокус, но содержимое изменяется только после Enter или Space. Это полезно, если загрузка
панели занимает заметное время. При автоматической активации содержимое меняется вслед за фокусом.

![Ручное переключение вкладок: фокус и выбранная панель](assets/react-tabs-manual-focus.png)

Что проверить в тесте приложения:

- Вкладки находятся через роль и доступное имя, а не через CSS-класс.
- Стрелка перемещает фокус; до подтверждения старая панель остается выбранной.
- После Enter открывается соответствующая панель, в том числе в интерфейсе с двумя независимыми группами вкладок.
- Фокус виден, текст читается, контраст достаточен, масштабирование не скрывает содержимое.

Проверка DOM и автоматический аудит полезны, но не заменяют проверку реальным экранным диктором и клавиатурой. Отдельно
следует проверить сообщения об ошибках, фокус после закрытия диалога и поведение при увеличении текста.

</td></tr></table>

</details>

### Animation и charts

<details>
<summary>Когда достаточно CSS animations?</summary><br>
<table><tr><td>

**Короткий ответ**

Для hover/focus, простых transitions, skeletons и небольших enter/exit effects лучше начать с CSS. Animation library
нужна, когда есть сложные timelines, gestures, physics или координация нескольких элементов.

**Полный ответ**

Для двух состояний (например, нажатая и обычная кнопка) часто достаточно `transition`, а для повторяющейся или
многошаговой анимации подойдут `@keyframes` и `animation`. React меняет класс или атрибут, браузер рассчитывает
промежуточные значения.

```css
.button {
    transition: transform 180ms ease-out;
}

.button:active {
    transform: scale(0.97);
}

@media (prefers-reduced-motion: reduce) {
    .button {
        transition: none;
        transform: none;
    }

    .button:active {
        transform: none;
    }
}
```

При уменьшении движения действие остается доступным: меняется только визуальная обратная связь. Этот CSS проверен в
Chromium с обоими значениями prefers-reduced-motion. Для движения и прозрачности обычно подходят transform и opacity:
они часто обходятся без перерасчета layout, но это не гарантирует отсутствие затрат на отрисовку.

Если React удаляет узел по условию сразу, CSS уже не сможет проиграть его выходную анимацию. Нужно отложить удаление или
использовать механизм, который удерживает уходящий элемент. Для сценариев с управляемой длительностью, жестами и
согласованными последовательностями стоит оценить Web Animations API или библиотеку.
[CSS transitions](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Transitions/Using),
[уменьшение движения](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion).

</td></tr></table>

</details>

<details>
<summary>Чем Motion отличается от GSAP?</summary><br>
<table><tr><td>

**Короткий ответ**

Motion хорошо ложится на React components и declarative UI transitions. GSAP сильнее в сложных timeline-анимациях,
скролл-сценариях и production motion design, но требует аккуратной интеграции с React lifecycle.

**Полный ответ**

Motion for React связывает целевые значения с props компонентов: `animate`, `whileHover`, `layout`. При изменении
состояния компонент получает новую цель, а библиотека организует переход. `AnimatePresence` позволяет проиграть
exit-анимацию перед удалением элемента с устойчивым ключом.

GSAP удобен, когда нужно управлять несколькими элементами как одной последовательностью. Timeline объединяет отдельные
анимации, задает их перекрытие и позволяет перемещать общую позицию во времени, запускать, останавливать и обращать
последовательность.

![Удаление элемента и выходная анимация](assets/react-animation-exit.png)

У обоих инструментов есть декларативные и императивные возможности. Для React-интерфейса со сменой состояния и
перестановкой элементов проще начать с Motion. Для длинной анимации с точной синхронизацией сцен подходит GSAP. Если
используете GSAP в компоненте, связывайте анимации с его жизненным циклом через `useGSAP` или `gsap.context()` и очистку
при размонтировании. Иначе повторный mount может оставить старые эффекты.

Сверяйте требования доступности, SSR и размер клиентской части; наличие React само по себе не требует любой из этих
библиотек. [Motion AnimatePresence](https://motion.dev/docs/react-animate-presence),
[GSAP Timeline](https://gsap.com/docs/v3/GSAP/Timeline/),
[GSAP context](https://gsap.com/docs/v3/GSAP/gsap.context%28%29/).

</td></tr></table>

</details>

<details>
<summary>Когда выбирать physics-based animation?</summary><br>
<table><tr><td>

**Короткий ответ**

Когда движение должно ощущаться как физическое: drag, spring transitions, gestures, interactive panels. Для обычного
fade/slide это часто лишняя зависимость и лишняя сложность.

**Полный ответ**

Для пружинной анимации задают целевое положение и параметры модели движения, а не только длительность и easing.
Жесткость определяет силу возврата к цели, демпфирование гасит колебания, масса влияет на инерцию. Некоторые реализации
учитывают скорость в момент изменения цели.

Типичный пример: пользователь отпускает перетаскиваемую карточку. Ее движение при отпускании зависит от направления и
скорости указателя. Пружина дает плавное возвращение в допустимую позицию, а новую цель можно задать и во время
движения. Для короткой подсветки кнопки такое поведение обычно не требуется: подойдет transition с фиксированным
временем.

Вариант на Motion с физическими параметрами описан в [настройках transition](https://motion.dev/docs/react-transitions).
Не путайте длительность-договоренность с физическим временем остановки: у физической модели оно зависит от начальной
скорости и параметров, а библиотека может завершать движение по порогу скорости и расстояния. Для пользователя с reduced
motion оставьте конечное состояние без необязательных колебаний. В тестах проверяйте достигнутое состояние и реакцию на
повторный ввод, а не произвольный sleep.

</td></tr></table>

</details>

<details>
<summary>Когда использовать D3 напрямую, а когда chart library?</summary><br>
<table><tr><td>

**Короткий ответ**

D3 напрямую нужен для нестандартной визуализации, кастомных scales/layouts и полного контроля. Для dashboard чаще
быстрее взять Recharts, Tremor, nivo, Victory или react-chartjs. visx полезен, когда нужен D3-level контроль, но в
React-компонентной форме.

**Полный ответ**

Для линейного графика продаж с легендой, подсказкой и масштабированием сначала проверь готовую библиотеку. Если нужна
собственная визуализация зависимостей (например, граф с особым расположением узлов и связей), проще использовать
вычислительные модули D3, чем обходить ограничения готового компонента.

У D3 можно отдельно взять шкалы, генераторы путей и алгоритмы раскладки. Например, шкала преобразует сумму в координату
на оси; React через JSX отображает полученные координаты в SVG. Для такой задачи не нужен `useEffect`: расчет зависит от
данных и размеров графика.

При использовании D3 selections, axes и transitions, которые сами изменяют DOM, выдели отдельный узел через ref. React
управляет внешним контейнером, D3 — дочерними узлами внутри него. Если обе библиотеки изменяют один и тот же набор
SVG-элементов, повторный render может отменить изменения D3. Подписки, таймеры и анимации требуют очистки при
размонтировании.

| Задача                                            | Что выбрать                                                               |
| ------------------------------------------------- | ------------------------------------------------------------------------- |
| Стандартный график с фильтрами и подсказками      | Готовая библиотека, например Recharts                                     |
| Необычная геометрия, но привычный React rendering | Модули D3 без изменения DOM или visx                                      |
| Собственные интерактивные раскладки               | D3 с выделенной областью DOM либо актуальный специализированный компонент |

При выборе учитывай доступность, работу с клавиатурой, SSR, объем данных, размер пакета и стоимость поддержки. Кастомный
SVG не получает полноценные подсказки или доступное текстовое описание автоматически.

[Документация D3: использование в React](https://d3js.org/getting-started#d3-in-react).

</td></tr></table>

</details>

<details>
<summary>Какие performance-риски есть у charts в React?</summary><br>
<table><tr><td>

**Короткий ответ**

Большие datasets, частые re-render-ы, тяжелые SVG trees, resize handlers и animations могут быстро стать hot path. Важно
агрегировать данные, memoize дорогие расчеты, виртуализировать списки рядом с charts и не пересоздавать config без
причины.

**Полный ответ**

Разделяй стоимость подготовки данных, рендера React и отрисовки браузером. Даже если `useMemo` сохранил готовые
координаты, тысячи SVG-элементов могут загрузить layout и paint. Canvas уменьшает число DOM-узлов, но придется отдельно
решить hit testing, подписи, клавиатурную навигацию и текстовую альтернативу.

Пример: на графике шириной 600 пикселей показаны 60 000 измерений за выбранный интервал. Если нужен обзор пиков за весь
интервал, можно группировать упорядоченные измерения по временным интервалам, соответствующим пикселям, и сохранять
минимум и максимум. Среднее легко скроет краткий скачок. Для одного интервала из конечных чисел:

```ts
function extent(values: readonly number[]): [number, number] | null {
    if (!values.length) {
        return null;
    }

    return values.reduce<[number, number]>(
        ([min, max], value) => [Math.min(min, value), Math.max(max, value)],
        [values[0], values[0]],
    );
}

extent([3, 4, 40, 3]); // [3, 40], среднее 12.5
```

![Минимум и максимум сохраняют кратковременный пик при группировке измерений](assets/react-chart-min-max.png)

Для временного ряда сохраняй и время экстремумов, различай пропуски и нули. При приближении показывай исходные точки;
для точных tooltips оставляй доступ к исходным данным. Такой способ годится для обзора диапазона, но не восстанавливает
форму сигнала или число скачков.

- Профилируй реальные действия (изменение фильтра, resize, движение курсора), а не только первоначальное отображение.
- `useMemo` помогает при дорогих вычислениях и стабильных зависимостях. Не создавай новый массив данных на каждый render
  без необходимости и не мутируй существующий массив.
- Ограничь частоту обработки частых событий, отключи лишние анимации и сравни SVG, Canvas или специализированное решение
  на типичном объеме данных.

Сначала измерь время подготовки данных, затем React Profiler и браузерный Performance trace: узкие места могут оказаться
в разных частях приложения. Не обещай универсальный порог количества точек или ускорение без замеров.

[React: useMemo](https://react.dev/reference/react/useMemo),
[Chart.js: производительность и сокращение числа точек](https://www.chartjs.org/docs/latest/general/performance.html).

</td></tr></table>

</details>

### Testing

<details>
<summary>Как выбрать testing stack?</summary><br>
<table><tr><td>

**Короткий ответ**

Краткая суть раскрыта в полном ответе с кодом или практическим примером.

**Полный ответ**

Выбирайте окружение по тому, какую ошибку должен обнаружить тест. Один и тот же сценарий корзины можно проверять на трех
уровнях:

| Уровень   | Что проверяем                                                                      | Инструмент                                            |
| --------- | ---------------------------------------------------------------------------------- | ----------------------------------------------------- |
| Модуль    | Расчет суммы и скидки без React                                                    | Vitest или Jest в Node.js                             |
| Компонент | Кнопка недоступна на время отправки заказа, ошибка выводится рядом с формой        | Testing Library с тест-раннером                       |
| Браузер   | Фокус после открытия диалога, прокрутка, восстановление корзины после перезагрузки | Playwright, Cypress или браузерные компонентные тесты |

При проверке компонента обращайтесь к роли и доступному имени кнопки, а не к CSS-классу или внутреннему состоянию хука.
Сетевой ответ можно подменить через MSW. Отдельно проверяйте отказ сервера и повторную попытку, а не только успешное
сохранение.

**Граница окружения.** В тесте со стилем `width: 200px` вызов `getBoundingClientRect().width` в jsdom вернул 0, а в
Chromium — 200. Эмуляция DOM не рассчитывает раскладку страницы. Поэтому тест на размеры, перекрытия или положение
элемента должен запускаться в браузере.

![Разные результаты измерения ширины в эмуляции DOM и браузере](assets/react-test-layout-boundary.png)

[Testing Library: выбор элементов](https://testing-library.com/docs/queries/about/) ·
[Vitest: браузерный режим](https://vitest.dev/guide/browser/)

</td></tr></table>

</details>

<details>
<summary>Чем Vitest отличается от Jest?</summary><br>
<table><tr><td>

**Короткий ответ**

Vitest хорошо интегрируется с Vite, быстрее стартует в Vite-проектах и использует похожий API. Jest остается зрелым
вариантом для старых проектов и ecosystem, но в новых Vite React apps Vitest часто проще.

**Полный ответ**

Vitest использует инфраструктуру Vite для разрешения и преобразования модулей. Для Vite-приложения это позволяет
использовать те же алиасы и плагины, что при разработке. Jest имеет собственную систему разрешения модулей и
трансформаций (`moduleNameMapper`, `transform`). При поддержке существующего проекта это часто уже настроено.

Например, если `@price` объявлен в `resolve.alias` конфигурации Vite и указывает на модуль с функцией
`total(price, quantity)`, Vitest может выполнить тест без отдельных правил разрешения:

```ts
import {expect, it} from 'vitest';
import {total} from '@price';

it('calculates the total price', () => {
    expect(total(120, 2)).toBe(240);
});
```

Совпадение интерфейса `expect` не гарантирует, что все тесты перенесутся без изменений: проверьте моки модулей, ESM,
setup-файлы, окружение и настройки таймеров. При миграции я бы сначала прогнал одну группу тестов в обоих раннерах,
сравнил покрытие и только потом удалил старый конфиг. Скорость сравнивают на своем наборе тестов и одинаковом окружении,
а не по названию инструмента. Для нового Vite-проекта разумно начать с Vitest; в зрелом Jest-проекте миграция должна
решать конкретную проблему.

[Vitest: зачем нужен Vite](https://vitest.dev/guide/why) ·
[Jest: преобразование кода](https://jestjs.io/docs/code-transformation) ·
[Jest: конфигурация](https://jestjs.io/docs/configuration)

</td></tr></table>

</details>

<details>
<summary>Что тестирует React Testing Library?</summary><br>
<table><tr><td>

**Короткий ответ**

RTL помогает тестировать поведение компонента глазами пользователя: текст, роли, формы, клики, ошибки. Она намеренно
отталкивает от проверки internal state и implementation details.

**Полный ответ**

React Testing Library рендерит React-компонент в DOM и дает запросы к элементам через доступные роли, имена и текст.
Тест проверяет контракт интерфейса, а не то, как внутри компонента устроен state.

Например, после нажатия кнопки пользователь должен увидеть новый статус. Условно моделируем сохранение локально, без
HTTP:

```tsx
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {useState} from 'react';
import {cleanup, render, screen} from '@testing-library/react';
import {userEvent} from '@testing-library/user-event';

function SaveButton() {
    const [saved, setSaved] = useState(false);

    return (
        <>
            <button onClick={() => setSaved(true)}>Сохранить</button>
            <div role="status">{saved ? 'Сохранено' : 'Не сохранено'}</div>
        </>
    );
}

test('показывает результат сохранения', async () => {
    const user = userEvent.setup();

    try {
        render(<SaveButton />);
        assert.equal(screen.getByRole('status').textContent, 'Не сохранено');
        await user.click(screen.getByRole('button', {name: 'Сохранить'}));
        assert.equal(screen.getByRole('status').textContent, 'Сохранено');
    } finally {
        cleanup();
    }
});
```

Пример предполагает настроенное DOM-окружение (например, jsdom). Для асинхронного появления элемента используйте
`findByRole` или `findByText`, для синхронного поиска — `getByRole`, для проверки отсутствия — `queryByRole`. Не ищите
кнопку по внутреннему CSS-классу: переименование класса не меняет ее поведение.

В jsdom нельзя надежно проверить реальную геометрию, перекрытие элементов, скролл или поведение браузерного фокуса в
сложных виджетах. Для таких случаев нужен тест в браузере.

См. [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/) и
[типы запросов](https://testing-library.com/docs/queries/about/).

</td></tr></table>

</details>

<details>
<summary>Когда нужен Playwright?</summary><br>
<table><tr><td>

**Короткий ответ**

Для критичных end-to-end flows: login, checkout, создание сущности, routing, permissions, интеграция с backend или
browser APIs. Как и в Angular, E2E стоит использовать точечно, потому что они дороже unit/component tests.

**Полный ответ**

Playwright нужен там, где важен настоящий браузер: переход между страницами, фокус, клавиатура, загрузка файлов, cookies
и запросы. Чистую функцию расчета стоимости дешевле проверить без браузера. Компонент с формой можно проверить через
Testing Library, а сохранение профиля в составе приложения - через Playwright.

Предположим, страница `/profile` отправляет `PUT /api/profile`. Тест воспроизводит отказ сервера и повторную попытку:

```ts
import {expect, test} from '@playwright/test';

test('повтор после ошибки сохранения', async ({page}) => {
    let attempts = 0;

    await page.route('**/api/profile', async (route) => {
        attempts++;

        await route.fulfill({
            status: attempts === 1 ? 500 : 200,
            json: {},
        });
    });

    await page.goto('/profile');

    const button = page.getByRole('button', {name: 'Сохранить'});

    await button.click();
    await expect(page.getByRole('alert')).toHaveText('Не удалось сохранить');
    await expect(page.getByRole('status')).toHaveCount(0);

    await button.click();
    await expect(page.getByRole('status')).toHaveText('Сохранено');
    await expect(page.getByRole('alert')).toHaveCount(0);
    expect(attempts).toBe(2);
});
```

Тест предполагает настроенный `baseURL` и приложение с указанным контрактом. Он проверяет UI и обработку HTTP-ответов,
но не доказывает, что настоящий сервер сохранил данные. Для этого нужен отдельный интеграционный сценарий с backend и
чтением результата. Вместо `waitForTimeout` используются повторяющиеся до выполнения условия
[web-first assertions](https://playwright.dev/docs/test-assertions), а роль и имя кнопки берутся из интерфейса.

</td></tr></table>

</details>

<details>
<summary>Что такое MSW и зачем он нужен?</summary><br>
<table><tr><td>

**Короткий ответ**

MSW перехватывает network requests и позволяет тестировать UI без настоящего backend. Это удобно для component и
integration tests, где важна реалистичная работа API layer.

**Полный ответ**

Mock Service Worker подменяет ответы на границе HTTP. В браузере библиотека использует Service Worker, в Node.js —
механизм перехвата запросов. Код приложения продолжает вызывать `fetch` или свой HTTP-клиент.

Это полезно для проверки загрузки, ошибок сервера и формата ответа без подмены hook или API-функции в каждом тесте.
Например, один и тот же клиент должен прочитать список поездок и отклонить ответ с HTTP 503 (MSW 3.x):

```ts
import assert from 'node:assert/strict';
import {after, afterEach, before, test} from 'node:test';
import {http, HttpResponse} from 'msw';
import {setupServer} from 'msw/node';

const url = 'https://example.test/api/trips';
const server = setupServer(http.get(url, () => HttpResponse.json([{id: 1}])));

async function loadTrips() {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
    }

    return response.json();
}

before(() => server.listen({onUnhandledFrame: 'error'}));
afterEach(() => server.resetHandlers());
after(() => server.close());

test('загрузить поездки', async () => {
    assert.deepEqual(await loadTrips(), [{id: 1}]);
});

test('обработать ошибку сервера', async () => {
    server.use(http.get(url, () => new HttpResponse(null, {status: 503})));

    await assert.rejects(loadTrips, /HTTP 503/);
});

test('следующий тест получает исходный ответ', async () => {
    assert.deepEqual(await loadTrips(), [{id: 1}]);
});
```

![Граница подмены HTTP-запроса в тесте](assets/msw-network-boundary.png)

`fetch` сам не отклоняет Promise при статусах 4xx/5xx, поэтому проверка `response.ok` необходима. Сброс обработчиков
после каждого теста предотвращает утечку сценария 503 в следующий тест. Необработанные запросы следует считать ошибкой
теста, чтобы ошибочный URL не привел к незапланированному обращению в сеть. В MSW 2.x эта настройка называется
`onUnhandledRequest`, в 3.x — `onUnhandledFrame`. См.
[руководство по миграции](https://mswjs.io/docs/migrations/2.x-to-3.x/).

MSW не доказывает, что настоящий backend соответствует заявленному контракту. Для проверки совместимости схемы,
авторизации и реальной интеграции нужны отдельные тесты.

См. [интеграция MSW с Node.js](https://mswjs.io/guides/integrations/node).

</td></tr></table>

</details>

<details>
<summary>Когда snapshot tests полезны, а когда вредят?</summary><br>
<table><tr><td>

**Короткий ответ**

Полезны для стабильного generated output или маленьких структур, где snapshot действительно читают. Вредят, когда снимок
большой, часто обновляется и заменяет нормальные behavioral assertions.

**Полный ответ**

Snapshot полезен, когда небольшой сериализованный результат сам является контрактом: например, структура конфигурации,
сгенерированный документ или доступное дерево элемента. Снимок должен быть небольшим и понятным при ревью. Обновление
snapshot после любого падения превращает его в проверку текущей реализации.

У двух кнопок может быть одинаковый HTML, но разное поведение:

```tsx
const good = <button onClick={save}>Сохранить</button>;
const bad = <button onClick={() => {}}>Сохранить</button>;
```

`renderToStaticMarkup(good)` и `renderToStaticMarkup(bad)` возвращают одинаковую строку: `<button>Сохранить</button>`.
Обработчики событий не входят в сериализованный HTML. Поэтому проверка снимка не обнаружит потерю сохранения. В тесте
поведения после клика нужно проверить вызов `save` или видимый итог, а не только совпадение разметки.

Снимок также не доказывает работу клавиатуры, видимость ошибки во время выполнения или корректность фокуса. Используйте
точечные assertions для этих свойств. См. [API снимков Vitest](https://vitest.dev/guide/snapshot).

</td></tr></table>

</details>

### Auth, backend и database

<details>
<summary>Почему auth - это не React-задача сама по себе?</summary><br>
<table><tr><td>

**Короткий ответ**

Auth связан с backend, cookies, sessions, OAuth/OIDC, CSRF/XSS, storage и deployment. React может показать login UI и
читать session state, но модель безопасности определяется сервером и инфраструктурой.

**Полный ответ**

React отображает состояние входа, а сервер устанавливает личность и проверяет право на каждую операцию. Это две разные
проверки:

- Аутентификация: кто отправляет запрос? Например, сервер находит активную сессию по cookie.
- Авторизация: может ли этот пользователь изменить именно этот заказ? Решение зависит от владельца заказа, роли,
  организации и текущего состояния ресурса.

Например, скрытая кнопка «Удалить» уменьшает количество ошибочных действий в интерфейсе. Но если запрос к API отправить
напрямую, сервер все равно должен самостоятельно проверить права. Защищенный маршрут React Router или Angular guard
также отвечает за навигацию, а не за доступ к серверным данным.

| Ситуация                           | Ответ сервера | Действие интерфейса      |
| ---------------------------------- | ------------- | ------------------------ |
| Сессии нет или она истекла         | `401`         | Показать вход            |
| Сессия есть, права на операцию нет | `403`         | Показать отказ           |
| Сервис временно недоступен         | `503`         | Показать ошибку и повтор |

![Проверка доступа на сервере независимо от кнопки в интерфейсе](assets/react-auth-boundary.png)

Для интервью полезно пояснить, что правило действует и для запросов от серверного React-компонента, и для обычного SPA:
[OWASP рекомендует проверять права при каждом запросе](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html).

</td></tr></table>

</details>

<details>
<summary>Где хранить auth session?</summary><br>
<table><tr><td>

**Короткий ответ**

Для web-приложений часто безопаснее httpOnly cookies и server/session validation, чем хранить access token в
localStorage. В React state можно держать только derived UI state о пользователе, а не делать frontend единственным
источником правды.

**Полный ответ**

Для приложения с собственным BFF или сервером на том же origin удобен непрозрачный идентификатор сессии. Сервер хранит
сессию и возвращает заголовок, например:

```http
Set-Cookie: __Host-session=<opaque-id>; Path=/; Secure; HttpOnly; SameSite=Lax
```

`HttpOnly` запрещает читать cookie из JavaScript, `Secure` ограничивает передачу защищенным соединением, а `SameSite`
сокращает отправку cookie в межсайтовых запросах. Для префикса `__Host-` также нужны `Path=/` и отсутствие `Domain`. Это
не полная защита от XSS или CSRF: выполняющийся на странице чужой скрипт может отправить запрос с cookie; для изменяющих
состояние запросов нужна серверная защита от CSRF.

В React хранится результат проверки сессии, а не секрет. При перезагрузке приложение снова обращается к серверу:

```ts
type Session = {status: 'anonymous'} | {status: 'authenticated'; user: {id: string}};

export async function loadSession(signal: AbortSignal): Promise<Session> {
    const response = await fetch('/api/session', {
        credentials: 'same-origin',
        cache: 'no-store',
        signal,
    });

    if (response.status === 401) {
        return {status: 'anonymous'};
    }

    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
    }

    const user: unknown = await response.json();

    if (
        !user ||
        typeof user !== 'object' ||
        !('id' in user) ||
        typeof user.id !== 'string'
    ) {
        throw new Error('Invalid session response');
    }

    return {status: 'authenticated', user: {id: user.id}};
}
```

В этом примере `401` означает, что пользователь не вошел. Сбой сети, `403`, `503` или некорректный ответ не должны
превращаться в успешный выход из аккаунта. Компонент показывает состояние загрузки, а ошибки обрабатывает отдельно;
устаревший запрос можно отменить через переданный `AbortSignal`. Сервер должен инвалидировать сессию при выходе, а не
только очистить React state.

В архитектуре без BFF возможна работа с краткоживущими токенами на стороне браузера, но это другой набор рисков;
`localStorage` доступен JS-коду origin. Не храните долгоживущие секреты в нем ради удобства. Подробнее:
[Set-Cookie](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie),
[управление сессиями](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html),
[CSRF](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html).

</td></tr></table>

</details>

<details>
<summary>Когда использовать hosted auth provider?</summary><br>
<table><tr><td>

**Короткий ответ**

Clerk, Auth0, WorkOS AuthKit, Supabase Auth, Firebase Auth или AWS Cognito уместны, когда команда хочет быстрее получить
OAuth, SSO, MFA, user management и compliance features. Self-hosted auth оправдан, если есть сильные требования к
контролю, стоимости, данным или интеграции.

**Полный ответ**

Управляемый провайдер полезен, если продукту нужны вход через корпоративный SSO, MFA, восстановление аккаунта,
управление пользователями и интеграции, а заниматься собственной системой идентификации команда не готова. Сравнивать
стоит не количество пунктов в SDK, а сценарии:

- B2B: отдельные организации, SSO и удаление доступа у уволенного сотрудника.
- B2C: восстановление пароля, MFA, защита входа от перебора и стоимость на активного пользователя.
- Долгосрочная поддержка: доступность сервисов, экспорт пользователей, регион хранения данных, аудит, миграция и
  ограничения тарифов.

В типичном web-приложении сервер перенаправляет браузер к провайдеру, получает код авторизации, обменивает его на
токены, проверяет их и создает собственную сессию. Для входа используется протокол OpenID Connect поверх OAuth 2.0; сам
OAuth отвечает за делегирование доступа. Реализацию протокола стоит поручить проверенной библиотеке, соблюдая требования
к redirect URI, state, PKCE и проверке токенов.

Даже если провайдер подтвердил личность, доступ к конкретному счету или документу остается ответственностью приложения.
Например, удаление сотрудника из команды должно отзывать соответствующие права, а не только скрывать его профиль в
интерфейсе. Self-hosted решение оправдано при специальных требованиях к размещению или контролю, но требует собственного
сопровождения, обновлений и мониторинга. См.
[OpenID Connect Core](https://openid.net/specs/openid-connect-core-1_0-18.html).

</td></tr></table>

</details>

<details>
<summary>Чем Next.js API routes отличаются от отдельного backend?</summary><br>
<table><tr><td>

**Короткий ответ**

API routes/server functions живут рядом с frontend и удобны для BFF, simple endpoints и server-side integration.
Отдельный backend лучше, когда есть независимый lifecycle, несколько клиентов, сложная domain model, очереди, фоновые
jobs или отдельная backend-команда.

**Полный ответ**

В Next.js обработчик `app/api/orders/route.ts` (App Router) принимает Web API `Request` и возвращает `Response`. В Pages
Router аналогичную роль выполняют API Routes. Такой endpoint удобен как Backend for Frontend (BFF): сервер получает
данные из нескольких сервисов, проверяет сессию и возвращает именно то, что нужно экрану.

Например, для личного кабинета запрос к `/api/orders?id=42` проходит через сервер приложения. Этот код использует две
прикладные функции: `authenticate` проверяет сессию, а `findOrderForUser` ищет заказ только в пределах доступа текущего
пользователя.

```ts
import {authenticate, findOrderForUser} from './services';

const headers = {'Cache-Control': 'private, no-store'};

export async function GET(request: Request): Promise<Response> {
    const session = await authenticate(request);

    if (!session) {
        return Response.json({error: 'Unauthorized'}, {status: 401, headers});
    }

    const id = new URL(request.url).searchParams.get('id');

    if (!id) {
        return Response.json({error: 'Missing order id'}, {status: 400, headers});
    }

    const order = await findOrderForUser(session.userId, id);

    if (!order) {
        return Response.json({error: 'Not found'}, {status: 404, headers});
    }

    return Response.json({id: order.id, total: order.total}, {headers});
}
```

Идентификатор пользователя берется из проверенной сессии, а не из параметров URL. Сервер не возвращает клиенту все поля
записи заказов. Ответ с персональными данными нельзя кешировать в общем CDN. Реальная реализация сервиса также должна
проверять право доступа к заказу. Если компонент выполняется на сервере, ему обычно проще вызвать сервис напрямую, без
дополнительного HTTP-запроса к собственному Route Handler.

![BFF для веб-клиента и отдельный сервис заказов для разных клиентов](assets/react-bff-boundary.png)

Отдельный сервис заказов нужен, если заказ создают также мобильное приложение и партнеры, а обработка оплаты или фоновые
задачи должны работать независимо от релиза интерфейса. Хранилище, транзакции и правила заказа остаются в сервисе; BFF
адаптирует контракт под экран. Для небольшого приложения можно держать серверную часть в Next.js, но следует проверить
ограничения выбранного хостинга на длительность запросов, постоянные соединения и состояние между вызовами. См.
[Route Handlers](https://nextjs.org/docs/app/getting-started/route-handlers) и
[Backend for Frontend](https://nextjs.org/docs/app/guides/backend-for-frontend).

</td></tr></table>

</details>

<details>
<summary>Когда Hono, Fastify, Express, NestJS или tRPC подходят для React-проекта?</summary><br>
<table><tr><td>

**Короткий ответ**

Hono/Fastify/Express подходят для легкого Node или edge backend. NestJS ближе Angular-разработчикам из-за DI, decorators
и module structure. tRPC особенно полезен, когда frontend и backend на TypeScript и команда хочет end-to-end type
safety.

**Полный ответ**

React работает с HTTP API независимо от серверного фреймворка. Выбор начинается с того, где исполняется сервер, как
будет выглядеть контракт и сколько прикладных подсистем придется поддерживать.

| Инструмент                                                                         | Для какого случая                                                                                                      |
| ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| [Hono](https://hono.dev/docs/concepts/web-standard)                                | Небольшой BFF или API на среде с Web API `Request` и `Response`. Для Node.js есть адаптер.                             |
| [Express](https://expressjs.com/en/guide/using-middleware/)                        | Привычный Node.js HTTP-сервис с маршрутизацией и цепочкой middleware. Валидаторы и структуру модулей выбирает команда. |
| [Fastify](https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/) | Node.js API с JSON Schema для проверки запроса и сериализации результата.                                              |
| [NestJS](https://docs.nestjs.com/first-steps)                                      | Приложение с несколькими предметными модулями, контроллерами, сервисами и DI.                                          |
| [tRPC](https://trpc.io/docs/server/procedures)                                     | Клиент и сервер на TypeScript, которым удобно разделять типы процедур без генерации REST-клиента.                      |

tRPC не требует заменять HTTP-сервер: его процедуры можно подключить к существующему серверу через адаптер. Типы во
время компиляции не проверяют фактический сетевой запрос. Клиент может отправить произвольный JSON, поэтому на сервере
нужны [валидаторы входных данных](https://trpc.io/docs/server/validators) и проверки прав. Если API используют iOS, .NET
и внешние партнеры с независимым циклом обновления, полезнее стабильный протокольный контракт (например, REST с
OpenAPI), даже если внутри сервиса используется TypeScript.

Например, для двух маршрутов небольшого BFF достаточно Hono в подходящей среде. Для сервисов каталога, платежей и
доставки NestJS может сократить количество разрозненных архитектурных соглашений. Выбор нужно проверить на реальных
операциях продукта, а не на сравнении количества запросов в секунду для пустого /health.

</td></tr></table>

</details>

<details>
<summary>Чем Drizzle отличается от Prisma на уровне выбора?</summary><br>
<table><tr><td>

**Короткий ответ**

Prisma дает высокий DX, schema-first workflow и зрелый ecosystem. Drizzle ближе к SQL-like typed query builder и может
быть привлекательнее для команд, которым нужен более явный контроль SQL. В любом случае database layer не должен
зависеть от React.

**Полный ответ**

Обе библиотеки помогают TypeScript-коду получать типизированные результаты из базы данных и управлять изменениями схемы.
Они работают на сервере, за границей HTTP API.

- [Drizzle](https://orm.drizzle.team/docs/select) позволяет описать таблицы в TypeScript и строить запросы, похожие на
  SQL: `select`, `join`, `where`, агрегаты. Команде с опытом SQL удобно видеть, из каких таблиц и колонок получится
  результирующий набор.
- [Prisma ORM](https://www.prisma.io/docs/orm) предоставляет типизированный слой запросов на основе модели или контракта
  данных. У Prisma ORM 7 и 8 различаются API и процесс миграций, поэтому пример из одного руководства нельзя без
  проверки переносить в другое. В актуальном API есть и SQL-подобный построитель запросов.

Для простого CRUD и связей между сущностями удобно проверить, сколько кода требуется для типовых операций. Для
аналитического экрана с несколькими соединениями, группировкой и пагинацией важнее оценить получившийся SQL: количество
запросов, индекс, план исполнения, блокировки и поведение в транзакции. Наличие типизации не исключает N+1 запросов или
ошибок на конкурентных обновлениях.

Перед выбором стоит реализовать один сложный запрос на реальной схеме и одну миграцию с обратной совместимостью.
Например, добавление обязательного поля в таблицу с миллионом строк требует согласовать заполнение существующих записей
и выкладку приложения. Ни Drizzle, ни Prisma не могут автоматически определить допустимый простой продукта.
Сгенерированную миграцию нужно проверить и применить в соответствии с выбранной стратегией. См.
[Drizzle migrations](https://orm.drizzle.team/docs/migrations) и
[Prisma migrations](https://www.prisma.io/docs/orm/migrations/how-migrations-work).

</td></tr></table>

</details>

### Hosting

<details>
<summary>Как выбрать hosting?</summary><br>
<table><tr><td>

**Короткий ответ**

Краткая суть раскрыта в полном ответе с кодом или практическим примером.

**Полный ответ**

| Ситуация                            | Подход                                                 |
| ----------------------------------- | ------------------------------------------------------ |
| Static SPA                          | Firebase Hosting / Netlify / Vercel / Cloudflare Pages |
| Next.js с managed DX                | Vercel                                                 |
| Edge/serverless functions           | Cloudflare / Vercel / Netlify                          |
| Fullstack app с long-running server | Render / Fly.io / Railway                              |
| Больше контроля и дешевле infra     | VPS: DigitalOcean / Hetzner / Coolify                  |
| Enterprise cloud requirements       | AWS / Azure / Google Cloud                             |

</td></tr></table>

</details>

<details>
<summary>Почему Vercel часто выбирают для Next.js?</summary><br>
<table><tr><td>

**Короткий ответ**

Vercel тесно поддерживает Next.js features: SSR, ISR, App Router, serverless/edge functions и previews. Это хороший DX,
но важно понимать vendor lock-in и переносимость нестандартных возможностей.

**Полный ответ**

Vercel поддерживает инфраструктурные возможности Next.js: рендеринг на сервере, кеширование и обновление страниц,
развертывание функций. Можно подключить Git-репозиторий и получать отдельный адрес предварительной версии для каждого
PR. Ревьюер проверяет маршрут в окружении, похожем на production, а не только смотрит на изменение кода.

Например, при обновлении цены товара страница с ISR может некоторое время отдавать ранее сгенерированный HTML. Нужно
проверить, как работают срок актуальности кеша и его принудительная инвалидация. В личном кабинете с пользовательскими
данными требования иные: результат авторизованного запроса нельзя складывать в общий кеш.

При самостоятельном развертывании Next.js в нескольких контейнерах команда отвечает за согласование кешей, прокси, логи
и совместимость версий клиента и сервера во время выкладки. На Vercel есть
[Skew Protection](https://vercel.com/docs/skew-protection) для поддерживаемых сценариев: она помогает направлять запросы
клиента к его версии приложения. Доступность, конфигурация и период поддержки старых версий зависят от условий
платформы.

Перед выбором Vercel следует проверить лимиты длительности исполнения, регионы базы данных, стоимость трафика и
потребление ресурсов. Next.js можно развернуть и как обычный Node.js-сервис; перенос специфичных KV, очередей или
настроек защиты может потребовать отдельной работы. См.
[Next.js на Vercel](https://vercel.com/docs/frameworks/full-stack/nextjs) и
[самостоятельное развертывание](https://nextjs.org/docs/app/guides/self-hosting).

</td></tr></table>

</details>

<details>
<summary>Когда Cloudflare интересен для React/fullstack React?</summary><br>
<table><tr><td>

**Короткий ответ**

Когда важны edge runtime, глобальная близость к пользователю, Cloudflare Pages/Workers и интеграция с KV, D1 или R2. Но
edge runtime имеет ограничения Node APIs, поэтому совместимость нужно проверять заранее.

**Полный ответ**

Для статического React SPA достаточно раздачи собранных файлов через CDN. Если нужны SSR, собственные обработчики HTTP и
доступ к хранилищам, можно использовать Workers. Например, Worker получает запрос из браузера и возвращает HTML или
JSON; серверный код может использовать привязки к хранилищам, которые Cloudflare передает в среду выполнения.

Выбор хранилища зависит от требований к данным:

- KV удобно использовать для конфигурации и редко обновляемых данных, которые часто читают. Из-за
  [eventual consistency](https://developers.cloudflare.com/kv/concepts/how-kv-works/) нельзя считать, что изменение
  немедленно станет заметно во всех регионах. Такую модель нельзя использовать как единственную проверку отозванных прав
  доступа, если отзыв должен действовать сразу.
- [D1](https://developers.cloudflare.com/d1/) предоставляет SQL-хранилище с семантикой SQLite.
  [R2](https://developers.cloudflare.com/r2/) подходит для хранения объектов, например файлов и изображений. Нельзя
  считать все три сервиса взаимозаменяемыми.

Workers поддерживают многие Node.js API, однако наличие импорта еще не доказывает работоспособность библиотеки в этой
среде: некоторые API имеют частичную реализацию или заглушку. Нужно проверять конкретную версию SDK, дату совместимости
и целевой runtime. Для Next.js необходимо проверять выбранный способ развертывания и фактическое покрытие возможностей
фреймворка. В текущей
[документации Cloudflare](https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/) для новых
проектов предлагается vinext, а
[OpenNext](https://developers.cloudflare.com/workers/framework-guides/web-apps/opennext/) остается вариантом для
существующих приложений.

Близость Worker к браузеру не устраняет сетевую задержку запросов к удаленной базе данных. Например, обработчик может
работать рядом с пользователем, но три последовательных запроса к базе в другом регионе займут больше времени, чем один
батч. Измеряйте время выполнения всего сценария и используйте
[документацию Node.js compatibility](https://developers.cloudflare.com/workers/runtime-apis/nodejs/) при проверке
зависимостей.

</td></tr></table>

</details>

<details>
<summary>Чем hosting SPA отличается от hosting SSR-приложения?</summary><br>
<table><tr><td>

**Короткий ответ**

SPA можно раздать как static files через CDN. SSR-приложению нужен runtime: serverless functions, edge runtime или
long-running server. Это влияет на cache, secrets, logs, cold starts и стоимость.

**Полный ответ**

При статической публикации SPA сервер раздает заранее собранные файлы. Навигация внутри приложения обработается React
Router, но обновление страницы отправит настоящий HTTP GET по текущему пути.

![Как статический сервер и SSR обрабатывают прямой переход](assets/react-spa-ssr-routing.png)

Допустим, браузер запрашивает `/cabinet/orders/42`. Если на сервере есть только `index.html` и каталог ресурсов, запрос
получит 404. Для клиентских маршрутов нужно отдавать SPA entry point. Правило fallback не должно превращать 404 для
отсутствующего JS-файла или запрос к `/api` в HTML страницы. Иначе ошибки загрузки ресурса трудно отличить от ошибок
маршрутизации.

При SSR серверный runtime обрабатывает запрос, получает данные, рендерит HTML и отвечает в соответствии с результатом
маршрута (например, 401, 404 или redirect). Для такого режима нужно учитывать холодный старт, серверные логи, доступ к
секретам и кэш. Персональный HTML нельзя помещать в общий CDN-кэш без корректной политики.

Статический экспорт отдельных страниц, например документации, отличается от SPA fallback: страницы существуют как
готовые HTML-файлы, и неизвестный маршрут можно вернуть с 404. В обоих случаях отдельно проверяются прямые переходы,
статус HTTP, доступность ресурсов и отсутствие секретов в клиентском коде.

[React Router: SPA deployment](https://reactrouter.com/how-to/spa),
[Next.js: варианты публикации](https://nextjs.org/docs/app/getting-started/deploying).

</td></tr></table>

</details>

<details>
<summary>Что спросить перед выбором hosting provider?</summary><br>
<table><tr><td>

**Короткий ответ**

Нужен ли SSR, где живет backend, какие требования к regions, secrets, logs, previews, cache, compliance, budget и
rollback. Frontend-разработчик не обязан быть DevOps, но должен понимать, как deployment model влияет на React-стек.

**Полный ответ**

На интервью стоит уточнить требования, которые влияют на эксплуатацию приложения.

| Вопрос                                                    | Зачем спрашивать                                                                               |
| --------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| Где исполняется SSR и как долго может работать запрос?    | Выбрать runtime с необходимой поддержкой библиотек и длительных операций.                      |
| Где находятся данные и кто может обращаться к ним?        | Оценить задержку, регион хранения, роли доступа и требования безопасности.                     |
| Как устроены previews, secrets и логи?                    | Проверять PR без доступа к production-данным и находить причину ошибок после выкладки.         |
| Как выкатывать изменения и возвращаться к прошлой версии? | Проверить совместимость статических ресурсов, API и миграций базы.                             |
| Как измеряется стоимость?                                 | Учесть не только количество запросов, но и вычисления, исходящий трафик, хранение и поддержку. |

Например, пользователь открыл SPA версии 1, но еще не открыл лениво загружаемый отчет. Версия 2 уже развернута, а файл с
хешем версии 1 удален. Старый браузерный код запросит именно старый файл и получит 404. В Vite такая ситуация описана в
разделе [Load Error Handling](https://vite.dev/guide/build#load-error-handling). Если оставить старые неизменяемые
ресурсы на время перехода, пользователь продолжит работать, а новый посетитель получит HTML и JS версии 2. Для HTML
можно указать `Cache-Control: no-cache` (проверка актуальности), а файлы с хешем содержимого кешировать надолго.

![Развертывание SPA с сохранением ресурсов предыдущей версии](assets/react-deployment-skew.png)

Этот эксперимент можно повторить локально: откройте сборку Vite 1 с динамическим импортом, переключите сервер на сборку
2 и нажмите кнопку, загружающую старый chunk. После удаления старого файла запрос возвращает 404; если сохранить его по
исходному адресу, запрос возвращает 200 и старая вкладка продолжает работу. Новая вкладка откроет отчет версии 2.
Сохранение статических файлов не решает несовместимость серверного API или схемы данных. При откате нужно отдельно
проверить выполнение старого API над обновленной базой.

</td></tr></table>

</details>

### i18n, rich text, upload и drag and drop

<details>
<summary>Почему i18n - это не просто словарь строк?</summary><br>
<table><tr><td>

**Короткий ответ**

i18n включает plural rules, dates, numbers, currencies, direction, fallback languages, routing, SEO и перевод контента.
Для React часто встречаются react-i18next, next-intl, Lingui и FormatJS, но базовые проблемы общие для всего frontend.

**Полный ответ**

Перевод кнопок составляет только часть интернационализации. Язык интерфейса определяет формы множественного числа,
порядок слов, правила чтения и форматирование. Например, у русского языка для целых чисел есть формы «1 товар», «2
товара», «5 товаров», «21 товар». Проверка `count === 1` даст неверный результат для 21.

```ts
const rules = new Intl.PluralRules('ru-RU');
const number = new Intl.NumberFormat('ru-RU');

const labels = {
    one: 'товар',
    few: 'товара',
    many: 'товаров',
    zero: 'товаров',
    two: 'товара',
    other: 'товара',
};

function formatCart(count: number): string {
    return `${number.format(count)} ${labels[rules.select(count)]}`;
}

formatCart(21); // 21 товар
formatCart(22); // 22 товара
formatCart(25); // 25 товаров
```

Это упрощенный пример для русского языка. В приложении лучше хранить целые сообщения с параметрами и plural rules:
переводчик может изменить порядок слов, а не только окончание существительного. `Intl.NumberFormat` форматирует сумму,
но не конвертирует валюту: код валюты должен прийти из модели заказа независимо от выбранного языка.

Часовой пояс тоже задается отдельно. Один момент времени может относиться к 31 декабря в UTC и к 1 января в Москве.
Сервер и клиент должны получить согласованную локаль и часовой пояс для первого рендера, иначе отображаемые даты могут
различаться и вызвать ошибку hydration. Для UI с RTL применяйте `dir="rtl"` и логические CSS-свойства, например
`padding-inline-start` вместо `padding-left`. Проверяйте длинные переводы, отсутствующие ключи и текстовые альтернативы
для screen reader, а не только русскую и английскую версии на широком экране.

См. [ECMA-402](https://tc39.es/ecma402/) и
[правила hydration React](https://react.dev/reference/react-dom/client/hydrateRoot).

</td></tr></table>

</details>

<details>
<summary>Когда выбирать react-i18next или next-intl?</summary><br>
<table><tr><td>

**Короткий ответ**

react-i18next подходит для обычных React SPA и проектов, где нужен зрелый i18next ecosystem. next-intl логичен в
Next.js, особенно когда i18n связан с routing, server rendering и переводом metadata.

**Полный ответ**

Сначала определите, где живет локаль и как загружаются переводы. В SPA с личным кабинетом локаль может быть настройкой
пользователя, а перевод каждого экрана загружается по namespace. `react-i18next` дает `useTranslation` для подписки на
язык и переводы. При загрузке namespace учитывайте Suspense или явно обрабатывайте состояние готовности.

Для публичного сайта на Next.js имеет смысл локализовать URL: например, `/ru/catalog` и `/en/catalog`. В App Router
`next-intl` позволяет получить локаль из конфигурации запроса, перевести серверные компоненты и metadata через
`getTranslations`, а интерактивным клиентским компонентам передать нужные сообщения через `NextIntlClientProvider`.
Локализованные URL позволяют открыть ссылку на нужном языке без предварительной записи в localStorage.

![Локаль в SPA и на сервере Next.js](assets/react-i18n-locale-flow.png)

При SSR не используйте общий изменяемый экземпляр i18n с языком последнего запроса: два одновременных запроса от разных
пользователей могут получить чужую локаль. Для react-i18next документация описывает экземпляр на запрос и передачу
начального языка со словарем клиенту. В next-intl используется конфигурация запроса. Первый клиентский рендер должен
соответствовать серверному HTML; форматирование дат с часовым поясом по умолчанию на каждой стороне может этому
помешать.

React-i18next не ограничен SPA и поддерживает SSR. Next-intl не требуется каждому Next.js проекту. Выбор зависит от
готовой инфраструктуры, необходимости локализованных маршрутов и того, какие словари действительно должны попадать в
клиентский bundle.

Документация: [react-i18next: useTranslation](https://www.i18next.com/react/latest/usetranslation-hook),
[SSR](https://www.i18next.com/react/latest/ssr),
[next-intl: серверные и клиентские компоненты](https://next-intl.dev/docs/environments/server-client-components),
[маршрутизация](https://next-intl.dev/docs/routing/setup).

</td></tr></table>

</details>

<details>
<summary>Какие риски есть у rich text editor?</summary><br>
<table><tr><td>

**Короткий ответ**

Rich text - это schema, serialization, paste handling, history, collaboration, accessibility, security и migration
content model. Tiptap, BlockNote, Plate, Lexical и Slate выбирают не по названию, а по требованиям к редактору и данным.

**Полный ответ**

У редактора с форматированием есть собственная модель документа и состояние выделения. Например, в
[ProseMirror](https://prosemirror.net/docs/guide/) схема описывает допустимые узлы и разметку, а изменения проходят как
транзакции. React может отображать панель инструментов и состояние сохранения, но не должен каждый раз заменять
содержимое редактируемого DOM: при этом легко потерять курсор, историю отмены или незавершенный ввод через IME.

При выборе редактора я бы проверял несколько сценариев:

- Вставка текста из Word или Google Docs: восстановление разрешенного форматирования без мусорной разметки.
- Сохранение и повторное открытие документа с вложенными списками, ссылками и изображениями.
- Отмена/повтор, перемещение курсора с клавиатуры и ввод с IME.
- Миграция сохраненных документов после изменения схемы.

Для комментариев достаточно небольшого набора разрешенных узлов. Редактор совместных документов дополнительно требует
синхронизации изменений, разрешения конфликтов и контроля версий. Документ в JSON удобнее изменять по схеме, но сам
формат JSON не гарантирует, что ссылки, вложения и сгенерированный HTML безопасны.

</td></tr></table>

</details>

<details>
<summary>Как безопасно работать с HTML из rich text editor?</summary><br>
<table><tr><td>

**Короткий ответ**

Нужно sanitization, allowlist tags/attributes, осторожность с links/media и понимание, где HTML хранится и рендерится.
React escaping помогает для text nodes, но намеренный render HTML требует отдельной security проверки.

**Полный ответ**

При обычном JSX `<article>{value}</article>` React выводит строку как текст. При `dangerouslySetInnerHTML` строка
становится HTML-разметкой, поэтому пользовательский ввод нельзя передавать туда напрямую, даже если он пришел из своей
базы данных.

Пример для клиентского React-компонента, который отображает ограниченный набор форматирования:

```tsx
import DOMPurify from 'dompurify';

function Preview({value}: {value: string}) {
    const html = DOMPurify.sanitize(value, {
        ALLOWED_TAGS: ['p', 'strong', 'em', 'a'],
        ALLOWED_ATTR: ['href'],
    });

    return <article dangerouslySetInnerHTML={{__html: html}} />;
}
```

В этом примере разрешены абзацы, выделение, ссылки; изображения и обработчики событий удаляются. Если продукту нужны
изображения, таблицы или другие узлы, список нужно расширять по явным требованиям и проверять допустимые источники URL.
Не дописывай HTML после очистки и не подменяй санитайзер регулярными выражениями.

![Обычный текст и очистка HTML перед отображением](assets/react-rich-text-sanitization.png)

На сервере нужна своя проверка правил хранения и доступа, а для SSR - совместимый санитайзер с поддерживаемой актуальной
DOM-реализацией и согласованной политикой клиента и сервера. Не вставляй очищенную строку в другой контекст, например в
JavaScript или CSS. CSP и Trusted Types полезны как дополнительная защита, а не замена очистке.

Документация: [React DOM](https://react.dev/reference/react-dom/components/common#dangerously-setting-the-inner-html),
[DOMPurify](https://github.com/cure53/DOMPurify).

</td></tr></table>

</details>

<details>
<summary>Какие риски есть у file upload?</summary><br>
<table><tr><td>

**Короткий ответ**

Размеры файлов, типы, вирусы, private access, presigned URLs, retry, progress, cancellation и обработка ошибок. Иногда
достаточно native file input, иногда нужны Uppy, UploadThing или собственный flow через storage provider.

**Полный ответ**

Для одного небольшого вложения достаточно `<input type="file">`, `FormData` и HTTP-запроса. Даже если в input указан
`accept="application/pdf"`, это подсказка для выбора файла, а не проверка безопасности. Сервер должен самостоятельно
проверять права пользователя, допустимый объем и содержимое файла, а при необходимости помещать его на карантин до
проверки.

Пример функции отправки файла в API приложения:

```typescript
async function upload(file: File, signal: AbortSignal): Promise<void> {
    const body = new FormData();

    body.append('file', file);

    const response = await fetch('/api/uploads', {method: 'POST', body, signal});

    if (!response.ok) {
        throw new Error(`Upload failed: ${response.status}`);
    }
}
```

Не задавай `Content-Type: multipart/form-data` вручную: браузер сам добавляет разделитель частей. В React храни
состояние конкретной попытки загрузки (ожидание, успех, ошибка), а `AbortController` привяжи к этой попытке. `fetch` не
отклоняет промис только из-за ответа 413 или 500, поэтому проверяется `response.ok`. Отмена на клиенте не гарантирует,
что сервер не успел сохранить файл. Для прогресса отправки можно использовать `XMLHttpRequest.upload`; для больших
файлов стоит рассмотреть протокол с возобновлением загрузки, а не повторять передачу целиком.

Для большого вложения часто используют приватное объектное хранилище: API проверяет права и выдает временный URL для
конкретного объекта, браузер отправляет файл напрямую, затем API проверяет результат и связывает объект с записью. Один
успешный HTTP PUT еще не означает, что файл проверен и опубликован. URL может истечь; повторная попытка должна учитывать
идентификатор загрузки и не создавать несколько одинаковых вложений.

![Загрузка во временное хранилище с подтверждением на сервере](assets/react-file-upload-flow.png)

Документация: [File input](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/file),
[Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch),
[FormData](https://developer.mozilla.org/en-US/docs/Web/API/XMLHttpRequest_API/Using_FormData_Objects),
[XMLHttpRequest.upload](https://developer.mozilla.org/en-US/docs/Web/API/XMLHttpRequest/upload),
[временные URL Amazon S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/PresignedUrlUploadObject.html).

</td></tr></table>

</details>

<details>
<summary>Почему drag and drop сложнее, чем кажется?</summary><br>
<table><tr><td>

**Короткий ответ**

Нужно учитывать keyboard access, screen readers, touch devices, auto-scroll, collision detection, virtualization и
reordering state. dnd-kit часто лучше современного выбора, а react-beautiful-dnd стоит воспринимать как legacy context.

**Полный ответ**

Перетаскивание состоит из двух задач: определить позицию элемента по жесту и обновить модель данных. Например, в списке
задач положение DOM-узла может измениться из-за прокрутки, фильтрации или виртуализации. Порядок задач лучше хранить по
стабильным ID, а не по индексам DOM. Индексы рассчитываются заново по актуальному состоянию.

```typescript
function moveTo<T extends {id: string}>(
    items: readonly T[],
    activeId: string,
    targetId: string,
): readonly T[] {
    const from = items.findIndex(({id}) => id === activeId);
    const to = items.findIndex(({id}) => id === targetId);

    if (from < 0 || to < 0 || from === to) {
        return items;
    }

    const next = [...items];
    const [item] = next.splice(from, 1);

    next.splice(to, 0, item!);

    return next;
}

// При подтверждении перемещения:
// setItems((previous) => moveTo(previous, activeId, targetId));
```

Функция переносит элемент на исходную позицию цели: из [A, B, C] при перемещении A на C получается [B, C, A].
Предполагается, что ID уникальны. Она не меняет исходный массив и игнорирует устаревшее событие, если элемент или цель
уже удалены. Рендер списка использует `key={item.id}`, чтобы локальное состояние строки не переходило к соседу.

Библиотека жестов помогает с определением цели, сенсорами и прокруткой, но не решает правила продукта. При отмене жеста
возвращайся к исходному порядку, при отказе сервера восстанавливай подтвержденный порядок или перечитывай список. Для
клавиатуры и указателя можно дать кнопки «Вверх» и «Вниз», вызывающие ту же операцию перемещения. После перестановки
фокус должен оставаться на перемещенной строке (если она еще видима); изменение позиции можно объявить через область
`aria-live`. WCAG 2.2, критерий 2.5.7, отдельно требует альтернативу перетаскиванию одним указателем, когда сам жест не
является существенным. Проверки клавиатуры недостаточно, если мышью или касанием действие без перетаскивания невозможно.

Документация: [обновление массивов в React](https://react.dev/learn/updating-arrays-in-state),
[ключи списка](https://react.dev/learn/rendering-lists#keeping-list-items-in-order-with-key),
[WCAG 2.5.7](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements).

</td></tr></table>

</details>

### Mobile и desktop

<details>
<summary>Чем React Native отличается от React DOM?</summary><br>
<table><tr><td>

**Короткий ответ**

React Native использует React-модель компонентов, но рендерит native UI, а не DOM. Поэтому знание React помогает, но не
заменяет понимание mobile navigation, gestures, native modules, platform APIs и performance.

**Полный ответ**

В обоих случаях компонент описывает интерфейс на React: props, state, hooks, reconciliation. Различается среда
выполнения и конечный рендерер. React DOM обновляет узлы HTML в браузере, React Native создает представления нативной
платформы Android или iOS. JSX сам по себе не определяет, куда попадет результат.

|                | React DOM                     | React Native                                 |
| -------------- | ----------------------------- | -------------------------------------------- |
| Примитивы      | `div`, `button`, `input`      | `View`, `Pressable`, `TextInput`             |
| Стили          | CSS, каскад, медиазапросы     | Объекты стилей, Yoga, платформенные различия |
| Навигация      | URL, история браузера         | Экраны, стек навигации, deep links           |
| Взаимодействие | DOM-события, клавиатура, мышь | Жесты, касания, виртуальная клавиатура       |

Например, при переносе экрана оформления заказа можно сохранить вычисление суммы и запрос к API, но заменить HTML-форму
на нативные поля, обработать клавиатуру, доступность и кнопку «назад» Android. CSS-библиотека для браузера не становится
автоматически совместимой с React Native.

На интервью стоит объяснить, что виртуализация длинного списка, управление фокусом и жизненный цикл экрана требуют
проверки на реальном устройстве. React Native Web может отобразить поддерживаемые нативные примитивы в браузере, но это
отдельный слой совместимости, а не запуск обычного DOM-компонента на телефоне.

Документация: [Core Components](https://reactnative.dev/docs/components-and-apis),
[Platform-Specific Code](https://reactnative.dev/docs/platform-specific-code).

</td></tr></table>

</details>

<details>
<summary>Когда Expo упрощает разработку?</summary><br>
<table><tr><td>

**Короткий ответ**

Expo дает быстрый старт, managed workflow, OTA updates и готовые APIs для типовых mobile-задач. Он особенно полезен,
когда команда не хочет сразу погружаться в native build infrastructure.

**Полный ответ**

Expo сокращает время на настройку Android/iOS-проектов, совместимых библиотек и сборки. Команда получает CLI, SDK и
инструменты для разработки, например доступ к камере, геолокации и уведомлениям. Но Expo Go и собственное приложение
имеют разные возможности:

- Expo Go содержит фиксированный набор нативных модулей. Подходит для быстрого прототипа.
- Development build включает конкретный нативный код приложения, в том числе сторонние библиотеки и измененную
  конфигурацию.
- Release build нужен для проверки будущего приложения в условиях, близких к production.

Например, экран авторизации можно начать в Expo Go, а при добавлении собственного нативного SDK собрать development
build. Нативные каталоги можно генерировать через Prebuild либо поддерживать самостоятельно; уходить с Expo ради любого
нативного модуля не требуется.

OTA-обновление не заменяет новый бинарник. Если исправили JavaScript и ресурсы без изменения нативного контракта,
совместимая версия приложения может получить обновление. Если добавили нативный модуль, необходимо пересобрать
приложение и изменить runtime version. Иначе старый бинарник может получить код, вызывающий отсутствующий модуль.

Документация: [Development builds](https://docs.expo.dev/develop/development-builds/introduction/),
[Runtime versions](https://docs.expo.dev/eas-update/runtime-versions/).

</td></tr></table>

</details>

<details>
<summary>Когда нужен Electron, а когда Tauri может быть альтернативой?</summary><br>
<table><tr><td>

**Короткий ответ**

Electron подходит, когда нужно desktop-приложение на web stack и важна зрелая ecosystem. Tauri может быть легче по
ресурсам и размеру bundle, но требует учитывать Rust/backend integration и зрелость нужных plugins.

**Полный ответ**

Оба позволяют использовать React для интерфейса настольного приложения, а операции с ОС вынести за границу
веб-интерфейса. Различаются движок и модель интеграции.

|                 | Electron                           | Tauri                                     |
| --------------- | ---------------------------------- | ----------------------------------------- |
| Интерфейс       | Включенный в дистрибутив Chromium  | Системный WebView                         |
| Нативная логика | Главный процесс Node.js, IPC       | Ядро Rust, команды и IPC                  |
| Совместимость   | Одинаковая версия движка в сборках | Версии WebView зависят от ОС              |
| Цена выбора     | Размер дистрибутива и ресурсы      | Проверка WebView и совместимости плагинов |

![Граница веб-интерфейса и нативной части Electron и Tauri](assets/react-desktop-processes.png)

Например, редактор локальных файлов не должен давать рендереру произвольный доступ к файловой системе. В Electron
preload через contextBridge может предоставить узкую операцию открытия файла, а главный процесс проверит аргументы.
Следует сохранять context isolation, sandbox и отключенный Node integration в рендерере. В Tauri аналогичную границу
задают команды ядра и разрешения для конкретных окон; Rust сам по себе не устраняет ошибки авторизации.

Electron удобен, если приложение зависит от предсказуемой версии Chromium и Node.js. Tauri имеет смысл оценить при
ограничениях размера установки, но меньший дистрибутив не гарантирует меньшую память в рабочем сценарии. Сравнивать
нужно на целевых ОС: время запуска, RSS, доступность, автообновление, подпись сборок и поведение нативных функций.

Документация: [Electron process model](https://www.electronjs.org/docs/latest/tutorial/process-model),
[Electron security](https://www.electronjs.org/docs/latest/tutorial/security/),
[Tauri process model](https://v2.tauri.app/concept/process-model/),
[Tauri capabilities](https://v2.tauri.app/security/capabilities/).

</td></tr></table>

</details>

<details>
<summary>Какие части можно переиспользовать между web и mobile?</summary><br>
<table><tr><td>

**Короткий ответ**

Обычно переиспользуют domain types, validation schemas, API client, query keys, business rules и design tokens. UI
components между React DOM и React Native обычно не переиспользуются напрямую, потому что primitives и accessibility
contracts разные.

**Полный ответ**

Самый надежный кандидат на общий код — логика, которая не зависит от браузера, React Native или конкретной реализации
хранения. Например, общий пакет корзины может принимать данные о наличии товара и строить DTO заказа:

```ts
type CartLine = {
    id: string;
    quantity: number;
    available: number;
};

function toOrder(lines: readonly CartLine[]) {
    if (
        !lines.length ||
        new Set(lines.map(({id}) => id)).size !== lines.length ||
        lines.some(
            ({id, quantity, available}) =>
                !id ||
                !Number.isSafeInteger(quantity) ||
                !Number.isSafeInteger(available) ||
                quantity < 1 ||
                quantity > available,
        )
    ) {
        throw new Error('Invalid cart');
    }

    return lines.map(({id, quantity}) => ({id, quantity}));
}
```

Одинаковые unit-тесты проверяют преобразование и отказ при дубликате товара или недостаточном остатке. Web вызывает
функцию из HTML-формы, mobile — из нативных полей. Сервер все равно перепроверяет остатки и права, потому что клиентские
данные могут устареть.

| Общий пакет                        | Платформенный слой                |
| ---------------------------------- | --------------------------------- |
| Типы DTO, правила, схемы валидации | Поля ввода и доступность          |
| Интерфейс API-клиента, query keys  | Авторизация, навигация, транспорт |
| Дизайн-токены и вычисления         | CSS или native styles, жесты      |
| Логика состояния без DOM           | Хранилище, камера, уведомления    |

Например, браузерное приложение не может использовать `localStorage` в общей модели, если эту модель также импортирует
React Native. Зависимость от хранения лучше передавать как интерфейс; платформы подключат реализацию. Секреты и токены
нельзя механически переносить в незашифрованное мобильное хранилище.

Не стоит делать абстракцию над каждым компонентом ради формального процента общего кода. Разделяйте требования: один
сценарий покупки и его тесты, самостоятельные реализации интерфейса с учетом устройства. При небольших различиях можно
использовать платформенные файлы `.native.tsx`, `.ios.tsx` или `.android.tsx`; их разрешение зависит от сборщика.

Документация: [Platform-Specific Code](https://reactnative.dev/docs/platform-specific-code),
[React Native security](https://reactnative.dev/docs/security).

</td></tr></table>

</details>

### Выбор стека на интервью

<details>
<summary>Какие требования продукта влияют на выбор React-стека?</summary><br>
<table><tr><td>

**Короткий ответ**

SPA или SSR, SEO или internal app, простые или enterprise forms, много server state или почти все локально, готовая UI
library или своя дизайн-система, monorepo или один app, deployment target, уровень команды, testing, accessibility,
performance и security.

**Полный ответ**

Переведите пожелания в ограничения, которые можно проверить. Например, "быстрый сайт" сам по себе не означает SSR: для
страницы поиска товаров важнее время показа результатов и отзывчивость при фильтрации, а для публичной карточки товара
еще и HTML, который получает индексатор.

| Требование                   | Как проверить                                     | Влияние на решение                                           |
| ---------------------------- | ------------------------------------------------- | ------------------------------------------------------------ |
| Публичное содержимое         | HTML и метаданные прямой ссылки без выполнения JS | Статическая генерация или серверный рендеринг                |
| Персональные данные          | Два независимых пользователя, ошибки доступа      | Проверки на сервере, приватный кеш; не только скрытие кнопки |
| Редактирование сложной формы | Отмена, ошибки сервера, повторное сохранение      | Граница черновика и валидируемых данных                      |
| Независимые релизы           | Откат одной сборки при неизменной соседней        | Версионируемые контракты и способ доставки                   |
| Работа отдельных окружений   | Один артефакт в двух средах                       | Отдельная публичная конфигурация или серверный proxy         |

Уточните ограничения хостинга: можно ли исполнять серверный код, нужны ли фоновые задачи и доступ к постоянному
хранилищу. Критерии использования клавиатуры и скринридера одинаково важны для SPA и SSR. Масштаб аудитории и нагрузку
измеряйте отдельно: большое приложение не требует автоматически микрофронтендов, а маленький публичный сайт может
выиграть от статической генерации.

</td></tr></table>

</details>

<details>
<summary>Как выбрать между Vite SPA, Next.js и Astro?</summary><br>
<table><tr><td>

**Короткий ответ**

Vite SPA - для client-side apps без сильных SEO/SSR требований. Next.js - для SSR/SSG/fullstack и routing conventions.
Astro - для content/static сайтов, где React нужен точечно и важно доставлять минимум JavaScript.

**Полный ответ**

Выбирайте единицу рендеринга и место выполнения пользовательского кода, исходя из реальных страниц.

| Проект                                             | Возможный выбор | Что проверить                                            |
| -------------------------------------------------- | --------------- | -------------------------------------------------------- |
| Внутренняя админка, отдельный API                  | Vite SPA        | Deep links, обновление страницы, размер бандла           |
| Каталог с персональными страницами                 | Next.js         | HTML ответа, cache policy, runtime и авторизация         |
| Документация с отдельными интерактивными примерами | Astro           | Статический HTML, количество загружаемого JS, гидратация |

Vite является инструментом сборки и поддерживает SSR через отдельную интеграцию. Здесь сравнивается обычный React SPA со
сборкой Vite, а не все возможности Vite. Astro также поддерживает рендеринг по запросу.

На практике в Astro можно один компонент React отрисовать без JavaScript для этого экземпляра, а другой сделать
интерактивным. Например:

```tsx
import {useState} from 'react';

export function Counter({label}: {label: string}) {
    const [count, setCount] = useState(0);

    return (
        <button onClick={() => setCount((n) => n + 1)}>
            {label}: {count}
        </button>
    );
}
```

```astro
---
import {Counter} from '../Counter';
---

<h1>Документация</h1>
<Counter label="Без гидратации" />
<Counter
    label="С гидратацией"
    client:load
/>
```

Для счетчика с `useState` первый вариант дает начальную разметку, но клики не изменяют состояние. Второй получает
клиентский React и обработчик события.

![Где формируется начальный HTML и подключается интерактивность](assets/react-rendering-stack.png)

[Vite SSR](https://vite.dev/guide/ssr) · [Astro Islands](https://docs.astro.build/en/concepts/islands/) ·
[Next.js Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components)

</td></tr></table>

</details>

<details>
<summary>Как объяснить trade-off между "меньше зависимостей" и "быстрее delivery"?</summary><br>
<table><tr><td>

**Короткий ответ**

Меньше зависимостей снижает maintenance и upgrade risk, но команда может тратить время на повторное изобретение сложных
вещей: forms, cache, accessibility primitives. Быстрее delivery через libraries оправдан, если команда понимает
стоимость ownership и exit strategy.

**Полный ответ**

Меньше зависимостей снижает maintenance и upgrade risk, но команда может тратить время на повторное изобретение сложных
вещей: forms, cache, accessibility primitives. Быстрее delivery через libraries оправдан, если команда понимает
стоимость ownership и exit strategy.

</td></tr></table>

</details>

<details>
<summary>Какие признаки overengineering и underengineering в React-проекте?</summary><br>
<table><tr><td>

**Короткий ответ**

Overengineering: global store для локальной кнопки, monorepo без нескольких packages, SSR без SEO/perf причины, слишком
много UI abstractions. Underengineering: ручной fetch без cache в большом продукте, формы без error model, styling без
tokens, отсутствие tests на критичные flows.

**Полный ответ**

Оцените стоимость решения по обычным изменениям и ошибкам. Если для добавления одного флага в локальный диалог
приходится изменять глобальный store, действие, селектор, несколько слоев адаптеров и конфигурацию, при этом других
потребителей нет, граница состояния слишком широкая. Если при смене фильтра экран делает несколько параллельных запросов
одной выдачи и старый ответ перезаписывает новый, простота реализована за счет корректности.

Пример противоположной ошибки: три экрана самостоятельно поддерживают копии одной коллекции заказов, и после успешного
редактирования два остаются со старыми данными. Здесь общий query layer с ключами и инвалидированием уменьшит объем кода
и риск несогласованности; глобальный store для текущего текста поля поиска эту проблему не исправит.

Архитектурное решение стоит проверить на двух задачах: добавить новое поле без перекройки модулей и обработать отказ
сети без потерянных пользовательских данных. Считать число файлов или библиотек само по себе недостаточно. SSR оправдан,
если нужен конкретный способ доставки страницы и подтверждается результат; monorepo может быть полезен даже при одном
приложении, если есть несколько совместно развиваемых пакетов. Убирайте лишние слои там, где можно сохранить проверяемые
контракты.

</td></tr></table>

</details>

<details>
<summary>Как выбрать data, state, forms, UI и testing libraries?</summary><br>
<table><tr><td>

**Короткий ответ**

Разделите ответственность: server state - query layer, client state - local/store, forms - отдельный form layer, UI -
design system или library, tests - pyramid от unit к E2E. Не выбирайте библиотеку, пока не понятно, какую проблему она
закрывает.

**Полный ответ**

Начните с жизненного цикла данных, а не с установки набора пакетов. В типичном кабинете заказов запрос каталога,
открытый диалог, ввод редактирования и сохраненный заказ относятся к разным областям ответственности.

- **Данные сервера:** ключ запроса учитывает страницу и фильтры, повторное открытие может использовать кеш; после
  сохранения связанные запросы инвалидируются. Для этого можно выбрать TanStack Query или RTK Query.
- **Состояние клиента:** открытие диалога и активная вкладка остаются в компоненте, если нужны только ему. В URL
  выносите фильтры, которые должны переживать reload и Back/Forward. Store нужен, когда несколько независимых частей
  приложения действительно разделяют состояние.
- **Формы:** короткая форма может обойтись нативным submit и локальным состоянием. Сложные динамические поля, обработка
  ошибок сервера, валидация и черновики требуют определенного контракта; библиотеку оцените на реальном сценарии с
  отменой и повторной отправкой.
- **UI:** проверьте клавиатуру, тему, мобильный экран и поддержку дизайн-системы до выбора набора компонентов.
- **Тестирование:** бизнес-правила проверяйте без DOM, форму и ее взаимодействия проверяйте компонентным тестом, а
  критический пользовательский сценарий с навигацией и сетью — в браузере.

Если выбранный фреймворк уже предоставляет нужную часть, не добавляйте отдельную библиотеку с таким же контрактом.
Например, два независимых кеша одной выдачи усложняют согласованность после сохранения. Это критерий выбора стека, а не
обязательный набор инструментов.
[TanStack Query: инвалидирование](https://tanstack.com/query/latest/docs/framework/react/guides/query-invalidation).

</td></tr></table>

</details>

### Архитектурные вопросы

<details>
<summary>Как спроектировать структуру React-приложения?</summary><br>
<table><tr><td>

**Короткий ответ**

Начать с features/pages/shared, отдельно выделить API layer, domain types, reusable UI и routing. Структура должна
помогать искать use cases, а не просто сортировать файлы по типу.

**Полный ответ**

Начните со сценария пользователя: например, резервирование товара. Экран, запросы и состояние этого сценария лучше
держать рядом, даже если внутри есть разные типы файлов. Общий модуль предметной области можно использовать и в другом
интерфейсе.

```text
features/reservation/
  ReservationPage.tsx
  useReservationDraft.ts
  reservation-api.ts
  reservation.test.ts
  domain.ts
shared/ui/
```

`domain.ts` знает правила резервирования, но не импортирует компонент или HTTP-клиент. Hook связывает правила с
состоянием формы. API-клиент получает данные с сервера и переводит ответ в модель приложения. Компонент отображает
ошибки и доступность кнопки.

Если два экрана используют только проверку количества, выносите именно правило, а не весь feature в `shared`. И
наоборот, не копируйте HTTP-обработку в каждую страницу. В монорепозитории следите за направлением зависимостей: общий
слой не должен импортировать конкретные приложения.

Не вводите отдельные слои и каталоги на каждый файл заранее. Граница нужна тогда, когда у частей разные причины
изменяться или разные потребители.

</td></tr></table>

</details>

<details>
<summary>Где хранить бизнес-логику: component, hook, service/module function, store?</summary><br>
<table><tr><td>

**Короткий ответ**

UI logic можно держать в component или hook. Pure domain logic лучше вынести в module functions. Shared client state - в
store. Server state - в query layer.

**Полный ответ**

Разделяйте логику по ответственности и времени жизни данных, а не по размеру файла.

- Компонент отображает данные и связывает элементы UI с событиями.
- Custom hook управляет реактивным поведением, например подпиской и ее очисткой, или связывает запрос со страницей.
- Чистая TypeScript-функция описывает правила предметной области без React и браузера.
- Store нужен, когда состояние принадлежит нескольким независимым частям интерфейса, а query layer управляет кешем
  серверных данных и их обновлением.

Например, расчет стоимости корзины можно вынести в функцию, которая принимает цену в минимальных денежных единицах и
количество. Она работает в React, Angular и обычном Node.js (для примера предполагаем целые неотрицательные значения в
пределах безопасного целого числа):

```ts
function total(items: readonly {price: number; quantity: number}[]): number {
    return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}
```

Не сохраняйте результат еще и в локальный state: при изменении количества легко забыть обновить сумму. Вычисляйте ее из
текущих данных. Клиентская сумма служит для отображения, окончательную стоимость и разрешение операции проверяет сервер.

Не каждую чистую функцию стоит оборачивать в hook или переносить в store. Если логика не использует React и не имеет
самостоятельного состояния, обычный модуль проще тестировать и использовать повторно.

</td></tr></table>

</details>

<details>
<summary>Как сравнить Angular services и React custom hooks?</summary><br>
<table><tr><td>

**Короткий ответ**

Angular service - injectable dependency с lifecycle в injector. Custom hook - reusable React logic, которая вызывается
внутри component tree.

**Полный ответ**

Главное отличие касается области видимости состояния. Angular создает экземпляр сервиса в injector; два компонента,
разрешающие один provider, получают один и тот же объект. Если переопределить provider в каждом компоненте, экземпляры
станут независимыми. React custom hook переиспользует логику, но вызовы `useState` принадлежат тому компоненту, который
вызвал hook.

Например, два независимых редактора количества товара используют один hook и общее правило `canReserve`:

```tsx
import {useState} from 'react';
import {canReserve} from './domain';

function useReservationDraft(available: number) {
    const [quantity, setQuantity] = useState(1);

    return {quantity, setQuantity, valid: canReserve(quantity, available)};
}
```

Если в первом редакторе изменить количество на четыре, второй останется со своим начальным значением. В Angular сервис с
`signal(1)` и provider в корневом injector, наоборот, может хранить одно общее количество. Для независимых редакторов
можно предоставить сервис в `providers` каждого компонента.

![Отдельное состояние двух React hook и общий Angular provider](assets/react-hooks-injector-scope.png)

Если React-компонентам нужна одна версия черновика, поднимите состояние в общего родителя и передавайте его через props,
Context или подходящий store. Context сам по себе не создает состояние. Если же Angular-сервис содержит только чистую
функцию, не нужно переносить его в hook: обычный модуль удобнее использовать вне дерева React и вне DI.

Подробнее: [custom hooks](https://react.dev/learn/reusing-logic-with-custom-hooks),
[иерархические injector Angular](https://angular.dev/guide/di/hierarchical-dependency-injection).

</td></tr></table>

</details>

<details>
<summary>Как сравнить Angular signals и React state/memoization?</summary><br>
<table><tr><td>

**Короткий ответ**

Signals дают fine-grained reactivity, React чаще re-render-ит component function. useMemo и useCallback помогают
стабилизировать дорогие вычисления и ссылки, но не заменяют state.

**Полный ответ**

Angular `computed` отслеживает только те сигналы, которые были прочитаны при последнем вычислении. Результат вычисляется
лениво и кэшируется. React `useMemo` получает явный массив зависимостей и сравнивает их с предыдущими через `Object.is`.

```ts
import {computed, signal} from '@angular/core';

const expanded = signal(false);
const details = signal('Отчет');
const title = computed(() => (expanded() ? details() : 'Свернуто'));

title(); // Свернуто
details.set('Новый отчет');
title(); // Свернуто
expanded.set(true);
title(); // Новый отчет
```

Пока блок свернут, изменение `details` не инвалидирует `title`, потому что функция его не читала. В React аналогичное
вычисление `useMemo(() => expanded ? details : 'Свернуто', [expanded, details])` при изменении `details` пересчитается
даже в свернутом состоянии. Можно избежать дорогой работы, вынеся ее в условно отображаемый дочерний компонент.

Измеряйте работу на реальном экране: вызов функции компонента, пересчет значения и обновление DOM - разные события.
`useMemo` не гарантирует сохранность кэша и не следует использовать как хранилище состояния. Для дешевого условия
достаточно обычного выражения в render.

Подробнее:
[динамические зависимости computed](https://angular.dev/guide/signals#computed-signal-dependencies-are-dynamic),
[useMemo](https://react.dev/reference/react/useMemo).

</td></tr></table>

</details>

<details>
<summary>Как избежать лишних render-ов?</summary><br>
<table><tr><td>

**Короткий ответ**

Держать state ближе к месту использования, не поднимать его без необходимости, использовать стабильные keys, избегать
лишнего Context value churn, применять memoization только там, где есть измеримая причина.

**Полный ответ**

Начинайте с профилирования конкретного действия. Повторный вызов функции компонента и изменение DOM не одно и то же;
даже несколько сравнительно дешевых рендеров могут быть незаметны пользователю. Оптимизировать стоит дорогие поддеревья,
ввод с задержкой, большие списки и частые обновления контекста.

Пример: в общий контекст положили тему оформления и счетчик непрочитанных сообщений. Компонент, читающий только тему,
подписан на весь объект контекста, а не на его поле. При изменении счетчика объект меняется, и `memo` не останавливает
доставку нового значения. Даже `useMemo` с зависимостями `[theme, unread]` не уберет этот эффект: `unread` изменился.

Разделите значения по частоте и назначению. Компонент темы читает только `ThemeContext`; счетчик находится в другом
контексте. Чтобы повторный рендер родителя не вызывал дочерний компонент через обычные props, в примере потребитель
обернут в `memo`.

![Число обновлений компонента темы с общим и раздельным контекстом](assets/react-context-render-count.png)

В небольшом браузерном примере на React 19.3.1 без StrictMode и React Compiler три изменения счетчика дали четыре
завершенных обновления потребителя общего контекста (с первым рендером) и одно у потребителя отдельного контекста. При
изменении самой темы оба обновились. Это проверка области подписки, не универсальный бенчмарк скорости.

Стабильные ключи сохраняют идентичность элементов списка, но сами по себе не блокируют рендер. `memo`, `useMemo` и
`useCallback` применяйте там, где они позволяют избежать измеряемой работы; не используйте их как условие правильности
приложения.

[useContext](https://react.dev/reference/react/useContext), [memo](https://react.dev/reference/react/memo),
[useMemo](https://react.dev/reference/react/useMemo).

</td></tr></table>

</details>

<details>
<summary>Когда нужны <code>useMemo</code> и <code>useCallback</code>, а когда это premature optimization?</summary><br>
<table><tr><td>

**Короткий ответ**

Они нужны для дорогих вычислений, стабильных props в memoized children и корректных dependencies. Если вычисление
дешевое и нет проблемы с render-ами, это лишний шум.

**Полный ответ**

Оба hook сравнивают зависимости через `Object.is`. `useMemo` кеширует вычисленное значение, `useCallback` — ссылку на
функцию. Первый полезен при дорогом чистом расчете, второй — когда стабильность ссылки нужна, например, потомку с
`memo`. Обычный дочерний компонент от `useCallback` автоматически не перестает рендериться.

```tsx
const [count, setCount] = useState(0);
const visibleProducts = useMemo(() => products.filter((product) => product.name.includes(query)), [products, query]);
const addItem = useCallback(() => {
    setCount((previous) => previous + 1);
}, []);
```

Если вместо updater написать `setCount(count + 1)` с пустыми зависимостями, функция захватит начальное значение `count`:
после двух вызовов счетчик останется на единице. Аналогично мутация `products` без смены ссылки оставит закешированный
список устаревшим. Не исключайте зависимости ради стабильной ссылки.

Мемоизация — оптимизация, а не способ обеспечить правильность данных. React может сбросить кеш; React Compiler при его
использовании также уменьшает потребность в ручной мемоизации. Сначала проверяем дорогой рендер в React DevTools
Profiler, затем измеряем эффект изменения. [useMemo](https://react.dev/reference/react/useMemo),
[useCallback](https://react.dev/reference/react/useCallback).

</td></tr></table>

</details>

<details>
<summary>Как проектировать reusable components?</summary><br>
<table><tr><td>

**Короткий ответ**

Делать API маленьким, называть props по домену, не смешивать data fetching с presentation, оставлять escape hatches для
сложных cases.

**Полный ответ**

Начните с небольшого контракта: какие данные компонент получает, какие события сообщает и кто владеет состоянием.
Компонент не должен знать endpoint, store или маршрут страницы, если его можно использовать без них.

Пример счетчика товара: родитель владеет значением и решает, что делать при изменении.

```tsx
type QuantityProps = {
    value: number;
    max: number;
    onChange: (next: number) => void;
};

function Quantity({value, max, onChange}: QuantityProps) {
    return (
        <div>
            <button
                type="button"
                aria-label="Уменьшить количество"
                disabled={value <= 1}
                onClick={() => onChange(value - 1)}
            >
                −
            </button>
            <output>{value}</output>
            <button
                type="button"
                aria-label="Увеличить количество"
                disabled={value >= max}
                onClick={() => onChange(value + 1)}
            >
                +
            </button>
        </div>
    );
}
```

При изменении `value` родителем компонент сразу отображает новое значение. Если скопировать его в `useState(value)`,
последующие обновления props не изменят локальный счетчик.

Диапазон и правила изменения значения контролирует владелец состояния: блокировка кнопки помогает пользователю, но сама
по себе не гарантирует корректность данных. Варианты оформления можно передать через props или композицию с `children`,
вместо добавления отдельного флага на каждую страницу.

См. [Sharing State Between Components](https://react.dev/learn/sharing-state-between-components).

</td></tr></table>

</details>

<details>
<summary>Как делать compound components?</summary><br>
<table><tr><td>

**Короткий ответ**

Разделить большой компонент на согласованные части, например Tabs.Root, Tabs.List, Tabs.Trigger, Tabs.Content. Общее
состояние можно передать через Context внутри компонента.

**Полный ответ**

Compound components делят один интерфейс на части, которые используют общий контракт. Например, корневой компонент
вкладок владеет выбранным значением, кнопки вызывают его изменение, а панели показывают содержимое по значению.
Пользователь API выбирает порядок и состав частей, не передавая одно и то же состояние каждой кнопке.

Пример с существующими примитивами [Radix Tabs](https://www.radix-ui.com/primitives/docs/components/tabs):

```tsx
import * as Tabs from '@radix-ui/react-tabs';

export function AccountTabs({label}: {label: string}) {
    return (
        <Tabs.Root
            defaultValue="profile"
            activationMode="manual"
        >
            <Tabs.List aria-label={label}>
                <Tabs.Trigger value="profile">Профиль</Tabs.Trigger>
                <Tabs.Trigger value="security">Безопасность</Tabs.Trigger>
            </Tabs.List>
            <Tabs.Content value="profile">Данные профиля</Tabs.Content>
            <Tabs.Content value="security">Настройки безопасности</Tabs.Content>
        </Tabs.Root>
    );
}
```

Два экземпляра `AccountTabs` имеют независимый выбор, хотя значения вкладок одинаковы. Если выбор должен определять
родитель, используется управляемый режим: `value` и `onValueChange` вместо `defaultValue`.

При собственной реализации Context обычно размещают внутри каждого Root, а hook чтения Context сообщает об ошибке, если
часть оказалась вне Root. Связанные DOM ID удобно создавать через [useId](https://react.dev/reference/react/useId), а не
брать из фиксированной строки или использовать как ключ списка. Это предотвращает коллизии между экземплярами (при
нескольких независимых React roots также настраивают `identifierPrefix`).

Не стоит применять этот паттерн к простым компонентам с двумя фиксированными полями. Составной API усложняет проверку
допустимых комбинаций, документацию и работу со скрытыми зависимостями. Для простого случая обычных props достаточно.

</td></tr></table>

</details>

<details>
<summary>Как построить форму со сложной валидацией?</summary><br>
<table><tr><td>

**Короткий ответ**

Выбрать form library, описать schema или validators отдельно от UI, разделить client validation, async validation и
server errors.

**Полный ответ**

Выдели три границы: чистые правила над снимком полей, асинхронные проверки и окончательное решение сервера. Например,
проверка дат не требует HTTP, а уникальность названия зависит от ответа API. Сервер повторно проверяет правила при
сохранении, потому что данные могут поменяться после клиентской проверки.

```ts
type Dates = {start: number; end: number};

export function validateDates({start, end}: Dates): string | undefined {
    if (!Number.isFinite(start) || !Number.isFinite(end)) {
        return 'Укажите обе даты';
    }

    return start <= end ? undefined : 'Дата окончания раньше начала';
}
```

Здесь даты уже преобразованы в выбранные числовые единицы. Парсинг исходных строк и часовой пояс — отдельная граница.
Ошибка относится к текущему набору полей и должна исчезнуть после исправления. Для HTTP-проверки свяжи ответ с
проверявшимся значением или отменяй старый запрос; ответ для A после изменения на B не должен испортить B.

Проверь ввод невалидной пары, исправление, ответ в обратном порядке, submit во время pending и серверный отказ. Различай
ошибку запроса и ошибку поля; доступно связывай сообщение с контролом через `aria-describedby`.

</td></tr></table>

</details>

<details>
<summary>Как выбрать между Redux, Zustand, Context и TanStack Query?</summary><br>
<table><tr><td>

**Короткий ответ**

Context - для передачи value. TanStack Query - для server state. Redux Toolkit - для сложного client state и строгого
debug flow. Zustand - для легкого shared client state.

**Полный ответ**

Эти инструменты решают разные задачи, поэтому один проект может использовать больше одного из них.

| Инструмент                  | Когда подходит                                                             | Что проверить                                                                                               |
| --------------------------- | -------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Context                     | Тема, локаль, передача зависимости по дереву                               | При изменении значения уведомляются его потребители, а не только читатели одного поля                       |
| Redux Toolkit + React Redux | Общие сложные переходы состояния, события, middleware, инструменты отладки | Читайте нужную часть через селектор; новый объект из `useSelector` по умолчанию не равен прежнему           |
| Zustand                     | Общие данные клиента с более свободной организацией store и действиями     | Селектор должен возвращать стабильный результат; при необходимости используйте `useShallow`                 |
| TanStack Query              | Запросы, кеш серверных данных и их актуализация                            | Ключ включает параметры запроса; настройте политику свежести и инвалидируйте связанные данные после мутации |

Пример интернет-магазина: тему и локаль достаточно передать контекстом, состояние локального диалога оставить в
`useState`; каталог товаров и остатки получить через query layer. Если редактируемая корзина должна переживать переходы
между страницами, подойдет store. Если корзина уже хранится на сервере, не копируйте ее целиком в store только ради
доступности в нескольких компонентах: это создает два источника правды. Redux Toolkit также включает RTK Query для
серверного состояния; оба query layer обычно не нужны одной сущности.

Выбор между Redux и Zustand зависит от сложности переходов, правил команды, поддержки инструментов и сопровождения.
Сравнение по числу строк счетчика не говорит много о продукте с десятками зависимых операций.

[Redux Toolkit](https://redux.js.org/toolkit/introduction/getting-started),
[React Redux selectors](https://redux.js.org/react-redux/api/hooks),
[Zustand useShallow](https://zustand.docs.pmnd.rs/reference/hooks/use-shallow),
[TanStack Query](https://tanstack.com/query/latest/docs/framework/react/guides/query-invalidation).

</td></tr></table>

</details>

<details>
<summary>Как тестировать React-компоненты?</summary><br>
<table><tr><td>

**Короткий ответ**

Проверять поведение через React Testing Library: что пользователь видит и делает. Внутренние hooks и functions
тестировать отдельно, если там есть самостоятельная логика.

**Полный ответ**

Проверяйте публичный контракт компонента: доступные элементы, действия и наблюдаемый результат. Не проверяйте, сколько
раз вызвался `useState` или как называется внутренний флаг. Например, при сохранении нужно блокировать повторное нажатие
до ответа, показать ошибку при отказе и разрешить повтор.

```tsx
import {useState} from 'react';

export function SaveButton({save}: {save: () => Promise<void>}) {
    const [state, setState] = useState<'idle' | 'pending' | 'error' | 'saved'>('idle');

    async function submit() {
        setState('pending');

        try {
            await save();
            setState('saved');
        } catch {
            setState('error');
        }
    }

    return (
        <>
            <button
                disabled={state === 'pending'}
                onClick={submit}
            >
                Сохранить
            </button>
            {state === 'error' && <p role="alert">Не удалось сохранить</p>}
            {state === 'saved' && <p role="status">Сохранено</p>}
        </>
    );
}
```

Тест с React Testing Library использует кнопку по доступному имени и проверяет состояния UI:

```tsx
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {cleanup, render, screen, waitFor} from '@testing-library/react';
import {userEvent} from '@testing-library/user-event';
import {SaveButton} from './save-button';

test('ошибка не считается успешным сохранением, повтор возможен', async () => {
    let calls = 0;
    let reject!: (reason?: unknown) => void;
    const first = new Promise<void>((_, fail) => {
        reject = fail;
    });
    const save = () => (++calls === 1 ? first : Promise.resolve());
    const user = userEvent.setup();

    try {
        render(<SaveButton save={save} />);
        const button = screen.getByRole('button', {name: 'Сохранить'}) as HTMLButtonElement;
        await user.click(button);
        assert.equal(button.disabled, true);
        await user.click(button);
        assert.equal(calls, 1);

        reject(new Error('network'));
        assert.equal((await screen.findByRole('alert')).textContent, 'Не удалось сохранить');
        assert.equal(screen.queryByRole('status'), null);
        await waitFor(() => assert.equal(button.disabled, false));

        await user.click(button);
        assert.equal((await screen.findByRole('status')).textContent, 'Сохранено');
        assert.equal(screen.queryByRole('alert'), null);
        assert.equal(calls, 2);
    } finally {
        cleanup();
    }
});
```

![Блокировка повторного нажатия, ошибка и успешный повтор](assets/react-save-retry.png)

В этом примере Promise контролирует тест, поэтому оба исхода воспроизводимы без настоящей сети. Если в обработчике
ошибки заменить `setState('error')` на `setState('saved')`, тест упадет: кнопка останется визуально похожей, но
пользователь получит ложное подтверждение. Для настоящего перехода между страницами, сетевых запросов и фокуса в
браузере добавьте E2E. См. [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/).

</td></tr></table>

</details>

<details>
<summary>Как устроить error boundary?</summary><br>
<table><tr><td>

**Короткий ответ**

Error boundary ловит ошибки render-а ниже по дереву и показывает fallback UI. В React это class component API или
готовая библиотека-обертка.

**Полный ответ**

Error boundary изолирует исключения при рендеринге дочерней ветки: например, ошибка в графике не должна уничтожать всю
страницу с фильтрами и таблицей. Реализация через класс использует `getDerivedStateFromError` для перехода к запасному
UI и `componentDidCatch` для отправки диагностики.

```tsx
import {Component, type ReactNode} from 'react';

class Boundary extends Component<{children: ReactNode}, {failed: boolean}> {
    public state = {failed: false};

    public static getDerivedStateFromError() {
        return {failed: true};
    }

    public render() {
        return this.state.failed ? <p role="alert">Не удалось показать отчет</p> : this.props.children;
    }
}
```

Размещайте границу вокруг независимого виджета или экрана, а не вокруг каждого элемента. Для восстановления можно
изменить `key` границы после устранения причины ошибки: React создаст новый экземпляр с исходным состоянием. Граница не
перехватывает собственную ошибку, обычные исключения в обработчиках событий, таймерах и SSR. Например, ошибку при
сохранении формы в `async`-обработчике следует обработать через `try/catch` и показать рядом с формой. Исключение: React
передает в границу ошибку внутри функции, которую запустили через `startTransition` из `useTransition`.

Документация:
[Error Boundary](https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary).

</td></tr></table>

</details>

<details>
<summary>Как делать lazy loading?</summary><br>
<table><tr><td>

**Короткий ответ**

Через dynamic import, React.lazy, Suspense или lazy routes в router/framework.

**Полный ответ**

При помощи `lazy` можно загрузить код тяжелого компонента только при первом обращении к нему. Объявляйте его на уровне
модуля, иначе при повторном рендеринге родителя создается новый тип компонента и состояние может сброситься.

```tsx
import {lazy, Suspense} from 'react';

const Report = lazy(() => import('./report'));

export function ReportPanel({open}: {open: boolean}) {
    return <Suspense fallback={<p>Загрузка отчета...</p>}>{open && <Report />}</Suspense>;
}
```

Модуль `report` должен иметь default export компонента. Пока обещание не разрешилось, `Suspense` показывает заглушку;
после успешной загрузки React отрисует отчет. При отказе импорта ошибку получает ближайшая error boundary, а не заглушка
загрузки. React кеширует результат загрузки; простое повторное монтирование того же lazy-компонента не гарантирует
повторного запроса при ошибке.

![Переходы от загрузки к отображению или ошибке при lazy loading](assets/lazy-loading-boundaries.png)

Разделение по маршрутам обычно удобнее для целых экранов, `lazy` полезен для редко открываемых виджетов. Динамические
импорты позволяют сборщику выделять отдельные чанки; статический импорт того же модуля из начального entrypoint может
вернуть его код в начальный граф. Сам по себе `Suspense` не начинает загрузку и не обнаруживает обычный `fetch` из
`useEffect`.

Документация: [lazy](https://react.dev/reference/react/lazy), [Suspense](https://react.dev/reference/react/Suspense).

</td></tr></table>

</details>

<details>
<summary>Как React встраивается в micro frontend архитектуру рядом с Angular?</summary><br>
<table><tr><td>

**Короткий ответ**

Через независимые bundles, module federation, web components или shell-level integration. Важно договориться о routing,
auth, design system, events и shared dependencies.

**Полный ответ**

Выберите границу по ответственности: независимый маршрут со своей сборкой, компоненты в общей оболочке или браузерные
custom elements. Для небольшого React-виджета в Angular-приложении достаточно отдельного DOM-контейнера, `createRoot` и
явного снятия компонента при уничтожении хоста. Module Federation нужна не каждой интеграции: она решает доставку и
загрузку модулей, но не договаривается за команды о навигации и данных.

Например, виджет показывает заказы, а оболочка владеет URL. Виджет сообщает намерение открыть заказ, оболочка проверяет
формат и выполняет навигацию своим роутером. Пример контракта на DOM-событии (обработчик React-кнопки):

```tsx
<button
    onClick={(event) =>
        event.currentTarget.dispatchEvent(
            new CustomEvent('orders:open', {
                bubbles: true,
                detail: {orderId: 'a-42'},
            }),
        )
    }
>
    Open order
</button>;
```

Слушатель можно ограничить областью оболочки. Он принимает событие, проверяет форму `detail` и передает идентификатор
своему роутеру. Событие без `bubbles: true` не дойдет до родителя; если граница проходит через Shadow DOM, отдельно
проверьте `composed`. Проверка формы данных здесь не является авторизацией: API должен самостоятельно проверить доступ к
заказу.

![Оболочка принимает намерение виджета и управляет навигацией](assets/react-shell-navigation.png)

Заранее определите, кто отвечает за URL, обработку Back/Forward, тему, ошибки загрузки и удаление виджета. При двух
независимых релизах полезен совместимый контракт сообщений. Если новый экран требует менять обе сборки одновременно,
независимость микрофронтендов оказывается номинальной.

[React в существующем проекте](https://react.dev/learn/add-react-to-an-existing-project),
[Angular Elements](https://angular.dev/guide/elements),
[CustomEvent](https://developer.mozilla.org/en-US/docs/Web/API/CustomEvent/CustomEvent).

</td></tr></table>

</details>

<details>
<summary>Как выбрать React stack для продукта?</summary><br>
<table><tr><td>

**Короткий ответ**

Начать с требований: SPA/SSR, SEO, forms, server state, design system, team skill, deployment, testing и accessibility.
Затем выбрать минимальный набор решений, который закрывает эти требования без лишней platform complexity.

**Полный ответ**

Составьте небольшой список решений по слоям и не оставляйте два варианта для одной задачи без явной причины. В
существующей компании сначала проверьте общую дизайн-систему, способы входа, серверный API, CI, доступность логов и опыт
дежурных инженеров. Новый стек должен вписываться в эти ограничения или иметь согласованный план их изменения.

Для пилота выберите вертикальный пользовательский сценарий: открыть страницу заказа по прямому URL, загрузить данные,
изменить одно поле, получить ошибку сервера, повторить и выйти. Реализуйте его выбранным стеком и наиболее вероятной
альтернативой, если цена выбора высока. Сравните итоговый код и время разработки с одинаковыми требованиями, а не
размеры пустых шаблонов. Сложные формы и маршрутизацию тестируйте через пользовательское поведение, а не только
отдельные функции.

После пилота закрепите версии и границы использования библиотек в проекте, выберите владельца обновлений. Если
утвержденный стек не позволяет закрыть обязательный сценарий, возвращайтесь к решению. Это экономнее, чем предварительно
внедрять несколько менеджеров состояния, два style layer и отдельный сервер на всякий случай.

</td></tr></table>

</details>

<details>
<summary>Как спроектировать data layer?</summary><br>
<table><tr><td>

**Короткий ответ**

Разделить API client, query keys, server state, mutations, invalidation и error model. UI-компоненты не должны знать
низкоуровневые детали endpoint-ов, а domain logic не должна зависеть от React без причины.

**Полный ответ**

Разделите данные, которые пришли с сервера, и настройки представления. Например, каталог содержит строки и общее число
товаров; фильтр и страница определяют запрос; выбранная в таблице строка принадлежит UI. Смена фильтра не требует
копировать серверные строки в глобальный store.

У слоя запросов должен быть устойчивый ключ, включающий все изменяемые параметры, от которых зависит результат.
Продолжим пример с каталогом: разные страницы, фильтры и области доступа должны иметь независимые записи кеша.

```ts
export function catalogKey(params: URLSearchParams, tenantId: string) {
    const {query, page} = readCatalogParams(params);

    return ['catalog', tenantId, query, page] as const;
}
```

Функция использует `readCatalogParams` из примера про URL, поэтому разные порядки query-параметров дают один и тот же
ключ. В TanStack Query результат передается в `queryKey`, а запрос выполняется в `queryFn`. Если забыть номер страницы,
две страницы каталога будут использовать один ключ: можно получить старые строки вместо ожидаемой выборки. При смене
пользователя или организации также очистите либо изолируйте соответствующий кеш; идентификатор в ключе не заменяет
авторизацию на сервере.

В API-клиенте приведите ошибки к понятному типу и передавайте `AbortSignal` в fetch, когда слой запросов предоставляет
его. После успешного изменения товара инвалидируйте затронутые запросы списка, а не все данные приложения. Если
оптимистично обновляете кеш, определите, что происходит при ошибке сервера и при нескольких одновременных изменениях. Не
делайте повторную отправку мутации автоматически, если операция не рассчитана на повтор.

[Query keys](https://tanstack.com/query/latest/docs/framework/react/guides/query-keys),
[invalidation](https://tanstack.com/query/latest/docs/framework/react/guides/query-invalidation),
[cancellation](https://tanstack.com/query/latest/docs/framework/react/guides/query-cancellation).

</td></tr></table>

</details>

<details>
<summary>Как спроектировать forms layer?</summary><br>
<table><tr><td>

**Короткий ответ**

Выбрать form library, договориться о schema validation, server errors, field components, accessibility и submit flow.
Для Angular-разработчика это аналог решения, где проходит граница между Reactive Forms model и UI.

**Полный ответ**

Держи три уровня ответственности: UI-контролы передают значение и события, модель формы владеет черновиком и проверками,
а адаптер submit преобразует его в DTO. Не включай прямо в универсальный input вызов API или описание всех
бизнес-правил.

Для повторно используемых компонентов согласуй поддержку label, error, required, disabled, ref и событий. Для каждой
формы отдельно реши, что означает reset, какие поля попадают в DTO и когда показывается ошибка. Например, переключение
режима доставки скрывает адрес, но только явный контракт определяет, нужно ли очистить его или сохранить для возврата.

Должен быть один источник истины: не держи одновременно form library и зеркальный глобальный store для каждого символа.
Store нужен, если черновик переживает маршрут по требованиям продукта. Проверки — реальная отправка с ожидаемым DTO,
восстановление после отказа, динамические поля и клавиатурный фокус при ошибке, а не только вызов обработчика.

</td></tr></table>

</details>

<details>
<summary>Как спроектировать UI layer?</summary><br>
<table><tr><td>

**Короткий ответ**

Определить tokens, primitives, component API, theming, accessibility rules и ownership дизайн-системы. В mixed Angular +
React окружении лучше разделять общие tokens/specs и framework-specific adapters.

**Полный ответ**

Определить tokens, primitives, component API, theming, accessibility rules и ownership дизайн-системы. В mixed Angular +
React окружении лучше разделять общие tokens/specs и framework-specific adapters.

</td></tr></table>

</details>

<details>
<summary>Как избежать хаоса в dependencies?</summary><br>
<table><tr><td>

**Короткий ответ**

Фиксировать критерии выбора библиотек, назначать owners, обновлять зависимости регулярно и не добавлять новую library
для локальной задачи без review. Хороший React stack - это не максимальный список packages, а понятные boundaries.

**Полный ответ**

Нужны правила, которые можно проверить в PR. У каждого пакета должен быть понятный потребитель: например, дизайн-система
владеет библиотекой примитивов, а доменный пакет с расчетами цены не тянет UI.

Для команды из нескольких React-приложений полезна следующая схема:

1. Общий список используемых инструментов и ответственные за них. Новое приложение берет существующий стек, если нет
   конкретной причины выбрать другой.
2. Обновления небольшими группами совместимых пакетов через отдельные PR с lock-файлом. Critical fixes не должны ждать
   общей миграции.
3. Проверка установленных зависимостей, типов, тестов и production build на чистом CI. Если новая версия меняет
   визуальный компонент, добавьте его браузерный сценарий.
4. Удаление неиспользуемого пакета вместе с кодом и настройками интеграции. Проверяйте фактические импорты и зависимости
   других workspace-пакетов.

Например, если команда хочет заменить библиотеку таблиц, не следует сразу добавлять вторую во все приложения. Выберите
один сложный экран с фильтрами, виртуализацией и редактированием ячеек; сравните поведение и размер сборки. После
приемки мигрируйте остальные экраны и удалите старую зависимость. Временное сосуществование двух пакетов допустимо, если
известны границы миграции и дата удаления.

Исключения должны быть объяснимыми: например, отдельный пакет в экспериментальном workspace никак не должен увеличивать
начальный bundle основного приложения, пока он не импортирован в его граф сборки.

</td></tr></table>

</details>

<details>
<summary>Как ввести React в Angular-команду?</summary><br>
<table><tr><td>

**Короткий ответ**

Начать с ограниченного use case, shared coding guidelines, обучения React mental model и code review checklist. Особенно
важно проговорить отличия: hooks, immutable state, effects, Context и отсутствие встроенных Angular-like слоев.

**Полный ответ**

Начинайте с ограниченной задачи, которую можно удалить без перестройки основного приложения, например с независимого
экрана аналитики. Назначьте владельцев нового кода и согласуйте минимум: место состояния, работу с формами, слой данных,
доступность, тесты, обработку ошибок, сборку и порядок релиза.

Обучение лучше привязать к pull request, а не к списку изученных API. На ревью разберите, зачем значение хранится в
`useState`, не является ли оно производным, нужны ли эффекты, кто очищает внешние подписки и как сохраняются данные при
повторном рендере. Не переносите Angular-сервис автоматически в Context или отдельный hook, если достаточно обычной
функции или props.

Перед расширением пилота проверьте, сможет ли другой разработчик исправить дефект, выпустить новую версию и восстановить
старую. Измерьте время выполнения изменения и количество регрессий на сопоставимых задачах, не сравнивайте только размер
шаблона или число строк кода. Если поддержка второго стека требует выделенной команды, учтите это в стоимости решения.

[Постепенное добавление React](https://react.dev/learn/add-react-to-an-existing-project),
[Когда не нужен эффект](https://react.dev/learn/you-might-not-need-an-effect).

</td></tr></table>

</details>

<details>
<summary>Как организовать monorepo с Angular и React?</summary><br>
<table><tr><td>

**Короткий ответ**

Выделить apps и libs, запретить случайные зависимости между фреймворками, вынести framework-agnostic domain logic,
tokens и tooling. Nx часто удобен для Angular + React monorepo, потому что дает project graph и affected commands.

**Полный ответ**

Разделите приложения и библиотеки по зависимостям. Общие контракты и доменные функции не должны импортировать Angular
или React. Для интерфейса можно разделять дизайн-токены, CSS и доступные обоим фреймворкам данные, а компоненты и
адаптеры состояния оставить отдельными.

![Границы зависимостей Angular и React в монорепозитории](assets/react-monorepo-boundaries.png)

Например, изменение типа результата расчета скидки в общей доменной библиотеке должно привести к проверке обеих витрин.
Изменение только React-компонента не должно затрагивать Angular-адаптер, если между ними нет зависимости и общих
измененных входов. Сама общая библиотека тестируется независимо от браузера, а приложения проверяют интеграцию с ней.

Зафиксируйте допустимые направления импортов, не разрешайте приложению импортировать исходники другого приложения и не
создавайте общий пакет из всего подряд. По мере роста выделяйте библиотеки по стабильным контрактам и независимым
задачам, а не просто по количеству файлов.

</td></tr></table>

</details>

<details>
<summary>Как выбрать между Next.js, Vite SPA и Astro?</summary><br>
<table><tr><td>

**Короткий ответ**

Vite SPA - для client-side приложений, Next.js - для SSR/SSG/fullstack и SEO, Astro - для content/static сайтов с
точечной интерактивностью. Выбор должен идти от продукта, а не от популярности framework-а.

**Полный ответ**

Проверьте выбор небольшим прототипом одной настоящей страницы. Для одного каталога можно сравнить исходный HTTP-ответ с
тем, что получится после выполнения клиентского JavaScript. Для документации важно, чтобы текст уже был в ответе; для
интерактивной админки ценнее корректность навигации и состояние форм.

Минимальные проверки:

- Открыть глубокую ссылку напрямую и перезагрузить страницу на целевом хостинге. Статический SPA требует корректного
  fallback для маршрутов.
- Отключить JavaScript и посмотреть, какая информация доступна в первоначальном HTML. Отдельно измерить загружаемый JS и
  готовность взаимодействий.
- Сменить пользователя и убедиться, что персональные данные не переиспользуются из общего кеша.
- Проверить релиз на выбранном runtime, а не только на dev-сервере.

Нельзя сравнивать только время сборки: серверная эксплуатация, обновления зависимостей и поддержка миграций тоже входят
в стоимость решения.

</td></tr></table>

</details>

<details>
<summary>Как оценить риски SSR/hydration?</summary><br>
<table><tr><td>

**Короткий ответ**

Проверить browser-only code, auth/session model, cache, dates/locales/random values, third-party widgets и deployment
runtime. Hydration mismatch часто появляется там, где server render и первый client render видят разные данные.

**Полный ответ**

Проверяйте SSR на production-сборке с прямого перехода на маршрут, а не только через клиентский роутер. В тесте сравните
начальный ответ сервера с первой отрисовкой: например, сервер передает дату и локаль в исходных данных, а клиент до
hydration использует именно их. Если форматирование зависит от часового пояса браузера, обновите его после hydration.

В приложении с собственным React root можно передать в `hydrateRoot` обработчик `onRecoverableError`, чтобы записывать
ошибки, после которых React восстановился. В проектах с фреймворком используйте его интеграцию диагностики, не
создавайте второй root. Отдельно проверьте ошибки в консоли: предупреждение о несовпадающих атрибутах не обязательно
приводит к вызову `onRecoverableError`. Текст, DOM-атрибуты и доступность проверяйте после hydration, а не только по
отсутствию исключений.

Для приемки нужны хотя бы две локали, холодный запуск и проверка клика после загрузки JS. Если ошибка воспроизводится
только с медленной сетью, отделите время получения HTML от готовности нужного обработчика. Не отправляйте
пользовательские данные или полный HTML в диагностический сервис.

Документация: [hydrateRoot](https://react.dev/reference/react-dom/client/hydrateRoot).

</td></tr></table>

</details>

<details>
<summary>Какие архитектурные trade-offs есть между Angular и React?</summary><br>
<table><tr><td>

**Короткий ответ**

Angular дает больше структуры и единых решений. React дает больше свободы выбора. Trade-off между предсказуемостью
платформы и гибкостью стека.

**Полный ответ**

Сравнивайте законченные стеки, включая инструменты, которыми команда будет поддерживать приложение.

| Область     | Angular                                                    | React                                                                        |
| ----------- | ---------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Маршруты    | Официальный Router с guards, resolvers и lazy loading      | React Router или маршрутизация выбранного фреймворка                         |
| Формы       | Модель, валидация и интеграция с шаблоном из Angular Forms | HTML, состояние и выбранная библиотека форм                                  |
| Зависимости | Иерархические инжекторы с явными областями видимости       | Передача зависимостей через функции, props, context или сторонние контейнеры |
| Обновления  | Согласованные версии Angular и CLI, миграции `ng update`   | Обновление React и отдельно выбранных библиотек или фреймворка               |

Например, для десяти похожих административных экранов выгодно договориться об одной модели формы, ошибках и загрузке
данных один раз. В Angular часть соглашений уже задана публичными API; React-стек может обеспечить ту же повторяемость,
если команда выберет общую платформу вместо отдельного решения в каждом разделе.

Видимый размер приложения, скорость и доступность проверяйте на реальных маршрутах, а не по названию фреймворка.
Дополнительные библиотеки, серверный рендеринг и размер данных влияют на результат. Переход на другой стек имеет смысл,
если измеренная польза превышает стоимость поддержки двух систем и обучения.

Источники: [Angular](https://angular.dev/docs),
[React: Creating a React App](https://react.dev/learn/creating-a-react-app).

</td></tr></table>

</details>

<details>
<summary>Почему Angular дает больше структуры из коробки, а React требует выбора стека?</summary><br>
<table><tr><td>

**Короткий ответ**

Angular проектировался как framework. React фокусируется на UI layer, поэтому router, forms, server state, SSR и styling
команда выбирает отдельно.

**Полный ответ**

Angular поставляет согласованные API для маршрутизации, форм, внедрения зависимостей и инструментов сборки. Например,
ленивый маршрут можно объявить вместе со своими providers и guards, а динамическую форму строить на основе модели
контролов и валидаторов. При обновлении Angular CLI может применить предусмотренные авторами миграции.

React определяет модель компонентов, их состояние и рендеринг. React DOM позволяет отрисовать компонент в браузере;
маршрутизация и получение данных по маршруту требуют дополнительного решения. Если выбрать фреймворк React Router или
Next.js, часть этой интеграции уже будет задана. Vite без дополнительных библиотек сам не добавляет роутер или кеш API.

Так, экран редактирования заказа требует обработки ошибок загрузки, черновика формы, прав доступа и сохранения. Наличие
стандартного роутера или форм не определяет, как разрешать конфликт двух одновременных изменений заказа: оба стека
требуют серверного контракта, например проверки версии записи.

Документация: [Angular Router](https://angular.dev/guide/routing), [Angular Forms](https://angular.dev/guide/forms),
[React app from scratch](https://react.dev/learn/build-a-react-app-from-scratch).

</td></tr></table>

</details>

<details>
<summary>Как выбирать React-стек для enterprise-продукта?</summary><br>
<table><tr><td>

**Короткий ответ**

Смотреть на требования к routing, SSR, формам, server state, дизайн-системе, найму, observability, testing и lifecycle
поддержки.

**Полный ответ**

Сначала опишите один типовой бизнес-сценарий, например редактирование заказа с серверным поиском, проверкой прав,
сложной формой и сохранением при конфликте версии. По нему сравните кандидатов:

| Требование     | Как проверить                                                         |
| -------------- | --------------------------------------------------------------------- |
| Навигация      | Прямой вход по URL, переход назад, восстановление фильтров            |
| Данные         | Отмена устаревшей загрузки, кеш, retry и инвалидирование после записи |
| Формы          | Динамические строки, ошибки сервера, сохранение черновика             |
| Дизайн-система | Клавиатурный сценарий, фокус, доступное имя и тема                    |
| Эксплуатация   | Сборка, выкладка, откат, диагностика и обновление зависимостей        |

Для внутреннего кабинета с готовым API может быть достаточно SPA, роутера и библиотеки запросов. Если один продукт
содержит публичный каталог и персональный кабинет, стоит проверить возможности маршрутов с SSR и статическим рендерингом
у фреймворка. Приватные данные не должны попасть в общий кеш или HTML другого пользователя.

Результат выбора фиксируйте в коротком ADR: какой стек выбран, почему отвергнуты альтернативы, кто отвечает за
обновления и когда решение пересматривают. Требования к доступности и совместимости проверяйте на прототипе, прежде чем
переводить десятки экранов. Не добавляйте отдельный глобальный store, если данные уже принадлежат кешу запросов или
локальной форме.

Документация: [React: Creating a React App](https://react.dev/learn/creating-a-react-app).

</td></tr></table>

</details>

<details>
<summary>Когда React хуже подходит, чем Angular?</summary><br>
<table><tr><td>

**Короткий ответ**

Когда команде нужна строгая единая платформа из коробки, много одинаковых enterprise-форм, сильная зависимость от DI и
желание минимизировать архитектурный выбор.

**Полный ответ**

Представьте несколько команд с общими Angular-компонентами, единым роутером, схемой DI и десятками динамических форм.
Если новый экран требуется встроить в эту платформу, React может потребовать второй набор адаптеров, тестов и правил
обновления зависимостей. Команде придется поддерживать границу между двумя системами, даже если на экране мало
компонентов.

В Angular можно переиспользовать существующую модель форм с валидацией и внедрить сервис по согласованному контракту.
Например, типовая форма заказа уже умеет показывать ошибки, работать с массивами строк и учитывать права доступа.
Перенос только UI на React не переносит автоматически эту логику; нужен новый адаптер или независимый доменный слой.

Иная ситуация, если продукт уже построен на React и все команды используют общий фреймворк и набор библиотек. Тогда
преимущество готовой Angular-платформы может не компенсировать миграцию. Сравнивайте стоимость реализации и поддержки
конкретного сценария, а не количество классов или зависимостей.

Источник: [Reactive forms](https://angular.dev/guide/forms/reactive-forms), [Angular DI](https://angular.dev/guide/di).

</td></tr></table>

</details>

<details>
<summary>Когда React лучше подходит, чем Angular?</summary><br>
<table><tr><td>

**Короткий ответ**

Когда нужен легкий UI layer, гибкий подбор libraries, быстрая интеграция в существующий стек или команда уже сильна в
React ecosystem.

**Полный ответ**

React удобен для постепенного добавления интерактивного UI в существующую страницу. Например, на серверной странице
заказа нужно добавить независимый счетчик или редактор, не переписывая остальной HTML. Можно создать отдельный
контейнер, отрисовать компонент через `createRoot` и оставить навигацию и соседние элементы существующему приложению.

```tsx
const root = createRoot(container);
root.render(<Widget />);

// При удалении виджета владельцем страницы:
root.unmount();
container.remove();
```

Контейнер должен быть выделен под React: первый `render` заменяет его содержимое. При удалении виджета вызывайте
`unmount`, иначе внешние подписки компонента могут остаться активными. В локальном Chromium с React 19.3.1 это проверено
на реальном компоненте: простое удаление DOM-узла оставило обработчик события активным, а вызов `unmount` перед
удалением снял подписку. Кнопка существующей страницы работала в обоих случаях.

![Отдельный React-виджет на существующей странице и освобождение его подписок](assets/react-widget-boundary.png)

Для большой новой системы гибкость React полезна, когда команда уже умеет поддерживать выбранный стек. Если нужен только
небольшой блок, не надо из-за него заменять весь роутер. Если приложение целиком на React, стоит рассмотреть фреймворк с
необходимыми серверными возможностями. Angular тоже допускает поэтапную интеграцию; это не сравнение скорости
фреймворков.

Источник: [createRoot](https://react.dev/reference/react-dom/client/createRoot).

</td></tr></table>

</details>

<details>
<summary>Как мигрировать часть Angular-приложения на React или наоборот?</summary><br>
<table><tr><td>

**Короткий ответ**

Идти feature by feature, стабилизировать contracts, вынести domain logic, договориться о routing/auth/design system и не
переписывать все сразу без продуктовой причины.

**Полный ответ**

Начните с границы, которую можно переключить независимо: например, страница списка заказов по конкретному маршруту.
Согласуйте между старым и новым приложениями URL, формат API, переходы при ошибках и доступность. На период миграции
серверный контракт остается общим, а локальное состояние каждого UI принадлежит только этому UI.

- Не держите одну редактируемую корзину в двух независимых сторах. При переходе между страницами перечитайте сохраненное
  состояние либо явно передайте черновик с согласия пользователя.
- Если два UI должны существовать на одной странице, назначьте владельца общей модели и протокол событий. Не делайте
  двустороннюю синхронизацию через эффекты без правила разрешения конфликтов.
- Переключение маршрута флагом дает простой способ вернуться к старому экрану, если у новой реализации обнаружилась
  регрессия. Выключение флага не отменяет уже выполненные серверные операции.

![Граница миграции одного маршрута: один активный экран и общий серверный контракт](assets/react-route-migration.png)

Проверки перед переключением: одинаковый deep link, переход назад, загрузка и ошибка API, сохранение без двойного
запроса, порядок фокуса с клавиатуры. Миграция не обязательно требует Module Federation: отдельная точка входа или
маршрутизация на сервере подойдет, если экраны не должны одновременно работать в одном DOM.

</td></tr></table>

</details>

<details>
<summary>Как проектировать design system, который используют Angular и React?</summary><br>
<table><tr><td>

**Короткий ответ**

Разделить tokens, accessibility contract, visual specs и framework adapters. Компоненты могут быть разными, но поведение
и дизайн-правила должны быть общими.

**Полный ответ**

Общий контракт полезнее общей реализации каждого компонента. Например, для кнопки-переключателя согласуем состояние,
видимый текст, доступное имя, клавиатурное поведение, disabled и события. Цвета, размеры и отступы можно хранить в CSS
custom properties, а React/Angular реализуют свои адаптеры.

React:

```tsx
function BoldButton({
    pressed,
    disabled,
    onToggle,
}: {
    pressed: boolean;
    disabled: boolean;
    onToggle: (pressed: boolean) => void;
}) {
    return (
        <button
            type="button"
            aria-pressed={pressed}
            disabled={disabled}
            onClick={() => onToggle(!pressed)}
        >
            Полужирный
        </button>
    );
}
```

Angular:

```ts
import {Component, input, output} from '@angular/core';

@Component({
    selector: 'app-bold-button',
    template: `
        <button
            type="button"
            [attr.aria-pressed]="pressed()"
            [disabled]="disabled()"
            (click)="toggle.emit(!pressed())"
        >
            Полужирный
        </button>
    `,
})
export class BoldButton {
    readonly pressed = input.required<boolean>();
    readonly disabled = input(false);
    readonly toggle = output<boolean>();
}
```

Оба адаптера получают состояние снаружи и сообщают о намерении его изменить. Нативная кнопка дает фокус и активацию с
клавиатуры без ручной имитации клавиш. Для переключателя оставляем имя «Полужирный» постоянным, а текущее состояние
сообщает `aria-pressed`. См. [Button Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/button/). Общие E2E-сценарии
проверяют изменение pressed, отсутствие события у disabled и доступность. Скриншот сам по себе не доказывает одинаковое
поведение.

</td></tr></table>

</details>

<details>
<summary>Как разделять domain logic и UI logic между разными frameworks?</summary><br>
<table><tr><td>

**Короткий ответ**

Domain logic держать в pure TypeScript modules без зависимости от Angular или React. UI logic оставлять в components,
hooks, services и adapters конкретного framework.

**Полный ответ**

Выделите бизнес-правило так, чтобы оно принимало обычные данные и не знало о React hooks, Angular signals, DOM или HTTP.
Например, в приложении бронирования отмену разрешаем только для подтвержденного заказа, если до начала осталось не менее
24 часов (условное правило продукта).

```ts
type Booking = {
    readonly status: 'confirmed' | 'cancelled';
    readonly startsAt: number; // Unix timestamp, ms
};

export function canCancelBooking(booking: Booking, now: number): boolean {
    const day = 24 * 60 * 60 * 1000;

    return booking.status === 'confirmed' && booking.startsAt - now >= day;
}
```

Передаем текущее время аргументом, чтобы одинаково проверить границы: ровно 24 часа — можно, на миллисекунду позже —
нельзя. React вычислит результат из props/state, Angular — из входного сигнала или computed. Таймер, состояние запроса,
маршрутизация, варианты представления ошибки относятся к UI-адаптеру.

Если правило зависит от данных сервера, приемлемость операции все равно проверяет сервер в момент выполнения: между
вычислением кнопки и запросом может измениться статус заказа или наступить дедлайн. Клиентский предикат только помогает
отобразить корректный интерфейс, он не является проверкой авторизации. Не дублируйте сам предикат в каждом UI;
тестируйте общее правило отдельно, а адаптеры — на корректное отображение результата.

</td></tr></table>

</details>

<details>
<summary>Как проектировать state model для долгоживущего продукта?</summary><br>
<table><tr><td>

**Короткий ответ**

Разделять server state, client state, form drafts и derived values. Описывать ownership данных и правила invalidation.

**Полный ответ**

Начинаем с владельца каждого значения. Например, в каталоге список товаров принадлежит серверу; фильтр и выбранный ID —
интерфейсу; незавершенное редактирование цены — форме. Выбранный товар получаем из списка по ID, отдельный объект в
состоянии легко устаревает после повторной загрузки.

```tsx
interface Product {
    readonly id: number;
    readonly name: string;
}

function Catalog({products}: {products: readonly Product[]}) {
    const [selectedId, setSelectedId] = useState<number | null>(null);
    const selected = products.find(({id}) => id === selectedId);

    return (
        <>
            {products.map((product) => (
                <button
                    key={product.id}
                    onClick={() => setSelectedId(product.id)}
                >
                    {product.name}
                </button>
            ))}
            <output>{selected?.name ?? 'Не выбран'}</output>
        </>
    );
}
```

Если сервер изменил имя товара, UI сразу покажет новое значение. Если товар удален, `find` вернет `undefined`;
обработчик должен явно решать, сохранять ли выбранный ID при временном отсутствии элемента. Для формы с черновиком нужна
отдельная политика: фоновая загрузка не должна затирать несохраненное редактирование.

Если состояние представляет процесс, объединяем взаимоисключающие признаки в одно поле или union, например
`idle | saving | success | error`, вместо четырех независимых boolean. Принцип: хранить минимальные исходные данные, а
вычислимое получать из них при рендере. Для server state отдельно описывать ключ кеша и правила обновления после
мутации. [Choosing the State Structure](https://react.dev/learn/choosing-the-state-structure).

</td></tr></table>

</details>

<details>
<summary>Как оценивать риски Next.js / SSR / hydration?</summary><br>
<table><tr><td>

**Короткий ответ**

Проверять, какие страницы реально требуют SSR, какие данные доступны на сервере, есть ли browser-only код, как устроены
cache, auth и deployment.

**Полный ответ**

Разделите маршруты по требованиям: публичную страницу документации можно готовить заранее, личный кабинет с актуальными
данными требует запроса с учетом сессии. Для Next.js App Router проверьте, где выполняется получение данных, какие
ответы кешируются между запросами и какие значения передаются клиентским компонентам.

Например, страница /profile открывается пользователями А и Б. Общий кеш по URL не должен возвращать Б HTML или данные
пользователя А. Проверяйте права на сервере при каждом защищенном обращении; скрытая кнопка и проверка в клиентском
компоненте не защищают API. В клиент передавайте только разрешенные поля, без секретов и внутренних объектов базы. В
интеграционном тесте используйте две независимые сессии, повторите запросы в обоих порядках и проверьте отсутствие чужих
данных.

SSR добавляет требования к развертыванию: серверные зависимости, источник сессии, настройку кеша и наблюдаемость.
Замерьте время до первого байта и интерактивности под реальной нагрузкой. Даже если сервер быстро отдаст HTML, тяжелый
клиентский компонент может задержать взаимодействие. Не включайте SSR по умолчанию для всех экранов только ради SEO.

Документация: [авторизация в Next.js](https://nextjs.org/docs/app/guides/authentication),
[развертывание и кеш](https://nextjs.org/docs/app/guides/self-hosting).

</td></tr></table>

</details>

<details>
<summary>Какие проблемы бывают при hydration mismatch?</summary><br>
<table><tr><td>

**Короткий ответ**

HTML с сервера не совпадает с первым client render: разные даты, random values, browser-only данные, условный rendering
по window, различия локали.

**Полный ответ**

React ожидает совпадения HTML сервера и первого клиентского рендера. Например, при чтении `localStorage` прямо в render
сервер показывает светлую тему, а браузер сразу темную. Если отличается текст, React может восстановиться, перерисовав
ветку на клиенте; для несовпадения атрибутов исправление DOM не гарантируется.

В примере ниже сервер и первый клиентский render используют начальную строку, а браузер читает настройку после
hydration:

```tsx
import {useEffect, useState} from 'react';

export function ThemeLabel({initialTheme}: {initialTheme: string}) {
    const [theme, setTheme] = useState(initialTheme);

    useEffect(() => {
        setTheme(localStorage.getItem('theme') ?? initialTheme);
    }, [initialTheme]);

    return <span>{theme}</span>;
}
```

![Схема совпадения начальной разметки и обновления после hydration](assets/hydration-initial-state.png)

Недостаток такого подхода: пользователь может увидеть начальную тему до завершения эффектов. Если настройка известна
серверу (например, из cookie), лучше передать ее на клиент как начальное значение. При использовании `useId` для связей
label и input сохраняйте одинаковое дерево на сервере и клиенте. В отдельных roots согласуйте `identifierPrefix` между
сервером и клиентом.

`suppressHydrationWarning` оставьте для действительно неизбежных локальных различий: он действует на один уровень и не
исправляет несовпадающий текст. Ошибочную HTML-вложенность, случайные значения и ветвление по `window` устраняйте в
исходном коде, а не подавляйте предупреждения.

Документация: [hydrateRoot](https://react.dev/reference/react-dom/client/hydrateRoot),
[useId](https://react.dev/reference/react/useId).

</td></tr></table>

</details>

<details>
<summary>Как контролировать bundle size?</summary><br>
<table><tr><td>

**Короткий ответ**

Следить за dependencies, lazy loading, route splitting, tree shaking, design system imports и анализом bundle report.

**Полный ответ**

Сначала измерьте граф production-сборки. Размер всего `dist` не равен размеру JS при первом открытии: отдельно
учитывайте начальные чанки, чанки маршрутов, сжатый объем по сети и время разбора/исполнения на целевом устройстве.

Например, редактор графиков нужен только на странице аналитики. Динамический импорт ее модуля вместе с редактором
позволяет убрать его из начального графа. Если главная страница импортирует тот же модуль статически (даже через общий
barrel с побочными эффектами), он может остаться в начальной загрузке. Проверьте причинную цепочку импортов в bundle
report, а не только число зависимостей в `package.json`. Для ESM-сборки esbuild наглядно показывает состав выходных
файлов через `metafile`; у других сборщиков есть аналогичные отчеты.

Сокращать нужно то, что измеримо мешает открытию. Например, сравните исходную и новую сборки при одинаковых настройках,
проверьте начальный маршрут с пустым кешем, затем переход к аналитике. Бюджет начального JS в CI ловит рост байтов, а
браузерный тест с сетевым ограничением проверяет, что разделение не создало длинную цепочку запросов. Tree shaking не
гарантирует удаление всех побочных эффектов, а дробление каждого компонента на чанк увеличивает число запросов.

Документация: [esbuild: code splitting](https://esbuild.github.io/api/#splitting),
[метаданные сборки](https://esbuild.github.io/api/#metafile).

</td></tr></table>

</details>

<details>
<summary>Как построить стратегию тестирования React-приложения?</summary><br>
<table><tr><td>

**Короткий ответ**

Pure logic покрыть unit tests, components - behavior tests, critical flows - Playwright, data fetching - mock server или
query layer tests.

**Полный ответ**

Выбирайте уровень по типу ошибки, которую хотите обнаружить. Например, для страницы бронирования:

| Уровень          | Что проверить                                                 | Чего он не доказывает                    |
| ---------------- | ------------------------------------------------------------- | ---------------------------------------- |
| Unit             | Правило расчета стоимости и запрет недоступной даты           | Что кнопка вызывает нужное действие      |
| Компонент        | Отправка формы, валидация, отображение ошибки                 | Поведение реальной верстки в браузере    |
| Интеграция с MSW | Загрузка, HTTP 503, повторная попытка, правильный URL         | Что сервер возвращает именно такую схему |
| E2E              | Полный путь в браузере: выбор даты, подтверждение и результат | Исчерпывающее покрытие всех ветвей       |

Для компонентных тестов рендерите реальный UI с нужными провайдерами. Не заменяйте проверяемую логику mock-объектом:
если подменить саму функцию сохранения, тест не обнаружит ошибочный endpoint или формат запроса.

Для E2E выбирайте несколько важных пользовательских путей и, где требуется реальный backend, используйте отдельное
тестовое окружение. Playwright можно применять и с сетевыми заглушками, но такой тест проверяет браузерный сценарий, а
не совместимость с живым сервером. Проверка `expect(...).toHaveText(...)` может ожидать изменение состояния интерфейса
без произвольных пауз.

Не нужно повторять все тесты на каждом уровне. Проверяйте бизнес-правила дешево, а на более дорогом уровне — то, что не
видно изолированной функции: доступность кнопки, обработку ответа, навигацию и итог для пользователя.

См. [Playwright: подмена сетевых запросов](https://playwright.dev/docs/mock).

</td></tr></table>

</details>

<details>
<summary>Как выстроить code review React-кода для Angular-команды?</summary><br>
<table><tr><td>

**Короткий ответ**

Проверять data flow, immutable updates, корректные dependencies hooks, отсутствие лишних effects, доступность,
тестируемость и понятный выбор libraries.

**Полный ответ**

Начните с потока данных и жизненного цикла. Angular-разработчик может перенести привычку к долгоживущим сервисам в React
и забыть, что эффект заново синхронизируется при изменении зависимостей.

| Что проверять | Какую ошибку ищем                                                          |
| ------------- | -------------------------------------------------------------------------- |
| State и props | Мутация объекта, дублирующийся вычисляемый state, нестабильный key списка  |
| Effect        | Пропущенная зависимость, незакрытая подписка, устаревший ответ             |
| Интерфейс     | Кнопка без доступного имени, потерянный фокус, отсутствие состояния ошибки |
| Тесты         | Проверяют реализацию вместо наблюдаемого поведения или не покрывают отказ  |

Например, при переключении карточки A на B предыдущий запрос может завершиться позже нового. Без cleanup старый
результат A перезапишет уже отображенный B:

```tsx
useEffect(() => {
    let active = true;

    void load(id).then((value) => {
        if (active) {
            setName(value);
        }
    });

    return () => {
        active = false;
    };
}, [id, load]);
```

Здесь `load` приходит извне и должен иметь стабильную идентичность. Пример защищает запись результата, но не отменяет
сам запрос. Для real fetch можно дополнительно передать AbortSignal и обработать отказ; обработка ошибок здесь опущена
для краткости.

На ревью запросите тест, который открывает A, переключается на B, завершает B первым, затем A и проверяет, что на экране
осталось B. В тесте с React и управляемыми Promise удаление проверки `active` действительно заменило B на A. С ней
сценарий прошел. Такой тест ценнее общего замечания «проверьте useEffect».

[React: useEffect и cleanup](https://react.dev/reference/react/useEffect) ·
[React: синхронизация эффектов](https://react.dev/learn/synchronizing-with-effects)

</td></tr></table>

</details>

<details>
<summary>Какие вопросы задать команде перед переходом с Angular на React?</summary><br>
<table><tr><td>

**Короткий ответ**

Зачем нужен переход, какие проблемы он решает, кто владеет архитектурой, какой стек выбран, как мигрировать без
остановки разработки и как обучать команду.

**Полный ответ**

Сначала сформулируйте наблюдаемую проблему: например, команда не может независимо выпускать отдельную часть продукта или
конкретная интеграция требует React. Если проблема в долгой разработке формы, измерьте, какая часть времени уходит на
бизнес-правила и backend, а какая на фреймворк. Новый UI-слой не устранит первые две причины.

Затем попросите назвать альтернативы полному переписыванию: обновить Angular, выделить независимый маршрут, заменить
один компонент или оставить существующий стек. Прикиньте стоимость параллельной поддержки, требования к SEO и
доступности, повторную реализацию auth и форм, обучение, совместимость дизайн-системы и поддержку предыдущих браузеров.

Для решения нужен план перехода, при котором приложение продолжает поставлять функциональность: первый независимый
сценарий, критерии приемки, владелец, способ отката и условия, при которых миграцию прекращают. Для пилота заранее
сравните время доставки, размер загружаемого кода, ошибки и реальные сценарии пользователя. Не объявляйте победителем
технологию до проверки продукта.

</td></tr></table>

</details>

<details>
<summary>Как принимать архитектурное решение о React-стеке?</summary><br>
<table><tr><td>

**Короткий ответ**

Зафиксировать требования, альтернативы, trade-offs, риски, migration path и критерии пересмотра решения. Senior-ответ
должен показывать не вкус к библиотекам, а ownership и способность поддерживать стек несколько лет.

**Полный ответ**

Удобен небольшой ADR (Architecture Decision Record): задача, реальные ограничения, варианты, выбранное решение,
последствия и условие пересмотра. Запись должна объяснять, почему в момент выбора решение было разумным, а не
перечислять все существующие библиотеки.

Пример: приложение внутреннее, существующий backend обслуживает персональные данные, хостинг предоставляет только
статику, независимые релизы отдельных виджетов не нужны. Выбрали SPA с одним query layer и серверной авторизацией;
отвергли SSR из-за нового runtime и отдельного процесса сопровождения; микрофронтенды не берут до появления потребности
в независимой поставке. Проверки перед запуском: прямые ссылки после reload, выход из сессии, ошибки запросов и
доступность основных форм.

Отдельно запишите, кто обновляет зависимости, как откатывается релиз и что будет сигналом для пересмотра: появление
публичных страниц, неприемлемое время загрузки или необходимость независимых поставок. Решение не обязано быть вечным.
Если фактические показатели меняются, сравните новые варианты по тем же критериям и обновите ADR.

</td></tr></table>

</details>

<details>
<summary>Как сравнить Angular platform и React ecosystem?</summary><br>
<table><tr><td>

**Короткий ответ**

Angular platform дает единый framework contract и официальные решения для многих слоев. React ecosystem дает гибкость,
но требует больше локальных соглашений, dependency governance и архитектурного review.

**Полный ответ**

Angular platform дает единый framework contract и официальные решения для многих слоев. React ecosystem дает гибкость,
но требует больше локальных соглашений, dependency governance и архитектурного review.

</td></tr></table>

</details>

<details>
<summary>Какие риски vendor lock-in в Next.js/Vercel?</summary><br>
<table><tr><td>

**Короткий ответ**

Риск не в самом Next.js, а в использовании platform-specific функций без exit strategy: edge/runtime assumptions,
deployment APIs, cache behavior, analytics, image pipeline. Перед выбором нужно понять, насколько легко перенести app на
другой runtime.

**Полный ответ**

Next.js можно запускать на собственном Node.js-сервере или в контейнере; Vercel не обязательна. Статический экспорт
подходит только тем страницам и возможностям, которые не требуют работающего Next.js-сервера. Например, нельзя ожидать
от статического хостинга исполнения кода, зависящего от входящего запроса, или работы серверной повторной генерации на
лету.

Риск возникает, когда приложение использует конкретную инфраструктуру без плана замены: функции на специальном runtime,
распределенный кеш, хранение файлов, очереди, аналитику, оптимизацию изображений и обработку фоновых задач. При
self-hosting надо отдельно настроить кеш между экземплярами, обработку запросов и поведение reverse proxy; возможности
managed-платформы не появляются автоматически.

Докажите переносимость хотя бы одного вертикального сценария. Например, в SPA с Vite переменные `VITE_*` подставляются
при сборке, поэтому тот же артефакт с зашитым `/blue-api` не начнет обращаться к `/green-api` только от смены переменной
окружения сервера. Вариант — один относительный маршрут через прокси или публичная конфигурация, загружаемая при старте
приложения. Конфигурация должна проверяться; секреты туда не помещают.

![Одинаковый артефакт в двух окружениях с конфигурацией при сборке и при запуске](assets/react-artifact-portability.png)

В локальном браузерном примере React 19.3.1 и Vite 8.4.3 одинаковый JS-файл с зашитым адресом получил 404 во втором
окружении. При загрузке `/config.json` тот же файл второй сборки успешно использовал адрес каждого окружения. Это
проверка конфигурации SPA, не доказательство переносимости Next.js. Для Next.js проверяйте дополнительно реальный
серверный runtime, кеш, сессии, ошибки и откат на альтернативной площадке.

[Next.js self-hosting](https://nextjs.org/docs/app/guides/self-hosting),
[Static Exports](https://nextjs.org/docs/app/guides/static-exports), [Vite env](https://vite.dev/guide/env-and-mode).

</td></tr></table>

</details>

<details>
<summary>Когда React ecosystem становится минусом?</summary><br>
<table><tr><td>

**Короткий ответ**

Когда команда постоянно меняет libraries, спорит о вкусе вместо требований, дублирует решения и не имеет platform
ownership. В таком контексте Angular-like единая платформа может быть продуктивнее.

**Полный ответ**

Когда команда постоянно меняет libraries, спорит о вкусе вместо требований, дублирует решения и не имеет platform
ownership. В таком контексте Angular-like единая платформа может быть продуктивнее.

</td></tr></table>

</details>

<details>
<summary>Как контролировать dependency sprawl?</summary><br>
<table><tr><td>

**Короткий ответ**

Вести approved stack, dependency review, bundle checks, upgrade policy и ownership. Любая новая library должна иметь
понятную проблему, альтернативы и план поддержки.

**Полный ответ**

На ревью новой зависимости нужно увидеть не только название пакета, но и его место в графе. Разделите прямые зависимости
приложения, транзитивные пакеты и требования совместимости (`peerDependencies`). Удаление одного импорта может позволить
удалить целую ветку графа, а добавление адаптера способно заблокировать следующее обновление React.

```bash
npm ls --all
npm explain example-runtime
npm ci --strict-peer-deps
```

Первая команда показывает логическое дерево установленных зависимостей, вторая объясняет причину наличия конкретного
пакета. Последняя проверяет установку из lock-файла, не обновляя его, и не принимает конфликты peer-зависимостей при
обычной настройке npm.

Например, в локальном эксперименте адаптер объявляет `"peerDependencies": {"example-runtime": "^1.0.0"}`, а приложение
зависит от `example-runtime@2.0.0`. Установка со строгой проверкой завершилась ошибкой ERESOLVE. С версией 1.0.0
установка и повторный `npm ci` прошли. Исправление заключается в выборе совместимого адаптера или версии runtime, а не в
отключении проверки.

![Конфликт версий среды и адаптера при установке](assets/react-peer-dependency-contract.png)

В CI полезно проверять изменения lock-файла и размер собранного приложения. Число пакетов само по себе мало о чем
говорит: два небольших пакета для формирования дат не равны двум большим альтернативным UI-библиотекам, которые в итоге
придется поддерживать.

[Документация npm: дерево зависимостей](https://docs.npmjs.com/cli/commands/npm-ls) ·
[Настройка strict-peer-deps](https://docs.npmjs.com/using-npm/config/#strict-peer-deps)

</td></tr></table>

</details>

<details>
<summary>Как сделать framework-agnostic domain layer?</summary><br>
<table><tr><td>

**Короткий ответ**

Держать domain types, validation, business rules и pure transformations в TypeScript modules без React и Angular
imports. Framework-specific code должен быть adapter layer: components, hooks, services, effects и routing.

**Полный ответ**

Выносите правила, которые не зависят от способа отображения или хранения данных. Например, разрешение резервировать
положительное целое количество товара при известном остатке:

```ts
export function canReserve(quantity: number, available: number): boolean {
    return (
        Number.isSafeInteger(quantity) &&
        Number.isSafeInteger(available) &&
        quantity > 0 &&
        available >= quantity
    );
}
```

Функция не читает React state, Angular signals, DOM, localStorage или глобальные настройки. Ее можно проверить в Node.js
без монтирования компонентов. Граничные случаи: 3 из 3 допустимо, 4 из 3 недопустимо; ноль, дробь и `NaN` также
недопустимы. React hook или Angular service передает текущее количество и остаток в эту функцию и отображает результат.

Данные, полученные по сети, нужно проверить на границе API: тип TypeScript не проверяет JSON в runtime. Если use case
зависит от сети, времени или хранилища, передавайте требуемую операцию или данные явно, вместо того чтобы импортировать
framework или глобальный singleton в domain. Не нужно создавать интерфейс на каждую чистую функцию.

Локальная проверка не гарантирует резервирование: остаток может измениться после загрузки страницы. Сервер повторно
проверяет правило перед изменением данных и возвращает актуальный результат. UI-адаптер обрабатывает отказ, не подменяя
серверное решение.

</td></tr></table>

</details>

<details>
<summary>Как выбрать state/data/forms libraries на 3-5 лет?</summary><br>
<table><tr><td>

**Короткий ответ**

Оценивать зрелость, maintenance, release cadence, TypeScript support, ecosystem, hiring, migration path и соответствие
продуктовым требованиям. Популярность важна, но не заменяет ownership cost.

**Полный ответ**

Срок жизни библиотеки важен, но сначала определите, кому принадлежат данные. Например, для кабинета с профилем клиента:

- открытая вкладка и введенный фильтр принадлежат экрану или URL;
- сохраненный профиль приходит с сервера и может измениться у другого пользователя;
- незавершенный черновик формы принадлежит текущему редактированию;
- бизнес-правило расчета скидки принадлежит домену и не обязано зависеть от React.

Кэш серверного профиля не стоит автоматически переносить в глобальный store. В TanStack Query ключ `['profile', id]`
связывает данные с конкретным профилем; после сохранения можно инвалидировать соответствующий запрос. Черновик при этом
не должен пропадать при фоновом обновлении кэша. Библиотека форм нужна, если она действительно упрощает валидацию,
динамические поля и обработку ошибок, а не потому, что принято использовать еще одну зависимость.

Для выбора возьмите трудный сценарий из продукта: редактирование с ошибкой сервера, изменение той же записи другим
пользователем, отмена черновика и повторная загрузка. Пройдите его с двумя кандидатами и сравните количество необходимых
интеграций, тесты, совместимость с React/TypeScript и миграцию. Если позже меняется библиотека, желательно сохранить
доменные правила и контракт API. Не оборачивайте каждый метод заранее: выделяйте границу там, где действительно
существует независимая ответственность.

[TanStack Query: ключи запросов](https://tanstack.com/query/latest/docs/framework/react/guides/query-keys) ·
[Инвалидация](https://tanstack.com/query/latest/docs/framework/react/guides/query-invalidation)

</td></tr></table>

</details>

<details>
<summary>Как оценить зрелость библиотеки?</summary><br>
<table><tr><td>

**Короткий ответ**

Смотреть на active maintenance, breaking changes, issue velocity, docs, adoption, bundle impact, testability, security
history и совместимость с текущим framework/runtime. Для critical path нужна более высокая планка, чем для dev-only
tooling.

**Полный ответ**

Популярность полезна для поиска кандидатов, но не показывает, насколько безопасно подключить конкретный релиз. Я бы
разделил оценку на три части:

| Что изучить                                           | Какой риск обнаруживаем                                           |
| ----------------------------------------------------- | ----------------------------------------------------------------- |
| Публичный API, changelog, migration guide             | Сколько кода придется переписать при обновлении                   |
| Peer-зависимости, типы, пакет в npm                   | Совместимость с используемыми React, TypeScript, Node и сборщиком |
| История исправлений, лицензия и политика безопасности | Кто поддерживает исправления и какие ограничения на использование |
| Реальный сценарий и сборка                            | Работает ли нужная функция, какой код попадет в приложение        |

Наличие новой версии каждую неделю не гарантирует качество. У зрелой стабильной библиотеки может быть мало коммитов. И
наоборот, быстрый поток релизов бесполезен, если изменения ломают потребителей без понятного плана миграции.

Практическая проверка: установите именно опубликованный пакет в отдельный минимальный проект с версиями своего
приложения. Прогоните критический сценарий, типизацию и production build. Затем попробуйте ближайшее обновление и
изучите не только ошибки сборки, но и изменение поведения. SemVer описывает обещание о совместимости публичного API, но
не доказывает отсутствие регрессий. Проверка npm audit также не ищет все ошибки или вредоносное поведение пакета,
поэтому для важной зависимости оценивайте происхождение и содержимое артефакта.

[Semantic Versioning](https://semver.org/)

</td></tr></table>

</details>

<details>
<summary>Как выстроить frontend platform для нескольких стеков?</summary><br>
<table><tr><td>

**Короткий ответ**

Разделить общие стандарты и framework adapters: design tokens, accessibility rules, CI, testing conventions,
observability, security и release process. Angular и React apps могут отличаться реализацией, но platform contract
должен оставаться единым.

**Полный ответ**

У общей платформы должны быть проверяемые контракты, которые не зависят от реализации компонентов. Например,
дизайн-токены распространяются как CSS custom properties, OpenAPI-схема задает формат запросов, а доступность каждого
адаптера проверяется в браузере через его публичную разметку и клавиатуру.

Angular- и React-пакеты могут предоставлять разные API кнопки или формы, но результат для пользователя должен совпадать:
доступное имя, состояние disabled, фокус после закрытия диалога, событие об ошибке. Проверки в общей матрице выполняют
одну операцию через публичный API каждого адаптера; разные внутренние тесты остаются в соответствующих репозиториях.

Не делайте единый абстрактный слой поверх DI, hooks и lifecycle ради одинаковых имен методов. Он усложнит обновление
обоих фреймворков. Общая часть должна иметь определенного владельца, версионирование контракта, документацию
несовместимых изменений и миграционный путь; реализации выбирают подходящую модель конкретного фреймворка. Пример
независимой границы: [Angular Elements](https://angular.dev/guide/elements).

</td></tr></table>

</details>

### Практические задачки

Все задачи ниже связаны с мини-проектом Travel Planner.

- Создать компонент `TripCard`.
- Вывести список поездок через `map`.
- Добавить `key`.
- Добавить empty state.
- Добавить controlled input для поиска.
- Добавить форму добавления поездки.
- Передать обработчик `onAddTrip` из parent в child.
- Добавить простую фильтрацию по стране.

- Вынести типы `Trip` и `Place`.
- Вынести логику в `useTrips`.
- Добавить загрузку mock data через `fetch`.
- Добавить `loading`, `error`, `empty`.
- Добавить отмену запроса через `AbortController`.
- Добавить React Router routes: `/trips`, `/trips/new`, `/trips/:tripId`.
- Добавить `localStorage`.
- Добавить custom hook `useLocalStorage`.
- Добавить валидацию формы.
- Добавить optimistic update для добавления поездки, если уместно.

- Разделить приложение на `pages`, `entities`, `features`, `shared`.
- Добавить слой API.
- Добавить TanStack Query вместо ручного `useEffect + fetch`.
- Добавить Context для настроек приложения.
- Сравнить, что должно быть в Context, а что в Query/cache/store.
- Добавить tests для формы, списка и hook.
- Добавить error boundary.
- Добавить lazy route для страницы деталей.
- Добавить debounce для фильтра.
- Добавить сортировку поездок без мутации массива.

- Описать архитектурные решения в README.
- Объяснить, как этот проект выглядел бы на Angular.
- Объяснить, что изменится при переходе на Next.js.
- Объяснить, как разделить domain logic так, чтобы ее можно было переиспользовать между Angular и React.
- Спроектировать design system components: `Button`, `TextField`, `Card`.
- Описать стратегию тестирования.
- Описать риски SSR/hydration, если проект перенести на Next.js.
- Описать, где нужен global state, а где достаточно local state.
- Описать trade-offs между Redux Toolkit, Zustand, Context и TanStack Query.
- Описать, как провести code review React-кода для Angular-разработчика.

### Мини-проект: Travel Planner

<details>
<summary>Какие функции должен покрывать Travel Planner?</summary><br>
<table><tr><td>

**Короткий ответ**

Travel Planner - небольшой проект для тренировки React-мышления без ухода в абстрактные примеры.

**Полный ответ**

Travel Planner - небольшой проект для тренировки React-мышления без ухода в абстрактные примеры.

Функции:

1. Список поездок.
2. Добавление поездки.
3. Страница деталей поездки.
4. Список мест внутри поездки.
5. Фильтр по стране/городу.
6. Загрузка mock data через `fetch`.
7. Состояния `loading` / `error` / `empty`.
8. Роутинг.
9. Простая форма.
10. Сохранение в `localStorage`.

Минимальная модель данных:

```ts
type Place = {
    id: string;
    title: string;
    city: string;
};

type Trip = {
    id: string;
    title: string;
    country: string;
    places: Place[];
};
```

</td></tr></table>

</details>

### Что важно не перепутать на интервью

<details>
<summary>Какие React-вещи чаще всего путают на интервью?</summary><br>
<table><tr><td>

**Короткий ответ**

useEffect не является полным аналогом ngOnInit. - props нельзя менять внутри child component. - state нельзя мутировать
напрямую. - setState асинхронен в практическом смысле: нельзя сразу после setter ожидать новое значение в той же
render-snapshot логике. - key нужен не для красоты, а для reconciliation. - Context не равен полноценному state
manager. - useMemo и useCallback не нужно ставить везде.

**Полный ответ**

- `useEffect` не является полным аналогом `ngOnInit`.
- `props` нельзя менять внутри child component.
- `state` нельзя мутировать напрямую.
- `setState` асинхронен в практическом смысле: нельзя сразу после setter ожидать новое значение в той же render-snapshot
  логике.
- `key` нужен не для красоты, а для reconciliation.
- Context не равен полноценному state manager.
- `useMemo` и `useCallback` не нужно ставить везде.
- React Router не является частью самого React.
- Next.js не равен React.
- Server state и client state лучше разделять.
- Controlled input не всегда лучший выбор для больших форм.
- React дает меньше структуры из коробки, поэтому архитектуру нужно выбирать осознанно.

</td></tr></table>

</details>

### Рекомендуемый порядок изучения

<details>
<summary>В каком порядке изучать React Angular-разработчику?</summary><br>
<table><tr><td>

**Короткий ответ**

JSX, components, props. 2. State, events, lists. 3. Forms and controlled inputs. 4. useEffect and data fetching. 5.
Custom hooks. 6. Routing. 7. Context and state management. 8. Angular vs React differences. 9. Testing. 10. Architecture
and stack choices.

**Полный ответ**

1. JSX, components, props.
2. State, events, lists.
3. Forms and controlled inputs.
4. `useEffect` and data fetching.
5. Custom hooks.
6. Routing.
7. Context and state management.
8. Angular vs React differences.
9. Testing.
10. Architecture and stack choices.

</td></tr></table>

</details>

### React и Next.js

<details>
<summary>Как сравнить Context, Redux и Zustand на интервью?</summary><br>
<table><tr><td>

**Короткий ответ**

Context удобен для редко меняющихся сквозных значений: theme, locale, current user. Он не является полноценным store:
при изменении value все consumers могут получить render work, если не разделить context или не мемоизировать value.

**Полный ответ**

Context удобен для редко меняющихся сквозных значений: theme, locale, current user. Он не является полноценным store:
при изменении value все consumers могут получить render work, если не разделить context или не мемоизировать value.

Redux уместен, когда важны предсказуемые transitions, devtools, middleware, time travel, строгие правила обновления и
большая команда. Zustand проще и легче для локальных client stores без большого boilerplate.

Angular-разработчику важно сравнить это не с DI, а с управлением состоянием: Angular service с signals или RxJS может
занимать ту же нишу, что store, а DI только доставляет зависимость.

```tsx
const ThemeContext = createContext<'light' | 'dark'>('light');

function Toolbar(): ReactNode {
    const theme = useContext(ThemeContext);

    return <button className={theme}>Save</button>;
}
```

</td></tr></table>

</details>

<details>
<summary>Чем <code>useTransition</code> отличается от <code>useDeferredValue</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

useTransition помечает state update как некритичный: React может отложить дорогой render, чтобы input, click и другие
срочные реакции оставались отзывчивыми. useDeferredValue откладывает потребление уже изменившегося значения, например
поисковую строку для тяжелого списка.

**Полный ответ**

`useTransition` помечает state update как некритичный: React может отложить дорогой render, чтобы input, click и другие
срочные реакции оставались отзывчивыми. `useDeferredValue` откладывает потребление уже изменившегося значения, например
поисковую строку для тяжелого списка.

Для Angular-разработчика полезная аналогия: это не то же самое, что `debounceTime` в RxJS. Debounce меняет поток событий
и timing данных, а concurrent rendering управляет приоритетом rendering work внутри React.

```tsx
const [isPending, startTransition] = useTransition();
const deferredQuery = useDeferredValue(query);

function onChange(value: string): void {
    setQuery(value);
    startTransition(() => {
        setVisibleItems(filterItems(value));
    });
}
```

**Follow-up вопросы:**

- Почему эти hooks не ускоряют саму дорогую функцию?
- Как понять, что проблема именно в render, а не в network?
- Где лучше оставить обычную оптимизацию данных или virtualization?

</td></tr></table>

</details>

<details>
<summary>Что важно знать про Next.js App Router?</summary><br>
<table><tr><td>

**Короткий ответ**

App Router строится вокруг app/, nested layouts, Server Components, route handlers, loading/error states и cache модели
Next.js. Server Component выполняется на сервере и не попадает в client bundle, а Client Component нужен для state,
effects, browser APIs и event handlers.

**Полный ответ**

App Router строится вокруг `app/`, nested layouts, Server Components, route handlers, loading/error states и cache
модели Next.js. Server Component выполняется на сервере и не попадает в client bundle, а Client Component нужен для
state, effects, browser APIs и event handlers.

С Angular SSR это похоже только верхнеуровнево: оба подхода могут отдавать HTML с сервера, но Next.js сильнее связывает
routing, data fetching, server/client boundary и deployment runtime с framework conventions.

```tsx filename="app/users/[id]/page.tsx"
export default async function UserPage({params}: {params: Promise<{id: string}>}) {
    const {id} = await params;
    const user = await loadUser(id);

    return <h1>{user.name}</h1>;
}
```

**Частые ошибки:**

- добавлять `'use client'` слишком высоко и раздувать client bundle;
- ожидать browser API в Server Component;
- путать route handler с client-side API layer;
- не понимать cache и revalidation.

</td></tr></table>

</details>

### Практика по React

<details>
<summary>Практическая задача: напишите <code>useWindowSize</code> с SSR-safe поведением.</summary><br>
<table><tr><td>

**Короткий ответ**

Что проверяет: custom hooks, cleanup, SSR, browser APIs.

**Полный ответ**

**Что проверяет:** custom hooks, cleanup, SSR, browser APIs.

```ts
import {useEffect, useState} from 'react';

interface WindowSize {
    readonly width: number;
    readonly height: number;
}

const initialSize: WindowSize = {
    width: 0,
    height: 0,
};

export function useWindowSize(): WindowSize {
    const [size, setSize] = useState(initialSize);

    useEffect(() => {
        const updateSize = () => {
            setSize({
                width: window.innerWidth,
                height: window.innerHeight,
            });
        };

        updateSize();
        window.addEventListener('resize', updateSize);

        return () => {
            window.removeEventListener('resize', updateSize);
        };
    }, []);

    return size;
}
```

На интервью стоит обсудить initial value для SSR, throttle/debounce для частых resize events и то, почему доступ к
`window` находится внутри `useEffect`.

</td></tr></table>

</details>

<details>
<summary>Практическая задача: реализуйте autocomplete в React.</summary><br>
<table><tr><td>

**Короткий ответ**

Кандидат должен показать controlled input, loading/error/empty states, отмену устаревших запросов, keyboard navigation и
доступную разметку combobox/listbox. Минимальная production-форма:

**Полный ответ**

Кандидат должен показать controlled input, loading/error/empty states, отмену устаревших запросов, keyboard navigation и
доступную разметку combobox/listbox. Минимальная production-форма:

- хранить `query`, `items`, `activeIndex`, `status`;
- отменять предыдущий `fetch` через `AbortController`;
- не показывать результат старого запроса после более нового;
- поддержать Arrow Up, Arrow Down, Enter и Escape;
- задать roles и доступное имя.

```tsx
const [query, setQuery] = useState('');
const [items, setItems] = useState<ReadonlyArray<Suggestion>>([]);

useEffect(() => {
    const controller = new AbortController();

    fetch(`/api/suggest?q=${encodeURIComponent(query)}`, {
        signal: controller.signal,
    })
        .then((response) => response.json())
        .then(setItems)
        .catch((error: unknown) => {
            if (!isAbortError(error)) {
                setItems([]);
            }
        });

    return () => {
        controller.abort();
    };
}, [query]);
```

Angular-разработчику можно предложить сравнить решение с Angular Signals + `HttpClient` + CDK a11y primitives.

</td></tr></table>

</details>
