---
layout: ../../layouts/Layout.astro
title: State Management
description: Client state, server state, URL state, forms, cache, normalization и state managers
category: Frontend
kind: questions
order: 140
---

## State Management

### Типы состояния

<details>
<summary>Чем client state отличается от server state?</summary><br>
<table><tr><td>

**Короткий ответ**

Client state принадлежит интерфейсу: выбранная вкладка, открытый dropdown, черновик формы, текущий шаг wizard. Его
источник истины находится в приложении, поэтому UI сам решает lifetime, defaults и правила изменения.

**Полный ответ**

Client state принадлежит интерфейсу: выбранная вкладка, открытый dropdown, черновик формы, текущий шаг wizard. Его
источник истины находится в приложении, поэтому UI сам решает lifetime, defaults и правила изменения.

Server state приходит из backend: профиль пользователя, список заказов, права доступа, справочники. У него есть внешний
владелец, latency, ошибки, stale data, refetch, кеширование и конкуренция запросов.

Ошибочно хранить все server state как обычный client store. Для server state часто важнее query/cache layer:
invalidation, deduplication, retry, background refresh и optimistic updates. Для client state важнее понятные
transitions и близость к месту использования.

</td></tr></table>

</details>

<details>
<summary>Что такое URL state, form state и cache state?</summary><br>
<table><tr><td>

**Короткий ответ**

URL state - состояние, которое должно переживать refresh, copy link и browser navigation: route params, query params,
filters, pagination, selected tab, search string. Его лучше держать в URL, а не только в store.

**Полный ответ**

URL state - состояние, которое должно переживать refresh, copy link и browser navigation: route params, query params,
filters, pagination, selected tab, search string. Его лучше держать в URL, а не только в store.

Form state - значения, touched/dirty, validation errors, disabled/loading status и submit lifecycle. Для формы обычно
нужен специализированный form layer, потому что правила валидации и UX важнее глобального доступа.

Cache state - локальная копия server data с metadata: freshness, loading, error, last updated, inflight request,
pagination cursor. Cache state должен иметь понятные правила invalidation, иначе UI начинает показывать случайно
устаревшие данные.

</td></tr></table>

</details>

<details>
<summary>Что такое normalized state?</summary><br>
<table><tr><td>

**Короткий ответ**

Normalized state хранит entities по id и отдельно хранит списки id или связи между entities. Вместо вложенных копий
одного пользователя в десяти местах есть один users.byId[userId], а экраны собирают нужную форму через selectors.

**Полный ответ**

Normalized state хранит entities по id и отдельно хранит списки id или связи между entities. Вместо вложенных копий
одного пользователя в десяти местах есть один `users.byId[userId]`, а экраны собирают нужную форму через selectors.

Такой подход уменьшает дублирование, упрощает updates и помогает поддерживать consistency. Он особенно полезен для
сложных доменных данных: users, orders, comments, permissions, products.

Минус - больше инфраструктуры и selectors. Для простого экрана с одним response object normalization может быть лишней.
Нормализуют, когда одни и те же entities живут в нескольких views, часто обновляются независимо или участвуют в
отношениях.

</td></tr></table>

</details>

<details>
<summary>Что такое state machine и когда смотреть на XState?</summary><br>
<table><tr><td>

**Короткий ответ**

State machine описывает конечный набор состояний и допустимые переходы между ними. Вместо набора boolean flags вроде
isLoading, isOpen, hasError, isSubmitted модель явно говорит: idle, loading, success, error, confirming, submitted.

**Полный ответ**

State machine описывает конечный набор состояний и допустимые переходы между ними. Вместо набора boolean flags вроде
`isLoading`, `isOpen`, `hasError`, `isSubmitted` модель явно говорит: `idle`, `loading`, `success`, `error`,
`confirming`, `submitted`.

XState и похожие библиотеки полезны, когда flow имеет много шагов, guards, retries, параллельные состояния или строгие
переходы: checkout, onboarding, upload, auth, wizard, сложные модальные сценарии.

State machine не нужна для каждого dropdown или формы из двух полей. Ее стоимость окупается, когда текущий код уже
содержит противоречивые flags, неявные переходы и edge cases, которые сложно проверить тестами.

</td></tr></table>

</details>

<details>
<summary>Когда не нужен state manager?</summary><br>
<table><tr><td>

**Короткий ответ**

State manager не нужен автоматически. Часто достаточно локального component state, URL, form layer, query/cache layer
или простого feature service.

**Полный ответ**

State manager не нужен автоматически. Часто достаточно локального component state, URL, form layer, query/cache layer
или простого feature service.

Признаки, что отдельный manager будет лишним:

- state используется одним component subtree;
- данные полностью принадлежат форме;
- источник истины уже в URL;
- проблема в server cache, а не в client transitions;
- actions будут только повторять setters;
- команда не получает пользы от devtools, event history или единых conventions.

Хорошее правило: сначала colocated state и явный ownership, потом общий service или cache, и только затем полноценный
store, если появилась реальная координационная сложность.

</td></tr></table>

</details>

<details>
<summary>Как выбирать между signals, service, RxJS, NgRx, Redux, Zustand и TanStack Query?</summary><br>
<table><tr><td>

**Короткий ответ**

Выбор начинается не с библиотеки, а с типа состояния и владельца данных.

**Полный ответ**

Выбор начинается не с библиотеки, а с типа состояния и владельца данных.

| Задача                                                 | Что обычно подходит                               |
| ------------------------------------------------------ | ------------------------------------------------- |
| Локальный synchronous UI state в Angular               | `signal()`, `computed()`                          |
| Shared feature state в Angular                         | service с readonly signals и узкими methods       |
| Async orchestration, cancellation, WebSocket, debounce | RxJS service                                      |
| Большое Angular-приложение со строгими conventions     | NgRx                                              |
| Большое React-приложение со строгими conventions       | Redux Toolkit                                     |
| Небольшой shared client state в React                  | Zustand                                           |
| Server state, cache, refetch, optimistic updates       | TanStack Query или framework-specific query layer |
| Явный многошаговый flow с ограниченными переходами     | state machine, например XState                    |

Signals и Zustand хорошо решают простой client state. RxJS силен там, где важны время и async streams. NgRx и Redux
Toolkit оправданы, когда нужны event log, devtools, selectors, normalized entities и единый подход большой команды.
TanStack Query не заменяет client store: она решает server state, cache и синхронизацию с backend.

На интервью полезно проговорить trade-off: чем сложнее инструмент, тем яснее должна быть проблема, которую он окупает.

</td></tr></table>

</details>

### Redux

<details>
<summary>Что такое Redux?</summary><br>
<table><tr><td>

**Короткий ответ**

Redux — библиотека управления состоянием с единым store и явными событиями. Новое состояние вычисляется reducers из
предыдущего состояния и action. Обычно используют Redux Toolkit, который уменьшает boilerplate и безопасно применяет
immutable updates.

**Полный ответ**

Redux хранит общее состояние в store, независимом от конкретного UI-фреймворка. Приложение отправляет actions, reducers
рассчитывают новое состояние, а подписчики читают нужные данные. Для нового кода обычно используют Redux Toolkit (RTK),
который собирает store, reducers и стандартные middleware.

```js
import {configureStore, createSlice} from '@reduxjs/toolkit';

const cart = createSlice({
  name: 'cart',
  initialState: {quantity: 0},
  reducers: {
    itemAdded(state) {
      state.quantity++;
    },
  },
});

const store = configureStore({reducer: {cart: cart.reducer}});
store.dispatch(cart.actions.itemAdded());
console.log(store.getState().cart.quantity); // 1
```

Видимая мутация внутри `createSlice` безопасна благодаря Immer; обычный reducer не получает такой draft автоматически.
React и Angular могут работать с одним и тем же доменным принципом, хотя интеграции с UI различаются.

Store не обязан содержать все данные приложения. Если корзина нужна нескольким экранам, Redux может обеспечить единое
владение, но раскрытие локальной панели вполне останется состоянием самого компонента.

</td></tr></table>

</details>

<details>
<summary>Какие основные идеи Redux?</summary><br>
<table><tr><td>

**Короткий ответ**

State хранится централизованно, изменения описываются actions, а reducers вычисляют следующий state предсказуемо.
Однонаправленный поток облегчает tracing и replay. Side effects выносят за пределы reducers.

**Полный ответ**

В основе Redux однонаправленный поток: UI или другой источник отправляет событие, dispatch проводит его через middleware
к корневому reducer, затем подписчики получают уведомление и читают обновленное состояние. Несколько slice reducers
могут независимо обработать один action.

```js
import {combineReducers, createStore} from 'redux';

const reducer = combineReducers({
  session: (state = {userId: 7}, action) => (action.type === 'session/ended' ? {userId: null} : state),
  selection: (state = {ids: [1, 2]}, action) => (action.type === 'session/ended' ? {ids: []} : state),
});

const store = createStore(reducer);
store.dispatch({type: 'session/ended'});
console.log(store.getState()); // {session: {userId: null}, selection: {ids: []}}
```

Здесь один факт об окончании сессии обновляет обе части state в одном dispatch без последовательности зависимых
setter-ов. Пример использует базовый API Redux для демонстрации механизма; в прикладном коде предпочтительнее
`configureStore`.

Воспроизводимость требует детерминированных reducers и подходящих для сериализации данных. Replay state не должен
автоматически повторять реальные платежи или HTTP-запросы: история действий для отладки не является надежным аудитом
внешних операций.

</td></tr></table>

</details>

<details>
<summary>Что такое store?</summary><br>
<table><tr><td>

**Короткий ответ**

Store хранит текущее state tree, принимает actions через dispatch и уведомляет subscribers. Он также объединяет reducers
и middleware. Store не обязан содержать все локальное UI-состояние приложения.

**Полный ответ**

Store предоставляет `getState()`, `dispatch(action)` и `subscribe(listener)`. Для обычного синхронного action базовый
Redux завершает вызов reducer до возврата из dispatch. Listener получает уведомление после dispatch и при необходимости
сравнивает выбранную часть state.

```js
import {configureStore} from '@reduxjs/toolkit';

const store = configureStore({
  reducer: (state = 0, action) => (action.type === 'increment' ? state + 1 : state),
});
const observed = [];
const unsubscribe = store.subscribe(() => observed.push(store.getState()));

store.dispatch({type: 'increment'});
store.dispatch({type: 'unknown'});
unsubscribe();
store.dispatch({type: 'increment'});

console.log(observed); // [1, 1]
console.log(store.getState()); // 2
```

Подписка сама по себе не означает, что значение изменилось: неизвестный action тоже вызывает обычное уведомление.
UI-библиотеки используют selectors и сравнение результатов, чтобы не обновлять весь экран на каждый dispatch. Middleware
может расширить семантику dispatch, например принимать async thunk.

В приложении обычно один store на независимый экземпляр приложения. На SSR нельзя бездумно использовать глобальный
singleton для разных пользователей: отдельный store для запроса помогает не смешивать данные сессий.

</td></tr></table>

</details>

<details>
<summary>Что такое action?</summary><br>
<table><tr><td>

**Короткий ответ**

Action — обычный объект, описывающий произошедшее событие, обычно с полем type и payload. Хорошее имя отражает domain
event, а не инструкцию изменения каждого поля. Actions должны быть сериализуемыми, если важны DevTools и persistence.

**Полный ответ**

Action — сообщение о факте или намерении, переданное через dispatch. Поле `type` идентифицирует событие, `payload`
содержит данные для обработки, а дополнительные поля допускают метаданные. В Redux 5 тип обычного action должен быть
строкой.

```js
import {createAction} from '@reduxjs/toolkit';

const orderApproved = createAction('orders/approved', (id, approvedAt) => ({
  payload: {id, approvedAt},
}));

console.log(orderApproved('order-42', '2026-01-01T10:00:00Z'));
// {type: 'orders/approved', payload: {id: 'order-42', approvedAt: '2026-01-01T10:00:00Z'}}
```

Тип отражает доменное событие, а время передается как явное значение. Его удобно использовать в нескольких reducers и
независимо воспроизвести на тесте. Строковый timestamp легче сериализовать, чем объект Date; созданное значение
относится к моменту события, а не моменту replay.

Не нужно превращать каждое внутреннее присваивание в глобальный action. В store полезно фиксировать значимые для общего
состояния переходы. Для действий, обрабатываемых middleware и не доходящих до reducers (например, thunk-функций),
имеются отдельные правила сериализации.

</td></tr></table>

</details>

<details>
<summary>Что такое reducer?</summary><br>
<table><tr><td>

**Короткий ответ**

Reducer — функция (state, action) => nextState. Она обрабатывает известные actions и возвращает прежний state для
остальных. Reducer не выполняет HTTP, timers и случайные вычисления.

**Полный ответ**

Reducer преобразует предыдущее состояние на основе action, не выполняя побочных эффектов. Начальное значение необходимо
на первом вызове с `undefined`, а для необработанного события следует возвращать существующее состояние.

```js
function counterReducer(state = {count: 0}, action) {
  switch (action.type) {
    case 'increment':
      return {...state, count: state.count + 1};
    case 'reset':
      return state.count === 0 ? state : {...state, count: 0};
    default:
      return state;
  }
}
```

Незнакомый action может предназначаться другому slice. Если всегда возвращать новую копию или сбрасывать состояние в
`default`, соседнее событие начнет менять счетчик либо порождать лишние обновления subscribers.

Reducer удобно проверять без браузера, store и сети: взять исходный объект, передать событие, проверить значение
результата и неизменность старого объекта. При `combineReducers` возврат `undefined` недопустим: даже при неизвестном
action часть состояния должна остаться определенной.

</td></tr></table>

</details>

<details>
<summary>Почему reducer должен быть чистой функцией?</summary><br>
<table><tr><td>

**Короткий ответ**

Одинаковые входы должны давать одинаковый результат без внешних side effects. Это делает обновления тестируемыми,
поддерживает replay и time-travel debugging. I/O выполняет middleware или отдельный orchestration layer.

**Полный ответ**

Чистота reducer означает, что результат определяется его аргументами, входной state не меняется, а функция не производит
внешних действий. Поэтому повтор того же события из одинакового состояния дает тот же результат.

```js
function approveOrder(state, action) {
  if (action.type !== 'orders/approved') return state;

  return {...state, status: 'approved', approvedAt: action.payload.approvedAt};
}
```

Дата приходит из action, поэтому два вызова с одинаковыми данными дадут одинаковый timestamp. Вызов `Date.now()` внутри
reducer сделал бы результат зависимым от момента выполнения, а HTTP-запрос — от внешней системы. Передавать результат
API через action позволяет отдельно тестировать переход состояния и обработку сетевой ошибки.

Важно различать чистоту и иммутабельный синтаксис: `createSlice` может выглядеть как мутация, но Immer применяет ее к
временному draft. Мутация входного объекта в обычном reducer нарушает чистоту, даже если итоговые поля кажутся
правильными.

</td></tr></table>

</details>

<details>
<summary>Что такое immutable update?</summary><br>
<table><tr><td>

**Короткий ответ**

Это создание нового объекта для изменившейся ветки вместо мутации существующего state. Ссылочное сравнение позволяет
быстро определить изменения. Redux Toolkit использует Immer, поэтому внутри reducer можно писать mutation-like syntax с
immutable результатом.

**Полный ответ**

Иммутабельное обновление меняет ссылку каждой измененной ветки, сохраняя остальные ссылки. При вложенных объектах
поверхностная копия только корневого state недостаточна: изменение вложенного поля испортит старый снимок.

```js
import {createSlice} from '@reduxjs/toolkit';

const inventory = createSlice({
  name: 'inventory',
  initialState: {
    items: [
      {id: 1, stock: 3},
      {id: 2, stock: 4},
    ],
  },
  reducers: {
    sold(state, action) {
      const item = state.items.find((item) => item.id === action.payload);
      if (item && item.stock > 0) item.stock--;
    },
  },
});
```

После продажи первого товара новый state и массив имеют новые ссылки, первый товар обновлен, второй остался тем же
объектом. Ни исходные данные, ни история предыдущих снимков не изменились; это позволяет selectors и компонентам делать
дешевые сравнения.

Внутри case reducer RTK можно изменить draft или вернуть другое значение, но не нужно делать оба действия одновременно.
Особая ловушка — стрелочная функция `state => state.items.push(item)`: она неявно возвращает число и одновременно
мутирует draft. Используйте тело с фигурными скобками, если результат `push` не является новым состоянием.

</td></tr></table>

</details>

<details>
<summary>Что такое selector?</summary><br>
<table><tr><td>

**Короткий ответ**

Selector читает или вычисляет данные из store. Memoized selector не пересчитывает результат, пока его входные ссылки не
изменились. Сложную derivation logic лучше держать в selectors, а не компонентах.

**Полный ответ**

Selector инкапсулирует чтение state либо вычисляет производное значение. Базовый selector может просто вернуть поле. Для
дорогого вычисления или нового массива полезна memoization с `createSelector`, чтобы сохранить результат при неизменных
входных данных.

```js
import {createSelector} from '@reduxjs/toolkit';

const selectAvailable = createSelector([(state) => state.products], (products) =>
  products.filter((product) => product.stock > 0),
);

const products = [
  {id: 1, stock: 2},
  {id: 2, stock: 0},
];
const first = selectAvailable({products, theme: 'light'});
const second = selectAvailable({products, theme: 'dark'});
console.log(first === second); // true
```

Изменение темы не требует заново фильтровать товары. При новой ссылке на массив после обновления запасов selector
пересчитает результат. При прямой мутации старого массива кеш может вернуть устаревшие данные: memoization зависит от
стабильности и иммутабельности входов.

Не нужно хранить `availableProducts` дублирующим полем state, если оно полностью вычисляется из products. Простой доступ
к полю не обязан быть memoized: кеш полезен, когда он устраняет реальную работу или ненужное создание ссылок.

</td></tr></table>

</details>

<details>
<summary>Что такое middleware?</summary><br>
<table><tr><td>

**Короткий ответ**

Middleware перехватывает dispatch между caller и reducer. Оно используется для async flows, logging, analytics и
обработки ошибок. Middleware не должно скрывать критичную бизнес-логику без наблюдаемых actions.

**Полный ответ**

Middleware оборачивает dispatch: получает `getState` и `dispatch`, функцию `next` и текущий action. Может выполнять
работу до и после следующего звена либо обработать специальный action самостоятельно. В Redux Toolkit пользовательское
middleware добавляют к существующим стандартным, а не заменяют их без причины.

```js
import {configureStore} from '@reduxjs/toolkit';

const trace = [];
const audit =
  ({getState}) =>
  (next) =>
  (action) => {
    const before = getState();
    const result = next(action);
    trace.push({type: action.type, before, after: getState()});
    return result;
  };

const store = configureStore({
  reducer: (state = 0, action) => (action.type === 'add' ? state + 1 : state),
  middleware: (defaults) => defaults().concat(audit),
});
store.dispatch({type: 'add'});
console.log(trace); // [{type: 'add', before: 0, after: 1}]
```

Результат `next(action)` стоит возвращать: middleware ниже может предоставить promise или другой контракт. Повторно
вызвать `dispatch(action)` вместо `next(action)` означает запустить цепочку с начала; без условия это способно привести
к рекурсии.

Это пример локальной диагностики, не production-аудит: реальные логи следует ограничивать по размеру и очищать от
токенов, персональных данных и больших payload.

</td></tr></table>

</details>

<details>
<summary>Что такое side effects в Redux?</summary><br>
<table><tr><td>

**Короткий ответ**

Это HTTP, storage, timers, navigation, случайность и любое взаимодействие вне чистого reducer. Их реализуют thunk, saga,
observable middleware или listener middleware. Результат обычно возвращается в store новым action.

**Полный ответ**

Side effects — взаимодействия с миром вне вычисления state. Их организуют через middleware или async orchestration:
например, RTK Query для server cache, thunk для разовой операции и listener middleware для реакции на события. Reducer
получает уже описанные результаты этих действий.

```js
import {configureStore, createAsyncThunk, createSlice} from '@reduxjs/toolkit';

const loadUser = createAsyncThunk('user/load', (id, {signal, extra}) => extra.getUser(id, signal));

const user = createSlice({
  name: 'user',
  initialState: {value: null, requestId: null, status: 'idle'},
  reducers: {},
  extraReducers: (builder) =>
    builder
      .addCase(loadUser.pending, (state, action) => {
        state.status = 'loading';
        state.requestId = action.meta.requestId;
      })
      .addCase(loadUser.fulfilled, (state, action) => {
        if (state.requestId !== action.meta.requestId) return;
        state.value = action.payload;
        state.status = 'success';
        state.requestId = null;
      })
      .addCase(loadUser.rejected, (state, action) => {
        if (state.requestId !== action.meta.requestId) return;
        state.status = action.meta.aborted ? 'idle' : 'error';
        state.requestId = null;
      }),
});

function makeUserStore(api) {
  return configureStore({
    reducer: user.reducer,
    middleware: (defaults) => defaults({thunk: {extraArgument: api}}),
  });
}
```

Зависимость `api.getUser(id, signal)` передается снаружи и может выполнить fetch или вернуть тестовый promise. RTK
создает lifecycle actions с ID запроса. Если запрос B стартовал позже A и завершился раньше, ответ A больше не
перезапишет выбранного пользователя. Старый запрос можно дополнительно отменить через `dispatch(loadUser(id)).abort()`;
реализация API должна учитывать signal, чтобы действительно прекратить I/O.

Promise dispatch async thunk по умолчанию разрешается итоговым action, даже при rejected. Вызывающему коду, которому
важно обработать ошибку через try/catch, нужен `await dispatch(loadUser(id)).unwrap()`. Для нескольких независимых
пользователей статусы и requestId лучше разделить по ключу, а не использовать один глобальный слот.

</td></tr></table>

</details>

<details>
<summary>Какие плюсы Redux?</summary><br>
<table><tr><td>

**Короткий ответ**

Явный поток данных, хорошие DevTools, предсказуемые updates, testability и удобная диагностика сложных сценариев.
Центральный event log полезен большим командам. Экосистема предлагает устойчивые patterns для normalized data.

**Полный ответ**

Сильная сторона Redux — явные переходы состояния, которые можно независимо тестировать и сопоставлять с
пользовательскими событиями. DevTools помогают найти конкретный action, после которого state стал неожиданным, а
selectors дают единый способ чтения доменных данных.

Например, в корзине итоговая цена зависит от позиций, скидок и валюты. Вместо трех независимых копий суммы в разных
компонентах reducers обновляют исходные данные, а selector вычисляет итог. При ошибке можно воспроизвести
последовательность «добавил товар → применил скидку → удалил товар» и проверить расчет, не поднимая весь UI.

При этом Redux не гарантирует корректность модели: неправильно спроектированный reducer или action с неоднозначным
смыслом остаются ошибками. DevTools также не заменяют серверный аудит изменений, а история состояния может включать
чувствительные данные. Ее использование и экспорт должны соответствовать требованиям приложения.

На интервью полезно объяснить, какую проблему решают эти возможности, а не перечислять Redux как обязательный выбор
каждого проекта.

</td></tr></table>

</details>

<details>
<summary>Какие минусы Redux?</summary><br>
<table><tr><td>

**Короткий ответ**

Дополнительные actions, reducers, selectors и async conventions увеличивают объем кода и порог входа. Глобальный store
легко перегрузить локальным state. Плохая granularity вызывает лишние updates и связанность features.

**Полный ответ**

Redux добавляет слой действий, reducers, selectors и правил для async операций. Даже Toolkit не убирает необходимость
определить владельца состояния, границы features и смысл событий.

Конкретный пример из интерфейса: если root selector возвращает весь state, изменение несвязанного фильтра может
заставить подписанный компонент реагировать на весь новый объект. Вместо этого выбирают нужное поле или memoized
selector. Если ввод каждого символа локального черновика становится глобальным событием, получают лишний шум истории и
сильную связанность компонентов.

Другой риск — неограниченный рост store при накоплении всех ответов сервера и временных данных. Query/cache слой решает
freshness, eviction и дедупликацию; вручную поддерживать эти свойства значительно дороже простого reducer. Store с
требованиями persistence также требует продумать миграции схемы и очистку состояния после выхода пользователя.

Оценивать стоимость нужно по конкретным метрикам: количество связанных компонентов, сложность переходов, объем
состояния, профилирование UI и время отладки, а не только по количеству файлов.

</td></tr></table>

</details>

<details>
<summary>Когда Redux оправдан?</summary><br>
<table><tr><td>

**Короткий ответ**

Когда много удаленных компонентов используют общее сложное состояние, важны audit/debugging и несколько команд меняют
одни domain entities. Он полезен для долгоживущих async workflows и normalized caches. Решение должно окупать
инфраструктуру.

**Полный ответ**

Redux оправдан, когда действительно нужна общая доменная модель и предсказуемая обработка событий, затрагивающих
несколько независимых частей приложения. Например, в редакторе заказа итог, список позиций, панель подтверждения и
история операций зависят от одной модели корзины; добавление и удаление позиций должны одинаково восприниматься всеми
экранами.

Если такие события пересекают несколько features, общий store и один набор reducers упрощают тестирование инвариантов.
Нормализованные сущности через `createEntityAdapter` помогают обновлять позицию по идентификатору без изменения ее
дублирующих копий. Для долгой операции можно описать переходы pending/success/error и защититься от устаревшего ответа
по requestId.

Размер приложения сам по себе не аргумент. Большой сайт с независимыми страницами и server state может быть проще на
query cache + локальном состоянии, тогда как небольшой редактор с Undo/Redo и сложными переходами выиграет от
централизованной модели. Выбор обосновывают характером состояния и реальной сложностью совместных изменений, а не числом
разработчиков или компонентов.

</td></tr></table>

</details>

<details>
<summary>Когда Redux будет лишним усложнением?</summary><br>
<table><tr><td>

**Короткий ответ**

Для формы, раскрытия панели или данных одного feature часто достаточно component state или query cache. Если actions
лишь дублируют простые setters, архитектура не дает пользы. Начинать лучше с colocated state.

**Полный ответ**

Redux не нужен для данных, которые принадлежат конкретному компоненту, уже имеют надежного владельца или вычисляются из
существующего состояния. У раскрытого меню владелец — меню, у поискового запроса, который нужно копировать ссылкой,
часто URL, у загрузки списка с кешем — query layer.

Например, в форме создания заказа черновые значения, touched и локальные ошибки валидации разумно хранить в form layer.
После успешного submit обновляется общее состояние заказов или инвалидируется кеш. Если форма должна пережить навигацию
между страницами, меняется требование к lifetime: сначала можно поднять state в feature scope, не обязательно сразу
переносить его во все приложение.

Практическое правило: если action только переименовывает локальный setter, а общий store не дает полезного владения,
истории или координации, лишний слой усложняет тесты и делает данные доступными дольше, чем нужно. Но если появятся
совместное редактирование, восстановление черновика или независимые потребители, можно выделить общий state позже,
сохранив понятные границы.

</td></tr></table>

</details>

### MobX

<details>
<summary>Что такое MobX?</summary><br>
<table><tr><td>

**Короткий ответ**

MobX — реактивная библиотека, которая отслеживает чтения observable state и автоматически обновляет зависящие
computations и views. Код часто выглядит как обычные объекты и методы. Связи формируются динамически во время
выполнения.

**Полный ответ**

MobX — реактивная библиотека, которая отслеживает чтения observable state и автоматически обновляет зависящие
computations и views. Код часто выглядит как обычные объекты и методы. Связи формируются динамически во время
выполнения.

</td></tr></table>

</details>

<details>
<summary>Что такое observable state?</summary><br>
<table><tr><td>

**Короткий ответ**

Это состояние, чтения и изменения которого отслеживает MobX. Когда observable меняется, зависимые computed values и
reactions инвалидируются. Изменения обычно группируют в actions.

**Полный ответ**

Это состояние, чтения и изменения которого отслеживает MobX. Когда observable меняется, зависимые computed values и
reactions инвалидируются. Изменения обычно группируют в actions.

</td></tr></table>

</details>

<details>
<summary>Что такое computed value?</summary><br>
<table><tr><td>

**Короткий ответ**

Computed — производное значение из observables. MobX кеширует его и пересчитывает при изменении реально прочитанных
dependencies. Computed должен быть чистым и не выполнять I/O.

**Полный ответ**

Computed — производное значение из observables. MobX кеширует его и пересчитывает при изменении реально прочитанных
dependencies. Computed должен быть чистым и не выполнять I/O.

</td></tr></table>

</details>

<details>
<summary>Что такое reaction?</summary><br>
<table><tr><td>

**Короткий ответ**

Reaction запускает side effect при изменении наблюдаемого выражения. Его используют для persistence, analytics или
интеграции с внешним API. Reaction нужно уничтожать, когда заканчивается lifetime владельца.

**Полный ответ**

Reaction запускает side effect при изменении наблюдаемого выражения. Его используют для persistence, analytics или
интеграции с внешним API. Reaction нужно уничтожать, когда заканчивается lifetime владельца.

</td></tr></table>

</details>

<details>
<summary>Какие плюсы MobX?</summary><br>
<table><tr><td>

**Короткий ответ**

Меньше boilerplate, естественная объектная модель и точные updates по фактически прочитанным dependencies. Удобен для
богатых domain models и сложных производных значений. Быстро внедряется в локальные features.

**Полный ответ**

Меньше boilerplate, естественная объектная модель и точные updates по фактически прочитанным dependencies. Удобен для
богатых domain models и сложных производных значений. Быстро внедряется в локальные features.

</td></tr></table>

</details>

<details>
<summary>Какие минусы MobX?</summary><br>
<table><tr><td>

**Короткий ответ**

Динамический dependency graph и скрытая реактивность могут усложнить tracing. Легко создать side effects с неочевидным
lifecycle или чрезмерно mutable shared model. Нужны соглашения о actions, ownership и disposal.

**Полный ответ**

Динамический dependency graph и скрытая реактивность могут усложнить tracing. Легко создать side effects с неочевидным
lifecycle или чрезмерно mutable shared model. Нужны соглашения о actions, ownership и disposal.

</td></tr></table>

</details>

<details>
<summary>Чем MobX отличается от Redux?</summary><br>
<table><tr><td>

**Короткий ответ**

Redux делает события и переходы состояния явными через actions/reducers. MobX больше опирается на observable graph и
автоматические reactions, поэтому бывает лаконичнее. При неаккуратном дизайне поток изменений сложнее проследить.

**Полный ответ**

Redux делает события и переходы состояния явными через actions/reducers. MobX больше опирается на observable graph и
автоматические reactions, поэтому бывает лаконичнее. При неаккуратном дизайне поток изменений сложнее проследить.

</td></tr></table>

</details>

<details>
<summary>Когда MobX может быть удобнее Redux?</summary><br>
<table><tr><td>

**Короткий ответ**

Когда важна лаконичная модель объектов, много computed dependencies и команда принимает runtime-реактивность. Redux
удобнее, если нужен строгий event log и максимально явный flow. Выбор зависит от требований к debugging и культуре
команды.

**Полный ответ**

Когда важна лаконичная модель объектов, много computed dependencies и команда принимает runtime-реактивность. Redux
удобнее, если нужен строгий event log и максимально явный flow. Выбор зависит от требований к debugging и культуре
команды.

</td></tr></table>

</details>

### Связь с Angular и React

Этот раздел держит framework-agnostic теорию: Redux, MobX, store, actions, reducers, selectors, side effects и
immutability. Angular-specific применение вынесено в
[Управление состоянием в Angular](../angular/index.md#управление-состоянием): signals, scoped services, RxJS store
services, NgRx/NGXS/Akita и facade pattern. React-specific применение раскрыто в
[управлении состоянием React](../react/index.md#state-management): Context, Redux Toolkit, Zustand, TanStack Query и
границы между client state и server state.
