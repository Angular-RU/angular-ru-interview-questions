---
layout: ../../layouts/Layout.astro
title: Организация кода
description: Организация frontend-кода, границы модулей, архитектурные паттерны и их реализация в React и Angular
category: Frontend
kind: questions
order: 145
---

## Организация кода

Архитектурный паттерн нужен не ради названия. Он фиксирует границы ответственности, направление зависимостей и правила
изменения приложения. Хороший выбор уменьшает связанность и делает feature проще для разработки, тестирования и
удаления. Начинать стоит с простого feature-first устройства и усложнять его, только когда это решает наблюдаемую
проблему команды.

### Границы и структура feature

<details>
<summary>Что такое feature-first структура и почему она обычно лучше папок по типу файлов?</summary><br>
<table><tr><td>

**Короткий ответ**

Feature-first группирует код по пользовательской возможности: orders, profile, checkout. Внутри feature живут его UI,
маршруты, state, API-клиент и тесты. Папки components, services, models на весь проект кажутся простыми в начале, но со
временем смешивают несвязанные домены и делают ownership неясным.

**Полный ответ**

Feature-first группирует код по пользовательской возможности: `orders`, `profile`, `checkout`. Внутри feature живут его
UI, маршруты, state, API-клиент и тесты. Папки `components`, `services`, `models` на весь проект кажутся простыми в
начале, но со временем смешивают несвязанные домены и делают ownership неясным.

Общие элементы выносят в `shared` только после появления нескольких реальных потребителей. Domain-код одной feature не
должен импортировать внутренности другой feature: для этого нужен небольшой публичный API или явный orchestration слой.

```text
src/
  features/
    orders/
      api/
      model/
      ui/
      orders.routes.ts
    profile/
  shared/
    ui/
    lib/
```

</td></tr></table>

</details>

<details>
<summary>Как разделить presentational и container components?</summary><br>
<table><tr><td>

**Короткий ответ**

Presentational component получает данные и callbacks через API, отображает UI и не знает, откуда пришли данные.
Container связывает route, use case, состояние и presentational UI. Это не жесткое правило: маленький component может
содержать оба слоя. Разделение окупается, когда UI переиспользуется, загрузка усложняется или component становится
трудно тестировать.

**Полный ответ**

Presentational component получает данные и callbacks через API, отображает UI и не знает, откуда пришли данные.
Container связывает route, use case, состояние и presentational UI. Это не жесткое правило: маленький component может
содержать оба слоя. Разделение окупается, когда UI переиспользуется, загрузка усложняется или component становится
трудно тестировать.

В React container обычно использует hook и передает props. В Angular container инжектирует facade или service, а
presentational component получает `input()` и отдает событие через `output()`.

```tsx filename="OrdersPage.tsx"
function OrdersPage() {
    const {orders, cancelOrder} = useOrders();

    return (
        <OrdersList
            orders={orders}
            onCancel={cancelOrder}
        />
    );
}
```

```ts filename="orders-list.component.ts"
@Component({
    selector: 'app-orders-list',
    template: `
        @for (order of orders(); track order.id) {
            <button
                (click)="cancel.emit(order.id)"
                type="button"
            >
                {{ order.number }}
            </button>
        }
    `,
})
export class OrdersListComponent {
    readonly orders = input.required<ReadonlyArray<Order>>();
    readonly cancel = output<string>();
}
```

```ts filename="orders-page.component.ts"
@Component({
    imports: [OrdersListComponent],
    template: `
        <app-orders-list
            [orders]="orders()"
            (cancel)="ordersFacade.cancel($event)"
        />
    `,
})
export class OrdersPageComponent {
    protected readonly ordersFacade = inject(OrdersFacade);
    protected readonly orders = this.ordersFacade.orders;
}
```

</td></tr></table>

</details>

<details>
<summary>Что означает правило dependency direction?</summary><br>
<table><tr><td>

**Короткий ответ**

Зависимости должны идти от внешних деталей к более стабильному коду: UI зависит от application use case, use case
зависит от domain-контракта, а HTTP-клиент реализует этот контракт. Тогда изменение React component, Angular template
или REST endpoint не заставляет менять business rule.

**Полный ответ**

Зависимости должны идти от внешних деталей к более стабильному коду: UI зависит от application use case, use case
зависит от domain-контракта, а HTTP-клиент реализует этот контракт. Тогда изменение React component, Angular template
или REST endpoint не заставляет менять business rule.

Практически это означает: не передавать `HttpClient`, React Query result или `ActivatedRoute` в domain-функции; DTO не
делать domain-моделью; не импортировать component из data-access слоя. Не каждой feature нужны все слои, но направление
зависимостей важно всегда.

</td></tr></table>

</details>

<details>
<summary>Что такое facade pattern во frontend и чем он отличается от state manager?</summary><br>
<table><tr><td>

**Короткий ответ**

Facade дает UI маленький API предметной области: данные для отображения и операции вроде load(), approve() или retry().
Она скрывает cache, store, HTTP и детали преобразования DTO. State manager хранит и изменяет состояние; facade может
использовать state manager, но не обязана.

**Полный ответ**

Facade дает UI маленький API предметной области: данные для отображения и операции вроде `load()`, `approve()` или
`retry()`. Она скрывает cache, store, HTTP и детали преобразования DTO. State manager хранит и изменяет состояние;
facade может использовать state manager, но не обязана.

В React эту роль часто играет custom hook. В Angular это обычно service с readonly signals или Observable API. UI не
должен вызывать `HttpClient` или dispatch произвольных actions напрямую.

```ts filename="orders.facade.ts"
@Injectable({providedIn: 'root'})
export class OrdersFacade {
    private readonly api = inject(OrdersApi);
    private readonly state = signal<OrdersState>({orders: [], status: 'idle'});

    readonly orders = computed(() => this.state().orders);
    readonly isLoading = computed(() => this.state().status === 'loading');

    async load(): Promise<void> {
        this.state.update((state) => ({...state, status: 'loading'}));

        const orders = await this.api.getAll();
        this.state.set({orders, status: 'ready'});
    }
}
```

</td></tr></table>

</details>

<details>
<summary>Как отделить DTO от domain model?</summary><br>
<table><tr><td>

**Короткий ответ**

DTO повторяет контракт транспорта и может содержать строки дат, nullable-поля или неудачные названия backend. Domain
model описывает данные, удобные и безопасные для приложения. Адаптер в data-access слое валидирует и преобразует DTO;
остальной код не зависит от формы ответа API.

**Полный ответ**

DTO повторяет контракт транспорта и может содержать строки дат, nullable-поля или неудачные названия backend. Domain
model описывает данные, удобные и безопасные для приложения. Адаптер в data-access слое валидирует и преобразует DTO;
остальной код не зависит от формы ответа API.

```ts
type OrderDto = {
    created_at: string;
    id: string;
    total_cents: number;
};

type Order = {
    createdAt: Date;
    id: string;
    total: number;
};

const toOrder = (dto: OrderDto): Order => ({
    createdAt: new Date(dto.created_at),
    id: dto.id,
    total: dto.total_cents / 100,
});
```

И React, и Angular используют такой adapter одинаково: отличие только в том, кто вызывает repository или API service.

</td></tr></table>

</details>

### Паттерны UI-композиции

<details>
<summary>Когда выбирать composition вместо множества boolean props?</summary><br>
<table><tr><td>

**Короткий ответ**

Если API component разрастается до isCompact, showHeader, hasActions, isEditable и комбинации флагов создают разные
layouts, лучше передавать части интерфейса как children, slots или отдельные components. Composition делает допустимые
комбинации видимыми в месте использования и уменьшает число неявных режимов.

**Полный ответ**

Если API component разрастается до `isCompact`, `showHeader`, `hasActions`, `isEditable` и комбинации флагов создают
разные layouts, лучше передавать части интерфейса как children, slots или отдельные components. Composition делает
допустимые комбинации видимыми в месте использования и уменьшает число неявных режимов.

React использует `children` и compound components. Angular использует content projection (`ng-content`) и directives для
маркировки проецируемых частей.

```tsx title="React"
<Dialog>
    <Dialog.Title>Удалить заказ?</Dialog.Title>
    <Dialog.Actions>
        <button type="button">Удалить</button>
    </Dialog.Actions>
</Dialog>;
```

```html title="Angular"
<app-dialog>
    <h2 dialog-title>Удалить заказ?</h2>
    <div dialog-actions><button type="button">Удалить</button></div>
</app-dialog>
```

</td></tr></table>

</details>

<details>
<summary>Что такое custom hook в React и какой его аналог в Angular?</summary><br>
<table><tr><td>

**Короткий ответ**

Custom hook повторно использует stateful логику React: например, debounce, загрузку или взаимодействие с браузерным API.
Он подчиняется rules of hooks и вызывается только из React component или другого hook.

**Полный ответ**

Custom hook повторно использует stateful логику React: например, debounce, загрузку или взаимодействие с браузерным API.
Он подчиняется rules of hooks и вызывается только из React component или другого hook.

В Angular логику обычно выносят в service, функцию, использующую `inject()` в injection context, directive или pipe.
Выбор определяется lifetime: service может быть root-, route- или component-scoped, тогда как hook живет вместе с
вызвавшим его component.

```ts title="Angular"
// Angular: component-scoped state
@Injectable()
export class SearchState {
    readonly query = signal('');
    readonly normalizedQuery = computed(() => this.query().trim().toLowerCase());
}

@Component({
    providers: [SearchState],
    template: `
        <input
            [value]="state.query()"
            (input)="setQuery($event)"
        />
    `,
})
export class SearchComponent {
    protected readonly state = inject(SearchState);

    protected setQuery(event: Event): void {
        const target = event.target;

        if (!(target instanceof HTMLInputElement)) {
            return;
        }

        this.state.query.set(target.value);
    }
}
```

В production для сложной формы лучше использовать form control; пример показывает именно scoped lifetime состояния.

</td></tr></table>

</details>

<details>
<summary>Когда нужен compound component pattern?</summary><br>
<table><tr><td>

**Короткий ответ**

Compound components делят один составной виджет на согласованные части: Tabs.List, Tabs.Panel, Select.Option. Родитель
владеет общим состоянием и accessibility-правилами, а вложенные части получают контекст. Паттерн полезен для
переиспользуемых UI primitives, но избыточен для одноразовой разметки feature.

**Полный ответ**

Compound components делят один составной виджет на согласованные части: `Tabs.List`, `Tabs.Panel`, `Select.Option`.
Родитель владеет общим состоянием и accessibility-правилами, а вложенные части получают контекст. Паттерн полезен для
переиспользуемых UI primitives, но избыточен для одноразовой разметки feature.

В React связь часто строят через Context. В Angular для этого подходят parent component, `contentChildren()`, DI по
element injector и directives. Особенно важно централизованно поддержать клавиатурную навигацию, focus и ARIA, а не
оставить это каждому consumer.

</td></tr></table>

</details>

### Слои и масштабирование

<details>
<summary>Что такое layered architecture и когда она достаточна?</summary><br>
<table><tr><td>

**Короткий ответ**

В простой layered architecture UI обращается к application/service слою, тот использует data-access, а domain содержит
типы и чистые правила. Она достаточно хороша для большинства frontend-приложений, если границы feature понятны и слои не
обходятся импортами.

**Полный ответ**

В простой layered architecture UI обращается к application/service слою, тот использует data-access, а domain содержит
типы и чистые правила. Она достаточно хороша для большинства frontend-приложений, если границы feature понятны и слои не
обходятся импортами.

```text
orders/
  ui/             # components и templates
  application/    # facade, use cases, orchestration
  domain/         # types, policies, pure functions
  data-access/    # HTTP, cache, DTO adapters
```

Не нужно создавать пустые папки и интерфейсы для каждого маленького component. Слой появляется, когда в нем появляется
самостоятельная ответственность.

</td></tr></table>

</details>

<details>
<summary>Что такое clean architecture во frontend и какой ее trade-off?</summary><br>
<table><tr><td>

**Короткий ответ**

Clean architecture отделяет domain и use cases от фреймворка, UI и инфраструктуры. Например, use case placeOrder зависит
от OrdersRepository, а Angular service или React API client реализует его через HTTP. Это упрощает тесты и замену
интеграций, когда правила действительно сложны и долгоживущи.

**Полный ответ**

Clean architecture отделяет domain и use cases от фреймворка, UI и инфраструктуры. Например, use case `placeOrder`
зависит от `OrdersRepository`, а Angular service или React API client реализует его через HTTP. Это упрощает тесты и
замену интеграций, когда правила действительно сложны и долгоживущи.

Trade-off — дополнительные interfaces, adapters и переходы между моделями. Для CRUD-экрана с небольшой логикой это может
скрыть простое действие за несколькими файлами. Правильный подход: оставить pure business rules независимыми, но вводить
полный набор портов и adapters только при реальной выгоде.

</td></tr></table>

</details>

<details>
<summary>Как организовать server state и client state в React и Angular?</summary><br>
<table><tr><td>

**Короткий ответ**

Server state принадлежит backend и требует cache, invalidation, retry и работы со stale-данными. В React для него часто
используют TanStack Query; локальный UI state оставляют в useState, reducer или небольшом store. В Angular server state
можно держать в service с resource или RxJS/query layer, а локальный UI state — в signal() рядом с component.

**Полный ответ**

Server state принадлежит backend и требует cache, invalidation, retry и работы со stale-данными. В React для него часто
используют TanStack Query; локальный UI state оставляют в `useState`, reducer или небольшом store. В Angular server
state можно держать в service с `resource` или RxJS/query layer, а локальный UI state — в `signal()` рядом с component.

Не смешивайте эти роли в одном глобальном store без причины. Фильтр, который должен переживать ссылку, принадлежит URL;
черновик формы — form layer; данные заказа — cache/repository; открытая панель — локальному UI.

</td></tr></table>

</details>

<details>
<summary>Когда оправданы micro frontends?</summary><br>
<table><tr><td>

**Короткий ответ**

Micro frontends оправданы при независимых командах, релизных циклах и доменах, когда организационная граница важнее
стоимости интеграции. Они не являются способом автоматически разделить большой monolith: добавляют versioning,
наблюдаемость, design system, routing, shared auth, performance budget и контракт между host и remote.

**Полный ответ**

Micro frontends оправданы при независимых командах, релизных циклах и доменах, когда организационная граница важнее
стоимости интеграции. Они не являются способом автоматически разделить большой monolith: добавляют versioning,
наблюдаемость, design system, routing, shared auth, performance budget и контракт между host и remote.

Angular и React можно объединить через host, Web Components, Module Federation или другой runtime/build-time механизм.
Но данные лучше передавать через узкий versioned contract, а не через общий mutable global store. Если команды выпускают
продукт вместе, обычно дешевле остаться в modular monolith с feature boundaries.

Основные варианты интеграции из исходного материала:

| Вариант     | Пример                                  | Главный trade-off                                        |
| ----------- | --------------------------------------- | -------------------------------------------------------- |
| Build time  | versioned NPM package `@company/header` | простой runtime, но общий release cycle                  |
| Runtime     | Module Federation remote                | независимый deploy, но versioning и runtime failures     |
| Server side | ESI/server composition                  | мало client orchestration, но сложнее infrastructure     |
| Iframe      | isolated legacy widget                  | сильная изоляция, но сложные UX, routing и communication |

```html
<esi:include src="https://header.example.com/header" />
<iframe
    src="https://legacy.example.com/widget"
    title="Legacy widget"
></iframe>
```

</td></tr></table>

</details>

### Выбор паттерна

<details>
<summary>Как аргументировать архитектурный выбор на интервью?</summary><br>
<table><tr><td>

**Короткий ответ**

Начните с контекста: размер команды, число feature, сложность domain-правил, независимость релизов, требования к SSR,
кешу и тестированию. Затем назовите простое решение и критерии роста.

**Полный ответ**

Начните с контекста: размер команды, число feature, сложность domain-правил, независимость релизов, требования к SSR,
кешу и тестированию. Затем назовите простое решение и критерии роста.

Например: «Для нового Angular feature я начну с route-level feature folder, presentational components и facade service с
signals. DTO останутся в data-access. Если появятся сложные async streams, добавлю RxJS; если нескольким командам
понадобятся единые transitions, selectors и DevTools, рассмотрю NgRx. Для React аналогично: feature folder, custom hook
как facade и query layer для server state, без глобального store до появления shared client state».

Такой ответ показывает, что паттерн выбран под ограничения, а не скопирован из другого проекта.

</td></tr></table>

</details>

### Полный каталог из исходного gist

Ниже собраны все оставшиеся паттерны и примеры из исходного материала. Примеры на React дополнены реализацией или
практическим эквивалентом для Angular.

#### Component-Based Architecture

<details>
<summary>Что такое Atomic Design?</summary><br>
<table><tr><td>

**Короткий ответ**

Atomic Design делит design system на atoms (Button, Input), molecules (SearchField), organisms (Header), templates и
pages. Паттерн удобен для общего языка дизайнеров и разработчиков, но категории не должны влиять на domain boundaries:
ProductCard может быть organism в design system и одновременно частью feature catalog.

**Полный ответ**

Atomic Design делит design system на atoms (`Button`, `Input`), molecules (`SearchField`), organisms (`Header`),
templates и pages. Паттерн удобен для общего языка дизайнеров и разработчиков, но категории не должны влиять на domain
boundaries: `ProductCard` может быть organism в design system и одновременно частью feature `catalog`.

```text
shared/ui/
  button/            # atom
  search-field/      # molecule
  header/            # organism
features/catalog/
  product-page/      # page с реальными данными
```

В React и Angular иерархия одинакова. В Angular atoms обычно являются components, directives или pipes; templates и
pages часто соответствуют routed components.

</td></tr></table>
</details>

#### State Management Patterns

<details>
<summary>Как устроены Flux и Redux?</summary><br>
<table><tr><td>

**Короткий ответ**

Flux задает однонаправленный цикл: пользовательское событие создает action, dispatcher передает его store, store
вычисляет новое состояние, view отображает результат. Redux сводит идею к одному store, readonly state и чистым
reducers.

**Полный ответ**

Flux задает однонаправленный цикл: пользовательское событие создает action, dispatcher передает его store, store
вычисляет новое состояние, view отображает результат. Redux сводит идею к одному store, readonly state и чистым
reducers.

```ts
type CounterAction = {readonly type: 'increment'} | {readonly type: 'decrement'};

function counterReducer(state: number, action: CounterAction): number {
    switch (action.type) {
        case 'increment':
            return state + 1;
        case 'decrement':
            return state - 1;
    }
}
```

React обычно подключает Redux Toolkit через `useSelector()` и `useDispatch()`. В Angular тот же поток дает NgRx:
component выбирает данные selector-ом и отправляет event через `store.dispatch()`. Для небольшого feature достаточно
service с readonly signal и явными methods.

```ts title="Angular"
@Injectable({providedIn: 'root'})
export class CounterStore {
    private readonly countState = signal(0);
    readonly count = this.countState.asReadonly();

    increment(): void {
        this.countState.update((count) => count + 1);
    }
}
```

</td></tr></table>
</details>

<details>
<summary>Чем React Context + Hooks отличается от Angular DI + signals?</summary><br>
<table><tr><td>

**Короткий ответ**

В React provider передает значение через component tree, а custom hook инкапсулирует чтение context и проверку наличия
provider. В Angular эту задачу решают DI hierarchy и service. Provider на component или route дает scoped instance, а
providedIn: 'root' — application-wide instance.

**Полный ответ**

В React provider передает значение через component tree, а custom hook инкапсулирует чтение context и проверку наличия
provider. В Angular эту задачу решают DI hierarchy и service. Provider на component или route дает scoped instance, а
`providedIn: 'root'` — application-wide instance.

```tsx title="React"
const ThemeContext = createContext<ThemeContextValue | null>(null);

function ThemeProvider({children}: PropsWithChildren) {
    const [theme, setTheme] = useState<Theme>('light');
    const toggle = () => setTheme((value) => (value === 'light' ? 'dark' : 'light'));

    return <ThemeContext value={{theme, toggle}}>{children}</ThemeContext>;
}
```

```ts title="Angular"
@Injectable()
export class ThemeState {
    private readonly themeState = signal<'light' | 'dark'>('light');
    readonly theme = this.themeState.asReadonly();

    toggle(): void {
        this.themeState.update((theme) => (theme === 'light' ? 'dark' : 'light'));
    }
}

export const appRoutes: Routes = [
    {
        path: '',
        providers: [ThemeState],
        loadComponent: async () => (await import('./shell')).Shell,
    },
];
```

Context удобен для редко меняющихся cross-cutting values. Часто меняющийся server state лучше отдавать query/cache
layer, чтобы не провоцировать широкие rerenders.

</td></tr></table>
</details>

<details>
<summary>Как реализовать state machine без набора противоречивых flags?</summary><br>
<table><tr><td>

**Короткий ответ**

Состояние описывают discriminated union, а переходы — явной функцией. XState полезен для nested и parallel states,
guards, actors и визуализации; для небольшого flow достаточно TypeScript reducer.

**Полный ответ**

Состояние описывают discriminated union, а переходы — явной функцией. XState полезен для nested и parallel states,
guards, actors и визуализации; для небольшого flow достаточно TypeScript reducer.

```ts
type FetchState<T> =
    | {readonly status: 'idle'}
    | {readonly status: 'loading'}
    | {readonly status: 'success'; readonly data: T}
    | {readonly status: 'error'; readonly message: string};

type FetchEvent<T> =
    | {readonly type: 'fetch'}
    | {readonly type: 'resolve'; readonly data: T}
    | {readonly type: 'reject'; readonly message: string};
```

Такая модель одинаково используется в React reducer и Angular signal store и не позволяет одновременно получить
`isLoading: true` и `hasError: true`.

</td></tr></table>
</details>

#### Design Patterns

<details>
<summary>Как Observer pattern проявляется в React и Angular?</summary><br>
<table><tr><td>

**Короткий ответ**

Observer подписывает потребителей на изменения source. DOM events, RxJS Observable, store subscriptions и signals —
разные реализации этой идеи. Вручную писать mutable массив observers обычно не нужно: важны teardown и lifetime.

**Полный ответ**

Observer подписывает потребителей на изменения source. DOM events, RxJS Observable, store subscriptions и signals —
разные реализации этой идеи. Вручную писать mutable массив observers обычно не нужно: важны teardown и lifetime.

```ts title="Angular"
const searchResults$ = queryControl.valueChanges.pipe(
    debounceTime(250),
    distinctUntilChanged(),
    switchMap((query) => searchApi.search(query)),
);
```

В Angular template может читать поток через `async` pipe или signal через `toSignal()`. В React внешние stores безопасно
подключаются через `useSyncExternalStore()`.

</td></tr></table>
</details>

<details>
<summary>Когда нужен Factory pattern?</summary><br>
<table><tr><td>

**Короткий ответ**

Factory централизует выбор реализации по type или configuration. В React это может быть mapping типа поля на component;
в Angular — mapping на dynamic component type или DI factory provider. Большой switch стоит заменить registry, если
варианты добавляют независимые модули.

**Полный ответ**

Factory централизует выбор реализации по type или configuration. В React это может быть mapping типа поля на component;
в Angular — mapping на dynamic component type или DI factory provider. Большой `switch` стоит заменить registry, если
варианты добавляют независимые модули.

```ts title="Angular"
type FieldKind = 'email' | 'password' | 'select';

const fieldByKind = {
    email: EmailField,
    password: PasswordField,
    select: SelectField,
} satisfies Record<FieldKind, Type<unknown>>;

function getFieldComponent(kind: FieldKind): Type<unknown> {
    return fieldByKind[kind];
}
```

</td></tr></table>
</details>

<details>
<summary>Почему Singleton лучше получать через dependency injection?</summary><br>
<table><tr><td>

**Короткий ответ**

Ручной getInstance() создает скрытый global state и усложняет тесты. В React singleton module допустим для stateless API
client, но зависимости проще передавать через provider. В Angular lifecycle singleton-а контролирует injector.

**Полный ответ**

Ручной `getInstance()` создает скрытый global state и усложняет тесты. В React singleton module допустим для stateless
API client, но зависимости проще передавать через provider. В Angular lifecycle singleton-а контролирует injector.

```ts title="Angular"
@Injectable({providedIn: 'root'})
export class ApiClient {
    private readonly http = inject(HttpClient);

    getUsers(): Observable<ReadonlyArray<User>> {
        return this.http.get<ReadonlyArray<User>>('/api/users');
    }
}
```

`providedIn: 'root'` создает один instance в root environment injector. Route или component provider намеренно создает
отдельный scoped instance, поэтому «singleton» всегда относится к конкретному injector.

</td></tr></table>
</details>

<details>
<summary>Что дает Module pattern в современном TypeScript?</summary><br>
<table><tr><td>

**Короткий ответ**

Исторически IIFE скрывал mutable variables в closure и возвращал public API. ES modules дают encapsulation напрямую:
неэкспортированные значения остаются private для файла.

**Полный ответ**

Исторически IIFE скрывал mutable variables в closure и возвращал public API. ES modules дают encapsulation напрямую:
неэкспортированные значения остаются private для файла.

```ts
let result = 0;
const history: string[] = [];

export function add(value: number): number {
    result += value;
    history.push(`add ${value}`);
    return result;
}

export function getHistory(): ReadonlyArray<string> {
    return [...history];
}
```

Для user-specific или test-specific state module singleton опасен. В Angular такое состояние лучше держать в service с
подходящим provider scope, в React — в component/provider state.

</td></tr></table>
</details>

#### Architectural Styles

<details>
<summary>Чем MVC и MVVM полезны для понимания современного frontend?</summary><br>
<table><tr><td>

**Короткий ответ**

MVC отделяет Model, View и Controller. MVVM добавляет ViewModel — подготовленное для binding состояние и команды view.
Современные React и Angular приложения редко реализуют эти паттерны буквально, но идея границ остается полезной.

**Полный ответ**

MVC отделяет Model, View и Controller. MVVM добавляет ViewModel — подготовленное для binding состояние и команды view.
Современные React и Angular приложения редко реализуют эти паттерны буквально, но идея границ остается полезной.

```ts
type UserViewModel = {
    readonly displayName: string;
    readonly canEdit: boolean;
};

const toUserViewModel = (user: User, permissions: Permissions): UserViewModel => ({
    displayName: user.name.toUpperCase(),
    canEdit: permissions.includes('user:edit'),
});
```

В React hook часто играет роль Controller/ViewModel. В Angular facade с `computed()` готовит view state, а template
остается View. Two-way binding не делает Angular «чистым MVVM»: архитектуру определяют границы, а не синтаксис binding.

</td></tr></table>
</details>

<details>
<summary>Что такое Jamstack?</summary><br>
<table><tr><td>

**Короткий ответ**

Jamstack отделяет заранее сгенерированный markup от динамических API и раздает static assets через CDN. Подходит для
контентных сайтов, документации и marketing pages; authenticated dashboard обычно требует CSR или hybrid rendering.

**Полный ответ**

Jamstack — архитектурный подход, в котором выдача веб-контента отделена от его подготовки и серверных операций.
Например, CMS хранит новости, сборка генерирует HTML и статические ресурсы, а CDN раздает их без обращения к CMS на
каждое открытие страницы. Интерактивный поиск, отправка формы или авторизация могут обращаться к API независимо от
статической выдачи.

Типичный поток публикации:

1. Редактор сохраняет статью, webhook запускает сборку.
2. Сборка формирует HTML, CSS, JS и публикует новую атомарную версию сайта.
3. CDN обслуживает HTML и ресурсы, а подписка на рассылку отправляется через API.

Ресурсы с хешем содержимого удобно кешировать надолго, а HTML должен достаточно быстро получать актуальные ссылки на
них. Если сборка обновляет тысячи страниц при каждой правке, время публикации может стать неприемлемым. Тогда полезны
Selective Prerendering, инкрементальная регенерация или SSR для изменчивой части.

Возможна индивидуальная интерактивность поверх статического HTML: сам пользовательский dashboard тоже может иметь
статическую оболочку, но персональные данные необходимо получать с авторизацией. Их нельзя вкладывать в общий сборочный
артефакт или публичный CDN-кеш. В Angular аналогичный подход поддерживает
[prerendering маршрутов](https://angular.dev/guide/ssr), в Astro — статическая выдача с интерактивными islands.

</td></tr></table>
</details>

<details>
<summary>Что такое Islands Architecture?</summary><br>
<table><tr><td>

**Короткий ответ**

Страница в основном состоит из static HTML, а независимые интерактивные islands гидратируются отдельно. В Astro это
выражают directives client:load, client:idle и client:visible.

**Полный ответ**

Islands Architecture оставляет основную часть страницы в HTML, а JavaScript доставляет для конкретных интерактивных
компонентов. Острова могут гидратироваться независимо: ошибка или отложенная загрузка виджета не должна блокировать
остальной контент.

Например, в Astro статья остается серверным контентом, поле поиска требуется сразу, а комментарии ниже первого экрана —
только при прокрутке. Для импортированных UI-компонентов с renderer используется:

```astro title="Astro"
<Article content={post} />
<SearchBar client:load />
<Comments client:visible />
```

Директива `client:load` запускает гидратацию после загрузки страницы, `client:visible` откладывает ее до попадания
компонента в область видимости, `client:idle` — до менее нагруженного момента. Без клиентской директивы
серверно-рендеренный framework-компонент не получает клиентскую интерактивность автоматически.

Острова особенно полезны для документации, карточек товаров и статей с несколькими виджетами. Но независимые React roots
не разделяют React Context; глобальную корзину или форму из множества островов придется связать через явный механизм
(например, внешний store). Если таких связей слишком много, единое клиентское дерево может оказаться проще и не дороже.

Angular SSR с `@defer` и [incremental hydration](https://angular.dev/guide/incremental-hydration) решает часть похожих
задач внутри Angular-приложения, но не требует архитектуры независимых островов. См.
[Astro Islands](https://docs.astro.build/en/concepts/islands/).

</td></tr></table>
</details>

<details>
<summary>Как работает Module Federation?</summary><br>
<table><tr><td>

**Короткий ответ**

Host загружает exposed modules независимо развернутого remote в build time или runtime. Shared dependencies требуют
совместимых версий; singleton: true снижает риск двух runtime framework, но не заменяет контракт версий.

**Полный ответ**

Module Federation позволяет модулю host во время выполнения получить модуль remote, собранный и опубликованный другой
командой. У remote есть публичная точка входа и список exposed modules; host получает контейнер, инициализирует shared
scope зависимостей и запрашивает экспорт. Такой подход снижает организационную связанность релизов, но переносит часть
ошибок интеграции из build time в runtime.

Например, Webpack remote предоставляет карточку товара:

```js title="webpack.config.js (фрагмент)"
new ModuleFederationPlugin({
    name: 'catalog',
    filename: 'remoteEntry.js',
    exposes: {'./ProductCard': './src/product-card'},
    shared: {
        react: {singleton: true},
        'react-dom': {singleton: true},
    },
});
```

На стороне host отдельно настраивается remote `catalog` и используется импорт `catalog/ProductCard`. Для Angular remote
часто предоставляет routes или standalone component; конкретный механизм загрузки зависит от federation tooling.
`singleton: true` ограничивает число экземпляров разделяемой зависимости в одном shared scope, но не делает
несовместимые major-версии совместимыми.

В эксплуатации надо проверять сценарии: remote недоступен, новая версия экспорта несовместима, CDN отдает устаревший
remoteEntry, хост уже открыт со старой версией. Нужны совместимый публичный контракт, fallback UI, отдельные immutable
артефакты и стратегия rollback. Общий UI-kit полезен, а один изменяемый store со всеми внутренними моделями может снова
связать релизы разных команд. Подробнее:
[Webpack Module Federation](https://webpack.js.org/concepts/module-federation/).

</td></tr></table>
</details>

#### Application Models

<details>
<summary>Чем SPA отличается от MPA?</summary><br>
<table><tr><td>

**Короткий ответ**

SPA загружает application shell и переключает routes на клиенте; последующая навигация быстрая, но initial bundle,
JavaScript availability и client state становятся критичными. MPA получает новый HTML document для каждого перехода; она
проще, надежнее без JavaScript и естественно индексируется, но теряет in-memory state между страницами.

**Полный ответ**

Главное отличие — граница перехода между страницами. В SPA маршрутизатор меняет содержимое того же документа, не
загружая новый HTML-документ целиком. В классическом MPA переход по ссылке загружает другой документ с сервера, и
браузер уничтожает прежний JS-контекст.

В SPA приложение при входе на `/orders/42` получает оболочку или SSR HTML, после запуска router загружает код и данные
маршрута. При переходе на `/orders/43` может сохранить уже загруженный список. Нужно отдельно предусмотреть deep links
(сервер должен обслужить URL), history/back, восстановление scroll, focus и состояние загрузки.

MPA проще пользуется стандартной навигацией, HTTP-кодами, кешем документов и поведением браузера без JS. Однако данные в
памяти страницы не сохраняются при загрузке нового документа, если их не перенести в URL, storage или серверную сессию.
MPA тоже может быть тяжелым, а SPA — индексируемым при SSR; индексируемость и скорость не определяются только типом
навигации.

Оба подхода могут сочетаться: первая страница отдается сервером, затем используется client router, а отдельная ссылка
открывает другую серверную страницу. При выборе измеряют начальную загрузку и последующие переходы на реальных
устройствах, а также учитывают сложность доступного управления фокусом и историей браузера. См.
[Angular rendering strategies](https://angular.dev/guide/ssr).

</td></tr></table>
</details>

<details>
<summary>Из чего состоит PWA?</summary><br>
<table><tr><td>

**Короткий ответ**

PWA использует Web App Manifest для installability и service worker для offline cache, update и background behavior.
Cache strategy выбирают по типу ресурса; бездумный cache-first для API может показывать устаревшие данные.

**Полный ответ**

PWA — развиваемое поверх веб-приложения поведение: устанавливаемая оболочка (manifest с именем, иконками и start URL),
доступная по HTTPS выдача и, когда это нужно продукту, service worker для автономной работы. Конкретные критерии
установки и доступность API зависят от браузера. Service worker выполняется отдельно от страницы, проходит
install/activate и может перехватывать fetch в своем scope.

Для versioned статического ресурса допустим cache-first, а для пользовательских данных нужно отдельно выбирать стратегию
и допустимую свежесть. Минимальный пример ограниченного service worker: кеш `assets-v1` заранее наполняется при install,
перехватывается только известный публичный ресурс.

```js title="sw.js (фрагмент)"
self.addEventListener('fetch', (event) => {
    const request = event.request;
    const url = new URL(request.url);

    if (
        request.method !== 'GET' ||
        url.href !== new URL('/logo.svg', self.location.origin).href
    ) {
        return;
    }

    event.respondWith(
        caches
            .open('assets-v1')
            .then(async (cache) => (await cache.match(request)) ?? fetch(request)),
    );
});
```

Этот обработчик ничего не сохраняет автоматически: если ресурс отсутствует в кеше, сеть используется как fallback;
полную offline-стратегию нужно реализовать отдельно. Нельзя кешировать все запросы таким образом: личные данные могут
остаться между сессиями пользователей, а повторение мутации из офлайн-очереди требует идемпотентности и согласования
конфликтов.

В Angular `ng add @angular/pwa` добавляет базовую конфигурацию service worker, assetGroups и dataGroups задают разные
стратегии. В React выбор зависит от инструмента сборки. Обязательно проверяют первый офлайн-переход после установки,
переход на новую версию кеша и восстановление после ошибки сети, а не только наличие иконки PWA. Подробнее:
[Service Worker API](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API).

</td></tr></table>
</details>

<details>
<summary>Какие бывают hybrid applications?</summary><br>
<table><tr><td>

**Короткий ответ**

Capacitor помещает web app в native shell и дает bridge к Camera, Filesystem и другим platform APIs. Ionic добавляет
mobile-oriented UI components. React Native использует JavaScript/TypeScript, но рендерит native views, а не DOM.

**Полный ответ**

В мобильной разработке важно различать способ отрисовки UI и способ доступа к platform API.

- Hybrid WebView (например, Capacitor): приложение выполняется как веб-страница в native shell; bridge позволяет
  запрашивать камеру, файловую систему и системные разрешения. Ionic обычно предоставляет UI-компоненты поверх этого.
- React Native: JavaScript/TypeScript описывает компоненты, которые отображаются нативными views, а не обычным DOM.
  Следовательно, нельзя просто перенести CSS/HTML веб-приложения без адаптации.
- PWA работает через браузер и установку средствами платформы, но доступ к возможностям устройства ограничен
  предоставленными web API и поддержкой браузера.

Например, если команда ведет Angular web-приложение с каталогом и хочет упаковать его в приложение для телефонов,
Capacitor позволяет повторно использовать существенную часть фронтенда. Однако доступ к камере должен быть отдельной
зависимостью: в браузере или тесте нужен fallback, на устройстве возможны отказ в разрешении, отсутствие камеры и
сценарий отмены съемки.

При выборе оценивают требования к native UI, анимации, offline storage, фоновой работе, доступности и способу доставки.
WebView не гарантирует одинаковое поведение на разных ОС; browser E2E не заменяет проверку установленного приложения на
реальном устройстве. И React Native не гарантирует использование всей имеющейся веб-компонентной библиотеки. См.
[Capacitor](https://capacitorjs.com/docs) и
[React Native Core Components](https://reactnative.dev/docs/intro-react-native-components).

</td></tr></table>
</details>

#### Rendering Strategies

<details>
<summary>Как выбирать между CSR, SSR и SSG?</summary><br>
<table><tr><td>

**Короткий ответ**

CSR рендерит после загрузки JavaScript и подходит authenticated applications с высокой интерактивностью. SSR создает
HTML на каждый initial request и подходит динамическим индексируемым страницам. SSG генерирует HTML на build time и
лучше всего работает для стабильного контента.

**Полный ответ**

Rendering strategy выбирают на уровне маршрута и требований к данным.

- CSR: сервер раздает оболочку; клиент загружает JS, запрашивает данные и строит DOM. Подходит для сложного внутреннего
  dashboard, если индексируемость и initial HTML не критичны. Стоимость JS-бандла, запуск приложения и получение данных
  сказываются на первой загрузке.
- SSR: HTML создается во время серверного запроса (или возвращается из подходящего серверного кеша). Это позволяет
  показать содержимое раньше клиентского JS, но серверная задержка и нагрузка могут вырасти.
- SSG/prerender: HTML производится до пользовательского запроса. Для стабильного контента это удобно, но изменяемые
  данные требуют новой генерации или догрузки, а индивидуальное состояние не должно попасть в публичный артефакт.

В Angular можно комбинировать эти режимы. Фрагмент конфигурации server routes при настроенном Angular SSR:

```ts title="app.routes.server.ts"
import {RenderMode, type ServerRoute} from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
    {path: 'dashboard', renderMode: RenderMode.Client},
    {path: 'products/:id', renderMode: RenderMode.Server},
    {path: 'about', renderMode: RenderMode.Prerender},
];
```

SSR сам по себе не делает компонент интерактивным: hydration связывает имеющийся HTML с клиентским приложением. Нужно
следить за одинаковым начальным состоянием, избегать прямого доступа к `window` на сервере и исключать общие кеши
персональных ответов. Для SSG многие динамические параметры должны быть известны до сборки.

На интервью полезнее связать решение с требованиями (свежесть данных, LCP, индексация, объем страниц, стоимость
серверов), чем объявлять одну стратегию лучшей для всех страниц. См. [Angular SSR](https://angular.dev/guide/ssr).

</td></tr></table>
</details>

<details>
<summary>Что такое ISR и какой аналог есть вне Next.js?</summary><br>
<table><tr><td>

**Короткий ответ**

ISR сохраняет производительность static page, но периодически или по событию регенерирует ее. Во время regeneration
пользователь может получить предыдущую версию, поэтому система допускает окно stale content.

**Полный ответ**

Incremental Static Regeneration — стратегия работы с сгенерированным результатом в поддерживающем framework/hosting:
страница сохраняется в кеше, а при истечении интервала или вызове revalidation может быть обновлена без полной
пересборки всех страниц.

Например, при интервале 60 секунд страница товара отдается из кеша. После истечения интервала первый запрос может
получить старый HTML, пока в фоне генерируется новый; последующие запросы получают новый результат после успешной
регенерации. Это не таймер, который гарантирует обновление ровно через минуту независимо от запросов. При ошибке
регенерации последняя успешная версия может быть сохранена.

Такой подход снижает нагрузку SSR и помогает каталогу с большим числом редко изменяемых страниц. Для показателей, где
устаревшие данные недопустимы (например, остаток при подтверждении покупки), проверка должна выполняться отдельно по
актуальному авторитетному источнику.

Вне Next.js похожий эффект строится с помощью server cache вокруг SSR, selective rebuild по webhook CMS или HTTP кеша с
`stale-while-revalidate`, если его поддерживает инфраструктура. Семантика разных механизмов не идентична: HTTP кеш
работает с ответами и заголовками, а ISR управляет регенерацией страницы и зависимостей внутри framework. При нескольких
инстансах отдельно решают, где хранить общий кеш и как распространять инвалидирование. См.
[Next.js ISR](https://nextjs.org/docs/app/guides/incremental-static-regeneration).

</td></tr></table>
</details>

<details>
<summary>Чем React Server Components отличаются от Angular SSR?</summary><br>
<table><tr><td>

**Короткий ответ**

RSC остаются server-only и не добавляют свой code в client bundle; client components нужны для state, events и browser
APIs. Angular SSR обычно выполняет те же components на server для initial HTML, а затем гидратирует их на client.

**Полный ответ**

Server-side rendering и Server Components отвечают на разные вопросы. SSR определяет, где создается начальный HTML;
React Server Components (RSC) дополнительно разделяют дерево на выполняемые только на сервере компоненты и клиентские
компоненты. Framework передает клиенту результат серверного дерева в специальном RSC-представлении, в том числе ссылки
на client components, но не клиентский JS каждого server component.

Например, server component загружает статью из базы, а компонент LikeButton, помеченный `'use client'` в своем модуле,
принимает идентификатор статьи и выполняет интерактивные действия. Прямой доступ к серверной БД остается на сервере.
Props на server/client границе должны поддерживать сериализацию согласно контракту React; передавать произвольное
замыкание или секреты нельзя.

Angular SSR обычно строит HTML Angular-компонентов на сервере, затем использует Angular hydration на клиенте. `@defer`
помогает отложить загрузку части компонентного кода, incremental hydration — гидратацию некоторых server-rendered
блоков. Это уменьшает начальную работу клиента, но не является протоколом RSC, который позволяет не доставлять
реализацию чистого server component в браузер.

RSC и SSR React могут применяться вместе: первое определяет границы кода и данных, второе — получение initial HTML.
Выбор зависит от архитектуры приложения, framework/toolchain и разделения серверной логики. Не надо использовать RSC как
аргумент, что Angular SSR «не серверный», или обещать, что client component никогда не выполняется на сервере.
Подробнее: [React Server Components](https://react.dev/reference/rsc/server-components) и
[Angular SSR](https://angular.dev/guide/ssr).

</td></tr></table>
</details>

<details>
<summary>Что такое Edge Rendering?</summary><br>
<table><tr><td>

**Короткий ответ**

Edge function выполняет SSR или personalization в CDN location рядом с пользователем. Это уменьшает network latency, но
runtime часто ограничивает Node.js APIs, execution time и package size.

**Полный ответ**

Edge rendering выполняет подготовку ответа на узле инфраструктуры ближе к пользователю. Это может быть SSR HTML, выбор
варианта страницы или BFF (Backend for Frontend), который адаптирует ответ для клиента. Уменьшение расстояния до edge не
гарантирует меньший TTFB: если edge обращается к удаленной централизованной БД, дополнительный сетевой этап может
увеличить суммарное время.

Пример обработчика для публичных данных, использующего только Web API Request и Response:

```js title="Edge handler (фрагмент)"
export function handler(request) {
    const language = new URL(request.url).searchParams.get('lang') === 'en' ? 'en' : 'ru';

    return Response.json({language}, {headers: {'Cache-Control': 'public, max-age=60'}});
}
```

Здесь вариант зависит от URL, который должен входить в ключ кеша. Если ответ содержит данные конкретного пользователя,
публичное кеширование опасно. Требуется отдельная политика кеша (например, `private, no-store` для чувствительного
ответа), а не только выбор ближайшего узла.

Edge runtime может отличаться от полноценного Node.js: доступ к filesystem, native extensions и долгим вычислениям
зависит от провайдера. Проверяют совместимость adapter/framework, cold start, задержки до upstream, региональное
размещение данных и лимиты исполнения. В некоторых системах центральный SSR с CDN-кешем проще и быстрее edge-вычислений
на каждый запрос. См. [Cloudflare Workers Runtime APIs](https://developers.cloudflare.com/workers/runtime-apis/).

</td></tr></table>
</details>

#### Service Patterns

<details>
<summary>Когда нужен Backend for Frontend?</summary><br>
<table><tr><td>

**Короткий ответ**

BFF агрегирует backend services и возвращает DTO, оптимизированный под конкретный UI. Например, web dashboard одним
запросом получает user, последние orders и recommendations, а mobile BFF возвращает более компактную модель.

**Полный ответ**

BFF агрегирует backend services и возвращает DTO, оптимизированный под конкретный UI. Например, web dashboard одним
запросом получает user, последние orders и recommendations, а mobile BFF возвращает более компактную модель.

```ts
app.get('/api/dashboard', async (request, response) => {
    const userId = request.auth.userId;
    const [user, orders, suggestions] = await Promise.all([
        userService.getUser(userId),
        orderService.getOrders(userId),
        recommendationService.getForUser(userId),
    ]);

    response.json({user, recentOrders: orders.slice(0, 5), suggestions});
});
```

BFF уменьшает waterfalls и скрывает topology microservices, но дублирование web/mobile BFF нужно контролировать. Для
React и Angular его контракт одинаков; frontend data-access adapter преобразует BFF DTO в domain model.

</td></tr></table>
</details>

<details>
<summary>Чем GraphQL Gateway отличается от API Gateway?</summary><br>
<table><tr><td>

**Короткий ответ**

GraphQL Gateway дает typed schema и позволяет client выбрать поля. Resolvers агрегируют data sources, но требуют защиты
от дорогих queries, DataLoader против N+1 и отдельной cache strategy. API Gateway маршрутизирует REST/gRPC/ WebSocket,
централизует auth, rate limits, observability и иногда response aggregation.

**Полный ответ**

GraphQL Gateway дает typed schema и позволяет client выбрать поля. Resolvers агрегируют data sources, но требуют защиты
от дорогих queries, DataLoader против N+1 и отдельной cache strategy. API Gateway маршрутизирует REST/gRPC/ WebSocket,
централизует auth, rate limits, observability и иногда response aggregation.

```graphql
query GetUser($id: ID!) {
    user(id: $id) {
        name
        posts {
            title
        }
    }
}
```

```ts
app.use('/api/users', createProxyMiddleware({target: 'http://user-service:3001'}));
app.use('/api/products', createProxyMiddleware({target: 'http://product-service:3002'}));
```

GraphQL client может использовать Apollo, urql или generated SDK. Angular получает SDK через DI service, React — через
provider/hook; schema types лучше генерировать, а не дублировать вручную.

</td></tr></table>
</details>

#### Performance Patterns

<details>
<summary>Как реализовать code splitting?</summary><br>
<table><tr><td>

**Короткий ответ**

Route-based splitting выносит feature в отдельный chunk. Component-based splitting откладывает тяжелый editor, chart или
dialog до момента использования.

**Полный ответ**

Route-based splitting выносит feature в отдельный chunk. Component-based splitting откладывает тяжелый editor, chart или
dialog до момента использования.

```tsx title="React"
const Dashboard = lazy(() => import('./dashboard'));

function App() {
    return (
        <Suspense fallback={<Spinner />}>
            <Dashboard />
        </Suspense>
    );
}
```

```ts title="Angular"
export const routes: Routes = [
    {
        path: 'dashboard',
        loadComponent: async () => (await import('./dashboard/dashboard')).Dashboard,
    },
];
```

В Angular для части template используют `@defer`; для routes — `loadComponent` или `loadChildren`. Chunk boundary стоит
ставить по feature и реальной стоимости, иначе множество мелких requests ухудшит загрузку.

</td></tr></table>
</details>

<details>
<summary>Чем lazy loading ресурсов отличается от code splitting?</summary><br>
<table><tr><td>

**Короткий ответ**

Code splitting создает chunks, lazy loading определяет момент их загрузки. Изображения лениво загружаются нативным
loading="lazy", scripts используют defer или async, а произвольный resource можно связать с Intersection Observer.

**Полный ответ**

Code splitting создает chunks, lazy loading определяет момент их загрузки. Изображения лениво загружаются нативным
`loading="lazy"`, scripts используют `defer` или `async`, а произвольный resource можно связать с Intersection Observer.

```html
<img
    alt="Товар"
    height="480"
    loading="lazy"
    src="product.webp"
    width="640"
/>
<script
    defer
    src="analytics.js"
></script>
```

```html title="Angular"
@defer (on viewport; prefetch on idle) {
    <app-recommendations />
} @placeholder {
    <app-recommendations-skeleton />
}
```

Размеры изображения задают явно, чтобы lazy loading не создавал layout shift.

</td></tr></table>
</details>

<details>
<summary>Когда memoization улучшает производительность?</summary><br>
<table><tr><td>

**Короткий ответ**

Memoization полезна для измеримо дорогого pure calculation или стабильного selector. В React используют useMemo,
useCallback и memo; React Compiler может оптимизировать часть случаев автоматически. В Angular computed() лениво
кеширует значение до изменения зависимых signals, а pure pipe кеширует последний набор arguments.

**Полный ответ**

Memoization полезна для измеримо дорогого pure calculation или стабильного selector. В React используют `useMemo`,
`useCallback` и `memo`; React Compiler может оптимизировать часть случаев автоматически. В Angular `computed()` лениво
кеширует значение до изменения зависимых signals, а pure pipe кеширует последний набор arguments.

```tsx title="React"
const filtered = useMemo(
    () => products.filter((product) => categories.includes(product.category)),
    [products, categories],
);
```

```ts title="Angular"
readonly filteredProducts = computed(() => {
  const categories = this.selectedCategories();
  return this.products().filter((product) => categories.includes(product.category));
});
```

Memoization имеет стоимость сравнения, cache и усложнения dependencies. Применять ее ко всем значениям заранее не нужно.

</td></tr></table>
</details>

<details>
<summary>Как работает virtualization больших списков?</summary><br>
<table><tr><td>

**Короткий ответ**

Virtualization оставляет в DOM только видимое окно элементов и небольшой overscan. React использует react-window или
React Virtuoso; Angular — CDK virtual scrolling. Fixed item height проще и дешевле variable-height measurement.

**Полный ответ**

Virtualization оставляет в DOM только видимое окно элементов и небольшой overscan. React использует react-window или
React Virtuoso; Angular — CDK virtual scrolling. Fixed item height проще и дешевле variable-height measurement.

```tsx title="React"
<FixedSizeList
    height={600}
    itemCount={items.length}
    itemSize={50}
    width="100%"
>
    {({index, style}) => <div style={style}>{items[index].name}</div>}
</FixedSizeList>;
```

```html title="Angular"
<cdk-virtual-scroll-viewport
    itemSize="50"
    class="viewport"
>
    <div *cdkVirtualFor="let item of items; trackBy: trackById">{{ item.name }}</div>
</cdk-virtual-scroll-viewport>
```

Паттерн нужен для таблиц, feeds, chat history и file trees с тысячами строк. Для десятков элементов стоимость библиотеки
обычно выше пользы.

</td></tr></table>
</details>

<details>
<summary>Какие бывают prefetch и preload?</summary><br>
<table><tr><td>

**Короткий ответ**

dns-prefetch заранее резолвит host, preconnect устанавливает DNS/TCP/TLS, prefetch получает вероятный будущий resource с
низким priority, а preload сообщает о critical resource текущей страницы.

**Полный ответ**

`dns-prefetch` заранее резолвит host, `preconnect` устанавливает DNS/TCP/TLS, `prefetch` получает вероятный будущий
resource с низким priority, а `preload` сообщает о critical resource текущей страницы.

```html
<link
    href="https://api.example.com"
    rel="preconnect"
/>
<link
    href="/chunks/dashboard.js"
    rel="prefetch"
/>
<link
    as="font"
    crossorigin
    href="/fonts/inter.woff2"
    rel="preload"
    type="font/woff2"
/>
```

React Router/framework может prefetch route на hover или viewport. Angular Router поддерживает preloading strategies для
lazy routes; data можно prefetch через resolver или query cache. Aggressive prefetch конкурирует с critical resources и
трафиком пользователя.

</td></tr></table>
</details>

<details>
<summary>Что такое progressive и incremental hydration?</summary><br>
<table><tr><td>

**Короткий ответ**

Server сначала присылает готовый HTML, затем framework постепенно подключает event handlers и client state. Critical UI
гидратируется раньше, below-the-fold — при viewport/idle/interaction. React использует streaming и Suspense boundaries;
Astro — islands; Angular — incremental hydration с hydrate triggers у @defer.

**Полный ответ**

Server сначала присылает готовый HTML, затем framework постепенно подключает event handlers и client state. Critical UI
гидратируется раньше, below-the-fold — при viewport/idle/interaction. React использует streaming и Suspense boundaries;
Astro — islands; Angular — incremental hydration с hydrate triggers у `@defer`.

```html title="Angular"
@defer (hydrate on viewport) {
    <app-comments />
} @placeholder {
    <app-comments-skeleton />
}
```

Граница должна быть независимой и иметь стабильный server/client output. Иначе hydration mismatch или раннее событие
пользователя приведет к неожиданному UI.

</td></tr></table>
</details>

#### Code Organization Strategies

<details>
<summary>Когда выбирать monorepo?</summary><br>
<table><tr><td>

**Короткий ответ**

Monorepo хранит несколько applications и libraries в одном repository. Он полезен для atomic changes, общего design
system, shared types и единых CI rules. Цена — tooling, dependency graph, access control и необходимость affected cache.

**Полный ответ**

Monorepo хранит несколько applications и libraries в одном repository. Он полезен для atomic changes, общего design
system, shared types и единых CI rules. Цена — tooling, dependency graph, access control и необходимость affected cache.

```text
apps/
  web/
  admin/
  docs/
packages/
  ui/
  api-client/
  types/
  tooling/
```

Nx хорошо работает и с Angular, и с React; pnpm workspaces/Turborepo — framework-neutral варианты. Library boundary
должна отражать ownership и API, а не быть папкой ради папки.

</td></tr></table>
</details>

<details>
<summary>Чем Vertical Slice отличается от feature-based structure?</summary><br>
<table><tr><td>

**Короткий ответ**

Feature-based structure группирует связанный код по domain. Vertical Slice идет дальше: use case содержит все нужные
presentation, application и data-access части и минимально зависит от соседних slices.

**Полный ответ**

Feature-based structure группирует связанный код по domain. Vertical Slice идет дальше: use case содержит все нужные
presentation, application и data-access части и минимально зависит от соседних slices.

```text
features/
  checkout/
    place-order/
      place-order-page.ts
      place-order.facade.ts
      place-order.api.ts
      place-order.spec.ts
    order-history/
  shared/
```

В React `.tsx` components и hooks живут внутри slice. В Angular routed component, facade/service, resolver и data-access
могут находиться рядом. Barrel экспортирует только public API feature; deep imports из другой feature запрещают lint
rules.

</td></tr></table>
</details>

<details>
<summary>Когда layer-based architecture полезна, а когда мешает?</summary><br>
<table><tr><td>

**Короткий ответ**

Папки presentation, business, data, infrastructure хорошо показывают техническое направление зависимостей и подходят
небольшому приложению. В большом продукте одна feature оказывается разбросана по всему repository, а изменения
затрагивают несколько команд.

**Полный ответ**

Папки `presentation`, `business`, `data`, `infrastructure` хорошо показывают техническое направление зависимостей и
подходят небольшому приложению. В большом продукте одна feature оказывается разбросана по всему repository, а изменения
затрагивают несколько команд.

Компромисс — feature-first сверху и layers внутри крупной feature. Inner domain не импортирует UI или HttpClient;
data-access реализует ports; presentation зависит от application API.

</td></tr></table>
</details>

<details>
<summary>Почему shared state через Module Federation опасен?</summary><br>
<table><tr><td>

**Короткий ответ**

Remote store технически можно expose и подключить в нескольких applications, но это связывает release versions,
framework runtime и state schema. Ошибка загрузки remote блокирует всех consumers.

**Полный ответ**

Remote store технически можно expose и подключить в нескольких applications, но это связывает release versions,
framework runtime и state schema. Ошибка загрузки remote блокирует всех consumers.

```js title="React"
new ModuleFederationPlugin({
    name: 'sharedState',
    exposes: {'./store': './src/store'},
    shared: ['react', 'redux'],
});
```

Для cross-microfrontend communication предпочтительнее URL, backend state, versioned browser events или небольшой host
contract. Общий store допустим только при едином ownership и синхронном release policy.

</td></tr></table>
</details>

#### Testing Patterns

<details>
<summary>Что такое Testing Trophy?</summary><br>
<table><tr><td>

**Короткий ответ**

Testing Trophy делает foundation из static checks, затем использует unit tests для pure logic, больше integration tests
для взаимодействия частей и немного E2E для критических flows. Проценты не являются правилом: распределение зависит от
риска.

**Полный ответ**

Testing Trophy делает foundation из static checks, затем использует unit tests для pure logic, больше integration tests
для взаимодействия частей и немного E2E для критических flows. Проценты не являются правилом: распределение зависит от
риска.

```text
          E2E: few critical flows
       Integration: most behavior
          Unit: pure isolated logic
       Static: TypeScript and lint
```

React Testing Library и Angular Testing Library проверяют DOM behavior. Angular `TestBed` нужен для DI/templates, а
Playwright — для настоящего routing, browser APIs и integration с backend.

</td></tr></table>
</details>

<details>
<summary>Как применять Arrange-Act-Assert в Angular и React?</summary><br>
<table><tr><td>

**Короткий ответ**

Arrange готовит данные и dependencies, Act выполняет одно значимое действие, Assert проверяет observable result. В
zoneless Angular после действия нужно дождаться scheduled rendering.

**Полный ответ**

Arrange готовит данные и dependencies, Act выполняет одно значимое действие, Assert проверяет observable result. В
zoneless Angular после действия нужно дождаться scheduled rendering.

```ts title="Angular"
it('shows the updated title', async () => {
    const fixture = TestBed.createComponent(ProfileCard);
    fixture.componentInstance.title.set('Architect');

    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('h2')?.textContent).toContain('Architect');
});
```

В React Testing Library Act обычно выполняет `userEvent`, а Assert ищет accessible role/text. Комментарии AAA не нужны,
если структура короткого теста очевидна.

</td></tr></table>
</details>

<details>
<summary>Чем stub, mock, spy и fake отличаются друг от друга?</summary><br>
<table><tr><td>

**Короткий ответ**

В Angular fake подставляют через {provide: UsersRepository, useClass: FakeUsersRepository} или InjectionToken. В React
его передают provider-у/hook dependency. Проверять state/result предпочтительнее, чем каждый внутренний вызов.

**Полный ответ**

- Stub возвращает заранее заданное значение.
- Mock записывает interaction и проверяет protocol вызовов.
- Spy оборачивает реальную функцию и наблюдает за ней.
- Fake является упрощенной, но рабочей реализацией, например in-memory repository.

```ts
class FakeUsersRepository implements UsersRepository {
    private readonly users = new Map<string, User>();

    save(user: User): Promise<void> {
        this.users.set(user.id, user);
        return Promise.resolve();
    }

    findById(id: string): Promise<User | undefined> {
        return Promise.resolve(this.users.get(id));
    }
}
```

В Angular fake подставляют через `{provide: UsersRepository, useClass: FakeUsersRepository}` или InjectionToken. В React
его передают provider-у/hook dependency. Проверять state/result предпочтительнее, чем каждый внутренний вызов.

</td></tr></table>
</details>

<details>
<summary>Что такое Page Object Model?</summary><br>
<table><tr><td>

**Короткий ответ**

Page Object скрывает selectors и повторяемые действия E2E page. Он должен описывать user intent, а не превращаться в
копию всей DOM structure.

**Полный ответ**

Page Object скрывает selectors и повторяемые действия E2E page. Он должен описывать user intent, а не превращаться в
копию всей DOM structure.

```ts
class LoginPage {
    constructor(private readonly page: Page) {}

    async open(): Promise<void> {
        await this.page.goto('/login');
    }

    async login(username: string, password: string): Promise<void> {
        await this.page.getByLabel('Username').fill(username);
        await this.page.getByLabel('Password').fill(password);
        await this.page.getByRole('button', {name: 'Sign in'}).click();
    }
}
```

Один Page Object одинаково тестирует React и Angular UI, потому что работает с доступным browser contract, а не с
framework internals.

</td></tr></table>
</details>

#### Best Practices and Guidelines

<details>
<summary>Как применять SOLID во frontend без over-engineering?</summary><br>
<table><tr><td>

**Короткий ответ**

В React зависимость можно передать через props/context, в Angular — через DI. Не следует создавать interface для каждой
class: abstraction нужна на настоящей границе или при нескольких implementations.

**Полный ответ**

- SRP: component отображает profile, facade загружает user, formatter форматирует данные.
- OCP: новый variant добавляется через mapping или composition без переписывания consumers.
- LSP: API и cache repositories соблюдают одинаковый contract.
- ISP: card получает `Pick<User, 'id' | 'name'>`, а не огромный object со всеми полями.
- DIP: use case зависит от repository token/interface, infrastructure предоставляет implementation.

```ts title="Angular"
export const USERS_REPOSITORY = new InjectionToken<UsersRepository>('UsersRepository');

export const usersRepositoryProvider = {
    provide: USERS_REPOSITORY,
    useClass: HttpUsersRepository,
} satisfies Provider;
```

В React зависимость можно передать через props/context, в Angular — через DI. Не следует создавать interface для каждой
class: abstraction нужна на настоящей границе или при нескольких implementations.

</td></tr></table>
</details>

<details>
<summary>Как Separation of Concerns выглядит на практике?</summary><br>
<table><tr><td>

**Короткий ответ**

Data-access получает DTO, domain pure function сортирует и фильтрует products, application facade координирует loading,
а component отображает готовый view model.

**Полный ответ**

Data-access получает DTO, domain pure function сортирует и фильтрует products, application facade координирует loading,
а component отображает готовый view model.

```ts title="Angular"
const selectAvailableProducts = (
    products: ReadonlyArray<Product>,
): ReadonlyArray<Product> =>
    products
        .filter((product) => product.stock > 0)
        .toSorted((left, right) => right.price - left.price);

@Injectable()
export class ProductsFacade {
    private readonly productsState = signal<ReadonlyArray<Product>>([]);
    readonly availableProducts = computed(() =>
        selectAvailableProducts(this.productsState()),
    );
}
```

React custom hook может быть application boundary, Angular service/facade — аналогом. Pure transformation остается
framework-neutral и тестируется без DOM/TestBed.

</td></tr></table>
</details>

<details>
<summary>Где проходит граница DRY?</summary><br>
<table><tr><td>

**Короткий ответ**

DRY устраняет повторение одного знания, а не похожий syntax. Универсальный useFetch(url) или DataService быстро теряет
cancellation, validation, cache keys и domain semantics. Абстракция полезна, когда повторился стабильный protocol.

**Полный ответ**

DRY устраняет повторение одного знания, а не похожий syntax. Универсальный `useFetch(url)` или `DataService<T>` быстро
теряет cancellation, validation, cache keys и domain semantics. Абстракция полезна, когда повторился стабильный
protocol.

```ts title="Angular"
const loadUser = () => http.get<UserDto>('/api/user').pipe(map(toUser));
const loadProducts = () =>
    http.get<ReadonlyArray<ProductDto>>('/api/products').pipe(map(toProducts));
```

Эти функции похожи технически, но имеют разные contracts и invalidation rules. Query client или shared HTTP adapter
может убрать инфраструктурное повторение, не стирая domain names.

</td></tr></table>
</details>

<details>
<summary>Как реализовать Progressive Enhancement?</summary><br>
<table><tr><td>

**Короткий ответ**

Базовый HTML flow работает через browser navigation/form submit, JavaScript добавляет inline validation, optimistic UI и
submission без reload. Server остается источником проверки данных.

**Полный ответ**

Базовый HTML flow работает через browser navigation/form submit, JavaScript добавляет inline validation, optimistic UI и
submission без reload. Server остается источником проверки данных.

```html
<form
    action="/api/contact"
    method="post"
>
    <label>
        Email
        <input
            name="email"
            required
            type="email"
        />
    </label>
    <textarea
        name="message"
        required
    ></textarea>
    <button type="submit">Отправить</button>
</form>
```

React framework action или Angular submit handler может перехватить форму после hydration. Если продукт является чистой
authenticated SPA, полноценный no-JS fallback может быть нецелесообразен, но semantic HTML и native behavior остаются
полезными.

</td></tr></table>
</details>

<details>
<summary>Что входит в performance budget?</summary><br>
<table><tr><td>

**Короткий ответ**

Budget задает проверяемые пределы для initial JavaScript/CSS, изображений, LCP, CLS, INP и server latency. Он должен
проверяться в CI и на real-user monitoring, потому что Lighthouse lab run не отражает всех устройств и сетей.

**Полный ответ**

Budget задает проверяемые пределы для initial JavaScript/CSS, изображений, LCP, CLS, INP и server latency. Он должен
проверяться в CI и на real-user monitoring, потому что Lighthouse lab run не отражает всех устройств и сетей.

```json
{
    "budgets": [
        {
            "type": "initial",
            "maximumWarning": "350kb",
            "maximumError": "500kb"
        }
    ]
}
```

Angular CLI поддерживает budgets в `angular.json`; React setup зависит от bundler/framework. Lighthouse CI может
проверять LCP, CLS и total blocking time, а bundle analyzer помогает найти причину превышения.

</td></tr></table>
</details>

<details>
<summary>Что означает Accessibility First для component architecture?</summary><br>
<table><tr><td>

**Короткий ответ**

Semantic element, accessible name, keyboard interaction, focus management и visible focus проектируются как часть API
component. Одного role="dialog" недостаточно: modal должен управлять initial focus, trap, Escape, background inert и
возвратом focus.

**Полный ответ**

Semantic element, accessible name, keyboard interaction, focus management и visible focus проектируются как часть API
component. Одного `role="dialog"` недостаточно: modal должен управлять initial focus, trap, Escape, background inert и
возвратом focus.

```html
<dialog
    #dialog
    aria-labelledby="dialog-title"
>
    <h2 id="dialog-title">Удалить заказ?</h2>
    <button
        type="button"
        (click)="dialog.close()"
    >
        Отмена
    </button>
</dialog>
```

React может использовать native elements или headless accessible library. В Angular для сложных widgets доступны CDK и
Angular Aria directives, которые реализуют focus и keyboard protocol; перед использованием `@angular/aria` нужно
добавить dependency и самостоятельно оформить visual states.

</td></tr></table>
</details>

#### Choosing the Right Pattern

<details>
<summary>Как выглядит decision matrix из gist с поправкой на реальные ограничения?</summary><br>
<table><tr><td>

**Короткий ответ**

Количество страниц само по себе не требует micro frontends. Главные сигналы — organizational ownership, coupling,
release cadence, performance profile и domain complexity.

**Полный ответ**

| Контекст                            | Стартовый выбор                                                                                 |
| ----------------------------------- | ----------------------------------------------------------------------------------------------- |
| Маленький продукт, 1–3 разработчика | feature folders, local state, CSR или SSG                                                       |
| Средний продукт, 4–10 разработчиков | public feature APIs, lazy routes, facade/query layer                                            |
| Большой продукт, несколько команд   | monorepo, enforced boundaries, vertical slices; micro frontends только при независимых releases |
| Статический индексируемый контент   | SSG/prerender + CDN                                                                             |
| Динамический индексируемый контент  | SSR + cache                                                                                     |
| Authenticated dashboard             | CSR/hybrid, code splitting, virtualization для больших grids                                    |
| Смешанный сайт                      | route-based rendering, islands или incremental hydration                                        |

Количество страниц само по себе не требует micro frontends. Главные сигналы — organizational ownership, coupling,
release cadence, performance profile и domain complexity.

</td></tr></table>
</details>

<details>
<summary>Какие комбинации паттернов подходят типовым продуктам?</summary><br>
<table><tr><td>

**Короткий ответ**

В Angular набор может выглядеть как standalone lazy routes + signals facade + HttpClient/RxJS + SSR/prerender. В React —
framework routes + hooks/query cache + server/client component boundaries. Паттерны выбирают независимо от бренда
framework.

**Полный ответ**

- E-commerce: component architecture, SSG/SSR для catalog, CSR для checkout, BFF, query cache и feature structure.
- SaaS dashboard: container/presentational, CSR, lazy routes, query layer, virtualization и vertical slices.
- Content platform: SSG, islands/incremental hydration, minimal client state и CDN.
- Enterprise application: monorepo, strict feature boundaries, facade/store; micro frontends только для автономных
  команд.
- Marketing site: Atomic Design/design system, SSG, image optimization, prefetch budget и progressive enhancement.

В Angular набор может выглядеть как standalone lazy routes + signals facade + HttpClient/RxJS + SSR/prerender. В React —
framework routes + hooks/query cache + server/client component boundaries. Паттерны выбирают независимо от бренда
framework.

</td></tr></table>
</details>

### Связанные материалы

- [State Management](../state-management/index.md)
- [Angular: управление состоянием](../angular/index.md#управление-состоянием)
- [React: архитектурные вопросы](../react/index.md#архитектурные-вопросы)
- [Исходный список паттернов](https://gist.github.com/mosioc/d2f7fd3c7ef2b32a198fa6e693b74faa)
