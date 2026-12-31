---
layout: ../../layouts/Layout.astro
title: Angular
description: Angular core, templates, DI, change detection, signals, RxJS, forms, router, SSR, security и testing
category: Frontend
kind: questions
order: 120
---

## Angular

### Основные концепции

<details>
<summary>Что такое Angular?</summary><br>
<table><tr><td>

**Короткий ответ**

Angular — TypeScript-платформа для создания web-приложений. Она включает compiler, declarative templates, components,
signals, DI, Router, forms, HttpClient, SSR/SSG/hydration, service worker, CLI и testing APIs.

**Полный ответ**

Angular — TypeScript-платформа для создания web-приложений. Она включает compiler, declarative templates, components,
signals, DI, Router, forms, HttpClient, SSR/SSG/hydration, service worker, CLI и testing APIs.

Современная модель Angular 19–22:

- standalone components, directives и pipes; с Angular 19 они standalone по умолчанию;
- `bootstrapApplication()` и functional providers;
- signals для локального и template-facing состояния;
- `input()`, `output()`, `model()` и signal queries;
- built-in control flow `@if`, `@for`, `@switch` и `@defer`;
- RxJS для сложных асинхронных потоков;
- zoneless change detection по умолчанию с Angular 21;
- server-side и hybrid rendering через `@angular/ssr`.

Плюсы: единая экосистема, строгая типизация шаблонов, предсказуемая архитектура, хороший tooling и масштабируемость.

Минусы: большой API surface, необходимость понимать DI, reactivity, Router, rendering и RxJS; неправильные границы
состояния или feature могут сделать приложение сложным независимо от выбранного state manager.

</td></tr></table>

</details>

<details>
<summary>В чем разница между AngularJS и Angular?</summary><br>
<table><tr><td>

**Короткий ответ**

AngularJS является фреймворком, который может помочь вам в разработке Single Page Application. Он появился в 2009 году и
с годами выяснилось, что имел много проблем. Angular (Angular 2+) же в свою очередь направлен на тоже самое, но дает
больше преимуществ по сравнению с AngularJS 1.x, включая лучшую производительность, ленивую загрузку, более простой API,
более легкую отладку.

**Полный ответ**

**AngularJS** является фреймворком, который может помочь вам в разработке Single Page Application. Он появился в 2009
году и с годами выяснилось, что имел много проблем. **Angular** (Angular 2+) же в свою очередь направлен на тоже самое,
но дает больше преимуществ по сравнению с AngularJS 1.x, включая лучшую производительность, ленивую загрузку, более
простой API, более легкую отладку.

**Что появилось в Angular**:

- Angular ориентирован на мобильные платформы и имеет лучшую производительность
- Angular имеет встроенные сервисы для поддержки интернационализации
- AngularJS проще настроить, чем Angular
- AngularJS использует контроллеры и $scope
- Angular имеет много способов определения локальных переменных
- В Angular новый синтаксис структурных директив (camelCase)
- Angular работает напрямую с свойствами и событиями DOM элементов
- Одностороннее связывание данных через [property]
- Двустороннее связывание данных через [(property)]
- Новый механизм DI, роутинга, запуска приложения

**Основные преимущества Angular**:

- Обратная совместимость Angular 2, 4, 5, ..
- TypeScript с улучшенной проверкой типов
- Встроенный компилятор с режимами JIT и AOT (+сокращение кода)
- Встроенные анимации

</td></tr></table>

</details>

<details>
<summary>Что такое TypeScript и зачем он нужен Angular?</summary><br>
<table><tr><td>

**Короткий ответ**

TypeScript — надмножество JavaScript со статической типизацией. Angular использует TypeScript для описания компонентов,
DI-контрактов, маршрутов, forms, HTTP DTO и strict template checking.

**Полный ответ**

TypeScript — надмножество JavaScript со статической типизацией. Angular использует TypeScript для описания компонентов,
DI-контрактов, маршрутов, forms, HTTP DTO и strict template checking.

Типы помогают находить ошибки до runtime:

- неправильный input или output компонента;
- неверную форму данных из API;
- nullable-состояния;
- несовместимый provider token;
- ошибку в template expression.

TypeScript не заменяет runtime-валидацию данных с backend, но делает код приложения явнее и безопаснее для рефакторинга.
В Angular особенно важны `strict`, `strictTemplates`, точные domain-типы и отказ от `any`.

</td></tr></table>

</details>

<details>
<summary>Что такое Angular CLI?</summary><br>
<table><tr><td>

**Короткий ответ**

Angular CLI — официальный инструмент для создания, сборки, разработки и обновления Angular-проектов. Через CLI обычно
запускают dev server, production build, schematics, migrations и тесты.

**Полный ответ**

Angular CLI — официальный инструмент для создания, сборки, разработки и обновления Angular-проектов. Через CLI обычно
запускают dev server, production build, schematics, migrations и тесты.

Примеры:

```bash
ng new app-name
ng generate component features/orders/order-card
ng build
ng update
```

CLI важен не только как генератор файлов. Он скрывает конфигурацию builder-а, TypeScript compilation, dev server,
production optimizations, assets, styles и migrations под единым API.

</td></tr></table>

</details>

<details>
<summary>Что такое component, directive, template и metadata?</summary><br>
<table><tr><td>

**Короткий ответ**

Компонент — директива с собственным шаблоном. Он описывает часть UI, принимает данные через inputs, сообщает события
через outputs и может иметь локальные providers.

**Полный ответ**

Компонент — директива с собственным шаблоном. Он описывает часть UI, принимает данные через inputs, сообщает события
через outputs и может иметь локальные providers.

Директива добавляет поведение существующему элементу или шаблону. Атрибутная директива меняет поведение элемента, а
структурная директива управляет embedded view. Для обычных условий и циклов в новом Angular чаще используют `@if` и
`@for`, а не custom structural directive.

Template — HTML-подобный шаблон Angular с bindings, control flow, pipes и template variables.

Metadata — конфигурация decorator-а, например `selector`, `imports`, `templateUrl`, `providers`, `host`:

```ts
@Component({
    selector: 'app-user-card',
    imports: [DatePipe],
    templateUrl: './user-card.html',
    host: {
        '[class.selected]': 'selected()',
    },
})
export class UserCardComponent {
    readonly selected = input(false);
}
```

</td></tr></table>

</details>

<details>
<summary>Что такое platform, declarable и bootstrapped component?</summary><br>
<table><tr><td>

**Короткий ответ**

Platform — слой Angular, который связывает приложение с окружением выполнения: browser, server, tests или custom
renderer. В browser-приложении bootstrapApplication() поднимает browser platform и создает root EnvironmentInjector.

**Полный ответ**

Platform — слой Angular, который связывает приложение с окружением выполнения: browser, server, tests или custom
renderer. В browser-приложении `bootstrapApplication()` поднимает browser platform и создает root `EnvironmentInjector`.

Declarable — исторический термин из NgModule-модели: component, directive или pipe, которые добавляли в `declarations`.
С standalone API эти сущности импортируются напрямую в `imports`, а не объявляются в NgModule.

Bootstrapped component — корневой компонент, с которого начинается component tree. В standalone-приложении это аргумент
`bootstrapApplication(AppComponent, appConfig)`. В legacy NgModule-приложении корневой компонент указывали в `bootstrap`
массива `@NgModule`.

</td></tr></table>

</details>

<details>
<summary>Что такое MVVM и в чем разница перед MVC?</summary><br>
<table><tr><td>

**Короткий ответ**

MVVM - шаблон проектирования архитектуры приложения. Состоит из 3 ключевых блоков: Model, View, ViewModel.

**Полный ответ**

**MVVM** - шаблон проектирования архитектуры приложения. Состоит из 3 ключевых блоков: Model, View, ViewModel.

Отличие от MVС заключаются в:

- View реагирует на действия пользователя и передает их во View Model через Data Binding.
- View Model, в отличие от контроллера в MVC, имеет особый механизм, автоматизирующий связь между View и связанными
  свойствами в ViewModel.

Привязка данных между View и ViewModel может быть односторонней или двусторонней (one-way, two-way data-binding).

</td></tr></table>

</details>

<details>
<summary>Какая базовая архитектура Angular-приложения?</summary><br>
<table><tr><td>

**Короткий ответ**

Современное Angular-приложение обычно состоит из:

**Полный ответ**

Современное Angular-приложение обычно состоит из:

- root component, который монтируется через `bootstrapApplication()`;
- `ApplicationConfig` с root providers;
- standalone components, directives и pipes;
- Router с lazy-loaded routes;
- services для data access, состояния и интеграций;
- forms, HttpClient, signals и RxJS;
- SSR/SSG/hydration, если приложению нужен быстрый first paint или SEO.

```ts
bootstrapApplication(AppComponent, {
    providers: [provideRouter(routes), provideHttpClient()],
});
```

Feature-код лучше группировать по доменам, а не только по техническим типам. NgModules остаются поддерживаемой
legacy/enterprise-compatible моделью: они встречаются в старых проектах, библиотеках и постепенных миграциях, но не
являются главным способом проектировать новое приложение.

</td></tr></table>

</details>

<details>
<summary>Какой должна быть структура каталогов компонентов любого Angular приложения и почему?</summary><br>
<table><tr><td>

**Короткий ответ**

Универсальной структуры нет: она зависит от размера продукта и команды. Для приложения обычно лучше группировка по
feature/domain, а не один глобальный каталог components, services, models.

**Полный ответ**

Универсальной структуры нет: она зависит от размера продукта и команды. Для приложения обычно лучше группировка по
feature/domain, а не один глобальный каталог `components`, `services`, `models`.

```text
src/app/
  core/
    auth/
    http/
  shared/
    ui/
    pipes/
  features/
    orders/
      data-access/
      ui/
      pages/
      orders.routes.ts
  app.config.ts
  app.routes.ts
```

- `features` содержит бизнес-функции и их локальные зависимости.
- `shared` содержит действительно переиспользуемые, не зависящие от продукта элементы.
- `core` содержит инфраструктуру приложения: авторизацию, конфигурацию, глобальные interceptors.
- Routes и lazy-loading задают явные границы feature.
- Файлы компонента обычно лежат рядом: `.ts`, `.html`, `.less`/`.css`, `.spec.ts`.

Главные критерии: связанный код находится рядом, публичный API узкий, зависимости направлены от feature к общим слоям, а
не между случайными feature.

</td></tr></table>

</details>

### Angular Core

**DI + providers**

<details>
<summary>Что такое DI в Angular?</summary><br>
<table><tr><td>

**Короткий ответ**

Angular DI — это система, через которую Angular создает и передает зависимости компонентам, директивам, сервисам и
другим сущностям. Сервисы можно регистрировать через providedIn, ApplicationConfig.providers, route providers или
component/directive providers; Angular DI при этом иерархическая, то есть ближайший injector может переопределить
зависимость для части дерева.

**Полный ответ**

Angular DI — это система, через которую Angular создает и передает зависимости компонентам, директивам, сервисам и
другим сущностям. Сервисы можно регистрировать через `providedIn`, `ApplicationConfig.providers`, route providers или
component/directive providers; Angular DI при этом иерархическая, то есть ближайший injector может переопределить
зависимость для части дерева.

```ts
@Injectable({
    providedIn: 'root',
})
export class UserService {}

@Component({
    selector: 'app-profile',
    template: `
        ...
    `,
})
export class ProfileComponent {
    private readonly userService = inject(UserService);
}
```

Legacy constructor injection тоже поддерживается, но в новом standalone-коде часто используют `inject()` в field
initializer, provider factory, guard, resolver или interceptor.

</td></tr></table>

</details>

<details>
<summary>Что такое provider и чем отличаются useClass, useValue, useFactory и useExisting?</summary><br>
<table><tr><td>

**Короткий ответ**

Provider связывает DI token со способом получения значения:

**Полный ответ**

Provider описывает, как инжектор получает значение по конкретному token. Запись `providers: [Logger]` служит сокращением
для `{provide: Logger, useClass: Logger}`.

- `useClass` создает экземпляр указанного класса по запросу.
- `useValue` возвращает переданный объект или primitive без создания копии.
- `useFactory` вызывает фабрику в injection context. Результат обычно кешируется инжектором, а не пересчитывается при
  каждом `inject()`.
- `useExisting` перенаправляет token к уже зарегистрированному token.

```ts
import {inject, InjectionToken, Injector} from '@angular/core';

class Logger {}

const ALIAS = new InjectionToken<Logger>('ALIAS');
const OTHER = new InjectionToken<Logger>('OTHER');
const API_URL = new InjectionToken<string>('API_URL');
const USERS_URL = new InjectionToken<string>('USERS_URL');

const injector = Injector.create({
    providers: [
        {provide: Logger, useClass: Logger, deps: []},
        {provide: ALIAS, useExisting: Logger},
        {provide: OTHER, useClass: Logger, deps: []},
        {provide: API_URL, useValue: '/api'},
        {provide: USERS_URL, useFactory: () => inject(API_URL) + '/users'},
    ],
});

console.assert(injector.get(ALIAS) === injector.get(Logger));
console.assert(injector.get(OTHER) !== injector.get(Logger));
console.assert(injector.get(USERS_URL) === '/api/users');
```

Если старый и новый token должны разделять один кеш, подойдет `useExisting`. Если нужны разные экземпляры с независимым
состоянием, выбирают `useClass`. Регистрация `useValue` с изменяемым объектом разделяет сам объект: мутация станет видна
всем потребителям в этой области.

[Документация Angular: providers](https://angular.dev/guide/di/defining-dependency-providers).

</td></tr></table>

</details>

<details>
<summary>Что делает <code>providedIn: 'root'</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

providedIn: "root" регистрирует сервис в корневом EnvironmentInjector.

**Полный ответ**

Декоратор `@Injectable({providedIn: 'root'})` делает сервис доступным в корневом инжекторе приложения без отдельной
регистрации в `ApplicationConfig.providers`. Экземпляр создается по первому запросу и повторно используется в этом
инжекторе, пока он существует.

```ts
import {Injectable} from '@angular/core';

@Injectable({providedIn: 'root'})
export class SessionCache {
    readonly values = new Map<string, string>();
}
```

Если два независимых приложения загружены на одну страницу, у каждого может быть собственный root-инжектор и собственный
`SessionCache`. Это singleton в рамках приложения, а не глобальная переменная браузера.

Сервис с `providedIn: 'root'` может удалиться из production-сборки, если на него нет достижимых ссылок и сборщик
способен устранить неиспользуемый код. Само наличие декоратора не гарантирует удаление.

Root подходит для API-клиентов и общей сессии, но не для состояния конкретной формы: состояние формы переживет закрытие
компонента, если хранить его в root и явно не очищать.

[Документация Angular: hierarchical injectors](https://angular.dev/guide/di/hierarchical-dependency-injection).

</td></tr></table>

</details>

<details>
<summary>Чем отличается providedIn: 'root' от providers в компоненте?</summary><br>
<table><tr><td>

**Короткий ответ**

providedIn: "root" создает провайдер на уровне приложения, а providers компонента создает локальный провайдер в
ElementInjector.

**Полный ответ**

Root-провайдер и локальный провайдер различаются владельцем экземпляра. При обычном поиске Angular сначала проверяет
`ElementInjector` в дереве элементов, затем подходящий `EnvironmentInjector` и его родителей.

```ts
import {Component, Injectable, inject, signal} from '@angular/core';

@Injectable()
export class DraftService {
    readonly text = signal('');
}

@Component({
    selector: 'app-editor',
    providers: [DraftService],
    template: `
        {{ draft.text() }}
    `,
})
export class EditorComponent {
    readonly draft = inject(DraftService);
}
```

Если на странице два `app-editor`, один может хранить черновик «A», другой «B». Angular лениво создает локальный сервис
для каждого инжектора компонента. Когда компонент уничтожается, Angular вызывает lifecycle cleanup созданного в его
инжекторе сервиса (например, `ngOnDestroy`).

Если поместить черновик в root, оба редактора будут получать один объект и изменение первого станет видимым второму.
Выбор зависит от того, кому принадлежат данные: виджету, feature или всему приложению.

Учитывайте также route providers. Они создают отдельный `EnvironmentInjector` для маршрута и его потомков; не надо
считать их lifetime равным lifetime конкретного routed-компонента.

</td></tr></table>

</details>

<details>
<summary>Что будет, если один сервис есть и в root, и в providers компонента?</summary><br>
<table><tr><td>

**Короткий ответ**

Будут существовать разные экземпляры сервиса. Angular начинает поиск с ближайшего инжектора, поэтому компонент и его
потомки получат локальный экземпляр, а остальные части приложения продолжат использовать root-экземпляр.

**Полный ответ**

Локальный provider скрывает корневую регистрацию того же token. Поиск останавливается на подходящем provider, а не
объединяет состояния двух объектов.

```ts
import {Component, Injectable, inject, signal} from '@angular/core';

@Injectable({providedIn: 'root'})
export class CounterService {
    readonly count = signal(0);
}

@Component({
    selector: 'app-local-counter',
    providers: [CounterService],
    template: `
        {{ local.count() }}
    `,
})
export class LocalCounterComponent {
    readonly local = inject(CounterService);
    readonly parent = inject(CounterService, {skipSelf: true});
}
```

Если родительское дерево не переопределяет token, `parent` получит root-экземпляр, а `local` получит независимый
экземпляр. Увеличение локального счетчика не изменит счетчик в root. При наличии другого provider выше `skipSelf` найдет
его, а не обязательно root.

![Два независимых локальных счетчика и общий экземпляр приложения](assets/hierarchical-injector-scope.png)

Типичная ошибка: компонент заново добавляет в `providers` сервис общей сессии, и guard или соседний компонент читают
другой экземпляр. Удалите локальную регистрацию, если нужна общая сессия; для изолированного счетчика она, наоборот,
полезна.

Не следует предполагать, что `providedIn: 'root'` принудительно запрещает другие регистрации. `self`, `skipSelf`,
`host`, `optional` меняют правила поиска или поведение при отсутствии token.

</td></tr></table>

</details>

<details>
<summary>Что такое InjectionToken и когда он нужен?</summary><br>
<table><tr><td>

**Короткий ответ**

TypeScript interface отсутствует в runtime и не может быть DI token. InjectionToken используют для конфигураций,
функций, primitives и абстрактных контрактов:

**Полный ответ**

Инжектору нужен ключ, существующий в JavaScript runtime. Интерфейс исчезает после компиляции TypeScript, поэтому для
него нельзя использовать имя типа в `inject()`.

```ts
import {InjectionToken, Injector} from '@angular/core';

interface AnalyticsConfig {
    readonly endpoint: string;
}

export const ANALYTICS_CONFIG = new InjectionToken<AnalyticsConfig>('analytics.config');

const injector = Injector.create({
    providers: [{provide: ANALYTICS_CONFIG, useValue: {endpoint: '/events'}}],
});

console.assert(injector.get(ANALYTICS_CONFIG).endpoint === '/events');

const other = new InjectionToken<AnalyticsConfig>('analytics.config');

console.assert(injector.get(other, null) === null);
```

Описание в конструкторе улучшает диагностику, но идентичность определяется ссылкой на объект token. Два вызова
`new InjectionToken()` с одинаковой строкой создают разные ключи. Экспортируйте token из одного файла и переиспользуйте
его в регистрации и потребителе.

Generic обеспечивает тип возвращаемого значения в TypeScript, но Angular не проверяет на runtime, что внешний JSON
соответствует `AnalyticsConfig`: такие данные валидируют отдельно. Для конфигурации по умолчанию можно указать
`factory: () => ({endpoint: '/events'})` в опциях token; тогда token предоставляется в root и допускает переопределение.

[API InjectionToken](https://angular.dev/api/core/InjectionToken).

</td></tr></table>

</details>

<details>
<summary>Что такое inject() и injection context?</summary><br>
<table><tr><td>

**Короткий ответ**

inject() получает dependency без constructor parameter. Он работает только внутри injection context:

**Полный ответ**

Injection context существует только в синхронном стеке вызовов, где Angular установил текущий injector. Поэтому
`inject()` работает в конструкторе, field initializer создаваемого через DI класса, provider factory и функциональных
guards, resolvers или interceptors, вызванных Angular в этом контексте.

```ts
import {inject, InjectionToken, Injector, runInInjectionContext} from '@angular/core';

const API_URL = new InjectionToken<string>('API_URL');
const injector = Injector.create({
    providers: [{provide: API_URL, useValue: '/api'}],
});

export async function loadUsers() {
    const url = runInInjectionContext(injector, () => inject(API_URL));

    // После await используем уже полученное значение.
    await Promise.resolve();

    return url + '/users';
}
```

`runInInjectionContext(injector, async () => ...)` не сохраняет контекст после `await`. Вызов `inject(API_URL)` внутри
позднего callback, таймера или `ngOnInit` приведет к NG0203, если там нет отдельно установленного injection context.
Получите зависимость заранее или передайте ее параметром.

Для библиотечной функции, которая сама использует `inject()`, `assertInInjectionContext(myFunction)` помогает указать в
ошибке конкретную точку вызова.

[Angular: injection context](https://angular.dev/guide/di/dependency-injection-context).

</td></tr></table>

</details>

<details>
<summary>Как избежать circular dependency в Angular?</summary><br>
<table><tr><td>

**Короткий ответ**

Сначала проверяют архитектуру: циклическая DI или import-зависимость часто означает смешение ответственности.

**Полный ответ**

Цикл DI возникает, например, когда `AuthService` при создании требует `UserService`, а тот снова требует `AuthService`.
При разрешении такого графа инжектор обнаруживает повторный запрос еще создаваемого экземпляра и сообщает NG0200. Это не
то же самое, что циклический import файлов: импорт может сломать инициализацию JavaScript еще до DI.

Для двух сервисов, которым нужна одна сессия, можно вынести состояние в независимый сервис:

```ts
import {Injectable, inject, signal} from '@angular/core';

@Injectable()
export class SessionState {
    readonly userId = signal<string | null>(null);
}

@Injectable()
export class AuthService {
    private readonly session = inject(SessionState);

    signOut(): void {
        this.session.userId.set(null);
    }
}

@Injectable()
export class UserService {
    private readonly session = inject(SessionState);
    readonly userId = this.session.userId.asReadonly();
}
```

Теперь оба сервиса зависят от `SessionState`, но он не зависит от них. Зарегистрируйте эти сервисы в нужной области
инжектора. Проверка: завершение сессии через `AuthService` меняет наблюдаемое состояние `UserService`, без вызова
обратно в AuthService.

`forwardRef()` позволяет указать класс, объявленный позже, но не делает циклический граф создания объектов ациклическим.
Ленивое получение через `Injector.get()` может отсрочить ошибку, а не решить архитектурную причину.

[NG0200](https://angular.dev/errors/NG0200).

</td></tr></table>

</details>

<details>
<summary>Как подменять dependencies в Angular-тестах?</summary><br>
<table><tr><td>

**Короткий ответ**

Предпочтительны небольшие fake/stub реализации с типом Pick . Не нужно мокать каждую внутреннюю функцию: подменяют
внешние границы и проверяют observable behavior.

**Полный ответ**

Подменяйте границу взаимодействия, а не внутреннюю реализацию тестируемого сервиса. Например, вместо HTTP-запроса
подайте API, который возвращает известный результат.

```ts
import {Injectable, inject} from '@angular/core';
import {TestBed} from '@angular/core/testing';

@Injectable()
export class UserApi {
    load(): Promise<string> {
        return Promise.resolve('remote');
    }
}

@Injectable()
export class UserStore {
    private readonly api = inject(UserApi);

    async name(): Promise<string> {
        return (await this.api.load()).toUpperCase();
    }
}

const fake: Pick<UserApi, 'load'> = {
    load: () => Promise.resolve('Ada'),
};

export async function checkStore(): Promise<void> {
    TestBed.configureTestingModule({
        providers: [UserStore, {provide: UserApi, useValue: fake}],
    });

    console.assert((await TestBed.inject(UserStore).name()) === 'ADA');
}
```

`TestBed.overrideProvider()` применяйте до первого создания компонента или получения зависимости из тестового инжектора.
Если компонент сам регистрирует сервис в `providers`, нужно учитывать его локальный инжектор; например, можно заменить
providers через `TestBed.overrideComponent()` до создания fixture и получить dependency через
`fixture.debugElement.injector.get()`.

Проверка результата `ADA` не зависит от количества внутренних методов store и остается полезной при рефакторинге. Для
реальных HttpClient-зависимостей можно вместо моков методов проверить HTTP-контракт с `HttpTestingController`.

[Angular: testing services](https://angular.dev/guide/testing/services).

</td></tr></table>

</details>

<details>
<summary>Объясните как работает Dependency Injection на примере SOLID</summary><br>
<table><tr><td>

**Короткий ответ**

Как мы помним Dependency Injection в Angular это механизм, при котором класс не создает зависимости сам, а получает их
снаружи.

**Полный ответ**

Как мы помним Dependency Injection в Angular это механизм, при котором класс не создает зависимости сам, а получает их
снаружи.

То есть вместо:

```ts
class UserComponent {
    private api = new UserApiService();
}
```

мы пишем:

```ts
@Component({
    // ...
})
export class UserComponent {
    private readonly api = inject(UserApiService);
    // или через constructor:
    // constructor(private readonly api: UserApiService) {}
}
```

Angular сам найдет UserApiService, создаст экземпляр и передаст его в компонент.

Зачем это нужно:

Представь компонент:

```ts
@Component({
    // ...
})
export class ProfileComponent {
    loadProfile(): void {
        // Нужно сходить на backend
    }
}
```

Компоненту не хочется знать:

- как создается HTTP-клиент;
- где лежит API;
- как кешируются данные;
- как мокать API в тестах;
- как менять реализацию для dev/prod.

Компоненту нужно только сказать:

"Дай мне сервис, который умеет загружать профиль".

Это и есть идея Dependency Injection.

**Без Dependency Injection**

Плохой вариант:

```ts
export class ProfileComponent {
    private readonly service = new ProfileService();

    load(): void {
        this.service.loadProfile();
    }
}
```

Проблемы:

- ProfileComponent жестко связан с ProfileService.
- В тестах сложно подменить сервис на мок.
- Если ProfileService требует HttpClient, придется руками создавать и его.
- Компонент знает слишком много о создании зависимостей.

**С Dependency Injection**

Хороший вариант:

```ts
@Injectable({
    providedIn: 'root',
})
export class ProfileService {
    private readonly http = inject(HttpClient);

    loadProfile() {
        return this.http.get('/api/profile');
    }
}
```

```ts
@Component({
    selector: 'app-profile',
    template: `
        ...
    `,
})
export class ProfileComponent {
    private readonly profileService = inject(ProfileService);

    load(): void {
        this.profileService.loadProfile().subscribe();
    }
}
```

Теперь ProfileComponent не создает ProfileService. Он только просит Angular:

“Найди мне зависимость типа ProfileService”.

Angular смотрит в injector и возвращает нужный экземпляр.

**Как это связано с SOLID**

**1. S — Single Responsibility Principle**

Класс должен иметь одну основную ответственность. Без DI компонент часто делает слишком много:

```ts
export class ProfileComponent {
    private readonly http = new HttpClient(/* ... */);

    loadProfile() {
        return this.http.get('/api/profile');
    }

    renderProfile() {
        // UI logic
    }
}
```

Компонент отвечает и за UI, и за работу с API.

Лучше разделить:

```ts
@Injectable({
    providedIn: 'root',
})
export class ProfileApiService {
    private readonly http = inject(HttpClient);

    getProfile() {
        return this.http.get('/api/profile');
    }
}
```

```ts
@Component({
    //...
})
export class ProfileComponent {
    private readonly api = inject(ProfileApiService);

    load(): void {
        this.api.getProfile().subscribe();
    }
}
```

Теперь:

- ProfileComponent отвечает за UI;
- ProfileApiService отвечает за API.

DI помогает не смешивать ответственности.

**2. O — Open/Closed Principle**

Код должен быть открыт для расширения, но закрыт для изменения.

Допустим, есть аналитика:

```ts
export class AnalyticsService {
    track(event: string): void {
        console.log(event);
    }
}
```

Компонент использует ее:

```ts
@Component({
    // ...
})
export class ButtonComponent {
    private readonly analytics = inject(AnalyticsService);

    click(): void {
        this.analytics.track('button_click');
    }
}
```

Если завтра нужно заменить ConsoleAnalyticsService на FirebaseAnalyticsService, не хочется переписывать все компоненты.

В Angular можно сделать абстракцию через InjectionToken:

```ts
export interface Analytics {
    track(event: string): void;
}

export const ANALYTICS = new InjectionToken<Analytics>('ANALYTICS');
```

Реализация:

```ts
@Injectable()
export class ConsoleAnalyticsService implements Analytics {
    track(event: string): void {
        console.log(event);
    }
}
```

Provider:

```ts
bootstrapApplication(AppComponent, {
    providers: [
        {
            provide: ANALYTICS,
            useClass: ConsoleAnalyticsService,
        },
    ],
});
```

Использование:

```ts
@Component({
    // ...
})
export class ButtonComponent {
    private readonly analytics = inject(ANALYTICS);

    click(): void {
        this.analytics.track('button_click');
    }
}
```

Теперь компонент не зависит от конкретного класса. Можно заменить реализацию:

```ts
providers: [
    {
        provide: ANALYTICS,
        useClass: FirebaseAnalyticsService,
    },
];
```

Компонент не меняется.

**3. L — Liskov Substitution Principle**

Любую реализацию интерфейса можно заменить другой, если она соблюдает тот же контракт.

Например, у нас есть контракт:

```ts
export interface AuthStorage {
    getToken(): string | null;
    setToken(token: string): void;
}
```

Одна реализация хранит токен в localStorage:

```ts
@Injectable()
export class LocalStorageAuthStorage implements AuthStorage {
    getToken(): string | null {
        return localStorage.getItem('token');
    }

    setToken(token: string): void {
        localStorage.setItem('token', token);
    }
}
```

Другая — в памяти:

```ts
@Injectable()
export class MemoryAuthStorage implements AuthStorage {
    private token: string | null = null;

    getToken(): string | null {
        return this.token;
    }

    setToken(token: string): void {
        this.token = token;
    }
}
```

DI позволяет подставить любую реализацию:

```ts
export const AUTH_STORAGE = new InjectionToken<AuthStorage>('AUTH_STORAGE');

providers: [
    {
        provide: AUTH_STORAGE,
        useClass: LocalStorageAuthStorage,
    },
];
```

А потребитель не знает, какая реализация внутри:

```ts
@Injectable({
    providedIn: 'root',
})
export class AuthService {
    private readonly storage = inject(AUTH_STORAGE);

    getToken(): string | null {
        return this.storage.getToken();
    }
}
```

Если заменить LocalStorageAuthStorage на MemoryAuthStorage, AuthService должен продолжить работать.

**4. I — Interface Segregation Principle**

Не заставляй класс зависеть от методов, которые ему не нужны.

Плохо:

```ts
export interface UserFacade {
    loadUser(): Observable<User>;
    updateUser(user: User): Observable<User>;
    deleteUser(id: string): Observable<void>;
    exportUsers(): Observable<Blob>;
    sendMarketingEmail(): void;
}
```

Компоненту профиля нужен только loadUser, но он зависит от огромного интерфейса.

Лучше разделить:

```ts
export interface UserReader {
    loadUser(): Observable<User>;
}

export interface UserWriter {
    updateUser(user: User): Observable<User>;
}
```

Токен:

```ts
export const USER_READER = new InjectionToken<UserReader>('USER_READER');
```

Компонент:

```ts
@Component({
    // ...
})
export class ProfileComponent {
    private readonly userReader = inject(USER_READER);

    ngOnInit(): void {
        this.userReader.loadUser().subscribe();
    }
}
```

Компонент зависит только от того, что ему реально нужно.

**5. D — Dependency Inversion Principle**

Это главный принцип, связанный с DI. Высокоуровневый код не должен зависеть от низкоуровневых деталей. Оба должны
зависеть от абстракций.

Плохо:

```ts
export class AuthService {
    private readonly storage = new LocalStorageAuthStorage();
}
```

AuthService зависит от конкретной детали: LocalStorageAuthStorage.

Лучше:

```ts
export interface AuthStorage {
    getToken(): string | null;
    setToken(token: string): void;
}

export const AUTH_STORAGE = new InjectionToken<AuthStorage>('AUTH_STORAGE');
```

```ts
@Injectable({
    providedIn: 'root',
})
export class AuthService {
    private readonly storage = inject(AUTH_STORAGE);
}
```

```ts
providers: [
    {
        provide: AUTH_STORAGE,
        useClass: LocalStorageAuthStorage,
    },
];
```

Теперь AuthService зависит не от конкретной реализации, а от абстракции.

**Главная мысль**

DI в Angular — это не просто “удобно получить сервис”.

Это способ сделать код:

- менее связанным;
- проще тестируемым;
- легче расширяемым;
- более соответствующим SOLID;
- более безопасным для замены реализаций.

Самая важная связь с SOLID — это Dependency Inversion:

Компонент или сервис должен зависеть не от конкретной реализации, а от контракта/абстракции.

</td></tr></table>

</details>

<details>
<summary>Как разделять API service, state service и facade?</summary><br>
<table><tr><td>

**Короткий ответ**

Для маленькой feature три класса могут быть лишними. Разделение вводят, когда обязанности действительно различаются.
Компонент отвечает за rendering и UI events, а бизнес-правила не должны зависеть от DOM.

**Полный ответ**

Границы удобно проводить по причине изменения кода:

- API service знает URL, HTTP-контракт и преобразование DTO в модель приложения.
- State service владеет состоянием и правилами перехода между его значениями.
- Facade координирует прикладной сценарий: загрузить, обновить, обработать ошибку, сообщить о результате.

Например, сервер переименовывает `full_name` в `display_name`. Если модель клиента остается прежней, достаточно обновить
DTO и его преобразование в API service, не меняя шаблон, storage state и публичный API facade.

```ts
interface UserDto {
    id: string;
    full_name: string;
}

@Injectable()
export class UsersApi {
    private readonly http = inject(HttpClient);

    list() {
        return this.http
            .get<UserDto[]>('/api/users')
            .pipe(map((rows) => rows.map(({id, full_name}) => ({id, name: full_name}))));
    }
}
```

Команда facade может вызывать `api.list()`, при успехе передавать массив в `state.replace(users)`, а при ошибке
публиковать ошибку без потери ранее загруженных данных. State владеет коллекцией: например, копирует полученный массив
при записи, чтобы внешний код не мог добавить в него элемент без обновления signal. Если элементы тоже изменяемы,
копирования массива недостаточно.

Проверьте границы отдельно: HTTP-тест проверяет DTO, тест state проверяет переходы, тест facade проверяет неуспешный
запрос. Если сервис только проксирует один метод без координации и дополнительных правил, отдельные классы не
обязательны.

</td></tr></table>

</details>

<details>
<summary>Как диагностировать provider scope и случайные разные instances?</summary><br>
<table><tr><td>

**Короткий ответ**

Если сервис неожиданно хранит разное состояние в разных частях приложения, сначала проверяют, где он зарегистрирован:

**Полный ответ**

Если сервис неожиданно хранит разное состояние в разных частях приложения, сначала проверяют, где он зарегистрирован:

- `@Injectable({providedIn: 'root'})`;
- `ApplicationConfig.providers`;
- route-level `providers`;
- `providers` или `viewProviders` компонента/директивы;
- legacy `NgModule.providers`.

Angular всегда берет ближайший подходящий provider в иерархии injectors. Поэтому component provider может скрыть root
provider, а route provider может создать отдельный instance для lazy feature.

Практическая диагностика:

- найти все регистрации token через поиск по проекту;
- временно добавить уникальный readonly id в сервис и проверить, где создаются разные instances;
- посмотреть injector tree и providers в Angular DevTools;
- проверить lazy routes и component `providers`;
- убедиться, что shared module или barrel не регистрирует singleton service повторно.

Если сервис должен быть singleton, обычно достаточно `providedIn: 'root'` и отсутствия локальных providers для этого же
token.

</td></tr></table>

</details>

### Templates

<details>
<summary>Что такое интерполяция в Angular?</summary><br>
<table><tr><td>

**Короткий ответ**

Интерполяция {{ expression }} выводит вычисленное выражение в текст шаблона или строковое значение привязки.

**Полный ответ**

Интерполяция `{{ expression }}` связывает текст шаблона с данными компонента. Angular вычисляет выражение в контексте
шаблона и записывает его строковое представление в DOM. Если выражение читает signal, изменение signal позволяет Angular
обновить соответствующий шаблон.

```ts
import {Component, signal} from '@angular/core';

@Component({
    selector: 'app-greeting',
    template: `
        <p>{{ name() }}: {{ count() }}</p>
        <button
            type="button"
            (click)="count.update(increment)"
        >
            Добавить
        </button>
    `,
})
export class Greeting {
    readonly name = signal('Ада');
    readonly count = signal(0);
    readonly increment = (value: number) => value + 1;
}
```

При первом отображении получим «Ада: 0», после нажатия — «Ада: 1». Если значение равно `null` или `undefined`, в
текстовом выводе оно становится пустой строкой. HTML-разметка внутри строки отображается текстом, а не становится новыми
HTML-узлами. Для HTML существует отдельный binding `[innerHTML]` с правилами sanitization.

Вычисления в интерполяции могут повторяться при проверке шаблона. Не запускайте HTTP-запросы и другие побочные эффекты
из выражений; дорогое преобразование лучше вычислять отдельно.

См. [Angular: привязки текста, свойств и атрибутов](https://angular.dev/guide/templates/binding).

</td></tr></table>

</details>

<details>
<summary>Что такое template expression, template statement и какие операторы доступны?</summary><br>
<table><tr><td>

**Короткий ответ**

Template expression вычисляет значение для interpolation, property binding, class/style binding или pipe:

**Полный ответ**

Template expression вычисляет значение для interpolation, property binding, class/style binding или pipe:

```html
<button [disabled]="saving() || !form.valid">{{ user()?.name ?? 'Гость' }}</button>
```

Template statement выполняется в response на событие:

```html
<button (click)="save($event)">Сохранить</button>
```

В expression доступны обычные безопасные операции чтения: property access, method call без side effects, arithmetic,
comparison, logical operators, `??`, optional chaining, ternary operator, pipe operator. Нельзя писать assignments,
создавать declarations, использовать `new`, `typeof`, `instanceof`, bitwise operators и тяжелую бизнес-логику.

Pipe имеет более низкий приоритет, чем ternary, поэтому неоднозначные выражения лучше группировать скобками:

```html
{{ isAdmin ? (name | uppercase) : 'guest' }}
```

</td></tr></table>

</details>

<details>
<summary>Какие способы использования шаблонов в Angular вы знаете?</summary><br>
<table><tr><td>

**Короткий ответ**

Шаблон можно задать:

**Полный ответ**

Шаблон можно задать:

- внешним файлом через `templateUrl`;
- inline-строкой через `template`;
- переиспользуемым фрагментом `<ng-template>`;
- переданным `TemplateRef`, например через content query или input;
- динамически вставленным через `ViewContainerRef`.

В шаблонах используются интерполяция, property/event binding, control flow `@if`, `@for`, `@switch`, pipes, template
reference variables и content projection через `<ng-content>`.

Для обычного компонента предпочтителен внешний `.html`, если шаблон не тривиален. Шаблон не должен содержать тяжелые
вычисления и побочные эффекты: подготовку данных лучше выполнять в компоненте, `computed()` или pipe.

</td></tr></table>

</details>

<details>
<summary>Как работают @if, @for, @switch и @let?</summary><br>
<table><tr><td>

**Короткий ответ**

Built-in control flow не требует CommonModule и лучше анализируется компилятором, чем legacy ngIf/ngFor.

**Полный ответ**

Встроенные блоки управляют созданием и обновлением представлений непосредственно в шаблоне:

- `@if` создает представление при истинном условии; поддерживает `@else if`, `@else` и локальный псевдоним `as`.
- `@for` сопоставляет элементы коллекции с представлениями по выражению `track`; `@empty` показывает отдельный блок для
  пустого списка.
- `@switch` сравнивает значения строго и выбирает соответствующую ветку без проваливания в следующую.
- `@let` объявляет локальный псевдоним выражения. Angular обновляет его значение вместе с шаблоном; это не одноразовое
  вычисление и не переменная, которой можно присвоить новое значение.

<!-- prettier-ignore -->
```html
@let user = currentUser();

@if (user) {
  @switch (user.role) {
    @case ("admin") {
      <app-admin />
    }
    @default {
      <app-profile [user]="user" />
    }
  }
} @else {
  <p>Войдите в аккаунт</p>
}
```

В этом примере компилятор сужает тип `user` внутри `@if`. Обратное направление не работает: локальная переменная,
объявленная внутри блока, недоступна снаружи, поскольку блок создает вложенную область шаблона. `@let` полезен для
повторного использования результата signal или pipe; для дорогих вычислений с кешированием лучше использовать
`computed`.

При миграции с `*ngIf/*ngFor` не нужен импорт CommonModule только ради этих конструкций, но используемые pipes и другие
директивы по-прежнему нужно импортировать. Проверяйте сохранение идентичности строк и состояние при изменении условия, а
не только визуально совпадающий шаблон.

[Документация Angular: control flow](https://angular.dev/guide/templates/control-flow),
[переменные](https://angular.dev/guide/templates/variables).

</td></tr></table>

</details>

<details>
<summary>Для чего нужен track в @for?</summary><br>
<table><tr><td>

**Короткий ответ**

track связывает элемент данных с DOM-view. При изменении массива Angular переиспользует существующие nodes и component
instances вместо пересоздания списка.

**Полный ответ**

Ключ определяет, какое существующее представление соответствует элементу после вставки, удаления или сортировки. Это
влияет не только на стоимость обновления DOM, но и на состояние дочернего экземпляра.

<!-- prettier-ignore -->
```html
@for (user of users(); track user.id) {
  <app-user [user]="user" />
} @empty {
  <p>Нет пользователей</p>
}
```

Представим строки A и B с полями ввода. Если пользователь набрал черновик в A, а затем список отсортировали как B, A, то
при `track user.id` DOM-узел A переместится вместе со своим состоянием. При `track $index` первый узел останется на
месте и получит данные B; незаписанное значение внутри него может ошибочно остаться от A.

![Сортировка с устойчивым ключом и по индексу](assets/for-track-identity.png)

Выбор ключа:

- `track user.id` — стабильный уникальный идентификатор, даже если сервер присылает новые объекты.
- `track user` — идентичность по ссылке; новые объекты из HTTP-ответа могут привести к пересозданию представлений.
- `track $index` — только для коллекции, порядок и состав которой не меняются.

Одинаковые ключи у разных элементов нарушают однозначное соответствие. Не используйте изменяемое имя, случайное значение
или вычисление нового объекта в качестве ключа. Кроме того, не полагайтесь на смену ключа как на способ принудительно
уничтожить компонент: `@for` может обновить привязки существующего представления при изменении свойства у того же
объекта.

В регрессионном тесте после сортировки сравнивайте не только текст строк, но и идентичность DOM-узла, локальный черновик
и фокус.

[Документация Angular: track](https://angular.dev/guide/templates/control-flow#why-is-track-in-for-blocks-important).

</td></tr></table>

</details>

<details>
<summary>В чем разница между структурной и атрибутной директивой, назовите встроенные директивы?</summary><br>
<table><tr><td>

**Короткий ответ**

Структурные директивы управляют структурой представления: создают, удаляют или повторяют embedded views. Классические
примеры — NgIf, NgFor, NgSwitch, пользовательская директива на .

**Полный ответ**

**Структурные директивы** управляют структурой представления: создают, удаляют или повторяют embedded views.
Классические примеры — `NgIf`, `NgFor`, `NgSwitch`, пользовательская директива на `<ng-template>`.

В Angular 19–22 для обычных условий и циклов используют встроенный control flow:

<!-- prettier-ignore -->
```html
@if (user()) {
  <app-profile [user]="user()" />
}

@for (item of items(); track item.id) {
  <app-item [item]="item" />
} @empty {
  <p>Список пуст</p>
}
```

`@if`, `@for` и `@switch` встроены в синтаксис шаблонов и не требуют импорта `CommonModule`.

**Атрибутные директивы** изменяют поведение или свойства существующего элемента. Примеры: `RouterLink`, `NgModel`,
собственная `appTooltip`.

Для классов и стилей предпочтительны прямые bindings:

```html
<button
    [class.active]="isActive()"
    [style.width.px]="width()"
>
    ...
</button>
```

`NgClass`, `NgStyle`, `*ngIf` и `*ngFor` остаются поддерживаемыми для существующего кода, но не являются первым выбором
для новых шаблонов.

</td></tr></table>

</details>

<details>
<summary>Чем hidden отличается от @if или *ngIf?</summary><br>
<table><tr><td>

**Короткий ответ**

[hidden] оставляет элемент в DOM и обычно скрывает его CSS-правилом display: none. Компоненты, директивы, forms,
listeners и состояние внутри такого элемента продолжают существовать.

**Полный ответ**

Решение зависит от того, нужен ли экземпляр компонента после переключения видимости.

<!-- prettier-ignore -->
```html
<app-editor [hidden]="!visible()" />

@if (visible()) {
  <app-editor />
}
```

В первом случае элемент остается в DOM. Обычно браузер не отображает его, но экземпляр редактора, зарегистрированные
обработчики, подписки и локальный черновик остаются. CSS может переопределить визуальное скрытие, поэтому `hidden` не
является защитой данных.

Во втором случае при переходе условия в false Angular удаляет представление и вызывает lifecycle cleanup дочерних
компонентов. Подписки, привязанные к их `DestroyRef` через `takeUntilDestroyed()`, завершатся; произвольные таймеры или
вручную зарегистрированные глобальные listeners нужно очищать отдельно. При повторном включении создается новый
редактор. Состояние, намеренно вынесенное в более долгоживущий сервис или родителя, при этом может сохраниться.

Практический пример: скрываем часто переключаемые вкладки с незаписанными данными, если стоимость поддержки их состояния
приемлема. Условно создаем тяжелый график, который не должен работать в закрытом состоянии. В обоих случаях проверяем
фокус и доступность; визуальное скрытие не заменяет правильное управление фокусом.

В тесте вводим текст, выключаем условие, проверяем вызов `ngOnDestroy` и затем включаем его снова. У `hidden` прежний
экземпляр и текст должны сохраниться, у `@if` появится новый экземпляр с начальным состоянием, если черновик не
сохранялся отдельно.

[Документация Angular: lifecycle](https://angular.dev/guide/components/lifecycle#ngondestroy).

</td></tr></table>

</details>

<details>
<summary>Для чего нужны директивы ng-template, ng-container, ng-content?</summary><br>
<table><tr><td>

**Короткий ответ**

В современном Angular:

**Полный ответ**

В современном Angular:

- `<ng-template>` хранит неотрендеренный `TemplateRef`, который можно создать позже через `ViewContainerRef`,
  `NgTemplateOutlet` или пользовательскую структурную директиву.
- `<ng-container>` группирует элементы, не добавляя лишний DOM-узел. С `@if` и `@for` он нужен реже, но полезен для
  `ngTemplateOutlet`, `ngComponentOutlet` и DI-границ.
- `<ng-content>` задает compile-time content projection. Для нескольких областей используют `select`.

<!-- prettier-ignore -->
```html
@if (lessons(); as items) {
  @for (lesson of items; track lesson.id) {
    <app-lesson [lesson]="lesson" />
  }
} @else {
  <ng-container [ngTemplateOutlet]="loading" />
}

<ng-template #loading>Загрузка...</ng-template>
```

Ниже приведен legacy-синтаксис `*ngIf/*ngFor`, который все еще встречается в проектах до миграции на built-in control
flow.

**1. ng-template**

`<template>` — это механизм для отложенного рендера клиентского контента, который не отображается во время загрузки, но
может быть инициализирован при помощи JavaScript.

Template можно представить себе как фрагмент контента, сохраненный для последующего использования в документе. Хотя
парсер и обрабатывает содержимое элемента `template` во время загрузки страницы, он делает это только чтобы убедиться в
валидности содержимого; само содержимое при этом не отображается.

`<ng-template>` - является имплементацией стандартного элемента template, данный элемент появился с четвертой версии
Angular, это было сделано с точки зрения совместимости со встраиваемыми на страницу template элементами, которые могли
попасть в шаблон ваших компонентов по тем или иным причинам.

Пример:

```html
<div
    *ngIf="lessons; else loading"
    class="lessons-list"
>
    ...
</div>

<ng-template #loading>
    <div>Loading...</div>
</ng-template>
```

**2. ng-container**

`<ng-container>` - это логический контейнер, который может использоваться для группировки узлов, но не отображается в
дереве DOM как узел (node).

На самом деле структурные директивы (*ngIf, *ngFor, …) являются синтаксическим сахаром для наших шаблонов. В реальности,
данные шаблоны трансформируются в такие конструкции:

```html
<ng-template
    [ngIf]="lessons"
    [ngIfElse]="loading"
>
    <div class="lessons-list">...</div>
</ng-template>

<ng-template #loading>
    <div>Loading...</div>
</ng-template>
```

Но что делать, если я хочу применить несколько структурных директив? (спойлер: к сожалению, так нельзя сделать)

```html
<div
    *ngFor="let lesson of lessons"
    *ngIf="lessons"
    class="lesson"
>
    <div class="lesson-detail">{{ lesson | json }}</div>
</div>
```

```
Uncaught Error: Template parse errors:
Can't have multiple template bindings on one element. Use only one attribute
named 'template' or prefixed with *
```

Но можно сделать так:

```html
<div *ngIf="lessons">
    <div
        *ngFor="let lesson of lessons"
        class="lesson"
    >
        <div class="lesson-detail">{{ lesson | json }}</div>
    </div>
</div>
```

Однако, чтобы избежать необходимости создавать дополнительный div, мы можем вместо этого использовать директиву
ng-container:

```html
<ng-container *ngIf="lessons">
    <div
        *ngFor="let lesson of lessons"
        class="lesson"
    >
        <div class="lesson-detail">{{ lesson | json }}</div>
    </div>
</ng-container>
```

Как мы видим, директива ng-container предоставляет нам элемент, в котором мы можем использовать структурную директиву,
без необходимости создавать дополнительный элемент.

Еще пара примечательных примеров, если все же вы хотите использовать ng-template вместо ng-container, по определенным
правилам вы не сможете использовать полную конструкцию структурных директив.

Вы можете писать либо так:

```html
<div class="mainWrap">
    <ng-container *ngIf="true">
        <h2>Title</h2>
        <div>Content</div>
    </ng-container>
</div>
```

Либо так:

```html
<div class="mainWrap">
    <ng-template [ngIf]="true">
        <h2>Title</h2>
        <div>Content</div>
    </ng-template>
</div>
```

На выходе, при рендеринге будет одно и тоже:

```html
<div class="mainWrap">
    <h2>Title</h2>
    <div>Content</div>
</div>
```

**3. ng-content**

`<ng-content>` - позволяет внедрять родительским компонентам html-код в дочерние компоненты.

Здесь на самом деле, немного сложнее уже чем с ng-template, ng-container. Так как ng-content решает задачу проецирования
контента в ваши веб-компоненты. Веб-компоненты состоят из нескольких отдельных технологий. Вы можете думать о
Веб-компонентах как о переиспользуемых виджетах пользовательского интерфейса, которые создаются с помощью открытых
веб-технологий. Они являются частью браузера и поэтому не нуждаются во внешних библиотеках, таких как jQuery или Dojo.
Существующий Веб-компонент может быть использован без написания кода, просто путем импорта выражения на HTML-страницу.
Веб-компоненты используют новые или разрабатываемые стандартные возможности браузера.

Давайте представим ситуацию от обратного, нам нужно параметризовать наш компонент. Мы хотим сделать так, чтобы на вход в
компонент мы могли передать какие-либо статичные данные. Это можно сделать несколькими способами.

comment.component.ts:

```ts
@Component({
    selector: 'comment',
    template: `
        <h1>Комментарий:</h1>
        <p>{{ data }}</p>
    `,
})
export class CommentComponent {
    readonly data = input.required<string>();
}
```

app.component.html

<!-- prettier-ignore -->
```html
@for (message of comments(); track message.id) {
  <comment [data]="message.text" />
}
```

Но можно поступить и другим путем.

comment.component.ts:

```ts
@Component({
    selector: 'comment',
    template: `
        <h1>Комментарий:</h1>
        <ng-content></ng-content>
    `,
})
export class CommentComponent {}
```

app.component.html

<!-- prettier-ignore -->
```html
@for (message of comments(); track message.id) {
  <comment>
    <p>{{ message.text }}</p>
  </comment>
}
```

Конечно, эти примеры плохо демонстрируют подводные камни, свои плюсы и минусы. Но второй способ демонстрирует подход при
работе, когда мы оперируем независимыми абстракциями и можем проецировать контент внутрь наших компонентов (подход
веб-компонентов).

</td></tr></table>

</details>

<details>
<summary>Что такое standalone component и чем он отличается от NgModule-подхода?</summary><br>
<table><tr><td>

**Короткий ответ**

Standalone-компонент напрямую импортирует зависимости шаблона через imports и не требует объявления в NgModule.

**Полный ответ**

У standalone-компонента есть собственная область видимости шаблона: `imports` содержит компоненты, директивы, пайпы или
NgModule, чьи exports нужны в этом шаблоне.

```ts
@Component({
    selector: 'app-profile',
    imports: [DatePipe, RouterLink],
    templateUrl: './profile.html',
})
export class ProfileComponent {}
```

Если родитель импортирует `ProfileComponent`, ему не становятся автоматически доступны DatePipe и RouterLink в
собственном шаблоне. Если ему нужен `RouterLink`, он объявляет его в своих imports. Библиотека с `standalone: false`
по-прежнему подключается через экспортирующий NgModule.

С Angular 19 standalone является значением по умолчанию. Это не означает, что десять standalone-компонентов обязательно
создадут десять чанков: статический импорт остается статической зависимостью; для отложенной загрузки нужна
соответствующая граница, например `loadComponent` или `@defer`.

[Документация Angular](https://angular.dev/guide/components) разделяет зависимости шаблона и DI. Сервис, предоставляемый
на уровне приложения через `providedIn: 'root'`, не нужно добавлять в imports компонента. Для миграции старого проекта
можно переводить компоненты постепенно, оставляя нужные NgModule.

</td></tr></table>

</details>

### Templates и content projection

<details>
<summary>Что такое template reference variable?</summary><br>
<table><tr><td>

**Короткий ответ**

Template reference variable объявляется через #name и дает доступ к DOM-элементу, директиве, компоненту или
экспортированному API директивы внутри текущего шаблона.

**Полный ответ**

Синтаксис `#name` создает ссылку внутри текущей области видимости шаблона. Для обычного DOM-элемента это сам элемент;
если ссылка стоит на компоненте, по умолчанию она указывает на экземпляр компонента. На директиву можно сослаться через
ее `exportAs`.

```ts
import {Component, Directive, signal} from '@angular/core';

@Directive({selector: '[appToggle]', exportAs: 'appToggle'})
export class Toggle {
    readonly active = signal(false);

    switch(): void {
        this.active.update((value) => !value);
    }
}

@Component({
    selector: 'app-reference-demo',
    imports: [Toggle],
    template: `
        <input #emailInput />
        <button
            type="button"
            (click)="emailInput.focus()"
        >
            Фокус
        </button>
        <button
            type="button"
            appToggle
            #toggle="appToggle"
            (click)="toggle.switch()"
        >
            {{ toggle.active() }}
        </button>
    `,
})
export class ReferenceDemo {}
```

`#emailInput` здесь имеет тип HTMLInputElement при строгой проверке шаблона, а `#toggle` — Toggle. Это разные сущности,
хотя синтаксис ссылок похож. Ссылка, объявленная внутри `@if`, `@for` или `ng-template`, не доступна из внешней области
видимости. Если элемент нужен из класса, используйте query, например `viewChild('emailInput')`.

Не храните бизнес-состояние в DOM через ссылку: такой элемент может исчезнуть при рендеринге. Ссылка удобна для операций
интерфейса (например, фокуса), а данные обычно принадлежат компоненту.

См. [Angular: переменные в шаблонах](https://angular.dev/guide/templates/variables).

</td></tr></table>

</details>

<details>
<summary>Чем property binding отличается от interpolation?</summary><br>
<table><tr><td>

**Короткий ответ**

Interpolation {{ value }} удобна для текста и строковых значений. Property binding [property]="value" передает значение
в DOM property, directive input или component input без обязательного приведения к строке.

**Полный ответ**

Property binding `[name]="expression"` передает результат выражения непосредственно свойству элемента либо входу
компонента/директивы. Интерполяция преобразует значения выражений в строку; она особенно удобна для текстового
содержимого и составных строк.

```ts
import {Component, input, signal} from '@angular/core';

@Component({selector: 'app-count', template: '{{ value() + 1 }}'})
export class Count {
    readonly value = input.required<number>();
}

@Component({
    selector: 'app-property-demo',
    imports: [Count],
    template: `
        <p>Количество: {{ count() }}</p>
        <app-count [value]="count()" />
        <button [disabled]="saving()">Сохранить</button>
    `,
})
export class PropertyDemo {
    readonly count = signal(2);
    readonly saving = signal(false);
}
```

Дочерний компонент получает число 2 и отображает 3. Если вместо `[value]="count()"` написать `value="{{ count() }}"`,
результат будет строкой, и строгая проверка шаблонов отклонит несовместимый вход (без преобразования input). Числовые,
булевы и объектные входы обычно нужно передавать property binding.

Соблюдайте соглашение даже для DOM: `[disabled]="false"` отключает состояние блокировки через свойство, а текстовая
запись `disabled="false"` присутствует как HTML-атрибут и блокирует кнопку.

См. [Angular: динамические привязки](https://angular.dev/guide/templates/binding).

</td></tr></table>

</details>

<details>
<summary>Чем property binding отличается от attribute binding?</summary><br>
<table><tr><td>

**Короткий ответ**

Property binding меняет runtime-свойство элемента или input директивы. Attribute binding [attr.name] меняет HTML
attribute и нужен там, где нет DOM property или важна именно строка атрибута, например ARIA и SVG.

**Полный ответ**

Свойство DOM и HTML-атрибут не всегда одно и то же. Property binding работает с JS-свойством живого элемента или Angular
input, а `[attr.name]` устанавливает значение атрибута через renderer. Это важно для ARIA, SVG и булевых HTML-атрибутов.

```ts
import {Component, signal} from '@angular/core';

@Component({
    selector: 'app-binding-demo',
    template: `
        <button
            [disabled]="disabled()"
            [attr.aria-expanded]="expanded()"
        >
            Меню
        </button>
        <button [attr.disabled]="disabled() ? '' : null">Действие</button>
    `,
})
export class BindingDemo {
    readonly disabled = signal(false);
    readonly expanded = signal<boolean | null>(null);
}
```

При `disabled() === false` обе кнопки доступны. Для первой Angular записывает boolean в свойство, для второй удаляет
атрибут. Если написать `[attr.disabled]="false"`, в DOM появится `disabled="false"`: для булева HTML-атрибута само
присутствие означает true. Для `aria-expanded` строка "false" нормальна; `null` удаляет атрибут, что имеет другой смысл.

Различайте и входы директив: `[someInput]` может направить данные в директиву, `[attr.someInput]` — в DOM. Это не
взаимозаменяемые способы передачи данных.

См. [Angular: свойства и атрибуты](https://angular.dev/guide/templates/binding).

</td></tr></table>

</details>

<details>
<summary>Как использовать input/output aliasing?</summary><br>
<table><tr><td>

**Короткий ответ**

Alias меняет публичное имя binding-а в шаблоне, но не имя свойства в классе. Это полезно для совместимости, более
понятного template API или директив, где input совпадает с selector.

**Полный ответ**

Alias задает публичное имя, не меняя имя поля в TypeScript. Например, при миграции библиотеки поле `value` может
сохранить прежнее публичное имя `rating`:

```ts
@Component({
    selector: 'app-rating',
    template: '<button (click)="valueChange.emit(value() + 1)">{{ value() }}</button>',
})
export class RatingComponent {
    readonly value = input(0, {alias: 'rating'});
    readonly valueChange = output<number>({alias: 'ratingChange'});
}
```

```html
<app-rating
    [rating]="score()"
    (ratingChange)="score.set($event)"
/>
```

Angular проверяет шаблон по публичному контракту: `[value]` здесь не является input. Внутри класса читаем `value()` и
вызываем `valueChange.emit(...)`. При ручном input/output нужно самостоятельно выдать новое значение; Angular не создает
пару только из-за совпадения имен.

Если нужен изменяемый двусторонний контракт, можно использовать [`model()`](https://angular.dev/api/core/model):

```ts
readonly value = model(0, {alias: 'rating'});

// В обработчике события:
increase(): void {
    this.value.update((n) => n + 1);
}
```

Angular создает публичный output `ratingChange` на основе alias. У потребителя `[(rating)]="score"`, где score может
быть writable signal. Передавать `score()` в двустороннюю привязку нельзя: нужно место, куда записать значение. Алиас не
создает два публичных имени автоматически; переименование публичного binding-а может сломать клиентов. См.
[input aliases](https://angular.dev/guide/components/inputs) и
[output aliases](https://angular.dev/guide/components/outputs).

</td></tr></table>

</details>

<details>
<summary>Чем ng-content, ng-container и ng-template отличаются друг от друга?</summary><br>
<table><tr><td>

**Короткий ответ**

ng-content проецирует внешний контент в компонент и не создает runtime-шаблон. ng-container группирует узлы без лишнего
DOM-элемента. ng-template хранит неотрендеренный TemplateRef, который можно создать позднее.

**Полный ответ**

`ng-content` — место проекции содержимого из родительского шаблона. Оно определяет, куда Angular вставляет узлы
потребителя компонента. `ng-container` — логическая группа без собственного HTML-элемента (может содержать директивы).
`ng-template` — декларация фрагмента, из которого Angular может создать одну или несколько embedded views.

```ts
import {Component} from '@angular/core';

@Component({
    selector: 'app-panel',
    template: `
        <section>
            <header><ng-content select="[panelTitle]">Без заголовка</ng-content></header>
            <ng-content />
        </section>
    `,
})
export class Panel {}

@Component({
    selector: 'app-panel-demo',
    imports: [Panel],
    template: `
        <app-panel>
            <h2 panelTitle>Профиль</h2>
            <ng-container>
                <p>Имя: Ада</p>
                <p>Роль: разработчик</p>
            </ng-container>
        </app-panel>
    `,
})
export class PanelDemo {}
```

Заголовок попадает в слот по селектору, остальные узлы — в слот без селектора. `ng-container` не добавляет в секцию
лишний div. Источник данных проецируемого фрагмента остается у родителя, а не у Panel.

![Проекция заголовка и содержимого из шаблона родителя в два слота панели](assets/projection-container-template.png)

Нельзя считать условное скрытие `ng-content` гарантией ленивого создания содержимого: Angular обрабатывает проекцию
иначе. Для отложенного создания используйте `ng-template` с `NgTemplateOutlet` или `ViewContainerRef`. Если у компонента
нет обычного слота, не подходящие к именованным слотам узлы не будут отображены.

См. [Angular: проекция контента](https://angular.dev/guide/components/content-projection),
[ng-container](https://angular.dev/guide/templates/ng-container) и
[ng-template](https://angular.dev/guide/templates/ng-template).

</td></tr></table>

</details>

<details>
<summary>Как выбрать элемент внутри template и как работают ViewChild / ContentChild?</summary><br>
<table><tr><td>

**Короткий ответ**

Для доступа к элементу внутри шаблона можно использовать template reference variable:

**Полный ответ**

Для доступа к элементу внутри шаблона можно использовать template reference variable:

```html
<input #searchInput />
```

Из класса компонента используют view queries для собственного шаблона и content queries для projected content:

```ts
export class SearchComponent {
    readonly searchInput = viewChild<ElementRef<HTMLInputElement>>('searchInput');
    readonly projectedAction = contentChild(ActionDirective);
}
```

`ViewChild`/`viewChild()` ищет в view компонента. `ContentChild`/`contentChild()` ищет в контенте, переданном через
`<ng-content>`.

В новых компонентах signal queries обычно удобнее decorator queries: они типизированы как signals и обновляются
реактивно. В legacy `@ViewChild` флаг `static` нужен был для выбора момента разрешения query; в современном коде часто
проще перейти на signal queries или читать decorator query после соответствующего lifecycle hook.

</td></tr></table>

</details>

<details>
<summary>Почему вызов функции в template может быть проблемой?</summary><br>
<table><tr><td>

**Короткий ответ**

Template expression может выполняться много раз при проверках. Если функция тяжелая, создает новые объекты или имеет
побочные эффекты, UI станет медленнее и поведение будет непредсказуемым.

**Полный ответ**

Angular повторно вычисляет привязки при проверке представления, а не только при изменении аргументов обычного метода.
Поэтому вызов `filter()` в template может заново выделять массив при каждом проходе и передавать дочернему
OnPush-компоненту новую ссылку, даже если исходные данные прежние. Вызов с побочным эффектом еще опаснее: количество
проверок не является контрактом приложения.

Для производного списка из signals лучше один раз описать зависимость:

```ts
import {Component, computed, signal} from '@angular/core';

@Component({
    selector: 'app-search',
    template: '@for (item of visible(); track item.id) {<p>{{ item.name }}</p>}',
})
export class Search {
    readonly items = signal([
        {id: 1, name: 'Angular'},
        {id: 2, name: 'React'},
    ]);
    readonly query = signal('ang');
    readonly visible = computed(() =>
        this.items().filter((item) =>
            item.name.toLowerCase().includes(this.query().toLowerCase()),
        ),
    );
}
```

Вызов `visible()` в шаблоне допустим: это чтение memoized signal, не обычное вычисление массива. Пока реально
прочитанные зависимости не меняются, результат сохраняет ссылку. Не мутируйте массив внутри signal без обновления
ссылки. Маленький чистый getter не стоит автоматически переписывать на computed; сначала оцените частоту проверок и
стоимость. [Signals](https://angular.dev/guide/signals).

</td></tr></table>

</details>

<details>
<summary>Что будет, если несколько раз использовать async pipe на одном cold Observable?</summary><br>
<table><tr><td>

**Короткий ответ**

Каждый async pipe создает отдельную подписку. Для cold Observable, например HttpClient, это может означать несколько
одинаковых запросов.

**Полный ответ**

Каждый отдельный экземпляр `AsyncPipe` управляет своей подпиской. Холодный Observable запускает работу при каждой
подписке: например, два выражения `{{ total$ | async }}` могут запустить два HTTP-запроса, если `total$` создан на
основе HttpClient без sharing. Создание Observable в сервисе само по себе этого не предотвращает.

Если значение используется дважды в одном представлении, можно переиспользовать одну привязку:

```html
@let total = total$ | async;
@if (total !== null) {
    <strong>{{ total }}</strong>
    <span>Итого: {{ total }}</span>
}
```

Явно проверяем null, потому что число 0 является валидным результатом; условие `@if (total)` скрыло бы его. `@let` не
является общим кешем для разных компонентов: его область ограничена view и потомками. Для независимых потребителей нужен
согласованный lifecycle источника, например `shareReplay({bufferSize: 1, refCount: true})` во владельце потока. Нельзя
считать его универсальным HTTP-кешем: при повторной подписке поведение зависит от завершения источника и политики
сброса. [Template variables](https://angular.dev/guide/templates/variables).

</td></tr></table>

</details>

### Компоненты, директивы, сервисы и pipes

<details>
<summary>Что такое директива, компонент, модуль, сервис, пайп в Angular и для чего они нужны?</summary><br>
<table><tr><td>

**Короткий ответ**

Компонент — директива с собственным шаблоном. В Angular 19+ компоненты standalone по умолчанию и напрямую импортируют
зависимости шаблона в imports. - Директива добавляет поведение существующему элементу или шаблону. - Сервис
инкапсулирует состояние, бизнес-логику, data access или интеграцию и обычно получается через inject(). - Pipe выполняет
чистое преобразование значения для отображения в шаблоне.

**Полный ответ**

- **Компонент** — директива с собственным шаблоном. В Angular 19+ компоненты standalone по умолчанию и напрямую
  импортируют зависимости шаблона в `imports`.
- **Директива** добавляет поведение существующему элементу или шаблону.
- **Сервис** инкапсулирует состояние, бизнес-логику, data access или интеграцию и обычно получается через `inject()`.
- **Pipe** выполняет чистое преобразование значения для отображения в шаблоне.
- **NgModule** группирует declarations/providers в legacy-архитектуре. Он остается поддерживаемым, но для нового
  приложения базовой моделью являются standalone APIs, `bootstrapApplication()` и route-level providers.

</td></tr></table>

</details>

<details>
<summary>Что такое директива и как создать собственную?</summary><br>
<table><tr><td>

**Короткий ответ**

Директивы бывают трех видов: компонент, структурные и атрибутные (см. выше).

**Полный ответ**

Директивы бывают трех видов: компонент, структурные и атрибутные (см. выше).

Современная атрибутная директива использует `inject()`, signal input и объект `host`:

```ts
@Directive({
    selector: '[appHighlight]',
    host: {
        '(mouseenter)': 'active.set(true)',
        '(mouseleave)': 'active.set(false)',
        '[style.backgroundColor]': 'active() ? color() : null',
    },
})
export class HighlightDirective {
    readonly color = input('yellow', {alias: 'appHighlight'});
    readonly active = signal(false);
}
```

В новом коде объект `host` предпочтительнее `@HostBinding` и `@HostListener`. Прямое изменение DOM через
`ElementRef.nativeElement` используют только когда declarative binding или `Renderer2` не решают задачу.

Пользовательская структурная директива работает с `TemplateRef` и `ViewContainerRef`:

```ts
@Directive({
    selector: '[appUnless]',
})
export class UnlessDirective {
    private readonly template = inject(TemplateRef<unknown>);
    private readonly container = inject(ViewContainerRef);
    private readonly condition = input.required<boolean>({alias: 'appUnless'});

    constructor() {
        effect(() => {
            this.container.clear();

            if (!this.condition()) {
                this.container.createEmbeddedView(this.template);
            }
        });
    }
}
```

Для обычных условий собственная структурная директива не нужна: используйте `@if`. Она оправдана, когда инкапсулирует
повторяемое доменное поведение.

Через CLI директиву создают командой:

```bash
ng generate directive shared/highlight
```

</td></tr></table>

</details>

<details>
<summary>Расскажите об основных параметрах @NgModule, @Component, @Directive, @Injectable, @Pipe</summary><br>
<table><tr><td>

**Короткий ответ**

В Angular 19–22 основной подход — standalone. Компоненты, директивы и pipes standalone по умолчанию; standalone: true
обычно не пишут.

**Полный ответ**

В Angular 19–22 основной подход — standalone. Компоненты, директивы и pipes standalone по умолчанию; `standalone: true`
обычно не пишут.

Основные параметры:

- `@Component`: `selector`, `template`/`templateUrl`, `styles`/`styleUrl`, `imports`, `providers`, `viewProviders`,
  `changeDetection`, `encapsulation`, `host`.
- `@Directive`: `selector`, `providers`, `host`, `exportAs`.
- `@Injectable`: `providedIn`.
- `@Pipe`: `name`, `pure`.

Inputs, outputs и queries в новом коде объявляют в классе:

```ts
@Component({
    selector: 'app-user-card',
    imports: [DatePipe],
    templateUrl: './user-card.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: {
        '[class.selected]': 'selected()',
    },
})
export class UserCardComponent {
    readonly user = input.required<User>();
    readonly selected = input(false);
    readonly selectedChange = output<boolean>();
    readonly menu = viewChild(MenuComponent);
}
```

`NgModule` остается поддерживаемым для legacy-кода и некоторых библиотек. Его основные поля: `declarations`, `imports`,
`exports`, `providers` и `bootstrap`. Ivy как отдельная тема собеседования сейчас скорее historical topic:
`entryComponents`, `ComponentFactoryResolver` и `moduleId` в современном Ivy-приложении не нужны.

</td></tr></table>

</details>

<details>
<summary>Что такое динамические компоненты и как их можно использовать в Angular?</summary><br>
<table><tr><td>

**Короткий ответ**

Динамические компоненты создаются во время выполнения. Типичные случаи: dialogs, overlays, notifications и
конфигурируемые widgets.

**Полный ответ**

Динамические компоненты создаются во время выполнения. Типичные случаи: dialogs, overlays, notifications и
конфигурируемые widgets.

В Angular 19–22 есть три основных варианта:

1. `@defer` — лениво загрузить тяжелую часть шаблона.
2. `NgComponentOutlet` — выбрать тип компонента в шаблоне.
3. `ViewContainerRef.createComponent()` — создать компонент императивно.

```ts
@Component({
    selector: 'app-dialog-host',
    template: `
        <ng-container #container />
    `,
})
export class DialogHostComponent {
    private readonly container = viewChild.required('container', {
        read: ViewContainerRef,
    });

    open(): void {
        const componentRef = this.container().createComponent(UserDialogComponent);

        componentRef.setInput('userId', '42');
        componentRef.instance.closed.subscribe(() => componentRef.destroy());
    }
}

export class UserDialogComponent {
    readonly userId = input.required<string>();
    readonly closed = output<void>();
}
```

Для глобальных overlays обычно используют Angular CDK Overlay или API UI-kit. `ComponentFactoryResolver` и
`entryComponents` относятся к legacy-подходу.

</td></tr></table>

</details>

<details>
<summary>Как применить анимацию к компонентам?</summary><br>
<table><tr><td>

**Короткий ответ**

В Angular 20.2+ для нового кода рекомендуются CSS-анимации и compiler APIs animate.enter / animate.leave.

**Полный ответ**

В Angular 20.2+ для нового кода рекомендуются CSS-анимации и compiler APIs `animate.enter` / `animate.leave`.

<!-- prettier-ignore -->
```html
@if (isOpen()) {
  <section animate.enter="dialog-enter" animate.leave="dialog-leave">
    ...
  </section>
}
```

```css
.dialog-enter {
    animation: fade-in 180ms ease-out;
}

.dialog-leave {
    animation: fade-out 120ms ease-in;
}
```

Для сложной timeline-анимации можно передать функцию и интегрировать GSAP или другую библиотеку. Нужно учитывать
`prefers-reduced-motion`.

Legacy DSL из `@angular/animations` с `trigger`, `state` и `transition` deprecated, но может встречаться в существующих
приложениях.

</td></tr></table>

</details>

### Angular low-level API

<details>
<summary>Что такое TemplateRef?</summary><br>
<table><tr><td>

**Короткий ответ**

TemplateRef представляет неотрендеренный фрагмент шаблона, обычно содержимое `<ng-template>`. Сам по себе он ничего не
показывает.

**Полный ответ**

`TemplateRef<C>` представляет объявленный Angular-фрагмент и его исходное окружение привязок. Вместо готового DOM он
хранит описание, из которого можно создать embedded view. При создании view передают контекст типа `C`; локальные
переменные `let-...` получают значения из него, а выражения фрагмента также могут обращаться к месту объявления.

```ts
import {NgTemplateOutlet} from '@angular/common';
import {Component} from '@angular/core';

@Component({
    selector: 'app-template-demo',
    imports: [NgTemplateOutlet],
    template: `
        <ng-template
            #label
            let-name
            let-index="index"
        >
            <p>{{ index }}. {{ name }} ({{ suffix }})</p>
        </ng-template>
        <ng-container
            [ngTemplateOutlet]="label"
            [ngTemplateOutletContext]="{$implicit: 'Ада', index: 1}"
        />
        <ng-container
            [ngTemplateOutlet]="label"
            [ngTemplateOutletContext]="{$implicit: 'Иван', index: 2}"
        />
    `,
})
export class TemplateDemo {
    readonly suffix = 'сотрудник';
}
```

Здесь одно объявление порождает два разных представления; `$implicit` соответствует `let-name`, именованное поле
контекста — `let-index="index"`. `suffix` берется из объявившего фрагмент компонента. Само объявление `ng-template` не
отображает абзац.

![Одно объявление ng-template создает два представления с разными контекстами](assets/template-ref-context-views.png)

Так можно передать в таблицу шаблон ячейки или в список шаблон элемента. Для строго типизированных контекстов
собственных структурных директив используют `ngTemplateContextGuard`; тип аргумента `TemplateRef<C>` сам по себе не
проверяет все переменные `let-` в шаблоне потребителя.

См. [Angular: фрагменты шаблона](https://angular.dev/guide/templates/ng-template) и
[TemplateRef](https://angular.dev/api/core/TemplateRef).

</td></tr></table>

</details>

<details>
<summary>Что такое ViewContainerRef?</summary><br>
<table><tr><td>

**Короткий ответ**

ViewContainerRef - контейнер для динамических views. Через него создают embedded views из TemplateRef или компоненты
через createComponent().

**Полный ответ**

`ViewContainerRef` управляет упорядоченным набором views в конкретной точке дерева представлений. Это не обычный
DOM-контейнер: если якорь — `ng-container`, созданные DOM-узлы появляются рядом с ним, без дополнительного
HTML-элемента.

```ts
import {Component, TemplateRef, ViewContainerRef, viewChild} from '@angular/core';

interface RowContext {
    $implicit: string;
}

@Component({
    selector: 'app-container-demo',
    template: `
        <ng-template
            #row
            let-name
        >
            <p>{{ name }}</p>
        </ng-template>
        <ng-container #slot />
        <button
            type="button"
            (click)="add()"
        >
            Добавить
        </button>
        <button
            type="button"
            (click)="clear()"
        >
            Очистить
        </button>
    `,
})
export class ContainerDemo {
    private readonly row = viewChild.required<TemplateRef<RowContext>>('row');
    private readonly slot = viewChild.required('slot', {read: ViewContainerRef});

    add(): void {
        this.slot().createEmbeddedView(this.row(), {$implicit: 'Ада'});
    }

    clear(): void {
        this.slot().clear();
    }
}
```

Каждое нажатие «Добавить» создает отдельный view с собственным контекстом, а `clear()` уничтожает все views в этом
контейнере. `remove(index)` уничтожает выбранный view; `detach(index)` только извлекает его, поэтому владелец должен
затем вставить view обратно или вызвать `destroy()`. `createComponent()` создает host view динамического компонента.

Не нужно хранить созданные views после уничтожения контейнера или вручную удалять их DOM-узлы. Для простой условной
разметки используйте `@if`, для декларативного фрагмента — `NgTemplateOutlet`: ручное управление удобно, когда
действительно нужны порядок и жизненный цикл views.

См. [Angular: ViewContainerRef](https://angular.dev/api/core/ViewContainerRef).

</td></tr></table>

</details>

<details>
<summary>Чем ViewChild отличается от ContentChild?</summary><br>
<table><tr><td>

**Короткий ответ**

ViewChild ищет элемент, директиву или компонент внутри собственного view шаблона компонента. ContentChild ищет в
контенте, который родитель спроецировал через `<ng-content>`.

**Полный ответ**

View query ищет совпадение в собственном шаблоне компонента, а content query — среди содержимого, переданного этому
компоненту родителем. Ни одна query не проникает во внутренний шаблон вложенного компонента.

```ts
import {Component, ElementRef, contentChild, signal, viewChild} from '@angular/core';

@Component({
    selector: 'app-query-panel',
    template: `
        <ng-content />
        @if (show()) {
            <button
                #inside
                type="button"
            >
                Скрываемая
            </button>
        }
        <button
            type="button"
            (click)="show.update(toggle)"
        >
            Переключить
        </button>
    `,
})
export class QueryPanel {
    readonly show = signal(true);
    readonly toggle = (show: boolean) => !show;
    readonly own = viewChild<ElementRef<HTMLButtonElement>>('inside');
    readonly projected = contentChild<ElementRef<HTMLSpanElement>>('projected');
}

@Component({
    selector: 'app-query-demo',
    imports: [QueryPanel],
    template: '<app-query-panel><span #projected>Содержимое</span></app-query-panel>',
})
export class QueryDemo {}
```

После рендера `own()` указывает на кнопку из шаблона QueryPanel, `projected()` — на span родителя. При переключении
`show` в false первая query возвращает `undefined`, вторая остается доступной. Signal query обновляется при изменении
дерева. Используйте `required` только если элемент гарантирован после создания соответствующего view/content; запросить
еще не созданный или отсутствующий результат нельзя (NG0951).

Декораторы `@ViewChild` и `@ContentChild` по-прежнему поддерживаются. Для обычных динамических decorator queries
используйте результаты после `ngAfterViewInit` и `ngAfterContentInit` соответственно; не читайте их в конструкторе. У
`contentChildren` по умолчанию только непосредственные дети, а `contentChild` ищет и в потомках.

См. [Angular: queries](https://angular.dev/guide/components/queries) и [NG0951](https://angular.dev/errors/NG0951).

</td></tr></table>

</details>

<details>
<summary>Когда можно использовать ElementRef?</summary><br>
<table><tr><td>

**Короткий ответ**

ElementRef дает ссылку на host DOM node. Его используют для интеграции с browser API, focus management, измерений или
сторонней библиотекой.

**Полный ответ**

`ElementRef` дает ссылку на host DOM node. Его используют для интеграции с browser API, focus management, измерений или
сторонней библиотекой.

Нельзя без необходимости менять DOM через `nativeElement`: сначала стоит выбрать binding, directive, `Renderer2`, CDK
или template reference. Для пользовательских данных помните про XSS и sanitization.

Например, для измерения ширины контейнера используйте фазу `read` в `afterNextRender`: она запускается после рендеринга
в браузере. В SSR нет реального layout, поэтому вызов `getBoundingClientRect()` не дает надежного измерения. Если
подписываетесь на `ResizeObserver` для дальнейших изменений, отключайте его при уничтожении директивы через
`DestroyRef.onDestroy()`. Не подменяйте такую очистку только проверкой существования элемента.

</td></tr></table>

</details>

<details>
<summary>Для чего нужен Renderer2?</summary><br>
<table><tr><td>

**Короткий ответ**

Renderer2 - low-level API для создания элементов, установки свойств, классов, стилей и слушателей через абстракцию
Angular renderer.

**Полный ответ**

`Renderer2` - low-level API для создания элементов, установки свойств, классов, стилей и слушателей через абстракцию
Angular renderer.

Его используют редко: когда declarative bindings, host metadata или CDK API не подходят. Например, `Renderer2.listen()`
возвращает функцию отмены подписки: сохраните ее или зарегистрируйте в `DestroyRef.onDestroy()`, иначе глобальный
обработчик может пережить компонент.

Элементы, созданные renderer компонента, участвуют в его style encapsulation. Но API не делает браузерные измерения
доступными на сервере и не выполняет автоматическую sanitization произвольных значений.

</td></tr></table>

</details>

<details>
<summary>Зачем нужен Renderer2 и чем он помогает в отличие от ElementRef.nativeElement или declarative binding в host?</summary><br>
<table><tr><td>

**Короткий ответ**

В большинстве host-взаимодействий лучше начинать с declarative bindings в host: они читаются как часть контракта
директивы, обновляются Angular и хорошо подходят для class, style, attributes, properties и событий host-элемента.

**Полный ответ**

В большинстве host-взаимодействий лучше начинать с declarative bindings в `host`: они читаются как часть контракта
директивы, обновляются Angular и хорошо подходят для class, style, attributes, properties и событий host-элемента.

```ts
@Directive({
    selector: '[appInvalidControl]',
    host: {
        '[attr.aria-invalid]': 'invalid()',
        '[class.invalid]': 'invalid()',
        '(blur)': 'markAsTouched()',
    },
})
export class InvalidControlDirective {
    readonly invalid = input(false);

    protected markAsTouched(): void {
        // ...
    }
}
```

`Renderer2` нужен, когда изменение DOM должно быть императивным: подписка на динамическую цель, создание или удаление
элементов, установка стилей по результатам измерений, интеграция с API, где binding неудобен. Он не делает код полностью
декларативным, но дает Angular renderer abstraction вместо прямой работы с DOM.

```ts
@Directive({
    selector: '[appAutofocus]',
    host: {tabindex: '-1'},
})
export class AutofocusDirective {
    private readonly host = inject(ElementRef<HTMLElement>);
    constructor() {
        afterNextRender({write: () => this.host.nativeElement.focus()});
    }
}
```

Отличия:

- `host` bindings — первый выбор для host attributes, classes, styles, properties и listeners.
- `Renderer2` — fallback для императивных DOM-операций, когда binding, directive composition или CDK API не подходят.
- `ElementRef.nativeElement` — raw DOM node; его стоит оставлять для browser API, focus, measurements и сторонних
  библиотек.

Для фокуса не нужен `Renderer2`: отдельный браузерный render callback безопаснее, чем фокусировка в lifecycle hook.
Такую директиву следует применять только там, где автоматический фокус ожидаем по сценарию. Например, после открытия
диалога; для модальных окон предпочтителен CDK focus management.

Ни `Renderer2`, ни `ElementRef.nativeElement` не защищают от XSS при императивной записи в `innerHTML`. Проверяйте также
работу с SSR и гидратацией: render callback выполняется только в браузере, но не гарантирует завершение гидратации
конкретного компонента, поэтому не перестраивайте его DOM вручную.

</td></tr></table>

</details>

<details>
<summary>Что такое HostBinding и почему это legacy API?</summary><br>
<table><tr><td>

**Короткий ответ**

@HostBinding связывает свойство класса со свойством, атрибутом, class или style host-элемента директивы/компонента. API
поддерживается, но для нового кода предпочтителен объект host в metadata.

**Полный ответ**

`@HostBinding` связывает свойство класса со свойством, атрибутом, class или style host-элемента директивы/компонента.
API поддерживается, но для нового кода предпочтителен объект `host` в metadata.

```ts
@Directive({
    selector: '[appBusy]',
    host: {
        '[attr.aria-busy]': 'busy()',
        '[class.busy]': 'busy()',
    },
})
export class BusyDirective {
    readonly busy = input(false);
}
```

`host` вычисляет binding в контексте экземпляра, поэтому чтение `busy()` обновляет атрибут и класс при изменении
сигнала. Для ARIA нужен именно attribute binding: запись `[attr.aria-busy]`, а не произвольное DOM property.

Если потребитель задает тому же компоненту `[id]="externalId"`, а компонент объявляет `host: {'[id]': 'internalId()'}`,
при двух динамических bindings значение компонента выигрывает. Статическое значение уступает динамическому, а при двух
статических значениях выигрывает значение потребителя. Не применяйте упрощенное правило к слиянию class/style. Если
идентификатор должен задавать потребитель, лучше сделать его явным input. Проверяйте атрибут на реальном host в тесте с
изменением input, а не только значение свойства класса.

</td></tr></table>

</details>

<details>
<summary>Что такое HostListener и почему это legacy API?</summary><br>
<table><tr><td>

**Короткий ответ**

@HostListener подписывает директиву или компонент на событие host-элемента. API остается рабочим, но для нового кода
обычно используют host: {'(event)': 'handler($event)'} или обычные template listeners.

**Полный ответ**

`@HostListener` подписывает директиву или компонент на событие host-элемента. API остается рабочим, но для нового кода
обычно используют `host: {'(event)': 'handler($event)'}` или обычные template listeners.

Host listener полезен для поведения директивы, которое принадлежит host-элементу, например hover, focus или keyboard
interaction.

Для собственного интерактивного host можно объявить `host: {'(keydown.enter)': 'activate()'}`. Но для обычной кнопки
предпочтителен нативный `<button>` с обработчиком `click`: браузер уже обеспечивает активацию мышью и клавиатурой.
Возврат `false` из Angular listener отменяет default action, но не останавливает распространение события.

Префиксы `window:`, `document:` и `body:` делают обработчик глобальным. Например, если десять экземпляров виджета
подписаны на `window:keydown.escape`, событие получат все десять. Для закрытия одного overlay лучше проверять, какой
экземпляр активен. Angular удаляет декларативные listeners при уничтожении view; для ручного `addEventListener` нужен
отдельный teardown. В тесте полезно проверить событие до и после уничтожения компонента.

</td></tr></table>

</details>

<details>
<summary>Для чего нужен NgZone?</summary><br>
<table><tr><td>

**Короткий ответ**

NgZone связывает Angular change detection с ZoneJS в zone-based приложениях. runOutsideAngular() выносит частые события
наружу, а run() возвращает выполнение в Angular zone.

**Полный ответ**

`NgZone` связывает Angular change detection с ZoneJS в zone-based приложениях. `runOutsideAngular()` выносит частые
события наружу, а `run()` возвращает выполнение в Angular zone.

В zoneless Angular роль `NgZone` меньше: обновления чаще приходят от signals, template events, `AsyncPipe` и явных
уведомлений change detection.

В zone-based приложении важно регистрировать сам источник событий внутри `runOutsideAngular()`: например, инициализацию
графика, который ставит много таймеров. Новые задачи, запланированные внутри этого вызова, тоже остаются вне zone. Если
делать только вычисление вне zone в уже зарегистрированном обработчике, это не устраняет уведомление от исходного
события.

При завершении drag операция может записать координаты через `zone.run(() => this.position.set(point))`. Для zoneless
приложения сам вызов `run()` не заменяет уведомление о смене состояния: сигнал, прочитанный шаблоном, или
`markForCheck()` обеспечивают обновление view. Не используйте `NgZone.onStable` как универсальный способ ожидания
рендера: в zoneless этот emitter не срабатывает. Для работы после рендера используйте подходящий render callback.

</td></tr></table>

</details>

<details>
<summary>Зачем использовать queueMicrotask внутри Angular host listener?</summary><br>
<table><tr><td>

**Короткий ответ**

queueMicrotask() ставит callback в очередь microtasks. Он выполнится после текущего call stack, но до следующего
setTimeout(..., 0) и других tasks. В Angular это иногда полезно, когда на один DOM event подписано несколько директив
или компонентов через host listeners, а код должен прочитать итоговое состояние после завершения всех синхронных
обработчиков текущего события.

**Полный ответ**

`queueMicrotask()` ставит callback в очередь microtasks. Он выполнится после текущего call stack, но до следующего
`setTimeout(..., 0)` и других tasks. В Angular это иногда полезно, когда на один DOM event подписано несколько директив
или компонентов через host listeners, а код должен прочитать итоговое состояние после завершения всех синхронных
обработчиков текущего события.

Это не универсальное решение и не способ чинить плохую архитектуру. Если порядок действий важен для бизнес-логики, лучше
сделать явную orchestration-логику через сервис, store, output/input или отдельный event coordinator.

Пример неявной зависимости от порядка host listeners:

```ts
@Directive({
    selector: '[appSelectOption]',
    host: {
        '(click)': 'onClick()',
    },
})
export class SelectOptionDirective {
    private readonly selectState = inject(SelectState);

    protected onClick(): void {
        this.selectState.selectOption('first');
    }
}

@Directive({
    selector: '[appCloseDropdown]',
    host: {
        '(click)': 'onClick()',
    },
})
export class CloseDropdownDirective {
    private readonly selectState = inject(SelectState);

    protected onClick(): void {
        this.selectState.closeIfSelected();
    }
}
```

Если `closeIfSelected()` должен прочитать состояние после всех синхронных обработчиков текущего `click`, можно отложить
чтение в microtask:

```ts
@Directive({
    selector: '[appCloseDropdown]',
    host: {
        '(click)': 'onClick()',
    },
})
export class CloseDropdownDirective {
    private readonly selectState = inject(SelectState);

    protected onClick(): void {
        queueMicrotask(() => {
            this.selectState.closeIfSelected();
        });
    }
}
```

Разница с `setTimeout(..., 0)`:

```ts
console.log('start');

queueMicrotask(() => {
    console.log('microtask');
});

setTimeout(() => {
    console.log('timeout');
}, 0);

console.log('end');

// start
// end
// microtask
// timeout
```

Когда может быть полезно:

- дождаться завершения всех синхронных обработчиков текущего event;
- прочитать итоговое состояние после серии синхронных изменений;
- не зависеть от порядка нескольких host listeners на одном событии;
- выполнить легкую post-processing логику до следующего task.

Проблемы и риски:

- появляется скрытая асинхронность;
- сложнее читать и тестировать порядок выполнения;
- можно скрыть архитектурную проблему вместо явной orchestration-логики;
- длинная очередь microtasks может задержать render;
- ошибка внутри callback произойдет уже не в исходном синхронном месте;
- microtask не ждет `setTimeout`, HTTP, animation frame и другие tasks;
- для ожидания DOM render лучше использовать `afterNextRender()`, lifecycle hooks или `requestAnimationFrame()` по
  задаче.

Тестировать можно обычным async-тестом:

```ts
it('closes dropdown after click microtask', async () => {
    directive.onClick();

    await Promise.resolve();

    expect(selectState.isOpen()).toBe(false);
});
```

Или через Angular `fakeAsync`:

```ts
it('closes dropdown after click microtask', fakeAsync(() => {
    directive.onClick();

    flushMicrotasks();

    expect(selectState.isOpen()).toBe(false);
}));
```

</td></tr></table>

</details>

### NgModules legacy

<details>
<summary>Зачем раньше был нужен NgModule?</summary><br>
<table><tr><td>

**Короткий ответ**

NgModule был основной единицей сборки Angular: группировал components, directives, pipes, providers и bootstrap.
Standalone APIs заменили большую часть этих сценариев локальными imports, route-level providers и
bootstrapApplication().

**Полный ответ**

`NgModule` был основной единицей сборки Angular: группировал components, directives, pipes, providers и bootstrap.
Standalone APIs заменили большую часть этих сценариев локальными `imports`, route-level providers и
`bootstrapApplication()`.

`NgModule` остается поддерживаемым legacy/historical topic и встречается в старых приложениях и некоторых libraries.

При миграции важно разделять две задачи: открыть директивы и pipes для компилятора шаблона и зарегистрировать сервисы
для DI. Перенос `CommonModule` в imports standalone-компонента решает первую задачу, а перенос конфигурации сервиса в
`ApplicationConfig.providers` — вторую. Само удаление модуля не гарантирует, что провайдеры останутся доступны в прежней
области.

</td></tr></table>

</details>

<details>
<summary>Что означают declarations, imports, exports и providers в NgModule?</summary><br>
<table><tr><td>

**Короткий ответ**

declarations объявлял компоненты, директивы и pipes модуля. imports подключал другие modules. exports делал часть
declarations/imports доступной внешним modules. providers регистрировал зависимости в injector.

**Полный ответ**

`declarations` объявлял компоненты, директивы и pipes модуля. `imports` подключал другие modules. `exports` делал часть
declarations/imports доступной внешним modules. `providers` регистрировал зависимости в injector.

В standalone-компонентах большую часть `declarations/imports/exports` заменяют локальные `imports` у компонента или
route.

Важная граница: `exports` управляет видимостью элементов в шаблонах, а не доступом к сервисам. Если модуль объявил
непубличную директиву и сервис, то потребитель не сможет использовать директиву в шаблоне без экспорта, но сможет
получить сервис через DI при импорте модуля. В современных версиях для объявления компонента в NgModule нужно явно
указать `standalone: false`. Один такой компонент нельзя объявить в двух модулях одновременно.

</td></tr></table>

</details>

<details>
<summary>Для чего использовали SharedModule?</summary><br>
<table><tr><td>

**Короткий ответ**

SharedModule собирал общие components, directives и pipes, чтобы feature modules могли импортировать их одним модулем.

**Полный ответ**

`SharedModule` собирал общие components, directives и pipes, чтобы feature modules могли импортировать их одним модулем.

В standalone-подходе чаще импортируют конкретные зависимости прямо в компонент или route. Это делает связи явнее и
уменьшает случайный общий API.

Например, модуль мог реэкспортировать `CommonModule` и общие UI-компоненты. Но импорт большого SharedModule в каждую
feature затрудняет определение реальных зависимостей шаблона: удаление одного экспорта способно сломать много
потребителей. При миграции лучше уточнять imports по конкретным шаблонам. Не превращайте SharedModule в место для
глобальной конфигурации: провайдеры могут попасть в разные инжекторы при lazy loading.

</td></tr></table>

</details>

<details>
<summary>Чем forRoot отличается от forChild?</summary><br>
<table><tr><td>

**Короткий ответ**

forRoot() регистрировал singleton providers и глобальную конфигурацию один раз в root module. forChild() подключал
директивы/routes без повторной регистрации singleton providers.

**Полный ответ**

`forRoot()` регистрировал singleton providers и глобальную конфигурацию один раз в root module. `forChild()` подключал
директивы/routes без повторной регистрации singleton providers.

Это legacy pattern для NgModule-based libraries. В standalone Angular его часто заменяют `provideX()` functions и
route-level providers.

Это соглашение библиотеки, а не специальное поведение самого имени метода. Например, `RouterModule.forRoot(routes)`
настраивает корневой Router и маршруты, а `RouterModule.forChild(routes)` добавляет маршруты без повторного создания
корневого Router. У других библиотек `forChild()` может регистрировать собственные scoped providers. Перед заменой на
`provideRouter()` или другую provider-функцию нужно проверить, что настройки и границы инжектора сохраняются.

</td></tr></table>

</details>

<details>
<summary>Почему SharedModule не должен провайдить singleton services для lazy modules?</summary><br>
<table><tr><td>

**Короткий ответ**

Lazy module может получить собственный child injector. Если SharedModule содержит providers и импортируется в разных
lazy modules, сервис может создаться несколько раз вместо одного singleton.

**Полный ответ**

Lazy module может получить собственный child injector. Если `SharedModule` содержит providers и импортируется в разных
lazy modules, сервис может создаться несколько раз вместо одного singleton.

Singleton services лучше объявлять через `@Injectable({providedIn: 'root'})`, root providers или явные feature/route
providers, если нужен scoped instance.

Представим сервис корзины, зарегистрированный и в корне, и в SharedModule. После загрузки двух lazy features каждая
может получить свой экземпляр и видеть собственный список товаров. Причина — поиск зависимости начинается в ближайшем
инжекторе и останавливается на первом подходящем provider. Для глобальной корзины оставьте одну корневую регистрацию и
уберите локальные. Проверьте интеграционным тестом, что изменение корзины в одном lazy route видно другому. Если же
независимое состояние требуется по требованиям продукта, локальный provider будет правильным выбором.

</td></tr></table>

</details>

<details>
<summary>Как standalone components заменили часть NgModule-сценариев?</summary><br>
<table><tr><td>

**Короткий ответ**

Standalone component сам объявляет template dependencies через imports. Routes могут lazy-load компонент напрямую и
иметь собственные providers.

**Полный ответ**

Раньше lazy feature обычно содержала свой routing NgModule и declarations. Сейчас Router умеет отложенно загружать
standalone-компонент непосредственно, а провайдеры feature можно выделить на уровне маршрута:

```ts
export const routes: Routes = [
    {
        path: 'profile',
        providers: [ProfileState],
        loadComponent: () =>
            import('./profile.component').then((m) => m.ProfileComponent),
    },
];
```

[`Route.providers`](https://angular.dev/api/router/Route) создает дочерний EnvironmentInjector. ProfileState доступен
компоненту и дочерним маршрутам этой feature, но не соседней feature без соответствующего provider. Зависимости шаблона
по-прежнему нужно указывать в imports самого ProfileComponent. Для состояния конкретного экземпляра страницы выбирают
component-level provider: route injector не гарантирует новый экземпляр при каждом переходе.

![Область провайдеров маршрута и компонента](assets/standalone-route-providers.png)

Для целой ветки можно использовать `loadChildren` с лениво импортируемым массивом Routes; NgModule для этого не
обязателен. Статический импорт той же страницы в eager-коде может свести на нет ожидаемую экономию размера
первоначального бандла. Отдельно проверяйте [стратегию загрузки](https://angular.dev/guide/routing/loading-strategies) и
реальные чанки production-сборки.

</td></tr></table>

</details>

### Pipes

<details>
<summary>Что такое pure pipe?</summary><br>
<table><tr><td>

**Короткий ответ**

Pure pipe пересчитывается только когда меняется ссылка на input или primitive value. Это режим по умолчанию и лучший
выбор для чистых форматирований.

**Полный ответ**

Pure pipe — преобразование с кешированием последнего набора аргументов для конкретной привязки в view. Angular повторно
вызывает `transform`, когда меняется один из аргументов, включая параметры после двоеточия. Для объектов сравниваются
ссылки, а не содержимое. Кеш не является глобальной таблицей результатов на все экземпляры.

```ts
import {Component, Pipe, PipeTransform} from '@angular/core';

@Pipe({name: 'sum'})
export class SumPipe implements PipeTransform {
    transform(values: readonly number[], multiplier = 1): number {
        return values.reduce((sum, value) => sum + value, 0) * multiplier;
    }
}

@Component({
    selector: 'app-total',
    imports: [SumPipe],
    template: '{{ values | sum: multiplier }}',
})
export class Total {
    values = [1, 2];
    multiplier = 1;
}
```

При очередной проверке присваивание `values = [...values, 3]` дает результат 6, а `values.push(3)` при неизменных
остальных аргументах после первого рендера оставит старый результат 3. Изменение `multiplier` тоже инвалидирует
привязку. Из этого следует, что независимые данные (например, выбранная валюта или locale) нужно передавать явными
аргументами, а не скрывать внутри чистого pipe. [Pipes](https://angular.dev/guide/templates/pipes).

</td></tr></table>

</details>

<details>
<summary>Что такое impure pipe?</summary><br>
<table><tr><td>

**Короткий ответ**

Impure pipe (pure: false) вызывается при каждой проверке change detection, даже если ссылка не изменилась. Он может быть
очень дорогим.

**Полный ответ**

Impure pipe объявляется с `pure: false`, поэтому Angular вызывает `transform` при каждом проходе проверки его
представления, даже если аргументы остались прежними. Это отличается от глобального опроса: если OnPush-view не
проверяется, изменение объекта в памяти само по себе не запланирует ее проверку.

```ts
import {Component, Pipe, PipeTransform} from '@angular/core';

@Pipe({name: 'itemCount', pure: false})
export class ItemCountPipe implements PipeTransform {
    transform(items: readonly string[]): number {
        return items.length;
    }
}

@Component({
    selector: 'app-count',
    imports: [ItemCountPipe],
    template: '{{ items | itemCount }}',
})
export class Count {
    items = ['A'];
}
```

Если сделать `items.push('B')` и затем проверить view, результат станет 2 даже при той же ссылке. Однако для счета
элементов достаточно `items.length`, а для дорогой фильтрации лучше сделать данные immutable и использовать computed или
pure pipe. Impure pipe оправдан для специального stateful поведения, как у AsyncPipe с подпиской; не стоит создавать
запрос или подписку при каждом `transform`. Все ресурсы должны иметь явный lifecycle.

</td></tr></table>

</details>

<details>
<summary>Что делает async pipe?</summary><br>
<table><tr><td>

**Короткий ответ**

AsyncPipe подписывается на Observable или Promise, возвращает последнее значение, помечает view для проверки при новом
значении и отписывается при уничтожении view.

**Полный ответ**

AsyncPipe поддерживает Observable и Promise. До первого значения он возвращает null (синхронно эмитирующий Observable
может сразу дать значение), а при новом значении уведомляет Angular о необходимости проверить view. Когда выражение
начинает возвращать другой объект Observable или Promise, pipe прекращает предыдущую подписку и начинает наблюдать новый
источник. При уничтожении view он освобождает подписку.

```ts
import {AsyncPipe} from '@angular/common';
import {Component, signal} from '@angular/core';
import {Observable, of} from 'rxjs';

@Component({
    selector: 'app-result',
    imports: [AsyncPipe],
    template: '{{ result() | async }}',
})
export class Result {
    readonly result = signal<Observable<string>>(of('initial'));
}
```

Вызов `result.set(newSource$)` переключает подписку на следующей проверке представления. Отписка от cancellable
Observable позволяет освободить ресурс (HttpClient обычно отменяет незавершенный запрос); обычный Promise не становится
отменяемым, но результат прежнего источника больше не должен обновлять эту привязку.

Не создавайте Observable вызовом фабрики из template на каждой проверке: новая ссылка приведет к переподписке. Обработку
ошибок, loading и empty state лучше выразить явно в потоке, потому что null не отличает все эти состояния.
[AsyncPipe](https://angular.dev/api/common/AsyncPipe).

</td></tr></table>

</details>

<details>
<summary>Как создать custom pipe?</summary><br>
<table><tr><td>

**Короткий ответ**

Pipe объявляют через @Pipe и метод transform. В Angular 19+ pipe standalone по умолчанию и импортируется туда, где
используется.

**Полный ответ**

Pipe — класс с `@Pipe({name: ...})` и типизированным методом `transform(value, ...args)`. Возвращаемый тип учитывается
Angular template checker. Начиная с Angular 19 standalone используется по умолчанию; достаточно импортировать класс в
`imports` компонента, а в старом NgModule-приложении возможна декларация non-standalone pipe.

```ts
import {Component, Pipe, PipeTransform} from '@angular/core';

@Pipe({name: 'initials'})
export class InitialsPipe implements PipeTransform {
    transform(value: string | null | undefined): string {
        return (value ?? '')
            .split(/\s+/)
            .filter(Boolean)
            .map((part) => Array.from(part)[0])
            .join('');
    }
}

@Component({
    selector: 'app-avatar',
    imports: [InitialsPipe],
    template: '{{ name | initials }}',
})
export class Avatar {
    name: string | null = 'Анна Иванова';
}
```

Для пустого или еще не полученного имени получится пустая строка, для имени из примера — «АИ». `Array.from` не разрывает
surrogate pair первого Unicode code point, но не гарантирует выбор целого grapheme cluster (например, символа с
комбинируемым акцентом). Если UI требует именно это, уточните контракт и используйте подходящую Unicode-сегментацию.
Тестируйте transform отдельно, а использование и входные типы — строгой template compilation. Pipe не должен изменять
исходное значение или зависеть от скрытого mutable state.

</td></tr></table>

</details>

<details>
<summary>Когда pipe лучше computed() или helper function?</summary><br>
<table><tr><td>

**Короткий ответ**

Pipe хорош для отображения значения в шаблоне: форматирование даты, валюты, имени, статуса, короткого текста. Pure pipe
кеширует результат относительно входных значений и не смешивает rendering с бизнес-логикой.

**Полный ответ**

Выбор определяется границей преобразования. Для локализованного отображения числа, даты или статуса удобно использовать
pure pipe: шаблон показывает, какое форматирование применяется, и явные аргументы участвуют в проверке изменений.
Например, `{{ amount() | currency: currencyCode() }}` реагирует и на сумму, и на выбор валюты.

Если производное значение нужно нескольким потребителям в компоненте, используется в обработчике события или формирует
условие валидности, логичнее разместить его в `computed`. Он отслеживает чтения signals и хранит один результат для всех
читателей этого computed. В отличие от него, одинаковый pipe в двух разных привязках не обязан разделять общий кеш.

Пусть заказ имеет сумму и список позиций. Сумма заказа нужна для решения, можно ли оформить заказ, и в нескольких частях
UI: это часть domain state. Формат строки «1 234 ₽» нужен только для отображения: это presentation logic. Отдельная
чистая функция полезна, когда один алгоритм требуется и из TypeScript, и из pipe (pipe делегирует ей работу), а не как
тяжелый вызов из каждого шаблонного выражения. Не помещайте бизнес-правила в форматирующий pipe.
[Pipes](https://angular.dev/guide/templates/pipes), [Signals](https://angular.dev/guide/signals).

</td></tr></table>

</details>

<details>
<summary>Как pipes влияют на performance?</summary><br>
<table><tr><td>

**Короткий ответ**

Pure pipes помогают не выполнять одно и то же форматирование на каждом render, если input references стабильны. Impure
pipes и тяжелые преобразования в больших списках могут стать hot path.

**Полный ответ**

Pure pipe избавляет от выполнения transform на проверках с прежними аргументами. Но экономия локальна: `@for` создает
отдельные views, поэтому в списке из тысячи строк первый рендер может выполнить преобразование тысячу раз. При
сохранении identity строк с `track row.id` Angular может переиспользовать соответствующие views, но очередной новый
объект строки все равно инвалидирует ее pipe.

Типичная проблема — метод `getRows()`, создающий при каждом чтении новые объекты. Даже если сами значения не изменились,
pure pipe с аргументом `row` будет получать новую ссылку. Если расчет зависит от двух примитивов, передайте их явно;
если нужен общий отфильтрованный список, вычисляйте его один раз через computed. Impure pipe с сортировкой или
фильтрацией на каждой проверке умножает стоимость на число checked views, а не только число фактических изменений
данных.

Проверяйте Angular DevTools profiler и воспроизводимый сценарий: сколько раз вызывается transform при повторной проверке
с неизменными аргументами, при редактировании одной строки и при полной замене списка. Отдельно измеряйте DOM-работу и
сетевые запросы; ускорение форматирования не решает проблему тысяч одновременно отрендеренных строк. Не внедряйте
глобальный кеш всех входов без ограничения памяти и правил invalidation.

</td></tr></table>

</details>

### Lifecycle и rendering

<details>
<summary>Объясните механизм загрузки (bootstrap) Angular-приложения в браузере?</summary><br>
<table><tr><td>

**Короткий ответ**

Современное standalone-приложение запускается через bootstrapApplication():

**Полный ответ**

Современное standalone-приложение запускается через `bootstrapApplication()`:

```ts
import {bootstrapApplication} from '@angular/platform-browser';

import {AppComponent} from './app/app.component';
import {appConfig} from './app/app.config';

bootstrapApplication(AppComponent, appConfig).catch(reportError);
```

```ts
export const appConfig: ApplicationConfig = {
    providers: [
        provideRouter(routes),
        provideHttpClient(withInterceptors([authInterceptor])),
    ],
};
```

Angular создает root `EnvironmentInjector`, регистрирует providers, создает корневой компонент и запускает первый
render.

NgModule-bootstrap через `platformBrowserDynamic().bootstrapModule(AppModule)` остается поддерживаемым для
legacy-приложений, но не является подходом по умолчанию для нового Angular 19–22 кода.

</td></tr></table>

</details>

<details>
<summary>Что происходит после загрузки Angular bundle?</summary><br>
<table><tr><td>

**Короткий ответ**

Браузер загружает, парсит и выполняет JavaScript bundle. Entry point вызывает bootstrapApplication() или legacy
bootstrapModule(), после чего Angular создает root injector (EnvironmentInjector), регистрирует root providers,
инициализирует platform services и создает root component.

**Полный ответ**

Браузер загружает, парсит и выполняет JavaScript bundle. Entry point вызывает `bootstrapApplication()` или legacy
`bootstrapModule()`, после чего Angular создает root injector (`EnvironmentInjector`), регистрирует root providers,
инициализирует platform services и создает root component.

Дальше запускается initial rendering: Angular строит component tree, выполняет bindings, создает DOM nodes и подключает
event listeners. Если подключен Router, стартовая навигация выбирает route, может загрузить lazy bundle, выполнить
guards/resolvers и отрендерить routed component.

При SSR/SSG пользователь может увидеть HTML до client bundle. После загрузки bundle Angular выполняет hydration:
связывает существующий DOM с component tree, providers и обработчиками событий. Large bundle, тяжелые initializers,
blocking guards или hydration mismatch задерживают интерактивность.

</td></tr></table>

</details>

<details>
<summary>Как происходит взаимодействие компонентов в Angular (опишите components view)?</summary><br>
<table><tr><td>

**Короткий ответ**

Основные способы взаимодействия:

**Полный ответ**

Основные способы взаимодействия:

1. **Родитель передает данные ребенку** через `input()`.
2. **Ребенок сообщает о событии** через `output()`.
3. **Двусторонний контракт** компонента объявляется через `model()`.
4. **Доступ к дочернему view** выполняется через signal queries: `viewChild()`, `viewChildren()`.
5. **Несвязанные компоненты** взаимодействуют через feature-сервис состояния, Router или общий store.

```ts
@Component({
    selector: 'app-parent',
    template: `
        <app-counter
            [count]="count()"
            (increment)="count.set($event)"
        />
    `,
})
export class ParentComponent {
    readonly count = signal(0);
}

@Component({
    selector: 'app-counter',
    template: `
        <button
            (click)="increment.emit(count() + 1)"
            type="button"
        >
            +1
        </button>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CounterComponent {
    readonly count = input.required<number>();
    readonly increment = output<number>();
}
```

Для двухсторонней привязки:

```ts
export class QuantityComponent {
    readonly value = model(0);
}
```

```html
<app-quantity [(value)]="quantity" />
```

Для общего синхронного состояния сервис может инкапсулировать writable signal и наружу отдавать readonly signal. RxJS
используют для асинхронных потоков и сложной координации.

`@Input`, `@Output`, `EventEmitter` и decorator queries поддерживаются, но functional signal APIs предпочтительны для
нового кода.

</td></tr></table>

</details>

<details>
<summary>Что такое Data Binding и какие проблемы связанные с ним вы знаете?</summary><br>
<table><tr><td>

**Короткий ответ**

Data Binding связывает template expression со свойством, атрибутом, классом, стилем или событием.

**Полный ответ**

Data Binding связывает template expression со свойством, атрибутом, классом, стилем или событием.

```html
<h2>{{ user().name }}</h2>
<button
    [disabled]="saving()"
    (click)="save()"
>
    Сохранить
</button>
<div
    [attr.aria-label]="label()"
    [class.active]="active()"
></div>
```

Для component inputs и outputs используется тот же синтаксис:

```html
<app-editor
    [document]="document()"
    (saved)="handleSaved($event)"
/>
```

Двусторонняя привязка раскрывается в input + output `<name>Change`. В современном компоненте контракт удобно объявлять
через `model()`:

```ts
readonly value = model("");
```

```html
<app-editor [(value)]="draft" />
```

Типичные проблемы: тяжелые вычисления в шаблоне, вызовы методов с side effects, мутация объектов с OnPush, неявный
сложный two-way data flow и неправильное различение property binding и attribute binding.

</td></tr></table>

</details>

<details>
<summary>Как вы используете одностороннюю и двухстороннюю привязку данных?</summary><br>
<table><tr><td>

**Короткий ответ**

Односторонняя привязка имеет явное направление:

**Полный ответ**

Односторонняя привязка имеет явное направление:

```html
<h2>{{ title }}</h2>
<button
    [disabled]="isSaving"
    (click)="save()"
>
    Сохранить
</button>
```

- `{{ value }}` и `[property]="value"` передают данные из компонента в представление.
- `(event)="handler($event)"` передает событие из представления в компонент.

Двусторонняя привязка объединяет property и event binding:

```html
<input [(ngModel)]="name" />
```

Для компонентов предпочтителен model input:

```ts
readonly value = model("");
```

`model()` автоматически создает input `value` и output `valueChange`. Two-way binding удобен для локального состояния
элемента управления, но при сложном data flow явные `input()`/`output()` или форма обычно легче для отладки.

</td></tr></table>

</details>

<details>
<summary>Что такое output(), EventEmitter и как подписываться на события?</summary><br>
<table><tr><td>

**Короткий ответ**

Для нового компонента custom event объявляют через output():

**Полный ответ**

Для нового компонента custom event объявляют через `output()`:

```ts
export class SaveButtonComponent {
    readonly saved = output<SaveResult>();

    save(): void {
        this.saved.emit({status: 'success'});
    }
}
```

```html
<app-save-button (saved)="handleSaved($event)" />
```

`output()` возвращает `OutputEmitterRef`. На output динамического компонента можно подписаться программно:

```ts
const subscription = componentRef.instance.saved.subscribe(handleSaved);
subscription.unsubscribe();
```

Angular автоматически очищает подписки при уничтожении компонента. Outputs не всплывают по DOM.

`@Output() readonly saved = new EventEmitter<SaveResult>()` остается поддерживаемым legacy API. `EventEmitter` не
следует использовать как event bus в сервисах; для сервисов подходят signals или RxJS.

</td></tr></table>

</details>

<details>
<summary>Каков жизненный цикл у компонентов?</summary><br>
<table><tr><td>

**Короткий ответ**

Angular 19–22 поддерживает классические lifecycle hooks и render callbacks.

**Полный ответ**

Angular 19–22 поддерживает классические lifecycle hooks и render callbacks.

Классические hooks:

- ngOnChanges() - вызывается когда Angular переприсваивает привязанные данные к input properties. Метод получает объект
  SimpleChanges, со старыми и новыми значениями. Вызывается перед NgOnInit и каждый раз, когда изменяется одно или
  несколько связанных свойств.
- ngOnInit() - инициализирует директиву/компонент после того, как Angular впервые отобразит связанные свойства и
  устанавливает входящие параметры.
- ngDoCheck() - при обнаружении изменений, которые Angular не может самостоятельно обнаружить, реагирует на них.
- ngAfterContentInit() - вызывается после того, как Angular спроецирует внешний контент в отображение компонента или
  отображение с директивой. Вызывается единожды, после первого ngDoCheck().
- ngAfterContentChecked() - реагирует на проверку Angular-ом проецируемого содержимого. Вызывается после
  ngAfterContentInit() и каждый последующий ngDoCheck().
- ngAfterViewInit() - вызывается после инициализации отображения компонента и дочерних/директив. Вызывается единожды,
  после первого ngAfterContentChecked().
- ngAfterViewChecked() - реагирует на проверку отображения компонента и дочерних/директив. Вызывается после
  ngAfterViewInit() и каждый последующий ngAfterContentChecked().
- ngOnDestroy() - после уничтожения директивы/компонента выполняется очистка. Отписывает Observables и отключает
  обработчики событий, чтобы избежать утечек памяти.

Современные render callbacks:

- `afterNextRender()` выполняется после следующего завершенного render.
- `afterEveryRender()` выполняется после каждого render.
- `afterRenderEffect()` связывает DOM side effect с signals.

Для cleanup удобно использовать `DestroyRef` и `takeUntilDestroyed()`:

```ts
export class SearchComponent {
    private readonly destroyRef = inject(DestroyRef);

    constructor() {
        this.search.valueChanges
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe((query) => this.load(query));
    }
}
```

При signal inputs многие реакции выражаются через `computed()` или `effect()`, но `ngOnChanges` остается полезен, если
нужны одновременно previous и current values.

</td></tr></table>

</details>

<details>
<summary>В каком порядке вызываются lifecycle hooks?</summary><br>
<table><tr><td>

**Короткий ответ**

При первом render порядок обычно такой: ngOnChanges, ngOnInit, ngDoCheck, ngAfterContentInit, ngAfterContentChecked,
ngAfterViewInit, ngAfterViewChecked. При последующих проверках вызываются check hooks, а при уничтожении - ngOnDestroy.

**Полный ответ**

Хуки выполняются в ходе проверки компонента Angular, а не произвольно после каждого изменения JavaScript.

- При создании выполняются конструктор, установка входов, первый `ngOnChanges` (если есть изменившиеся входы),
  `ngOnInit` и `ngDoCheck`.
- Затем проверяется проецируемый контент и собственное представление: `ngAfterContentInit`, `ngAfterContentChecked`,
  `ngAfterViewInit`, `ngAfterViewChecked`. Хуки с `Init` срабатывают один раз на экземпляр.
- При дальнейших проверках `ngOnChanges` вызывается только при изменении входов, а check-хуки могут выполняться часто.
  `ngOnDestroy` вызывается перед уничтожением экземпляра.

```ts
import {Component, input} from '@angular/core';

@Component({
    template: '<p>{{ value() }}</p>',
})
export class LifecycleProbe {
    readonly value = input(0);
    readonly events: string[] = [];

    ngOnChanges(): void {
        this.events.push('changes');
    }

    ngOnInit(): void {
        this.events.push('init');
    }

    ngDoCheck(): void {
        this.events.push('check');
    }

    ngAfterContentInit(): void {
        this.events.push('content-init');
    }

    ngAfterContentChecked(): void {
        this.events.push('content-check');
    }

    ngAfterViewInit(): void {
        this.events.push('view-init');
    }

    ngAfterViewChecked(): void {
        this.events.push('view-check');
    }

    ngOnDestroy(): void {
        this.events.push('destroy');
    }
}
```

Если установить `value` перед первой проверкой, первые семь записей будут
`changes, init, check, content-init, content-check, view-init, view-check`. Последующее изменение `value` не повторит
init-хуки. Это порядок для одного компонента, а не общий список всех хуков дерева: Angular чередует работу с дочерними
компонентами. Нельзя полагаться на порядок одинаковых хуков нескольких директив на одном элементе.

![Последовательность хуков при создании и повторной проверке компонента](assets/component-lifecycle-hooks.png)

После завершения рендера в браузере доступны `afterNextRender` и `afterEveryRender`. Они не вызываются при SSR. Не
помещайте тяжелую работу в check-хуки: они могут запускаться существенно чаще, чем меняется интересующее значение. См.
[Component Lifecycle](https://angular.dev/guide/components/lifecycle).

</td></tr></table>

</details>

<details>
<summary>Для чего нужен ngOnChanges?</summary><br>
<table><tr><td>

**Короткий ответ**

ngOnChanges вызывается при изменениях decorator и signal inputs, передает SimpleChanges с previous/current values.

**Полный ответ**

`ngOnChanges` получает предыдущие и текущие значения входов, которые Angular обновил. Он работает и с `@Input()`, и с
signal inputs. До первого `ngOnInit` Angular вызывает его для инициализированных входов.

```ts
import {Component, input, type OnChanges, type SimpleChanges} from '@angular/core';

@Component({
    template: '<p>{{ employeeId() }}</p>',
})
export class EmployeeDetails implements OnChanges {
    readonly employeeId = input.required<number>({alias: 'employee'});
    readonly transitions: Array<[number | undefined, number, boolean]> = [];

    ngOnChanges(changes: SimpleChanges<EmployeeDetails>): void {
        const change = changes.employeeId;

        if (change) {
            this.transitions.push([
                change.previousValue,
                change.currentValue,
                change.firstChange,
            ]);
        }
    }
}
```

Если родитель передаст `[employee]="42"`, в записи будут `undefined, 42, true`. При замене значения на 43 получим
`42, 43, false`. Ключ в `SimpleChanges` соответствует имени свойства класса `employeeId`, не публичному алиасу
`employee`. При повторной передаче того же значения новой записи не будет.

Мутация объекта на месте не создает новое ссылочное значение входа. Для надежного обнаружения изменения передавай новый
объект или используй отдельные сигналы для изменяемых полей. Если предыдущего значения не требуется, производные
значения лучше описывать через `computed`, внешние эффекты через `effect`. См.
[OnChanges](https://angular.dev/api/core/OnChanges).

</td></tr></table>

</details>

<details>
<summary>Чем view lifecycle отличается от content lifecycle?</summary><br>
<table><tr><td>

**Короткий ответ**

Content lifecycle относится к projected content, который родитель передал внутрь компонента. View lifecycle относится к
собственному шаблону компонента и его view children.

**Полный ответ**

View - элементы, созданные собственным шаблоном компонента. Content - элементы, которые объявил потребитель и передал
компоненту через `ng-content`. Это разные области поиска, даже если в итоговом DOM элементы находятся рядом.

```ts
import {Component, contentChild, ElementRef, viewChild} from '@angular/core';

@Component({
    selector: 'app-panel',
    template: '<h2 #title>Panel</h2><ng-content />',
})
export class Panel {
    readonly ownTitle = viewChild.required<ElementRef<HTMLHeadingElement>>('title');
    readonly projectedTitle = contentChild<ElementRef<HTMLHeadingElement>>('title');
}

@Component({
    imports: [Panel],
    template: '<app-panel><h3 #title>Employee</h3></app-panel>',
})
export class Host {
    readonly panel = viewChild.required(Panel);
}
```

У `Panel` результат `ownTitle()` указывает на `h2` из собственного шаблона, а `projectedTitle()` на переданный `h3`.
Одинаковое имя template reference не объединяет эти области. Запрос не проходит сквозь шаблоны чужих компонентов.

`ngAfterContentInit` относится к первоначальному проецируемому контенту, `ngAfterViewInit` к собственному view. Но
динамический запрос может обновляться после этих хуков: например, если элемент находится под `@if`. Для вычисления
состояния из signal query полезнее реактивно читать ее значение, чем навсегда сохранить результат первой проверки. См.
[Queries](https://angular.dev/guide/components/queries).

</td></tr></table>

</details>

<details>
<summary>Когда использовать ngAfterContentInit?</summary><br>
<table><tr><td>

**Короткий ответ**

ngAfterContentInit вызывается после инициализации контента, спроецированного через ng-content. Он подходит для чтения
content queries.

**Полный ответ**

`ngAfterContentInit` нужен, если разовая инициализация компонента зависит от уже созданного проецируемого контента.
Пример - список действий в панели, которую заполняет родитель.

```ts
import {Component, computed, contentChildren, Directive, signal} from '@angular/core';

@Directive({selector: '[appAction]'})
export class Action {}

@Component({
    selector: 'app-toolbar',
    template: '<ng-content />',
})
export class Toolbar {
    readonly actions = contentChildren(Action);
    readonly count = computed(() => this.actions().length);
    initialCount = 0;

    ngAfterContentInit(): void {
        this.initialCount = this.count();
    }
}

@Component({
    imports: [Toolbar, Action],
    template: `
        <app-toolbar>
            <button appAction>Save</button>
            @if (showDelete()) {
                <button appAction>Delete</button>
            }
        </app-toolbar>
    `,
})
export class Host {
    readonly showDelete = signal(false);
}
```

При первом рендере `initialCount` равен 1. После показа второй кнопки `count()` изменится на 2, а `initialCount`
останется 1, поскольку хук повторно не вызывается. Если нужно постоянно отображать количество, используй `count()`, а не
снимок из первого хука.

Записывать состояние в уже проверенное представление из content-хука рискованно: можно получить NG0100 в dev mode. Для
производных данных лучше `computed`, для разовой работы с DOM после рендера `afterNextRender`. Не ставь дорогостоящую
обработку в `ngAfterContentChecked` вместо реакции на конкретное изменение. См.
[Component Lifecycle](https://angular.dev/guide/components/lifecycle#ngaftercontentinit).

</td></tr></table>

</details>

<details>
<summary>Когда использовать ngAfterViewInit?</summary><br>
<table><tr><td>

**Короткий ответ**

ngAfterViewInit вызывается после создания view компонента и его view children. Его используют для логики, которой нужны
view queries, DOM-элементы или child components.

**Полный ответ**

`ngAfterViewInit` выполняется после инициализации представления компонента, поэтому динамические view queries к этому
моменту можно читать. Он не означает, что все приложение отрисовано браузером или что завершилась гидратация.

```ts
import {afterNextRender, Component, ElementRef, viewChild} from '@angular/core';

@Component({
    template: '<p #message>Ready</p>',
})
export class Message {
    readonly message = viewChild.required<ElementRef<HTMLParagraphElement>>('message');
    initialized = false;
    renderedText: string | null = null;

    constructor() {
        afterNextRender({
            read: () => {
                this.renderedText = this.message().nativeElement.textContent;
            },
        });
    }

    ngAfterViewInit(): void {
        this.initialized = Boolean(this.message());
    }
}
```

`ngAfterViewInit` позволяет получить экземпляр дочернего элемента или компонента. `afterNextRender` с фазой `read`
подходит для однократного чтения готового DOM: например, размера видимого элемента. Запись DOM лучше выполнять в фазе
`write`, чтобы уменьшить перемешивание чтений и записей. Callback не выполняется при SSR; `ngAfterViewInit` выполняется
и на сервере.

Если чтение view query требуется до появления элемента под `@if`, используй необязательный запрос и учитывай
`undefined`, а не `required`. Для изменяемой величины, связанной с DOM, используй подходящий наблюдатель и очищай его
при уничтожении. Не меняй уже проверенные обычные поля, которые используются в шаблоне, в after-view хуке: это может
привести к NG0100. `afterNextRender` также не гарантирует завершенную гидратацию всех компонентов. См.
[afterNextRender](https://angular.dev/api/core/afterNextRender).

</td></tr></table>

</details>

<details>
<summary>Как lifecycle связан с subscriptions, effects и cleanup?</summary><br>
<table><tr><td>

**Короткий ответ**

Все, что живет дольше одного synchronous render, должно иметь понятный lifetime: подписки, DOM listeners, timers,
WebSocket, observer APIs и effects.

**Полный ответ**

Все, что живет дольше одного synchronous render, должно иметь понятный lifetime: подписки, DOM listeners, timers,
WebSocket, observer APIs и effects.

В Angular для cleanup используют:

- `ngOnDestroy`, если класс явно реализует lifecycle hook;
- `DestroyRef.onDestroy()`, если cleanup удобнее зарегистрировать рядом с setup;
- `takeUntilDestroyed()` для imperative RxJS subscriptions;
- cleanup-функцию внутри `effect()`, если effect создает внешний ресурс.

```ts
export class LiveSearchComponent {
    private readonly destroyRef = inject(DestroyRef);

    ngOnInit(): void {
        this.form.valueChanges
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe((value) => this.search(value));

        const intervalId = window.setInterval(() => this.tick(), 1000);

        this.destroyRef.onDestroy(() => window.clearInterval(intervalId));
    }
}
```

`AsyncPipe`, `toSignal()` и finite `HttpClient` requests обычно управляют подпиской сами. Ручная подписка нужна, когда
есть imperative side effect или интеграция с внешним API.

</td></tr></table>

</details>

<details>
<summary>Что такое ngZone?</summary><br>
<table><tr><td>

**Короткий ответ**

NgZone — сервис интеграции Angular с ZoneJS. В zone-based приложении ZoneJS патчит асинхронные browser APIs и помогает
Angular определить момент, когда может потребоваться синхронизация представления.

**Полный ответ**

`NgZone` — сервис интеграции Angular с ZoneJS. В zone-based приложении ZoneJS патчит асинхронные browser APIs и помогает
Angular определить момент, когда может потребоваться синхронизация представления.

Важно для Angular 19–22:

- Angular 19 обычно использует ZoneJS, если приложение не настроено иначе.
- В Angular 20 zoneless включается через `provideZonelessChangeDetection()`.
- Начиная с Angular 21 zoneless является режимом по умолчанию.

В zoneless-приложении Angular получает точные уведомления от signals, template/host listeners, `AsyncPipe`,
`markForCheck()` и установки inputs.

`runOutsideAngular()` полезен в zone-based приложениях для частых событий сторонней библиотеки. В новом коде
предпочтительны точные реактивные уведомления, а не ручной глобальный `tick()`.

</td></tr></table>

</details>

<details>
<summary>Как обновлять представление, если ваша модель данных обновляется вне 'зоны'?</summary><br>
<table><tr><td>

**Короткий ответ**

В современном Angular предпочтительно записать новое значение в signal. Это работает и в zoneless-приложении:

**Полный ответ**

При обновлении из callback сторонней библиотеки Angular должен получить уведомление о новом состоянии. В современных
zone-based и zoneless приложениях удобно записывать результат в signal, который читается в шаблоне. Например, часы можно
запустить только после браузерного рендера и остановить при уничтожении компонента:

```ts
@Component({
    selector: 'app-clock',
    template: '{{ time() }}',
})
export class ClockComponent {
    readonly time = signal(new Date());

    constructor() {
        const destroyRef = inject(DestroyRef);

        afterNextRender(() => {
            const timer = setInterval(() => this.time.set(new Date()), 1000);

            destroyRef.onDestroy(() => clearInterval(timer));
        });
    }
}
```

Если библиотека меняет обычное поле, после записи вызовите `markForCheck()`, чтобы Angular учел изменение при следующей
проверке. Для отсоединенного view этого недостаточно: его нужно присоединить обратно или проверить локально через
`detectChanges()`.

В zone-based приложении `NgZone.runOutsideAngular()` позволяет регистрировать частые callbacks вне Angular Zone.
`NgZone.run()` возвращает выполнение в зону, но не эквивалентен прямому синхронному вызову `ApplicationRef.tick()`:
синхронизация может зависеть от завершения задач и coalescing. В zoneless режиме одного вызова `run()` недостаточно для
уведомления о произвольной мутации обычного поля. Глобальный `tick()` не нужен для каждого callback.

См. [Zoneless](https://angular.dev/guide/zoneless) и [NgZone](https://angular.dev/api/core/NgZone).

![Обновление состояния из внешнего события](assets/external-callback-change-detection.png)

</td></tr></table>

</details>

<details>
<summary>Что такое Shadow DOM и как с ним работать в Angular?</summary><br>
<table><tr><td>

**Короткий ответ**

Shadow DOM — браузерный механизм инкапсуляции DOM-поддерева и стилей web component. Внешние стили по умолчанию не
проникают внутрь shadow tree, а внутренние не влияют на остальную страницу.

**Полный ответ**

В режиме `ViewEncapsulation.ShadowDom` Angular создает настоящий shadow root на host-элементе. Граница появляется в DOM
браузера, в отличие от `Emulated`, где Angular добавляет служебные атрибуты к элементам своего шаблона и селекторам.
Например, внутреннюю кнопку можно намеренно открыть для стилизации через CSS part:

```ts
@Component({
    selector: 'app-player',
    template: '<button part="play">Играть</button>',
    styles: ['button { color: var(--player-color, black); }'],
    encapsulation: ViewEncapsulation.ShadowDom,
})
export class PlayerComponent {}
```

```css
app-player {
    --player-color: navy;
}

app-player::part(play) {
    border-radius: 8px;
}
```

Глобальный селектор `app-player button` не выбирает эту кнопку через границу shadow root. При этом наследуемые свойства
и CSS custom properties могут передаваться внутрь через host, а `::part(play)` работает только для элементов, которые
компонент явно открыл. Это и есть публичный контракт стилизации, а не доступ ко всем внутренностям.

Учитывайте также передачу фокуса и ретаргетинг событий: снаружи событие из shadow tree может иметь host вместо
внутренней кнопки в `event.target`. Проверяйте клавиатурное взаимодействие и внешний вид в реальном браузере. Shadow DOM
не является границей безопасности или изоляцией JavaScript. См.
[Angular: стили компонентов](https://angular.dev/guide/components/styling) и
[CSS Shadow Parts](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Shadow_parts).

</td></tr></table>

</details>

<details>
<summary>В чем преимущества и недостатки Regular DOM (Angular) перед Virtual DOM (React)?</summary><br>
<table><tr><td>

**Короткий ответ**

Формулировка упрощает реальность: и Angular, и React в итоге обновляют настоящий DOM, но используют разные модели
определения изменений.

**Полный ответ**

Формулировка упрощает реальность: и Angular, и React в итоге обновляют настоящий DOM, но используют разные модели
определения изменений.

Angular компилирует шаблон в точные инструкции создания и обновления узлов. Ему не обязательно каждый раз строить новое
виртуальное дерево и сравнивать его целиком. React обычно создает новое представление Virtual DOM и выполняет
reconciliation.

Преимущества подхода Angular:

- компилятор заранее знает, какие bindings нужно обновлять;
- предсказуемая структура шаблонов;
- хорошая интеграция change detection, signals и DI.

Возможные недостатки:

- лишние проверки при неудачно спроектированном change detection;
- сложнее интеграция ручных DOM-изменений;
- производительность сильно зависит от структуры компонентов, `track`, неизменяемых обновлений и границ реактивности.

Нельзя утверждать, что один подход всегда быстрее. Нужно измерять конкретный сценарий: большие списки, частые события,
startup, memory и стоимость обновления.

</td></tr></table>

</details>

### Angular component styling

<details>
<summary>Что такое ViewEncapsulation?</summary><br>
<table><tr><td>

**Короткий ответ**

ViewEncapsulation управляет областью действия component styles: Emulated эмулирует изоляцию атрибутами, ShadowDom
использует настоящий shadow root, None делает стили глобальными.

**Полный ответ**

`ViewEncapsulation` управляет областью действия component styles: `Emulated` эмулирует изоляцию атрибутами, `ShadowDom`
использует настоящий shadow root, `None` делает стили глобальными.

В режиме `Emulated` Angular добавляет служебные атрибуты на host и элементы своего шаблона, затем переписывает
CSS-селекторы. Это ограничивает выход локальных правил наружу, но не запрещает глобальному правилу `button {color: red}`
влиять на кнопку внутри компонента. Не следует использовать сгенерированные имена атрибутов в тестах или публичном CSS.

В режиме `ShadowDom` границу создает сам браузер: обычный глобальный селектор не выбирает узел внутри shadow root.
Наследуемые свойства и CSS custom properties при этом могут передаваться через host. `None` подходит для намеренно
глобальных правил, например стилей дизайн-системы; для обычного компонента он повышает риск конфликтов с другими
шаблонами.

![Границы стилей в трех режимах инкапсуляции](assets/view-encapsulation-boundaries.png)

Режим выбирают по требованиям дизайн-системы, SSR, theming и интеграции со сторонними стилями. В новых версиях Angular
есть также экспериментальный `ExperimentalIsolatedShadowDom`; проверяйте его доступность и ограничения в установленной
версии. Подробнее: [Component styling](https://angular.dev/guide/components/styling).

</td></tr></table>

</details>

<details>
<summary>Для чего нужен :host в стилях компонента?</summary><br>
<table><tr><td>

**Короткий ответ**

:host выбирает host-элемент текущего компонента. Это удобно для layout, display, CSS custom properties и состояний,
которые принадлежат самому компоненту.

**Полный ответ**

`:host` выбирает host-элемент текущего компонента. Это удобно для layout, display, CSS custom properties и состояний,
которые принадлежат самому компоненту.

```css
:host {
    display: block;
}

:host(.compact) {
    --card-gap: 8px;
}
```

Для `<app-card class="compact">` второе правило задает переменную всему host, а вложенное содержимое может использовать
`gap: var(--card-gap)`. Селектор `:host(.compact)` не совпадает с классом `compact` на внутреннем `div`; класс должен
быть на самом элементе `app-card`, например через host binding.

Обычный селектор `.compact` в инкапсулированных стилях, напротив, нацелен на элементы шаблона компонента. При
`ViewEncapsulation.None` нельзя полагаться на обработку `:host` компилятором как в режиме `Emulated`: используйте явный
глобальный селектор или сохраните инкапсуляцию.

</td></tr></table>

</details>

<details>
<summary>Для чего нужен :host-context?</summary><br>
<table><tr><td>

**Короткий ответ**

:host-context(.theme-dark) применяет стиль компонента, если один из предков host-элемента соответствует selector. Его
используют для theme flags и интеграции с внешним layout context.

**Полный ответ**

`:host-context(.theme-dark)` применяет стиль компонента, если один из предков host-элемента соответствует selector. Его
используют для theme flags и интеграции с внешним layout context.

Например, `:host-context(.theme-dark) .title {color: white}` сработает в режиме `Emulated`, если класс `theme-dark` есть
на host или его предке. Angular преобразует такой селектор в процессе компиляции; это не гарантия нативной поддержки
браузером при переходе на `ShadowDom`.

Не стоит строить на нем сложную зависимость от DOM-иерархии: темы обычно надежнее передавать через CSS custom properties
или явные classes. Так, контейнер темы задает `--title-color: white`, а компонент использует
`color: var(--title-color, black)`. При переносе компонента в другой контейнер значения продолжат определяться
наследованием, без знания точной структуры DOM.

</td></tr></table>

</details>

<details>
<summary>Как стилизовать projected content?</summary><br>
<table><tr><td>

**Короткий ответ**

Projected content принадлежит родительскому view, поэтому стили дочернего компонента с encapsulation не всегда
применяются к внутренним элементам projection.

**Полный ответ**

При `ViewEncapsulation.Emulated` Angular добавляет атрибут области видимости к узлам, созданным шаблоном компонента.
Узел из проекции физически оказывается внутри принимающего компонента, но создан родительским шаблоном; у него нет
атрибута области видимости принимающего компонента.

```ts
@Component({
    selector: 'app-card',
    template: '<section class="frame"><ng-content /></section>',
    styles: ['.frame { padding: 12px; color: var(--card-color, black); }'],
})
export class CardComponent {}
```

```html
<app-card style="--card-color: navy">
    <h2 class="title">Отчет</h2>
</app-card>
```

Правило `.title { color: red; }` в стилях `CardComponent` не выберет этот проецируемый заголовок. Зато родительский
компонент может стилизовать собственный `.title`, а цвет из CSS-переменной наследуется через обертку, если у самого
заголовка нет переопределяющего правила. Карточка отвечает за отступы и рамку, родитель за разметку и локальный стиль
переданного содержимого.

Для библиотечного компонента лучше задокументировать CSS-переменные и классы, чем рассчитывать на внутреннюю структуру.
`::part()` относится к настоящему Shadow DOM, а не к атрибутам Emulated. См.
[Content projection](https://angular.dev/guide/components/content-projection) и
[Styling](https://angular.dev/guide/components/styling).

![Граница стилей между карточкой и проецируемым заголовком](assets/projected-content-scope.png)

</td></tr></table>

</details>

<details>
<summary>Почему ::ng-deep считают legacy escape hatch?</summary><br>
<table><tr><td>

**Короткий ответ**

::ng-deep пробивает style encapsulation и влияет на вложенные компоненты. Это legacy escape hatch для сложных
интеграций, а не основной инструмент дизайна.

**Полный ответ**

В режиме Emulated компилятор Angular прекращает добавлять ограничивающий атрибут после `::ng-deep`. Поэтому важно, какая
часть селектора находится до него:

```css
.title {
    color: red;
}

:host ::ng-deep .title {
    color: red;
}

::ng-deep .title {
    color: red;
}
```

Первое правило ограничено собственным шаблоном; второе может затронуть любые подходящие DOM-потомки host, включая
проекцию; третье действует как глобальное правило и может покрасить заголовок даже в другой карточке. `:host` сужает
область совпадения, но не спасает от изменений структуры стороннего компонента при обновлении. Если overlay перенесен в
контейнер вне host, второе правило также не найдет его.

`::ng-deep` не пробивает настоящий shadow root: это специальное преобразование селекторов Angular. При миграции сначала
проверьте, может ли библиотека открывать CSS-переменную, публичный класс или настройку компонента. Для правил, которые
должны действовать глобально, используйте отдельный глобальный stylesheet с узким селектором. См.
[Styling](https://angular.dev/guide/components/styling).

</td></tr></table>

</details>

### Angular animations

<details>
<summary>Что такое trigger в Angular animations?</summary><br>
<table><tr><td>

**Короткий ответ**

Trigger объединяет имя анимации, список состояний и переходов. В template его привязывали к элементу, а значение binding
определяло текущее состояние:

**Полный ответ**

Trigger объединяет имя анимации, список состояний и переходов. В template его привязывали к элементу, а значение binding
определяло текущее состояние:

```html
<section [@panel]="isOpen() ? 'expanded' : 'collapsed'"></section>
```

Для современного Angular стоит отдельно проговорить, что legacy trigger API может встретиться при поддержке старого
кода, а новые enter/leave и state-driven animation cases часто проще решить CSS transition, Web Animations API или
анимациями UI-kit.

</td></tr></table>

</details>

<details>
<summary>Что такое wildcard-состояние в Angular animations?</summary><br>
<table><tr><td>

**Короткий ответ**

Wildcard означает любое состояние. Его использовали, когда анимация должна сработать независимо от конкретного
начального или конечного значения:

**Полный ответ**

Wildcard `*` означает любое состояние. Его использовали, когда анимация должна сработать независимо от конкретного
начального или конечного значения:

```ts
transition('* => expanded', animate('200ms'));
transition('collapsed => *', animate('150ms'));
transition('* => *', animate('120ms'));
```

Такой transition удобен для fallback-логики, но в сложных компонентах может скрывать реальные состояния. Лучше явно
называть важные UI states и оставлять wildcard только для универсального поведения.

</td></tr></table>

</details>

<details>
<summary>Как в legacy Angular animations определить переход между двумя состояниями?</summary><br>
<table><tr><td>

**Короткий ответ**

В старом DSL из @angular/animations состояния описывали через state(), а переходы между ними через transition(). Такой
код все еще встречается в legacy-проектах, хотя для нового кода в Angular 20.2+ предпочтительнее CSS-анимации и
animate.enter / animate.leave.

**Полный ответ**

В старом DSL из `@angular/animations` состояния описывали через `state()`, а переходы между ними через `transition()`.
Такой код все еще встречается в legacy-проектах, хотя для нового кода в Angular 20.2+ предпочтительнее CSS-анимации и
`animate.enter` / `animate.leave`.

```ts
trigger('panel', [
    state('collapsed', style({height: '0'})),
    state('expanded', style({height: '*'})),
    transition('collapsed <=> expanded', animate('200ms ease-out')),
]);
```

На интервью важно объяснить не только синтаксис, но и жизненный цикл: Angular применяет trigger к элементу, сравнивает
предыдущее и новое состояние, затем запускает подходящий transition.

</td></tr></table>

</details>

### Dependency Injection

<details>
<summary>Чем DI-паттерн отличается от Angular DI?</summary><br>
<table><tr><td>

**Короткий ответ**

Dependency Injection как паттерн означает, что класс не создает зависимости сам, а получает их снаружи. Это уменьшает
связанность и упрощает тестирование.

**Полный ответ**

Dependency Injection как паттерн означает, что класс не создает зависимости сам, а получает их снаружи. Это уменьшает
связанность и упрощает тестирование.

Angular DI — конкретная реализация этого паттерна: Angular хранит providers в иерархии injectors, находит dependency по
token и управляет lifetime экземпляров. Базовый пример Angular DI см. в вопросе
[«Что такое DI в Angular?»](#angular-core).

</td></tr></table>

</details>

<details>
<summary>Что такое Singleton Service и с какой целью его используют в Angular?</summary><br>
<table><tr><td>

**Короткий ответ**

Это сервисы, объявленные в приложении и имеющие один экземпляр на все приложение. Его можно объявить двумя способами:

**Полный ответ**

Это сервисы, объявленные в приложении и имеющие один экземпляр на все приложение. Его можно объявить двумя способами:

- `@Injectable({providedIn: "root"})` — предпочтительный tree-shakable вариант.
- Зарегистрировать provider в `ApplicationConfig` при `bootstrapApplication()`.

Provider в компоненте или route создает scoped instance, а не глобальный singleton. При lazy routes могут существовать
дочерние `EnvironmentInjector`.

```ts
@Injectable({providedIn: 'root'})
export class SessionService {
    private readonly userState = signal<User | null>(null);
    readonly user = this.userState.asReadonly();
}
```

NgModule `providers` остается legacy-вариантом.

</td></tr></table>

</details>

<details>
<summary>Как можно определить свой обработчик ErrorHandler, Logging, Cache в Angular?</summary><br>
<table><tr><td>

**Короткий ответ**

Глобальные необработанные ошибки можно направить в собственный ErrorHandler:

**Полный ответ**

Глобальные необработанные ошибки можно направить в собственный `ErrorHandler`:

```ts
@Injectable()
export class AppErrorHandler implements ErrorHandler {
    handleError(error: unknown): void {
        reportError(error);
    }
}

export const appConfig: ApplicationConfig = {
    providers: [{provide: ErrorHandler, useClass: AppErrorHandler}],
};
```

HTTP-ошибки, logging и HTTP-cache удобно централизовать функциональными interceptors через
`provideHttpClient(withInterceptors([...]))`.

Важно разделять ответственность:

- ожидаемую ошибку обрабатывает ближайший feature и показывает понятное состояние UI;
- interceptor добавляет общий контекст, авторизацию, retry только для безопасных случаев;
- глобальный `ErrorHandler` является последней границей и отправляет диагностику;
- logger скрывается за собственным интерфейсом, чтобы заменить реализацию и отключить чувствительные данные.

Не следует автоматически повторять все запросы или кешировать мутации.

</td></tr></table>

</details>

### Angular Change Detection

<details>
<summary>Что такое Change Detection, как работает Change Detection Mechanism?</summary><br>
<table><tr><td>

**Короткий ответ**

Change Detection — синхронизация состояния приложения с DOM. Angular выполняет скомпилированные инструкции шаблона и
обновляет bindings, значения которых изменились.

**Полный ответ**

Change Detection — синхронизация состояния приложения с DOM. Angular выполняет скомпилированные инструкции шаблона и
обновляет bindings, значения которых изменились.

Angular должен получить уведомление, что view может быть dirty. Основные источники:

- изменение signal, прочитанного шаблоном;
- установка input;
- template или host listener;
- новое значение в `AsyncPipe`;
- `ChangeDetectorRef.markForCheck()`;
- подключение или удаление view.

В zone-based приложении ZoneJS также планирует синхронизацию после async-задач. В zoneless Angular опирается на точные
уведомления; начиная с Angular 21 zoneless используется по умолчанию.

Во время одной проверки Angular обходит дерево views сверху вниз. Не следует менять уже проверенное состояние во время
рендера.

</td></tr></table>

</details>

<details>
<summary>Какие существуют стратегии обнаружения изменений?</summary><br>
<table><tr><td>

**Короткий ответ**

Есть две стратегии:

**Полный ответ**

В Angular 22 стратегия `OnPush` стала стратегией по умолчанию. В старых версиях по умолчанию использовалась `Default`
(`CheckAlways`); современное название для такой проверки — `Eager`. Это отдельная настройка от zoneless: стратегия
решает, проверять ли конкретное представление во время обхода дерева, а scheduler определяет, когда запускать проверку.

`Eager` проверяет компонент при достижении его представления во время обхода. `OnPush` позволяет пропустить
неизменившееся поддерево. Причинами проверки могут быть обновление входа, событие в поддереве, изменение signal из
шаблона, эмиссия `AsyncPipe` или вызов `markForCheck()`.

Например, родитель передает карточке объект `user`. При изменении `user.name` на том же объекте карточка может остаться
со старым текстом: входная ссылка прежняя. Создание нового объекта `{...user, name: newName}` и передача его через
binding уведомит карточку. Если пользователь нажмет кнопку внутри карточки, событие может вызвать проверку и
замаскировать дефект, поэтому тестируйте изменение извне. См.
[стратегии Angular](https://angular.dev/api/core/ChangeDetectionStrategy) и
[пропуск поддеревьев](https://angular.dev/best-practices/skipping-subtrees).

</td></tr></table>

</details>

<details>
<summary>Сколько Change Detector(ов) может быть во всем приложении?</summary><br>
<table><tr><td>

**Короткий ответ**

У каждого component view есть собственное представление change detection, связанное в дерево views. Ivy как отдельная
тема является historical topic: сегодня это обычный runtime Angular, а его внутренние структуры LView/TView не являются
публичным API. AbstractChangeDetector не является актуальной моделью публичного API.

**Полный ответ**

Количество проверяемых views меняется в течение жизни приложения. Кроме component views существуют embedded views,
например строки, созданные `@for`, или экземпляры `ng-template`. При их создании и удалении меняется и структура
проверки. Поэтому не следует считать change detectors по числу классов компонентов или числу DOM-узлов.

Публичный `ChangeDetectorRef` позволяет управлять проверкой конкретного view. Например, у большого виджета можно
временно отключить автоматические проверки через `detach()` и обновлять его локально через `detectChanges()`. Пометка
через `markForCheck()` не вернет отсоединенный view в обычное дерево проверок; для этого нужен `reattach()`.

Обычно такой ручной контроль нужен только после измерения реального узкого места. Слишком раннее отключение может
оставить пользовательский интерфейс со старым значением, включая состояния загрузки и ошибки. Внутренние структуры
`LView` и `TView` не являются контрактом для приложения. См.
[ChangeDetectorRef](https://angular.dev/api/core/ChangeDetectorRef) и
[EmbeddedViewRef](https://angular.dev/api/core/EmbeddedViewRef).

</td></tr></table>

</details>

<details>
<summary>Основное отличие constructor от ngOnInit?</summary><br>
<table><tr><td>

**Короткий ответ**

Конструктор — механизм JavaScript/TypeScript. Angular создает экземпляр класса и предоставляет injection context,
поэтому зависимости можно получать через inject() в инициализаторах полей.

**Полный ответ**

Конструктор создает экземпляр класса; Angular предоставляет injection context, поэтому в конструкторе и инициализаторах
полей можно вызывать `inject()`. Но входные значения родителя Angular установит позднее. `ngOnInit` вызывается один раз
после первоначальной установки входов.

```ts
import {Component, computed, input} from '@angular/core';

@Component({
    template: '<p>{{ title() }}</p>',
})
export class EmployeeCard {
    readonly employeeId = input.required<number>();
    readonly title = computed(() => 'Employee ' + this.employeeId());
    initialId: number | undefined;

    ngOnInit(): void {
        this.initialId = this.employeeId();
    }
}
```

Если родитель установил `employeeId` в 42, то `initialId` будет равен 42. Если затем вход изменится на 43, представление
покажет Employee 43, но `initialId` останется прежним. Поэтому снимок в `ngOnInit` подходит для разовой инициализации, а
производное значение нужно вычислять реактивно. Чтение `input.required()` прямо в конструкторе до установки входа может
выбросить NG0950. Angular 22 также выявляет прямое раннее чтение при AOT-компиляции (NG8118). Само создание `computed`
не читает вход до вычисления.

Другой важный момент: `ngOnInit` не является injection context для вызова `inject()` без дополнительной настройки.
Получай сервисы в полях или конструкторе, а работу со входами выполняй после их установки. Для browser-only действий с
DOM выбирай render callback; он не запускается при SSR. См.
[Component Lifecycle](https://angular.dev/guide/components/lifecycle).

</td></tr></table>

</details>

<details>
<summary>Чем markForCheck() отличается от detectChanges(), detach() и reattach()?</summary><br>
<table><tr><td>

**Короткий ответ**

Для OnPush обычно нужен markForCheck(). detectChanges() используют на узких интеграционных границах. detach() оправдан
для редко обновляемых тяжелых views, если команда явно управляет их обновлением.

**Полный ответ**

`markForCheck()` уведомляет Angular о необходимости проверить представление при следующей синхронизации, не требует
немедленно читать все bindings. `detectChanges()` запускает локальную синхронную проверку текущего представления и его
дочерних представлений. Это полезно, если результат нужен в строго определенный момент, но частые вызовы могут
перечеркнуть выигрыш от обычного планирования.

`detach()` исключает представление из обычных проверок, даже если его пометили dirty. Оно по-прежнему существует:
подписки и таймеры не останавливаются сами. `reattach()` возвращает представление в дерево, но не заменяет уведомление о
новом состоянии.

Например, виджет получает десятки событий в секунду, а показывать актуальный счет достаточно раз в секунду. Его можно
отсоединить и вызвать `detectChanges()` по собственному таймеру. Перед уничтожением компонента таймер необходимо
отменить. Для обычной страницы с редкими обновлениями достаточно signals или `markForCheck()`; ручное управление
добавляет риски устаревшего UI. См. [ChangeDetectorRef](https://angular.dev/api/core/ChangeDetectorRef).

![Отсоединенное представление и локальная проверка](assets/change-detector-detach.png)

</td></tr></table>

</details>

<details>
<summary>Что такое coalescing Change Detection и как найти лишние проверки?</summary><br>
<table><tr><td>

**Короткий ответ**

Coalescing объединяет несколько событий или вызовов NgZone.run() в одну проверку, уменьшая повторную работу в zone-based
приложении.

**Полный ответ**

Coalescing объединяет несколько событий или вызовов `NgZone.run()` в одну проверку, уменьшая повторную работу в
zone-based приложении.

Диагностика:

- Angular DevTools Profiler показывает change detection и render cost;
- Chrome Performance помогает найти long tasks, layout и scripting;
- временный счетчик в development-сборке показывает частоту вызова hot-path;
- тяжелые template methods заменяют `computed()` или pure pipe;
- проверяют мутации, частые DOM events и слишком широкое общее состояние.

Сначала измеряют конкретный сценарий, затем оптимизируют component boundaries, список, вычисления или scheduling.

</td></tr></table>

</details>

<details>
<summary>Что такое zoneless Angular?</summary><br>
<table><tr><td>

**Короткий ответ**

Zoneless Angular — режим, в котором Angular не полагается на ZoneJS для глобального перехвата async APIs. Вместо этого
view помечается dirty точными уведомлениями:

**Полный ответ**

В Angular 21 и новее zoneless включен по умолчанию, если приложение явно не выбирает zone-based режим. Angular получает
уведомления от core API: signal из шаблона изменился, сработал template listener, установлен вход через
`ComponentRef.setInput()`, `AsyncPipe` получил значение или вызван `markForCheck()`. Произвольный таймер сам по себе не
гарантирует обновления шаблона.

Например, WebSocket callback меняет обычное поле `count`. Если поле отображается в шаблоне, оно может не обновиться до
другого события. Объявление `count = signal(0)` и вызов `count.set(value)` решают это при условии, что шаблон читает
`count()`. Для Reactive Forms есть отдельная ловушка: `setValue()` и `FormArray.push()` меняют модель и могут отправить
события формы, но сами не планируют проверку представления. Если шаблон читает состояние модели, свяжите события формы с
signal или `markForCheck()`.

При тестировании воспроизведите внешний callback и дождитесь стабилизации fixture, не вызывая `fixture.detectChanges()`
после каждого изменения: принудительная проверка может скрыть пропущенное уведомление. См.
[zoneless Angular](https://angular.dev/guide/zoneless).

</td></tr></table>

</details>

### Angular Signals

<details>
<summary>Что такое Signals и когда их использовать?</summary><br>
<table><tr><td>

**Короткий ответ**

Signal — реактивный контейнер для значения. Angular отслеживает чтение signal и обновляет зависящие от него вычисления и
представления при изменении.

**Полный ответ**

Signal — реактивный контейнер для значения. Angular отслеживает чтение signal и обновляет зависящие от него вычисления и
представления при изменении.

```ts
export class CounterComponent {
    readonly count = signal(0);
    readonly doubled = computed(() => this.count() * 2);

    increment(): void {
        this.count.update((value) => value + 1);
    }
}
```

- `signal()` хранит изменяемое состояние.
- `computed()` описывает чистое производное значение.
- `effect()` запускает побочный эффект и должен использоваться только для интеграции с внешними системами.
- Значение изменяют через `set()` или `update()`, не мутируя объект внутри signal напрямую.
- `linkedSignal()` создает writable state, которое пересчитывается при изменении источника, но может временно
  редактироваться пользователем.
- `resource()`/`httpResource()` описывают асинхронные данные в signal-модели; перед использованием нужно учитывать
  статус API в конкретной версии Angular.
- `toSignal()` и `toObservable()` связывают signals с RxJS на границах.
- `untracked()` читает signal без регистрации зависимости.

Inputs и queries также являются signals:

```ts
export class SearchComponent {
    readonly query = input('');
    readonly field = viewChild.required<ElementRef<HTMLInputElement>>('field');
    readonly normalizedQuery = computed(() => this.query().trim().toLowerCase());
}
```

Signals подходят для локального синхронного состояния, derived state и template-facing значений. RxJS удобнее для
отмены, событий во времени, WebSocket, polling и сложной оркестрации. Эти инструменты дополняют друг друга.

</td></tr></table>

</details>

<details>
<summary>В чем разница между input(), output() и model()?</summary><br>
<table><tr><td>

**Короткий ответ**

input() поддерживает required inputs, aliases и transforms. model() используют, когда ребенок действительно должен
изменять связанное значение; для обычного события достаточно output().

**Полный ответ**

`input()` объявляет вход компонента: его `InputSignal` читается реактивно, но дочерний компонент не может вызвать
`set()` на этом входе. `output()` объявляет отдельное событие, например `submitted` или `closed`. `model()` объединяет
изменяемый вход и автоматически созданный выход с суффиксом `Change`.

Например, для регулятора громкости `value = model(50)` позволяет родителю написать `[(value)]="volume"`. При вызове
`value.set(60)` в дочернем компоненте Angular обновит связанное значение родителя. Отдельный `output<number>()` с тем же
смыслом не нужен: если родитель будет реагировать на оба события, он может обработать одно изменение дважды. Отдельный
выход имеет смысл для другого события, например подтверждения значения после окончания жеста.

Для обычного входа можно задать transform (например `booleanAttribute`), но model inputs не поддерживают transforms.
Если вход обязательный, объявите `input.required<T>()`: отсутствие binding выявляется при проверке шаблона. Проверьте
изменения от родителя, от ребенка и то, что побочный эффект запускается ровно один раз. См.
[входы компонентов](https://angular.dev/guide/components/inputs).

</td></tr></table>

</details>

<details>
<summary>В чем разница между computed(), effect() и linkedSignal()?</summary><br>
<table><tr><td>

**Короткий ответ**

computed() создает readonly производное значение. Вычисление lazy, memoized и не должно иметь side effects:

**Полный ответ**

`computed()` возвращает значение, полностью определяемое источниками, например сумму корзины. Оно вычисляется при чтении
и кешируется, а зависимости выбираются по реально прочитанным signals. Копировать сумму в другой writable signal через
`effect()` не нужно: это создает вторую версию одного состояния.

`linkedSignal()` подходит для выбора пользователя, ограниченного изменяющимся набором вариантов. Например, после
перезагрузки списка способов доставки нужно сохранить выбранный ID, если он еще существует, иначе выбрать первый
доступный вариант или `null`. Вариант `linkedSignal({source, computation})` получает предыдущий результат через
`previous?.value`; сравнивать лучше стабильный ID, а не ссылку на объект из старого HTTP-ответа. Проверьте три случая:
список изменился, выбранный ID остался; ID исчез; список пуст.

`effect()` подходит для внешней системы, например синхронизации с графической библиотекой. Если каждый запуск открывает
подписку или устанавливает таймер, зарегистрируйте освобождение ресурса через `onCleanup`: оно выполнится перед
следующим запуском или при уничтожении effect. Для DOM, который должен быть уже отрисован, предусмотрен
`afterRenderEffect()`. См. [linkedSignal](https://angular.dev/guide/signals/linked-signal) и
[эффекты](https://angular.dev/guide/signals/effect).

</td></tr></table>

</details>

<details>
<summary>Практическая задача: в чем проблема с каскадными computed() при фильтрации комментариев?</summary><br>
<table><tr><td>

**Короткий ответ**

Каскадные `computed()` корректны: Angular вычисляет их лениво, кеширует результаты и отслеживает зависимости. Проблема
возможна в повторной фильтрации одного массива, если нужны оба списка, и в неочевидной логике `hasTriggers()`. Само по
себе количество `computed()` не означает лишних пересчетов.

**Полный ответ**

Посмотрите на код. Что произойдет при изменении `allComments()`, сколько раз будет выполнена фильтрация и как можно
упростить реализацию?

```ts
protected readonly triggerTabComments = computed(() =>
  this.allComments().filter((comment) => comment.isTrigger),
);

protected readonly otherTabComments = computed(() =>
  this.allComments().filter((comment) => !comment.isTrigger),
);

protected readonly allTabComments = computed(() =>
  this.hasTriggers() ? this.otherTabComments() : this.allComments(),
);
```

**Разбор:**

- `triggerTabComments` и `otherTabComments` независимо фильтруют один источник. Если прочитать оба значения после
  изменения `allComments()`, произойдут два прохода по массиву. На небольших списках это обычно не проблема.
- `computed()` выполняется только при чтении, запоминает результат и пересчитывается при следующем чтении после
  изменения зависимости. Объявление нескольких `computed()` не запускает все фильтры на каждом change detection.
- Зависимости `allTabComments` динамические: при `hasTriggers() === true` он читает `otherTabComments()`, иначе —
  напрямую `allComments()`. Неиспользуемая ветка не вычисляется только из-за этого `computed()`.
- При `hasTriggers() === false` вкладка «Все» получает исходный массив, включая комментарии с `isTrigger`. Это корректно
  только если соответствует требованиям. Из фрагмента не видно, что именно означает `hasTriggers()`.

Если оба отфильтрованных списка нужны одновременно и профилирование показало затраты, можно разбить комментарии на
группы за один проход:

```ts
protected readonly commentsByType = computed(() => {
  const comments = this.allComments();
  const trigger: Array<(typeof comments)[number]> = [];
  const other: Array<(typeof comments)[number]> = [];

  for (const comment of comments) {
    if (comment.isTrigger) {
      trigger.push(comment);
    } else {
      other.push(comment);
    }
  }

  return {trigger, other};
});

protected readonly triggerTabComments = computed(() => this.commentsByType().trigger);
protected readonly otherTabComments = computed(() => this.commentsByType().other);

protected readonly allTabComments = computed(() =>
  this.hasTriggers() ? this.otherTabComments() : this.allComments(),
);
```

Так классификация выполняется за один проход, когда читается хотя бы одна группа. Компромисс: вычисляются обе группы,
даже если нужна только одна. Если используется лишь вкладка «Все», исходный вариант может оказаться дешевле благодаря
ленивым вычислениям.

**Вывод:** не следует заменять каскадные `computed()` одним большим вычислением без причины. Сначала проверьте
бизнес-логику, фактические чтения signals и стоимость фильтрации; оптимизируйте только обнаруженную проблему.

Документация: [Angular Signals](https://angular.dev/guide/signals).

</td></tr></table>

</details>

<details>
<summary>Когда использовать resource(), httpResource() и RxJS?</summary><br>
<table><tr><td>

**Короткий ответ**

resource() связывает async loader с signal-параметрами и предоставляет value, status, error и loading state.
httpResource() делает похожую модель для HttpClient.

**Полный ответ**

`resource()` связывает реактивные параметры с асинхронной операцией чтения; `httpResource()` использует HTTP-стек
Angular, включая interceptors. В обоих случаях шаблон получает состояние загрузки, ошибку и результат. Если функция
параметров возвращает `undefined`, запрос не выполняется и ресурс находится в состоянии idle.

При смене ID пользователя с A на B предыдущая загрузка отменяется. Для обычного `resource()` передавайте `abortSignal`
из loader в `fetch`, иначе сама сетевая операция может продолжиться. Кроме того, `fetch` не считает HTTP 404 или 500
отклоненным Promise: проверяйте `response.ok` до чтения ответа. В шаблоне проверяйте `hasValue()` перед чтением
`value()`: в состоянии error такое чтение может выбросить ошибку.

Для сохранения заказа не используйте реактивный ресурс: изменение параметров или уничтожение ресурса может отменить
запрос, но не гарантирует отмену операции на сервере. Здесь нужна явная команда через `HttpClient`. RxJS удобен для
событий, где важны политика конкуренции, повтор, порядок и комбинация потоков. Проверяйте статус API в целевой версии
Angular; см. [resource](https://angular.dev/guide/signals/resource) и
[httpResource](https://angular.dev/guide/http/http-resource).

![Состояние ресурса при чтении и ошибке](assets/resource-read-state.png)

</td></tr></table>

</details>

### RxJS

<details>
<summary>Для чего нужен RxJS и какую проблему он решает?</summary><br>
<table><tr><td>

**Короткий ответ**

RxJS предоставляет модель потоков для асинхронных значений и событий. Он помогает декларативно описывать:

**Полный ответ**

RxJS предоставляет модель потоков для асинхронных значений и событий. Он помогает декларативно описывать:

- HTTP-запросы и их отмену;
- пользовательский ввод;
- WebSocket и polling;
- объединение нескольких источников;
- retry, timeout, debounce, кеширование;
- управление временем жизни подписок.

```ts
readonly users$ = this.search.valueChanges.pipe(
  debounceTime(300),
  distinctUntilChanged(),
  switchMap((query) => this.api.search(query)),
);
```

Сила RxJS не в замене Promise, а в композиции последовательностей из нуля, одного или многих значений. Для простого
локального синхронного состояния в Angular чаще достаточно signals; для сложной асинхронной координации RxJS остается
подходящим инструментом.

</td></tr></table>

</details>

<details>
<summary>Что такое Observable?</summary><br>
<table><tr><td>

**Короткий ответ**

Observable - ленивый поток значений. Он начинает работу при подписке и может передать ноль, одно или несколько значений,
ошибку и сигнал завершения.

**Полный ответ**

Observable описывает источник уведомлений, а не обязательно уже запущенную операцию. Подписчик получает значения через
`next`, затем максимум одно терминальное уведомление: `error` или `complete`. После него новых значений нет. Поток может
также не завершаться (например, события браузера).

```ts
import {Observable} from 'rxjs';

const numbers$ = new Observable<number>((subscriber) => {
    subscriber.next(1);
    subscriber.next(2);
    subscriber.complete();
    return () => console.log('Ресурс освобожден');
});

numbers$.subscribe(console.log);
```

Этот пример синхронный: Observable не означает асинхронность. Функция очистки вызывается и при обычном завершении, и при
досрочной отписке. Отписка не вызывает обработчик `complete` подписчика. Для горячего источника producer может работать
и до подписки; ленивым является подключение наблюдателя, а не обязательно сам producer.

[Контракт Observable](https://rxjs.dev/guide/observable).

</td></tr></table>

</details>

<details>
<summary>Что такое Observer, subscription и обработка ошибок в Observable?</summary><br>
<table><tr><td>

**Короткий ответ**

Observer — объект или набор callbacks, который получает уведомления Observable:

**Полный ответ**

Observer — объект или набор callbacks, который получает уведомления Observable:

- `next(value)` для очередного значения;
- `error(error)` для ошибки;
- `complete()` для завершения.

Subscription — результат `subscribe()`. Через него можно отменить выполнение и освободить ресурсы.

```ts
const subscription = source$.subscribe({
    next: (value) => this.handleValue(value),
    error: (error) => this.handleError(error),
    complete: () => this.finish(),
});

subscription.unsubscribe();
```

Если не передать `error` handler, ошибка все равно завершит stream и может попасть в глобальную обработку. В UI-коде
часто лучше обрабатывать ошибку оператором `catchError`, чтобы вернуть явное error-state или fallback-значение.

</td></tr></table>

</details>

<details>
<summary>В чем разница между Observable и Promise?</summary><br>
<table><tr><td>

**Короткий ответ**

Promise возвращает один будущий результат и начинает выполнение сразу после создания. Observable ленивый, может передать
несколько значений и предоставляет операторы для композиции, повторов и отмены через отписку.

**Полный ответ**

Promise имеет одно окончательное состояние: выполнен со значением или отклонен с причиной. Повторный `then` наблюдает
тот же результат. Cold Observable запускает собственное выполнение для каждой подписки; один и тот же объект Observable
может дать различные результаты разным подписчикам.

```ts
import {defer, from} from 'rxjs';

const promise = fetch('/api/users');
const existing$ = from(promise);
const fresh$ = defer(() => fetch('/api/users'));
```

В первом случае запрос начинается при вызове `fetch`, еще до подписки; `from` не превращает его в ленивую операцию.
Второй вариант откладывает вызов до каждой подписки. Но отписка от любого из этих Promise-оберток не отменяет сам
`fetch`. Для этого требуется `AbortController` или источник с собственной очисткой. Angular HttpClient поддерживает
отмену незавершенного запроса при отписке.

Для однократного чтения без композиции удобно использовать Promise; для потока изменений фильтра, отмены устаревших
чтений и повторного подключения удобнее Observable. Не преобразовывайте бесконечный поток в `lastValueFrom`: он будет
ждать завершения.

[HttpClient](https://angular.dev/guide/http/making-requests).

</td></tr></table>

</details>

<details>
<summary>Чем cold Observable отличается от hot Observable?</summary><br>
<table><tr><td>

**Короткий ответ**

Cold Observable запускает producer отдельно для каждой подписки. HttpClient возвращает cold Observable: каждый
subscribe() отправляет новый запрос.

**Полный ответ**

У cold Observable каждый подписчик получает независимое выполнение. У hot Observable producer существует независимо от
отдельной подписки, поэтому поздний наблюдатель может пропустить уже отправленные значения.

```ts
import {defer, of, Subject} from 'rxjs';

let executions = 0;
const cold$ = defer(() => of(++executions));

cold$.subscribe(console.log); // 1
cold$.subscribe(console.log); // 2

const hot$ = new Subject<number>();

hot$.next(1);
hot$.subscribe(console.log);
hot$.next(2); // 2
```

![Независимые выполнения и общий источник](assets/rxjs-cold-hot-producers.png)

Две подписки на один `http.get()` отправляют два запроса, если нет общего кеша. С `share()` одновременно подписанные
потребители используют одно выполнение, но после его завершения новая подписка обычно запустит новое. `shareReplay`
дополнительно сохраняет значения, поэтому выбор зависит от срока жизни и правил инвалидирования.

[Терминология RxJS](https://rxjs.dev/guide/glossary-and-semantics).

</td></tr></table>

</details>

<details>
<summary>Чем Observable отличается от Subject?</summary><br>
<table><tr><td>

**Короткий ответ**

Subject одновременно является Observable и observer: в него можно передавать значения через next(), а один экземпляр
рассылает их нескольким подписчикам.

**Полный ответ**

Обычный cold Observable запускает producer для каждого подписчика: две подписки на результат `HttpClient.get()` обычно
означают два HTTP-запроса. Не все Observable холодные: источник может разделять выполнение между подписчиками. `Subject`
дополнительно предоставляет методы `next()`, `error()` и `complete()` и рассылает новые события текущим подписчикам.

Например, для событий нажатия кнопки достаточно `Subject<void>`. Если подписаться после отправки события, оно не
повторится. Для текущего состояния используйте `BehaviorSubject` с начальным значением, если каждому новому подписчику
нужно сразу получить последнее значение. `ReplaySubject` может повторять несколько значений, но буфер стоит явно
ограничить.

В сервисе лучше оставить Subject закрытым, а наружу предоставить `asObservable()`, чтобы потребители не могли вызвать
`next()` или завершить общий поток. См. [Subject](https://rxjs.dev/guide/subject).

</td></tr></table>

</details>

<details>
<summary>В чем разница между Subject, BehaviorSubject, ReplaySubject, AsyncSubject?</summary><br>
<table><tr><td>

**Короткий ответ**

Для состояния Angular-компонента чаще используют signals. Subject остается полезен на RxJS-границах и для потоков
событий.

**Полный ответ**

Все четыре типа позволяют отправлять уведомления через `next`, но различаются поведением позднего подписчика.

| Тип                | Что получит подписчик до завершения               | Типичный сценарий               |
| ------------------ | ------------------------------------------------- | ------------------------------- |
| `Subject`          | Только будущие значения                           | Событие обновления              |
| `BehaviorSubject`  | Текущее значение сразу, затем будущие             | Состояние с начальным значением |
| `ReplaySubject(2)` | До двух последних, затем будущие                  | Ограниченный буфер событий      |
| `AsyncSubject`     | Последнее значение только при успешном завершении | Итог операции                   |

Например, после отправки `1` и `2` новый подписчик обычного Subject ничего не получит до следующего события,
BehaviorSubject сразу отдаст `2`, ReplaySubject(2) отдаст `1, 2`. AsyncSubject отдаст `2`, только когда вызовут
`complete()`. Если значений не было, AsyncSubject завершится без результата.

BehaviorSubject после завершения не воспроизводит текущее значение новой подписке, а ReplaySubject воспроизводит
сохраненный буфер перед терминальным уведомлением. Не используйте ReplaySubject без ограничений для бесконечных потоков:
память может расти. В сервисе держите изменяемый Subject закрытым, наружу отдавайте `asObservable()`.

[Subject и его разновидности](https://rxjs.dev/guide/subject).

</td></tr></table>

</details>

<details>
<summary>Для чего нужны map, tap и filter в RxJS?</summary><br>
<table><tr><td>

**Короткий ответ**

map преобразует значение, filter пропускает только подходящие значения, tap выполняет побочный эффект без изменения
значения.

**Полный ответ**

Операторы работают с отдельными уведомлениями `next`, а не с содержимым массива:

```ts
const result$ = of(1, 2, 3, 4).pipe(
    filter((value) => value % 2 === 0),
    map((value) => value * 10),
    tap((value) => console.log(value)),
);
```

При одной подписке получим 20 и 40. Если поменять местами `filter` и `map`, все четыре значения пройдут фильтр: после
умножения на 10 каждое число четное. Для потока массивов `filter` проверяет весь массив, а не элементы внутри; для
фильтрации элементов нужен `map((items) => items.filter(predicate))`.

[`tap`](https://rxjs.dev/api/operators/tap) подходит для диагностики и метрик. Возвращаемое callback значение
игнорируется, но изменение полей переданного объекта будет видно дальше по цепочке. Синхронное исключение в `tap`
завершает поток ошибкой. При двух независимых подписках на холодный поток побочный эффект выполнится дважды: помещение
записи на сервер в `tap` не гарантирует ее однократное выполнение.

</td></tr></table>

</details>

<details>
<summary>Чем отличаются switchMap, mergeMap и concatMap?</summary><br>
<table><tr><td>

**Короткий ответ**

switchMap отменяет предыдущий внутренний stream при новом значении. Подходит для поиска. - mergeMap выполняет внутренние
streams параллельно. Подходит для независимых операций. - concatMap ставит внутренние streams в очередь и сохраняет
порядок.

**Полный ответ**

Каждый оператор отображает внешнее значение в новый Observable и управляет подписками на такие внутренние источники.
Пусть запрос A начинается раньше B, но отвечает позже:

- `switchMap` отписывается от A при появлении B; результат A не попадет в текущий поток.
- `mergeMap` запускает оба запроса; результаты могут прийти в порядке B, затем A.
- `concatMap` откладывает B до завершения A, сохраняя последовательность операций.

![Подписки на два запроса при разных операторах](assets/rxjs-flattening-timeline.png)

В поиске важен последний запрос, поэтому уместен switchMap. Для независимых загрузок подойдет mergeMap с ограничением
параллелизма: `mergeMap(load, 4)`. Для последовательного сохранения изменений одного объекта подойдет concatMap, но если
входящие события быстрее обработки, очередь может бесконтрольно расти.

Отписка не является откатом серверной транзакции. Если A уже изменил данные, switchMap не гарантирует отмену этого
изменения. Для записи нужны явные правила порядка, повторов и идемпотентности.

[Операторы высшего порядка](https://rxjs.dev/guide/higher-order-observables).

</td></tr></table>

</details>

<details>
<summary>Как выбрать switchMap, mergeMap, concatMap или exhaustMap?</summary><br>
<table><tr><td>

**Короткий ответ**

Для mutation-запросов switchMap опасен, если отмена предыдущей операции нарушает ожидания пользователя.

**Полный ответ**

Выбирайте оператор по тому, что должно произойти с новым событием, пока предыдущая операция еще выполняется.

| Поведение нового события  | Оператор     | Пример                             |
| ------------------------- | ------------ | ---------------------------------- |
| Заменить текущую операцию | `switchMap`  | Смена фильтра                      |
| Начать дополнительную     | `mergeMap`   | Независимые загрузки файлов        |
| Добавить в очередь        | `concatMap`  | Сохранение последовательных правок |
| Не принимать, пока занято | `exhaustMap` | Повторный клик подтверждения       |

Если пользователь дважды нажал «Сохранить», exhaustMap отбросит второй клик, включая потенциально новые данные. Это
допустимо для повторного подтверждения, но не для автосохранения разных изменений. concatMap сохранит оба события,
однако второй запрос не начнется, пока первый внутренний поток не завершится. Не подавайте в такую очередь долгоживущий
WebSocket без ограничения времени.

Для запроса на изменение данных проверьте отдельно, что сервер защищен от дублей, а ошибка одного запроса не приводит к
потере всей очереди. Наличие оператора не заменяет эти гарантии.

</td></tr></table>

</details>

<details>
<summary>Чем combineLatest, withLatestFrom и forkJoin отличаются?</summary><br>
<table><tr><td>

**Короткий ответ**

forkJoin подходит для параллельных finite HTTP-запросов, но никогда не завершится с бесконечным stream.

**Полный ответ**

Операторы отличаются условием отправки результата. `combineLatest` ждет первого значения каждого источника, затем
пересчитывает результат при любом новом значении. `withLatestFrom` тоже требует начальных значений дополнительных
источников, но отправляет результат только при событии исходного потока. `forkJoin` отправляет последние значения после
успешного завершения всех источников.

Например, фильтр и номер страницы должны запускать новую загрузку при любом изменении: combineLatest. Клик «Сохранить»
должен захватить текущие настройки, но изменение настройки само по себе не сохраняет: withLatestFrom. Для трех
независимых HTTP-чтений перед показом экрана удобно forkJoin.

```ts
import {combineLatest, BehaviorSubject, Subject, withLatestFrom} from 'rxjs';

const filter$ = new BehaviorSubject('all');
const page$ = new BehaviorSubject(1);
const save$ = new Subject<void>();

combineLatest([filter$, page$]).subscribe(console.log);
save$.pipe(withLatestFrom(filter$, page$)).subscribe(console.log);

page$.next(2); // только combineLatest
save$.next(); // [undefined, 'all', 2]
```

Если один источник завершился без единого значения, forkJoin в RxJS 7 завершится без результата. Если один источник
никогда не завершается, он не выдаст результат. Ошибка источника завершает объединенный поток, если ее не обработать на
нужной границе. Не добавляйте `startWith` со случайным значением: начальное состояние должно иметь смысл.

[combineLatest](https://rxjs.dev/api/index/function/combineLatest),
[withLatestFrom](https://rxjs.dev/api/operators/withLatestFrom),
[forkJoin](https://rxjs.dev/api/index/function/forkJoin).

</td></tr></table>

</details>

<details>
<summary>Чем debounceTime, throttleTime и auditTime отличаются?</summary><br>
<table><tr><td>

**Короткий ответ**

Для resize/scroll часто подходит auditTime, для autocomplete — debounceTime, для ограничения частых действий —
throttleTime.

**Полный ответ**

Для серии событий на отметках 0, 40 и 80 мс при интервале 100 мс операторы ведут себя по-разному, если поток остается
открытым:

- `debounceTime(100)` каждый раз сбрасывает таймер, выдаст последнее значение в 180 мс.
- `throttleTime(100)` по умолчанию выдаст первое значение в 0 мс, остальные в этом окне пропустит.
- `auditTime(100)` запустит окно от первого события и выдаст последнее значение в 100 мс.

![Временные шкалы трех операторов ограничения частоты](assets/rxjs-rate-limit-timeline.png)

При непрерывном вводе debounceTime может долго не выдавать ни одного значения. Поэтому для обновления положения скролла
во время движения часто используют auditTime. Для ограничения немедленных действий подходит throttleTime; его параметры
`leading` и `trailing` позволяют отдельно выбрать начало и конец окна.

Ограничение частоты событий не отменяет уже выполняющуюся асинхронную операцию. Если нужно прекратить устаревшее чтение,
дополнительно контролируйте время жизни внутренней подписки.

[debounceTime](https://rxjs.dev/api/operators/debounceTime),
[throttleTime](https://rxjs.dev/api/operators/throttleTime), [auditTime](https://rxjs.dev/api/operators/auditTime).

</td></tr></table>

</details>

<details>
<summary>Когда нужна ручная отписка и что делает takeUntilDestroyed()?</summary><br>
<table><tr><td>

**Короткий ответ**

От finite streams (HttpClient, first(), take(1)) вручную отписываться не нужно. AsyncPipe и toSignal() управляют
подпиской автоматически.

**Полный ответ**

Завершившийся Observable освобождает свою подписку сам. Но даже конечный HTTP-запрос может выполняться в момент
уничтожения компонента: поздний callback способен изменить уже неактуальное состояние. Отписка от незавершенного запроса
`HttpClient` отменяет ожидание ответа и обычно сам запрос на клиенте, но не гарантирует отмену операции на сервере.
`take(1)` и `first()` тоже не гарантируют завершение, пока источник ничего не испустил и не завершился.

```ts
private readonly destroyRef = inject(DestroyRef);

ngOnInit(): void {
    this.selectedId$
        .pipe(
            switchMap((id) => this.http.get<User>('/api/users/' + id)),
            takeUntilDestroyed(this.destroyRef),
        )
        .subscribe((user) => this.user.set(user));
}
```

В примере `switchMap` останавливает предыдущий запрос при изменении ID, а `takeUntilDestroyed` после него закрывает
вместе и внешнюю, и текущую внутреннюю подписку при уничтожении компонента. Если поставить его до `switchMap`,
завершение внешнего потока не обязательно остановит еще работающий внутренний Observable.

`AsyncPipe` и `toSignal()` обычно управляют подпиской сами. Для ручных подписок явно выбирайте владельца жизненного
цикла: `DestroyRef` root-сервиса живет дольше компонента. Вне injection context передавайте `DestroyRef` явно. См.
[takeUntilDestroyed](https://angular.dev/api/core/rxjs-interop/takeUntilDestroyed) и
[HttpClient](https://angular.dev/guide/http/making-requests).

![Отмена внешней и вложенной подписки при уничтожении компонента](assets/rxjs-destroy-order.png)

</td></tr></table>

</details>

<details>
<summary>Как построить autocomplete с отменой запроса?</summary><br>
<table><tr><td>

**Короткий ответ**

switchMap отписывается от прошлого HTTP Observable, а Angular отменяет запрос. catchError находится внутри switchMap,
поэтому ошибка одного запроса не завершает поток пользовательского ввода.

**Полный ответ**

Переключайте внутреннюю подписку сразу при изменении нормализованного запроса, а задержку запуска HTTP разместите внутри
switchMap. Тогда очистка поля отменяет старый поиск немедленно, а не после задержки.

```ts
import {
    Observable,
    catchError,
    distinctUntilChanged,
    map,
    of,
    switchMap,
    timer,
} from 'rxjs';

type SearchState = {status: 'ready'; results: readonly string[]} | {status: 'error'};

function autocomplete(
    query$: Observable<string>,
    search: (query: string) => Observable<readonly string[]>,
): Observable<SearchState> {
    return query$.pipe(
        map((query) => query.trim()),
        distinctUntilChanged(),
        switchMap((query): Observable<SearchState> =>
            query.length < 2
                ? of({status: 'ready', results: []})
                : timer(300).pipe(
                      switchMap(() => search(query)),
                      map((results): SearchState => ({status: 'ready', results})),
                      catchError(() => of<SearchState>({status: 'error'})),
                  ),
        ),
    );
}
```

Если debounceTime находится до switchMap, предыдущий запрос остается активным во время ожидания и может перезаписать
список. Если до switchMap отфильтровать короткий запрос, очистка поля вообще не отменит старый поиск. Ошибка отличается
от пустого результата, поэтому UI может показать сообщение и сохранить возможность нового ввода.

Проверьте быстрый ввод A → B, очистку поля во время запроса, запоздалый результат A и успешный ввод после ошибки. При
использовании Angular HttpClient отписка прерывает незавершенный HTTP-запрос; это не гарантия отмены изменений на
сервере.

</td></tr></table>

</details>

<details>
<summary>Где ставить catchError: внутри или снаружи switchMap?</summary><br>
<table><tr><td>

**Короткий ответ**

Внутри — если ошибка относится к одной inner operation и внешний поток должен продолжить работать:

**Полный ответ**

Внутренний catchError обрабатывает ошибку одного запроса, внешний поток остается подписанным. Внешний catchError
перехватывает ошибку всего pipeline и заменяет его новым Observable; если fallback завершится, события дальше
обрабатываться не будут.

```ts
import {Subject, catchError, of, switchMap, throwError} from 'rxjs';

const clicks$ = new Subject<number>();
const load = (id: number) => (id === 1 ? throwError(() => new Error('HTTP')) : of(id));

clicks$
    .pipe(switchMap((id) => load(id).pipe(catchError(() => of(-1)))))
    .subscribe(console.log);
clicks$
    .pipe(
        switchMap(load),
        catchError(() => of(-1)),
    )
    .subscribe(console.log);

clicks$.next(1); // обе подписки: -1
clicks$.next(2); // только первая: 2
```

Для последовательных интерактивных запросов первый подход позволяет повторить действие после ошибки. В реальном UI
вместо числа -1 лучше возвращать типизированное состояние ошибки. Внешняя обработка подходит, когда ошибка делает
дальнейшую работу всего процесса бессмысленной. Возврат `caught` без условия может привести к бесконечным повторам.

[catchError](https://rxjs.dev/api/operators/catchError).

</td></tr></table>

</details>

<details>
<summary>Какие проблемы возможны у shareReplay()?</summary><br>
<table><tr><td>

**Короткий ответ**

shareReplay({bufferSize: 1, refCount: true}) часто используют для дедупликации чтения.

**Полный ответ**

В RxJS 7 `shareReplay({bufferSize: 1, refCount: true})` хранит последнее значение общего выполнения. Для незавершенного
источника последняя отписка останавливает выполнение; после успешного завершения сохраненный результат может оставаться
доступным, пока доступен сам Observable. refCount не является TTL.

```ts
import {defer, of, shareReplay} from 'rxjs';

let calls = 0;
const cached$ = defer(() => of(++calls)).pipe(
    shareReplay({bufferSize: 1, refCount: true}),
);

cached$.subscribe(console.log); // 1
cached$.subscribe(console.log); // 1
```

Такой кеш подходит для неизменяемого справочника в пределах выбранного scope. Если данные зависят от пользователя,
организации или фильтра, кеш нужно разделить по ключам и инвалидировать при смене контекста, logout или mutation.
Повторное создание cached$ в getter приведет к новому выполнению на каждый вызов. Для бесконечного потока refCount:
false способен оставить активный producer даже без подписчиков.

Для refresh используйте явный поток событий и общее выполнение, а для ограниченного времени жизни задайте политику
обновления отдельно. Ошибка предшествующего выполнения в shareReplay RxJS 7 не кешируется навечно: новая подписка может
запустить источник снова.

[shareReplay](https://rxjs.dev/api/index/function/shareReplay).

</td></tr></table>

</details>

<details>
<summary>Как бы вы кешировали наблюдаемые данные из потоков (stream)?</summary><br>
<table><tr><td>

**Короткий ответ**

Способ зависит от срока жизни, ключа и политики инвалидирования кеша. Для совместного использования результата
HTTP-запроса часто применяют shareReplay.

**Полный ответ**

Способ зависит от срока жизни, ключа и политики инвалидирования кеша. Для совместного использования результата
HTTP-запроса часто применяют `shareReplay`.

```ts
private readonly users$ = this.http.get<ReadonlyArray<User>>("/api/users").pipe(
  shareReplay({bufferSize: 1, refCount: true}),
);
```

Нужно учитывать:

- `shareReplay` кеширует результат конкретного экземпляра Observable, поэтому Observable нельзя создавать заново при
  каждом обращении.
- Ошибки, завершение и `refCount` влияют на повторную подписку.
- Для кеша по ключу используют `Map<Key, Observable<Value>>`.
- Нужна явная политика очистки: TTL, logout, mutation, manual refresh.
- Для данных, изменяемых командами, часто понятнее сервис-хранилище с signal/Subject, чем неявный вечный кеш.

Например, кеш списка пользователей необходимо сбросить после успешного изменения пользователя. Удаление записи из `Map`
означает, что следующее обращение создаст новый Observable, но не обновляет уже подписанные компоненты. Если они должны
автоматически получить свежие данные, создайте отдельный поток событий обновления и переключайтесь на новый HTTP-запрос
через `switchMap`.

Ключ кеша должен включать параметры запроса, влияющие на результат, например страницу и фильтр. При смене учетной записи
очистите кеш: результат запроса предыдущего пользователя не должен появляться в новом сеансе. Ограничивайте размер
`Map`, если число ключей не ограничено.

На уровне HTTP также применяют browser cache, `Cache-Control`, `ETag` и service worker. Кеширование на разных уровнях
решает разные задачи.

</td></tr></table>

</details>

### RxJS practical cases

<details>
<summary>Что такое Observable высшего порядка?</summary><br>
<table><tr><td>

**Короткий ответ**

Observable высшего порядка эмитит другие Observable. Это часто появляется, когда событие запускает async operation:
route param загружает HTTP-запрос, input value запускает search request, click запускает save.

**Полный ответ**

У внешнего потока и внутренних потоков собственные подписки. Например, `query$.pipe(map((query) => api.search(query)))`
имеет тип `Observable<Observable<User[]>>`, если `api.search` возвращает поток пользователей. Для холодного HTTP
источника получение ссылки на внутренний Observable еще не отправляет запрос.

```ts
const users$ = query$.pipe(
    map((query) => api.search(query)),
    switchAll(),
);
```

Это эквивалентно `switchMap((query) => api.search(query))`. При новом поисковом запросе
[`switchAll`](https://rxjs.dev/api/operators/switchAll) отписывает предыдущий внутренний поток. Если используется
Angular HttpClient, такая отписка позволяет прервать выполняющийся запрос на стороне клиента, но не гарантирует, что
сервер отменил уже начатую операцию.

Для записи заказов важнее порядок, поэтому может подойти `concatMap`. Он ждет завершения предыдущего внутреннего потока;
при слишком быстром внешнем источнике очередь растет, а бесконечный внутренний источник блокирует дальнейшие операции.
Для независимых операций можно рассмотреть `mergeMap` с ограничением параллелизма. Выбор зависит от того, какие
результаты должны быть доставлены, а не от количества вложенных вызовов `subscribe()`.

</td></tr></table>

</details>

<details>
<summary>Что такое multicasting в RxJS?</summary><br>
<table><tr><td>

**Короткий ответ**

Multicasting позволяет нескольким subscribers разделять один source execution. Без этого cold Observable, например
HttpClient request, может выполниться заново для каждой подписки.

**Полный ответ**

Cold Observable создает отдельное выполнение при каждой подписке. Например, два независимых `async` в шаблоне могут
инициировать два запроса к одному URL. Multicasting позволяет подписчикам использовать одну подписку к источнику.

```ts
readonly users$ = this.http.get<User[]>('/api/users').pipe(
    shareReplay({bufferSize: 1, refCount: true}),
);
```

Если два компонента одновременно подписываются на этот экземпляр `users$`, запрос выполняется один раз; поздний
подписчик получает последний сохраненный результат. В RxJS 7 `shareReplay` сохраняет успешно завершившийся результат:
`refCount: true` отменяет еще активный source при уходе последнего подписчика, но не делает завершенный HTTP-кеш
самостоятельно истекающим.

`share()` по умолчанию не повторяет предыдущие значения и сбрасывается после завершения, ошибки или потери всех
подписчиков. Это удобно для долгоживущих событий, когда нет необходимости хранить предыдущий результат. Для WebSocket
или interval проверяйте teardown после последней отписки; `shareReplay(1)` без `refCount: true` может оставить источник
активным. Кеш должен иметь ограниченный срок жизни и правила обновления после мутации. См.
[shareReplay](https://rxjs.dev/api/operators/shareReplay) и [share](https://rxjs.dev/api/operators/share).

</td></tr></table>

</details>

<details>
<summary>В чем разница между of и from в RxJS?</summary><br>
<table><tr><td>

**Короткий ответ**

of(value) эмитит переданные значения как есть. from(source) превращает iterable, Promise или Observable-like source в
Observable.

**Полный ответ**

Различие заметно, когда значение само является последовательностью:

```ts
of([1, 2, 3]); // один массив
from([1, 2, 3]); // три числа
of(1, 2, 3); // тоже три числа
```

`from` не делает произвольную асинхронную операцию ленивой. В выражении `from(fetch('/api/users'))` функция `fetch`
вызывается сразу при создании потока, еще до `subscribe()`. Две подписки получат результат одного Promise.

```ts
const eager$ = from(fetch('/api/users'));
const lazy$ = defer(() => from(fetch('/api/users')));
```

[`defer`](https://rxjs.dev/api/index/function/defer) вызывает фабрику на каждую подписку, поэтому у второго потока
каждая независимая подписка начинает новый запрос. Это не добавляет отмену: отписка от `from(Promise)` прекращает
доставку результата, но сам Promise может продолжить работу. Для HTTP в Angular обычно используют HttpClient; для native
fetch с отменой можно использовать AbortController или [`fromFetch`](https://rxjs.dev/api/fetch/fromFetch).

</td></tr></table>

</details>

<details>
<summary>Чем scan отличается от reduce в RxJS?</summary><br>
<table><tr><td>

**Короткий ответ**

scan накапливает состояние и эмитит промежуточный результат на каждое входящее значение. Он подходит для UI state,
progress и event reducers.

**Полный ответ**

Оба оператора используют accumulator, но `scan` выдает результат после каждого обновления, а `reduce` ждет завершения
источника. Например, для потока чисел:

```ts
of(2, 3, 5).pipe(scan((sum, n) => sum + n, 0)); // 2, 5, 10
of(2, 3, 5).pipe(reduce((sum, n) => sum + n, 0)); // 10
```

Начальное значение `scan` не эмитится само по себе. Если UI должен показать начальное состояние еще до первого события,
добавьте `startWith(initialState)`. Без seed первое входное значение становится накопленным состоянием без вызова
accumulator.

Для подсчета операций в живом WebSocket-потоке нужен `scan`: `reduce` ничего не вернет до completion. Для итоговой суммы
конечного потока можно использовать `reduce`. В state reducer возвращайте новый объект при изменении, чтобы подписчики
могли сравнивать ссылки и не видели мутации предыдущих снимков состояния. См.
[scan](https://rxjs.dev/api/operators/scan) и [reduce](https://rxjs.dev/api/operators/reduce).

</td></tr></table>

</details>

<details>
<summary>Когда использовать zip в RxJS?</summary><br>
<table><tr><td>

**Короткий ответ**

zip объединяет emissions по порядковому номеру: первое значение первого stream с первым значением второго, второе со
вторым и так далее. Он ждет, пока каждый source отдаст значение для текущей позиции.

**Полный ответ**

[`zip`](https://rxjs.dev/api/index/function/zip) хранит непрочитанные значения каждого источника в очереди. Когда во
всех очередях есть хотя бы один элемент, он извлекает по одному и формирует кортеж. После завершения источника его
очередь еще может использоваться; когда хотя бы одна завершенная очередь опустеет, результат завершится.

```ts
zip(of('A', 'B', 'C'), of(10, 20)).subscribe(console.log);
// ['A', 10]
// ['B', 20]
```

Третья буква не имеет пары. Для длительных потоков, работающих с разной скоростью, накопление элементов в очереди
быстрого источника может стать проблемой памяти.

![Сопоставление значений по номеру и завершение при отсутствии пары](assets/rxjs-zip-queues.png)

Для изменяемого фильтра и списка результатов обычно нужен `combineLatest`: он берет последние значения, а не
сопоставляет первое событие с первым. Идентификаторы записей и разрешения, которые могут обновляться независимо, нельзя
безопасно связывать по порядку выдачи: связывайте их по ключу.

</td></tr></table>

</details>

<details>
<summary>Как выполнить API-запросы строго по порядку?</summary><br>
<table><tr><td>

**Короткий ответ**

Используйте concatMap: он ставит inner Observables в очередь и запускает следующий только после завершения предыдущего.

**Полный ответ**

Для последовательных записей используйте `concatMap`: второй запрос подписывается только после завершения первого.
Фиксируйте payload при событии сохранения, а не в момент, когда запрос дойдет до начала очереди. Иначе быстрое изменение
формы может привести к отправке одного и того же последнего значения для нескольких действий.

```ts
readonly saved$ = this.saveClicks.pipe(
    map(() => structuredClone(this.form.getRawValue())),
    concatMap((draft) => this.api.save(draft)),
);
```

Если одна запись завершится ошибкой, по умолчанию весь поток завершится с ошибкой и очередь пропадет. Если по правилам
продукта следующие записи независимы, обработайте ошибку внутри inner Observable и покажите ошибку этой записи. Для
зависимых операций, например создания родителя и затем дочернего объекта, продолжать очередь после ошибки нельзя. Не
добавляйте бесконечные retries и не считайте повтор POST безопасным без идемпотентности.

Если события поступают быстрее ответов, очередь может бесконтрольно расти. Для независимых запросов подходит `mergeMap`
с заданным concurrency, для чтения только актуального результата — `switchMap`, для игнорирования повторных нажатий во
время записи — `exhaustMap`. Отписка не гарантирует отмену уже выполненной сервером операции.

![Последовательная обработка двух сохранений](assets/rxjs-save-queue.png)

</td></tr></table>

</details>

<details>
<summary>Как объединить route params и UI events?</summary><br>
<table><tr><td>

**Короткий ответ**

Route params и UI events превращают в streams и объединяют через combineLatest или withLatestFrom, затем загружают
данные через подходящий flattening operator.

**Полный ответ**

Выберите источник, который должен запускать запрос. Для списка, который обновляется при смене ID или фильтра, удобен
`combineLatest`: он ждет первое значение каждого источника, затем реагирует на изменение любого из них. Начальный фильтр
задают явно, а отсутствующий ID проверяют до загрузки.

```ts
readonly page$ = combineLatest([
    this.route.paramMap.pipe(map((params) => params.get('id'))),
    this.filtersChanged.pipe(startWith(defaultFilters)),
]).pipe(
    switchMap(([id, filters]) => id === null ? of([]) : this.api.load(id, filters)),
);
```

Если фильтры применяются только по кнопке, используйте поток нажатий и `withLatestFrom`: изменения фильтра сами не
отправят запрос. При смене маршрута предыдущие фильтры могут оказаться неприменимыми. Если их нужно сбрасывать вместе с
ID, формируйте единый query state или создавайте поток фильтров внутри нового route context; иначе `combineLatest` может
сначала выдать новый ID со старым фильтром. Для чтения `switchMap` отбрасывает запоздалый результат предыдущего запроса.
См. [combineLatest](https://rxjs.dev/api/index/function/combineLatest) и
[withLatestFrom](https://rxjs.dev/api/operators/withLatestFrom).

</td></tr></table>

</details>

<details>
<summary>Как переиспользовать результат запроса между routes?</summary><br>
<table><tr><td>

**Короткий ответ**

Вынесите загрузку и кеш в сервис, который живет дольше конкретного route component: root service, feature provider или
route-level provider на общем parent route.

**Полный ответ**

Кеш должен принадлежать сервису с подходящим временем жизни, а не экземпляру компонента. Общий parent route может
предоставить один экземпляр сервиса для дочерних маршрутов; root-сервис удобен, если данные нужны в разных feature. Не
рассчитывайте на то, что route provider обязательно уничтожается при каждом уходе с URL.

Упрощенный пример кеша одного ресурса в пределах текущей пользовательской сессии:

```ts
@Injectable({providedIn: 'root'})
export class UserCache {
    private readonly http = inject(HttpClient);
    private readonly entries = new Map<string, Observable<User>>();

    get(id: string): Observable<User> {
        let entry = this.entries.get(id);

        if (!entry) {
            entry = this.http
                .get<User>('/api/users/' + encodeURIComponent(id))
                .pipe(shareReplay({bufferSize: 1, refCount: true}));
            this.entries.set(id, entry);
        }

        return entry;
    }

    clear(): void {
        this.entries.clear();
    }
}
```

Два route component используют один Observable для одного ID. Для незавершенного запроса действует refCount; после
успешного завершения повторная подписка получает сохраненный результат. При смене пользователя, tenant, прав или после
успешной мутации кеш необходимо инвалидировать. Если ключ не учитывает границы сессии, состояние из прошлого аккаунта
может попасть в новый интерфейс.

В реальном приложении добавьте ограничение размера либо TTL, освобождайте старые entries и отменяйте подписки,
привязанные к завершенной сессии. `clear()` в примере влияет только на последующие вызовы `get()`, он не отменяет
существующие подписки. Для SSR не делайте кеш общим между независимыми запросами разных пользователей. См.
[Route.providers](https://angular.dev/api/router/Route) и
[Hierarchical injectors](https://angular.dev/guide/di/hierarchical-dependency-injection).

</td></tr></table>

</details>

<details>
<summary>Как избежать race condition в RxJS-загрузке данных?</summary><br>
<table><tr><td>

**Короткий ответ**

Race condition возникает, когда более старый async result приходит позже нового и перезаписывает актуальное состояние.
Для route params, поиска и фильтров обычно используют switchMap, чтобы отменять прошлый запрос.

**Полный ответ**

Race condition возникает, когда более старый async result приходит позже нового и перезаписывает актуальное состояние.
Для route params, поиска и фильтров обычно используют `switchMap`, чтобы отменять прошлый запрос.

Например, пользователь ввел «а», а затем «аб». Если первый запрос вернется последним, независимые подписки могут
показать результаты для «а». При `switchMap` новый ввод закрывает прежнюю внутреннюю подписку: даже если сервер еще
обрабатывает запрос, старый ответ не попадет в этот поток.

![Последний запрос при переключении подписок](assets/switchmap-search-race.png)

Если поставить `debounceTime(300)` перед `switchMap`, предыдущий запрос остается активным в течение задержки нового
ввода. Когда нужно инвалидировать результат немедленно, переключайтесь на `timer(300)` и сам запрос внутри `switchMap`.
Пустой ввод тоже должен переключать поток, например на `of([])`, а не отфильтровываться до `switchMap`.

Ошибку отдельного поиска обрабатывайте внутри внутреннего потока через `catchError`: иначе первая ошибка завершит
обработку последующих изменений поля. Отмена подписки на запрос `HttpClient` прекращает ожидание клиента, но не
гарантирует откат уже выполненной операции на сервере.

Для записей `concatMap` сохраняет порядок команд, а `exhaustMap` игнорирует повторную команду до завершения активной.
Выбор зависит от того, нужно ли выполнить каждую команду или предотвратить повторное сохранение. Подробнее:
[HTTP-запросы Angular](https://angular.dev/guide/http/making-requests).

</td></tr></table>

</details>

### Angular Forms

<details>
<summary>Что такое реактивные формы в Angular?</summary><br>
<table><tr><td>

**Короткий ответ**

Reactive Forms — стабильный model-driven API на основе AbstractControl. Модель формы создается в TypeScript, имеет
синхронный доступ к value/status и Observable-потоки valueChanges/statusChanges.

**Полный ответ**

Reactive Forms — стабильный model-driven API на основе `AbstractControl`. Модель формы создается в TypeScript, имеет
синхронный доступ к value/status и Observable-потоки `valueChanges`/`statusChanges`.

В Angular 21+ также доступны Signal Forms из `@angular/forms/signals`. Они строятся вокруг signal-модели, `form()` и
директивы `[formField]`:

```ts
readonly loginModel = signal({
  email: "",
  password: "",
});

readonly loginForm = form(this.loginModel, (schema) => {
  required(schema.email);
  email(schema.email);
  required(schema.password);
});
```

```html
<input
    type="email"
    [formField]="loginForm.email"
/>
```

Signal Forms лучше подходят новым signal-first приложениям на Angular 21–22. Для Angular 19–20 и существующих
production-приложений strictly typed Reactive Forms остаются надежным выбором.

</td></tr></table>

</details>

<details>
<summary>Что такое FormGroup и FormControl и для чего они используются?</summary><br>
<table><tr><td>

**Короткий ответ**

В strictly typed Reactive Forms:

**Полный ответ**

В strictly typed Reactive Forms:

- `FormControl<T>` хранит значение, validation status и interaction state одного поля.
- `FormGroup<TControls>` объединяет именованные controls.
- `FormArray<TControl>` управляет динамическим списком controls.
- `FormRecord<TControl>` управляет группой с динамическими строковыми ключами.

```ts
readonly form = new FormGroup({
  email: new FormControl("", {
    nonNullable: true,
    validators: [Validators.required, Validators.email],
  }),
  rememberMe: new FormControl(false, {nonNullable: true}),
});
```

`NonNullableFormBuilder` сокращает boilerplate. Типизированные формы доступны давно и должны использоваться без
`UntypedFormGroup`, если нет legacy-ограничений.

</td></tr></table>

</details>

<details>
<summary>Что такое NgForm?</summary><br>
<table><tr><td>

**Короткий ответ**

NgForm - директива template-driven forms, которая автоматически создает form model для и собирает controls с ngModel.

**Полный ответ**

При импорте `FormsModule` Angular автоматически применяет `NgForm` к обычному `<form>` и создает внутри `FormGroup`.
Директивы `ngModel` регистрируют контролы по имени, а `#form="ngForm"` дает шаблону доступ к общему значению и состоянию
формы.

```html
<form
    #form="ngForm"
    (ngSubmit)="save(form.value)"
>
    <input
        email
        name="email"
        ngModel
        required
        type="email"
    />
    <button
        type="submit"
        [disabled]="!form.valid"
    >
        Сохранить
    </button>
</form>
```

Контрол внутри формы должен иметь `name` (или имя через `ngModelOptions`). Если `ngModel` управляет только локальной
настройкой UI, можно задать `[ngModelOptions]="{standalone: true}"`: это исключит его из общей формы. `resetForm()`
сбрасывает также признак submitted, поэтому удобно после успешной отправки.

Для динамических массивов и вложенных typed controls обычно проще Reactive Forms. См.
[NgForm](https://angular.dev/api/forms/NgForm) и [NgModel](https://angular.dev/api/forms/NgModel).

</td></tr></table>

</details>

<details>
<summary>Чем Reactive Forms отличаются от template-driven forms?</summary><br>
<table><tr><td>

**Короткий ответ**

Reactive Forms создают model в TypeScript, дают typed controls, synchronous state и удобное тестирование. Они подходят
сложным формам и динамической структуре.

**Полный ответ**

В Reactive Forms модель создается явно через `FormControl`, `FormGroup`, `FormArray`, а директивы в шаблоне связывают ее
с UI. Программное изменение и синхронная валидация происходят в модели; асинхронный валидатор при этом может оставить
статус `PENDING`. Типы задают контракт значений, а `nonNullable` также меняет семантику reset:

```ts
readonly email = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, Validators.email],
});
```

```html
<input
    aria-label="Почта"
    type="email"
    [formControl]="email"
/>
```

В template-driven forms директивы `NgForm` и `NgModel` создают модель из разметки. Этот подход удобен для небольшой
формы с простой валидацией, но при динамических полях, межполевых правилах и переиспользовании логики явная модель
Reactive Forms обычно проще для изолированных тестов. Для `ngModel` внутри формы задают уникальное имя поля; обновление
модели из шаблона может быть асинхронным.

Не переносите `ngModel` и `formControl` на один и тот же элемент: определите одного владельца состояния. Signal Forms
доступны в современных версиях Angular, однако решение о миграции зависит от версии и зрелости нужных возможностей. См.
[Introduction to forms](https://angular.dev/guide/forms).

</td></tr></table>

</details>

<details>
<summary>Для чего нужен FormBuilder?</summary><br>
<table><tr><td>

**Короткий ответ**

FormBuilder сокращает boilerplate при создании Reactive Forms. В строго типизированных формах часто используют
NonNullableFormBuilder, чтобы controls не получали null без явной причины.

**Полный ответ**

`FormBuilder` сокращает boilerplate при создании Reactive Forms. В строго типизированных формах часто используют
`NonNullableFormBuilder`, чтобы controls не получали `null` без явной причины.

```ts
readonly form = this.formBuilder.nonNullable.group({
  email: ['', [Validators.required, Validators.email]],
});
```

Обычный control со строковым начальным значением имеет тип `string | null`: вызов `reset()` без аргумента может вернуть
`null`. При `nonNullable` такой reset возвращает начальное значение (в примере пустую строку). Явно переданный в group
`new FormControl('')` остается nullable: builder не меняет готовый control.

На собеседовании полезно отличать это от обязательности заполнения: `nonNullable` не запрещает пустую строку, для этого
нужен `Validators.required`. Если поле отключено, оно может отсутствовать в `form.value`, поэтому контракт сохранения
нужно проверять отдельно.

</td></tr></table>

</details>

<details>
<summary>Чем setValue отличается от patchValue и что делают emitEvent/onlySelf?</summary><br>
<table><tr><td>

**Короткий ответ**

Эти флаги используют осторожно: подавленное событие может оставить derived state несинхронизированным.

**Полный ответ**

Для `FormGroup` метод `setValue()` требует значения для каждого зарегистрированного контрола, включая disabled.
`patchValue()` обновляет только переданные поля; при runtime-вызове может проигнорировать неизвестные ключи, поэтому им
нельзя заменять проверку DTO.

У флагов разные задачи:

- `emitEvent: false`: значение и синхронная валидация обновляются, но подписчики не получают события этого изменения.
- `onlySelf: true`: обновляется выбранный контрол, но агрегированное состояние его родителя может остаться старым.

```ts
const form = new FormGroup({
    quantity: new FormControl(1, {nonNullable: true}),
    price: new FormControl(100, {nonNullable: true}),
});

form.controls.quantity.setValue(2, {onlySelf: true});
console.log(form.value.quantity); // 1
form.updateValueAndValidity();
console.log(form.value.quantity); // 2
```

При заполнении формы из API `emitEvent: false` может избежать нежелательного autosave. Но если цена или кнопка
сохранения вычисляются из `valueChanges`, они тоже не получат уведомление. При пакетном обновлении непосредственных
детей с `onlySelf` вызовите `updateValueAndValidity()` у группы в конце. Для вложенных групп пересчитайте затронутые
уровни снизу вверх. См. [FormGroup](https://angular.dev/api/forms/FormGroup).

![Изменение контрола и пересчет группы](assets/forms-only-self.png)

</td></tr></table>

</details>

<details>
<summary>Что означают dirty, touched и pristine в Angular Forms?</summary><br>
<table><tr><td>

**Короткий ответ**

pristine означает, что пользователь еще не менял значение control. dirty - значение было изменено пользователем.
touched - control потерял focus после взаимодействия.

**Полный ответ**

`pristine` означает, что пользователь еще не менял значение control. `dirty` - значение было изменено пользователем.
`touched` - control потерял focus после взаимодействия.

Обычно validation errors показывают после `touched` или `dirty`, чтобы форма не ругалась сразу при первом render.

Эти признаки независимы: пользователь может поставить фокус и уйти из поля без изменения значения. Тогда control будет
`touched` и `pristine`. Вызов `setValue()` из кода сам по себе не делает его `dirty`. Если нужно отразить программное
редактирование, вызовите `markAsDirty()` явно. На отправке невалидной формы `markAllAsTouched()` помогает показать
ошибки во всех полях, включая те, к которым пользователь не прикасался.

Для предупреждения о несохраненных изменениях одного `dirty` недостаточно: пользователь может вернуть исходное значение,
но флаг останется установленным. Сравнивайте текущий payload с последним сохраненным снимком. `reset(savedValue)` после
успешного сохранения сбрасывает признаки взаимодействия.

</td></tr></table>

</details>

<details>
<summary>Как применять валидацию для простых и сложных форм?</summary><br>
<table><tr><td>

**Короткий ответ**

В Reactive Forms валидаторы передают control при создании или через setValidators/addValidators.

**Полный ответ**

В Reactive Forms валидаторы передают control при создании или через `setValidators`/`addValidators`.

- Синхронный `ValidatorFn` возвращает `ValidationErrors | null`.
- Асинхронный `AsyncValidatorFn` возвращает Promise/Observable и запускается после успешных синхронных проверок.
- Cross-field validator размещают на `FormGroup`.
- Ошибки показывают после `touched`/`dirty` или попытки submit, а не сразу при первом render.

```ts
const passwordsMatch: ValidatorFn = (control) => {
    const password = control.get('password')?.value;
    const confirmation = control.get('confirmation')?.value;

    return password === confirmation ? null : {passwordsMismatch: true};
};
```

Signal Forms используют schema validators: `required`, `email`, `minLength`, `validate`, `validateAsync` и правила для
cross-field logic.

Backend всегда повторно валидирует данные: frontend-валидация нужна для UX, а не является границей безопасности.

</td></tr></table>

</details>

<details>
<summary>Как показывать validation errors в template?</summary><br>
<table><tr><td>

**Короткий ответ**

Показывайте ошибку, когда control invalid и пользователь уже взаимодействовал с полем или отправил форму. Условие лучше
держать простым и не вызывать тяжелые функции в template.

**Полный ответ**

В Angular можно показывать ошибки после первого blur (`touched`), изменения (`dirty`) либо первой попытки отправки. Не
показывайте красное поле сразу при открытии пустой формы. Если у поля несколько ошибок, выбирайте сообщение, которое
подсказывает следующее действие: сначала обязательность, затем формат.

<!-- prettier-ignore -->
```html
<label for="email">Email</label>
<input id="email" [formControl]="email" [attr.aria-invalid]="email.invalid && (email.touched || submitted())"
    [attr.aria-describedby]="email.invalid && (email.touched || submitted()) ? 'email-error' : null" />
@if (email.invalid && (email.touched || submitted())) {
    <p id="email-error">
        @if (email.hasError('required')) {
            Укажите email
        } @else if (email.hasError('email')) {
            Проверьте формат email
        }
    </p>
}
```

При попытке отправки вызовите `markAllAsTouched()` или выставьте submitted и проверьте состояние всей формы. В состоянии
`PENDING` асинхронная проверка еще идет: покажите индикатор, не выдавайте отсутствие ошибки за разрешение отправить.
Серверные ошибки нужно связать с полем или общей формой, а не только вывести toast.

Проверяйте переходы: начальное состояние, blur, невалидный ввод, исправление, submit и отложенную валидацию. См.
[валидация форм](https://angular.dev/guide/forms/form-validation).

</td></tr></table>

</details>

<details>
<summary>Как работают async validators?</summary><br>
<table><tr><td>

**Короткий ответ**

Async validator возвращает Promise или Observable с ValidationErrors | null. Angular запускает его после успешных
синхронных validators и переводит control в статус PENDING до результата.

**Полный ответ**

Async validator возвращает Promise или Observable с `ValidationErrors | null`. Angular запускает его после успешных
синхронных validators и переводит control в статус `PENDING` до результата.

Типичный пример - проверка уникальности username. Внутри нужно отменять/ограничивать лишние запросы и не считать
frontend-валидацию границей безопасности.

Если новый ввод делает предыдущий запрос неактуальным, Angular отписывается от предыдущего Observable валидатора.
Observable должен завершаться: для одноразового результата подходит HTTP-запрос или `take(1)`. Поток, который никогда не
завершится, особенно в композиции нескольких async validators, может оставить форму в `PENDING`. Ошибку сети следует
обработать явным состоянием, а не превращать ее в якобы успешную проверку.

При отправке проверяйте `form.valid`, а не только `!form.invalid`: статус `PENDING` не является ни валидным, ни
невалидным. `updateOn: 'blur'` помогает не отправлять запрос на каждое нажатие клавиши. Даже при успешной проверке
уникальности сервер должен подтвердить ограничение при записи.

</td></tr></table>

</details>

<details>
<summary>Что такое ControlValueAccessor и когда писать свой CVA?</summary><br>
<table><tr><td>

**Короткий ответ**

ControlValueAccessor связывает Angular Forms с кастомным UI-контролом. Его пишут для date picker, rich editor, slider
или составного input, который должен работать с formControl, formControlName и ngModel.

**Полный ответ**

CVA является адаптером между моделью Angular Forms и UI. Если стандартный input уже имеет подходящий accessor, свой CVA
не нужен. Для составного компонента, например счетчика с двумя кнопками, интерфейс позволяет использовать одну
формальную модель значения:

```ts
@Component({
    selector: 'app-counter',
    template: `
        <div
            role="group"
            aria-label="Количество"
            (focusout)="onFocusOut($event)"
        >
            <button
                type="button"
                [disabled]="disabled()"
                (click)="step(-1)"
                aria-label="Уменьшить"
            >
                -
            </button>
            <span>{{ value() ?? 'нет значения' }}</span>
            <button
                type="button"
                [disabled]="disabled()"
                (click)="step(1)"
                aria-label="Увеличить"
            >
                +
            </button>
        </div>
    `,
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            useExisting: forwardRef(() => CounterControl),
            multi: true,
        },
    ],
})
export class CounterControl implements ControlValueAccessor {
    readonly value = signal<number | null>(null);
    readonly disabled = signal(false);
    private onChange: (value: number) => void = () => {};
    private onTouched: () => void = () => {};

    writeValue(value: number | null): void {
        this.value.set(value);
    }

    registerOnChange(fn: (value: number) => void): void {
        this.onChange = fn;
    }

    registerOnTouched(fn: () => void): void {
        this.onTouched = fn;
    }

    setDisabledState(disabled: boolean): void {
        this.disabled.set(disabled);
    }

    step(delta: number): void {
        if (this.disabled()) {
            return;
        }

        const next = (this.value() ?? 0) + delta;
        this.value.set(next);
        this.onChange(next);
    }

    onFocusOut(event: FocusEvent): void {
        const group = event.currentTarget as HTMLElement;

        if (
            !(event.relatedTarget instanceof Node) ||
            !group.contains(event.relatedTarget)
        ) {
            this.onTouched();
        }
    }
}
```

`writeValue` только отображает внешнее значение, включая reset в `null`; оно не вызывает `onChange`. Иначе программная
запись может породить лишнее событие `valueChanges` или изменить пользовательские флаги формы. `setDisabledState`
обновляет оба внутренних элемента; восстановление enabled тоже должно работать. См.
[ControlValueAccessor](https://angular.dev/api/forms/ControlValueAccessor).

![Потоки значения между моделью формы и составным контролом](assets/cva-value-touch.png)

</td></tr></table>

</details>

<details>
<summary>Как правильно реализовать disabled, touched и dirty в кастомном контроле?</summary><br>
<table><tr><td>

**Короткий ответ**

Для составного контрола нужно определить, когда группа считается touched и какое значение считается атомарным.

**Полный ответ**

Флаги принадлежат внешнему `FormControl`, а не отдельному внутреннему input. CVA сообщает о пользовательском изменении
через callback `onChange`, о завершении взаимодействия через `onTouched`, а входящую запись отображает через
`writeValue` без обратных уведомлений.

Особенно важно проверить `new FormControl(0, {updateOn: 'blur'})`. После пользовательского изменения Angular может
оставить новое значение и dirty в ожидании до blur. Для составного контрола переход между двумя его внутренними кнопками
не означает выход из контрола: обработчик `focusout` проверяет, находится ли `relatedTarget` внутри группы. Вызывайте
сохраненный callback при каждом реальном выходе, а не один раз за жизнь контрола: последующие изменения также должны
попадать в модель при blur.

Disabled необходимо применять ко всем интерактивным частям и не позволять обработчикам изменять значение, пока форма
отключила контрол. Элементы должны иметь доступные названия и работать с клавиатурой. При использовании
`updateOn: 'submit'` фиксация pending-значений зависит от отправки формы; не меняйте dirty вручную в accessor. Для
проверки воспроизведите программный `setValue`, два последовательных пользовательских изменения с blur, переход фокуса
внутри группы, `disable()` и `enable()`. См. [AbstractControl](https://angular.dev/api/forms/AbstractControl).

</td></tr></table>

</details>

<details>
<summary>Как строить nested и reusable forms без лишних подписок?</summary><br>
<table><tr><td>

**Короткий ответ**

Родитель может передать дочернему компоненту typed FormGroup, отдельные controls или доменную model. Дочерний reusable
control не должен искать родительскую форму через хрупкий DOM hierarchy без необходимости.

**Полный ответ**

Родитель обычно владеет структурой формы и принимает решение об отправке. Дочернему редактору адреса можно передать его
typed `FormGroup` через вход: оба компонента работают с одним объектом, а не копируют поля в отдельные signals. Если
нужен самостоятельный элемент ввода, реализуйте ControlValueAccessor: внешний контрол тогда управляет значением и
disabled, а компонент передает изменения и touched по стандартному контракту.

Проверку, которая сравнивает два поля, размещайте на общем уровне группы. В дочерней подписке на `valueChanges` значение
родительской группы может быть еще старым: для вычислений по нескольким полям подписывайтесь на группу.

В списке редакторов не создавайте отдельный поток синхронизации каждого значения с доменной моделью без причины. Если
побочный эффект действительно нужен, привяжите его к lifetime конкретного редактора с `takeUntilDestroyed()`. Для
сигнальной реакции на Reactive Forms используйте мост из публичных событий формы, а не `computed(() => form.valid)`:
прямое чтение этого свойства не создает полноценной signal-зависимости. См.
[FormControl](https://angular.dev/api/forms/FormControl).

</td></tr></table>

</details>

### Angular HTTP

<details>
<summary>Как Angular-приложение взаимодействует с backend API?</summary><br>
<table><tr><td>

**Короткий ответ**

Взаимодействие с API

**Полный ответ**

В Angular обычно настраивают `provideHttpClient()` на уровне приложения, а запросы инкапсулируют в data-access сервисах.
`HttpClient` возвращает Observable: каждый отдельный subscribe к холодному запросу обычно запускает новый HTTP-вызов.
Если один ответ нужен нескольким потребителям, явно выбираю стратегию совместного использования и инвалидации кеша.

В Angular 22 по умолчанию используется FetchBackend; `withXhr()` нужен, например, если необходимо получать события
прогресса загрузки файла на сервер. Для WebSocket нужен отдельный поток сообщений и управление подключением. Fetch или
XMLHttpRequest не запрещены, но при прямом использовании придется отдельно воспроизвести единые правила авторизации,
ошибок и тестирования.

Для разработки можно настроить Angular CLI proxy для путей `/api`; это не production-настройка CORS. В production
same-origin reverse proxy или корректные заголовки CORS на backend решают разные варианты развертывания. См.
[HttpClient setup](https://angular.dev/guide/http/setup) и
[Making requests](https://angular.dev/guide/http/making-requests).

</td></tr></table>

</details>

<details>
<summary>Как проектировать API layer и типизировать backend contracts?</summary><br>
<table><tr><td>

**Короткий ответ**

Data-access слой инкапсулирует endpoints, DTO, mapping и transport errors:

**Полный ответ**

Data-access слой отделяет транспортный контракт от модели интерфейса. Generic `http.get<UserDto>()` сообщает компилятору
предполагаемый тип, но HTTP-клиент не проверяет фактическую структуру ответа. Например, старый backend может вернуть
число вместо строкового id.

Для простого контракта можно валидировать неизвестный ответ на границе:

```ts
import {HttpClient} from '@angular/common/http';
import {inject, Injectable} from '@angular/core';
import {map} from 'rxjs';

export interface User {
    id: string;
}

@Injectable({providedIn: 'root'})
export class UsersApi {
    private readonly http = inject(HttpClient);

    getById(id: string) {
        return this.http.get<unknown>(`/api/users/${encodeURIComponent(id)}`).pipe(
            map((dto): User => {
                if (
                    typeof dto !== 'object' ||
                    dto === null ||
                    !('id' in dto) ||
                    typeof dto.id !== 'string'
                ) {
                    throw new Error('Invalid user response');
                }

                return {id: dto.id};
            }),
        );
    }
}
```

OpenAPI может генерировать типы и клиент, но не гарантирует, что production-сервер соблюдает схему. Для сложных внешних
контрактов удобна отдельная схема runtime validation. Transport errors (timeout, 503), ошибки контракта и бизнес-ошибки
полезно различать: у пользователя будут разные способы продолжить работу.

</td></tr></table>

</details>

<details>
<summary>Как моделировать loading, error и data state HTTP-запроса?</summary><br>
<table><tr><td>

**Короткий ответ**

Состояния должны быть взаимоисключающими:

**Полный ответ**

Discriminated union позволяет явно выразить состояние запроса. Для чтения, зависящего от идентификатора, удобно
создавать состояние внутри каждого запроса, а не изменять общие boolean-флаги:

```ts
import {Observable, catchError, map, of, startWith, switchMap} from 'rxjs';

export type RemoteData<T> =
    {status: 'loading'} | {status: 'success'; data: T} | {status: 'error'};

export function loadState<T>(
    ids: Observable<string>,
    load: (id: string) => Observable<T>,
) {
    return ids.pipe(
        switchMap((id) =>
            load(id).pipe(
                map((data): RemoteData<T> => ({status: 'success', data})),
                catchError(() => of<RemoteData<T>>({status: 'error'})),
                startWith<RemoteData<T>>({status: 'loading'}),
            ),
        ),
    );
}
```

Когда id меняется, switchMap прекращает предыдущую подписку, поэтому ее поздний ответ не заменит новый результат. Если
catchError разместить снаружи switchMap, ошибка одного запроса может завершить поток идентификаторов. Проверяю сценарии
A → B до ответа A и ошибка B → следующий запрос C.

Для signal-first чтения в Angular также есть `resource` и `httpResource`. Когда нужен stale-while-revalidate, состояние
должно явно содержать предыдущие данные и их актуальность; не стоит обещать, что `loading` всегда означает отсутствие
уже загруженных данных.

</td></tr></table>

</details>

<details>
<summary>Что такое HTTP Interceptors?</summary><br>
<table><tr><td>

**Короткий ответ**

Interceptor — middleware для общих правил HTTP: auth headers, logging, timeout, retry, caching и индикаторы загрузки.

**Полный ответ**

Interceptors входят в цепочку HttpClient и могут модифицировать запрос, анализировать события ответа или вернуть
результат без transport. В функциональной форме порядок задается списком `withInterceptors`; DI-based interceptors
поддерживаются, но их порядок в иерархии провайдеров сложнее отслеживать.

Пример для API с абсолютными HTTPS URL. Токен добавляется только на точный origin; строковый startsWith для проверки
адреса недостаточен.

```ts
import {HttpInterceptorFn} from '@angular/common/http';
import {InjectionToken, inject} from '@angular/core';

export const ACCESS_TOKEN = new InjectionToken<() => string | null>('ACCESS_TOKEN');

export const authInterceptor: HttpInterceptorFn = (request, next) => {
    const token = inject(ACCESS_TOKEN)();
    const url = URL.parse(request.url);

    if (token === null || url?.origin !== 'https://api.example.test') {
        return next(request);
    }

    return next(request.clone({setHeaders: {Authorization: `Bearer ${token}`}}));
};
```

Функцию получения токена регистрируют через DI для текущей сессии, а interceptor через
`provideHttpClient(withInterceptors([authInterceptor]))`. Для относительных адресов нужен отдельно определенный
доверенный base URL; нельзя неявно считать любой относительный адрес адресом API.

При retry interceptor может отработать повторно, поэтому замена заголовка должна быть идемпотентной. Тело запроса, в
отличие от самого HttpRequest, не защищено глубокой иммутабельностью. Не меняю его на месте. См.
[Angular interceptors](https://angular.dev/guide/http/interceptors).

</td></tr></table>

</details>

<details>
<summary>Как делать retry и отмену HTTP-запросов?</summary><br>
<table><tr><td>

**Короткий ответ**

HttpClient отменяет запрос при unsubscribe. Поэтому switchMap подходит поиску и route-driven loading.

**Полный ответ**

Unsubscribe прекращает получение ответа и обычно отменяет transport HttpClient. Это полезно, когда старый запрос поиска
больше не нужен, но отмена клиентской подписки не означает откат уже принятой сервером операции.

Для чтения можно ограничить повтор конкретными временными ошибками:

```ts
import {HttpErrorResponse} from '@angular/common/http';
import {retry, throwError, timer} from 'rxjs';

export const retryTransientRead = retry({
    count: 2,
    delay: (error, attempt) =>
        error instanceof HttpErrorResponse && [502, 503, 504].includes(error.status)
            ? timer(attempt * 500)
            : throwError(() => error),
});
```

Это оператор для запросов чтения, а не универсальный interceptor. 401 требует отдельной логики refresh, 403 не
исправится повтором, а 400 обычно требует изменения запроса. При статусе 429 или 503 с Retry-After стоит учитывать
политику сервера и ограничение общего времени ожидания.

Для mutation сначала проверяю контракт идемпотентности: повтор POST после timeout может создать дубликат, если сервер
успел обработать первый запрос. См. [Angular making requests](https://angular.dev/guide/http/making-requests).

</td></tr></table>

</details>

<details>
<summary>Как мокать HTTP в Angular-тестах?</summary><br>
<table><tr><td>

**Короткий ответ**

Тест проверяет method, URL, body, headers, mapping и error handling. Для development mocks используют отдельный mock
server, service worker mocking или proxy, не production interceptor.

**Полный ответ**

HttpTestingController перехватывает фактические запросы HttpClient на уровне тестового backend. Он позволяет проверить
цепочку interceptors, URL с параметрами, method/headers/body и обработку данных без внешнего сервера.

Порядок провайдеров важен: `provideHttpClient()` сначала настраивает клиента, а `provideHttpClientTesting()` заменяет
его backend. Пример проверки ранее показанного UsersApi:

```ts
TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting()],
});

const api = TestBed.inject(UsersApi);
const httpTesting = TestBed.inject(HttpTestingController);
const response = firstValueFrom(api.getById('42'));

const request = httpTesting.expectOne({method: 'GET', url: '/api/users/42'});
request.flush({id: '42'});
expect(await response).toEqual({id: '42'});
httpTesting.verify();
```

Для ошибки 503 использую `flush` с кодом и statusText, для сетевой ошибки `error(new ProgressEvent('error'))`. Проверяю
также невалидный DTO, отмену запроса и отсутствие неожиданного второго вызова. В тестах с TestBed удобно вызывать verify
в afterEach, чтобы не пропустить запрос при неудачном assertion. Сам мок не проверяет CORS или поведение настоящего
backend, поэтому интеграционные проверки остаются отдельными. См.
[Angular HTTP testing](https://angular.dev/guide/http/testing).

</td></tr></table>

</details>

<details>
<summary>Что такое авторизация через токены?</summary><br>
<table><tr><td>

**Короткий ответ**

После аутентификации сервер выдает credential, например access token. Клиент прикладывает его к запросам, а сервер
проверяет подпись, срок действия и права.

**Полный ответ**

Аутентификация устанавливает личность, авторизация определяет разрешенные действия. Access token представляет
делегированный доступ и обычно предназначен для конкретного API и ограниченных scopes. Это необязательно JWT: opaque
token может проверяться через серверное хранилище или introspection.

Например, токен для API заказов не должен автоматически давать право на API зарплат или на чужой заказ. Backend
проверяет пригодность токена для ресурса, срок действия и права на конкретное действие; JWT подпись проверяется с
доверенными параметрами, а не просто декодируется в браузере.

Refresh token предназначен для token endpoint, а не resource server. При истечении access token клиент может запросить
новый в рамках поддерживаемого протокола. Разрешение на кнопку во frontend полезно для UX, но не является серверной
проверкой доступа. См. [RFC 6750](https://www.rfc-editor.org/rfc/rfc6750.html).

</td></tr></table>

</details>

<details>
<summary>Что такое Authorization header?</summary><br>
<table><tr><td>

**Короткий ответ**

Header передает credentials или token по выбранной схеме. Пример: Authorization: Bearer . Его отправляют только по HTTPS
доверенному origin и не выводят в логи.

**Полный ответ**

Authorization содержит credentials согласно схеме, например `Basic` или `Bearer`. Для access token обычно используется
`Authorization: Bearer <token>`. Заголовок не является доказательством успешной аутентификации: сервер обязан проверить
полученное значение.

Interceptor должен ограничивать добавление заголовка точным доверенным origin, включая схему и порт, а не совпадением
префикса адреса. При прямых cross-origin запросах с Authorization обычно возникает CORS preflight; сервер должен
разрешить этот заголовок, если запрос легитимен.

Не передаю access token в query string: URL попадает в историю, логи и другие места. Для запроса с отсутствующими или
невалидными credentials API обычно возвращает 401, а недостаток полномочий после успешной аутентификации часто
означает 403. См. [RFC 6750](https://www.rfc-editor.org/rfc/rfc6750.html).

</td></tr></table>

</details>

<details>
<summary>Что такое Bearer token?</summary><br>
<table><tr><td>

**Короткий ответ**

Это token, право использования которого получает любой владелец значения. Он не доказывает владение отдельным ключом,
поэтому утечка дает доступ до истечения или отзыва. Scope и срок жизни должны быть минимальными.

**Полный ответ**

Bearer token похож на пропуск, где достаточно предъявить значение. Он может быть подписанным JWT или непрозрачной
строкой: Bearer описывает способ использования, а не формат. Access token не следует считать защищенным только потому,
что его содержимое подписано.

Снижают последствия утечки ограничением scope, audience и времени жизни. Сервер не должен принимать токен, выпущенный
для другого resource server, а приложение не должно передавать его сторонним origin, помещать в URL или диагностические
записи.

Bearer отличается от механизмов proof-of-possession: там предъявитель должен дополнительно доказать, что обладает
определенным криптографическим ключом. TLS нужен в обоих случаях. См.
[RFC 6750](https://www.rfc-editor.org/rfc/rfc6750.html).

</td></tr></table>

</details>

<details>
<summary>Что такое cookie?</summary><br>
<table><tr><td>

**Короткий ответ**

Cookie — небольшая пара name/value, которую browser хранит для domain/path и автоматически отправляет подходящим
requests. Флаги HttpOnly, Secure и SameSite снижают часть рисков. Cookies имеют ограничения размера и требуют
продуманной CSRF-защиты.

**Полный ответ**

Сервер устанавливает cookie через Set-Cookie; браузер сохраняет его по правилам host/domain, path, срока жизни и
отправляет при подходящем запросе. Например, сервер может выдать session id в HttpOnly и Secure cookie с явно выбранным
SameSite.

HttpOnly мешает JavaScript прочитать значение, но не мешает вредоносному скрипту в том же origin отправлять
авторизованные запросы. Secure ограничивает передачу защищенным соединением, SameSite регулирует часть cross-site
отправок. Path не является надежным барьером доступа между приложениями одного origin.

Cookie с учетными данными автоматически участвует в HTTP, поэтому нужны серверная проверка CSRF для изменяющих операций
и корректная политика CORS для credentialed requests. Выбор SameSite зависит от потоков логина и наличия cross-site
взаимодействия. См. [Using HTTP cookies](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies).

</td></tr></table>

</details>

<details>
<summary>Чем cookie отличается от localStorage?</summary><br>
<table><tr><td>

**Короткий ответ**

Cookie автоматически участвует в HTTP и может быть HttpOnly; localStorage доступен JavaScript и не отправляется
автоматически. Оба механизма привязаны к origin/domain rules. Секретный token в localStorage уязвим при XSS.

**Полный ответ**

Cookie принадлежит определенному host/domain и имеет правила отправки на HTTP-запросах, тогда как Web Storage изолирован
по origin, включая схему и порт. LocalStorage хранит строковые пары ключ/значение и доступен скрипту; сервер не получает
их автоматически.

Пример: сохраненный фильтр таблицы можно хранить в localStorage, если он не содержит чувствительных данных. Session id
может храниться в HttpOnly cookie и отправляться с запросами без доступа из JS. В случае XSS скрипт может прочитать
localStorage; HttpOnly защищает значение cookie от прямого чтения, но не устраняет действия от имени пользователя.

В SSR код не должен безусловно обращаться к браузерному localStorage на сервере. Также проверяю отсутствие значения,
поврежденные данные, ограничения storage и очистку при смене пользователя. Cookie auth требует защиты от CSRF, поэтому
выбор определяется моделью угроз, а не только удобством API.

</td></tr></table>

</details>

<details>
<summary>Где хранить access token и refresh token?</summary><br>
<table><tr><td>

**Короткий ответ**

Универсального ответа нет. Частый browser-подход:

**Полный ответ**

В схеме, где SPA получает access token, его можно хранить в памяти текущей сессии, а refresh осуществлять через
защищенный cookie по контракту backend. После reload память очищается и клиенту нужен безопасный способ восстановить
сессию. Другой вариант, BFF, вообще не передает access/refresh tokens браузеру; SPA работает с серверной сессией через
cookie.

HttpOnly cookie лучше защищает закрытый токен от прямой кражи с помощью JavaScript. Но cookie автоматически отправляется
при подходящих запросах, поэтому сервер должен защищать меняющие состояние операции от CSRF. Один SameSite не является
полной защитой. В cross-origin сценарии нужны согласованная cookie policy и credentialed CORS.

Не стоит сохранять долгоживущий refresh token в localStorage лишь для удобства. Для SSR данные сессии должны быть
привязаны к конкретному запросу пользователя, а не к общему процессу сервера. Выбор проверяю по threat model и
требованиям к logout, ротации и сроку жизни токенов.

</td></tr></table>

</details>

<details>
<summary>Как реализовать refresh token без бесконечного цикла?</summary><br>
<table><tr><td>

**Короткий ответ**

Auth interceptor:

**Полный ответ**

Auth interceptor:

1. Не перехватывает login/refresh endpoints.
2. На `401` запускает только один общий refresh request.
3. Остальные запросы ждут его результат.
4. После успеха повторяются один раз с новым token.
5. При ошибке refresh очищается session и выполняется logout.

Нужно различать истекший token и отсутствие permissions. Счетчик/контекст запроса предотвращает повторный refresh loop.

</td></tr></table>

</details>

<details>
<summary>Что такое preflight request?</summary><br>
<table><tr><td>

**Короткий ответ**

Browser отправляет OPTIONS перед некоторыми cross-origin requests, чтобы проверить разрешенные method и headers. Server
отвечает CORS headers. Preflight может кешироваться, но неправильная конфигурация блокирует основной запрос.

**Полный ответ**

Для cross-origin `PUT` с JSON и заголовком `Authorization` браузер сначала отправит на API запрос `OPTIONS`. Он передаст
адрес страницы, будущий метод и имена нестандартных заголовков, но не их значения:

```http
OPTIONS /orders/42
Origin: https://app.example.org
Access-Control-Request-Method: PUT
Access-Control-Request-Headers: authorization, content-type
```

Ответ API разрешает конкретный origin, метод и заголовки через `Access-Control-Allow-Origin`,
`Access-Control-Allow-Methods` и `Access-Control-Allow-Headers`. Только после успешной проверки браузер отправляет
`PUT`; `Access-Control-Max-Age` позволяет кешировать разрешение в отдельном кеше preflight. Проверка CORS нужна и на
ответе самого `PUT`.

Preflight не содержит cross-origin cookie или самого bearer-токена. Если сервер требует авторизацию для запроса
`OPTIONS`, браузер может не дойти до основного запроса. Обратная ошибка — считать CORS авторизацией: API все равно
обязан проверить право пользователя менять заказ. Некоторые простые запросы отправляются без preflight.

![Последовательность предварительной проверки CORS](assets/cors-preflight-flow.png)

[Fetch Standard](https://fetch.spec.whatwg.org/#cors-preflight-fetch).

</td></tr></table>

</details>

<details>
<summary>Почему CORS preflight может стать performance-проблемой?</summary><br>
<table><tr><td>

**Короткий ответ**

Preflight - дополнительный OPTIONS запрос перед небезопасным cross-origin запросом. Он появляется из-за некоторых
methods, headers или content types. На плохой сети лишний round trip заметен, особенно для частых API-вызовов.

**Полный ответ**

Preflight - дополнительный `OPTIONS` запрос перед небезопасным cross-origin запросом. Он появляется из-за некоторых
methods, headers или content types. На плохой сети лишний round trip заметен, особенно для частых API-вызовов.

Решения: корректно кешировать preflight через `Access-Control-Max-Age`, избегать лишних custom headers, держать API на
том же origin через reverse proxy или проектировать batching. Нельзя "лечить" это отключением browser security.

```http
Access-Control-Allow-Origin: https://app.example.com
Access-Control-Allow-Methods: GET, POST
Access-Control-Max-Age: 600
```

</td></tr></table>

</details>

<details>
<summary>Что делает <code>X-Frame-Options</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

X-Frame-Options запрещает или ограничивает встраивание страницы во frame, защищая от clickjacking. Современная
альтернатива — CSP directive frame-ancestors, она гибче и позволяет точнее задать разрешенные origins. Для Angular SPA
header обычно настраивают на уровне web server или CDN.

**Полный ответ**

`X-Frame-Options: DENY` запрещает встраивание в любой фрейм, а `SAMEORIGIN` ограничивает его страницами того же origin.
Это защита от clickjacking: если чужой сайт пытается разместить поверх встроенного чувствительного интерфейса визуально
похожую кнопку, браузер не даст ему показать защищенный документ.

Если собственное Angular-приложение должно встраиваться в корпоративный портал другого origin, можно настроить на ответе
приложения:

```http
Content-Security-Policy: frame-ancestors 'self' https://portal.example.org
```

Браузер проверяет всю цепочку родительских фреймов. Эта директива отличается от `frame-src`: последняя ограничивает,
какие фреймы загружает сама страница. Установка `frame-ancestors` в HTML `<meta>` не работает, поэтому настройку нужно
проверять на реальном HTTP-ответе после CDN. Для страниц, которые вообще не должны встраиваться, используйте
`frame-ancestors 'none'` и совместимый `X-Frame-Options: DENY`.

[Спецификация CSP](https://www.w3.org/TR/CSP3/#directive-frame-ancestors).

</td></tr></table>

</details>

<details>
<summary>Что такое CDN и зачем он нужен?</summary><br>
<table><tr><td>

**Короткий ответ**

CDN хранит копии статических или кешируемых ресурсов ближе к пользователям и снижает latency, нагрузку на origin и риск
перегрузки. Для Angular deployment CDN особенно полезен для content-hashed assets, HTML delivery, security headers,
invalidation и rollback. Важно понимать, какие responses кешируются browser cache, а какие CDN cache.

**Полный ответ**

CDN принимает запросы на распределенных узлах. При попадании в кеш ответ возвращается без обращения к серверу
приложения; при промахе узел получает ответ от origin и при допустимой политике сохраняет его.

Например, для Angular сборки `main.ABC123.js` можно выдавать с длительным `Cache-Control: public, max-age=31536000`,
если изменение содержимого всегда меняет имя. Для `index.html` используйте короткий срок или `no-cache` (повторная
валидация перед использованием). Сначала загрузите новые файлы, затем переключите HTML; прошлые файлы оставьте
доступными для вкладок и отката. Иначе старый HTML может ссылаться на уже удаленный chunk.

Персонализированный SSR-ответ не должен случайно попасть в общий кеш CDN: задайте подходящий `private` или `no-store`,
проверяйте ключ кеша, заголовки и политику на реальных запросах. См. [RFC 9111](https://httpwg.org/specs/rfc9111.html).

</td></tr></table>

</details>

### Angular Router

<details>
<summary>Что такое роутинг и как его создать в Angular?</summary><br>
<table><tr><td>

**Короткий ответ**

Angular Router связывает URL с деревом активированных routes и компонентов. Современная standalone-конфигурация:

**Полный ответ**

Angular Router связывает URL с деревом активированных routes и компонентов. Современная standalone-конфигурация:

```ts
export const routes: Routes = [
    {
        path: '',
        pathMatch: 'full',
        redirectTo: 'home',
    },
    {
        path: 'home',
        loadComponent: async () => (await import('./home/home.component')).HomeComponent,
    },
    {
        path: 'admin',
        canMatch: [adminGuard],
        providers: [AdminStore],
        loadChildren: async () => (await import('./admin/admin.routes')).ADMIN_ROUTES,
    },
    {path: '**', component: NotFoundComponent},
];

export const appConfig: ApplicationConfig = {
    providers: [
        provideRouter(
            routes,
            withComponentInputBinding(),
            withPreloading(PreloadAllModules),
        ),
    ],
};
```

В шаблоне используют `RouterLink`, `RouterLinkActive` и `<router-outlet />`. Для программного перехода —
`Router.navigate()` или `navigateByUrl()`.

`RouterModule.forRoot()` и `forChild()` остаются поддерживаемыми для NgModule-приложений.

</td></tr></table>

</details>

<details>
<summary>Что такое RouterOutlet?</summary><br>
<table><tr><td>

**Короткий ответ**

RouterOutlet - placeholder в template, куда Angular Router вставляет component активного route.

**Полный ответ**

`RouterOutlet` связывает узел активного дерева маршрутов с местом в шаблоне. При активации Router создает экземпляр
компонента и вставляет его после элемента `router-outlet`; сам outlet остается в DOM как ориентир для следующей
навигации. Поэтому общий заголовок и меню можно оставить вне области сменяемого контента.

```html
<header>Рабочая область</header>
<main><router-outlet /></main>
<aside><router-outlet name="sidebar" /></aside>
```

Без имени outlet называется `primary`. Именованный outlet выбирается через поле `outlet` в конфигурации маршрута на
соответствующем уровне дерева. Вложенному маршруту с родительским компонентом нужен собственный outlet в шаблоне этого
компонента; наличие outlet в корне не заменяет его.

События `activate` и `deactivate` относятся к созданию и уничтожению размещенного экземпляра. При специальной стратегии
переиспользования `detach` и `attach` позволяют убрать и вернуть уже созданное представление. Обычный переход между
параметрами одной конфигурации может не вызвать ни одного из этих событий. См.
[RouterOutlet](https://angular.dev/api/router/RouterOutlet).

</td></tr></table>

</details>

<details>
<summary>Чем RouterLink, navigate() и navigateByUrl() отличаются?</summary><br>
<table><tr><td>

**Короткий ответ**

Для обычной ссылки используют , сохраняя browser semantics. Programmatic navigation нужна после command: submit, login,
wizard step.

**Полный ответ**

Для обычной ссылки предпочтителен `<a routerLink>`: директива формирует href, сохраняет семантику ссылки и позволяет
открыть страницу в другой вкладке. Кнопка с программным переходом уместна после успешного сохранения, входа или
завершения мастера.

```html
<a [routerLink]="['/workspace', 'settings']">Настройки</a>
```

`navigate` строит адрес из сегментов, а с `relativeTo` начинает отсчет от переданного `ActivatedRoute`:

```ts
const tree = router.createUrlTree(['../settings'], {
    relativeTo: route,
    queryParams: {tab: 'security'},
    queryParamsHandling: 'merge',
});

await router.navigateByUrl(tree);
```

В примере активный маршрут `/workspace/files?mode=compact`, а route соответствует узлу files. Получится
`/workspace/settings?mode=compact&tab=security`. Тот же результат дает `navigate` с такими командами и параметрами. Без
`relativeTo` команды отсчитываются от корня. `navigateByUrl` принимает полный адрес или готовый `UrlTree`; он не
дополняет текущий путь и не принимает параметры создания URL вроде `queryParamsHandling`.

Оба метода возвращают `Promise<boolean>`: не предполагайте, что переход состоялся, пока не получили результат. Например,
guard может отменить переход, а ошибка навигации может привести к отклонению Promise. См.
[Router](https://angular.dev/api/router/Router).

</td></tr></table>

</details>

<details>
<summary>Чем ActivatedRoute отличается от RouterState?</summary><br>
<table><tr><td>

**Короткий ответ**

ActivatedRoute описывает конкретный активированный route segment рядом с компонентом: params, query params, data,
fragment, parent/children. Его используют внутри route component.

**Полный ответ**

`ActivatedRoute` относится к узлу дерева, в котором активирован компонент. Он предоставляет параметры этого узла,
данные, дочерние и родительские узлы. `Router.routerState` содержит дерево всей текущей навигации; его `root` позволяет
обойти все активные ветки, в том числе именованные outlets.

Например, для маршрута `projects/:projectId/tasks/:taskId` параметры проекта и задачи определены на разных уровнях.
Компонент задачи читает собственный `paramMap` и, при необходимости, данные предка через `parent` или `pathFromRoot`.
Для хлебных крошек, напротив, полезен обход всего дерева с метаданными каждого узла. Не привязывайте каждый компонент к
обходу глобального состояния.

`snapshot` фиксирует значения на момент чтения. Если сохранить его в конструкторе, последующие переходы на том же
компоненте не обновят сохраненный объект. Для реактивных параметров используйте observable-свойства `ActivatedRoute`.
См. [ActivatedRoute](https://angular.dev/api/router/ActivatedRoute).

</td></tr></table>

</details>

<details>
<summary>Чем route params, query params и data отличаются?</summary><br>
<table><tr><td>

**Короткий ответ**

snapshot подходит, если component instance гарантированно создается заново. При reuse одного компонента для другого
param значения подписываются на paramMap/queryParamMap или преобразуют их в signals.

**Полный ответ**

В URL `/users/42?tab=orders` параметр пути `id=42` определяет ресурс, а query-параметр `tab=orders` определяет состояние
интерфейса. Query-параметры доступны всему дереву маршрутов. `data` содержит статическую конфигурацию (например
заголовок раздела) и результат резолвера; это не часть URL.

При переходе с `/users/42` на `/users/43` стандартная стратегия Router повторно использует экземпляр компонента, если
совпала конфигурация маршрута. Чтение `route.snapshot.paramMap.get('id')` один раз в конструкторе оставит старый ID.
Подписка на `route.paramMap` с `switchMap` на запрос пользователя отменит подписку предыдущего запроса при смене ID. В
результате более медленный ответ для 42 не перезапишет данные для 43.

Для фильтров в query-параметрах можно использовать `Router.navigate` с `queryParamsHandling: 'merge'`, чтобы сохранить
другие фильтры. На входе проверяйте допустимые значения: URL пользователь может изменить вручную. См.
[чтение состояния маршрута](https://angular.dev/guide/routing/read-route-state).

![Смена параметра маршрута без создания нового компонента](assets/route-parameter-reuse.png)

</td></tr></table>

</details>

<details>
<summary>Что такое nested, auxiliary routes и RouteReuseStrategy?</summary><br>
<table><tr><td>

**Короткий ответ**

Nested routes отображаются во вложенных и наследуют часть route tree.

**Полный ответ**

Вложенный маршрут заменяет часть интерфейса родителя. Именованный outlet, напротив, может показывать дополнительную
ветку одновременно с основной:

```ts
const routes: Routes = [
    {
        path: 'workspace',
        component: WorkspacePage,
        children: [
            {path: 'files', component: FilesPage},
            {path: 'settings', component: SettingsPage},
        ],
    },
    {path: 'help', outlet: 'sidebar', component: HelpPage},
];
```

Корневой шаблон содержит основной outlet и outlet с именем sidebar, а шаблон WorkspacePage содержит еще один основной
outlet. URL `/workspace/files(sidebar:help)` показывает файлы внутри рабочего пространства и справку в соседней области.
Переход к `/workspace/settings(sidebar:help)` заменяет только вложенные файлы на настройки; общее рабочее пространство и
открытая справка остаются.

![Основной, вложенный и именованный outlet в дереве маршрутов](assets/nested-named-outlets.png)

Стандартная стратегия Router сохраняет экземпляр при смене параметров той же конфигурации маршрута, но не кеширует
произвольные страницы после ухода с них. Пользовательская `RouteReuseStrategy` может сохранить отсоединенное дерево
компонентов через `shouldDetach` и `store`, затем вернуть его через `shouldAttach` и `retrieve`. Отсоединение не равно
уничтожению: принадлежащие компоненту подписки и ресурсы могут оставаться активными. Ограничивайте кеш, учитывайте
идентичность ресурса и сессию пользователя, уничтожайте выбрасываемые handles через публичный
`destroyDetachedRouteHandle` в поддерживающей его версии Angular.

Для фильтров и номера страницы зачастую достаточно URL, а для данных запроса отдельного кеша; сохранять целое дерево
компонентов стоит только ради измеримой пользы. См.
[вложенные и именованные outlets](https://angular.dev/guide/routing/show-routes-with-outlets) и
[стратегии переиспользования](https://angular.dev/guide/routing/customizing-route-behavior).

</td></tr></table>

</details>

<details>
<summary>Каков жизненный цикл у Angular Router?</summary><br>
<table><tr><td>

**Короткий ответ**

Основные этапы успешной навигации:

**Полный ответ**

Для одной успешной навигации без дополнительных перенаправлений основные этапы выглядят так:

1. `NavigationStart` и `RoutesRecognized`: Router распознает URL и выбирает конфигурацию маршрута.
2. `GuardsCheckStart` / `GuardsCheckEnd`: проверка условий перехода.
3. `ResolveStart` / `ResolveEnd`: получение обязательных данных после успешных guards.
4. Активация или переиспользование компонентов в outlets, затем `NavigationEnd`.

События `ActivationStart` и `ChildActivationStart` относятся к отдельным узлам дерева и могут появляться еще на этапе
guards. По ним нельзя считать страницу уже открытой. Событие успешного перехода для аналитики — `NavigationEnd`.

![Проверка доступа, получение данных и возможные исходы навигации](assets/router-navigation-outcomes.png)

Любая навигация завершается одним из исходов: `NavigationEnd`, `NavigationCancel`, `NavigationSkipped` или
`NavigationError`. Например, отказ guard отменяет переход до вызова resolver; resolver, завершившийся без единого
значения, дает `NavigationCancel` с кодом `NoDataFromResolver`. При перенаправлении могут начаться новая навигация и
новый набор событий. Для индикатора ожидания учитывайте все терминальные события, а не только успешное.

Для диагностики используйте `withDebugTracing()` и
[события Router](https://angular.dev/guide/routing/lifecycle-and-events).

</td></tr></table>

</details>

<details>
<summary>Что такое preloading strategy?</summary><br>
<table><tr><td>

**Короткий ответ**

Preloading загружает lazy chunks после initial navigation, чтобы будущий переход был быстрее.

**Полный ответ**

Preloading отделяет момент загрузки кода от момента перехода. После успешной навигации `RouterPreloader` обходит lazy
routes; выбранная стратегия может загрузить `loadChildren` и `loadComponent` до первого посещения.

- `NoPreloading` — загрузка только при обращении к маршруту.
- `PreloadAllModules` — предварительная загрузка доступных lazy routes.
- Выборочная стратегия использует метаданные маршрута, вероятность перехода и бюджет сети.

Например, загружаем заранее только явно отмеченные маршруты:

```ts
import {Injectable} from '@angular/core';
import {PreloadingStrategy, Route, provideRouter, withPreloading} from '@angular/router';
import {Observable, of} from 'rxjs';

@Injectable({providedIn: 'root'})
export class SelectivePreloading implements PreloadingStrategy {
    public preload(route: Route, load: () => Observable<unknown>): Observable<unknown> {
        return route.data?.['preload'] === true ? load() : of(null);
    }
}

export const router = provideRouter(
    [
        {
            path: 'catalog',
            data: {preload: true},
            loadComponent: () => import('./catalog').then((m) => m.Catalog),
        },
    ],
    withPreloading(SelectivePreloading),
);
```

Предзагрузка не активирует компонент и не выполняет его resolver. Она может занять канал связи и время обработки
JavaScript; на медленной сети выгоднее загружать только вероятные следующие страницы.

Важное отличие: `canMatch` проверяет выбор маршрута при навигации, но не запрещает его предзагрузку. В частности,
`PreloadAllModules` способен скачать код выключенной фичи. Для ограничения загрузки нужна отдельная стратегия;
конфиденциальные данные защищает сервер, а не наличие или отсутствие чанка в браузере.

![Предзагрузка кода и выбор маршрута происходят независимо](assets/preloading-can-match.png)

[Документация Angular: RouterPreloader](https://angular.dev/api/router/RouterPreloader).

</td></tr></table>

</details>

<details>
<summary>Когда resolver лучше загрузки внутри компонента?</summary><br>
<table><tr><td>

**Короткий ответ**

Resolver полезен, если route нельзя корректно показать без критических данных или redirect должен произойти до
активации.

**Полный ответ**

Резолвер выполняется после успешных guards и до активации маршрута. Например, страница редактирования документа может
зависеть от его существования: при 404 резолвер возвращает `RedirectCommand`, а при успехе страница получает готовый
документ через `ActivatedRoute.data`. Для необязательной статистики лучше загрузка внутри компонента: основной интерфейс
откроется сразу, а ошибка статистики не отменит навигацию.

Если запросы резолверов предков и потомков не связаны, их последовательное выполнение может увеличить время навигации.
Показывайте индикатор ожидания и ограничивайте время запросов. Ошибки, которые нельзя обработать локально через
`catchError`, можно обработать в `withNavigationErrorHandler()`.

По умолчанию смена только query-параметров не перезапускает резолвер неизменившегося маршрута. Если данные зависят от
`?page=`, настройте `runGuardsAndResolvers: 'paramsOrQueryParamsChange'` или загружайте список реактивно внутри
компонента. Проверьте переход с одной страницы на другую, 404 и медленный ответ. См.
[резолверы](https://angular.dev/guide/routing/data-resolvers) и
[RunGuardsAndResolvers](https://angular.dev/api/router/RunGuardsAndResolvers).

</td></tr></table>

</details>

<details>
<summary>Как тестировать Angular Router?</summary><br>
<table><tr><td>

**Короткий ответ**

Для integration-теста используют RouterTestingHarness:

**Полный ответ**

Интеграционный тест с `RouterTestingHarness` использует настоящие Router и outlet. Он проверяет результат распознавания
URL, guards, resolvers и шаблон одновременно, без ручной имитации `ActivatedRoute`.

```ts
TestBed.configureTestingModule({
    providers: [provideRouter(routes)],
});

const harness = await RouterTestingHarness.create();

await harness.navigateByUrl('/users/42', UserPage);

expect(harness.routeNativeElement?.textContent).toContain('Ada');
```

Второй аргумент `navigateByUrl` проверяет тип действительно открытого компонента. Например, если guard или resolver
перенаправляет с `/users/42` на список, ожидайте `UsersPage` и проверяйте `TestBed.inject(Router).url`. Проверка только
того, что вызов navigation произошел, пропустит случай, когда неверный `UrlTree` из resolver окажется данными страницы.

Для отказа guard или пустого resolver проверьте, что предыдущая страница остается активной; для переиспользуемого
компонента проведите два перехода с разными ID и проверьте изменение отображаемого значения. Используйте unit-тесты
сервисов отдельно от этих интеграционных сценариев. См.
[тестирование маршрутов](https://angular.dev/guide/routing/testing).

</td></tr></table>

</details>

### Login, logout и guards

<details>
<summary>В чем разница между Routing и Navigation?</summary><br>
<table><tr><td>

**Короткий ответ**

Routing — конфигурация соответствия URL и состояния приложения: routes, параметры, guards, resolvers, outlets, redirects
и lazy-loading.

**Полный ответ**

Routing задает правила сопоставления адреса с деревом маршрутов. Например, запись
`{path: 'users/:id', component: UserPage}` описывает, какой компонент и параметры соответствуют URL.

Navigation — конкретная попытка применить эти правила. Ее можно запустить через `RouterLink`, вызов
`router.navigate(['/users', 42])`, изменение адреса или кнопки браузера. Router распознает маршрут, проверяет guards,
получает данные и активирует подходящую страницу, переиспользуя ее экземпляр там, где это возможно.

Даже если конфигурация подходит, попытка может завершиться иначе: guard откажет, resolver не выдаст данные или
перенаправит на другой URL. Например, переход с `/users` на `/users/42` при отказе guard возвращает `false` из
`navigateByUrl()`, а текущая страница останется прежней. Если нужно отследить успешное открытие, используйте
`NavigationEnd.urlAfterRedirects`; не считайте каждый `NavigationStart` просмотром страницы.

Router публикует отдельные события для отмены, ошибок и пропуска. По умолчанию ошибка навигации отклоняет promise, но
настройка `resolveNavigationPromiseOnError` позволяет возвращать `false`. См.
[Router](https://angular.dev/api/router/Router) и [события](https://angular.dev/guide/routing/lifecycle-and-events).

</td></tr></table>

</details>

<details>
<summary>Что такое ленивая загрузка (Lazy-loading) и для чего она используется?</summary><br>
<table><tr><td>

**Короткий ответ**

Lazy-loading откладывает загрузку кода feature до момента, когда пользователь переходит на соответствующий route. Это
уменьшает initial bundle и ускоряет первую загрузку.

**Полный ответ**

Lazy-loading откладывает загрузку кода feature до момента, когда пользователь переходит на соответствующий route. Это
уменьшает initial bundle и ускоряет первую загрузку.

```ts
export const routes: Routes = [
    {
        path: 'orders',
        loadComponent: async () =>
            (await import('./orders/orders.component')).OrdersComponent,
    },
    {
        path: 'admin',
        loadChildren: async () => (await import('./admin/admin.routes')).ADMIN_ROUTES,
    },
];
```

`loadComponent` загружает standalone-компонент, `loadChildren` — дочернюю конфигурацию routes или legacy-модуль.

Lazy-loading не означает, что каждый маленький компонент нужно выделить в отдельный chunk. Границы выбирают по
пользовательским сценариям и feature. Для вероятных следующих переходов можно настроить preloading.

</td></tr></table>

</details>

<details>
<summary>Как загрузить данные до того как активируется роут?</summary><br>
<table><tr><td>

**Короткий ответ**

Для этого используется resolver. Современный вариант — функция ResolveFn.

**Полный ответ**

Функция `ResolveFn<T>` возвращает значение, Promise, Observable или `RedirectCommand`. Router запускает резолвер после
успешной проверки guards и не активирует новый компонент, пока не получит необходимые данные:

```ts
import {inject} from '@angular/core';
import {RedirectCommand, ResolveFn, Router} from '@angular/router';

export const userResolver: ResolveFn<User> = (route) => {
    const router = inject(Router);
    const userId = route.paramMap.get('id');

    if (userId === null) {
        return new RedirectCommand(router.parseUrl('/users'));
    }

    return inject(UsersApi).getById(userId);
};
```

```ts
export const routes: Routes = [
    {
        path: 'users/:id',
        component: UserPageComponent,
        resolve: {user: userResolver},
    },
];
```

Возвращать просто `UrlTree`, как из guard, нельзя: резолверу нужен `RedirectCommand`. С Observable Router берет первое
значение и отписывается, поэтому ждать завершения источника после первого значения не требуется. Если поток завершился
без значения (`EMPTY`), переход отменяется с `NoDataFromResolver`; `NEVER` без значения оставит его ждать. При ошибке
404 можно вернуть `RedirectCommand` из `catchError`, а неожиданную ошибку обработать через
`withNavigationErrorHandler()`.

Данные доступны в `ActivatedRoute.data` или через input при включенном `withComponentInputBinding()`. Если продукт
допускает показ страницы до ответа сервера, загружайте некритичные данные уже в компоненте, чтобы не блокировать
навигацию. См. [ResolveFn](https://angular.dev/api/router/ResolveFn) и
[резолверы](https://angular.dev/guide/routing/data-resolvers).

</td></tr></table>

</details>

<details>
<summary>Как в Angular организовать login/logout и router guard для защищенных страниц?</summary><br>
<table><tr><td>

**Короткий ответ**

В Angular frontend обычно не "логинит пользователя сам", а вызывает backend или Identity Provider и хранит только
клиентское состояние сессии: кто пользователь, идет ли проверка сессии, можно ли открыть protected route.

**Полный ответ**

В Angular frontend обычно не "логинит пользователя сам", а вызывает backend или Identity Provider и хранит только
клиентское состояние сессии: кто пользователь, идет ли проверка сессии, можно ли открыть protected route.

Базовая схема:

1. `AuthService` инкапсулирует login, logout, session state и запрос текущего пользователя.
2. `HttpClient` отправляет запросы на backend auth endpoints.
3. `CanActivateFn` guard не пускает на protected routes, если пользователь не авторизован.
4. При logout frontend очищает локальное состояние и отправляет пользователя на login/public route.
5. Backend все равно обязан проверять session/token и права на каждом защищенном endpoint.

Упрощенный пример `AuthService`:

```ts
import {HttpClient} from '@angular/common/http';
import {inject, Injectable, signal} from '@angular/core';
import {Router} from '@angular/router';
import {catchError, Observable, of, tap} from 'rxjs';

interface LoginDto {
    readonly email: string;
    readonly password: string;
}

interface User {
    readonly id: string;
    readonly email: string;
    readonly roles: readonly string[];
}

@Injectable({providedIn: 'root'})
export class AuthService {
    private readonly http = inject(HttpClient);
    private readonly router = inject(Router);

    private readonly userState = signal<User | null>(null);
    readonly user = this.userState.asReadonly();

    readonly isAuthenticated = () => this.userState() !== null;

    login(dto: LoginDto): Observable<User> {
        return this.http
            .post<User>('/api/auth/login', dto)
            .pipe(tap((user) => this.userState.set(user)));
    }

    loadCurrentUser(): Observable<User | null> {
        return this.http.get<User>('/api/auth/me').pipe(
            tap((user) => this.userState.set(user)),
            catchError(() => {
                this.userState.set(null);
                return of(null);
            }),
        );
    }

    logout(): void {
        this.http
            .post('/api/auth/logout', {})
            .pipe(catchError(() => of(null)))
            .subscribe(() => {
                this.userState.set(null);
                void this.router.navigate(['/login']);
            });
    }
}
```

Пример login component:

```ts
import {Component, inject, signal} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {AuthService} from './auth.service';

@Component({
    selector: 'app-login-page',
    template: `
        <form (ngSubmit)="submit()">
            <input
                name="email"
                type="email"
                autocomplete="email"
            />
            <input
                name="password"
                type="password"
                autocomplete="current-password"
            />
            <button
                [disabled]="isLoading()"
                type="submit"
            >
                Login
            </button>
        </form>
    `,
})
export class LoginPageComponent {
    private readonly auth = inject(AuthService);
    private readonly router = inject(Router);
    private readonly route = inject(ActivatedRoute);

    readonly isLoading = signal(false);

    submit(): void {
        this.isLoading.set(true);

        this.auth.login({email: 'demo@example.com', password: 'password'}).subscribe({
            next: () => {
                const returnUrl =
                    this.route.snapshot.queryParamMap.get('returnUrl') ?? '/';
                void this.router.navigateByUrl(returnUrl);
            },
            error: () => this.isLoading.set(false),
        });
    }
}
```

Пример functional guard:

```ts
import {inject} from '@angular/core';
import {CanActivateFn, Router} from '@angular/router';
import {map} from 'rxjs';
import {AuthService} from './auth.service';

export const authGuard: CanActivateFn = (_route, state) => {
    const auth = inject(AuthService);
    const router = inject(Router);

    if (auth.isAuthenticated()) {
        return true;
    }

    return auth.loadCurrentUser().pipe(
        map((user) => {
            if (user) {
                return true;
            }

            return router.createUrlTree(['/login'], {
                queryParams: {returnUrl: state.url},
            });
        }),
    );
};
```

Пример routes:

```ts
import {Routes} from '@angular/router';
import {authGuard} from './auth.guard';

export const routes: Routes = [
    {
        path: 'login',
        loadComponent: () =>
            import('./login-page.component').then((m) => m.LoginPageComponent),
    },
    {
        path: 'account',
        canActivate: [authGuard],
        loadComponent: () =>
            import('./account-page.component').then((m) => m.AccountPageComponent),
    },
];
```

Кнопка logout:

```ts
import {Component, inject} from '@angular/core';
import {AuthService} from './auth.service';

@Component({
    selector: 'app-header',
    template: `
        <button
            (click)="logout()"
            type="button"
        >
            Logout
        </button>
    `,
})
export class HeaderComponent {
    private readonly auth = inject(AuthService);

    logout(): void {
        this.auth.logout();
    }
}
```

Что важно сказать на собеседовании:

- guard защищает route только на frontend и нужен в первую очередь для UX;
- backend должен проверять сессию/token на каждом защищенном API-запросе;
- при logout нужно очистить frontend state и попросить backend инвалидировать session/refresh token;
- если используется cookie-based session, logout обычно очищает `HttpOnly` cookie через `Set-Cookie` с истекшим сроком;
- если используется OIDC/SSO, logout может требовать redirect на Identity Provider logout endpoint;
- после logout нельзя оставлять приватные данные в singleton services, caches, stores и component state;
- `returnUrl` нужно валидировать, чтобы не сделать open redirect на внешний domain.

Для production лучше не писать весь auth-flow руками, если команда использует OIDC/SSO provider. Обычно берут
проверенную OIDC-библиотеку или backend-for-frontend подход, а Angular-код оставляют тонким слоем над
login/logout/session state.

</td></tr></table>

</details>

<details>
<summary>Что такое SSO и как оно обычно работает в frontend-приложении?</summary><br>
<table><tr><td>

**Короткий ответ**

SSO, или Single Sign-On, — подход, при котором пользователь проходит аутентификацию один раз у доверенного Identity
Provider, а затем получает доступ к нескольким приложениям без отдельного логина в каждом из них.

**Полный ответ**

SSO, или Single Sign-On, — подход, при котором пользователь проходит аутентификацию один раз у доверенного Identity
Provider, а затем получает доступ к нескольким приложениям без отдельного логина в каждом из них.

Важно различать термины:

- **authentication** — проверка, кто пользователь;
- **authorization** — проверка, что пользователю разрешено делать;
- **SSO** — пользовательский сценарий единого входа;
- **OAuth 2.0** — протокол выдачи ограниченного доступа к ресурсам;
- **OpenID Connect** — identity layer поверх OAuth 2.0, который добавляет `id_token` и стандартный способ узнать
  личность пользователя;
- **SAML** — XML-based протокол, который часто встречается в enterprise SSO.

Типичный вариант для современного SPA — Authorization Code Flow with PKCE через OpenID Connect:

1. Пользователь открывает приложение.
2. Приложение понимает, что локальной сессии нет, и перенаправляет пользователя на Identity Provider.
3. В redirect передаются `client_id`, `redirect_uri`, `scope`, `state`, `code_challenge` и другие параметры.
4. Пользователь логинится у Identity Provider, например через пароль, MFA или корпоративную учетную запись.
5. Identity Provider возвращает пользователя обратно в приложение с authorization code.
6. Приложение или backend меняет code на tokens.
7. Frontend получает состояние "пользователь вошел" и вызывает API с учетом выбранной session/token architecture.

Упрощенный пример redirect:

```text
https://idp.example.com/authorize?
  response_type=code&
  client_id=spa-client&
  redirect_uri=https://app.example.com/callback&
  scope=openid%20profile%20email&
  state=random-state&
  code_challenge=pkce-code-challenge&
  code_challenge_method=S256
```

Что важно сказать на собеседовании:

- frontend не должен хранить `client_secret`, потому что SPA является public client;
- `state` защищает от подмены/CSRF в login flow;
- PKCE снижает риск перехвата authorization code;
- `id_token` описывает аутентификацию пользователя, а `access_token` предназначен для доступа к API;
- route guards на frontend улучшают UX, но настоящая authorization проверяется на backend;
- tokens нельзя бездумно класть в `localStorage`: при XSS их сможет прочитать вредоносный script;
- в enterprise чаще встречаются интеграции через OIDC или SAML, а конкретные детали зависят от Identity Provider.

Практическая граница ответственности frontend-разработчика: правильно инициировать login/logout flow, обработать
callback, не хранить секреты в bundle, аккуратно работать с tokens/session state, закрывать routes для UX и понимать,
что backend обязан повторно проверять authentication, authorization, audience, issuer, expiry и scopes.

</td></tr></table>

</details>

### Feature toggles в Angular

<details>
<summary>Как использовать feature toggle в Angular?</summary><br>
<table><tr><td>

**Короткий ответ**

Сервис может хранить загруженные флаги в signal и предоставлять узкий API проверки:

**Полный ответ**

Флаг позволяет отделить поставку кода от включения функциональности. Сервис может хранить проверенный набор флагов в
signal; компоненты читают его, не зная, где получена конфигурация.

```ts
import {Injectable, signal} from '@angular/core';

type FeatureFlag = 'newCheckout';

@Injectable({providedIn: 'root'})
export class FeatureFlagsService {
    private readonly flags = signal<Readonly<Record<FeatureFlag, boolean>>>({
        newCheckout: false,
    });

    public isEnabled(flag: FeatureFlag): boolean {
        return this.flags()[flag];
    }

    public setFlags(flags: Readonly<Record<FeatureFlag, boolean>>): void {
        this.flags.set(flags);
    }
}
```

Например, старый checkout остается доступным по умолчанию, пока сервер не отдаст флаг новой версии. Тип TypeScript не
проверяет JSON во время исполнения: перед `setFlags` нужно проверить ключи и значения. При ошибке сети сохраняем
безопасное значение либо явно согласованный кеш. Если конфигурация определяет первый маршрут, загружаем ее до выбора
маршрута или ожидаем результат в guard, а не переключаем интерфейс после случайного ответа.

Флаги не дают права на серверную операцию. Даже если пользователь изменит значение в DevTools, API должен независимо
проверить доступ. После завершения rollout удаляем ветку старого поведения и сам временный флаг, чтобы не поддерживать
несколько комбинаций бесконечно.

Проверяем обе ветки, отсутствие флага и недоступность источника конфигурации, а не только включенный сценарий.

</td></tr></table>

</details>

<details>
<summary>Как использовать feature toggle в Angular-шаблоне?</summary><br>
<table><tr><td>

**Короткий ответ**

Компонент может предоставить вычисляемое состояние:

**Полный ответ**

Компонент может предоставить вычисляемое состояние:

```ts
import {computed, inject} from '@angular/core';

export class CheckoutComponent {
    private readonly featureFlags = inject(FeatureFlagsService);

    protected readonly isNewCheckoutEnabled = computed(() =>
        this.featureFlags.isEnabled('newCheckout'),
    );
}
```

Шаблон отображает новую реализацию или fallback:

```html
@if (isNewCheckoutEnabled()) {
    <app-new-checkout />
} @else {
    <app-checkout />
}
```

Для повторяющегося UI-условия можно создать directive, но единичную проверку проще оставить явной.

</td></tr></table>

</details>

<details>
<summary>Как защитить route через feature toggle?</summary><br>
<table><tr><td>

**Короткий ответ**

Функциональный CanMatchFn не даст Router выбрать route с выключенной фичей:

**Полный ответ**

Функциональный `CanMatchFn` определяет, подходит ли конкретная запись маршрута. Если guard возвращает `false`, Router
продолжает искать совпадение, поэтому можно оставить две версии checkout на одном URL. Сначала должна стоять условная
запись:

```ts
import {inject} from '@angular/core';
import {CanMatchFn, Routes} from '@angular/router';

export const newCheckoutGuard: CanMatchFn = () =>
    inject(FeatureFlagsService).isEnabled('newCheckout');

export const routes: Routes = [
    {
        path: 'checkout',
        canMatch: [newCheckoutGuard],
        loadComponent: () => import('./new-checkout').then((m) => m.NewCheckout),
    },
    {
        path: 'checkout',
        loadComponent: () => import('./old-checkout').then((m) => m.OldCheckout),
    },
];
```

В отличие от `canActivate`, отказ `canMatch` не отменяет всю навигацию, если найден другой подходящий маршрут. Если
альтернативы нет, Router перейдет к следующим записям, в том числе wildcard. Guard проверяется при распознавании
маршрута, а изменение signal само по себе не перезапускает текущую навигацию и не заменяет уже открытый компонент.

До первого прямого перехода на `/checkout` конфигурация должна быть известна либо guard должен дождаться конечного
результата. Тестируем переход с выключенным флагом (старый компонент), с включенным (новый) и изменение флага между
переходами. При `PreloadAllModules` код новой версии может быть уже загружен даже при отказе guard; это не активация
маршрута и не авторизация.

[Документация Angular: CanMatch](https://angular.dev/guide/routing/route-guards#canmatch).

</td></tr></table>

</details>

### Управление состоянием

<details>
<summary>Что такое управление состоянием приложения?</summary><br>
<table><tr><td>

**Короткий ответ**

Управление состоянием — правила хранения, чтения и изменения данных, от которых зависит UI.

**Полный ответ**

Управление состоянием — правила хранения, чтения и изменения данных, от которых зависит UI.

Состояние бывает:

- локальным состоянием компонента;
- состоянием feature;
- серверным состоянием и кешем;
- глобальным состоянием пользователя, настроек или сессии;
- состоянием URL и форм.

Для локального синхронного состояния подходят `signal()` и `computed()`. Общее состояние можно инкапсулировать в
сервисе. RxJS подходит для сложных асинхронных потоков. NgRx оправдан, когда нужны строгий однонаправленный data flow,
effects, devtools, event history и единые правила большой команды.

Хорошее хранилище имеет узкий readonly API, чистые преобразования, явные loading/error/empty states и не дублирует
данные, которые можно вычислить.

</td></tr></table>

</details>

<details>
<summary>Когда достаточно component state?</summary><br>
<table><tr><td>

**Короткий ответ**

Когда состояние принадлежит одному component subtree: open/closed, выбранная вкладка, черновик формы. Оно легко
уничтожается вместе с UI и не создает глобальных зависимостей. При необходимости state можно поднять к ближайшему общему
владельцу.

**Полный ответ**

Состояние должно жить у ближайшего владельца, который определяет его значение. Например, компонент фильтра хранит
раскрытие панели в signal; дочерний компонент получает значение через input и сообщает об изменениях через output. При
удалении родительского компонента исчезает и локальное состояние.

Если фильтр должен переживать переход на другую страницу или восстанавливаться по ссылке, источником истины может быть
URL, а не signal компонента. Если два соседних компонента меняют одно значение, поднимите его к общему родителю.
Копирование одного значения в несколько signals приводит к необходимости синхронизировать копии.

</td></tr></table>

</details>

<details>
<summary>Когда достаточно сервиса с signal?</summary><br>
<table><tr><td>

**Короткий ответ**

Для синхронного feature state с несколькими consumers и понятными methods обновления. Сервис владеет writable signals и
наружу отдает readonly state/computed values. Scope provider определяет lifetime.

**Полный ответ**

Компоненты одного раздела могут использовать общий экземпляр сервиса, зарегистрированный через
`providers: [SelectionStore]` у их родительского компонента. Каждый экземпляр родителя тогда получает собственное
состояние. Регистрация через `providedIn: 'root'` обычно разделяет экземпляр между всеми потребителями приложения,
поэтому она не подходит для независимых экземпляров одного редактора.

Сервис может ограничить запись через команды:

```ts
import {computed, Injectable, signal} from '@angular/core';

@Injectable()
export class SelectionStore {
    private readonly selected = signal<ReadonlySet<string>>(new Set());

    public readonly count = computed(() => this.selected().size);

    public select(id: string): void {
        this.selected.update((previous) => new Set([...previous, id]));
    }
}
```

Компоненты получают производное значение, а сервис контролирует изменение коллекции. Одного `asReadonly()` недостаточно
для защиты от глубокой мутации: он скрывает методы записи signal, но не делает объект неизменяемым. Создание новой
коллекции также позволяет signal обнаружить изменение по ссылке.

![Общее и изолированное состояние двух редакторов](assets/feature-state-ownership.png)

</td></tr></table>

</details>

<details>
<summary>Когда signal в сервисе перестает быть достаточным?</summary><br>
<table><tr><td>

**Короткий ответ**

Сервис с signal хорош, пока state небольшой, ownership понятен, а transitions легко держать в нескольких methods.
Проблемы начинаются, когда появляются:

**Полный ответ**

Размер списка или число signals сами по себе не повод менять хранилище. Проблема появляется, когда становится трудно
объяснить, кто и почему изменил значение, или воспроизвести переход из одного состояния в другое.

Например, редактируем заказ, а цена может одновременно измениться после ответа сервера, получения WebSocket-события и
ручной правки. Прямые `set()` из трех компонентов позволяют затереть более новую версию. Можно начать с команд сервиса и
единого правила сравнения ревизий. Если таких независимых сценариев много, формализуйте переходы и наблюдаемые события.

[NgRx SignalStore](https://ngrx.io/guide/signals/signal-store) помогает организовать state, вычисления и команды;
classic NgRx Store добавляет поток actions и централизованные reducers/selectors. Ни одна библиотека сама не определяет
правило конфликта версий или политику синхронизации с сервером.

Критерий перехода: существующие инварианты тяжело проверить единым тестом, а новая структура позволит зафиксировать
правила и воспроизводить ошибки. Если сложность связана только с одним асинхронным процессом, сначала проверьте
возможность вынести его в отдельный RxJS-поток, не меняя способ хранения состояния.

</td></tr></table>

</details>

<details>
<summary>Когда использовать RxJS store service?</summary><br>
<table><tr><td>

**Короткий ответ**

Когда состояние строится из HTTP, WebSocket, cancellation, debounce и нескольких async streams. RxJS хорошо выражает
время, конкуренцию и backpressure. Следует избегать ручных nested subscriptions и скрытого mutable state.

**Полный ответ**

Если результат зависит не только от текущего значения, но и от порядка событий, RxJS позволяет описать политику
конкуренции явно. Например, поиск по тексту использует `switchMap` для подписки на новый запрос вместо предыдущего, а
последовательная отправка изменений может использовать `concatMap`. Для защиты от повторного нажатия кнопки сохранения
подходит `exhaustMap`, если новые нажатия нужно игнорировать до завершения операции.

Отписка от запроса не гарантирует отмену серверной записи. Поэтому отменять незавершенный POST по каждому новому нажатию
без учета серверного контракта опасно. Ошибку отдельного запроса лучше обработать внутри потока операции, иначе ошибка
может завершить поток команд целиком. В тесте полезно воспроизвести два быстрых события и проверить, какой результат
будет опубликован.

</td></tr></table>

</details>

<details>
<summary>Что такое facade pattern в Angular state management?</summary><br>
<table><tr><td>

**Короткий ответ**

Facade предоставляет компонентам узкий API чтения состояния и выполнения use cases, скрывая store/RxJS/HTTP details. Это
уменьшает связанность UI с выбранной библиотекой. Facade не должна становиться механическим proxy без domain value.

**Полный ответ**

Например, экран корзины читает `items`, `total` и `pending`, вызывает `removeItem(id)` и `checkout()`. Facade
координирует эти операции и сохраняет детали хранения состояния внутри feature: компоненту не приходится знать,
использует ли реализация signals, RxJS или store.

Проверяйте facade отдельно от шаблона: когда удаление товара завершается ошибкой, публичное состояние должно отразить
ошибку и не потерять товар навсегда. Не нужно проксировать каждый метод HTTP-клиента: публичная команда должна описывать
сценарий приложения, а не структуру транспорта. Если никакого поведения между компонентом и сервисом нет, дополнительный
слой только усложняет навигацию по коду.

</td></tr></table>

</details>

<details>
<summary>Разница между smart и presentational компонентом?</summary><br>
<table><tr><td>

**Короткий ответ**

Smart component координирует use case: читает route, вызывает facade/API, управляет loading/error state и передает
готовые данные вниз. Presentational component получает inputs, отправляет outputs и отвечает за rendering и локальное UI
поведение.

**Полный ответ**

Компонент страницы обычно знает контекст сценария: route id, загрузку данных, ошибку и право редактирования. Компонент
карточки знает только то, что нужно для отображения и пользовательского действия.

```ts
@Component({
    selector: 'user-card',
    template: `
        <span>{{ user().name }}</span>
        <button (click)="edit.emit(user().id)">Edit</button>
    `,
})
export class UserCard {
    readonly user = input.required<User>();
    readonly edit = output<string>();
}
```

Страница подписывает действие `(edit)="facade.openEditor($event)"`, а карточка не знает, откроется ли диалог или
произойдет навигация. Карточку можно тестировать через входное значение и нажатие кнопки без Router и HttpClient.
Отдельный тест страницы проверяет принятое решение (например, открывает редактор с нужным id).

![Разделение сценария страницы и отображения карточки](assets/container-presentational-boundary.png)

Presentational component не обязан быть полностью stateless: раскрытие подсказки, фокус и локальное состояние
взаимодействия допустимы. Избегайте бизнес-сценариев, которые зависят от родительской страницы, и не делите компонент,
если независимого контракта между частями пока нет.

</td></tr></table>

</details>

<details>
<summary>В чем отличие между NGRX, NGXS, Akita и какую проблему они решают?</summary><br>
<table><tr><td>

**Короткий ответ**

Все эти решения помогают организовать общее состояние и предсказуемые изменения, но используют разные модели.

**Полный ответ**

Все эти решения помогают организовать общее состояние и предсказуемые изменения, но используют разные модели.

- **NgRx** следует Redux-подходу: actions, reducers, selectors, effects. Самый строгий и многословный вариант, с сильной
  экосистемой и devtools.
- **NGXS** использует классы состояния и decorators, требует меньше шаблонного кода, но сильнее опирается на собственные
  абстракции.
- **Akita** моделирует store/query/service и удобна для entity-состояния. Перед выбором нужно проверять актуальность
  поддержки и совместимость с версией Angular.

State manager не нужен автоматически. Для небольшого приложения signals и сервисов часто достаточно. Библиотека
оправдана, когда сложность координации, отладки и единообразия выше стоимости новой зависимости и дополнительного кода.

</td></tr></table>

</details>

<details>
<summary>Когда в Angular действительно нужен NgRx/store?</summary><br>
<table><tr><td>

**Короткий ответ**

NgRx/store оправдан, когда приложение имеет сложное общее состояние, много независимых writers, эффекты, optimistic
updates, rollback, audit/debug history или несколько команд, которым нужны одинаковые правила изменений.

**Полный ответ**

[NgRx Store](https://ngrx.io/guide/store/why) полезен, когда сложное общее состояние меняют несколько независимых
сценариев, а изменения нужно объяснять и воспроизводить. Стоимость применения: действия, reducers, selectors, effects,
настройка и правила команды.

Представим список заказов, который меняет оператор и обновляет WebSocket. После Save UI сразу показывает новое значение,
reducer сохраняет номер операции, effect отправляет запрос. Ответ сервера должен применяться только к соответствующей
операции: иначе поздняя ошибка первого запроса откатит уже подтвержденную вторую правку. События `saveRequested`,
`saveSucceeded`, `saveFailed` помогают тестировать это правило отдельно от UI.

Reducers выполняют чистые переходы, а [effects](https://ngrx.io/guide/effects) взаимодействуют с HTTP и WebSocket.
Selectors вычисляют представление из одного состояния без обратной записи. DevTools показывает последовательность
actions, но не делает серверные операции обратимыми и не является полноценным аудиторским журналом; для rollback и
идемпотентности все равно нужны прикладные правила и серверный контракт.

Для одной формы или страницы с загрузкой данных часто достаточно signal или сервиса. Оценивать стоит число независимых
сценариев записи, требования к восстановлению состояния и стоимость отладки, а не количество компонентов.

</td></tr></table>

</details>

<details>
<summary>Как не превратить сервис состояния в god object?</summary><br>
<table><tr><td>

**Короткий ответ**

Разделять state по feature/domain ownership, держать commands узкими и выносить data access отдельно. Не смешивать
несвязанные формы, router, HTTP и analytics в одном singleton. Public API должен быть меньше внутренней реализации.

**Полный ответ**

Например, каталог и корзина имеют разные источники данных и команды. Каталог отвечает за запрос и фильтрацию товаров,
корзина — за выбранные позиции и итоговую стоимость. Координация оформления заказа может находиться в отдельном use
case, который обращается к обоим сервисам через публичные методы.

Признак неудачной границы — изменение фильтра каталога требует сбрасывать часть глобального состояния корзины или меняет
порядок вызовов несвязанных методов. Разделяйте владельцев по инвариантам, а не по числу файлов: если две величины
обязаны изменяться атомарно, их часто лучше хранить вместе. Не дублируйте общие данные в двух writable signals;
вычисляйте зависимые значения через `computed`.

</td></tr></table>

</details>

<details>
<summary>Как спроектировать слои Angular feature при использовании Signals?</summary><br>
<table><tr><td>

**Короткий ответ**

Практичная схема:

**Полный ответ**

Практичная схема:

- route/container component связывает URL, permissions и feature lifecycle;
- facade или feature store владеет writable signals и commands;
- API service знает backend DTO и transport details;
- mapper переводит DTO в view/domain model;
- presentational components получают readonly data и events.

Важно не отдавать наружу writable signal без необходимости. Публичный API feature должен выражать намерения:
`selectUser(id)`, `saveDraft()`, `resetFilters()`, а не позволять любому consumer менять внутренние поля напрямую.

</td></tr></table>

</details>

<details>
<summary>Как мигрировать Angular feature с @Input/@Output и RxJS к Signals без переписывания всего сразу?</summary><br>
<table><tr><td>

**Короткий ответ**

Миграцию делают по границам, а не большим взрывом:

**Полный ответ**

Миграцию делают по границам, а не большим взрывом:

1. Оставить публичный contract компонента стабильным.
2. Перевести локальное синхронное состояние на `signal()` и `computed()`.
3. На границе Observable использовать `toSignal()` или оставить `async` pipe, если stream уже хорошо выражает async
   flow.
4. Новые inputs можно делать через `input()` там, где это не ломает consumers.
5. Удалять RxJS только там, где stream был заменой обычному synchronous state.

Главный критерий: код стал проще читать и тестировать. Если есть cancellation, debounce, WebSocket или сложная
конкуренция, RxJS может остаться правильным инструментом.

</td></tr></table>

</details>

<details>
<summary>Какие анти-паттерны Signals часто встречаются в Angular?</summary><br>
<table><tr><td>

**Короткий ответ**

Частые ошибки:

**Полный ответ**

Частые ошибки:

- писать side effects внутри `computed()`;
- мутировать объект или массив внутри signal in place;
- отдавать writable signal всем consumers;
- заменять RxJS signals там, где нужна отмена, backpressure или сложная async composition;
- делать один глобальный signal-store для несвязанных features;
- использовать `effect()` как скрытый orchestration layer вместо явных commands.

Хороший signal-код имеет чистые `computed()`, узкие commands, readonly public state и понятные границы ownership.

</td></tr></table>

</details>

### Security

<details>
<summary>Что такое OWASP?</summary><br>
<table><tr><td>

**Короткий ответ**

OWASP - открытое сообщество и набор практических материалов по безопасности приложений. Frontend-разработчику полезны
OWASP Top 10, ASVS и Cheat Sheet Series.

**Полный ответ**

OWASP - открытое сообщество и набор практических материалов по безопасности приложений. Frontend-разработчику полезны
OWASP Top 10, ASVS и Cheat Sheet Series.

Это не scanner и не готовая сертификация, а база рисков, требований и рекомендаций:

- [Top 10](https://owasp.org/www-project-top-ten/) помогает выбрать приоритетные риски.
- [ASVS](https://asvs.owasp.org/) задает проверяемые требования к приложению.
- [Cheat Sheet Series](https://cheatsheetseries.owasp.org/) предлагает способы реализации конкретных защитных мер.

Например, для страницы профиля скрытие кнопки редактирования проверяется как UX, а право изменить профиль проверяется на
сервере при каждом запросе. Проверка должна включать и отрицательный сценарий: пользователь без права получает отказ,
данные не изменяются. Один успешный SAST-отчет не подтверждает выполнение всех требований ASVS.

</td></tr></table>

</details>

<details>
<summary>Что такое XSS и как Angular защищает от XSS?</summary><br>
<table><tr><td>

**Короткий ответ**

XSS, или Cross-Site Scripting, - атака, при которой злоумышленник добивается выполнения своего JavaScript в контексте
чужого сайта. Если такой код запустился, он выполняется как код этого сайта: может читать данные страницы, вызывать API
от имени пользователя и использовать обычные browser-возможности текущего origin.

**Полный ответ**

XSS, или Cross-Site Scripting, - атака, при которой злоумышленник добивается выполнения своего JavaScript в контексте
чужого сайта. Если такой код запустился, он выполняется как код этого сайта: может читать данные страницы, вызывать API
от имени пользователя и использовать обычные browser-возможности текущего origin.

Ожидаемый ответ на собеседовании: XSS возникает, когда пользовательская строка попадает в HTML/JavaScript context как
код, а не как данные. Самый простой пример без Angular - ручная вставка строки через `innerHTML`.

```js
const comment = new URLSearchParams(location.search).get('comment');

document.querySelector('#comments').innerHTML = comment;
```

Если пользователь откроет учебную ссылку:

```text
https://example.com?comment=<img src=x onerror="alert('XSS')">
```

браузер может распарсить значение `comment` как HTML и выполнить inline handler. Проблема не в `URLSearchParams`, а в
том, что значение из URL без проверки стало частью DOM как HTML.

Ожидаемый ответ на вопрос про `innerHTML`: `innerHTML` опасен тем, что парсит строку как HTML-разметку. Поэтому
пользовательская строка может превратиться в элемент, attribute, URL, inline handler или другой исполняемый browser
context. Даже если `<script>` в конкретном месте не выполнится, остаются другие опасные HTML-конструкции, поэтому нельзя
считать `innerHTML` безопасным для пользовательского ввода.

Безопаснее использовать `textContent`, когда нужно показать именно текст:

```js
const comment = new URLSearchParams(location.search).get('comment');

document.querySelector('#comments').textContent = comment;
```

Ожидаемый ответ на вопрос про `textContent`: `textContent` вставляет строку как текстовое содержимое node. Символы `<`,
`>`, кавычки и другие специальные символы не становятся HTML-разметкой, поэтому строка остается данными. Экранирование
работает по той же идее: оно не дает пользовательской строке перейти из data context в code context.

Angular по умолчанию защищает самые частые места вывода данных:

- interpolation `{{ value }}` выводит текст, а не HTML. Строка `<script>alert(1)</script>` будет показана как текст и не
  выполнится;
- property binding учитывает security context. Например, `[href]`, `[src]`, `[style]` и `[innerHTML]` проходят разные
  проверки;
- `[innerHTML]` не просто вставляет строку в DOM, а пропускает HTML через Angular sanitization и удаляет опасные части,
  например `script` и inline event handlers;
- Angular sanitization снижает риск, но не превращает произвольный пользовательский HTML в полностью безопасный формат.

Ожидаемый ответ на вопрос про Angular interpolation: `{{ comment }}` безопаснее ручной вставки HTML, потому что Angular
выводит значение как текст и экранирует опасные символы для HTML context.

```html
<div>{{ comment }}</div>
```

Такой binding подходит для комментариев, имен пользователей, заголовков и других обычных строк. Если `comment` равен
`<img src=x onerror="alert('XSS')">`, пользователь увидит текст, а не выполняемый HTML.

Ожидаемый ответ на вопрос про `[innerHTML]`: `[innerHTML]` допустим, когда приложение осознанно показывает
форматированный HTML: например, заранее проверенную статью из CMS, результат trusted markdown-пайплайна или HTML,
прошедший server-side sanitization по allowlist. Даже в этом случае нужно понимать, какие tags и attributes разрешены, и
желательно дополнительно использовать CSP.

```html
<div [innerHTML]="comment"></div>
```

Такой binding опасен, если `comment` - пользовательский ввод, параметр URL, текст из формы, непроверенный ответ внешнего
API или HTML из CMS без строгой очистки. Angular sanitizer удалит часть опасных конструкций, но разработчик все равно
перевел значение из простого text context в HTML context и расширил поверхность атаки.

Опасное место - `DomSanitizer.bypassSecurityTrustHtml`. Этот метод говорит Angular: "я уже проверил это значение, не
санитизируй его". Если туда попала строка от пользователя, CMS, markdown-parser или внешнего API без строгой серверной
очистки, защита Angular фактически отключается.

```ts
import {inject} from '@angular/core';
import {DomSanitizer} from '@angular/platform-browser';

export class ArticleComponent {
    private readonly sanitizer = inject(DomSanitizer);

    // Плохо: нельзя доверять HTML, который пришел от пользователя или внешнего API.
    readonly trustedHtml = this.sanitizer.bypassSecurityTrustHtml(
        this.articleFromApi.html,
    );
}
```

Особенно опасно применять `bypassSecurityTrustHtml` к пользовательскому вводу:

```ts
this.sanitizer.bypassSecurityTrustHtml(comment);
```

Ожидаемый ответ: `bypassSecurityTrustHtml` - не sanitizer, а явное отключение sanitizer для конкретного значения. Его
можно использовать только для HTML, который создан приложением или прошел доверенную очистку до попадания в Angular. Для
комментариев, профилей, query params и HTML из непроверенного источника этот метод применять нельзя.

Ожидаемый ответ на вопрос про обход CSRF: XSS часто опаснее CSRF, потому что XSS-код выполняется уже внутри
`mysite.com`. Для браузера это same-origin JavaScript, а не запрос с чужого сайта. Поэтому такой код может читать
обычные cookie этого домена, получать DOM-данные и отправлять requests с теми же правами, что и легитимный frontend.

Учебный пример:

```js
fetch('/api/change-email', {
    method: 'POST',
    headers: {
        'X-XSRF-TOKEN': getCookie('XSRF-TOKEN'),
        'Content-Type': 'application/json',
    },
    body: JSON.stringify({email: 'attacker@example.com'}),
});
```

Если CSRF-token хранится в обычной cookie, которую должен читать frontend, XSS-код на этом же origin тоже может ее
прочитать и отправить header. `HttpOnly` защищает session cookie от чтения через JavaScript, но не отменяет XSS-риск
полностью: браузер все равно приложит session cookie к same-origin запросу, а вредный код сможет инициировать действие
от имени текущего пользователя. Поэтому CSRF-token, `SameSite` и `HttpOnly` важны, но они не заменяют защиту от XSS.

Backend тоже обязан участвовать в защите:

- валидировать входные данные и не хранить опасный HTML без необходимости;
- санитизировать пользовательский HTML allowlist-подходом, если форматированный HTML действительно нужен;
- экранировать данные при server-side rendering, генерации писем и HTML-страниц;
- отдавать Content Security Policy и по возможности включать Trusted Types;
- не возвращать секреты и долгоживущие токены в доступные JavaScript данные.

</td></tr></table>

</details>

<details>
<summary>Что такое CSRF?</summary><br>
<table><tr><td>

**Короткий ответ**

CSRF, или Cross-Site Request Forgery, - атака, при которой злоумышленник заставляет браузер авторизованного пользователя
отправить запрос на доверенный сайт.

**Полный ответ**

CSRF, или Cross-Site Request Forgery, - атака, при которой злоумышленник заставляет браузер авторизованного пользователя
отправить запрос на доверенный сайт.

Типичный сценарий:

1. Пользователь залогинен на `mysite.com`, а сессия хранится в cookie.
2. В этой же browser-сессии он открывает `bad-site.com`.
3. Плохой сайт не может прочитать cookie `mysite.com`: browser same-origin policy это запрещает.
4. Но плохой сайт может инициировать запрос на `https://mysite.com/api/transfer`.
5. Браузер автоматически приложит подходящие cookie `mysite.com` к запросу на `mysite.com`.

Если backend проверяет только наличие session cookie и не проверяет CSRF-token, `Origin`/`Referer` или `SameSite`,
запрос может выглядеть как действие настоящего пользователя.

CORS не является полноценной CSRF-защитой. CORS в первую очередь ограничивает чтение ответа JavaScript-кодом из другого
origin. Он не гарантирует, что state-changing request вообще не уйдет на сервер. Кроме того, простые requests могут быть
отправлены без preflight, а HTML-формы исторически умеют отправлять cross-site POST. Поэтому backend должен отдельно
защищать операции изменения состояния.

</td></tr></table>

</details>

<details>
<summary>Когда создается CSRF-token?</summary><br>
<table><tr><td>

**Короткий ответ**

CSRF-token создает backend. Обычно token появляется в один из моментов:

**Полный ответ**

CSRF-token создает backend. Обычно token появляется в один из моментов:

- при первом открытии сайта, когда сервер создает anonymous/session context;
- при логине, вместе с пользовательской сессией;
- через отдельный endpoint, например `GET /api/csrf`, если SPA сначала должна получить token перед mutating requests.

Token должен быть случайным, достаточно длинным и непредсказуемым. Обычно он привязан к server-side session или к
подписанному session context. Нельзя использовать захардкоженную строку вроде `csrf-token`, потому что злоумышленник
сможет отправить такой же header.

Пример идеи на backend:

```ts
app.get('/api/csrf', (request, response) => {
    const token = crypto.randomUUID();

    request.session.csrfToken = token;
    response.cookie('XSRF-TOKEN', token, {
        sameSite: 'lax',
        secure: true,
    });
    response.sendStatus(204);
});
```

В реальном приложении лучше использовать проверенную CSRF-библиотеку или framework middleware, потому что там уже учтены
rotation, session lifecycle и edge cases.

</td></tr></table>

</details>

<details>
<summary>Как CSRF-защита выглядит в Angular?</summary><br>
<table><tr><td>

**Короткий ответ**

Angular HttpClient умеет читать CSRF-token из cookie и отправлять его в отдельном header. В standalone-конфигурации это
настраивается через provideHttpClient и withXsrfConfiguration.

**Полный ответ**

Angular `HttpClient` умеет читать CSRF-token из cookie и отправлять его в отдельном header. В standalone-конфигурации
это настраивается через `provideHttpClient` и `withXsrfConfiguration`.

```ts
import {provideHttpClient, withXsrfConfiguration} from '@angular/common/http';

export const appConfig = {
    providers: [
        provideHttpClient(
            withXsrfConfiguration({
                cookieName: 'XSRF-TOKEN',
                headerName: 'X-XSRF-TOKEN',
            }),
        ),
    ],
};
```

При такой схеме:

- сервер выставляет cookie `XSRF-TOKEN`;
- Angular читает значение cookie;
- Angular добавляет header `X-XSRF-TOKEN` к mutating HTTP-запросам, для которых работает его XSRF-механизм;
- сервер сравнивает header с ожидаемым token и отклоняет запрос, если token отсутствует или не совпадает.

Важно: Angular не генерирует CSRF-token и не решает, валиден ли он. Он только переносит значение из cookie в header.
Генерация, привязка к сессии, срок жизни и проверка token - ответственность backend.

</td></tr></table>

</details>

<details>
<summary>Что такое CSP?</summary><br>
<table><tr><td>

**Короткий ответ**

CSP, или Content Security Policy, - HTTP header, который сообщает браузеру, откуда можно загружать scripts, styles,
images, fonts, frames и другие ресурсы. CSP снижает риск XSS: даже если в HTML попал вредоносный fragment, строгая
policy может запретить inline script или загрузку script с неизвестного домена.

**Полный ответ**

CSP, или Content Security Policy, - HTTP header, который сообщает браузеру, откуда можно загружать scripts, styles,
images, fonts, frames и другие ресурсы. CSP снижает риск XSS: даже если в HTML попал вредоносный fragment, строгая
policy может запретить inline script или загрузку script с неизвестного домена.

Минимальный пример:

```http
Content-Security-Policy: default-src 'self'; script-src 'self'
```

На практике policy часто шире: добавляют `style-src`, `img-src`, `connect-src`, `frame-ancestors`, reporting и nonce для
разрешенных inline scripts. CSP не заменяет escaping, sanitization и backend validation, но добавляет важный защитный
слой.

Для внедрения новой политики можно сначала использовать `Content-Security-Policy-Report-Only`: браузер сообщает о
нарушениях, но не блокирует ресурсы. Проверьте загрузку приложения и отчеты о нарушениях, затем включите блокирующий
заголовок. Нельзя считать режим Report-Only действующей защитой.

При использовании nonce сервер генерирует случайное значение для каждого ответа, добавляет его в политику и передает
Angular через `ngCspNonce` или `CSP_NONCE` для создаваемых стилей. Общий кэш HTML с одним постоянным nonce нарушает эту
модель; стратегию генерации и кэширования нужно согласовать с сервером.

</td></tr></table>

</details>

<details>
<summary>Как использовать Json Web Tokens для аутентификации при разработке на Angular?</summary><br>
<table><tr><td>

**Короткий ответ**

После входа сервер выдает access token, а клиент прикладывает его к API-запросам:

**Полный ответ**

После входа сервер выдает access token, а клиент прикладывает его к API-запросам:

```ts
export const authInterceptor: HttpInterceptorFn = (request, next) => {
    const token = inject(AuthService).accessToken();

    return next(
        token && request.url.startsWith('/api/')
            ? request.clone({setHeaders: {Authorization: `Bearer ${token}`}})
            : request,
    );
};
```

JWT состоит из header, payload и signature. Payload кодируется, но не шифруется, поэтому туда нельзя помещать секреты.

Практическая схема:

- короткоживущий access token хранится в памяти;
- refresh token безопаснее хранить в `HttpOnly`, `Secure`, `SameSite` cookie;
- refresh выполняется централизованно, с защитой от нескольких параллельных refresh-запросов;
- logout очищает сессию на сервере и локальное состояние;
- авторизацию всегда проверяет backend.

Пример намеренно ограничен относительным путем `/api/` того же origin. На внешние URL и запросы к CDN токен уходить не
должен. Для отдельного API-origin сравнивайте разобранный URL с заранее известным origin, а не с произвольным строковым
префиксом домена. Добавьте тест, который подтверждает отсутствие Authorization у внешнего запроса.

Route guard улучшает UX, но не является границей безопасности. Хранение долгоживущего токена в `localStorage` повышает
последствия XSS.

</td></tr></table>

</details>

<details>
<summary>Чем cookie, HttpOnly cookie и LocalStorage отличаются с точки зрения безопасности?</summary><br>
<table><tr><td>

**Короткий ответ**

localStorage доступен JavaScript-коду страницы. Это удобно для простого persistence, но опасно для секретов: при XSS
вредоносный script сможет прочитать token и отправить его злоумышленнику.

**Полный ответ**

`localStorage` доступен JavaScript-коду страницы. Это удобно для простого persistence, но опасно для секретов: при XSS
вредоносный script сможет прочитать token и отправить его злоумышленнику.

Обычная cookie доступна JavaScript через `document.cookie` в рамках своего domain/path и автоматически прикладывается
браузером к подходящим HTTP-запросам. Автоматическая отправка полезна для session cookies, но создает CSRF-риск, если
нет `SameSite` и anti-CSRF token.

`HttpOnly` cookie недоступна через `document.cookie`, поэтому XSS не может напрямую прочитать ее значение. Но браузер
все равно автоматически отправляет такую cookie на подходящий domain. Поэтому `HttpOnly` снижает риск кражи token через
XSS, но не отменяет CSRF-защиту.

CSRF-token cookie часто делают не `HttpOnly`, потому что Angular должен прочитать ее и отправить значение в
`X-XSRF-TOKEN`. При этом session cookie, например refresh token, наоборот обычно должна быть `HttpOnly`, `Secure` и
`SameSite`.

</td></tr></table>

</details>

<details>
<summary>Что такое authorization check на backend?</summary><br>
<table><tr><td>

**Короткий ответ**

Authorization check - серверная проверка, имеет ли текущий пользователь право выполнить действие или прочитать ресурс.
Frontend guards, скрытые кнопки и disabled controls улучшают UX, но не являются защитой: пользователь может вызвать API
напрямую через browser devtools, curl или измененный frontend.

**Полный ответ**

Authorization check - серверная проверка, имеет ли текущий пользователь право выполнить действие или прочитать ресурс.
Frontend guards, скрытые кнопки и disabled controls улучшают UX, но не являются защитой: пользователь может вызвать API
напрямую через browser devtools, curl или измененный frontend.

Backend обязан проверять права на каждый чувствительный endpoint. Классический пример IDOR:

```http
GET /api/users/123
```

Если пользователь с id `456` меняет URL на `/api/users/123`, сервер не должен возвращать чужой профиль только потому,
что request содержит валидную session cookie или JWT. Нужно проверить не только "кто пользователь", но и "имеет ли он
доступ именно к этому ресурсу".

```ts
app.get('/api/users/:id', requireAuth, async (request, response) => {
    const requestedUserId = request.params.id;

    if (request.user.id !== requestedUserId && !request.user.roles.includes('admin')) {
        response.sendStatus(403);
        return;
    }

    response.json(await usersService.findPublicProfile(requestedUserId));
});
```

</td></tr></table>

</details>

<details>
<summary>Почему CORS не является authentication и authorization?</summary><br>
<table><tr><td>

**Короткий ответ**

CORS, или Cross-Origin Resource Sharing, - browser mechanism, который определяет, может ли JavaScript с одного origin
прочитать ответ от другого origin. Сервер управляет этим через Access-Control-Allow-Origin,
Access-Control-Allow-Methods, Access-Control-Allow-Headers и связанные headers.

**Полный ответ**

CORS, или Cross-Origin Resource Sharing, - browser mechanism, который определяет, может ли JavaScript с одного origin
прочитать ответ от другого origin. Сервер управляет этим через `Access-Control-Allow-Origin`,
`Access-Control-Allow-Methods`, `Access-Control-Allow-Headers` и связанные headers.

Главная мысль: CORS ограничивает чтение ответа браузером, а не заменяет authentication и authorization. Если endpoint
доступен без проверки прав, правильные CORS headers его не спасут. Если пользователь авторизован cookie, browser может
отправить запрос на нужный domain, поэтому для mutating операций все равно нужна CSRF-защита.

`origin: '*'` опасен для приватного API, потому что разрешает любому сайту читать ответы, если browser request проходит
остальные условия. Для API с пользовательскими данными нужно явно перечислять доверенные origins и аккуратно работать с
credentials.

```ts
app.enableCors({
    origin: ['https://app.example.com'],
    credentials: true,
});
```

</td></tr></table>

</details>

<details>
<summary>Что такое SQL Injection?</summary><br>
<table><tr><td>

**Короткий ответ**

SQL Injection - атака, при которой пользовательский ввод становится частью SQL-команды. Проблема возникает, когда запрос
собирают строкой:

**Полный ответ**

SQL Injection - атака, при которой пользовательский ввод становится частью SQL-команды. Проблема возникает, когда запрос
собирают строкой:

```ts
const user = await db.query(`SELECT * FROM users WHERE email = '${email}'`);
```

Если `email` содержит SQL-фрагмент, он может изменить смысл запроса. Вместо конкатенации нужно использовать
parameterized queries или ORM API, которые передают значения отдельно от SQL-кода.

```ts
const user = await db.query('SELECT * FROM users WHERE email = $1', [email]);
```

В ORM безопаснее использовать методы, где значения остаются данными:

```ts
const user = await prisma.user.findUnique({
    where: {email},
});
```

В TypeORM тот же принцип:

```ts
const user = await userRepository.findOneBy({email});
```

Raw SQL в ORM все равно требует параметров. Нельзя считать ORM автоматической защитой, если разработчик вручную
склеивает SQL-строку.

</td></tr></table>

</details>

<details>
<summary>Какие меры защиты должен знать frontend-разработчик?</summary><br>
<table><tr><td>

**Короткий ответ**

Frontend-разработчику важно понимать, где заканчивается клиентская ответственность и начинается обязательная серверная
проверка. Клиентская validation нужна для UX, но доверять можно только backend validation.

**Полный ответ**

Frontend-разработчику важно понимать, где заканчивается клиентская ответственность и начинается обязательная серверная
проверка. Клиентская validation нужна для UX, но доверять можно только backend validation.

Базовый набор backend-защит:

- validation и normalization входных данных на server side;
- rate limiting для login, password reset, expensive endpoints и публичных forms;
- password hashing через `bcrypt` или `argon2`, а не хранение паролей в открытом виде;
- HTTPS для всего production-трафика;
- secure cookie flags: `Secure`, `SameSite`, `HttpOnly` для session/refresh cookies;
- CSRF-защита для cookie-based authentication;
- authorization checks на каждый чувствительный endpoint;
- file upload validation: MIME/type sniffing, ограничения размера, allowlist extensions, antivirus/scan pipeline при
  необходимости, хранение uploads вне исполняемого web-root;
- обновление зависимостей и проверка supply-chain рисков;
- отсутствие secrets в frontend bundle, logs, URL и error messages.

Безопасность является общей ответственностью frontend, backend и инфраструктуры.

</td></tr></table>

</details>

### Performance

<details>
<summary>Что такое initial bundle и как уменьшить bundle size?</summary><br>
<table><tr><td>

**Короткий ответ**

Initial bundle — JavaScript/CSS, необходимые для первой загрузки route.

**Полный ответ**

Initial bundle включает стартовые JS/CSS и зависимости, которые компоновщик обязан подключить вместе с ними. Это не
сумма всех файлов из `dist`: файл ленивого маршрута может находиться в каталоге сборки, но не загружаться при старте.

Например, график для страницы отчетов не нужен на экране входа. Уберите его из импортов стартового компонента и
загрузите страницу через `loadComponent`. Если график нужен только после действия на текущей странице, рассмотрите
`@defer`. Если общий сервис или шаблон по-прежнему импортирует график статически, одного динамического импорта
недостаточно: проверьте граф зависимостей.

Зафиксируйте допустимый размер начальных файлов в production-конфигурации `angular.json`:

```json
{
    "budgets": [
        {
            "type": "initial",
            "maximumWarning": "500kb",
            "maximumError": "750kb"
        }
    ]
}
```

Это пример порогов, а не универсальная рекомендация. Бюджет `initial` относится к начальной сборке, а не к сумме
запросов реального перехода по каждому URL. При открытии ленивого маршрута напрямую браузеру понадобится и его код.
Отдельно измеряйте передаваемые gzip/Brotli-байты, время разбора и исполнения на целевом устройстве. См.
[конфигурацию Angular CLI](https://angular.dev/reference/configs/workspace-config#size-budgets).

</td></tr></table>

</details>

<details>
<summary>Как анализировать Angular bundle?</summary><br>
<table><tr><td>

**Короткий ответ**

Используют:

**Полный ответ**

Сначала соберите ту же production-конфигурацию, которую вы поставляете пользователю:

```bash
ng build --configuration production --stats-json
```

Современный builder `@angular/build:application` использует esbuild. В статистике сопоставьте файлы входных модулей с
выходными chunks и вкладом каждого модуля в их размер. Для webpack-сборки используйте совместимый с ней анализатор, не
интерпретируйте webpack stats как esbuild metafile.

Допустим, в приложении вырос начальный пакет. Найдите тяжелый модуль в stats, проверьте цепочку статических импортов до
стартового entry point и соберите снова после изменения. Наблюдайте отдельно начальные файлы и динамические chunks:
перенос кода в другой файл сам по себе не доказывает, что браузер перестал загружать его сразу.

Затем запишите холодную загрузку и первый переход на ленивый маршрут в браузере. Network показывает фактически
переданные файлы, Coverage — код, не выполненный в данном сценарии, а Performance — разбор и исполнение. Низкое покрытие
при одном открытом экране не доказывает, что код можно удалить: он может понадобиться при последующем взаимодействии.
Сравнивайте одинаковую конфигурацию, сеть и сценарий. См. [ng build](https://angular.dev/cli/build) и
[формат metafile esbuild](https://esbuild.github.io/api/#metafile).

</td></tr></table>

</details>

<details>
<summary>Как уменьшать размер frontend assets в Angular?</summary><br>
<table><tr><td>

**Короткий ответ**

Основные способы: lazy routes, @defer, tree shaking, удаление неиспользуемых dependencies, аккуратные standalone
imports, image optimization, font subsetting, compression и перенос необязательных scripts из startup path. Изменение
нужно измерять до и после, потому что новый chunk или library могут ухудшить не только bundle size, но и parse/execute
time.

**Полный ответ**

Разложите размер по источникам: начальный JavaScript, отложенные chunks, CSS, изображения и шрифты. Команда
`ng build --configuration production --stats-json` дает статистику сборки, а budgets в `angular.json` позволяют
отклонить сборку при выходе за выбранный предел.

Например, тяжелый редактор, который нужен только на отдельном маршруте, загрузите через `loadComponent`. Если редактор
импортирован в общий startup-код, разделение маршрута не избавит от его загрузки. Удалите лишние импорты и повторно
сравните начальные файлы и сетевые запросы.

Сжатие Brotli уменьшает передаваемые байты, но не стоимость разбора распакованного JavaScript. Измеряйте размер, время
загрузки и исполнение на устройстве с ограниченными ресурсами. См.
[сборку Angular](https://angular.dev/tools/cli/build).

</td></tr></table>

</details>

<details>
<summary>Как lazy loading влияет на performance Angular-приложения?</summary><br>
<table><tr><td>

**Короткий ответ**

Lazy routes и @defer уменьшают initial bundle, parse/compile time и работу на startup path. Цена — дополнительные
chunks, network latency при первом переходе и необходимость хороших loading/error states. Хороший результат проверяют по
LCP, INP, route transition timing и production bundle stats, а не только по числу файлов.

**Полный ответ**

При `loadComponent` Angular загружает код компонента по динамическому импорту при переходе на маршрут. `@defer`
позволяет отложить часть шаблона, например график ниже видимой области. Зависимость, которая нужна и вне блока, может
остаться в начальном пакете.

Для графика используйте триггер видимости и placeholder фиксированной высоты. Пользователь сразу увидит остальную
страницу; при входе графика в область просмотра загрузится его код. Prefetch позволяет перенести сетевой запрос на более
ранний момент, не обязательно сразу показывая график.

Не откладывайте основной контент автоматически: при медленной сети дополнительный запрос может увеличить LCP. Сравните
холодную загрузку и первый переход, проверьте состояние ошибки. См.
[отложенные блоки](https://angular.dev/guide/templates/defer).

![Начальный пакет и отложенная загрузка графика](assets/deferred-load-path.png)

</td></tr></table>

</details>

<details>
<summary>Что такое @defer и чем он отличается от lazy route?</summary><br>
<table><tr><td>

**Короткий ответ**

Lazy route откладывает целую route feature до навигации. @defer откладывает dependencies части текущего шаблона и
создает отдельный chunk.

**Полный ответ**

`loadComponent` и `loadChildren` откладывают загрузку компонента или дочерних маршрутов на уровне Router. `@defer`
определяет отдельную часть уже доступного шаблона, которая не нужна при первом отображении.

<!-- prettier-ignore -->
```html
@defer (on interaction; prefetch on idle) {
  <app-heavy-chart />
} @placeholder {
  <button>Показать график</button>
} @loading {
  <p>Загрузка</p>
} @error {
  <p>Ошибка загрузки</p>
}
```

Здесь компилятор Angular генерирует динамический импорт графика. В простое браузера его код может быть загружен заранее
(prefetch), но основной шаблон появится после взаимодействия с кнопкой. Без явного триггера используется `idle`. Есть
также `viewport`, `hover`, `timer`, `immediate` и условие `when`. Когда условие `when` стало истинным, последующее
изменение на `false` не возвращает блок к placeholder.

Непосредственные зависимости блока должны быть standalone. Если тот же компонент используется вне `@defer` в этом файле
или в запросе `ViewChild`, его код загружается eagerly. Зависимости placeholder, loading и error тоже загружаются
заранее. Транзитивные зависимости могут оставаться NgModule-based.

Для проверки соберите два варианта: только график внутри блока и тот же график дополнительно вне блока. Сравните
динамические импорты и наличие кода графика в начальном файле. С помощью `DeferBlockBehavior.Manual` и
`fixture.getDeferBlocks()` можно проверить каждый визуальный статус отдельно; сетевые запросы и момент prefetch
проверяйте браузерным тестом. См. [defer](https://angular.dev/guide/templates/defer) и
[DeferBlockFixture](https://angular.dev/api/core/testing/DeferBlockFixture).

</td></tr></table>

</details>

<details>
<summary>Почему в performance-аудите проверяют <code>sideEffects</code> библиотек?</summary><br>
<table><tr><td>

**Короткий ответ**

sideEffects влияет на то, сможет ли bundler удалить неиспользуемые файлы пакета из production bundle.

**Полный ответ**

`sideEffects` влияет на то, сможет ли bundler удалить неиспользуемые файлы пакета из production bundle.

Если библиотека не публикует ESM, содержит широкий entry point или неправильно описывает side effects, unused code может
остаться в initial bundle. Обратная ошибка тоже опасна: неверное `"sideEffects": false` может удалить global styles,
polyfill или initialization code.

Поэтому в performance-аудите проверяют не только размер dependency, но и ее `package.json`, imports, entry points и
production bundle stats.

</td></tr></table>

</details>

<details>
<summary>Как Angular-приложение может создавать лишние render и change detection cycles?</summary><br>
<table><tr><td>

**Короткий ответ**

Частые причины: частые events без ограничения, timers, подписки без фильтрации, template methods с тяжелой логикой,
изменение global state и обновления сигналов слишком высоко в дереве. В zone-based приложении async tasks могут
провоцировать широкую синхронизацию, а в zoneless код должен явно обновлять реактивные источники.

**Полный ответ**

Сначала разделите два наблюдения: слишком много запусков change detection или слишком дорогая отдельная проверка.
Angular DevTools Profiler показывает циклы и время выполнения компонентов; Chrome Performance помогает увидеть layout,
paint и обработчики браузера. Частая проверка не означает, что весь DOM был перестроен.

В zone-based приложении сторонний график может поставить timer или обработчик mousemove внутри Angular Zone. Если график
перерисовывает себя сам и не меняет Angular-состояние, зарегистрируйте обработчики вне зоны. Когда действительно
меняется выбранная точка, обновите signal или вызовите `markForCheck()`. Не переносите обработчики наружу только ради
оптимизации без доказательства, что нужный UI продолжает реагировать.

Другая причина: вычисление большого списка прямо в шаблонном методе. Если результат зависит от нескольких signals,
используйте `computed()`, чтобы выполнять чистое вычисление при изменении его зависимостей. Стабильный `track item.id`
помогает повторно использовать строки при перестановке, но не делает тяжелое вычисление дешевым.

Для сравнения до и после воспроизведите один и тот же сценарий, например ввод поисковой строки и перестановку списка.
Сравните число и длительность проверок, проверьте, что DOM и состояния загрузки/ошибки обновляются корректно. См.
[Zone pollution](https://angular.dev/best-practices/zone-pollution) и
[Profiler](https://angular.dev/tools/devtools/profiler).

</td></tr></table>

</details>

<details>
<summary>Как оптимизировать большие списки?</summary><br>
<table><tr><td>

**Короткий ответ**

Virtual scroll нужен, когда DOM и rendering, а не загрузка данных, являются bottleneck. Для переменной высоты элементов
он сложнее и требует измерений.

**Полный ответ**

Начните с измерения: загрузка данных, вычисления для строк и количество элементов DOM — разные узкие места. Серверная
пагинация уменьшает объем переданных данных; виртуализация уменьшает только число одновременно созданных представлений.
Стабильный `track item.id` позволяет повторно использовать строки при обновлении или сортировке, но обычный `@for`
по-прежнему создает все строки.

Если задача в том, чтобы показывать тысячи однотипных элементов фиксированной высоты и прокручивать их, используйте CDK
virtual scroll. Например, viewport высотой 320px с `itemSize="32"` показывает десять строк плюс буфер. Подключите
`ScrollingModule` в компоненте, высоту viewport задайте стилями.

<!-- prettier-ignore -->
```html
<cdk-virtual-scroll-viewport itemSize="32" style="height: 320px">
  <div *cdkVirtualFor="let row of rows; trackBy: trackById"
       style="height: 32px">
    {{ row.name }}
  </div>
</cdk-virtual-scroll-viewport>
```

`trackById` возвращает устойчивый идентификатор строки. CDK может переиспользовать представления, поэтому состояние
редактирования и выделения храните по ID вне переиспользуемой строки. Фокус на удаленной из DOM строке и доступность с
клавиатуры проверяйте отдельно. Нельзя задавать фиктивный `itemSize` для сильно различающейся высоты: это приводит к
ошибкам расчета позиций.

Сравните DOM node count и длительность кадров при прокрутке, прокрутите до последнего элемента, измените фильтр и
проверьте, что редактирование и выделение сохранились у нужных ID. Виртуализация не предотвращает передачу всех данных;
для больших удаленных наборов комбинируйте ее с постраничной загрузкой. См.
[CDK Scrolling](https://github.com/angular/components/blob/main/src/cdk/scrolling/scrolling.md).

![Виртуализация строк: окно просмотра, буфер и полный набор данных](assets/virtual-scroll-window.png)

</td></tr></table>

</details>

<details>
<summary>Как virtual scroll помогает большим спискам в Angular?</summary><br>
<table><tr><td>

**Короткий ответ**

Virtual scroll держит в DOM только видимую часть списка и небольшой buffer, поэтому уменьшаются layout, paint, memory
usage и change detection work. Он полезен для сотен или тысяч однотипных строк, но усложняет variable height, focus,
keyboard navigation и screen reader experience. Если bottleneck в API или фильтрации данных, virtual scroll не решит
корневую проблему.

**Полный ответ**

Стратегия с фиксированной высотой строки знает общую высоту списка и вычисляет диапазон индексов по позиции прокрутки.
Например, при 10 000 строках высотой 40 px и окне высотой 400 px видны примерно 10 строк; дополнительные элементы
создаются вокруг окна, чтобы при прокрутке не появлялись пустые участки.

CDK использует `itemSize` и буферы в пикселях. При отличающейся фактической высоте строки расчеты будут неточными.
Представления могут повторно использоваться, поэтому редактируемое состояние лучше хранить по идентификатору записи, а
не только внутри экземпляра строки. Проверьте прокрутку, фокус и сохранение правок после ухода строки за границу окна.
[Документация CDK](https://material.angular.dev/cdk/scrolling/overview).

</td></tr></table>

</details>

<details>
<summary>Как performance budget применяется в Angular-проекте?</summary><br>
<table><tr><td>

**Короткий ответ**

В Angular performance budget обычно включает размер initial bundle, lazy chunks, CSS, LCP, CLS, INP и время до
интерактивности. Angular CLI поддерживает budgets для build artifacts, но этого недостаточно: нужно также измерять Web
Vitals на реальных страницах, следить за lazy routes, standalone imports, third-party dependencies и SSR/hydration
поведением.

**Полный ответ**

В разделе `budgets` конфигурации сборки можно задать пороги для начального набора файлов (`initial`) и стилей отдельного
компонента (`anyComponentStyle`). Пример: предупреждение при 500 kB начальной загрузки, ошибка при 700 kB. Сборка
остановится при превышении порога ошибки, если CI не игнорирует ее результат.

Размер файла не измеряет время взаимодействия. Отдельно проверяйте LCP и INP на типичных устройствах и маршрутах:
небольшой bundle может содержать дорогую синхронную обработку данных. Порог стоит выбирать по измеренному базовому
состоянию продукта и пересматривать после изменений, а не повышать всякий раз, когда сборка падает.

</td></tr></table>

</details>

<details>
<summary>Как искать проблему производительности в Angular-приложении?</summary><br>
<table><tr><td>

**Короткий ответ**

Порядок работы:

**Полный ответ**

Порядок работы:

1. Воспроизвести конкретный медленный сценарий.
2. Измерить Angular DevTools Profiler и Chrome Performance.
3. Определить bottleneck: network, JavaScript, change detection, layout, paint или memory.
4. Исправить наиболее дорогую причину.
5. Повторить измерение на production build и целевом устройстве.

Не следует начинать с `OnPush` или memoization без профиля. Частые причины: большой initial bundle, тяжелые списки,
template methods, layout thrashing и лишние запросы.

</td></tr></table>

</details>

### SSR, hydration и SEO

<details>
<summary>Чем CSR, SSR и SSG отличаются?</summary><br>
<table><tr><td>

**Короткий ответ**

SSR подходит динамическим SEO-страницам, SSG — статичному контенту, CSR — внутренним приложениям без SEO. Angular
поддерживает hybrid route-level render modes.

**Полный ответ**

- CSR рендерит приложение в браузере после загрузки JavaScript.
- SSR генерирует HTML на сервере для каждого запроса.
- SSG/prerender генерирует HTML во время build.

SSR подходит динамическим SEO-страницам, SSG — статичному контенту, CSR — внутренним приложениям без SEO. Angular
поддерживает hybrid route-level render modes.

Для каталога с тысячами товаров SSR позволяет получить актуальную карточку без пересборки сайта, но увеличивает
вычисления на сервере и время до первого байта при медленном API. Prerender снимает эту нагрузку с сервера, однако
требуется обновлять артефакт при изменении товара. При CSR браузер сначала получает оболочку документа, затем загружает
код и данные.

Режим рендеринга не является механизмом авторизации. Сервер обязан проверять доступ к данным при каждом запросе.
Персональный HTML нельзя раздавать из общего CDN-кеша без корректной изоляции. Измеряйте TTFB, LCP и время до
интерактивности отдельно, на холодном и повторном посещении: более раннее появление HTML не гарантирует более быструю
реакцию на действие пользователя.

</td></tr></table>

</details>

<details>
<summary>Как SSR, hydration и prerender помогают Angular-приложению?</summary><br>
<table><tr><td>

**Короткий ответ**

SSR отдает HTML на каждый запрос и помогает динамическим SEO-страницам, previews и first paint. Prerender генерирует
статические routes заранее и хорошо подходит для документации, landing pages и публичного контента. Hydration сохраняет
server-rendered DOM и подключает к нему Angular на клиенте, уменьшая flicker и риск лишней перерисовки.

**Полный ответ**

Angular позволяет выбрать режим для маршрута: `RenderMode.Server` для HTML на запрос, `RenderMode.Prerender` для HTML на
этапе сборки и `RenderMode.Client` для клиентского рендеринга. Например, документация подходит для prerender, часто
обновляемая публичная карточка товара — для SSR, закрытый кабинет может использовать клиентский режим.

При hydration Angular сопоставляет уже доставленную DOM-структуру с клиентскими представлениями вместо создания всей
разметки заново. Однако до загрузки и выполнения клиентского кода интерактивность ограничена. SSR также увеличивает
нагрузку на сервер, а статические страницы требуют повторной генерации при изменении контента.

![Когда создается HTML для разных маршрутов](assets/rendering-strategies.png)

[Режимы рендеринга Angular](https://angular.dev/guide/routing/rendering-strategies).

</td></tr></table>

</details>

<details>
<summary>Что такое hydration в Angular и какие проблемы она решает?</summary><br>
<table><tr><td>

**Короткий ответ**

Hydration подключает Angular к уже существующему server-rendered DOM вместо полного пересоздания. Сервер отдает HTML,
пользователь видит содержимое до полной загрузки JavaScript, а Angular на клиенте сопоставляет этот DOM со своими
компонентами, восстанавливает bindings и подключает обработчики событий.

**Полный ответ**

Hydration подключает Angular к уже существующему server-rendered DOM вместо полного пересоздания. Сервер отдает HTML,
пользователь видит содержимое до полной загрузки JavaScript, а Angular на клиенте сопоставляет этот DOM со своими
компонентами, восстанавливает bindings и подключает обработчики событий.

Плюсы:

- меньше flicker;
- сохранение SSR HTML;
- улучшение LCP/CLS;
- event replay до завершения hydration.

Пример настройки:

```ts filename="app.config.ts"
import {ApplicationConfig} from '@angular/core';
import {provideClientHydration, withEventReplay} from '@angular/platform-browser';

export const appConfig: ApplicationConfig = {
    providers: [provideClientHydration(withEventReplay())],
};
```

```ts filename="app.config.server.ts"
import {ApplicationConfig, mergeApplicationConfig} from '@angular/core';
import {provideServerRendering} from '@angular/ssr';

import {appConfig} from './app.config';

const serverConfig: ApplicationConfig = {
    providers: [provideServerRendering()],
};

export const config = mergeApplicationConfig(appConfig, serverConfig);
```

В Angular 22 `provideClientHydration()` включает базовую DOM hydration, HTTP transfer cache и incremental hydration по
умолчанию. `withEventReplay()` дополнительно сохраняет пользовательские события, произошедшие до окончания hydration, и
переигрывает их после подключения приложения.

HTML сервера и клиента должен быть детерминированным, иначе возникает hydration mismatch. Типичные причины: прямой
доступ к `window` во время render, случайные значения в шаблоне, разные даты/timezone, разные данные на сервере и
клиенте или ручное изменение DOM до завершения hydration.

Даже если шаблон одинаков на сервере и клиенте, браузер может исправить невалидный HTML. Например, у таблицы может
появиться неявный `<tbody>`, что нарушит сопоставление узлов. Сторонний скрипт, который перемещает DOM до hydration,
тоже может изменить ожидаемое дерево. Исправляйте источник различия, а не только сообщение об ошибке.

`ngSkipHydration` допустим как временная мера на host проблемного компонента: Angular пересоздаст это поддерево вместе с
дочерними компонентами. На корневом компоненте такой обход фактически отключает hydration приложения. При интеграционном
тестировании открывайте SSR-страницу с задержанной загрузкой JS, проверяйте отсутствие ошибок сопоставления и что раннее
допустимое действие пользователя после подключения обработчиков выполняется один раз.

</td></tr></table>

</details>

<details>
<summary>Что такое TransferState и HTTP transfer cache?</summary><br>
<table><tr><td>

**Короткий ответ**

TransferState передает сериализованные данные из server render клиенту, чтобы не повторять запрос сразу после hydration.

**Полный ответ**

TransferState передает сериализованные данные из server render клиенту, чтобы не повторять запрос сразу после hydration.

Angular SSR интегрирует transfer cache с `HttpClient` для подходящих запросов чтения. Нужно учитывать персональные
данные, auth headers, размер HTML и invalidation. Не все API responses безопасно встраивать в документ.

Этот кеш ограничен начальным запуском клиента, а не временем жизни приложения. После стабилизации приложения последующие
запросы идут в сеть, если их не перехватывает отдельный кеш. TransferState также можно использовать для передачи
собственного небольшого сериализуемого состояния, но это не хранилище сессии.

Например, публичный список категорий можно переиспользовать при hydration, а запрос профиля явно исключить опцией
`{transferCache: false}`. По умолчанию Angular не переносит ответы на запросы с заголовками авторизации или cookie,
запросы с credentials, а также ответы с запрещающими кеширование директивами или Set-Cookie. Не включайте перенос
приватных ответов ради сокращения числа запросов: сериализованные данные доступны в HTML.

Если сервер обращается к внутреннему адресу API, а браузер к публичному, для эквивалентных источников можно задать
`HTTP_TRANSFER_CACHE_ORIGIN_MAP` в серверных providers. Проверьте два последовательных запроса SSR от разных
пользователей: первый HTML не должен содержать данные второго, а браузер не должен повторять уже перенесенный публичный
HTTP-запрос сразу при hydration.

</td></tr></table>

</details>

<details>
<summary>Почему browser-only код нельзя выполнять на сервере?</summary><br>
<table><tr><td>

**Короткий ответ**

На сервере browser globals отсутствуют. Безопасные варианты:

**Полный ответ**

На сервере browser globals отсутствуют. Безопасные варианты:

- platform-neutral Angular APIs;
- DI abstraction для browser service;
- выполнение DOM-кода в `afterNextRender()`;
- проверка platform только на границе интеграции;
- lazy import browser-only библиотеки.

Компонент не должен генерировать разный initial DOM на сервере и клиенте без предусмотренного механизма.

</td></tr></table>

</details>

<details>
<summary>Какие проблемы могут возникать при hydration в Angular?</summary><br>
<table><tr><td>

**Короткий ответ**

Основная проблема — hydration mismatch, когда server HTML не совпадает с первым client render. Причины: browser-only
globals во время render, случайные значения, даты и timezone, разные данные на сервере и клиенте, direct DOM mutation
или third-party widget до завершения hydration. Такие места изолируют, делают rendering детерминированным или переносят
browser-only работу в безопасную client-only фазу.

**Полный ответ**

Пример ошибки: сервер создал заголовок и кнопку, а клиент при первом рендере добавил еще один элемент по условию
`isPlatformBrowser`. Angular ожидает прежнюю структуру и может получить NG0500. Невалидная HTML-вложенность тоже опасна,
поскольку браузер исправляет ее до запуска Angular.

Первый рендер должен использовать одинаковый набор данных и одинаковую структуру. Не удаляйте комментарии, созданные
Angular при серверном рендеринге. Для браузерных вычислений можно использовать `afterNextRender`, но он не гарантирует,
что конкретный компонент уже гидратирован: нельзя произвольно менять ожидаемую разметку.

`ngSkipHydration` на host компонента исключает его поддерево из hydration и приводит к повторному рендерингу. Это
временная мера для несовместимого виджета, а не исправление причины.
[Руководство по hydration](https://angular.dev/guide/hydration).

</td></tr></table>

</details>

<details>
<summary>Как Angular-приложение может избежать FOUC или плохого first render?</summary><br>
<table><tr><td>

**Короткий ответ**

Нужны server-rendered или prerendered HTML, critical CSS, стабильные fallback fonts, корректные размеры media, ранняя
загрузка LCP resource и отсутствие базовых стилей, которые приезжают только после JavaScript. Для Angular также важно,
чтобы global styles и component styles были доступны при первом render, а placeholders для @defer имели стабильные
размеры.

**Полный ответ**

FOUC возникает, когда браузер успевает показать разметку до получения нужных стилей. SSR или prerender ускоряют
появление HTML, но не устраняют FOUC без CSS, необходимого для первого экрана. Production builder может включить
критические стили прямо в HTML; остальную таблицу стилей можно загрузить отдельно.

Например, skeleton для `@defer` резервирует место под карточку, а изображение с заданными шириной и высотой не сдвигает
соседний текст после загрузки. Если пользовательский шрифт загружается позже, подберите запасной шрифт с близкими
метриками и проверяйте реальные переносы.

Откройте production-сборку с отключенным кешем и ограниченной сетью, проверьте последовательность кадров, LCP и CLS. Не
скрывайте весь документ до завершения JavaScript: это убирает видимый скачок ценой пустого экрана.

</td></tr></table>

</details>

<details>
<summary>Когда SSR не нужен?</summary><br>
<table><tr><td>

**Короткий ответ**

SSR может не окупиться для:

**Полный ответ**

SSR может не окупиться для:

- auth-only dashboard;
- приложения без поискового трафика;
- тяжелого интерактивного editor;
- продукта, где server cost и complexity выше выигрыша первого render.

SSR улучшает delivery HTML, но не уменьшает автоматически client JavaScript. Решение принимают по SEO, Core Web Vitals,
инфраструктуре и пользовательскому сценарию.

</td></tr></table>

</details>

<details>
<summary>Как frontend guidelines помогают SSR, hydration и SEO в Angular?</summary><br>
<table><tr><td>

**Короткий ответ**

Guidelines фиксируют, какие страницы рендерятся через SSR или prerender, как подключаются critical CSS, fonts и media,
какие browser-only API нельзя вызывать во время server rendering и как проверяется hydration. Это снижает риск пустого
first render, layout shifts, hydration mismatch и случайного ухудшения SEO.

**Полный ответ**

Зафиксируйте правила по типам маршрутов: публичный каталог должен отдавать заголовок, описание и полезные данные уже в
HTML-ответе, а кабинет пользователя не должен раскрывать приватный контент через статическую генерацию. Для изображений
задавайте размеры заранее, чтобы загрузка не сдвигала расположенные ниже элементы.

Проверяйте два разных результата: исходный HTML ответа сервера и состояние страницы после загрузки JavaScript. Например,
тест убеждается, что карточка есть в первом ответе, а после hydration кнопка работает и в консоли нет ошибки
несовпадения DOM. Lighthouse и пользовательские метрики дополняют эти проверки, но успешный отчет не доказывает
правильность индексации всех маршрутов.

</td></tr></table>

</details>

<details>
<summary>Что такое JIT и AOT, в чем их отличия и каковы сферы применения?</summary><br>
<table><tr><td>

**Короткий ответ**

AOT компилирует templates и decorators во время сборки. В современных Angular CLI проектах AOT является стандартным
режимом и для ng build, и для development server.

**Полный ответ**

**AOT** компилирует templates и decorators во время сборки. В современных Angular CLI проектах AOT является стандартным
режимом и для `ng build`, и для development server.

Плюсы AOT:

- ошибки шаблонов обнаруживаются при сборке;
- браузеру не нужен Angular compiler;
- меньше runtime-работы и лучше startup;
- доступны template type checking и production optimizations.

**JIT** компилирует Angular declarations во время выполнения. Он нужен редко: для специальных динамических сценариев,
tooling или legacy-конфигураций. Для обычной разработки переключаться на JIT не требуется.

`--prod` больше не является актуальным способом объяснять AOT. Используют named configurations, например
`ng build --configuration production`.

</td></tr></table>

</details>

<details>
<summary>В чем разница между Angular CLI и Webpack Development Environment?</summary><br>
<table><tr><td>

**Короткий ответ**

Angular CLI — официальный интерфейс для создания, запуска, тестирования, обновления и сборки Angular-проектов. Он
управляет workspace-конфигурацией и вызывает настроенный builder.

**Полный ответ**

Angular CLI — официальный интерфейс для создания, запуска, тестирования, обновления и сборки Angular-проектов. Он
управляет workspace-конфигурацией и вызывает настроенный builder.

Webpack — универсальный bundler. Исторически Angular CLI использовал Webpack внутри, но это деталь реализации:
современные builders могут использовать другие инструменты, например esbuild/Vite-based development server.

CLI дает:

- `ng new`, `ng generate`, `ng serve`, `ng build`, `ng test`, `ng update`;
- Angular-aware компиляцию шаблонов и AOT;
- production-оптимизации, budgets, environments и asset pipeline;
- согласованную конфигурацию и migrations.

Ручная Webpack-конфигурация дает больше низкоуровневого контроля, но увеличивает стоимость поддержки и обновлений. В
Angular-проекте сначала используют возможности CLI и custom builder, а eject/собственный pipeline выбирают только при
реальной необходимости.

</td></tr></table>

</details>

### Angular PWA и Service Worker

<details>
<summary>Для чего нужен PWA и какие плюсы?</summary><br>
<table><tr><td>

**Короткий ответ**

PWA — это сайт, который ведет себя почти как приложение

**Полный ответ**

PWA (Progressive Web App) использует возможности браузера, чтобы веб-приложение было удобным и при нестабильной сети.
Web App Manifest описывает название, иконки, стартовый URL и режим отображения установленного приложения. Service Worker
решает отдельную задачу: обработку запросов и доступ к ранее сохраненным ресурсам. Установка зависит от браузера и
платформы, а офлайн-режим не появляется автоматически после добавления манифеста.

Например, каталог можно открыть без сети, если оболочка и данные уже сохранены. Но оформленный офлайн заказ еще не
принят сервером: приложению нужна собственная очередь с повторной отправкой, идентификатором операции и видимым статусом
синхронизации. Нельзя обещать, что фоновая отправка или push будут доступны на всех устройствах.

Проверяйте отдельно первое посещение без сети, повторное посещение после заполнения кеша и восстановление связи. Для
Angular начальная настройка описана в
[руководстве по Service Worker](https://angular.dev/ecosystem/service-workers/getting-started).

</td></tr></table>

</details>

<details>
<summary>Для чего нужны service worker?</summary><br>
<table><tr><td>

**Короткий ответ**

Service Worker — это фоновый слой между сайтом и сетью.

**Полный ответ**

Service Worker регистрируется в браузере для origin и области действия (scope), работает в защищенном контексте (HTTPS
или localhost) и не имеет прямого доступа к DOM. При обработке события `fetch` он может вернуть ответ из Cache Storage,
запросить сервер или сформировать ответ самостоятельно.

Его жизненный цикл отделен от страницы: новый worker устанавливается (`install`), ожидает освобождения старых клиентов и
активируется (`activate`). Первый визит не обязательно уже контролируется worker. Браузер может остановить неактивный
worker и запустить его при следующем событии, поэтому важное состояние нельзя хранить только в памяти.

Например, обработчик может вернуть кешированную оболочку каталога при недоступности сети. Для отправки платежа или
обновления профиля он должен оставить сетевую операцию серверу, а интерфейс должен различать отсутствие сети и успешное
завершение. Подробнее: [Service Worker API](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API).

</td></tr></table>

</details>

<details>
<summary>Какую роль в PWA играет Service Worker?</summary><br>
<table><tr><td>

**Короткий ответ**

Service Worker — это JS-файл, который браузер запускает отдельно от страницы и который стоит “между” приложением и
сетью.

**Полный ответ**

В Angular файл `ngsw-config.json` определяет, какие ресурсы приложения и запросы данных кешируются. Для статических
ресурсов `assetGroups` задают способ загрузки, а для подходящих GET/HEAD-запросов `dataGroups` задают политику, срок
хранения и размер кеша. Стратегия `performance` предпочитает кеш, `freshness` предпочитает сеть. Не включайте
персональные ответы в общий кеш без отдельной политики изоляции и очистки при выходе из аккаунта.

Angular Service Worker хранит согласованные версии оболочки и ресурсов. Если версия B уже опубликована, открытая вкладка
может продолжить работать с версией A. Подписка на `SwUpdate.versionUpdates` позволяет предложить пользователю
перезагрузку после события `VERSION_READY`. Активация новой версии без перезагрузки опасна: текущий код может запросить
lazy chunk из другой сборки.

При приемке сначала откройте приложение онлайн, затем отключите сеть, перезагрузите страницу и проверьте доступные
маршруты. После выкладки новой версии с открытой старой вкладкой убедитесь, что она не смешивает ресурсы двух версий.
См. [конфигурацию кеша](https://angular.dev/ecosystem/service-workers/config),
[управление версиями](https://angular.dev/ecosystem/service-workers/devops) и
[SwUpdate](https://angular.dev/ecosystem/service-workers/communications).

![Обновление приложения с Service Worker без смешивания версий](assets/service-worker-versions.png)

</td></tr></table>

</details>

<details>
<summary>Как Angular помогает с localization?</summary><br>
<table><tr><td>

**Короткий ответ**

Angular предоставляет i18n-инструменты для извлечения и подстановки переводов, а также pipes для дат, чисел и валют с
учетом locale. Но команда все равно должна решить, где хранятся переводы, нужен ли runtime или build-time localization,
как тестируются языки и как компоненты переживают длинные строки, pluralization и RTL.

**Полный ответ**

Встроенный процесс Angular состоит из разметки сообщений атрибутом `i18n` в шаблонах или тегом `$localize` в коде,
извлечения сообщений командой `ng extract-i18n` и заполнения файлов перевода. Сборка с `localize` создает отдельные
локализованные варианты, которые можно разместить по языковым путям. Это не переключатель языка без перезагрузки: если
он нужен, выбирайте подход с загрузкой переводов во время выполнения.

Перевод текста и форматирование данных — разные задачи. Например, число 1234.5 выводится через `DecimalPipe` с учетом
локали, а надпись кнопки берется из перевода. ICU-сообщение позволяет переводчику описать разные формы множественного
числа целиком, не собирая предложение из отдельных строк.

Проверяйте отсутствие пропущенных переводов в CI, длинные надписи и локальное форматирование в браузере. См.
[локализованные сборки Angular](https://angular.dev/guide/i18n/merge).

![Получение локализованных версий приложения из общего кода](assets/localized-builds.png)

</td></tr></table>

</details>

<details>
<summary>Почему RTL нужно учитывать в layout и компонентах?</summary><br>
<table><tr><td>

**Короткий ответ**

RTL меняет направление текста и часто влияет на icons, arrows, spacing, alignment, keyboard navigation и animations.
Нельзя просто перевести строки и считать интерфейс готовым. Компоненты design system должны явно поддерживать LTR/RTL, а
CSS должен использовать logical properties там, где это упрощает поддержку.

**Полный ответ**

В документе направление задается атрибутом `dir`, например `dir="rtl"` для арабской локали. CSS-свойства
`margin-inline-start` и `padding-inline-end` соответствуют началу и концу строки, а не физической левой и правой
сторонам. В горизонтальном письме при RTL начало строки находится справа.

Например, кнопка «Назад» может менять направление стрелки, а иконка загрузки файла обычно не должна зеркалиться. Порядок
элементов в DOM оставляйте осмысленным для клавиатуры и скринридера; визуальное зеркалирование не должно переставлять
фокус непредсказуемо. Для смешанного текста с числами и идентификаторами отдельно проверяйте направление.

Тестируйте обе локали на одном наборе сценариев: переполнение текста, открытие меню, навигацию стрелками и возврат
фокуса. См. [CSS Logical Properties](https://www.w3.org/TR/css-logical-1/).

</td></tr></table>

</details>

### Testing

<details>
<summary>Какие плюсы у тестирования frontend-кода?</summary><br>
<table><tr><td>

**Короткий ответ**

Тесты быстро ловят regressions, фиксируют ожидания компонента или сервиса и помогают безопасно менять код. В Angular они
особенно полезны для forms, routing, DI, HTTP mapping, guards, pipes и сложных states. Хорошие тесты уменьшают страх
перед refactoring, но не заменяют ручную проверку UX и accessibility.

**Полный ответ**

Тест фиксирует контракт: например, если для формы обещано, что кнопка недоступна во время async validation, проверка
должна увидеть именно этот промежуточный статус. Это ловит ошибку, которую TypeScript не заметит: `form.invalid` равен
`false` и для состояния PENDING.

Тест также служит страховкой при переходе с NgModule на standalone или с RxJS-представления на signals. Если входные
данные, вывод и реакция на действия пользователя неизменны, большинство таких тестов не должны переписываться.

Польза зависит от качества проверок, а не от процента coverage. Например, тест, который монтирует форму и проверяет
только существование компонента, не доказывает, что изменение поля дошло до модели. Нужен сценарий с наблюдаемым
результатом: ввод недопустимого значения, запрет отправки, исправление значения и успешная отправка.

</td></tr></table>

</details>

<details>
<summary>Какие минусы и trade-offs у тестов?</summary><br>
<table><tr><td>

**Короткий ответ**

Тесты требуют времени на написание и поддержку, могут быть хрупкими и иногда закрепляют плохую архитектуру. Избыточные
mocks проверяют реализацию вместо поведения, а слишком много E2E замедляет feedback. Зрелый подход выбирает уровень
теста по риску: чистую функцию проверять unit-тестом, пользовательский сценарий — integration или E2E.

**Полный ответ**

У каждой проверки есть цена: настройка окружения, время исполнения, диагностика падений и поддержка фикстур. Если
изменение private метода ломает десятки тестов при неизменном поведении, тесты привязаны к реализации слишком сильно.

Например, для фильтрации записей по статусу достаточно чистой функции с тестами на пустые данные и неизвестный статус.
Но тест функции не поймает неверное связывание input в шаблоне. Один компонентный тест на изменение фильтра проверит
этот контракт без браузерного E2E для каждой комбинации.

Проверки с реальным браузером и backend нужны там, где риск оправдывает стоимость: авторизация, загрузка файла,
навигация, работа фокуса. Для быстрого feedback достаточно нескольких критических E2E и большего числа детерминированных
unit/component тестов.

Не следует удалять тест только потому, что его трудно поддерживать. Нужно выяснить, защищает ли он реальное требование;
сохранить нужный контракт, уменьшив зависимость от деталей и внешней среды.

</td></tr></table>

</details>

<details>
<summary>Какие виды тестирования используют в Angular?</summary><br>
<table><tr><td>

**Короткий ответ**

В Angular unit/integration-тесты обычно используют TestBed, spies/fakes, HTTP testing utilities и Router testing
harness. E2E выполняют Playwright или Cypress.

**Полный ответ**

- **Unit-тест** проверяет небольшую единицу: функцию, pipe, service или компонент с изолированными зависимостями. Он
  быстрый и точно локализует ошибку.
- **Интеграционный тест** проверяет совместную работу нескольких частей: компонент с шаблоном, DI, Router или
  HTTP-слоем.
- **E2E-тест** запускает приложение в браузере и проверяет пользовательский сценарий через UI, часто вместе с реальным
  или тестовым backend.

В Angular unit/integration-тесты обычно используют TestBed, spies/fakes, HTTP testing utilities и Router testing
harness. E2E выполняют Playwright или Cypress.

Основу набора составляют быстрые unit и integration-тесты. E2E оставляют для критических сквозных сценариев: вход,
checkout, создание сущности. Тестируют наблюдаемое поведение, а не приватные методы и внутреннюю структуру компонента.

</td></tr></table>

</details>

<details>
<summary>Чем unit test отличается от integration test?</summary><br>
<table><tr><td>

**Короткий ответ**

Unit test проверяет небольшую единицу с изолированными зависимостями: функцию, pipe, mapping или сервис. Integration
test проверяет совместную работу нескольких частей: компонент с template, DI, Router, forms или HTTP testing layer. В
Angular многие полезные component tests фактически являются integration tests, и это нормально.

**Полный ответ**

Различие определяет граница проверяемой системы, а не размер файла или инструмент. Тест pipe через прямой вызов
`transform` может быть unit-тестом. Если тот же pipe используется в шаблоне и проверяется через Angular fixture,
проверяется совместная работа binding, change detection и преобразования.

Пример: расчет суммы заказа можно покрыть unit-тестом на округление и пустой список. Отдельный integration test формы
проверяет, что после ввода количества пересчитанная сумма действительно отображается. Самостоятельная проверка
вычисления не обнаружит ошибку в шаблоне или wiring events.

TestBed допускает разные уровни: получение одного сервиса со stub-зависимостью может быть unit-тестом, а компонент с
настоящим child component, Router и DI — integration. Не нужно искусственно выделять unit-тест для каждой строки:
выбирайте минимальный уровень, который способен воспроизвести реальную ошибку.

</td></tr></table>

</details>

<details>
<summary>Чем integration test отличается от e2e test?</summary><br>
<table><tr><td>

**Короткий ответ**

Integration test запускает часть приложения в тестовой среде и контролирует зависимости. E2E test открывает приложение в
реальном браузере и проверяет пользовательский путь через UI, часто с network layer, auth и routing. E2E дает больше
уверенности в сценарии, но медленнее и дороже в поддержке.

**Полный ответ**

Integration test обычно запускается в контролируемом Angular окружении (например, TestBed с DOM implementation и HTTP
testing backend). Можно проверить навигацию через RouterTestingHarness или отправку формы без развертывания сайта и
сервера.

E2E открывает собранное или развернутое приложение в браузере. Он обнаруживает проблемы, отсутствующие в DOM-эмуляции:
реальный layout, focus, загрузку ресурсов, маршрутизацию сервера, CSP и интеграцию сетевого протокола. Например,
компонентная проверка кнопки Login может пройти, но E2E с реальной тестовой авторизацией выявит неверный redirect URI.

Важно назвать границы: если Playwright перехватывает все API requests, тест проверяет пользовательский путь через
браузер и согласованный mock contract, но не реальный backend. Такую проверку нельзя выдавать за сквозную приемку всей
системы.

Обычно component/integration tests покрывают множество edge cases дешево, а E2E оставляют на основные пользовательские
пути и поведение, специфичное для браузера.

</td></tr></table>

</details>

<details>
<summary>Какие testing best practices важны во frontend?</summary><br>
<table><tr><td>

**Короткий ответ**

Проверять observable behavior, использовать role/label/test id selectors, избегать sleeps, стабилизировать данные и
тестировать loading/error/empty states. Не стоит проверять private methods, случайные CSS classes и внутреннее число
signals. Тест должен падать по понятной причине и помогать найти regression.

**Полный ответ**

Проверяйте пользовательский или межкомпонентный контракт и выделяйте Arrange–Act–Assert. Фикстура должна быть
независимой: отдельные данные, чистое состояние сервиса, отсутствие зависимости от порядка тестов. Если действие
асинхронно, ожидайте конкретный результат, а не произвольное время.

Например, для сохранения формы нужен не только успешный snapshot, но и проверка между click и ответом сервера: кнопка
недоступна, повторный запрос не отправлен, после ошибки видна возможность исправить данные и повторить действие. Тест
только конечного результата может пропустить двойную отправку.

Для HTTP используйте контролируемый backend (`HttpTestingController`), в UI — доступные имена и роли, в E2E —
автоматические ожидания конкретного состояния. Если намеренно убрать обработчик ошибки, подходящий regression test
обязан упасть. Это простой способ проверить, что ассерты не проходят случайно.

Избегайте `NO_ERRORS_SCHEMA` как способа скрыть все ошибки шаблона: неверный selector или input тогда может остаться
незамеченным. Лучше импортировать настоящую легкую зависимость либо подставить stub с нужным публичным контрактом.

</td></tr></table>

</details>

<details>
<summary>Что тестировать в Angular-компоненте, а что не нужно?</summary><br>
<table><tr><td>

**Короткий ответ**

Тестируют публичное поведение:

**Полный ответ**

Тест компонента проверяет то, что видно потребителю: DOM, доступное имя и состояние элемента, inputs/outputs, переходы
между loading, error и success. Если API компонента позволяет передать новые данные, проверь обновление после смены
input, а не только первый render.

Например, для формы сохранения отдельных проверок требует состояние запроса: кнопка недоступна на время отправки, при
ошибке виден текст ошибки, после повторной попытки появляется подтверждение. Такой тест обнаружит, что обработчик
сохранился, но кнопка перестала реагировать на клик. Spy на private-метод этого не покажет.

При тестировании отдельного компонента используй `TestBed` и взаимодействуй с его шаблоном через DOM или
[component harness](https://angular.dev/guide/testing/creating-component-harnesses). Для зависимости от HTTP подставь
тестовый backend; для проверки интеграции с формой создай host. Число вызовов private-метода и структура внутренних
signals обычно не являются контрактом, но отсутствие повторного запроса или двойной отправки события может быть
наблюдаемым требованием.

[Angular: basics of testing components](https://angular.dev/guide/testing/components-basics).

</td></tr></table>

</details>

<details>
<summary>Когда тестировать компонент через DOM, а когда тестировать чистую функцию?</summary><br>
<table><tr><td>

**Короткий ответ**

Если контракт виден пользователю или другому компоненту через template, events, forms или accessibility, лучше проверять
через DOM. Если логика является чистым преобразованием данных, ее проще и быстрее тестировать как функцию. Хороший
дизайн часто выносит сложные вычисления из компонента, оставляя DOM-тесту только интеграцию.

**Полный ответ**

DOM-тест проверяет то, что Angular фактически отрисовал, и то, как связан обработчик события. Например, для
переключателя можно сделать один тест, который кликает кнопку и проверяет новое доступное состояние.

```ts
import {Component, signal} from '@angular/core';
import {TestBed} from '@angular/core/testing';
import {expect, it} from 'vitest';

@Component({
    selector: 'app-switch',
    template:
        '<button [attr.aria-pressed]="active()" (click)="active.set(!active())">Filter</button>',
})
class FilterSwitch {
    readonly active = signal(false);
}

it('toggles the accessible pressed state', async () => {
    const fixture = TestBed.createComponent(FilterSwitch);
    await fixture.whenStable();
    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    expect(button.getAttribute('aria-pressed')).toBe('false');
    button.click();
    await fixture.whenStable();
    expect(button.getAttribute('aria-pressed')).toBe('true');
});
```

Этот тест обнаружит потерянный event binding и неправильный attribute binding. Прямой вызов `active.set(true)` не
проверяет пользовательский click. Но за всеми комбинациями сложной сортировки лучше следить в unit-тестах чистой
функции: нет необходимости каждый раз создавать fixture и DOM. Для Angular CLI среды с Vitest пример предполагает
инициализированный Angular TestBed.

DOM-эмуляция не равна реальному браузеру: корректный layout, клавиатурный focus и visual regression требуют
соответствующей browser-level проверки.

</td></tr></table>

</details>

<details>
<summary>Что лучше тестировать в Angular service?</summary><br>
<table><tr><td>

**Короткий ответ**

В service тестируют mapping DTO в domain model, обработку ошибок, cache/invalidation, retries, guards against invalid
input и взаимодействие с HTTP или storage через контролируемые fakes. Не нужно тестировать сам HttpClient; достаточно
проверить URL, method, body, headers и реакцию на response.

**Полный ответ**

Тест сервиса должен проверять контракт по отношению к потребителю, например преобразование DTO, обработку 404 или отмену
устаревшего поиска. Сам `HttpClient` уже реализован Angular, но URL, query parameters, mapping и реакцию на ошибку
выбирает ваш код.

```ts
import {HttpClient, provideHttpClient} from '@angular/common/http';
import {
    HttpTestingController,
    provideHttpClientTesting,
} from '@angular/common/http/testing';
import {Injectable, inject} from '@angular/core';
import {TestBed} from '@angular/core/testing';
import {firstValueFrom, map} from 'rxjs';
import {expect, it} from 'vitest';

@Injectable()
class UserNameService {
    private readonly http = inject(HttpClient);

    name() {
        return this.http
            .get<{fullName: string}>('/api/user')
            .pipe(map((dto) => dto.fullName));
    }
}

it('maps the backend response', async () => {
    TestBed.configureTestingModule({
        providers: [UserNameService, provideHttpClient(), provideHttpClientTesting()],
    });
    const http = TestBed.inject(HttpTestingController);
    const name = firstValueFrom(TestBed.inject(UserNameService).name());
    const request = http.expectOne({method: 'GET', url: '/api/user'});
    request.flush({fullName: 'Alex'});
    expect(await name).toBe('Alex');
    http.verify();
});
```

Mapping принадлежит сервису, а тест вызывает его публичный метод. `provideHttpClientTesting()` ставят после
`provideHttpClient()`, а подписку создают до `expectOne`. При использовании `firstValueFrom` сначала создают promise,
затем вызывают `flush`, и только после этого ожидают promise.

Для кеша добавьте сценарий повторного чтения без запроса и сценарий invalidation с новым запросом. Для ошибок
используйте `flush` с HTTP status, для сетевой ошибки — `error` с ProgressEvent. Не подменяйте тестируемый сервис его же
stub: тогда исчезнет проверяемая логика.

</td></tr></table>

</details>

<details>
<summary>Какие инструменты использовать для тестирования Angular-кода?</summary><br>
<table><tr><td>

**Короткий ответ**

Для Angular обычно используют TestBed, Angular testing utilities, provideHttpClientTesting(), HttpTestingController,
Router testing harness, Component Harnesses и spies/fakes тестового раннера. Для пользовательских сценариев подходят
Playwright или Cypress, а Angular Testing Library удобна, когда команда предпочитает DOM-first проверки. Инструмент
выбирают по контракту, который нужно проверить.

**Полный ответ**

В Angular важно отличать test runner от testing API. Vitest или Jasmine запускают тесты и предоставляют assertions,
spies и fake timers. Angular TestBed конфигурирует injector, компоненты и testing environment. Эти инструменты работают
совместно, а не являются конкурентами.

Практический выбор:

- Для pipe, reducer или чистого преобразования достаточно runner и вызова функции.
- Для компонента с DI или service с inject используйте TestBed. Для запросов подключайте `provideHttpClientTesting()`,
  для маршрутов — RouterTestingHarness.
- Для reusable controls CDK Component Harness может скрыть детали внутреннего DOM за стабильным API (например,
  `selectOption`).
- Для настоящей браузерной навигации, viewport и взаимодействия — Playwright или Cypress.

В современных CLI проектах встречается Vitest с DOM-эмуляцией; не переносите автоматически Zone.js fakeAsync из
Karma/Jasmine. Проверьте конфигурацию проекта и используйте поддерживаемый native async или fake timers runner.

Дополнительные ссылки: [Angular testing overview](https://angular.dev/guide/testing),
[HTTP testing](https://angular.dev/guide/http/testing).

</td></tr></table>

</details>

<details>
<summary>Когда использовать Angular Testing Library, TestBed, Component Harness, Cypress или Playwright?</summary><br>
<table><tr><td>

**Короткий ответ**

TestBed — базовый инструмент Angular для DI, components и services. Angular Testing Library удобна для behavior-first
component tests через DOM queries. Component Harness нужен для стабильного тестового API reusable UI components. Cypress
и Playwright используют для browser-level сценариев; Playwright особенно силен в multi-browser, tracing и parallel
execution.

**Полный ответ**

Выбор зависит не от популярности библиотеки, а от точки наблюдения.

- TestBed — Angular infrastructure: настраивает DI, overrides, component fixture и change detection. Подходит для
  низкоуровневых Angular integration checks.
- Angular Testing Library поверх Angular testing APIs дает DOM-first queries и события. Удобна для прикладного UI, где
  тест должен говорить «кнопка Сохранить» вместо структуры componentInstance.
- CDK Component Harness дает потребителю стабильные операции, например `isDisabled` и `open`. Это снижает стоимость
  изменения внутреннего DOM библиотеки; сам harness тоже должен корректно отражать публичное behavior.
- Playwright и Cypress запускают приложение в браузере и проверяют интеграцию с routing, storage, network и реальным
  browser environment.

Пример: библиотечный Datepicker разумно покрыть harness-тестом ввода, выбора и disabled состояния, бизнес-форму с
Datepicker проверить через DOM, а в Playwright оставить сквозной выбор даты, сохранение и возвращение на экран. Проверка
всех комбинаций только E2E будет дорогой, а все unit-тесты не обнаружат проблемы во взаимодействии нескольких
компонентов.

Не путайте harness с mock компонента: harness управляет существующим control, а mock заменяет его.

</td></tr></table>

</details>

<details>
<summary>Чем spy, fake, stub и mock отличаются?</summary><br>
<table><tr><td>

**Короткий ответ**

Spy записывает вызовы и может подменять реализацию. Stub возвращает заранее заданные значения. Fake имеет упрощенную
рабочую реализацию. Mock обычно содержит ожидания по взаимодействию.

**Полный ответ**

Смысл выбора test double зависит от того, что проверяет тест:

- Stub возвращает известный ответ, например пустой список для проверки empty state.
- Fake хранит данные в памяти: после сохранения их можно прочитать, не обращаясь к серверу.
- Spy позволяет проверить факт вызова, аргументы или число вызовов. Spy может оставить исходную реализацию.
- Mock задает ожидаемое взаимодействие. Термины в библиотеках отличаются, поэтому важнее сам контракт.

Например, для загрузки списка достаточно stub сервиса с двумя элементами. Для проверки защиты от двойного сохранения
нужен spy: два быстрых клика не должны приводить к двум запросам. Проверка числа вызовов обычного getter, наоборот,
привязывает тест к внутренней реализации.

Если fake возвращает результат синхронно, он не проверяет состояние загрузки и отмену запроса. Для таких сценариев
используйте управляемый Observable или HTTP testing backend.

См. [Angular: тестирование сервисов](https://angular.dev/guide/testing/services).

</td></tr></table>

</details>

<details>
<summary>Как тестировать standalone component и мокать service?</summary><br>
<table><tr><td>

**Короткий ответ**

Standalone component добавляют в imports. При необходимости dependency собственного import компонента заменяют через
TestBed.overrideComponent().

**Полный ответ**

Standalone-компонент можно передать в `imports` TestBed или непосредственно в `createComponent`. Важно определить, где
зарегистрирована зависимость: provider на самом компоненте скрывает provider testing module. В этом случае обычный
`TestBed.configureTestingModule({providers: [...]})` не заменит локальный provider.

```ts
import {Component, Injectable, inject} from '@angular/core';
import {TestBed} from '@angular/core/testing';
import {expect, it} from 'vitest';

@Injectable()
class UserApi {
    name() {
        return 'Real service';
    }
}

@Component({
    selector: 'app-user',
    providers: [UserApi],
    template: '<p>{{ api.name() }}</p>',
})
class UserCard {
    readonly api = inject(UserApi);
}

it('overrides the component-local provider', async () => {
    TestBed.overrideComponent(UserCard, {
        set: {providers: [{provide: UserApi, useValue: {name: () => 'Alex'}}]},
    });
    const fixture = TestBed.createComponent(UserCard);
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Alex');
});
```

Override выполняют до создания fixture. `set` заменяет весь список providers, поэтому сохраняйте необходимые остальные
зависимости; `remove/add` удобны для точечных замен. `fixture.debugElement.injector.get(UserApi)` позволяет получить
provider именно компонента. Для standalone imports можно аналогично заменить дочерний компонент на stub с теми же
selector, inputs и outputs.

Не используйте глобальный mock framework и `NO_ERRORS_SCHEMA`, чтобы скрыть неверные Angular template bindings. Подмена
должна быть минимальной и сохранять публичный контракт.

</td></tr></table>

</details>

<details>
<summary>Как протестировать входные параметры и всплывающие события компонентов?</summary><br>
<table><tr><td>

**Короткий ответ**

Лучше тестировать компонент через его публичный API и DOM.

**Полный ответ**

Лучше тестировать компонент через его публичный API и DOM.

```ts
it('renders the input and emits selection', () => {
    const fixture = TestBed.createComponent(UserCardComponent);
    const selected: string[] = [];

    fixture.componentRef.setInput('name', 'Alex');
    fixture.componentInstance.selected.subscribe((id) => selected.push(id));
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Alex');

    fixture.nativeElement.querySelector('button').click();

    expect(selected).toEqual(['user-1']);
});
```

Для signal input используется тот же `componentRef.setInput()`. Output можно проверить подпиской на публичный output или
через host-компонент, если важен реальный template binding.

После изменения input нужно запустить change detection. Не следует напрямую вызывать приватные методы: клик по доступной
кнопке лучше отражает контракт компонента.

</td></tr></table>

</details>

<details>
<summary>Как тестировать content projection?</summary><br>
<table><tr><td>

**Короткий ответ**

Создайте host test component, который использует тестируемый компонент как реальный потребитель и передает projected
content между tags.

**Полный ответ**

Компонент с шаблоном `<ng-content select="[heading]"/><ng-content/>` распределяет узлы по селекторам. В host test
component передайте настоящий шаблон потребителя, а не значения в приватные поля тестируемого компонента.

```html
<app-panel>
    <h2 heading>Настройки</h2>
    <button>Сохранить</button>
</app-panel>
```

После создания fixture host-компонента проверьте, что заголовок находится в области заголовка, кнопка — в основной
области, а действие по клику доступно пользователю. Добавьте второй сценарий без заголовка (если предусмотрен fallback).
Просто проверить общий `textContent` недостаточно: при перестановке слотов весь текст останется в DOM, но интерфейс
будет неверным.

При наличии content query проверьте также замену или удаление реально проецируемого дочернего элемента. Не подменяйте
саму проекцию ручным присваиванием результату запроса.

См. [Angular: content projection](https://angular.dev/guide/components/content-projection).

</td></tr></table>

</details>

<details>
<summary>Как тестировать CVA и формы?</summary><br>
<table><tr><td>

**Короткий ответ**

CVA лучше тестировать через host form:

**Полный ответ**

Создай тестовый host с `ReactiveFormsModule`, реальным CVA и `[formControl]`. Проверяй оба направления связи:

- `setValue()` меняет отображаемое значение. `writeValue()` не должен вызывать зарегистрированный `onChange()`: иначе
  запись модели будет ошибочно воспринята как пользовательское изменение.
- Событие ввода обновляет значение формы и `dirty`. `blur` выставляет `touched`; при `updateOn: 'blur'` значение
  фиксируется только после blur.
- `disable()` блокирует взаимодействие, `enable()` снова разрешает его. `reset()` восстанавливает значение и состояние
  формы; для nullable-контрола CVA должен уметь отобразить `null`.
- Ошибка валидации проявляется в реальном состоянии `FormControl` и, если предусмотрено шаблоном, в сообщении
  пользователю.

Пример фрагмента теста. Host содержит `<name-field [formControl]="name" />`, начальное значение `name` равно `'Alice'`,
используется `Validators.required` и стандартный `updateOn: 'change'`.

```ts
const fixture = TestBed.createComponent(Host);

fixture.detectChanges();

const control = fixture.componentInstance.name;
const input: HTMLInputElement = fixture.nativeElement.querySelector('input');
const changes: Array<string | null> = [];
const subscription = control.valueChanges.subscribe((value) => changes.push(value));

control.setValue('Bob', {emitEvent: false});
fixture.detectChanges();
expect(input.value).toBe('Bob');
expect(changes).toEqual([]);
expect(control.pristine).toBe(true);

input.value = 'Charlie';
input.dispatchEvent(new Event('input', {bubbles: true}));
fixture.detectChanges();
expect(control.value).toBe('Charlie');
expect(changes).toEqual(['Charlie']);
expect(control.dirty).toBe(true);

input.dispatchEvent(new Event('blur'));
expect(control.touched).toBe(true);

control.disable();
fixture.detectChanges();
expect(input.disabled).toBe(true);

control.enable();
fixture.detectChanges();
expect(input.disabled).toBe(false);

subscription.unsubscribe();
fixture.destroy();
```

Проверка с `emitEvent: false` ловит обратный вызов `onChange` из `writeValue`, даже если на экране в итоге правильное
значение. Вызов только методов экземпляра CVA не способен проверить этот контракт с Angular Forms. Для клавиатуры,
реального focus и составных элементов нужен также браузерный тест.

![Два направления связи между FormControl и пользовательским полем](assets/cva-host-contract.png)

[Контракт ControlValueAccessor](https://angular.dev/api/forms/ControlValueAccessor).

</td></tr></table>

</details>

<details>
<summary>Как тестировать сервис с async dependency?</summary><br>
<table><tr><td>

**Короткий ответ**

Async dependency заменяют stub/fake, который возвращает контролируемый Promise или Observable. Тест должен явно
дождаться результата через await, firstValueFrom, fakeAsync/tick или testing utilities.

**Полный ответ**

Управляйте моментом завершения зависимости, а не только значением ответа. Например, если сервис загружает список,
зависимость может вернуть `Subject`. Запустите загрузку, проверьте промежуточное состояние, затем отправьте результат и
завершите поток. Отдельно воспроизведите ошибку и повторный запрос. Синхронный `of([])` не обнаружит дефект, при котором
индикатор загрузки скрывается слишком рано.

Для `HttpClient` используйте `provideHttpClientTesting()` и `HttpTestingController`: сначала запустите операцию и
подпишитесь (или вызовите `firstValueFrom`), затем проверьте запрос и верните ответ через `flush()`, после этого
дождитесь результата. Если сначала ждать Promise, на который еще не ответил testing backend, тест зависнет.

После каждого HTTP-теста вызывайте `verify()`, чтобы обнаружить неожиданные запросы. Для гонок управляйте порядком
ответов, а не увеличивайте timeout.

См. [Angular: HTTP testing](https://angular.dev/guide/http/testing).

</td></tr></table>

</details>

<details>
<summary>Чем fakeAsync/tick отличается от waitForAsync?</summary><br>
<table><tr><td>

**Короткий ответ**

fakeAsync() виртуализирует timers и microtasks; tick() продвигает время, flush() очищает очередь.

**Полный ответ**

В Zone.js тестовом окружении `fakeAsync` задает виртуальный clock: `tick(100)` продвигает timers, `flushMicrotasks()`
выполняет microtasks, `flush()` обрабатывает очередь непериодических timers до исчерпания. `waitForAsync` завершает
callback после завершения отслеживаемых Zone асинхронных задач, не ускоряя время.

`fakeAsync` требует Zone.js. Нельзя ожидать, что тест с таким helper автоматически заработает в современном zoneless
Vitest. В Angular CLI с Vitest обычно выбирают `async/await`, `fixture.whenStable()` для Angular stability и fake timers
самого runner для code under test.

`whenStable()` не означает, что произвольный внешний запрос завершен: при controlled HTTP testing сначала возвращают
response через `flush`, а при promise dependency — явно разрешают promise. Для debounce продвигают fake clock на 299 мс
(событие еще отсутствует) и еще 1 мс (срабатывание), не делают sleep.

Подробнее: [fakeAsync API](https://angular.dev/api/core/testing/fakeAsync),
[Angular component testing scenarios](https://angular.dev/guide/testing/components-scenarios).

</td></tr></table>

</details>

<details>
<summary>Как мокать Angular module в тесте?</summary><br>
<table><tr><td>

**Короткий ответ**

Если тестируемый компонент зависит от NgModule-based library, можно импортировать настоящий testing module или заменить
тяжелую зависимость lightweight stub component/directive/pipe.

**Полный ответ**

NgModule может одновременно предоставлять компоненты, директивы, pipes и DI providers. Выберите, что именно мешает
тесту: если нужен только fake HTTP-сервиса, нет смысла заменять весь UI-модуль.

Например, standalone Host импортирует модуль старой библиотеки, который экспортирует `<heavy-widget [value]="7" />`.
Чтобы проверить Host без тяжелой реализации, замените именно этот import до создания fixture:

```ts
@Component({
    selector: 'heavy-widget',
    template: 'stub {{ value() }}',
})
class StubWidget {
    readonly value = input.required<number>();
}

TestBed.overrideComponent(Host, {
    remove: {imports: [HeavyModule]},
    add: {imports: [StubWidget]},
});

const fixture = TestBed.createComponent(Host);
fixture.detectChanges();
expect(fixture.nativeElement.textContent).toContain('stub 7');
```

Stub сохраняет selector и поддерживаемый входной контракт. Если Host передает значение через alias или слушает output,
stub должен поддерживать и их. Убрать реальный import важно: иначе две декларации с одинаковым selector конфликтуют.

Для настоящего NgModule есть `overrideModule()`, которым можно модифицировать его metadata, но модуль может одновременно
экспортировать и другие зависимости. `set` заменяет весь указанный массив metadata; `remove/add` позволяют точечную
замену. Не скрывайте отсутствие настоящего input через NO_ERRORS_SCHEMA: успешная сборка такого теста ничего не говорит
о правильном binding.

[Angular: TestBed](https://angular.dev/api/core/testing/TestBed).

</td></tr></table>

</details>

<details>
<summary>Какие тесты чаще всего получаются хрупкими?</summary><br>
<table><tr><td>

**Короткий ответ**

Хрупкими становятся тесты на CSS classes, внутреннюю структуру DOM, private methods, точные timers, реальные внешние
API, порядок независимых async events и snapshots больших компонентов. Их чинят через стабильные locators, ожидание
видимого состояния, deterministic data, fakes и перенос логики в тестируемые чистые функции.

**Полный ответ**

Тест хрупкий, когда падает при безопасном рефакторинге либо проходит и падает случайно. Например, если
`querySelector('.wrapper > div:nth-child(2)')` ломается при добавлении декоративной обертки, а пользователь видит то же
самое, селектор был связан с реализацией.

Для component test проверяйте доступное имя, состояние button, текст ошибки или public output. Для E2E используйте
стабильный locator и ожидание видимого результата. Проверка `spy.calls.count` нужна только тогда, когда число вызовов —
часть контракта (например, повторная подписка вызывает лишний HTTP).

Отдельная причина flakiness — скрытая конкуренция: два теста меняют один singleton или используют одинаковую запись в
backend. Создавайте собственные fixtures, очищайте resources и проверяйте результат в детерминированном порядке, а для
запросов возвращайте контролируемый ответ.

Если тест падает только на CI, сохраните trace и воспроизведите конкретный race. Увеличение timeout или retries
маскирует дефект, но не объясняет его.

</td></tr></table>

</details>

<details>
<summary>Почему E2E-тесты флакают и как уменьшить flaky tests?</summary><br>
<table><tr><td>

**Короткий ответ**

Причины: sleeps, нестабильные данные, race conditions, animation, зависимость от порядка, слабые selectors.

**Полный ответ**

Причина flaky-теста часто в том, что проверка опережает приложение. Например, клик запускает сохранение, а DOM меняется
после ответа сервера. Фиксированный sleep может оказаться слишком коротким на CI и при этом зря замедляет быстрый
запуск.

```ts
await page.getByRole('button', {name: 'Save'}).click();
await expect(page.getByRole('status')).toHaveText('Saved');
```

В Playwright [web-first assertions](https://playwright.dev/docs/best-practices#use-web-first-assertions) повторяют
проверку до выполнения условия или timeout. Действие `click()` ждет готовности кнопки, но не гарантирует завершение
HTTP. Мгновенный `isVisible()` или `textContent()` не заменяют ожидание результата.

Если тест проверяет HTTP-контракт, регистрируй `waitForResponse()` до клика, иначе быстрый ответ можно пропустить. Если
контракт связан с интерфейсом, проверяй его отдельно: HTTP 200 еще не означает, что пользователь увидел подтверждение.

Для воспроизводимого теста используй отдельные данные и контекст на каждый тест; при параллельном запуске изолируй также
состояние backend, а не только cookies и storage. Управляемый ответ сети полезен для проверки loading/error, но тест с
mock не доказывает интеграцию с настоящим сервером. В trace при падении ищи, какое условие не наступило. Retry помогает
собрать диагностику; постоянный retry маскирует дефект, если гонку не исправить.

[Playwright: test isolation](https://playwright.dev/docs/browser-contexts).

</td></tr></table>

</details>

<details>
<summary>Как организовать frontend tests в CI?</summary><br>
<table><tr><td>

**Короткий ответ**

Обычно:

**Полный ответ**

Обычно:

1. Type check, lint и unit tests.
2. Build production.
3. Component/integration tests.
4. E2E по критическим flows в нескольких browsers.
5. Coverage и artifacts без превращения процента в самоцель.

Тесты параллелят, кешируют dependencies/build, сохраняют trace и разделяют быстрый PR pipeline с более широким nightly
suite.

</td></tr></table>

</details>

<details>
<summary>Какие вопросы задать про тестирование Angular-кода в команде?</summary><br>
<table><tr><td>

**Короткий ответ**

Нужно понять, какие уровни тестов используются: unit, integration, component, e2e и visual regression. Также важно
выяснить, какие инструменты приняты: TestBed, Angular Testing Library, Component Harness, Cypress, Playwright, Jest,
Vitest или Karma. Хороший ответ объясняет не только инструменты, но и что именно ими проверяют и где проходит граница
между тестом, lint и ручной проверкой.

**Полный ответ**

Полезно спросить, какие реальные риски команда покрывает и как узнает, что тест работает. Например:

- Что произойдет при регрессии в focus, async validation или отмене HTTP: есть ли воспроизводящий тест, и на каком
  уровне?
- Как настраивается TestBed: zoneless или Zone.js, как подменяют DI и network, как очищаются fixtures?
- Какие проверки обязательны в PR и какие выполняются позже? Можно ли локально запустить тот же минимальный набор?
- Что делает команда при flaky E2E: хранит ли trace, устраняет ли причину, кто владеет исправлением?

Ответы помогают отличить набор meaningful verification от формального coverage. Если команда говорит, что каждый баг
покрывается E2E, уточните, где проверяются дешевые edge cases. Если все tests unit с mocks, спросите, как ловят template
и network contract regressions.

Такой разговор не экзамен на правильный runner. Он показывает, учитывает ли команда стоимость обратной связи, реальное
поведение и поддерживаемость fixtures.

</td></tr></table>

</details>

<details>
<summary>Что такое Karma, Jasmine (зачем их используют совместно при разработке на Angular)?</summary><br>
<table><tr><td>

**Короткий ответ**

Это разные части тестового стека:

**Полный ответ**

Это разные части тестового стека:

- **Jasmine** — test framework: `describe`, `it`, expectations, spies и hooks.
- **Karma** — test runner, который запускает тестовый bundle в браузерах, собирает результаты и следит за файлами.

Их использовали совместно, потому что Jasmine описывал тесты, а Karma предоставлял браузерное окружение и запуск.

Это исторически популярная конфигурация Angular CLI, но не единственный современный вариант. Проект может использовать
Vitest, Jest или другой runner. При выборе важны скорость, browser fidelity, поддержка Angular, debugging и интеграция с
CI.

</td></tr></table>

</details>

<details>
<summary>В чем разница между Jest и Karma?</summary><br>
<table><tr><td>

**Короткий ответ**

Сравнение не полностью симметрично:

**Полный ответ**

Сравнение не полностью симметрично:

- Karma — runner для запуска тестов в реальных браузерах.
- Jest — test framework и runner с assertions, mocks, coverage и обычно DOM-эмуляцией через jsdom.

Jest часто быстрее и проще для unit-тестов благодаря параллельному запуску, watch mode и встроенным инструментам. Karma
дает настоящее браузерное окружение, но обычно запускается и настраивается тяжелее.

Эмуляция DOM не воспроизводит все особенности layout, CSS и browser API. Поэтому даже при Jest/Vitest нужны component
integration и E2E-тесты в реальном браузере для поведения, зависящего от платформы.

</td></tr></table>

</details>

<details>
<summary>В чем разница между Protractor и Cypress?</summary><br>
<table><tr><td>

**Короткий ответ**

Protractor был Angular-ориентированным E2E-инструментом поверх WebDriver и умел автоматически ожидать Angular stability.
Проект Protractor снят с поддержки и не должен выбираться для новых приложений.

**Полный ответ**

Protractor был Angular-ориентированным E2E-инструментом поверх WebDriver и умел автоматически ожидать Angular stability.
Проект Protractor снят с поддержки и не должен выбираться для новых приложений.

Cypress работает через собственный browser runner, дает удобный time-travel UI, автоматические ожидания, network
stubbing и хорошую диагностику. Его модель выполнения отличается от обычного WebDriver и имеет собственные ограничения,
например при работе с несколькими вкладками и некоторыми cross-origin сценариями.

Современная альтернатива также Playwright: он управляет Chromium, Firefox и WebKit, поддерживает несколько контекстов,
вкладок и параллельный запуск.

Для существующего проекта миграция должна сохранять критические сценарии и постепенно заменять Protractor-тесты, а не
переписывать весь набор одним большим изменением.

</td></tr></table>

</details>

### Angular coding questions

<details>
<summary>Что отрендерит компонент с ContentChildren, Directive, QueryList, *ngIf и projected content?</summary><br>
<table><tr><td>

**Короткий ответ**

ngIf здесь использован как legacy structural syntax, который все еще часто встречается в проектах.

**Полный ответ**

`*ngIf` здесь использован как legacy structural syntax, который все еще часто встречается в проектах.

```ts
@Directive({
    selector: '[appItem]',
})
export class ItemDirective {}

@Component({
    selector: 'app-panel',
    template: `
        <p>Найдено: {{ items?.length ?? 0 }}</p>
        <ng-content />
    `,
})
export class PanelComponent {
    protected items: QueryList<ItemDirective> | null = null;

    @ContentChildren(ItemDirective)
    set projectedItems(items: QueryList<ItemDirective>) {
        this.items = items;
    }
}
```

```html
<app-panel>
    <span appItem>А</span>
    <span
        *ngIf="false"
        appItem
    >
        Б
    </span>
    <ng-template>
        <span appItem>В</span>
    </ng-template>
</app-panel>
```

Короткий ответ: отрендерится `Найдено: 1` и текст `А`. Элемент `Б` не создан из-за `*ngIf="false"`, а содержимое
`ng-template` не создается само по себе, поэтому `ContentChildren` видит только один реально спроецированный
`ItemDirective`.

</td></tr></table>

</details>

### Архитектура Angular-приложений

Общие определения feature-first, dependency direction, facade, DTO/domain model и presentational/container components
даны в разделе [«Организация кода»](../frontend-architecture-patterns/index.md). Ниже акцент сделан на том, как провести
эти границы с помощью standalone routes, lazy loading, Angular DI, signals и инструментов monorepo.

<details>
<summary>Какие архитектурные подходы применяются в Angular-приложениях?</summary><br>
<table><tr><td>

**Короткий ответ**

Angular не предписывает единственную архитектуру приложения. Он предоставляет components, Router, DI и reactive APIs, а
команда выбирает границы и правила зависимостей под продукт:

**Полный ответ**

Angular не предписывает единственную архитектуру приложения. Он предоставляет components, Router, DI и reactive APIs, а
команда выбирает границы и правила зависимостей под продукт:

| Подход                           | Основная единица и практическое применение в Angular                                                                                                                  |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Feature-first                    | Код группируется по пользовательским возможностям; общие принципы описаны на [общей странице](../frontend-architecture-patterns/index.md#границы-и-структура-feature) |
| Route-first                      | Standalone routes задают крупные lazy boundaries через `loadComponent()` и `loadChildren()`                                                                           |
| Vertical Slice Architecture      | Один use case хранит рядом route/component, state, data-access и тесты                                                                                                |
| Nx domain scopes и project types | Scope (`employees`) выражает бизнес-владельца, type (`feature`, `data-access`, `ui`, `util`) — техническую роль                                                       |
| Layered Architecture             | UI, application, data-access и model разделены направлением imports                                                                                                   |
| Clean / Hexagonal Architecture   | Сложные domain rules зависят от ports, а HTTP и Angular DI предоставляют adapters                                                                                     |
| DDD и bounded contexts           | Границы библиотек отражают бизнес-язык и ownership, а не только тип файлов                                                                                            |
| Feature-Sliced Design            | `app`, `pages`, `widgets`, `features`, `entities`, `shared` задают уровни и import rules                                                                              |
| Microfrontends                   | Отдельно выпускаемые части интегрируются host-приложением                                                                                                             |
| Angular Enterprise Architecture  | Opinionated набор типов, границ и проверок, предложенный Tomas Trajan                                                                                                 |

Подходы не обязаны конкурировать. Enterprise-приложение может использовать route-first для lazy boundaries,
feature-first для организации кода, vertical slices внутри крупной feature, Nx tags для проверки imports и элементы
Clean Architecture только в доменах со сложными правилами. Название папок без ownership и проверяемого направления
зависимостей ещё не образует архитектуру.

</td></tr></table>

</details>

<details>
<summary>Чем feature-first отличается от route-first?</summary><br>
<table><tr><td>

**Короткий ответ**

Feature-first группирует код по пользовательской возможности независимо от способа входа в неё. Route-first использует
маршруты как основные границы загрузки и lifetime. Поэтому route-first часто является частным случаем feature-first, но
не каждая feature обязана иметь URL: reusable picker или сценарий редактирования может подключаться обычным standalone
component.

**Полный ответ**

Feature-first группирует код по пользовательской возможности независимо от способа входа в неё. Route-first использует
маршруты как основные границы загрузки и lifetime. Поэтому route-first часто является частным случаем feature-first, но
не каждая feature обязана иметь URL: reusable picker или сценарий редактирования может подключаться обычным standalone
component.

```text
src/app/
  employees/
    list/
      employees-list.component.ts
    details/
      employee-details.component.ts
    employee-picker/
      employee-picker.component.ts
    employees.routes.ts
  administration/
    administration.routes.ts
```

```ts
export const routes: Routes = [
    {
        path: 'employees',
        loadChildren: async () =>
            (await import('./employees/employees.routes')).EMPLOYEES_ROUTES,
    },
    {
        path: 'administration',
        loadChildren: async () =>
            (await import('./administration/administration.routes'))
                .ADMINISTRATION_ROUTES,
    },
];

export const EMPLOYEES_ROUTES: Routes = [
    {
        path: '',
        loadComponent: async () =>
            (await import('./list/employees-list.component')).EmployeesListComponent,
    },
    {
        path: ':id',
        loadComponent: async () =>
            (await import('./details/employee-details.component'))
                .EmployeeDetailsComponent,
    },
];
```

`employee-picker` остаётся частью employees domain, хотя не является route. `loadChildren()` создаёт lazy route graph, а
`loadComponent()` подходит для отдельного routed component. Само наличие dynamic import создаёт chunk, но разумная
граница также должна учитывать ownership и частоту совместного использования кода.

</td></tr></table>

</details>

<details>
<summary>Что должно находиться в core Angular-приложения?</summary><br>
<table><tr><td>

**Короткий ответ**

core — application-wide infrastructure и bootstrap concerns:

**Полный ответ**

`core` — application-wide infrastructure и bootstrap concerns:

- authentication/session;
- functional HTTP interceptors;
- runtime configuration через typed `InjectionToken`;
- global error handling;
- logging и telemetry;
- инфраструктурные adapters, используемые всем приложением.

В standalone-приложении `core` не обязан быть `CoreModule`. Чаще это providers и функции конфигурации:

```ts
export const appConfig: ApplicationConfig = {
    providers: [
        provideHttpClient(withInterceptors([authInterceptor, telemetryInterceptor])),
        {provide: ErrorHandler, useClass: AppErrorHandler},
        provideRuntimeConfig(),
    ],
};
```

NgModule-based `CoreModule` — legacy-подход, нужный в старых приложениях или для совместимости с NgModule libraries.

В `core` не следует помещать proposal business rules, compensation calculations, permissions одной feature, feature
stores и справочники одного домена. **Core Dump** возникает, когда `core` означает «важный код» и начинает зависеть от
всех продуктовых областей. Тогда он становится скрытым god module, ломает dependency direction и часто попадает в
initial bundle независимо от реального сценария.

</td></tr></table>

</details>

<details>
<summary>Что должно находиться в shared Angular-приложения?</summary><br>
<table><tr><td>

**Короткий ответ**

В shared помещают код без конкретного бизнес-владельца, с несколькими реальными consumers и стабильным публичным API: UI
primitives, общие pipes/directives, маленькие framework-neutral utilities и технические types. Standalone component
импортируется напрямую; создавать SharedModule ради re-export всех declarables не нужно. Такой module допустим как
legacy-граница старого NgModule-приложения.

**Полный ответ**

В `shared` помещают код без конкретного бизнес-владельца, с несколькими реальными consumers и стабильным публичным API:
UI primitives, общие pipes/directives, маленькие framework-neutral utilities и технические types. Standalone component
импортируется напрямую; создавать `SharedModule` ради re-export всех declarables не нужно. Такой module допустим как
legacy-граница старого NgModule-приложения.

**Shared Dump** — папка, куда отправляют всё, что встретилось дважды или не нашло владельца. В ней смешиваются business
models, HTTP clients, UI и случайные helpers; изменение «общего» кода неожиданно затрагивает несвязанные features.

Перед выносом полезно проверить:

1. Consumers повторяют одно знание или только похожий syntax?
2. Совпадают ли semantics, lifecycle и темп изменений?
3. Кто владеет API и отвечает за breaking changes?
4. Можно ли назвать abstraction без слов `common`, `base` и `helper`?

Если ответы неясны, небольшое дублирование сохраняет независимость и часто дешевле преждевременной abstraction.

</td></tr></table>

</details>

<details>
<summary>Что в Nx означает domain, а что означает feature?</summary><br>
<table><tr><td>

**Короткий ответ**

В Nx обычно полезно классифицировать project двумя независимыми координатами:

**Полный ответ**

В Nx обычно полезно классифицировать project двумя независимыми координатами:

- **scope/domain** отвечает на вопрос «какой бизнес-области принадлежит код»: `employees`, `administration`,
  `compensation`;
- **type** отвечает на вопрос «какую роль выполняет project»: `feature`, `data-access`, `ui`, `util`, иногда `domain`.

```text
libs/
  employees/
    feature-list/
    feature-details/
    data-access/
    ui/
  compensation/
    domain/
    data-access/
```

Например, `scope:employees` и `type:feature` могут быть двумя tags одной library. Правило разрешает employee features
зависеть от `employees:data-access` и общего UI, но запрещает deep import во внутренности `compensation`. Поэтому папки
`features` и `domains` не обязательно конкурируют: domain задаёт business scope, feature — тип building block внутри
него. Конкретные имена менее важны, чем единая классификация и `@nx/enforce-module-boundaries` в CI.

</td></tr></table>

</details>

<details>
<summary>Где должен находиться общий код двух feature?</summary><br>
<table><tr><td>

**Короткий ответ**

Применяют принцип ближайшего общего владельца: поднимают код настолько высоко, насколько нужно реальным consumers, но не
выше.

**Полный ответ**

Применяют принцип ближайшего общего владельца: поднимают код настолько высоко, насколько нужно реальным consumers, но не
выше.

| Кто использует код                          | Предпочтительное место                                     |
| ------------------------------------------- | ---------------------------------------------------------- |
| Два components одной подфичи                | Рядом с подфичей, то есть `feature-local`                  |
| Две подфичи одного route-раздела            | Общая папка или provider внутри родительской route feature |
| Две верхнеуровневые feature одного domain   | `domain-shared` library с владельцем и публичным API       |
| Несколько доменов используют технический UI | `application-shared/ui` или отдельный UI kit               |
| Всё приложение использует инфраструктуру    | `core`/application providers                               |

`feature-local` можно менять вместе с одной feature. `domain-shared` выражает бизнес-знание конкретного bounded context.
`application-shared` не имеет конкретного бизнес-владельца и обслуживает несколько областей. `core` содержит глобальную
инфраструктуру и bootstrap concerns, а не любой повторившийся код.

Два похожих consumers — сигнал проверить abstraction, а не команда немедленно перенести её в `shared` или `core`. Иногда
две маленькие локальные реализации дешевле преждевременного общего API, который связывает разные use cases.

</td></tr></table>

</details>

<details>
<summary>Где хранить состояние, используемое несколькими feature?</summary><br>
<table><tr><td>

**Короткий ответ**

Сначала определяют владельца и lifetime, а затем библиотеку или папку:

**Полный ответ**

Сначала определяют владельца и lifetime, а затем библиотеку или папку:

| Вид состояния            | Типичный владелец и scope                                                     |
| ------------------------ | ----------------------------------------------------------------------------- |
| Component state          | Один component subtree; обычный field или `signal()`                          |
| Feature state            | Feature store, предоставленный component или feature route                    |
| Parent route state       | Provider родительского route, общий для его child routes                      |
| Domain state             | Domain service/cache с явным API и несколькими feature-consumers              |
| Global application state | Session, locale, runtime settings; root provider                              |
| Server state             | Repository/query cache с invalidation, refresh и server как источником истины |
| Workflow state           | Конкретный wizard/review flow; route- или component-scoped store              |

```ts
@Component({
    providers: [FeatureStore],
    templateUrl: './feature.component.html',
})
export class FeatureComponent {
    protected readonly store = inject(FeatureStore);
}
```

```ts
export const PARENT_ROUTES: Routes = [
    {
        path: '',
        providers: [ParentFeatureStore],
        children: [
            {
                path: '',
                loadComponent: () =>
                    import('./list/list.component').then((m) => m.ListComponent),
            },
            {
                path: ':id',
                loadComponent: () =>
                    import('./details/details.component').then((m) => m.DetailsComponent),
            },
        ],
    },
];
```

Расположение файла и lifetime service — разные вещи: service из `libs/employees/data-access` может быть root-scoped,
route-scoped или component-scoped в зависимости от места provider. `providedIn: 'root'` оправдан для одного
application-wide экземпляра, например session или разделяемого cache. Route-level provider безопаснее для фильтров,
выбора и workflow state: экземпляр изолирован от соседних feature и уничтожается вместе с route environment injector.

Server state нельзя автоматически считать workflow state. Список сотрудников может кешироваться domain repository, а
выбранная строка и несохранённые фильтры принадлежат конкретному экрану.

</td></tr></table>

</details>

<details>
<summary>Как организовать зависимости между слоями Angular-приложения?</summary><br>
<table><tr><td>

**Короткий ответ**

Практичное базовое направление imports:

**Полный ответ**

Практичное базовое направление imports:

```text
app -> feature -> data-access -> domain/model -> shared
                 feature -> ui
                 feature -> shared
```

`app` композирует routes и application providers. `feature` координирует use case. `data-access` работает с HTTP,
storage, DTO и adapters. `domain/model` содержит стабильные types и pure rules. `ui` получает данные через inputs и
отдаёт события через outputs. Допустимые стрелки настраивают под проект; важна их однозначность.

Обычно запрещают:

- `feature A` импортировать внутренности `feature B`;
- `shared` зависеть от product feature;
- `domain` зависеть от feature или Angular Router;
- generic `ui` инжектировать feature store;
- `core` зависеть от конкретной продуктовой feature.

Правила должны проверяться автоматически: Nx tags с `@nx/enforce-module-boundaries`, ESLint
`no-restricted-imports`/`eslint-plugin-boundaries`, узкие public entry points, TypeScript project references или
отдельные libraries. Barrel не является защитой сам по себе: lint/build должны запрещать deep imports. Исключение
оформляют явно с владельцем и причиной, иначе документация быстро расходится с реальным dependency graph.

</td></tr></table>

</details>

<details>
<summary>Нужны ли папки ui, data-access, model и util в каждой feature?</summary><br>
<table><tr><td>

**Короткий ответ**

Нет. Структура должна следовать появившимся ответственностям, а не создавать пустые слои заранее. Для небольшого CRUD
экрана достаточно:

**Полный ответ**

Нет. Структура должна следовать появившимся ответственностям, а не создавать пустые слои заранее. Для небольшого CRUD
экрана достаточно:

```text
orders/
  orders.component.ts
  orders.api.ts
```

Когда появляются независимые routes, общий data-access и reusable domain UI, структура может вырасти:

```text
orders/
  feature-list/
  feature-details/
  data-access/
  model/
  ui/
```

Папка `util` особенно легко теряет смысл: лучше имя по назначению, например `price-formatting` или `date-range`. Новый
project/library оправдан, если нужны отдельный public API, dependency rules, ownership или независимая проверка. Один
файл не обязан становиться library только ради симметрии дерева.

</td></tr></table>

</details>

<details>
<summary>Как соотносятся Store, Repository и Facade?</summary><br>
<table><tr><td>

**Короткий ответ**

Это роли, а не обязательный комплект классов:

**Полный ответ**

Это роли, а не обязательный комплект классов:

- **Repository** работает с внешним источником, transport errors и DTO, возвращая model, понятную приложению.
- **Store** владеет состоянием и transitions; наружу обычно отдаёт readonly signals или Observables.
- **Facade** предоставляет UI API пользовательских сценариев и координирует store, repository и side effects.
- **Domain model** содержит business invariants и pure rules, не зависящие от Angular component или HTTP.
- **Form adapter** преобразует domain model в form value и обратно, не заставляя domain model повторять форму.

Общее описание facade и разделения DTO/model есть на
[странице организации кода](../frontend-architecture-patterns/index.md#границы-и-структура-feature). Angular-специфика
заключается в lifetime: facade/store можно предоставить на route, repository-cache — в root, а dependencies получить
через `inject()`.

Для маленькой feature один `OrdersService` может загрузить данные и держать пару signals. Это допустимо, пока у него
одна связная ответственность, узкий API и понятный lifetime. Разделение нужно, когда независимо меняются transport,
state transitions или несколько use cases, а не потому, что архитектурная схема требует три файла.

</td></tr></table>

</details>

<details>
<summary>Что такое Angular Enterprise Architecture Tomas Trajan?</summary><br>
<table><tr><td>

**Короткий ответ**

Это opinionated architecture и набор tooling practices от Tomas Trajan, а не официальный стандарт Angular. Современная
версия подхода ориентирована на standalone APIs, изоляцию features и автоматическую проверку boundaries. В связанных
материалах встречаются building blocks core, layouts, features, ui и patterns, а routes выделяют lazy feature
boundaries.

**Полный ответ**

Это opinionated architecture и набор tooling practices от Tomas Trajan, а не официальный стандарт Angular. Современная
версия подхода ориентирована на standalone APIs, изоляцию features и автоматическую проверку boundaries. В связанных
материалах встречаются building blocks `core`, `layouts`, `features`, `ui` и `patterns`, а routes выделяют lazy feature
boundaries.

Сильные стороны подхода:

- явные типы building blocks и направления зависимостей;
- feature isolation и предсказуемый public API;
- lazy loading через route boundaries;
- ESLint-based validation вместо соглашений только в документации;
- повторяемая структура для нескольких команд.

Ограничения и риски:

- `core` без строгого определения превращается в Core Dump;
- граница между reusable `pattern` и product `feature` бывает неочевидной;
- имя папки не определяет bundling: chunk появляется из реального lazy import graph;
- абсолютный запрет `inject()` в любом UI слишком категоричен — generic UI не должен знать feature store, но DI уместен
  для `ElementRef`, locale, accessibility primitives или theme tokens;
- shared code нельзя определять только количеством consumers: важны semantics, owner и стабильность API.

Подход полезен как стартовая система ограничений, которую команда адаптирует под свои bounded contexts и tooling, а не
как универсальный шаблон для любого размера приложения.

</td></tr></table>

</details>

<details>
<summary>Как выбрать архитектуру для нового Angular-проекта?</summary><br>
<table><tr><td>

**Короткий ответ**

Начинают с минимальной структуры и усложняют её по наблюдаемым причинам:

**Полный ответ**

Начинают с минимальной структуры и усложняют её по наблюдаемым причинам:

| Контекст                      | Практичный старт                                                                                                                        |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Маленькое приложение          | Feature-first, standalone components, локальные services/signals, без формальных application/domain слоёв                               |
| Среднее приложение            | Route-first lazy features, vertical slices, feature-local state, небольшой `shared`                                                     |
| Большое enterprise-приложение | Business scopes, lazy route boundaries, domain-shared libraries, Nx/ESLint boundaries, route-scoped state, selective Clean Architecture |
| Несколько независимых команд  | Monorepo с domain boundaries; microfrontends только при требовании независимого deployment                                              |

Порядок решения на старте:

1. Назвать business areas, owners и критические use cases.
2. Совместить крупные areas с `loadChildren()` boundaries, не дробя каждый component в отдельный chunk.
3. По умолчанию держать state и providers ближе к feature; в root поднять только действительно application-wide state.
4. Зафиксировать разрешённые imports в ESLint/Nx до роста команды.
5. Вводить repository ports, domain layer или facade только там, где есть сложная логика или меняющиеся integrations.
6. Пересматривать границы по dependency graph, времени изменений и ownership, а не ради симметрии папок.

Standalone routing, functional providers, `inject()`, signals и современный control flow уменьшают framework
boilerplate, но сами по себе не выбирают архитектуру.

</td></tr></table>

</details>

<details>
<summary>Какие архитектурные ошибки часто встречаются в Angular?</summary><br>
<table><tr><td>

**Короткий ответ**

Также опасно считать любой lazy route независимой feature: lazy loading описывает момент загрузки, но не ownership и
разрешённые dependencies. Обратная ошибка — сделать всё root-scoped ради переиспользования и затем вручную очищать state
при каждой навигации. Обычно корректный DI scope выражает lifecycle надёжнее такого cleanup protocol.

**Полный ответ**

- Глобальные каталоги `components`, `services`, `models`, скрывающие domain ownership.
- Core Dump и Shared Dump.
- `providedIn: 'root'` для любого состояния, из-за чего фильтры и drafts переживают feature и конфликтуют между tabs.
- Прямые и особенно deep imports между features.
- Один огромный facade/store для несвязанных сценариев.
- Backend DTO, используемый одновременно как form value и domain model.
- Универсальный `BaseService<T>` с CRUD, который стирает endpoints, validation, cache и error semantics.
- Wrapper над каждым компонентом UI-библиотеки без дополнительного контракта или accessibility value.
- Преждевременная Clean Architecture с ports/adapters для простого локального CRUD.
- Архитектурные правила только в wiki без lint/build проверки.

Также опасно считать любой lazy route независимой feature: lazy loading описывает момент загрузки, но не ownership и
разрешённые dependencies. Обратная ошибка — сделать всё root-scoped ради переиспользования и затем вручную очищать state
при каждой навигации. Обычно корректный DI scope выражает lifecycle надёжнее такого cleanup protocol.

</td></tr></table>

</details>

<details>
<summary>Когда выбирать microfrontends для Angular-приложения?</summary><br>
<table><tr><td>

**Короткий ответ**

Размер кодовой базы сам по себе недостаточен. Microfrontends оправданы, когда устойчивые product/domain boundaries
совпадают с независимыми командами, ownership, release cycles и необходимостью отдельных deployments. Если команды всё
равно синхронно тестируют и выпускают продукт, modular monolith с Nx boundaries обычно проще.

**Полный ответ**

Размер кодовой базы сам по себе недостаточен. Microfrontends оправданы, когда устойчивые product/domain boundaries
совпадают с независимыми командами, ownership, release cycles и необходимостью отдельных deployments. Если команды всё
равно синхронно тестируют и выпускают продукт, modular monolith с Nx boundaries обычно проще.

Цена автономии включает runtime integration, совместимость версий Angular и contracts, shared dependencies, routing,
authentication, observability, rollback и согласованность UI. Module Federation или Native Federation решает механизм
загрузки, но не ownership и domain coupling. Нужно заранее определить поведение host при недоступности remote и
совместимость независимо развёрнутых версий.

Подробности про host/remote, route-level и widget-level integration, SSR, security и testing находятся в разделе
[«Micro Frontends»](#micro-frontends); здесь критерий выбора приведён только в архитектурном контексте.

</td></tr></table>

</details>

<details>
<summary>Какую практическую задачу по архитектуре Angular можно дать на интервью?</summary><br>
<table><tr><td>

**Короткий ответ**

Условие

**Полный ответ**

**Условие**

Есть Angular-приложение с разделами `employees`, `administration`, `proposals` и `statistics`.

- `employees` и `administration` используют данные сотрудников;
- `proposals` и `statistics` используют выбранный review;
- у каждого раздела есть собственные фильтры таблиц.

Предложите структуру и объясните:

1. Какие данные должны быть feature-local?
2. Какое состояние может быть domain-shared?
3. Что должно находиться в `core`?
4. Где разместить repositories?
5. Какие зависимости запретить?
6. Где предоставить stores через Angular DI?

**Пример сильного ответа**

Фильтры таблиц принадлежат каждому route-разделу: их держат в query params, если нужны deep links, либо в route-scoped
store. Один общий `TableFiltersStore` в root не нужен. UI selection, dialogs и drafts также остаются feature-local.

Employee entities и cache могут принадлежать `employees/data-access` или отдельной `employees/domain` library с узким
repository API, которое используют `employees` и `administration`. Это не означает, что administration импортирует
components или store employees feature. Выбранный review делают domain-shared только если это действительно общий
business context для proposals и statistics и его lifetime переживает переход между ними. Если selection нужен лишь
одному parent workflow, безопаснее provider на общем parent route; если выбор должен воспроизводиться ссылкой, его id
хранят в URL, а entity загружает repository.

В `core` остаются session/auth, runtime config, interceptors, error reporting и telemetry. Employee и review
repositories находятся в data-access libraries соответствующих domains: они знают DTO и transport, но не table filters.
Запрещают deep imports и зависимости `employees feature -> administration feature`, `shared -> feature`,
`domain -> feature`; разрешённую композицию делает app/parent route.

```ts
export const REVIEW_ROUTES: Routes = [
    {
        path: '',
        providers: [SelectedReviewStore],
        children: [
            {
                path: 'proposals',
                loadChildren: async () =>
                    (await import('./proposals.routes')).PROPOSALS_ROUTES,
            },
            {
                path: 'statistics',
                loadChildren: async () =>
                    (await import('./statistics.routes')).STATISTICS_ROUTES,
            },
        ],
    },
];
```

Каждый routed component или его route получает собственный filters store. `SelectedReviewStore` живёт у ближайшего
общего route-owner. Root provider выбирают только если review является настоящим application-wide context. Ответ должен
обосновывать ownership, lifetime и dependency rules; конкретные названия папок вторичны.

</td></tr></table>

</details>

### Angular libraries и design systems

<details>
<summary>Чем library code отличается от application code?</summary><br>
<table><tr><td>

**Короткий ответ**

Application знает конкретный продукт, routes, backend и окружение. Library должна работать в разных приложениях и
версиях конфигурации.

**Полный ответ**

Приложение может напрямую обращаться к своему backend и знать структуру конкретной страницы. Переиспользуемая библиотека
должна получать подобные зависимости через публичные параметры или DI. Например, компонент таблицы принимает данные и
сообщает о сортировке, а HTTP-запрос остается в приложении. Иначе при подключении в другом продукте придется подменять
внутренние сервисы таблицы.

Библиотека Angular поставляется в виде пакета. В
[Angular Package Format](https://angular.dev/tools/libraries/angular-package-format) описаны entry points, ESM,
декларации типов и частичная компиляция Ivy. Angular-зависимости, необходимые для работы библиотеки, обычно указывают в
`peerDependencies`, чтобы использовать экземпляр Angular потребителя. Совместимость с версией Angular из peer range все
равно надо проверять на настоящем consumer build.

У библиотеки больше требований к обратной совместимости: selector, inputs, outputs, типы, клавиатурное поведение и
заявленные CSS-токены могут стать частью контракта. Тесты должны проверять и эти границы. Локальный import исходников
через TS path alias не заменяет установку собранного npm-пакета: такой alias может скрыть отсутствие нужного файла или
экспорта в артефакте. См. [рекомендации по Angular libraries](https://angular.dev/tools/libraries/creating-libraries).

</td></tr></table>

</details>

<details>
<summary>Что такое pattern library и зачем она нужна?</summary><br>
<table><tr><td>

**Короткий ответ**

Pattern library описывает повторяемые UI patterns, компоненты, states, accessibility rules и примеры использования. В
Angular-мире эту роль часто выполняют Storybook, Docusaurus, documentation site design system или собственные examples.
Она помогает продуктовым командам не изобретать один и тот же интерфейс заново.

**Полный ответ**

Библиотека паттернов описывает не только отдельные компоненты, но и их совместное использование в типичных сценариях.
Например, для формы поиска нужны состояния начальной загрузки, результатов, пустого списка, ошибки и повторной попытки.
Storybook позволяет показать каждое состояние отдельно через story с управляемыми входными данными.

Для такого паттерна зафиксируйте правила клавиатурного управления, сообщения об ошибках и поведение при длинных строках.
Добавьте проверки взаимодействия и доступности; скриншот сам по себе не обнаружит потерю фокуса. Бизнес-запросы остаются
в приложении, а в библиотеке примеры получают данные через публичный контракт.

См. [Storybook: написание stories](https://storybook.js.org/docs/writing-stories) и
[проверки доступности](https://storybook.js.org/docs/writing-tests/accessibility-testing).

</td></tr></table>

</details>

<details>
<summary>Что такое public API Angular library и почему нельзя экспортировать все?</summary><br>
<table><tr><td>

**Короткий ответ**

Public API — imports, components, directives, tokens и types, которые библиотека обещает поддерживать.

**Полный ответ**

Публичный API определяет, к чему потребители могут привязать свой код. В Angular библиотеке это не только TypeScript
exports, но и selector, input/output, DI tokens, типы и документированное поведение компонентов.

У пакета могут быть основной и вторичные entry points. Например, `@demo/ui` экспортирует компоненты, а
`@demo/ui/testing` содержит harness для тестов. Упрощенное представление поля `exports` в уже собранном пакете:

```json
{
    "exports": {
        ".": "./index.js",
        "./testing": "./testing.js"
    }
}
```

В реальном [Angular Package Format](https://angular.dev/tools/libraries/angular-package-format) entry points также
указывают декларации типов и скомпилированные файлы. Сборщик библиотеки генерирует эти пути. Даже если `internal.js`
физически присутствует в пакете, стандартное разрешение модулей Node отклонит импорт `@demo/ui/internal` с
`ERR_PACKAGE_PATH_NOT_EXPORTED`. TypeScript path alias, ведущий напрямую к исходникам, может обойти такую проверку,
поэтому проверяют именно упакованный consumer.

Если экспортировать внутренний helper или тип для удобства, его изменение позже может сломать проекты пользователей.
Экспортировать стоит то, что библиотека намерена документировать, тестировать и поддерживать.

</td></tr></table>

</details>

<details>
<summary>Почему Angular должен быть peerDependency библиотеки?</summary><br>
<table><tr><td>

**Короткий ответ**

peerDependencies сообщает, что библиотека использует Angular instance приложения. Если положить Angular в обычные
dependencies, потребитель может получить дубли framework packages, DI/runtime incompatibility и больший bundle.

**Полный ответ**

Angular-библиотека должна работать с framework-пакетами приложения, а не с собственной копией Angular. Например, если у
библиотеки и приложения окажутся разные экземпляры `@angular/core`, токены DI из одного экземпляра не обязаны совпадать
с токенами из другого. Пакеты Angular, которые библиотека использует, объявляйте в `peerDependencies`.

Диапазон версий должен соответствовать проверенной совместимости. Если заявлено несколько major-версий, соберите
отдельное consumer-приложение с каждой из них, а не только саму библиотеку. `devDependencies` нужны для локальной сборки
и тестов, но их наличие не заменяет peer contract в опубликованном манифесте.

При конфликте peer ranges исправьте зависимость или диапазон после проверки совместимости. Установка с
`--legacy-peer-deps` может скрыть конфликт, но не делает пакеты совместимыми. Проверьте фактическое дерево версий через
`npm ls @angular/core`. См. [создание Angular-библиотек](https://angular.dev/tools/libraries/creating-libraries).

</td></tr></table>

</details>

<details>
<summary>Что такое secondary entry points и когда они нужны?</summary><br>
<table><tr><td>

**Короткий ответ**

Secondary entry point позволяет импортировать отдельную область:

**Полный ответ**

Secondary entry point позволяет импортировать отдельную область:

```ts
import {Button} from 'ui-kit/button';
```

Он полезен для независимых feature packages и optional dependencies. Слишком много entry points увеличивает build,
release и compatibility surface.

Entry points не должны образовывать cycles и импортировать внутренности друг друга в обход публичных границ.

</td></tr></table>

</details>

<details>
<summary>Что такое breaking change и как версионировать библиотеку?</summary><br>
<table><tr><td>

**Короткий ответ**

Breaking change требует изменения кода потребителя: удаление export, изменение selector/input, поведения, CSS contract
или поддерживаемых версий.

**Полный ответ**

Breaking change определяется заявленным публичным контрактом, а не размером diff. Например, удаление `ui-button`,
переименование его input или изменение документированного значения по умолчанию может изменить поведение приложения без
ошибки TypeScript. Сужение поддерживаемого диапазона Angular в `peerDependencies` тоже исключает часть ранее
поддерживаемых потребителей.

По [SemVer 2.0.0](https://semver.org/spec/v2.0.0.html) для стабильного API:

- `1.4.2 → 1.4.3`: совместимое исправление ошибки;
- `1.4.2 → 1.5.0`: новое совместимое API или объявление устаревшего API;
- `1.4.2 → 2.0.0`: несовместимое изменение публичного API.

Версии `0.x` имеют другие гарантии: SemVer не требует стабильности API до 1.0.0. Политику совместимости таких пакетов
стоит описать отдельно.

Например, сначала ввести новый input, оставить старый как совместимый alias, пометить его deprecated в minor-релизе,
затем убрать в следующем major после предупреждения и при необходимости предоставить migration. Проверяют не только
типы, но и шаблоны, CSS-токены, сценарии клавиатуры и supported version matrix. Совместимый consumer предыдущей версии
должен собираться и работать без изменений на patch/minor.

</td></tr></table>

</details>

<details>
<summary>Как проектировать конфигурируемый Angular-компонент?</summary><br>
<table><tr><td>

**Короткий ответ**

Локальные параметры передают inputs. Общую конфигурацию библиотеки предоставляют через typed InjectionToken и provider
factory:

**Полный ответ**

Для повторяемых defaults удобно использовать один типизированный токен. Компонент получает конфигурацию из ближайшего
инжектора, но инстанс может переопределить отдельный параметр через input.

```ts
import {
    Component,
    computed,
    EnvironmentProviders,
    inject,
    InjectionToken,
    input,
    makeEnvironmentProviders,
} from '@angular/core';

export interface UiConfig {
    readonly showIcon: boolean;
    readonly density: 'compact' | 'comfortable';
}

const DEFAULTS: UiConfig = {showIcon: true, density: 'comfortable'};

export const UI_CONFIG = new InjectionToken<UiConfig>('UI_CONFIG', {
    factory: () => DEFAULTS,
});

export function provideUiConfig(config: Partial<UiConfig>): EnvironmentProviders {
    return makeEnvironmentProviders([
        {provide: UI_CONFIG, useValue: {...DEFAULTS, ...config}},
    ]);
}

@Component({
    selector: 'ui-button',
    template: '<button>{{ icon() ? "icon" : "no icon" }}</button>',
})
export class UiButton {
    private readonly config = inject(UI_CONFIG);
    readonly showIcon = input<boolean>();
    readonly icon = computed(() => this.showIcon() ?? this.config.showIcon);
}
```

![Приоритет входного параметра над конфигурацией ближайшего инжектора](assets/library-config-priority.png)

`provideUiConfig({showIcon: false})` можно зарегистрировать в конфигурации приложения или в `Route.providers`.
`EnvironmentProviders` нельзя передать в `Component.providers`. В этом примере новый provider заменяет конфигурацию
целиком, заполняя отсутствующие поля значениями библиотеки. Если нужен частичный override относительно родительской
конфигурации, придется явно получить ее из родительского инжектора.

Важно использовать `??`, а не `||`: при `showIcon=false` компонент должен уважать это значение, даже если глобально
иконки включены. В тесте задают глобальный default, создают компонент, меняют input через
`componentRef.setInput('showIcon', false)` и проверяют результат. Ссылки:
[InjectionToken](https://angular.dev/api/core/InjectionToken),
[EnvironmentProviders](https://angular.dev/api/core/EnvironmentProviders),
[signal inputs](https://angular.dev/guide/components/inputs).

</td></tr></table>

</details>

<details>
<summary>Как проектировать theme, icon и overlay API?</summary><br>
<table><tr><td>

**Короткий ответ**

Для overlay primitives предпочтителен Angular CDK, если библиотека не решает более низкоуровневую задачу.

**Полный ответ**

- Theme API опирается на semantic CSS custom properties/tokens, а не внутренние selectors.
- Icon API принимает понятный identifier или injectable registry и поддерживает tree shaking.
- Overlay API разделяет content, position, lifecycle, focus management и escape/outside click.
- Dialog/dropdown должны иметь keyboard navigation, focus trap/restore и ARIA contract.

Для overlay primitives предпочтителен Angular CDK, если библиотека не решает более низкоуровневую задачу.

</td></tr></table>

</details>

<details>
<summary>Как guidelines помогают design system в Angular?</summary><br>
<table><tr><td>

**Короткий ответ**

Guidelines связывают компоненты design system с реальным использованием в продуктах: naming, inputs/outputs,
accessibility, theming, tokens, layout patterns и правила расширения. Это снижает количество кастомных fork-like решений
и помогает разным командам использовать UI kit одинаково.

**Полный ответ**

Документация дизайн-системы должна объяснять, какой компонент выбирать, как комбинировать компоненты и какие состояния
обязательны. Например, если действие требует подтверждения, правило описывает использование диалога, исходный фокус,
отмену и возврат фокуса после закрытия. API компонента и story показывают реализацию этого поведения.

Стабильный контракт позволяет изменить внутреннюю разметку или тему без переписывания всех продуктовых экранов. Для
настройки используйте предусмотренные параметры и токены, а не селекторы внутренних DOM-узлов библиотеки: они могут
измениться при обновлении. Если сценарий не выражается публичным API, сначала обсудите его добавление в библиотеку,
затем оформите локальное исключение.

Guidelines не заменяют тесты: проверяйте ключевые сценарии потребителя с реальной версией UI kit.

</td></tr></table>

</details>

<details>
<summary>Почему Angular-команде важно документировать отклонения от UI kit или framework?</summary><br>
<table><tr><td>

**Короткий ответ**

Отклонения появляются из-за нестандартных требований, legacy-кода или ограничений продукта. Если их не документировать,
новые разработчики будут копировать workaround как норму. Хорошая документация объясняет причину, область применения и
условия, при которых workaround можно удалить.

**Полный ответ**

Отдельно фиксируйте, зачем понадобилось исключение, какие экраны и версии затронуты и когда его можно убрать. Например,
компонент выбора временно не поддерживает обязательный по продуктовым требованиям режим. Вместо повсеместной правки DOM
команда изолирует адаптер, добавляет ссылку на задачу библиотеки и тест на требуемое поведение.

Когда библиотека добавит публичную поддержку, тест на пользовательский сценарий должен остаться зеленым после удаления
адаптера. Если исключение требуется большинству продуктов, лучше вынести поддержку в общий компонент, а не копировать
адаптер. Документация исключений не должна становиться каталогом разрешенных необоснованных обходов.

![Решение о расширении компонента или временном исключении](assets/design-system-exception.png)

</td></tr></table>

</details>

### `sideEffects` в package.json и tree shaking

<details>
<summary>Что такое tree shaking?</summary><br>
<table><tr><td>

**Короткий ответ**

Tree shaking — это оптимизация сборки, при которой bundler удаляет неиспользуемый код из итогового bundle. Лучше всего
это работает с ES modules, потому что import и export можно анализировать статически.

**Полный ответ**

Tree shaking удаляет код, результат которого не используется и выполнение которого не нужно для поведения программы. ESM
позволяет bundler проследить статические связи между exports и imports.

```ts
export function add(a: number, b: number): number {
    return a + b;
}

export function multiply(a: number, b: number): number {
    return a * b;
}
```

Если приложение использует только `add`, production build может удалить `multiply`. Но если модуль также выполняет
`console.log('loaded')` на верхнем уровне, сам факт импорта имеет наблюдаемый эффект. Удалять этот эффект нельзя без
дополнительных гарантий от автора пакета.

Не путайте tree shaking с lazy loading: первое исключает ненужный код, второе откладывает загрузку нужного кода.
Проверяйте размер именно production bundle и его граф, а не количество импортов в TypeScript. См.
[tree shaking в webpack](https://webpack.js.org/guides/tree-shaking/).

</td></tr></table>

</details>

<details>
<summary>Что такое side effect в JavaScript-модуле?</summary><br>
<table><tr><td>

**Короткий ответ**

Side effect — это действие, которое происходит просто при импорте модуля, даже если его exports не используются.

**Полный ответ**

Side effect — это действие, которое происходит просто при импорте модуля, даже если его exports не используются.

Примеры side effects:

- импорт CSS;
- регистрация polyfill;
- изменение global object;
- изменение prototype;
- регистрация custom element;
- запуск top-level initialization logic;
- добавление global event listener.

Модуль с side effect:

```ts
import './styles.css';

globalThis.__MY_LIBRARY_READY__ = true;
```

Модуль без side effects:

```ts
export function sum(a: number, b: number): number {
    return a + b;
}

export const DEFAULT_SIZE = 16;
```

</td></tr></table>

</details>

<details>
<summary>Что делает <code>"sideEffects": false</code> в <code>package.json</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

"sideEffects": false сообщает bundler, что модули пакета не выполняют важных side effects при импорте. Если exports
модуля не используются, bundler может удалить такой код из production bundle.

**Полный ответ**

Это декларация о поведении модулей пакета, а не инструкция удалить все их содержимое. Сборщик может пропустить
выполнение файла, если из него не используются экспорты и он объявлен свободным от побочных эффектов. Экспорт, который
нужен приложению, сохраняется.

Например, библиотека экспортирует Button и Card из разных файлов. Если приложение выбирает только Button, а модуль Card
не регистрирует ничего при загрузке, сборщик может исключить Card и его неиспользуемые зависимости.

Флаг нельзя ставить для всего пакета, если импорт файла должен подключить стили или зарегистрировать веб-компонент.
Такие файлы перечисляют отдельно в массиве `sideEffects`, причем пути должны соответствовать опубликованному пакету.

![Удаление неиспользуемого модуля и сохранение стилей](assets/side-effects-module.png)

См. [Webpack: tree shaking](https://webpack.js.org/guides/tree-shaking/).

</td></tr></table>

</details>

<details>
<summary>Почему <code>"sideEffects": false</code> помогает уменьшить bundle size?</summary><br>
<table><tr><td>

**Короткий ответ**

Bundler не всегда может сам понять, безопасно ли удалить импортируемый модуль. Флаг "sideEffects": false дает подсказку:
если exports не используются, сам импорт модуля не нужен. Это помогает выкидывать лишний код из production build.

**Полный ответ**

Оптимизации действуют на разных уровнях. В Webpack анализ используемых экспортов помогает минификатору исключать
ненужные объявления внутри подключенного модуля. Метаданные `sideEffects` дополнительно позволяют исключить целый модуль
с его ненужными зависимостями, когда его выполнение не требуется.

Например, импорт Button через общий индекс пакета не обязан включать Card и его тяжелый граф зависимостей. Но если само
создание Button импортирует общую утилиту, она остается в сборке: флаг не отменяет реальные зависимости.

Проверяйте размер именно production-сборки потребителя до и после изменения. Одновременно проверьте, что компонент
сохранил внешний вид и поведение: меньший файл сам по себе не доказывает корректность.

См. [Webpack: оптимизация](https://webpack.js.org/configuration/optimization/#optimizationsideeffects).

</td></tr></table>

</details>

<details>
<summary>Почему этот флаг особенно важен для библиотек?</summary><br>
<table><tr><td>

**Короткий ответ**

Библиотеки часто содержат много независимых компонентов, функций и entry points. Потребитель может импортировать только
одну часть библиотеки, и bundler должен иметь возможность удалить остальное. sideEffects помогает сделать package более
tree-shakable.

**Полный ответ**

Разные приложения используют разные функции одной библиотеки. Например, вторичная точка входа для графиков может
зависеть от большого пакета визуализации. Потребитель Button не должен получать этот пакет лишь из-за общего публичного
API: отдельные entry points и ESM-экспорты помогают сохранить независимый граф зависимостей.

Свойство `sideEffects` не заменяет эти архитектурные границы. Если модуль Button на верхнем уровне импортирует и
использует графики, они останутся в графе. Переносите необязательную интеграцию в отдельную точку входа вместо
объявления ее безопасной для удаления.

Проверяйте опубликованный npm-архив, а не только исходники монорепозитория: метаданные должны соответствовать фактически
поставляемым файлам. Соберите минимального потребителя с одним компонентом и проверьте отсутствие неиспользуемой
интеграции и сохранение необходимых стилей.

</td></tr></table>

</details>

<details>
<summary>Чем опасен неправильный <code>"sideEffects": false</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Если пакет помечен как side-effect-free, но внутри есть важные side effects, bundler может удалить нужный код. Ошибка
может проявиться только в production build: например, пропадут стили, не зарегистрируется polyfill или не выполнится
initialization logic.

**Полный ответ**

Поле `sideEffects` в package.json описывает файлы, которые нельзя удалить только потому, что их экспорты не
используются. Bundler доверяет этой декларации. Например, `import './init'` может зарегистрировать обработчик события,
хотя ничего не возвращает.

В эксперименте с esbuild 0.28.1 пакет экспортировал `Button` и `Input`, а при импорте выполнял
`Object.assign(globalThis, {libraryReady: true})` из отдельного файла. С `sideEffects: false` сборка сохранила
используемый Button, но удалила регистрацию и неиспользуемый Input. Ошибок типизации при этом нет: свойство исчезает уже
на этапе оптимизации.

Безопаснее перечислить файлы с побочными эффектами или вынести регистрацию в явную функцию, которую вызывает приложение.
Не измеряйте успех только по уменьшению размера bundle: сначала проверьте, что необходимая инициализация происходит.

[Документация esbuild](https://esbuild.github.io/api/#tree-shaking).

</td></tr></table>

</details>

<details>
<summary>Какие файлы нельзя бездумно считать side-effect-free?</summary><br>
<table><tr><td>

**Короткий ответ**

Осторожно с файлами, которые:

**Полный ответ**

Осторожно с файлами, которые:

- импортируют CSS;
- регистрируют polyfills;
- меняют `window`, `document`, `globalThis`;
- меняют prototypes;
- регистрируют custom elements;
- добавляют global event listeners;
- запускают top-level initialization;
- патчат поведение сторонних библиотек.

Пример:

```ts
import './polyfill';

interface Array<T> {
    first(): T | undefined;
}

Array.prototype.first = function <T>(this: T[]): T | undefined {
    return this[0];
};
```

Такой файл имеет side effects.

</td></tr></table>

</details>

<details>
<summary>Что делать, если в пакете есть и pure modules, и файлы с side effects?</summary><br>
<table><tr><td>

**Короткий ответ**

Можно указать не false, а массив файлов, которые имеют side effects.

**Полный ответ**

В массиве `sideEffects` перечисляют файлы внутри распространяемого пакета, которые выполняют важный код при импорте.
Например, если после сборки существует отдельный entry point регистрации и CSS-файлы:

```json
{
    "name": "my-library",
    "sideEffects": ["./fesm2022/register.mjs", "**/*.css"]
}
```

Путь `./src/register.ts` не поможет, если источники не входят в опубликованный tarball и регистрация находится в
`fesm2022/register.mjs`. При этом путь должен соответствовать реальному результату сборки: имя FESM зависит от
конфигурации библиотеки.

`sideEffects` не подключает указанные файлы автоматически: в приложении должен существовать соответствующий import,
например `import 'my-library/register'`. Если регистрация спрятана только в ветке графа, которую bundler может целиком
удалить, проверьте и границы entry point. Установите архив из `npm pack` в отдельный consumer и проверьте регистрацию
или стили в production-сборке. См. [sideEffects в webpack](https://webpack.js.org/guides/tree-shaking/).

</td></tr></table>

</details>

<details>
<summary>Почему CSS imports часто указывают в <code>sideEffects</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

CSS import нужен не ради JavaScript export, а ради самого факта подключения стилей. Если bundler удалит такой import, UI
может сломаться.

**Полный ответ**

Импорт `import './theme.css'` загружает правила стилей без использования экспортов. Webpack при неверной аннотации может
отбросить CSS; другие сборщики и версии не обязаны вести себя идентично.

```json
{
    "sideEffects": ["**/*.css", "**/*.scss"]
}
```

Указывайте расширения и пути файлов, которые действительно попадают в опубликованный npm-пакет. Если Sass компилируется
в один CSS, для потребителя важен именно итоговый CSS. Остальные файлы пакета такая декларация помечает как свободные от
побочных эффектов, поэтому не забывайте о JS-регистрации и polyfill.

Проверка: импортировать один компонент в минимальном consumer-приложении, собрать production с tree shaking и убедиться,
что ожидаемое CSS-правило осталось в выходных файлах и применяется. Наличие CSS в исходниках пакета само по себе этого
не гарантирует.

[Webpack: tree shaking и стили](https://webpack.js.org/guides/tree-shaking/).

</td></tr></table>

</details>

<details>
<summary>Как выглядит пример pure package?</summary><br>
<table><tr><td>

**Короткий ответ**

Pure package экспортирует функции или значения и не выполняет важный код при импорте.

**Полный ответ**

Pure package экспортирует функции или значения и не выполняет важный код при импорте.

```ts filename="src/math.ts"
export function add(a: number, b: number): number {
    return a + b;
}

export function multiply(a: number, b: number): number {
    return a * b;
}
```

```json
{
    "name": "date-utils",
    "type": "module",
    "sideEffects": false
}
```

Если приложение использует только `add`, bundler может удалить `multiply`.

</td></tr></table>

</details>

<details>
<summary>Как выглядит package с CSS side effect?</summary><br>
<table><tr><td>

**Короткий ответ**

Если поставить "sideEffects": false, bundler может удалить CSS import в некоторых сценариях.

**Полный ответ**

В библиотеке можно оставить стили рядом с компонентами и подключать только нужные:

```ts filename="src/button.ts"
import './button.css';

export const Button = 'button';
```

```ts filename="src/index.ts"
export {Button} from './button';
export {Input} from './input';
```

```json
{
    "name": "ui-kit",
    "sideEffects": ["**/*.css"]
}
```

Здесь CSS отмечен как исключение, остальные модули должны быть безопасны для удаления. В webpack такая структура
позволяет сохранить стили используемого Button, но убрать неиспользуемую ветку Input. Не рассчитывайте на одинаковый
результат во всех сборщиках: проверяйте артефакты своего production build.

Глобальная тема, которую приложение подключает независимо от компонентов, лучше оформляется отдельным экспортируемым CSS
entry point. Тогда потребитель явно пишет `import 'ui-kit/theme.css'`, а публичный JS API не скрывает обязательную
загрузку всей темы.

</td></tr></table>

</details>

<details>
<summary>Почему barrel file может неожиданно иметь side effect?</summary><br>
<table><tr><td>

**Короткий ответ**

Barrel file выглядит как простой public API, но любой top-level import в нем выполняется при импорте entry point.

**Полный ответ**

Barrel с реэкспортами может иметь транзитивный эффект:

```ts filename="src/index.ts"
import './init';

export {Button} from './button';
export {Input} from './input';
```

```ts filename="src/init.ts"
Object.assign(globalThis, {libraryReady: true});
```

В esbuild 0.28.1 при `import {Button} from 'ui-kit'` и `sideEffects: false` итоговый JS не содержит `libraryReady`. Если
явно перечислить `./index.ts` и `./init.ts` в sideEffects, регистрация сохраняется, а неиспользуемый Input по-прежнему
удаляется. Для опубликованной библиотеки пути должны соответствовать реальным JS-файлам в архиве.

![Что остается в сборке при разных декларациях побочных эффектов](assets/side-effects-registration.png)

Если регистрация нужна не всем потребителям, лучше экспортировать функцию `initialize()` из отдельного entry point. Ее
вызов станет явной зависимостью приложения; обычные реэкспорты компонентов останутся чистыми.

</td></tr></table>

</details>

<details>
<summary>Как <code>sideEffects</code> связан с Angular providers?</summary><br>
<table><tr><td>

**Короткий ответ**

Фабрики providers обычно не являются side effects, если они просто экспортируются из файла. Side effect появляется, если
код выполняется сразу при импорте модуля, а не тогда, когда Angular реально использует provider.

**Полный ответ**

У DI и bundler разные моменты работы. Объявление provider в функции не запускает эту функцию при импорте. Вызов функции
формирует конфигурацию, а Angular создает значение `useFactory` при первом запросе токена в конкретном injector.

```ts
const COUNTER = new InjectionToken<number>('counter');
let calls = 0;

export function provideCounter(): Provider[] {
    return [{provide: COUNTER, useFactory: () => ++calls}];
}
```

Если зарегистрировать эти providers в двух отдельных environment injectors, каждый получит собственное кешированное
значение. Вызов `provideCounter()` сам по себе еще не увеличивает счетчик. А `useValue: ++calls` вычислил бы значение
уже при формировании объекта.

Есть исключение с явным запуском: `provideEnvironmentInitializer(() => inject(COUNTER))` запросит токен при создании
environment injector, даже если его не запрашивает ни один компонент. Это ожидаемый эффект регистрации initializer, а не
обязательное выполнение при импорте ES-модуля.

[DI providers](https://angular.dev/guide/di/defining-dependency-providers),
[provideEnvironmentInitializer](https://angular.dev/api/core/provideEnvironmentInitializer).

![Когда вычисляется значение provider](assets/provider-evaluation.png)

</td></tr></table>

</details>

<details>
<summary>Почему важно не выполнять тяжелую логику на top-level в Angular library?</summary><br>
<table><tr><td>

**Короткий ответ**

Top-level код выполняется сразу при импорте модуля. Это может мешать tree shaking, SSR и тестам. Для библиотек лучше
экспортировать функции, providers, классы и components, а выполнение логики оставлять приложению.

**Полный ответ**

Импорт ES-модуля выполняет его код верхнего уровня. Даже приложение, которое только импортировало функцию, может
получить исключение еще до создания Angular injector.

```ts
// Ошибка при импорте в Node.js, где нет window.
export const width = window.innerWidth;
```

Перенесите чтение в функцию, которую вызывает владелец поведения. Для серверного окружения задайте явный вариант
результата:

```ts
export function readWidth(): number | null {
    return typeof window === 'undefined' ? null : window.innerWidth;
}
```

Если функция нужна компоненту для DOM-измерения, вызывайте ее после рендера в браузере (например, через
`afterNextRender`), а не формируйте отличающееся начальное дерево на сервере и клиенте. Для подписок и глобальных
listeners дополнительно нужен владелец teardown.

Вынесение действий из top-level помогает импортировать библиотеку в изолированном тесте. Оно не дает автоматического
освобождения ресурсов и не доказывает SSR-совместимость: нужно проверить сам вызов функции и гидратацию.

[Angular: server-side rendering](https://angular.dev/guide/ssr).

</td></tr></table>

</details>

<details>
<summary>Почему пакет может попадать в bundle, хотя его компонент напрямую не используется?</summary><br>
<table><tr><td>

**Короткий ответ**

Возможные причины:

**Полный ответ**

Возможные причины:

- пакет импортируется через barrel file;
- есть top-level side effects;
- bundler не уверен, что import можно удалить;
- `package.json` не содержит `sideEffects`;
- используется CommonJS;
- приложение импортирует слишком широкий entry point;
- dependency попала через другой используемый export.

Проверять нужно dependency graph и реальные imports consumer-приложения, а не только исходный код компонента.

</td></tr></table>

</details>

<details>
<summary>Как проверить, что <code>"sideEffects": false</code> реально уменьшает bundle?</summary><br>
<table><tr><td>

**Короткий ответ**

Нужно собрать production build и сравнить bundle stats до и после изменения.

**Полный ответ**

Сравнивайте одну и ту же точку входа приложения, версии зависимостей, оптимизации и тип сборки. Например, для Angular
application builder можно получить метаданные командой `ng build --configuration production --stats-json` и
проанализировать initial и lazy chunks отдельно. Для esbuild доступны `metafile` и `analyzeMetafile`, а для webpack —
его собственный stats JSON.

В небольшом тесте esbuild 0.28.1 пакет экспортировал используемую строку и отдельный файл регистрации темы, который
импортировался ради эффекта. При неизменном entry point результаты minified Node.js bundle получились такими:

| Настройка `sideEffects`              | Байт | Тема зарегистрирована |
| ------------------------------------ | ---- | --------------------- |
| `true`                               | 165  | Да                    |
| `false`                              | 117  | Нет                   |
| Явный список двух файлов с эффектами | 165  | Да                    |

Это результат конкретного синтетического теста, не прогноз экономии в Angular-приложении. Меньший bundle во второй
строке означал регрессию. Сравнение размеров проверяет стоимость, а запуск результирующей сборки проверяет необходимый
эффект. Для UI дополнительно проверьте реальное применение CSS и ленивую загрузку.

[esbuild: metafile](https://esbuild.github.io/api/#metafile).

</td></tr></table>

</details>

<details>
<summary>Как проектировать библиотеку, чтобы она хорошо tree-shaking-илась?</summary><br>
<table><tr><td>

**Короткий ответ**

"sideEffects": false помогает, но не исправляет архитектуру пакета, если public API тянет лишние imports.

**Полный ответ**

- использовать ES modules;
- избегать top-level side effects;
- не смешивать initialization logic и public exports;
- делать secondary entry points;
- не экспортировать все через один тяжелый entry point;
- правильно настроить `exports`;
- правильно указать `sideEffects`;
- проверять production bundle в consumer-приложении.

`"sideEffects": false` помогает, но не исправляет архитектуру пакета, если public API тянет лишние imports.

</td></tr></table>

</details>

<details>
<summary>Как secondary entry points помогают bundle size?</summary><br>
<table><tr><td>

**Короткий ответ**

Secondary entry points позволяют импортировать отдельные части библиотеки:

**Полный ответ**

Secondary entry points позволяют импортировать отдельные части библиотеки:

```ts
import {Button} from 'ui-kit/button';
import {Input} from 'ui-kit/input';
```

Это может быть лучше, чем один большой entry point, который тянет много лишнего кода.

Secondary entry points полезны, когда части пакета независимы: например, `button`, `input`, `date-utils` или
`analytics`.

</td></tr></table>

</details>

<details>
<summary>Как безопасно добавить <code>"sideEffects": false</code> в библиотеку?</summary><br>
<table><tr><td>

**Короткий ответ**

Главная идея: сначала доказать, какие файлы действительно pure, и только потом менять package.json.

**Полный ответ**

Проверять нужно публикуемый пакет, а не только исходный workspace: после сборки пути файлов могут измениться. Распакуйте
результат `npm pack` и проверьте `package.json`, `exports`, ES-модули и отдельно файлы, выполняющие код при импорте.

Типичный порядок:

1. Создать baseline consumer с используемой функцией, стилями и регистрацией, если они есть.
2. Собрать production bundle с прежним значением `sideEffects`.
3. Установить кандидат, пометив только действительно необходимые файлы с побочными эффектами, и повторить ту же сборку.
4. Запустить оба bundle и сравнить необходимое поведение и размер. Проверить ленивый маршрут, SSR и браузерные эффекты
   там, где они поддерживаются пакетом.

Сделайте отрицательный контроль: временно убрать файл регистрации из списка и убедиться, что проверка регистрации
действительно падает. Иначе зеленый тест может лишь подтверждать, что приложение загрузилось, но не что сохранился
конкретный side effect.

Не переносите автоматически glob из `src/`: он должен соответствовать реальным путям внутри npm-архива. Если часть
эффектов невозможно надежно классифицировать, безопаснее пока оставить `sideEffects: true`.

[webpack: sideEffects](https://webpack.js.org/guides/tree-shaking/#mark-the-file-as-side-effect-free).

</td></tr></table>

</details>

<details>
<summary>Что спросить на code review, если в PR добавляют <code>"sideEffects": false</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Стоит проверить не только уменьшение bundle size, но и безопасность изменения:

**Полный ответ**

Стоит проверить не только уменьшение bundle size, но и безопасность изменения:

- есть ли в пакете top-level side effects;
- есть ли CSS или polyfill imports;
- есть ли регистрация custom elements;
- есть ли global listeners;
- есть ли изменения prototypes или global objects;
- проверяли ли production build consumer-приложения;
- сравнили ли bundle stats до и после;
- не сломается ли SSR;
- нужно ли указать массив side-effect files вместо `false`.

На review важно просить evidence: stats, production build и короткий список файлов, которые считаются side-effectful.

</td></tr></table>

</details>

<details>
<summary>Какой короткий вывод по <code>sideEffects</code> и tree shaking?</summary><br>
<table><tr><td>

**Короткий ответ**

sideEffects — это contract между package author и bundler. Он может заметно уменьшить bundle size, но неправильная
настройка ломает production build. Для библиотек безопасная стратегия такая: ESM, маленькие entry points, минимум
top-level логики, явный список side-effect files и проверка результата в consumer-приложении.

**Полный ответ**

Bundler анализирует, какие exports использует приложение, и может исключить целые модули из графа зависимостей. Поле
`sideEffects` сообщает, какие файлы нельзя исключать только на основании отсутствия используемых exports.

Например, библиотека импортирует CSS ради его применения. Если объявить весь пакет свободным от побочных эффектов,
production-сборка может удалить этот импорт. Файл со стилями нужно оставить в списке исключений:

```json
{
    "sideEffects": ["**/*.css"]
}
```

Проверь также опубликованные JS-файлы, которые регистрируют custom elements или меняют глобальное состояние при импорте:
их тоже необходимо перечислить, если они есть. Список состоит из путей внутри распространяемого пакета, а не только
путей исходников. При приемке установи собранный пакет в отдельное приложение, создай production bundle и проверь не
только его размер, но и наличие примененных стилей и необходимой регистрации.

[Документация webpack: tree shaking](https://webpack.js.org/guides/tree-shaking/).

</td></tr></table>

</details>

<details>
<summary>Зачем Angular library нужны migrations и schematics?</summary><br>
<table><tr><td>

**Короткий ответ**

Schematics автоматизируют изменения workspace и consumer code. Migration нужна, когда новая версия меняет API,
selectors, imports или конфигурацию.

**Полный ответ**

У schematics три разные точки входа: `ng add` помогает подключить библиотеку, `ng generate` создает ее артефакты, а
`ng update` запускает подходящие versioned migrations при обновлении пакета. В опубликованном package.json библиотека
указывает соответствующие коллекции (`schematics` для generate, `ng-update.migrations` для update). Код исполняется
через CLI при явной операции разработчика, а не при импорте компонента в браузере.

Допустим, библиотека переименовала экспорт OldButton в NewButton. Миграция может заменить только имя импорта и оставить
локальное имя, чтобы не переписывать все его использования:

```ts
import {Tree} from '@angular-devkit/schematics';
import ts from 'typescript';

export function migrate(tree: Tree, path: string): void {
    const source = ts.createSourceFile(
        path,
        tree.readText(path),
        ts.ScriptTarget.Latest,
        true,
    );
    const update = tree.beginUpdate(path);

    for (const statement of source.statements) {
        if (
            !ts.isImportDeclaration(statement) ||
            !ts.isStringLiteral(statement.moduleSpecifier) ||
            statement.moduleSpecifier.text !== 'ui-kit'
        ) {
            continue;
        }

        const bindings = statement.importClause?.namedBindings;

        if (!bindings || !ts.isNamedImports(bindings)) {
            continue;
        }

        for (const element of bindings.elements) {
            const imported = element.propertyName ?? element.name;

            if (imported.text !== 'OldButton') {
                continue;
            }

            const replacement = element.propertyName
                ? 'NewButton'
                : 'NewButton as OldButton';

            update.remove(imported.getStart(source), imported.getWidth(source));
            update.insertLeft(imported.getStart(source), replacement);
        }
    }

    tree.commitUpdate(update);
}
```

Это узкий пример обработки одного файла с named imports, не готовая миграция всего workspace. Re-exports, namespace
imports, шаблоны, динамический import и неоднозначные случаи требуют отдельного анализа. Правило обхода workspace должно
ограничивать изменяемые проекты и файлы; нерешенные случаи нужно сообщать разработчику.

Тест на виртуальном `Tree` проверяет, что сохранились комментарии, alias, type-only imports и импорт одноименного
экспорта из другого пакета. Повторный запуск оставляет результат неизменным. Простая глобальная замена текста ломает эти
контракты. При реальном выпуске дополнительно проверяют обновление consumer с предыдущей поддерживаемой версии, сборку
после миграции и повторный запуск; CLI может также форматировать измененные файлы.

[Angular: schematics for libraries](https://angular.dev/tools/cli/schematics-for-libraries),
[generating code using schematics](https://angular.dev/tools/cli/schematics).

![Миграция меняет только имя импорта конкретной библиотеки](assets/schematic-import-migration.png)

</td></tr></table>

</details>

<details>
<summary>Как документировать и тестировать component library?</summary><br>
<table><tr><td>

**Короткий ответ**

Для каждого public component нужны:

**Полный ответ**

Для public component полезно документировать не каждое поле исходника, а контракт, на который опирается потребитель:
imports/providers, inputs/outputs, клавиатуру, accessibility, theming, ограничения и изменения API.

Для Datepicker, например, нужны несколько независимых проверок:

- Тест компонента проверяет выбор даты, disabled состояние и событие изменения, используя реальный шаблон.
- Тест с FormControl проверяет начальное значение, запись из модели, ввод пользователя и передачу touched/disabled.
- Браузерный сценарий проверяет открытие календаря, фокус, выбор с клавиатуры и закрытие; DOM-эмуляция не подтверждает
  реальный layout и порядок focus.
- Отдельный consumer устанавливает собранный пакет, импортирует его публичный entry point и проходит production build.
  Это ловит ошибку упаковки, которую import прямо из исходников не обнаружит.

Если библиотека предоставляет публичный Component Harness, он тоже является контрактом: убедитесь, что метод выбора
действительно взаимодействует с control и что getValue читает наблюдаемое состояние. Не делайте harness оберткой над
вызовом приватного метода. Для CDK overlay, который рендерится вне host fixture, у TestbedHarnessEnvironment есть
`documentRootLoader(fixture)`; обычный loader ограничен деревом fixture.

Demo показывает сценарий и позволяет проверить интеграцию, но без assertions не сообщает, что результат изменился при
рефакторинге. К каждой обнаруженной регрессии добавляйте проверку на самом дешевом уровне, способном ее воспроизвести.

[Angular: creating component harnesses](https://angular.dev/guide/testing/creating-component-harnesses),
[using component harnesses](https://angular.dev/guide/testing/using-component-harnesses).

</td></tr></table>

</details>

<details>
<summary>Почему <code>"sideEffects": false</code> не заменяет хорошую архитектуру пакета?</summary><br>
<table><tr><td>

**Короткий ответ**

Этот флаг только дает bundler подсказку. Если пакет устроен как один большой entry point с тяжелыми imports,
неаккуратными barrels и top-level initialization, tree shaking все равно может быть хуже. Хорошая библиотека должна быть
спроектирована для статического анализа.

**Полный ответ**

`sideEffects: false` позволяет исключать неиспользуемые модули, но не убирает код, от которого зависит используемый
export. Например, если маленькая кнопка импортирует весь registry графиков, тяжелый графический код может остаться в
bundle даже при корректно указанном флаге.

В Angular Package Format entry point обычно представлен плоским ES-модулем. Разделите независимые области по публичным
secondary entry points, например `ui-kit/button` и `ui-kit/charts`. Из кнопки импортируйте только ее реальные
зависимости. Barrels сами по себе не мешают tree shaking, пока остаются статически анализируемыми и не тянут
обязательное выполнение лишнего кода.

Функции подключения feature providers лучше вызывать явно из приложения, а не запускать глобальную инициализацию при
импорте. Проверьте маленькое приложение, которое использует только кнопку: в начальном графе не должно быть кода
графиков, если он ей не нужен. При добавлении графиков сравните отдельный lazy chunk. См.
[Angular Package Format](https://angular.dev/tools/libraries/angular-package-format).

![Границы независимых точек входа библиотеки](assets/package-entry-graph.png)

</td></tr></table>

</details>

### Micro Frontends

Практический пример: [`examples/angular/mfe`](/examples/angular/mfe/movie-ticket/index.html).

В этом демо можно увидеть:

- host/shell приложение [`movie-ticket`](/examples/angular/mfe/movie-ticket/index.html);
- remote widgets [`movies`](/examples/angular/mfe/movies/index.html) и
  [`ticket-availability`](/examples/angular/mfe/ticket-availability/index.html);
- federation manifest и `remoteEntry.json`;
- runtime loading и host orchestration через Angular inputs/outputs;
- независимые loading/error states и fallback UI;
- SSR-safe browser-only mounting через `afterNextRender()`.

Инструкции по запуску находятся в [`examples/angular/mfe/README.md`](../../../apps/angular/mfe/README.md).

### Базовые понятия

<details>
<summary>Что такое микрофронтенды и какую проблему они решают?</summary><br>
<table><tr><td>

**Короткий ответ**

Микрофронтенды разделяют frontend на автономные части, за которые могут отвечать разные команды. Они помогают независимо
разрабатывать и выпускать крупные продуктовые области, но добавляют распределенные контракты, инфраструктуру и риски
времени выполнения.

**Полный ответ**

Микрофронтенд выделяет не просто папку с компонентами, а область продукта с собственным жизненным циклом. Например,
каталог и оформление заказа могут выпускаться разными командами; оболочка объединяет их навигацию и внешний вид.

Для независимости нужен контракт: например, каталог сообщает идентификатор выбранного товара, а не передает внутренний
store оформления заказа. Если оба приложения требуют синхронного изменения этого store, отдельные сборки не дают
независимых релизов.

Раздельная доставка добавляет сетевые ошибки, матрицу совместимости и ответственность за мониторинг. Начинать стоит с
границ доменов, затем проверять, нужна ли отдельная доставка.

</td></tr></table>

</details>

<details>
<summary>Что такое shell/host application?</summary><br>
<table><tr><td>

**Короткий ответ**

Host — приложение-контейнер. Оно задает общий layout, навигацию, интеграционные контракты и загружает remote-модули или
виджеты, а также обрабатывает их loading и error states.

**Полный ответ**

Оболочка принадлежит общему приложению: определяет маршрут, предоставляет разрешенный контекст и монтирует нужный
виджет. Remote отвечает за собственную предметную область. Например, при недоступности виджета рекомендаций оболочка
продолжает показывать каталог и позволяет повторить загрузку.

Упрощенная модель загрузчика (не API конкретной federation-библиотеки) проверяет совместимость до монтирования:

```ts
type Remote = {contract: number; render(): string};

async function load(loadRemote: () => Promise<Remote>): Promise<string> {
    try {
        const remote = await loadRemote();

        if (remote.contract !== 1) {
            return 'Виджет недоступен';
        }

        return remote.render();
    } catch {
        return 'Виджет недоступен';
    }
}
```

Контракт версии здесь иллюстративный: в реальном приложении отдельно проверяют формат данных и поддерживаемые версии.
Ошибка необязательного remote не должна ломать навигацию или другие виджеты.

![Оболочка загружает независимые области и показывает запасной экран](assets/microfrontend-shell-contract.png)

</td></tr></table>

</details>

<details>
<summary>Что такое remote application?</summary><br>
<table><tr><td>

**Короткий ответ**

Remote — отдельно собираемое приложение, которое публикует доступные host части через federation metadata. Оно должно
иметь явный публичный контракт и по возможности не зависеть от внутренних деталей host.

**Полный ответ**

Remote публикует только поддерживаемый интерфейс. Например, команда заказов предоставляет маршрут или функцию
монтирования. Оболочка знает публичное имя экспорта и версию контракта, но не импортирует приватные сервисы заказов.

Federation metadata описывает доступные части и загрузку, а не бизнес-совместимость данных. Даже если entry доступен и
модуль успешно загрузился, новая форма payload может нарушить поведение host. Проверяют и доставляемые chunks, и
контракт экспортируемого интерфейса.

Если remote использует общую библиотеку, ее версия и политика совместного использования должны быть согласованы. Иначе
приложение может загрузить несовместимый экземпляр зависимости или не запуститься.

</td></tr></table>

</details>

<details>
<summary>Что такое independent deployment?</summary><br>
<table><tr><td>

**Короткий ответ**

Это возможность выпустить remote без обязательной пересборки и публикации host или других remote. Для этого нужны
совместимые контракты, отдельные pipelines, контролируемые URL и стратегия rollback.

**Полный ответ**

Независимый релиз означает, что одна команда может сменить версию своей области, пока остальные остаются на прежних
версиях. Например, host читает manifest, где указана версия каталога, а новая версия заказов публикуется по отдельному
immutable URL.

После сборки проверяют совместимость с поддерживаемыми версиями host, публикуют все chunks и только затем меняют
указатель на entry. Возврат указателя позволяет следующим загрузкам получить предыдущую версию. Уже работающая вкладка
не обязана автоматически переключаться: модуль загружен и может сохранять состояние.

Если изменения требуют одновременно обновить host и remote, независимость нарушена. Изменение контракта выполняют
совместимыми этапами.

</td></tr></table>

</details>

<details>
<summary>Чем микрофронтенд отличается от обычного lazy-loaded Angular route?</summary><br>
<table><tr><td>

**Короткий ответ**

Lazy route остается частью одной сборки и одного release-процесса. Микрофронтенд может собираться, размещаться и
загружаться отдельно, поэтому его версия и доступность не обязательно совпадают с host.

**Полный ответ**

Обычный Angular lazy route загружает chunk по требованию: например, страницу настроек только после перехода. Но chunk и
основной bundle относятся к одному релизу, даже если сеть получает их в разное время.

У remote отдельный выпуск: текущая версия оболочки может встретить более новый remote. Помимо ошибок загрузки нужны
проверки совместимости и стабильный сценарий при недоступном модуле.

Lazy loading уменьшает начальную загрузку без добавления независимого контура публикации. Если задача только в размере
начального bundle или разделении маршрутов, отдельная доставка обычно не нужна.

</td></tr></table>

</details>

<details>
<summary>Какие границы микрофронтендов бывают: route-level, widget-level, domain-level?</summary><br>
<table><tr><td>

**Короткий ответ**

Route-level делит приложение по страницам, widget-level встраивает независимые блоки в одну страницу, domain-level
следует бизнес-областям. Domain boundary описывает ответственность, а route и widget — способ композиции UI.

**Полный ответ**

Разделение по маршрутам описывает точку входа: например, '/orders' загружает область заказов. Встраиваемый виджет
работает внутри общей страницы, например, блок истории покупок. Доменная граница определяет, какая команда владеет
бизнес-правилами и данными; она может включать несколько маршрутов и виджетов.

У виджета требуется согласовать размеры, фокус, состояния загрузки и ошибки, тогда как отдельная страница владеет
большей частью своего UI. Общие операции, например навигация, передают через контракт оболочки.

Сначала выделяйте домен по ответственности. Если делить только по визуальным блокам, одна операция может вынуждать
координировать релизы множества команд.

</td></tr></table>

</details>

<details>
<summary>Чем route-level federation отличается от widget-level federation?</summary><br>
<table><tr><td>

**Короткий ответ**

Route-level загружает крупный экран при навигации и обычно проще изолирует команды. Widget-level компонует несколько
remote на одной странице, поэтому требует более точной оркестрации, layout-контрактов и независимых состояний ошибки.

**Полный ответ**

При route-level навигатор выбирает одну крупную область. Например, переход к заказам монтирует ее страницу, а переход в
каталог уничтожает ее согласно контракту жизненного цикла.

При widget-level на одной странице могут одновременно запускаться рекомендации, баланс и история. Оболочка распределяет
место и показывает отдельные skeleton/error состояния; сбой рекомендаций не блокирует баланс.

Второй вариант увеличивает количество параллельных загрузок и взаимодействий, требует договориться о фокусе и отмене при
размонтировании. Выбирают его там, где действительно нужна независимая композиция на одном экране.

</td></tr></table>

</details>

<details>
<summary>Когда микрофронтенды оправданы, а когда это лишнее усложнение?</summary><br>
<table><tr><td>

**Короткий ответ**

Они оправданы при нескольких автономных командах, независимых release cycles и устойчивых domain boundaries. Для
небольшой команды, единого продукта и общего деплоя modular monolith обычно дешевле и надежнее.

**Полный ответ**

Рассмотрите независимые релизы, если несколько команд регулярно блокируют друг друга и работают над устойчивыми
продуктовыми областями. Например, команда каталога выпускает изменения ежедневно, а платежная команда отвечает за
отдельный цикл приемки.

До перехода проверьте, можно ли убрать блокировки модульными границами, владельцами и CI. Независимая доставка оправдана
только если ее выгода превышает стоимость поддержки контрактов, совместимости, наблюдаемости, rollback и дополнительной
загрузки.

Если единственная команда выпускает приложение целиком, modular monolith дает совместную проверку типов и простой
деплой, сохраняя изоляцию логики.

</td></tr></table>

</details>

<details>
<summary>Почему микрофронтенды часто сложнее монолита?</summary><br>
<table><tr><td>

**Короткий ответ**

В монолите компилятор и единая сборка проверяют большую часть связей заранее. В микрофронтендах часть ошибок проявляется
только при интеграции конкретных независимо развернутых версий через сеть.

**Полный ответ**

Модульный монолит компилирует конкретные версии всех модулей вместе. При отдельной доставке host и remote могут
использовать разные версии контракта: успешная сборка каждого проекта не доказывает успешность их совместного запуска.

Например, новый remote больше не поддерживает событие, которое ожидает старый host. Без contract tests ошибка
обнаружится только после загрузки в браузере. Независимые сетевые запросы также создают частичные отказы: оболочка
загрузилась, а remote entry или chunk недоступен.

Чтобы ограничить эту сложность, поддерживают совместимую матрицу версий, проверяют реальные опубликованные artifacts и
отслеживают ошибки по имени и версии remote.

</td></tr></table>

</details>

<details>
<summary>Какие минусы есть у микрофронтенд-архитектуры?</summary><br>
<table><tr><td>

**Короткий ответ**

Основные минусы: сложнее локальная разработка, тестирование, наблюдаемость, versioning, shared state, согласование UX,
SSR и rollback. Также возможны дубли dependencies и дополнительная задержка runtime-загрузки.

**Полный ответ**

Отдельные сборки создают больше релизных вариантов: тестировать нужно поддерживаемые комбинации host и remote, а также
случаи, когда загрузка или монтирование не завершились. Например, сломанный виджет на общей странице не должен
блокировать оформление заказа.

Дублированные библиотеки увеличивают объем загрузки; shared-конфигурация уменьшает дублирование, но добавляет
зависимость от совместимости версий. Общий store или глобальный CSS могут незаметно связать команды.

Наблюдаемость должна различать ошибки загрузки, монтирования и бизнес-контракта. Без измеряемой автономности и времени
релизов дополнительная инфраструктура может стоить дороже, чем единая сборка.

</td></tr></table>

</details>

### Native Federation и runtime loading

<details>
<summary>Что такое Native Federation?</summary><br>
<table><tr><td>

**Короткий ответ**

Native Federation — подход к runtime-композиции приложений на основе стандартных ES modules и import maps. Инструменты
генерируют metadata и согласуют shared dependencies, а браузер загружает модули без webpack runtime.

**Полный ответ**

Native Federation позволяет публиковать части приложения отдельно: сборщик выпускает обычные ESM-файлы и метаданные, а
host определяет адреса remote и общих зависимостей при запуске. Import map связывает имена модулей с URL. Для работы не
нужен webpack container runtime, но нужен federation runtime для согласования метаданных.

Например, каталог товаров выпускается независимо от shell. Shell загружает его маршруты при переходе в каталог, не
пересобираясь после каждого релиза каталога. В отличие от обычного lazy loading, адрес и версия remote могут
определяться уже после сборки shell.

Цена независимости — сетевые отказы, версионирование контракта и отдельная интеграционная проверка host и remote. См.
[описание Native Federation](https://www.angulararchitects.io/en/blog/micro-frontends-with-modern-angular-part-1-standalone-and-esbuild/).

</td></tr></table>

</details>

<details>
<summary>Что такое <code>remoteEntry.json</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Это сгенерированный entry-файл remote с описанием exposed modules, shared packages и связанных chunks. Host читает его,
чтобы понять, откуда загрузить запрошенный export.

**Полный ответ**

`remoteEntry.json` — метаданные конкретной сборки remote, а не исполняемый JavaScript и не npm manifest. По ключу
exposed module runtime находит соответствующий выходной файл. Описание общей зависимости сообщает, какую версию и файл
может предложить эта сборка.

Упрощенный пример формата классической Native Federation:

```json
{"name": "catalog", "exposes": [{"key": "./Routes", "outFileName": "routes-abc.js"}], "shared": []}
```

При запросе `./Routes` host разрешает `routes-abc.js` относительно адреса remote entry. Имя `./Routes` является
публичным контрактом, а имя файла может меняться при каждой сборке. Если CDN уже отдает новые метаданные, но
соответствующие chunks еще не доступны, загрузка сломается. Поэтому релиз должен публиковать все файлы до переключения
адреса metadata.

</td></tr></table>

</details>

<details>
<summary>Что такое federation manifest?</summary><br>
<table><tr><td>

**Короткий ответ**

Manifest — карта логических имен remote на URL их remoteEntry.json. Она отделяет код host от адресов окружения и
позволяет менять расположение remote без пересборки host, если manifest поставляется отдельно.

**Полный ответ**

Manifest задает конфигурацию окружения, тогда как `remoteEntry.json` описывает содержимое одной версии remote. Например:

```json
{
    "catalog": "https://example.test/catalog/v42/remoteEntry.json",
    "profile": "https://example.test/profile/v17/remoteEntry.json"
}
```

При изменении URL каталога host продолжает обращаться к логическому имени `catalog`. Это упрощает независимый rollout и
rollback, если предыдущая сборка сохранена и совместима с host.

Manifest не проверяет наличие `./Routes`, совместимость общего Angular runtime или доступность файлов. Его кеширование
должно соответствовать стратегии выпуска: устаревшая конфигурация не должна ссылаться на уже удаленные chunks.

</td></tr></table>

</details>

<details>
<summary>Зачем host-приложению нужен manifest remote-приложений?</summary><br>
<table><tr><td>

**Короткий ответ**

Host использует manifest для разрешения имени remote в конкретный URL. Один и тот же build host может получать разные
адреса для local, stage, production или canary окружений.

**Полный ответ**

Host может загружать адреса remote из внешней конфигурации вместо жестко заданных URL в bundle. Тогда один артефакт
shell разворачивается в нескольких окружениях, а deployment меняет только manifest.

Практический пример: канареечная группа получает URL новой версии каталога, остальные пользователи продолжают получать
текущую. При регрессии можно вернуть предыдущий URL без нового build shell. Это работает только пока обе версии
соблюдают согласованный контракт и доступны вместе со своими chunks.

Не стоит принимать произвольный URL remote из параметра запроса: загруженный ESM исполняется в контексте страницы.
Manifest должен поставляться доверенным источником, а разрешенные origins и версии проверяться на этапе выпуска.

</td></tr></table>

</details>

<details>
<summary>Что делает <code>initFederation()</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

initFederation() загружает federation metadata, подготавливает shared dependencies и import maps до bootstrap
приложения. После инициализации host может обращаться к remote по логическому имени.

**Полный ответ**

Инициализация согласует метаданные host и известных remote и подготавливает разрешение импортов. Для классической Native
Federation сначала ожидают `initFederation('/assets/federation.manifest.json')`, а затем через динамический
`import('./bootstrap')` загружают код bootstrap, который использует общие пакеты. Если импортировать этот код статически
в entry point, module graph может начать разрешаться до регистрации карты.

Инициализация не обязана загружать и выполнять все exposed modules: это зависит от runtime и стратегии загрузки. Поэтому
успешный bootstrap не гарантирует, что поздний переход на любой remote сработает. Нужно отдельно обработать отказ
обязательной зависимости на старте и отказ необязательного remote при навигации. Конкретную сигнатуру и порядок
инициализации проверяют по установленной версии
[Native Federation](https://www.angulararchitects.io/en/blog/micro-frontends-with-modern-angular-part-1-standalone-and-esbuild/).

</td></tr></table>

</details>

<details>
<summary>Что делает <code>loadRemoteModule()</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

loadRemoteModule() находит remote через ранее загруженную конфигурацию, загружает его entry и exposed module, затем
возвращает namespace ES module. Наличие ожидаемого export приложение проверяет отдельно.

**Полный ответ**

Runtime сопоставляет имя remote и ключ exposed module с метаданными, разрешает URL и загружает ESM. В классическом API
вызов `loadRemoteModule('catalog', './Routes')` возвращает объект экспортов; приложению еще нужно выбрать, например,
`module.CATALOG_ROUTES` для Angular Router.

Возвращаемый namespace не является экземпляром компонента. Даже TypeScript generic или assertion не проверяет содержимое
чужого deployment в runtime. Разработчик должен договориться о конкретном имени и форме экспорта и проверить их на
интеграционном стенде.

Полезно различать неизвестный remote, отсутствующий exposed key, отказ сети и отсутствие ожидаемого экспорта. Ошибка
загрузки маршрута должна иметь понятное состояние в UI, а не бесконечный spinner.

</td></tr></table>

</details>

<details>
<summary>Чем runtime-загрузка remote отличается от обычного static import?</summary><br>
<table><tr><td>

**Короткий ответ**

Static import известен во время сборки и попадает в dependency graph общего bundle. Runtime-загрузка разрешает модуль
после запуска приложения, поэтому требует сетевой обработки ошибок и runtime-проверки контракта.

**Полный ответ**

Разница не только в синтаксисе или моменте загрузки. Статический импорт участвует в графе сборки, поэтому сборщик может
проверить экспорт и оптимизировать модули. Обычный динамический `import('./feature')` тоже обычно известен сборщику и
выпускается вместе с host, хотя файл загружается позже.

Remote federation может быть собран и опубликован другой командой после сборки host. Адрес определяется конфигурацией
окружения, а реальный контракт проверяется только на выбранной версии remote. Например, смена `./Routes` на `./Pages`
ломает старый host без ошибки в его локальной компиляции.

Независимые релизы требуют версионированного контракта, проверок совместимости, мониторинга загрузки и fallback для
необязательных remote. Для части приложения с общим циклом выпуска обычный lazy loading часто проще.

</td></tr></table>

</details>

<details>
<summary>Что такое shared dependencies?</summary><br>
<table><tr><td>

**Короткий ответ**

Это packages, которые host и remotes договариваются использовать совместно вместо загрузки отдельных копий. Sharing
уменьшает bundle, но требует совместимых версий и корректной настройки singleton-пакетов.

**Полный ответ**

Sharing согласует URL общих ESM-модулей и правила выбора версий между отдельно собранными приложениями. Если все требуют
совместимую версию библиотеки, можно загрузить одну копию вместо копии на remote. Это особенно выгодно для большого
framework runtime.

Браузер повторно использует экземпляр модуля при разрешении на тот же URL в одном module map. Два разных URL могут
привести к двум экземплярам, даже если исходный npm-пакет имеет одинаковую версию. Кроме того, один экземпляр пакета не
означает один экземпляр Angular-сервиса: это определяется иерархией injector и providers.

Не каждую зависимость выгодно шарить: небольшая частная библиотека может быть дешевле и безопаснее в bundle remote, чем
дополнительное согласование версий между независимыми релизами.

</td></tr></table>

</details>

<details>
<summary>Зачем нужны <code>singleton</code>, <code>strictVersion</code> и <code>requiredVersion</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

singleton требует один runtime instance package, requiredVersion задает допустимую версию, а strictVersion запрещает
несовместимый fallback. Вместе они делают конфликт версий явной ошибкой вместо скрытого повреждения runtime.

**Полный ответ**

`requiredVersion` описывает диапазон версий, которые потребитель считает допустимыми, а `version` в метаданных —
фактически доступную версию. `singleton` выражает намерение переиспользовать один совместимый экземпляр; `strictVersion`
запрещает молча выбирать несовместимую версию.

Например, требования `^1.0.0` и `^2.0.0` к одной зависимости не имеют общей версии. В этом случае нельзя просто выбрать
более новую и считать конфликт решенным: следует согласовать диапазоны или изолировать несовместимые экземпляры и их
контракты.

Точная реакция на конфликт зависит от federation runtime. В
[Native Federation Orchestrator](https://github.com/native-federation/orchestrator/blob/main/docs/version-resolver.md)
разрешение учитывает scope и может выделять отдельную совместимую копию, поэтому `strictVersion` не равнозначен
безусловному падению всех приложений. Проверять нужно итоговую import map и используемую версию runtime, а не только
параметры конфигурации.

</td></tr></table>

</details>

<details>
<summary>Почему Angular и RxJS обычно шарят как singleton?</summary><br>
<table><tr><td>

**Короткий ответ**

Angular ожидает согласованный framework runtime и injector graph, а разделяемые RxJS-контракты проще поддерживать с
одной совместимой копией. Несколько версий увеличивают bundle и риск несовместимости типов и поведения.

**Полный ответ**

Для Angular важна идентичность framework runtime: токены, классы и DI-контракты должны согласованно использоваться при
интеграции remote в дерево host. Если один и тот же class token загружен из разных экземпляров пакета, это уже разные
JavaScript-объекты, и provider одного экземпляра не удовлетворяет injection другого.

RxJS часто шарят из-за размера и общих API Observable, операторов и ошибок. Несколько экземпляров RxJS не означают
автоматически поломку всех Observable: это зависит от того, пересекают ли они границу приложений и какие методы или
проверки идентичности использует потребитель.

Singleton-конфигурация пакетов не создает общий injector. Если remote запускается отдельным `bootstrapApplication`, у
него собственный root injector; даже при одной копии `@angular/core` root-сервисы могут быть разными.

</td></tr></table>

</details>

<details>
<summary>Что может пойти не так, если host и remote используют разные версии Angular?</summary><br>
<table><tr><td>

**Короткий ответ**

Возможны несовместимые runtime contracts, несколько Angular instances, ошибки DI, rendering и signals. Допустимость
версий должна проверяться federation-конфигурацией, CI и integration tests.

**Полный ответ**

Если remote передает Angular-компонент или routes в host, его скомпилированный код полагается на инструкции и поведение
Angular runtime. Неподдерживаемая комбинация версий может сломаться при создании представления, DI или обработке
сигналов, хотя обе сборки отдельно работают.

Не надо путать partial-Ivy формат публикуемой библиотеки, который обрабатывает Angular linker при сборке потребителя, с
уже скомпилированным remote, загружаемым браузером. Рекомендации
[Angular по публикации библиотек](https://angular.dev/tools/libraries/creating-libraries) сами по себе не доказывают
совместимость двух развернутых приложений.

Проверяйте диапазоны framework-пакетов и интеграционный сценарий на каждой поддерживаемой комбинации. Если согласовать
версии нельзя, отдельное приложение с явно ограниченным контрактом обмена данными может работать в своем runtime. Для
границы безопасности нужен iframe с подходящей изоляцией; Web Component сам по себе не обеспечивает ее.

</td></tr></table>

</details>

<details>
<summary>Что такое import map?</summary><br>
<table><tr><td>

**Короткий ответ**

Import map сопоставляет bare module specifiers с URL ES modules в браузере. Native Federation может формировать такую
карту для shared packages и remote-зависимостей.

**Полный ответ**

Import map меняет разрешение ESM-спецификаторов. Глобальные `imports` задают обычные соответствия, а `scopes` позволяют
учитывать URL импортирующего модуля.

```json
{"imports": {"lib": "/shared/lib-v2.js"}, "scopes": {"/legacy/": {"lib": "/legacy/lib-v1.js"}}}
```

Если модуль в `/legacy/` импортирует `lib`, scoped mapping направит его к первой версии. Для модуля вне этой области
действует глобальное соответствие. Это позволяет изолировать части module graph, но при обмене объектами между
несовместимыми версиями все равно нужен явный контракт.

Import map не устанавливает пакеты и не проверяет semver. Карта должна быть зарегистрирована до разрешения
соответствующих импортов: добавление карты позже не перенаправит уже разрешенный модуль. Правила описаны в
[HTML Standard](https://html.spec.whatwg.org/multipage/webappapis.html#import-maps).

</td></tr></table>

</details>

<details>
<summary>Почему браузер может не зарезолвить bare specifier вроде <code>@softarc/native-federation-orchestrator</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Браузер не знает npm resolution. Для bare specifier должен существовать import map или bundler-преобразование; иначе
возникает ошибка разрешения модуля. Также import map должна быть загружена до первого import.

**Полный ответ**

`@softarc/native-federation-orchestrator` — bare specifier, а не путь или абсолютный URL. npm install делает пакет
доступным сборщику, но браузер не ищет `node_modules` и не читает `package.json` для разрешения такого имени.

Если спецификатор остался в выходном JavaScript, нужно проверить собранный файл, регистрацию import map до первого
разрешения, ключи карты и scope относительно URL импортирующего модуля. В другом варианте сборщик должен включить
зависимость в bundle или заменить импорт на URL.

Ошибка разрешения имени возникает до запроса соответствующего файла. Если URL уже найден, но модуль все равно не
загружается, диагностика другая: status HTTP, MIME type, CORS и содержимое ответа. Не стоит исправлять все такие ошибки
добавлением npm dependency.

</td></tr></table>

</details>

<details>
<summary>Почему deprecated API не всегда означает, что код немедленно сломан?</summary><br>
<table><tr><td>

**Короткий ответ**

Deprecated API пока может оставаться совместимым, но больше не рекомендуется и может быть удален позже. Нужно проверить
версию, migration path и фактическое поведение, а не заменять API вслепую.

**Полный ответ**

Deprecation означает, что авторы API рекомендуют переход на другое решение. Старый экспорт может по-прежнему
присутствовать и вести себя как раньше; удаление, изменение сигнатуры и прекращение поддержки — отдельные события.

При миграции federation runtime сначала проверьте точную установленную версию, changelog, типы и реальный API. Затем
сравните новый способ инициализации и загрузки remote: порядок регистрации import maps, обработку conflicts и результат
lazy route. Подмена одного deprecated вызова новым без учета порядка bootstrap может создать регрессию.

Если старый API пока работает, миграцию можно выполнить отдельным релизом после проверки совместимости и rollback. Если
экспорт уже удален, обновление блокируется до исправления. В обоих случаях критерий готовности — работающий host с
нужной версией remote, а не отсутствие предупреждений в редакторе.

</td></tr></table>

</details>

### Dynamic components

<details>
<summary>Что такое <code>ComponentRef</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

ComponentRef — ссылка на созданный экземпляр компонента и его host view. Через нее доступны instance, setInput(),
changeDetectorRef, lifecycle callback onDestroy() и метод destroy().

**Полный ответ**

Это не сам экземпляр компонента и не только DOM-узел, а объект управления конкретным динамическим экземпляром.
`instance` дает доступ к публичному TypeScript API компонента, `location` — к host-элементу, `injector` — к его
контексту DI. Host view (`hostView`) хранит состояние представления, а `changeDetectorRef` позволяет управлять проверкой
этого представления.

Например, для динамического виджета можно получить публичный объект компонента, но входные данные лучше менять через
setInput. Чтобы связать внешний ресурс с экземпляром, зарегистрируйте cleanup:

```ts
function observeLifetime(ref: ComponentRef<unknown>, release: () => void): void {
    ref.onDestroy(release);
}
```

Здесь ComponentRef импортируется из `@angular/core`, а release освобождает ресурс, принадлежащий именно экземпляру. Не
держите ссылку в глобальном сервисе после уничтожения: ссылка сама по себе не удерживает view в DOM, но может удерживать
объекты в памяти. В контейнере lifecycle управляется Angular; при standalone createComponent без контейнера приложение
самостоятельно присоединяет view. См. [ComponentRef](https://angular.dev/api/core/ComponentRef).

</td></tr></table>

</details>

<details>
<summary>Как динамически создать Angular-компонент через <code>ViewContainerRef.createComponent()</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Нужно получить ViewContainerRef, загрузить Type компонента и вызвать container.createComponent(componentType). Метод
вставит host view в контейнер и вернет ComponentRef для дальнейшей настройки.

**Полный ответ**

В Angular можно определить точку размещения компонента с помощью ng-template и query, после чего создать компонент
нужного типа в этом контейнере.

```ts
import {Component, Type, ViewContainerRef, viewChild} from '@angular/core';

@Component({
    selector: 'app-dynamic-slot',
    template: '<ng-template #slot />',
})
class DynamicSlot {
    readonly slot = viewChild.required('slot', {read: ViewContainerRef});

    mount<T>(type: Type<T>) {
        return this.slot().createComponent(type);
    }
}
```

Вызывайте mount после создания view; если нужен единственный виджет, сначала удалите ранее созданный экземпляр, иначе
новый добавится в контейнер. При выборе типа через динамический import сначала дождитесь загрузки и проверьте, остался
ли слот актуальным. Само создание компонента синхронное, а загрузка кода не является частью createComponent.

Контейнер включает host view в дерево change detection, поэтому в отличие от standalone функции createComponent вручную
вызывать ApplicationRef.attachView для него не нужно. Если достаточно декларативной подстановки типа в шаблон, есть
NgComponentOutlet; для статически известного ленивого UI часто проще @defer. Для динамически заданных providers можно
передать соответствующий EnvironmentInjector в options, но созданный отдельно injector требует собственной очистки. См.
[programmatic rendering](https://angular.dev/guide/components/programmatic-rendering).

</td></tr></table>

</details>

<details>
<summary>Как передать input в динамически созданный компонент?</summary><br>
<table><tr><td>

**Короткий ответ**

После создания вызывают componentRef.setInput('inputName', value). Имя должно совпадать с публичным input или его alias,
а передаваемое значение — с интеграционным контрактом remote.

**Полный ответ**

Для разового или императивного обновления используйте публичное имя input, а не обязательно имя свойства экземпляра.
Например, у компонента с signal input:

```ts
@Component({
    selector: 'app-movie-widget',
    template: '{{movieId()}}',
})
class MovieWidget {
    readonly movieId = input.required<string>({alias: 'movie-id'});
}

function mountMovie(container: ViewContainerRef, id: string) {
    const ref = container.createComponent(MovieWidget);
    ref.setInput('movie-id', id);
    return ref;
}
```

Component, input и ViewContainerRef импортируются из `@angular/core`. Обязательный input задавайте до первой проверки
view; до установки required input его чтение может вызвать ошибку. У setInput значение имеет тип unknown, поэтому
compile-time проверка всей строки имени и значения слабее, чем при обычном template binding. На границе remote следует
отдельно проверить контракт, а не просто приводить тип через as.

В актуальных Angular (20+) можно задать реактивное связывание при создании с
`bindings: [inputBinding('movie-id', () => movieId())]`: Angular будет брать текущее значение источника при проверках.
Не смешивайте этот способ и setInput на одном экземпляре, где уже заданы inputBinding/twoWayBinding: в Angular 22 dev
mode это ошибка. Выберите либо поток декларативных bindings, либо императивные обновления.

</td></tr></table>

</details>

<details>
<summary>Почему <code>ComponentRef.setInput()</code> лучше прямого присваивания свойства?</summary><br>
<table><tr><td>

**Короткий ответ**

setInput() проходит через Angular input pipeline, корректно обновляет signal inputs, учитывает transforms и помечает
view для проверки. Прямое присваивание обходит этот контракт и может не запустить ожидаемое обновление.

**Полный ответ**

setInput передает значение через стандартный механизм Angular: учитывает публичный alias и transform, уведомляет change
detection (в том числе OnPush) и подготавливает изменения для ngOnChanges. В отличие от прямого присваивания он
обновляет внутреннее значение signal input, а не заменяет сам объект сигнала.

```ts
@Component({
    selector: 'app-ticket-count',
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: '{{quantity()}}',
})
class TicketCount {
    readonly quantity = input(0, {transform: numberAttribute});
}

function mountCount(container: ViewContainerRef) {
    const ref = container.createComponent(TicketCount);
    ref.setInput('quantity', '3');
    return ref;
}
```

Здесь Component, ChangeDetectionStrategy, input, numberAttribute и ViewContainerRef импортируются из `@angular/core`.
После setInput значение сигнала равно числу 3; DOM обновится при change detection. Если бы количество было обычным полем
@Input с transform, прямое присваивание строки полю также обошло бы Angular-преобразование. А попытка заменить readonly
signal input числом нарушает контракт типов.

setInput не обещает синхронный ререндер и пропускает повторное значение с той же идентичностью (Object.is в Angular 22).
Поэтому mutable-объект, измененный на месте и повторно переданный по той же ссылке, не подходит для уведомления о новом
input. См. [ComponentRef.setInput](https://angular.dev/api/core/ComponentRef#setinput).

</td></tr></table>

</details>

<details>
<summary>Как подписаться на output динамически созданного компонента?</summary><br>
<table><tr><td>

**Короткий ответ**

Нужно получить публичный output с componentRef.instance и вызвать subscribe(). Подписку следует связать с lifecycle
компонента или host, например отписаться в callback componentRef.onDestroy().

**Полный ответ**

Если output объявлен через `output()`, у экземпляра есть OutputRef с методом subscribe. В TypeScript обращение идет к
свойству, даже если для использования в шаблоне определен alias.

```ts
@Component({selector: 'app-seat-picker', template: ''})
class SeatPicker {
    readonly chosen = output<string>({alias: 'selected'});
}

function listenToSeat(ref: ComponentRef<SeatPicker>, choose: (seat: string) => void) {
    const subscription = ref.instance.chosen.subscribe(choose);
    return () => subscription.unsubscribe();
}
```

Component, ComponentRef и output импортируются из `@angular/core`. Angular автоматически очищает подписки на OutputRef
при уничтожении компонента-источника. Возвращенная функция нужна для более ранней остановки прослушивания, например при
переключении host на другой сценарий еще до уничтожения виджета. Если используется обычный RxJS Observable или legacy
EventEmitter, проверяйте его контракт и явно освобождайте подписку, если она не управляется Angular привязкой.

Альтернативно при createComponent можно зарегистрировать `outputBinding('selected', choose)` в массиве bindings; здесь
используется публичное имя output (alias). Такой способ ближе к шаблонному связыванию и устанавливает слушатель при
создании. В отличие от двустороннего связывания output сам не изменяет состояние host: тот решает, как применить
событие. См. [Angular outputs](https://angular.dev/guide/components/outputs).

</td></tr></table>

</details>

<details>
<summary>Зачем хранить <code>ComponentRef</code> и вызывать <code>destroy()</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Ссылка нужна для последующих inputs, подписки на outputs и явного lifecycle management. Без уничтожения могут остаться
view, subscriptions и ссылки на данные, что приводит к утечкам и повторной обработке событий.

**Полный ответ**

Ссылка позволяет управлять именно тем экземпляром, который был создан в данном слоте: обновлять входы, заменять его и
освобождать принадлежащие ему ресурсы. Особенно важно проверять жизненный цикл при асинхронном import remote-компонента:
старый запрос может завершиться после новой загрузки или уничтожения host.

```ts
class RemoteSlot {
    private generation = 0;
    private ref?: ComponentRef<unknown>;

    constructor(
        private readonly container: ViewContainerRef,
        private readonly destroyRef: DestroyRef,
    ) {}

    async load(type: Promise<Type<unknown>>) {
        const generation = ++this.generation;
        const widget = await type;

        if (this.destroyRef.destroyed || generation !== this.generation) return;

        this.ref?.destroy();
        const ref = this.container.createComponent(widget);
        this.ref = ref;
        ref.onDestroy(() => {
            if (this.ref === ref) this.ref = undefined;
        });
    }
}
```

Здесь ComponentRef, ViewContainerRef, DestroyRef и Type импортируются из `@angular/core`. Экземпляр RemoteSlot создается
после получения контейнера и живет не дольше него; ошибки load должен обработать вызывающий код. Generation не отменяет
import, но не позволяет устаревшему успешному результату заменить новый экземпляр. DestroyRef предотвращает монтирование
после уничтожения host.

Компонент, присоединенный к контейнеру, уничтожится при удалении владельца Angular. Уничтожать весь контейнер не нужно,
если он также содержит чужие view. Сохраняйте ссылку только на принадлежащий вам виджет и очищайте ее при его
уничтожении.

</td></tr></table>

</details>

<details>
<summary>Как правильно уничтожать динамически созданные компоненты?</summary><br>
<table><tr><td>

**Короткий ответ**

Компонент уничтожают через ComponentRef.destroy() или очистку владеющего ViewContainerRef. Одновременно нужно освободить
внешние subscriptions, listeners и другие ресурсы, которые Angular не контролирует.

**Полный ответ**

У уничтожения view есть конкретный владелец. `ViewContainerRef.remove(index)` уничтожает одну view; `clear()` уничтожает
все view этого контейнера; `ComponentRef.destroy()` уничтожает конкретный экземпляр. `detach(index)` только извлекает
view из контейнера, позволяя позже вставить ее обратно, и не вызывает уничтожение.

```ts
function discardDetachedView(container: ViewContainerRef, index: number): void {
    const view = container.detach(index);
    view?.destroy();
}
```

ViewContainerRef импортируется из `@angular/core`. Если просто выбросить ссылку на detached view, связанные cleanup
hooks могут не сработать. Для одного принадлежащего вам экземпляра логично вызвать destroy на его ComponentRef; для
собственного выделенного контейнера clear достаточно.

Для standalone createComponent, присоединенного вручную через ApplicationRef.attachView, можно явно отсоединить host
view до destroy и удалить созданный вне Angular host-элемент. Встроенный lifecycle освобождает Angular-представления, но
сторонний timer, SDK, DOM-listener или вручную созданный EnvironmentInjector надо привязать к DestroyRef/onDestroy.
Отдельно созданный injector не следует уничтожать, если он общий для других компонентов. Проверяйте очистку повторным
открытием/закрытием виджета и отсутствием дублированных обработчиков. См.
[ViewContainerRef](https://angular.dev/api/core/ViewContainerRef).

</td></tr></table>

</details>

<details>
<summary>Почему <code>viewChild.required()</code> нельзя вызывать слишком рано?</summary><br>
<table><tr><td>

**Короткий ответ**

Query signal получает значение только после создания соответствующего элемента view. Чтение до завершения render
приведет к ошибке required query, поэтому DOM-зависимую работу откладывают до подходящей render phase.

**Полный ответ**

Сигнальный viewChild.required объявляет инвариант: результат запроса обязан существовать в момент чтения. Объявление
поля допускается в инициализаторе класса, но в constructor результат еще недоступен. Например, Angular 22.3.3 с
strictTemplates диагностирует прямое чтение required query в constructor как NG8118; чтение через вызванный оттуда метод
может пройти компиляцию и затем вызвать NG0951.

Если слот расположен в условной ветке, он может отсутствовать и после первого render. В этом случае используйте
необязательный запрос:

```ts
@Component({
    selector: 'app-conditional-slot',
    template: '@if (visible()) { <ng-template #slot /> }',
})
class ConditionalSlot {
    readonly visible = signal(false);
    readonly slot = viewChild('slot', {read: ViewContainerRef});

    mount<T>(type: Type<T>) {
        return this.slot()?.createComponent(type);
    }
}
```

Component, signal, viewChild, ViewContainerRef и Type импортируются из `@angular/core`. Метод может вернуть undefined до
появления слота; после удаления ветки query снова станет undefined. Для обязательного постоянного слота допустимо читать
результат после создания view, например в ngAfterViewInit. Для действий, зависящих от фактического DOM, можно
использовать afterNextRender в подходящем injection context (он не выполняется при SSR/prerender).

Не превращайте required-query в замену обработке loading/error: такая query не ждет появления элемента асинхронно. См.
[NG0951](https://angular.dev/errors/NG0951).

</td></tr></table>

</details>

<details>
<summary>Зачем иногда передают <code>getContainer: () => ViewContainerRef</code>, а не сам <code>ViewContainerRef</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Функция откладывает чтение query до момента фактического монтирования. Это полезно, когда loader настраивается раньше,
чем Angular создал template container.

**Полный ответ**

Getter переносит момент получения контейнера с этапа конфигурации loader на момент использования. Это полезно, если
виджет настраивается еще в constructor или точка размещения может исчезать, например при переключении вкладки.

```ts
function mountIfPresent<T>(
    getContainer: () => ViewContainerRef | undefined,
    type: Type<T>,
) {
    return getContainer()?.createComponent(type);
}
```

ViewContainerRef и Type импортируются из `@angular/core`. При вызове в host передайте `() => this.slot()`, а не
результат `this.slot()`: optional viewChild заново вернет актуальное состояние query. Сам getter не ждёт создания
представления; если используется required query и ее читают до готовности, ошибка по-прежнему произойдет.

При асинхронной загрузке не сохраняйте старый контейнер перед await и не вызывайте mount без проверки жизненного цикла.
После импорта сначала проверьте DestroyRef и актуальность запроса (например, generation id), затем получите контейнер
заново. Иначе результат старого запроса может попасть в новый слот после смены вкладки. Если контейнер гарантированно
постоянный и уже существует, прямой ViewContainerRef проще и выразительнее; getter нужен при действительно отложенном
разрешении.

</td></tr></table>

</details>

### Коммуникация между remote-приложениями

<details>
<summary>Как remote-приложения могут общаться между собой?</summary><br>
<table><tr><td>

**Короткий ответ**

Через host orchestration, URL, backend, shared event bus или browser events. Выбор зависит от lifetime состояния,
необходимости deep link, надежности и допустимой связанности между командами.

**Полный ответ**

Выбор транспорта определяется не тем, какой фреймворк используется, а тем, кто владеет данными и как долго они нужны:

- Host передает inputs и принимает outputs для связанных визуальных компонентов.
- URL описывает состояние экрана, которое должно восстанавливаться при открытии ссылки и навигации назад.
- События сообщают о факте, который произошел, например `orderCreated`. Они не обязаны хранить текущее состояние.
- Backend хранит долговечные данные и проверяет права доступа независимо от того, какой remote инициировал действие.

Например, каталог фильмов сообщает host о выборе, host передает идентификатор виджету билетов, URL может хранить
выбранный фильм, а наличие билетов подтверждает backend. Не стоит заменять все четыре механизма одной общей шиной: это
смешивает навигацию, состояние и команды и затрудняет определение источника истины.

</td></tr></table>

</details>

<details>
<summary>Что такое host orchestration?</summary><br>
<table><tr><td>

**Короткий ответ**

Host принимает события remote, применяет общую бизнес-навигацию и передает данные другим remote через их публичные
контракты. Remote при этом не импортируют и не ищут друг друга напрямую.

**Полный ответ**

Host выступает посредником и владеет сценарием композиции. Remote раскрывает минимальные публичные события и inputs, не
зная, какие еще виджеты размещены рядом. Host решает, нужно ли изменить URL, передать данные другому remote или вызвать
навигацию.

В демо репозитория `movies` сообщает о выбранном фильме, `movie-ticket` связывает это событие с `ticket-availability`.
Можно использовать отдельно каталог без виджета билетов. Важно, чтобы host не перенял всю бизнес-логику remote: правила
показа списка остаются в каталоге, вычисление доступности билетов — у соответствующего владельца данных.

При динамическом монтаже host должен учитывать отсутствие одного из виджетов и не обращаться к уничтоженному
`ComponentRef`. Если сценарий должен переживать перемонтирование, host сохраняет выбранную сущность и передает ее новому
экземпляру, а не надеется, что старое событие будет доставлено повторно.

</td></tr></table>

</details>

<details>
<summary>Как host может связать output одного remote с input другого remote?</summary><br>
<table><tr><td>

**Короткий ответ**

Host подписывается на output первого ComponentRef, а в обработчике вызывает setInput() второго. В демо movieSelected
передает выбранный фильм в input movie виджета доступности билетов.

**Полный ответ**

У созданного через `ViewContainerRef.createComponent()` компонента можно подписаться на `OutputEmitterRef` через
`ref.instance`. Для передачи input используется `ComponentRef.setInput()`: Angular помечает OnPush-компонент для
проверки и учитывает изменение в `ngOnChanges`, если он реализован. Прямая запись в поле не эквивалентна этому, а signal
input вообще нельзя заменить присваиванием.

Например, связь двух смонтированных виджетов (минимальные публичные контракты):

```typescript
import {type ComponentRef, type OutputEmitterRef} from '@angular/core';

interface Movie {
    id: number;
    title: string;
}

interface Movies {
    movieSelected: OutputEmitterRef<Movie>;
}

function connect(source: ComponentRef<Movies>, target: ComponentRef<unknown>): void {
    const subscription = source.instance.movieSelected.subscribe((movie) => {
        target.setInput('movie', movie);
    });

    source.onDestroy(() => subscription.unsubscribe());
    target.onDestroy(() => subscription.unsubscribe());
}
```

Отписка при уничтожении источника безопасна, а отписка при уничтожении приемника особенно важна: источник может
продолжать работать. При повторном монтаже нужно создать новую связь. Сигнатура `setInput()` принимает строку, поэтому
имя публичного input, включая его alias, следует проверять интеграционным тестом.

См. [ComponentRef](https://angular.dev/api/core/ComponentRef) и
[Angular outputs](https://angular.dev/guide/components/outputs).

</td></tr></table>

</details>

<details>
<summary>Чем <code>CustomEvent</code> отличается от Angular <code>output()</code> / <code>input()</code> через host?</summary><br>
<table><tr><td>

**Короткий ответ**

Angular inputs/outputs типизированы и привязаны к component lifecycle. CustomEvent распространяется через DOM или
window, доступен вне Angular, но использует строковые имена и требует ручного listener management.

**Полный ответ**

Angular `output()` создает `OutputEmitterRef<T>`. Подписка на него связана с экземпляром компонента, события не
всплывают по DOM; Angular очищает подписки при уничтожении компонента-источника. Это удобно, если host уже управляет
Angular-компонентами. `input()` описывает входящий контракт компонента, а не канал рассылки.

`CustomEvent<T>` несет данные в `detail` и работает с любым `EventTarget`. Тип `T` действует только во время компиляции:
получатель события из другого runtime должен проверять данные. Для DOM-событий всплытие и прохождение через границу
Shadow DOM включаются явно через `bubbles` и `composed`; на `window` события доставляются непосредственно его listeners.
В отличие от сообщений через сеть, `dispatchEvent()` вызывает подходящие listeners синхронно и не предоставляет
повторной доставки.

Для связи двух Angular-виджетов через host я бы выбрал inputs/outputs. `CustomEvent` полезен на границе независимых
фреймворков или web components. См. [Angular outputs](https://angular.dev/guide/components/outputs) и
[DOM Standard](https://dom.spec.whatwg.org/#interface-customevent).

</td></tr></table>

</details>

<details>
<summary>Какие плюсы и минусы у коммуникации через <code>window.dispatchEvent()</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Плюсы — слабая технологическая связанность и простой межфреймворковый transport. Минусы — глобальное пространство имен,
слабая типизация, неявный поток данных, ручная очистка listeners и отсутствие browser globals при SSR.

**Полный ответ**

Это локальный широковещательный механизм в пределах выбранного `EventTarget`; он не синхронизирует разные вкладки, окна
или сервер. Подписчик, который монтируется после публикации, прошлое событие не получит. Имена следует согласовать между
командами, например `catalog:movie-selected:v1`, а не использовать общее `change`.

Можно зарегистрировать и снять listener без отдельного хранения callback с помощью `AbortSignal`:

```typescript
const controller = new AbortController();
const eventName = 'catalog:movie-selected:v1';

window.addEventListener(
    eventName,
    (event) => {
        if (event instanceof CustomEvent && typeof event.detail?.id === 'number') {
            console.log(event.detail.id);
        }
    },
    {signal: controller.signal},
);

window.dispatchEvent(new CustomEvent(eventName, {detail: {id: 42}}));

// При демонтаже владельца:
controller.abort();
```

Событие не доказывает личность отправителя и не должно авторизовывать бизнес-операцию. При вызове из SSR этот код не
запускают. Для нескольких связанных виджетов прямой контракт через host часто проще проследить и протестировать.

</td></tr></table>

</details>

<details>
<summary>Почему <code>window.addEventListener()</code> может быть проблемой при SSR?</summary><br>
<table><tr><td>

**Короткий ответ**

На сервере window отсутствует, поэтому регистрация listener во время server render завершится ошибкой. Ее выполняют
только в browser phase и обязательно снимают при уничтожении владельца.

**Полный ответ**

SSR выполняет код компонента на сервере, где стандартный браузерный `window` недоступен. Даже проверка
`typeof window !== 'undefined'` только устраняет исключение, но не решает снятие listener при переходах и повторном
монтаже.

В Angular для browser-only side effect можно использовать `afterNextRender()` (render callbacks не выполняются при SSR).
Cleanup связывается с `DestroyRef`:

```typescript
import {afterNextRender, DestroyRef, inject} from '@angular/core';

// В конструкторе или initializer компонента:
const destroyRef = inject(DestroyRef);
const controller = new AbortController();

afterNextRender(() => {
    window.addEventListener('catalog:movie-selected:v1', console.log, {
        signal: controller.signal,
    });
});

destroyRef.onDestroy(() => controller.abort());
```

Отложенная регистрация также означает, что событие, отправленное раньше, может быть пропущено. Для начального состояния
передают snapshot через контракт host, URL или серверные данные, а не ждут одноразовое событие после hydration.

См. [Angular SSR](https://angular.dev/guide/ssr) и [afterNextRender](https://angular.dev/api/core/afterNextRender).

</td></tr></table>

</details>

<details>
<summary>Когда стоит использовать shared event bus?</summary><br>
<table><tr><td>

**Короткий ответ**

Когда нескольким независимо загружаемым частям нужен ограниченный набор асинхронных domain events. Bus должен иметь
версионированные типы, владельца и правила lifecycle, иначе он быстро превращается в неявное глобальное состояние.

**Полный ответ**

Шина помогает при связи «один ко многим», когда producer не должен знать потребителей, например после успешного
обновления заказа несколько виджетов могут инвалидировать свои данные. Такое событие описывает уже произошедший факт, а
не произвольную команду другому приложению.

Обычный RxJS `Subject` передает события подписчикам, которые уже подключены, синхронно, если специально не установлена
другая семантика доставки. `BehaviorSubject` хранит текущее значение и отдает его новому подписчику, что уже ближе к
общему состоянию. Перед применением стоит определить нужны ли replay, порядок и дедупликация.

Если bus реализация продублирована в сборках remote или предоставлена в разных injectors, producer и consumer могут
получить разные экземпляры. Host должен явно предоставлять общий экземпляр либо выбрать транспорт (например DOM events)
без такой зависимости. Контракт событий должен иметь владельца, версию, проверку payload и правила снятия подписок. Не
следует использовать глобальный bus для всех внутренних действий каждого виджета.

См. [RxJS Subject](https://rxjs.dev/guide/subject).

</td></tr></table>

</details>

<details>
<summary>Когда лучше использовать URL/query params для состояния?</summary><br>
<table><tr><td>

**Короткий ответ**

Для состояния навигации, фильтров и выбранных сущностей, которое должно поддерживать deep link, back/forward и
перезагрузку страницы. Секретные или большие данные в URL помещать не следует.

**Полный ответ**

URL подходит для состояния, которое является частью навигации: поисковый запрос, сортировка, страница выдачи,
идентификатор фильма. Один владелец маршрута (часто host) определяет имена параметров и обновляет их, чтобы несколько
remote не перезаписывали одни и те же параметры.

В Angular можно читать `ActivatedRoute.queryParamMap` и вызывать `Router.navigate()` с `queryParamsHandling: 'merge'`,
если нужно сохранить независимые параметры. Параметры приходят строками: числа, допустимые enum и значения по умолчанию
нужно проверять. При вводе текста часто выбирают `replaceUrl: true`, чтобы каждое изменение не создавало новую запись в
истории.

Например, `?movie=42&date=2026-12-27` позволяет восстановить выбранный фильм и дату после refresh. Backend все равно
проверяет доступность и полномочия; URL не гарантирует корректность данных. Секреты в query params могут попасть в
историю браузера, логи и ссылки.

См. [Angular: read route state](https://angular.dev/guide/routing/read-route-state).

</td></tr></table>

</details>

<details>
<summary>Когда состояние лучше хранить на backend?</summary><br>
<table><tr><td>

**Короткий ответ**

Когда оно должно переживать сессии, быть общим для устройств или пользователей, участвовать в транзакциях и иметь
серверную авторизацию. Frontend тогда хранит только идентификатор и локальное представление.

**Полный ответ**

Backend становится источником истины для состояния, от которого зависит бизнес-результат: заказ, бронь, остатки, общие
настройки пользователя. Два remote могут отображать разные проекции одного заказа и после успешной операции обновлять
свои данные по известному идентификатору.

Например, фронтенд может показать «осталось 3 билета», но только сервер подтверждает бронь с учетом конкурирующих
запросов. Если другой покупатель забронировал последний билет, локальное состояние устарело. API должно проверить
авторизацию и атомарно выполнить операцию или вернуть конфликт; пересылка события между remote не заменяет эту проверку.

У frontend остаются локальные UI-состояния (открытое меню, черновик формы, загрузка, ошибка). Сетевой запрос для каждого
открытия меню только увеличит задержку. Для серверных данных полезны кеширование и явная инвалидация, но при конфликте
локальная проекция не должна перезаписывать подтвержденный сервером результат.

</td></tr></table>

</details>

<details>
<summary>Почему для микрофронтендов важны явные контракты?</summary><br>
<table><tr><td>

**Короткий ответ**

Remote выпускаются независимо, поэтому inputs, outputs, exposed modules и payload schemas заменяют compile-time связь.
Явные контракты можно версионировать, тестировать и сохранять совместимыми.

**Полный ответ**

Контракт описывает не только структуру TypeScript: имя exposed module, имена публичных inputs/outputs, их
обязательность, формат и семантику события, совместимость runtime. При независимом релизе компилятор consumer не увидит,
что уже развернутый producer изменил имя output или тип идентификатора.

Например, если `movieSelected:v1` передает `{id: number}`, новое необязательное поле можно добавить без нарушения
прежнего значения. Замена `id` на строку потребует нового контракта или адаптера. На runtime-границе payload проверяют,
поскольку TypeScript interfaces стираются.

Проверки контракта полезно запускать между опубликованными версиями host/remote, а не только на текущих исходниках
монорепозитория. При несовместимом событии получатель должен явно отклонить его или использовать поддерживаемую версию,
а не молча интерпретировать поля иначе. См. [SemVer](https://semver.org/).

</td></tr></table>

</details>

<details>
<summary>Почему прямое общение remote-to-remote может быть проблемой?</summary><br>
<table><tr><td>

**Короткий ответ**

Один remote начинает знать API и lifecycle другого, из-за чего их нельзя независимо заменить или загрузить. Такая связь
также усложняет versioning, тестирование и обработку частичной недоступности.

**Полный ответ**

Прямой импорт соседнего remote создает зависимость от его exposed API, адреса, версии и момента загрузки. Возможен цикл:
каталог ожидает виджет билетов, а виджет билетов — каталог. Частичный отказ одного remote начинает ломать инициализацию
другого, даже если его собственная функциональность не зависит от билетов.

Если сценарий принадлежит host, можно заменить прямую связь на `movieSelected` из каталога и `setInput('movie', ...)`
для виджета билетов. Тест каталога проверяет только публичное событие, тест виджета — реакцию на входное значение, а
интеграционный тест host проверяет их связь и поведение, если один из remote не загрузился.

Это не абсолютный запрет: явно выделенный общий доменный API или независимая библиотека контрактов допустимы, если имеют
совместимые версии и понятного владельца. Избегать стоит скрытой двусторонней зависимости между визуальными приложениями
и доступа к внутренним сервисам другого remote.

</td></tr></table>

</details>

### Loading, error states и fallback

<details>
<summary>Чем required remote отличается от optional remote?</summary><br>
<table><tr><td>

**Короткий ответ**

Без required remote основной сценарий не имеет смысла, поэтому host может показать page-level error. Optional remote
дополняет сценарий: при сбое его slot скрывают или заменяют fallback, сохраняя остальную страницу.

**Полный ответ**

Понятие required относится к пользовательскому сценарию, а не к техническому способу загрузки. Например, для покупки
билета можно обойтись без рекомендаций, но нельзя подтвердить бронирование без актуальной доступности. В первом случае
достаточно fallback внутри slot; во втором host должен остановить зависимое действие и объяснить причину.

Если пользователь может выполнить часть сценария без remote, лучше сохранить эту часть и введенные данные. Required
remote для checkout не обязательно является required для страницы каталога. Критерий задает host на уровне маршрута или
feature, а не каждый remote самостоятельно.

</td></tr></table>

</details>

<details>
<summary>Что произойдет, если один remote недоступен?</summary><br>
<table><tr><td>

**Короткий ответ**

Его entry или chunks не загрузятся, и операция вернет ошибку. Host должен локализовать сбой в соответствующем slot,
показать fallback и не блокировать независимые части страницы.

**Полный ответ**

Разделяй этапы сбоя: скачивание entry, resolution exposed module, загрузка chunk, создание компонента, запрос данных из
уже работающего компонента. Например, HTTP 404 на entry и HTTP 503 на бизнес-API требуют разных recovery-действий. Host
оборачивает загрузку и mount отдельно для каждого slot и записывает стадию ошибки в телеметрию.

Если mount не завершился, нужно освободить частично созданный ComponentRef и подписки с учетом lifecycle. Ошибки
синхронного рендера после mount не обязательно попадают в catch загрузчика, поэтому их обрабатывают в отдельной границе
компонента или ErrorHandler. Не считай slot изолированным только потому, что его import вернул Promise.

</td></tr></table>

</details>

<details>
<summary>Почему <code>Promise.all()</code> может быть опасен при загрузке нескольких независимых remote?</summary><br>
<table><tr><td>

**Короткий ответ**

Он отклоняется после первой ошибки и не возвращает успешные результаты остальных promises. Если виджеты независимы,
общая операция может ошибочно превратить частичный сбой в отказ всей композиции.

**Полный ответ**

Promise.all реализует fail-fast для результирующего Promise: если один вход отклонен, результат отклоняется, даже когда
другие операции успешно завершатся. При этом он сам по себе не отменяет остальных операций.

```typescript
async function loadBoth() {
    const movies = Promise.resolve(['Ada']);
    const tickets = Promise.reject(new Error('Unavailable'));

    return Promise.all([movies, tickets]);
}
```

Этот вызов не вернет фильмы, хотя их promise исполнен. Если два remote обязательны для единой операции, такое поведение
подходит. Если каждый может отображаться независимо, обработай результаты отдельно, иначе ошибка одного виджета
уничтожит успешное состояние второго. См.
[ECMAScript Promise.all](https://tc39.es/ecma262/multipage/control-abstraction-objects.html#sec-promise.all).

</td></tr></table>

</details>

<details>
<summary>Когда лучше использовать <code>Promise.allSettled()</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Когда каждый remote имеет собственный loading/error state и успешные виджеты должны продолжить работу. Результаты
fulfilled и rejected обрабатывают по отдельности.

**Полный ответ**

Для загрузки независимых remote одновременно с последующей агрегацией подходит Promise.allSettled: массив сохраняет
порядок входов, а каждый элемент содержит status и value либо reason. Ошибка одного входа не превращает всю агрегацию в
rejected.

```typescript
async function loadDashboard() {
    const results = await Promise.allSettled([
        Promise.resolve(['Ada']),
        Promise.reject(new Error('Unavailable')),
    ]);

    return results.map((r) =>
        r.status === 'fulfilled' ? {status: 'ready', data: r.value} : {status: 'error'},
    );
}
```

Однако результирующий promise завершится только после последнего входа. Для немедленного отображения быстрых виджетов
обновляй каждый slot непосредственно при завершении его loader, а allSettled используй, например, для общей телеметрии.
Зависший remote не должен бесконечно задерживать остальные. См.
[ECMAScript Promise.allSettled](https://tc39.es/ecma262/multipage/control-abstraction-objects.html#sec-promise.allsettled).

</td></tr></table>

</details>

<details>
<summary>Почему у каждого remote widget должен быть свой status: <code>idle</code>, <code>loading</code>, <code>ready</code>, <code>error</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Явная state machine исключает неоднозначные комбинации boolean flags и упрощает template control flow. Она также
позволяет отдельно измерять время загрузки, ошибки и повторные попытки каждого remote.

**Полный ответ**

Храни состояние в discriminated union: компилятор TypeScript запрещает обращаться к data, пока slot не ready. Это
надежнее трех независимых boolean, которые могут одновременно сказать loading и error.

```typescript
type Slot<T> =
    | {status: 'idle'}
    | {status: 'loading'}
    | {status: 'ready'; data: T}
    | {status: 'error'; message: string};

function canBook(slot: Slot<number>): boolean {
    return slot.status === 'ready' && slot.data > 0;
}
```

При повторной загрузке реши отдельно, нужно ли оставлять прежние данные: для read-only рекомендаций это допустимо, для
актуальной доступности билетов старое значение нельзя выдавать за подтвержденное. При необходимости добавь явное
состояние refreshing вместо комбинации флагов.

</td></tr></table>

</details>

<details>
<summary>Как host должен показывать loading/error state для каждого remote slot?</summary><br>
<table><tr><td>

**Короткий ответ**

Каждый slot имеет стабильный контейнер, собственный индикатор загрузки, доступное сообщение об ошибке и при
необходимости retry. Ошибка одного slot не должна визуально маскировать состояние другого.

**Полный ответ**

Host сохраняет оболочку slot при переходах idle/loading/ready/error, чтобы минимизировать layout shift и не сбрасывать
фокус. Пока remote отсутствует, резервирует место для skeleton, сообщает о сбое понятным текстом и дает кнопку повторной
попытки. Для динамического сообщения подходит live region (role="status" для обычного статуса), не нужно объявлять
каждый tick spinner.

Angular @defer имеет placeholder/loading/error блоки для собственных отложенных зависимостей. Но это не универсальный
loader удаленного модуля: при Native Federation загрузка entry, mount и бизнес-ошибки требуют явного состояния slot. См.
[Angular deferred loading](https://angular.dev/guide/templates/defer).

</td></tr></table>

</details>

<details>
<summary>Что должен делать host, если <code>movies</code> загрузился, а <code>ticket-availability</code> нет?</summary><br>
<table><tr><td>

**Короткий ответ**

Показать список фильмов и fallback в slot доступности. Выбор фильма можно сохранить, но действие, зависящее от второго
remote, нужно отключить или объяснить пользователю.

**Полный ответ**

Список фильмов имеет самостоятельную ценность, поэтому оставь его доступным даже при сбое ticket-availability. Host
хранит идентификатор выбранного фильма отдельно от состояния remote. Если пользователь выбирает другой фильм, при
успешном retry новый экземпляр ticket-availability получает актуальный id, а не id, захваченный первой попыткой.

Бронирование недоступно, пока нет подтвержденного состояния ready для текущего фильма. Не интерпретируй ошибку загрузки
как нулевое количество билетов: неизвестность и отсутствие мест — разные бизнес-состояния. После recovery проверь, что
данные относятся именно к текущему выбору, и только тогда включи зависимое действие.

</td></tr></table>

</details>

<details>
<summary>Что должен делать host, если <code>ticket-availability</code> загрузился, а <code>movies</code> нет?</summary><br>
<table><tr><td>

**Короткий ответ**

Показать fallback списка фильмов. Виджет доступности может остаться в empty state, если без выбранного фильма он не
имеет самостоятельного сценария.

**Полный ответ**

Ready модуля ticket-availability означает лишь успешную техническую загрузку. Для запроса доступности нужен movieId,
поэтому без выбора виджет может отображать нейтральное сообщение «Выберите фильм» вместо ложной ошибки или
бессмысленного запроса с undefined.

Если пользователь пришел по прямой ссылке с валидным movieId и доступность не зависит от загруженного списка, отказ
movies не обязан блокировать ticket-availability. Контракт host описывает эти зависимости явно: наличие параметра для
бизнес-запроса отличается от готовности другого remote.

</td></tr></table>

</details>

<details>
<summary>Как добавить retry для недоступного remote?</summary><br>
<table><tr><td>

**Короткий ответ**

Host повторно переводит конкретный slot в loading и запускает его mount после действия пользователя или ограниченного
backoff. Перед retry нужно очистить прежний ComponentRef, error и незавершенные subscriptions.

**Полный ответ**

Повторная попытка принадлежит конкретному slot: при новом запросе меняется поколение загрузки, а старый результат больше
не имеет права монтироваться. Даже если import нельзя отменить, его результат можно проигнорировать.

```typescript
function createLoader<T>(
    load: () => Promise<T>,
    mount: (value: T) => void,
    fail: (error: unknown) => void,
) {
    let generation = 0;

    return {
        async retry() {
            const current = ++generation;

            try {
                const value = await load();

                if (current === generation) {
                    mount(value);
                }
            } catch (error) {
                if (current === generation) {
                    fail(error);
                }
            }
        },
        dispose() {
            generation++;
        },
    };
}
```

Реальный host дополнительно уничтожает текущий ComponentRef и подписки перед повторным mount и при dispose. Ограничь
автоматические retries с backoff, не повторяй несовместимый контракт бесконечно. Ошибка evaluation ES module может
кешироваться, поэтому повтор того же import не гарантирует восстановление; может потребоваться новый корректный release
mapping или перезагрузка страницы. См.
[динамический import](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/import).

</td></tr></table>

</details>

<details>
<summary>Где лучше хранить статусы remote-виджетов: в компоненте, сервисе или store?</summary><br>
<table><tr><td>

**Короткий ответ**

Локальный slot state удобно хранить в host component или scoped loader service. Общий store нужен только если статус
используют удаленные части приложения, аналитика или централизованная recovery-логика.

**Полный ответ**

Состояние должно жить столько же, сколько владеющий им slot. Для независимого виджета достаточно сигнала в
host-компоненте; если loader используется несколькими потомками, можно предоставить сервис на уровне компонента.
Уничтожение host тогда прекращает его подписки и инвалидирует незавершенные попытки.

Глобальный store полезен для общего статуса приложения, например наблюдаемой политики восстановления. Но хранить там
ComponentRef или DOM-элементы не стоит: они привязаны к конкретному lifecycle, а старый slot может уже быть уничтожен.
Для нескольких экземпляров одного remote ключ состояния должен включать instance id, а не только имя модуля.

</td></tr></table>

</details>

<details>
<summary>Почему сервис загрузки remote не должен знать бизнес-логику приложения?</summary><br>
<table><tr><td>

**Короткий ответ**

Loader отвечает за разрешение модуля, создание компонента и технический lifecycle. Решения о фильмах, бронировании и
доступности принадлежат host orchestration или domain services, иначе loader нельзя переиспользовать.

**Полный ответ**

Loader возвращает проверенный технический результат: разрешенный exposed module, совместимость контракта, ошибку
загрузки или управляемый экземпляр компонента. Он может знать, как отменить операцию или освободить ресурс, но не должен
решать, можно ли купить билет.

Например, ticket-availability может потребоваться странице каталога и административному экрану. Одинаковый loader
обслуживает оба, а каждый host отдельно определяет required/optional, допустимый fallback и условия доступности
действия. Технический тест loader с подменным module resolver не требует моков бизнес-API; бизнес-тест host проверяет
реакцию на ready/error и выбранный movieId.

</td></tr></table>

</details>

### SSR и hydration

<details>
<summary>Могут ли remote-приложения быть SSR?</summary><br>
<table><tr><td>

**Короткий ответ**

Да, но server renderer должен уметь разрешить remote, загрузить совместимый server bundle и согласовать HTML с
последующей hydration. Это заметно сложнее browser-only композиции.

**Полный ответ**

SSR remote возможен, если host на сервере интегрирует совместимый модуль и выполняет его в контексте серверного рендера.
Browser entry с зависимостями от DOM нельзя автоматически считать server entry. Конкретный способ разрешения модулей
зависит от механизма federation и сборщика.

Для страницы каталога фильмов можно отрендерить список на сервере и передать его данные клиенту. При hydration клиент
должен загрузить ту же совместимую версию remote и построить то же дерево компонентов. Если виджет доступности нужен
только после выбора фильма, разумнее оставить его client-only: меньше серверных зависимостей и меньше риск ошибки
первого рендера. SSR выбирают по требованиям маршрута, а не для каждого remote без исключения.

</td></tr></table>

</details>

<details>
<summary>Какие дополнительные сложности появляются при SSR и micro frontends?</summary><br>
<table><tr><td>

**Короткий ответ**

Нужно согласовать server и browser entries, сетевую доступность remote с сервера, shared dependencies, latency,
кеширование, ошибки частичного render и детерминированный HTML для hydration.

**Полный ответ**

На сервере загрузка remote входит в критический путь ответа. Если сеть до него недоступна, страница может не
отрендериться целиком. У каждого независимого участка нужен deadline и понятная политика fallback; при отказе
обязательного каталога допустима ошибка страницы, при отказе рекомендаций лучше сохранить основной HTML.

При раздельном деплое server renderer и browser resolver должны работать с согласованным набором версий. Кеширование
manifest только по имени remote опасно: при обновлении версия может измениться между SSR и hydration. Фиксируй release
mapping для конкретного ответа, а персональные данные не помещай в общий кеш между запросами. Проверяй SSR и первый
клиентский render одной страницы на одном release mapping, а не только сборку каждого remote.

</td></tr></table>

</details>

<details>
<summary>Чем <code>main.ts</code> отличается от <code>main.server.ts</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Browser entry инициализирует приложение в DOM и может настраивать client federation. Server entry экспортирует bootstrap
для renderer, принимает BootstrapContext и не должен выполнять browser-only код.

**Полный ответ**

В клиентском entry Native Federation может подготовить import map до импорта bootstrap. Серверный entry вызывается
renderer, который уже подготовил контекст платформы. Например, в server entry:

```typescript
import {type BootstrapContext, bootstrapApplication} from '@angular/platform-browser';
import {App} from './app/app';
import {config} from './app/app.config.server';

export default (context: BootstrapContext) => bootstrapApplication(App, config, context);
```

Общую конфигурацию приложения можно переиспользовать, а server-only providers добавлять отдельно. Не запускай client
entry на сервере только ради общего bootstrap: он может обращаться к DOM или настраивать неподходящий для сервера
browser resolver. См. [Angular SSR](https://angular.dev/guide/ssr).

</td></tr></table>

</details>

<details>
<summary>Что такое <code>BootstrapContext</code> в server bootstrap?</summary><br>
<table><tr><td>

**Короткий ответ**

BootstrapContext передает Angular server bootstrap контекст конкретного запроса, включая platform injector. Он нужен для
корректной изоляции и настройки server-rendered приложения.

**Полный ответ**

Это параметр bootstrap, содержащий platformRef. Через injector этой платформы приложение получает контекст,
подготовленный вызывающим renderer, вместо создания независимой платформы. Сам объект не является коллекцией HTTP
headers или данными пользователя.

У приложения по-прежнему есть собственные application и component injectors. Request-scoped provider следует настраивать
в соответствии с серверной инфраструктурой, а не сохранять данные запроса в глобальной переменной. Например,
персональный токен пользователя нельзя передавать через singleton уровня Node.js process. См.
[BootstrapContext](https://angular.dev/api/platform-browser/BootstrapContext).

</td></tr></table>

</details>

<details>
<summary>Почему <code>bootstrapApplication</code> на сервере требует <code>BootstrapContext</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Server renderer создает контекст для запроса и ожидает, что bootstrap использует его. Без контекста приложение может
создать неподходящую platform instance или потерять request-scoped providers.

**Полный ответ**

Современный серверный renderer создает платформу для render-операции и передает ее в функцию bootstrap. Вызов
bootstrapApplication(App, config) без третьего аргумента на сервере Angular 22 приводит к NG0401: Missing Platform. Это
не ошибка конфигурации federation, а нарушение контракта с renderer.

Используй переданный context, а не самостоятельно созданную глобальную platformRef. Иначе даже при обходе ошибки можно
потерять изоляцию параллельных рендеров. Проверяй это реальным renderApplication с двумя разными запросами, а не только
компиляцией типа BootstrapContext. См. [NG0401](https://angular.dev/errors/NG0401).

</td></tr></table>

</details>

<details>
<summary>Почему при SSR возникает ошибка <code>window is not defined</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Server runtime не предоставляет browser global window. Ошибка возникает, если код обращается к нему при import, создании
компонента или server render до проверки платформы.

**Полный ответ**

Импорт ES module исполняет его top-level код до вызова функций компонента. Например, `const width = window.innerWidth`
на уровне файла упадет еще до ngOnInit. Проверка платформы в компоненте не поможет, если модуль уже был статически
импортирован.

Сделай browser-зависимую интеграцию ленивой: внутри browser-only render callback загрузи модуль через import().
Обработай отклонение promise и проверь, что владелец виджета еще существует после загрузки. Удобный тест: выполнить
серверный render в Node без глобального window и убедиться, что модуль не был вызван.

</td></tr></table>

</details>

<details>
<summary>Почему при SSR возникает ошибка <code>document is not defined</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Node server не имеет browser DOM document. Прямой DOM-код и browser-only libraries нужно изолировать от server path или
запускать после перехода в browser render phase.

**Полный ответ**

В Angular можно получить документ через DI-токен DOCUMENT, в том числе в server renderer. Это удобно для
платформонейтральных операций с предоставленным документом, но не означает, что на сервере существуют реальная геометрия
viewport, focus или browser layout.

Например, для вычисления размеров меню по getBoundingClientRect нужен браузер, а для установки title можно использовать
Angular Title. Не добавляй глобальный fake document на Node process для всех запросов: он скрывает дефекты и создает
общее состояние. См. [Angular SSR](https://angular.dev/guide/ssr).

</td></tr></table>

</details>

<details>
<summary>Почему <code>ngOnInit</code> не всегда подходит для загрузки remote widgets?</summary><br>
<table><tr><td>

**Короткий ответ**

ngOnInit выполняется и при SSR, а view containers могут быть еще не готовы. Browser-only remote лучше монтировать после
первого client render, когда доступны DOM и view queries.

**Полный ответ**

ngOnInit вызывается при инициализации компонента до готовности его view. Поэтому required view query при раннем чтении
может выбросить ошибку. Кроме того, этот lifecycle hook работает в SSR: запуск remote с browser-only зависимостью
приведет к серверной ошибке даже при корректно настроенном client federation.

Синхронно в ngOnInit можно подготовить данные и состояние. Для browser mount используй afterNextRender, а не только
ngAfterViewInit, который тоже выполняется при SSR. Если загрузка asynchronous, проверь lifecycle перед createComponent:
пользователь может уйти с маршрута до завершения import().

</td></tr></table>

</details>

<details>
<summary>Когда использовать <code>afterNextRender()</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Когда интеграция требует созданного DOM, browser APIs или доступного ViewContainerRef после следующего render. Render
callbacks не выполняются на сервере, поэтому подходят для browser-only монтирования.

**Полный ответ**

Callback регистрируют в injection context, например в конструкторе. Он запускается после render в браузере, но не в SSR.
В обычном client-only slot без incremental hydration это позволяет получить готовый ViewContainerRef:

```typescript
import {afterNextRender, Component, viewChild, ViewContainerRef} from '@angular/core';

@Component({template: '<p>Movies</p>'})
class Movies {}

@Component({template: '<ng-container #slot />'})
export class Shell {
    private readonly slot = viewChild.required('slot', {read: ViewContainerRef});

    constructor() {
        afterNextRender(() => this.slot().createComponent(Movies));
    }
}
```

Здесь компонент локальный для примера; remote потребуется сначала загрузить, обработать ошибку и проверить уничтожение
владельца. Callback не гарантирует завершение hydration всех компонентов, особенно deferred областей, поэтому не изменяй
чужое server DOM вручную. См. [afterNextRender](https://angular.dev/api/core/afterNextRender).

</td></tr></table>

</details>

<details>
<summary>Почему remote widgets часто монтируют только на клиенте, даже если shell поддерживает SSR?</summary><br>
<table><tr><td>

**Короткий ответ**

Так shell сохраняет SEO и быстрый initial HTML, а remote integration избегает server federation, browser globals и
hydration mismatch. Цена — placeholder до client mount и более поздняя готовность виджета.

**Полный ответ**

В примере movie-ticket shell сервер может отдать заголовок, контейнеры и нейтральное состояние до загрузки виджетов.
Одинаковая начальная структура DOM на сервере и клиенте позволяет Angular переиспользовать HTML; после клиентского
render владелец slot создает remote.

За это платим более поздним появлением содержимого и потенциальным layout shift. Для важного SEO-контента такая
стратегия может не подходить. Резервируй место под виджет, показывай доступный loading/error и измеряй время до
готовности именно remote, а не только TTFB shell.

</td></tr></table>

</details>

<details>
<summary>Как сделать SSR-safe код в Angular?</summary><br>
<table><tr><td>

**Короткий ответ**

Не обращаться к browser globals на уровне модуля, использовать platform-neutral APIs, изолировать browser services и
выполнять DOM-интеграции в render callbacks или после явной проверки платформы.

**Полный ответ**

Раздели платформонейтральную логику и адаптеры окружения. Например, API получения предпочтения темы может иметь
серверную реализацию на основе request cookie и клиентскую реализацию на основе браузерного хранилища. Начальное
значение темы при этом нужно согласовать, чтобы не получить разные ветки шаблона. Изолируй статические imports
библиотек, обращающихся к DOM при evaluation.

Если проверка платформы нужна внутри сервиса, используй PLATFORM_ID и isPlatformBrowser; для операций с DOM удобнее
render callback. Не выбирай разные элементы шаблона через isPlatformBrowser во время первого render без согласованного
placeholder. Проверка безопасности SSR должна включать реальный Node render без browser globals, а проверка hydration -
браузерный запуск с тем же HTML и данными.

</td></tr></table>

</details>

<details>
<summary>Почему manifest может открываться в браузере, но не загружаться во время SSR?</summary><br>
<table><tr><td>

**Короткий ответ**

URL localhost с точки зрения server process, container или cloud runtime может указывать не туда, куда в браузере. Также
мешают DNS, CORS-подобные gateway rules, TLS, network policy и отсутствие запущенного remote.

**Полный ответ**

localhost означает loopback именно процесса, выполняющего запрос. В контейнере shell адрес localhost:4201 обращается к
самому контейнеру, а не к remote в соседнем контейнере или на машине разработчика. На сервере обычно используют
отдельный service DNS name; клиенту нужен публично доступный origin.

Проверяй manifest и ссылки на его chunks непосредственно из сетевого окружения SSR. Успешный GET из DevTools браузера не
доказывает доступность с сервера. Node fetch не применяет браузерную CORS-модель, но серверная сеть все равно может
блокироваться TLS, прокси или политикой egress. Не ослабляй TLS для обхода недоступности; исправляй адрес, сертификаты и
конфигурацию окружения.

</td></tr></table>

</details>

<details>
<summary>Что такое hydration mismatch и как микрофронтенды могут его спровоцировать?</summary><br>
<table><tr><td>

**Короткий ответ**

Mismatch возникает, когда client ожидает DOM, отличный от server HTML. Remote может изменить разметку до hydration,
отрендерить разные данные или создать browser-only элементы в server-rendered области.

**Полный ответ**

Angular сопоставляет уже существующие DOM nodes с деревом, которое ожидает клиент. Если сервер отрендерил Movies v1, а
клиент загрузил Movies v2 с другой структурой, сопоставление может сломаться. Аналогичная проблема возникает при
добавлении сторонней библиотекой DOM-узлов до hydration, разном порядке сортировки или разных начальных данных.

Используй один release mapping и стабильное начальное состояние, для client-only slot оставляй одинаковый placeholder.
Не исправляй все mismatch глобальным отключением hydration: ngSkipHydration на конкретном component host допустим как
временная мера для изолированной несовместимой интеграции, но требует повторного рендера его subtree. В браузерном тесте
проверяй отсутствие NG05xx и сохранение серверных DOM-элементов, а не только видимый текст. См.
[Angular hydration](https://angular.dev/guide/hydration).

</td></tr></table>

</details>

### Deployment, versioning и rollback

<details>
<summary>Какие артефакты деплоит remote-приложение?</summary><br>
<table><tr><td>

**Короткий ответ**

remoteEntry.json, JavaScript chunks, styles, assets и при необходимости server bundle. Все ссылки из entry должны
оставаться доступными как единый согласованный release.

**Полный ответ**

Выпуск Native Federation обычно содержит JSON metadata (`remoteEntry.json`), JavaScript ES modules, CSS, ресурсы и
сведения о shared dependencies; для SSR могут потребоваться отдельные серверные артефакты. Классический Webpack Module
Federation обычно использует `remoteEntry.js`: JSON entry не является универсальным форматом.

Публикуют весь набор под неизменяемым release path, например `/movies/1.4.2/`. Entry загружается раньше exposed module и
содержит ссылки на файлы, необходимые для его выполнения. Проверять только HTTP 200 для entry недостаточно: следует
открыть каждый поддерживаемый exposed module в host, включая shared dependencies, lazy chunks, CSS и assets. Если entry
доступен, а один из его chunks еще не опубликован, пользователь получит ошибку уже после монтажа страницы.

См. [Native Federation](https://github.com/native-federation/orchestrator/blob/main/docs/architecture.md) и
[Webpack Module Federation](https://webpack.js.org/concepts/module-federation/).

</td></tr></table>

</details>

<details>
<summary>Где должен лежать <code>remoteEntry.json</code> после деплоя?</summary><br>
<table><tr><td>

**Короткий ответ**

По стабильному HTTPS URL, доступному host и разрешенному security policy. Часто это CDN path, связанный с приложением
или версией, например /movies/1.4.2/remoteEntry.json.

**Полный ответ**

Размещают entry по HTTPS URL, доступному именно тому runtime, который загружает remote (браузер или SSR process).
Например, `https://cdn.example.com/movies/1.4.2/remoteEntry.json` указывает на неизменяемый релиз, а отдельный manifest
выбирает активную версию. URL не обязан быть одним и тем же для всех выпусков.

Проверяют корректность относительных путей, MIME types, CORS для cross-origin ES modules и CSP приложения. Если frontend
опубликован под `/movies/1.4.2/`, но сборка генерирует ссылки на корень CDN, entry откроется, а импорт chunks может
завершиться 404. При SSR также проверяют доступность URL из серверной сети. Не следует хранить секреты в публичном
manifest или entry.

</td></tr></table>

</details>

<details>
<summary>Где хранить manifest для dev/stage/prod?</summary><br>
<table><tr><td>

**Короткий ответ**

В environment-specific конфигурации или config service, управляемом deployment pipeline. Не следует вручную менять
production manifest без истории, валидации и возможности быстрого rollback.

**Полный ответ**

Хранят mapping окружения в версионируемом config artifact или управляемом config service. Например, production manifest
Native Federation может выглядеть так:

```json
{
    "movies": "https://cdn.example.com/movies/1.4.2/remoteEntry.json"
}
```

Dev и stage используют свои URL; один и тот же собранный host может загрузить нужную конфигурацию при старте.
Продвижение версии должно проходить проверку schema, разрешенных origin, доступности entry и совместимости контракта.
Manifest публичен: клиент может прочесть его, поэтому токены и пароли в нем хранить нельзя.

Важно сохранять историю mapping и его последний работоспособный вариант. Если manifest встроен в bundle host, для
изменения URL потребуется новый выпуск host. Runtime manifest позволяет менять URL без пересборки, но вводит отдельную
зависимость на этапе запуска.

</td></tr></table>

</details>

<details>
<summary>Как деплоить host и remote-приложения независимо?</summary><br>
<table><tr><td>

**Короткий ответ**

У каждого приложения должен быть отдельный build и release pipeline. Remote сначала публикует versioned assets, затем
контролируемо обновляется manifest; host выпускается отдельно и сохраняет совместимость с доступными версиями remote.

**Полный ответ**

У каждого приложения собственные build и deploy. Независимость не означает, что одновременно активные версии совместимы
автоматически: совместимость проверяют контрактными тестами и интеграцией старого и нового host.

Порядок публикации remote:

1. Собрать весь artifact set и загрузить его по пути, содержащему идентификатор выпуска.
2. Проверить entry и загрузку реальных exposed modules из этого пути, не меняя production mapping.
3. Одним изменением активировать новый mapping (желательно условным обновлением, чтобы конкурирующие deploy не
   перезаписали друг друга).
4. Проверить ошибки загрузки и бизнес-сценарии, сохранив предыдущую версию для rollback.

Host можно выпускать отдельно, если он поддерживает текущий и предыдущий контракт remote. Нельзя удалять старые chunks
сразу после изменения mapping: открытая вкладка могла загрузить старый entry и только позже запросить lazy module.

</td></tr></table>

</details>

<details>
<summary>Как host узнает URL нового remote-приложения?</summary><br>
<table><tr><td>

**Короткий ответ**

Из manifest, который загружается при старте или встраивается для конкретного окружения. Обновление mapping переключает
host на новый remote без изменения его application code.

**Полный ответ**

При динамической конфигурации host читает manifest и передает соответствие имени remote и URL в механизм федерации при
инициализации. Затем загружает нужный exposed module по имени. Обновление mapping влияет на следующие инициализации; уже
открытая вкладка может продолжать использовать предыдущий import map и экземпляры модулей. Простая перезагрузка manifest
не гарантирует замену уже загруженного JavaScript.

У host, который явно компилирует URL в bundle, другой жизненный цикл: смена адреса требует сборки и публикации host. В
обоих случаях конфигурация должна выбирать только разрешенные remote и origin; загрузка произвольного URL из query
string позволяет выполнить посторонний код в контексте host.

</td></tr></table>

</details>

<details>
<summary>Как версионировать контракты между host и remote?</summary><br>
<table><tr><td>

**Короткий ответ**

Версионируют exposed modules, TypeScript/schema package или capability metadata по SemVer. Breaking change получает
новую major-версию или новый параллельный contract identifier.

**Полный ответ**

Версионируют публичный контракт отдельно от версии сборки: имена exposed modules, exported symbols, inputs, outputs,
payload schema и семантику операций. По [SemVer](https://semver.org/) совместимое добавление относится к minor,
совместимое исправление к patch, а несовместимое изменение опубликованного API требует major.

Например, удаление `./Routes` нельзя сделать совместимым только за счет сохранения TypeScript package version. Host
загружает модуль в runtime, поэтому скомпилированный ранее host не увидит ошибку на этапе компиляции.

Версию контракта можно публиковать как capability metadata вместе с immutable entry; host проверяет возможность
использования нужного API перед монтажом. Версия Angular/shared singleton — отдельное ограничение, его нельзя считать
автоматически выполненным только потому, что версии бизнес-контракта совпали.

</td></tr></table>

</details>

<details>
<summary>Как организовать backward compatibility между host и remote?</summary><br>
<table><tr><td>

**Короткий ответ**

Сначала remote добавляет новый API, сохраняя старый, затем обновляются consumers, и только после измеренного перехода
удаляется legacy contract. Полезны defaults, optional fields и tolerant readers.

**Полный ответ**

Сначала расширяют контракт, сохраняя прежнее поведение (expand), затем обновляют consumers и только после прекращения
использования старого API удаляют его (contract). Например, новое необязательное поле события совместимо со старым
consumer, если оно не меняет смысл прежних полей. Новый consumer должен уметь читать старое событие, когда producer еще
не обновлен.

```typescript
interface MovieSelected {
    id: string;
    title?: string;
}

function selectedLabel(event: MovieSelected): string {
    return event.title ?? event.id;
}
```

Старый producer передает только `id`, новый может добавить `title`. Не следует менять тип `id` или придавать ему другой
смысл в пределах того же контракта. Runtime payload от независимо выпущенного producer нужно валидировать на границе:
TypeScript interfaces сами по себе не проверяют JSON. Проверяют обе пары (новый host/старый remote и старый host/новый
remote) с реальными build artifacts.

</td></tr></table>

</details>

<details>
<summary>Как безопасно изменить <code>exposedModule</code> или <code>exportName</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Временно публиковать старое и новое имя, обновить host, проверить production usage и только затем удалить alias.
Изменение должно проходить contract и integration tests.

**Полный ответ**

На переходном выпуске remote оставляет старое exposed имя и добавляет новое, ссылаясь на одну реализацию. Например, во
federation config:

```typescript
const exposes = {
    './Routes': './src/app/routes.ts',
    './MovieRoutes': './src/app/routes.ts',
};
```

Это сохраняет старый runtime ключ `./Routes`, одновременно позволяя обновить host на `./MovieRoutes`. При смене имени
TypeScript export аналогично временно экспортируют прежний символ как alias нового. Однако alias должен сохранять форму
и смысл старого контракта, а не только его имя.

Проверяют, что оба exposed ключа реально загружаются опубликованным host, измеряют использование старого API, учитывают
допустимый срок жизни старых сессий и только потом удаляют alias в несовместимом выпуске.

</td></tr></table>

</details>

<details>
<summary>Почему нельзя бездумно переименовывать exposed module?</summary><br>
<table><tr><td>

**Короткий ответ**

Его имя — часть runtime API, записанная в host configuration. В отличие от внутреннего refactoring, компилятор remote не
найдет внешних consumers и не предупредит об их поломке.

**Полный ответ**

Exposed key — внешний runtime API. Компилятор remote видит только внутренние imports и exports; host часто загружает имя
строкой из своей конфигурации. Поэтому локальный refactoring `./Routes` в `./MovieRoutes` может собраться без ошибок и
сломать отдельно развернутые host.

Защита: хранить список поддерживаемых exposed keys как контракт, проверять их против опубликованного entry и выполнять
интеграционные проверки предпочтительно с предыдущим production host. Тест импорта исходного `routes.ts` из mono-repo не
проверяет runtime resolution exposed key. Без переходного alias такое переименование является breaking change.

</td></tr></table>

</details>

<details>
<summary>Что будет, если host старый, а remote новый?</summary><br>
<table><tr><td>

**Короткий ответ**

Все продолжит работать только при backward-compatible remote contract. Удаленный export, переименованный input или
измененная payload schema приведут к runtime-ошибке старого host.

**Полный ответ**

Старый host сохранит работоспособность, если новый remote продолжает предоставлять обещанные exposed keys, exports, типы
и поведение API, а требования к shared runtime совместимы. Например, добавление необязательного input обычно не мешает
старому consumer, но превращение существующего input в обязательный способно сломать монтаж.

Важно проверять реальный старый host с новым artifact, а не только компилировать оба приложения на текущем исходном
коде. Пока старый host доступен по кешу или открыт во вкладке, новый remote не должен удалять прежний runtime контракт.
При несовместимости лучше удерживать старый mapping или публиковать параллельный major.

</td></tr></table>

</details>

<details>
<summary>Что будет, если remote старый, а host новый?</summary><br>
<table><tr><td>

**Короткий ответ**

Новый host может запросить отсутствующий export или передать неподдерживаемые данные. Поэтому host должен либо
поддерживать старый контракт, либо проверять capability/version до использования новой функции.

**Полный ответ**

Новый host может попасть на старый remote после rollback, canary или открытия ранее полученной конфигурации. Если host
требует новую возможность, безопаснее проверить ее наличие либо использовать прежний совместимый API.

Пример runtime-проверки при выборе обработчика из загруженного модуля (упрощенный контракт, не API федерации):

```typescript
type OpenMovie = (id: string) => string;

interface Remote {
    openMovie: OpenMovie;
    openMovieV2?: OpenMovie;
}

function open(remote: Remote, id: string): string {
    return typeof remote.openMovieV2 === 'function'
        ? remote.openMovieV2(id)
        : remote.openMovie(id);
}
```

На старом remote работает `openMovie`, новый может предоставить `openMovieV2`. В реальном приложении сначала проверяют,
что обязательный export действительно существует и имеет нужную форму. Проверка наличия функции не доказывает
семантическую совместимость; ее подтверждают контрактные тесты. Если прежний API отсутствует и новая возможность
обязательна, host показывает error state, а не имитирует успешный результат.

</td></tr></table>

</details>

<details>
<summary>Нужно ли кешировать federation manifest?</summary><br>
<table><tr><td>

**Короткий ответ**

Да, но обычно с коротким TTL, revalidation или управляемым versioned URL. Стратегия зависит от того, насколько быстро
нужно переключать remote и отключать аварийный release.

**Полный ответ**

Да, но выбор зависит от того, изменяемый ли URL. Manifest, который выбирает активную версию remote, должен быстро
учитывать rollout и rollback. Например, `Cache-Control: no-cache` разрешает хранить ответ, но требует revalidation перед
повторным использованием; вместе с ETag это позволяет получить 304 без передачи всего документа. `no-store` запрещает
хранение. Небольшой `max-age` уменьшает число запросов, но откладывает переключение версии.

Если mapping персонализирован для canary, необходимо исключить выдачу варианта одного пользователя другому через общий
CDN cache. Для неизменяемого versioned manifest допустим длительный TTL, если отдельный механизм выбирает активный URL.
Проверяют также service worker: его собственное кеширование может не соответствовать ожиданиям HTTP cache.

См. [RFC 9111, Cache-Control](https://www.rfc-editor.org/rfc/rfc9111.html#section-5.2).

</td></tr></table>

</details>

<details>
<summary>Какие риски есть у кеширования <code>remoteEntry.json</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Устаревший entry может ссылаться на удаленные chunks или старый контракт. Смешивание entry одного release с assets
другого вызывает ошибки импорта, которые трудно воспроизвести локально.

**Полный ответ**

Риск возникает, если entry и chunks имеют различный жизненный цикл. Клиент мог сохранить entry версии 1, который
указывает на lazy chunk версии 1. Если во время деплоя этот файл удалили или заменили другим содержимым, загрузка
завершится 404 либо несовместимым модулем. Отключение кеша одного entry не исправляет уже открытые вкладки.

Решение: неизменяемый artifact set для каждой версии. Сначала загружают все assets версии 2, затем переключают manifest;
entry и chunks версии 1 сохраняют на время поддержки старых сессий и rollback. Не перезаписывают файлы по тому же
versioned URL. Проверка deployment должна включать повторную загрузку old remote после активации new remote, в том числе
lazy import, который ранее еще не выполнялся.

</td></tr></table>

</details>

<details>
<summary>Почему <code>remoteEntry.json</code> часто кешируют осторожнее, чем JS chunks?</summary><br>
<table><tr><td>

**Короткий ответ**

Entry является изменяемой картой текущего release, а content-hashed chunks immutable. Chunks можно кешировать надолго,
тогда как entry должен достаточно быстро указывать на актуальный набор файлов.

**Полный ответ**

Различие не в расширении файла, а в изменяемости URL. Если entry лежит по одному адресу и обновляется при каждом деплое,
ему нужна revalidation или небольшой TTL. JS chunk с content hash и неизменяемым содержимым можно хранить долго. Но
versioned entry тоже может быть immutable, если его никогда не перезаписывают.

Пример политики HTTP cache:

```text
# /federation.manifest.json
Cache-Control: no-cache
ETag: "mapping-42"

# /movies/1.4.2/remoteEntry.json и immutable chunks
Cache-Control: public, max-age=31536000, immutable
```

Второе правило корректно только для общедоступных артефактов, закрепленных за уникальным выпуском. При rollback меняют
изменяемый manifest, а не содержимое закешированного entry. Длинный TTL не отменяет обязанности хранить старые chunks.
См. [RFC 8246, immutable](https://www.rfc-editor.org/rfc/rfc8246.html).

</td></tr></table>

</details>

<details>
<summary>Как CDN влияет на деплой микрофронтендов?</summary><br>
<table><tr><td>

**Короткий ответ**

CDN снижает latency и распределяет assets, но добавляет cache keys, propagation delay, CORS/CSP настройки и
invalidation. Release должен учитывать согласованность entry и chunks во всех edge locations.

**Полный ответ**

CDN приближает статические файлы к пользователю. Для remote полезно публиковать entry и chunks под неизменяемым URL
версии, например /catalog/v42/. Тогда CDN может долго кешировать файлы сборки, не перепутывая их с новой версией.

Управляющий manifest меняется чаще и требует иной стратегии кеширования. Перед переключением manifest проверьте
доступность метаданных и всех файлов новой версии. Для remote на другом origin понадобится корректная настройка CORS и
политики загрузки скриптов.

CDN не делает распространение обновления мгновенным. Поэтому старые файлы оставляют доступными, пока клиенты еще могут
использовать предыдущую конфигурацию.

</td></tr></table>

</details>

<details>
<summary>Как CDN cache может сломать загрузку remote?</summary><br>
<table><tr><td>

**Короткий ответ**

Очистка устаревшего entry может быстро переключить клиентов на исправление. Но удаление старых chunks или
несогласованная invalidation оставит открытые сессии с entry, ссылки которого больше не работают.

**Полный ответ**

Пользователь получил entry версии 41, после чего команда выпустила версию 42 и удалила старые файлы. Когда пользователь
впервые открывает ленивый маршрут, браузер запрашивает chunk версии 41 и получает 404. Очистка manifest не исправит уже
загруженный граф модулей.

Публикуйте файлы под именами версии или хешем, а переключение manifest выполняйте после проверки доступности новой
сборки. Старые entry и chunks храните в течение оговоренного периода поддержки сессий; один TTL не гарантирует
завершение открытой вкладки.

![Старая вкладка продолжает использовать файлы предыдущего выпуска](assets/mfe-cdn-rollout.png)

</td></tr></table>

</details>

<details>
<summary>Что такое canary deployment для remote-приложения?</summary><br>
<table><tr><td>

**Короткий ответ**

Это направление небольшой доли пользователей или внутренних сотрудников на новую версию remote. Manifest или edge
routing выбирает версию, а метрики сравниваются до полного rollout.

**Полный ответ**

При canary один и тот же host получает разные совместимые версии remote. Например, небольшой стабильной группе
назначается версия 42, остальным версия 41. Назначение сохраняют между переходами, чтобы пользователь не менял версию
случайно во время сценария.

Сравнивайте долю ошибок загрузки и монтирования, время загрузки и успех ключевого действия относительно контрольной
группы. При превышении заранее заданного порога прекращают новую выдачу версии 42.

Canary не отзывает код из уже открытой вкладки. Для остановки распространения нужен корректный указатель на предыдущий
выпуск и продолжение поддержки обеих версий.

</td></tr></table>

</details>

<details>
<summary>Как feature flags помогают деплоить микрофронтенды?</summary><br>
<table><tr><td>

**Короткий ответ**

Flag может включить новый remote, contract path или функцию для выбранной аудитории без повторной сборки. Нужны
предсказуемый fallback, владелец flag и удаление завершенных флагов.

**Полный ответ**

Флаг может менять решение о показе виджета или выборе версии до его загрузки. Например, после публикации нового каталога
флаг включает его для сотрудников, остальные получают прежний маршрут. Отдельная доставка и включение функции становятся
разными операциями.

Если флаг выключен или сервис конфигурации недоступен, host должен заранее иметь допустимое поведение. Флаг не заменяет
авторизацию: сервер независимо проверяет права пользователя.

Для временного флага назначают владельца и срок удаления. Иначе число поддерживаемых комбинаций растет, а тесты начинают
пропускать редко используемые ветки.

</td></tr></table>

</details>

<details>
<summary>Как организовать rollback remote-приложения?</summary><br>
<table><tr><td>

**Короткий ответ**

Хранить предыдущие immutable releases и атомарно вернуть manifest mapping на проверенный remoteEntry.json. Старые entry
и chunks нельзя удалять до завершения cache TTL и активных сессий.

**Полный ответ**

В схеме с динамическим manifest host выбирает URL remote при загрузке. Например, версия 42 сломала оформление заказа, а
версия 41 проверена вместе с текущим host. Верни указатель manifest с версии 42 на 41, не перезаписывая артефакты обеих
версий.

![Переключение указателя манифеста на предыдущую версию](assets/mfe-remote-rollback.png)

Порядок действий:

1. Проверь доступность entry и всех chunks версии 41 и совместимость shared dependencies с текущим host.
2. Опубликуй новый manifest с URL версии 41 одной операцией и обеспечь его повторную валидацию при чтении.
3. Проверь загрузку remote и оформление заказа в новой сессии, сравни ошибки с предыдущим выпуском.

Вкладка, в которой модуль версии 42 уже загружен, не обязана переключиться сразу: runtime может сохранить
инициализированный контейнер и разделяемые зависимости. Для нее предусмотрен безопасный перезапуск сессии. Откат
клиентского кода не отменяет записанные сервером данные и не заменяет проверку совместимости API.

[Документация webpack: динамические remote-контейнеры](https://webpack.js.org/concepts/module-federation/).

</td></tr></table>

</details>

<details>
<summary>Как организовать rollback host-приложения?</summary><br>
<table><tr><td>

**Короткий ответ**

Повторно активировать предыдущий host release и соответствующую конфигурацию manifest. Rollback должен учитывать, что
remote уже могли перейти вперед, поэтому их контракты обязаны быть backward-compatible.

**Полный ответ**

Возврат host к предыдущей версии включает не только его HTML и chunks, но и совместимую конфигурацию remote. Например,
host 17 ожидает событие checkoutCompleted версии 1, а новый remote выпускает версию 2. Простое переключение host на 17
может нарушить оформление заказа.

Проверяйте матрицу поддерживаемых комбинаций и храните проверенные пары версий. При необходимости переключайте manifest
вместе с host. Сохраняйте доступность файлов обеих сборок на время перехода.

Точка возврата не отменяет серверные операции, выполненные пользователем. Для бизнес-данных отдельно действуют правила
миграций и совместимости API.

</td></tr></table>

</details>

<details>
<summary>Как откатить сломанный remote без деплоя host?</summary><br>
<table><tr><td>

**Короткий ответ**

Изменить управляемый manifest/config или remote feature flag так, чтобы host не монтировал виджет либо использовал
резервную версию. Host должен заранее поддерживать отсутствие optional remote.

**Полный ответ**

Если адрес remote определяется внешним manifest, оператор может вернуть указатель на предыдущую совместимую сборку. Для
нового клиента host загрузит прежний entry; его собственный bundle менять не нужно.

Уже загруженный ESM может остаться в module map открытой вкладки. Поэтому переключение конфигурации не обещает
мгновенного отката активной сессии. Может потребоваться контролируемая повторная загрузка страницы.

Для необязательного виджета полезен отдельный флаг отключения. Критический маршрут должен иметь понятное состояние
недоступности, а не молча подменять данные.

</td></tr></table>

</details>

<details>
<summary>Что должен показывать host, если remote не загрузился после деплоя?</summary><br>
<table><tr><td>

**Короткий ответ**

Локальный доступный fallback с понятным сообщением и retry, если повтор может помочь. Критический remote может
переводить весь сценарий в error state, но не должен оставлять пустой экран без объяснения.

**Полный ответ**

При ошибке необязательных рекомендаций каталог должен продолжить работу, а в месте виджета показать сообщение и, когда
уместно, кнопку повторной попытки. Ошибка критической области, например оплаты, требует остановить ее сценарий и
предложить безопасный выход.

Различайте временный сетевой отказ и несовместимость контракта. Повтор запроса может помочь при первом, но не исправит
отсутствующий export или неподдерживаемую версию.

Проверяйте доступность fallback для клавиатуры и скринридера. Сохраните остальную навигацию и не сообщайте об успехе
операции, если remote не подтвердил результат.

</td></tr></table>

</details>

<details>
<summary>Какие метрики и алерты нужны для микрофронтендов в production?</summary><br>
<table><tr><td>

**Короткий ответ**

Успешность и latency загрузки entry/chunks, mount time, ошибки по remote/version, fallback rate, contract errors и
влияние на Core Web Vitals. Алерт должен указывать конкретный remote и release.

**Полный ответ**

Разделите наблюдения по этапам: получение manifest, загрузка entry, получение chunks, монтирование и полезное действие.
Например, рост 404 на chunks после публикации указывает на проблему доставки, а рост ошибок при монтировании с успешной
загрузкой требует проверить контракт.

Добавляйте измерения версии host и remote, окружения и результата. Следите за долей ошибок и задержкой, а не только за
средними значениями, чтобы видеть медленные сессии. Сравнение canary и контроля позволяет не путать общий сетевой сбой с
регрессией версии.

Алерт должен содержать достаточно контекста для расследования и разумный порог по объему выборки. Не включайте
пользовательские данные в метки метрик.

</td></tr></table>

</details>

<details>
<summary>Как логировать ошибки загрузки remote-приложений?</summary><br>
<table><tr><td>

**Короткий ответ**

Добавлять remote name, entry URL, exposed module, host/remote versions, environment, этап загрузки и correlation ID.
Секреты и персональные payloads в client logs отправлять нельзя.

**Полный ответ**

Запись о сбое полезна, если по ней можно восстановить контекст без содержимого действий пользователя. Например,
remote=catalog, версия 42, host=17, этап=загрузка chunk, причина=HTTP 404. Идентификатор запроса позволяет связать
событие с мониторингом доставки.

Классифицируйте сетевой отказ, отсутствие exports и ошибку контракта отдельно. Для адресов сохраняйте только необходимые
безопасные части: query и fragment могут содержать секреты или персональные идентификаторы.

Ограничьте повторяющиеся события, но сохраните счетчик отказов. Иначе сбой одного ресурса у множества клиентов может
скрыть реальные масштабы проблемы.

</td></tr></table>

</details>

<details>
<summary>Как проверять совместимость host и remote в CI?</summary><br>
<table><tr><td>

**Короткий ответ**

Собирать каждый remote, поднимать его artifacts и запускать contract/integration tests поддерживаемых host versions.
Также проверять shared dependency ranges и наличие всех exposed exports.

**Полный ответ**

Соберите кандидат remote один раз и разместите именно эти файлы на тестовом сервере. Матрица должна включать текущий
host в production и его следующую версию, если она уже поддерживается. Проверяйте наоборот: новый host с текущим remote,
чтобы независимые релизы не требовали синхронного деплоя.

Например, host версии 3 импортирует `./Cart` из manifest версии 7. Если кандидат версии 8 переименовал export, тест
должен упасть на импорте, даже когда обе сборки по отдельности успешны. Проверяйте также разрешенные версии shared
зависимостей, загрузку chunks и инициализацию на реальном артефакте. При провале обязательной пары не продвигайте
manifest.

![Матрица совместимости версий ведущего приложения и модулей](assets/mfe-ci-matrix.png)

См. [Module Federation](https://webpack.js.org/concepts/module-federation/).

</td></tr></table>

</details>

<details>
<summary>Какие contract tests нужны для host и remote?</summary><br>
<table><tr><td>

**Короткий ответ**

Это автоматическая проверка публичного соглашения между producer remote и consumer host: имен exports, inputs, outputs,
payload schemas и обязательного поведения без полного E2E всех реализаций.

**Полный ответ**

Зафиксируйте ожидания потребителя, а не все внутренние поля producer. Проверка должна охватывать форму данных и
семантику: допустимые значения, обязательность поля, реакцию на неизвестный тип события и обработку отказа.

Например, host ожидает событие `cartChanged` с числовым `count`. Тест проверяет, что кандидат remote отправляет это
значение после изменения корзины. Дополнительное необязательное поле допустимо, а замена числа на строку нарушает
контракт. Проверка TypeScript сама по себе не проверяет данные, полученные от другой сборки в runtime.

Проверьте ожидания host против реального producer, а не двух одинаковых моков. Принцип проверки взаимодействий описан в
[Pact](https://docs.pact.io/getting_started/how_pact_works); конкретный инструмент зависит от транспорта. Такие тесты не
заменяют браузерный тест загрузки и монтирования.

</td></tr></table>

</details>

<details>
<summary>Какие e2e-сценарии нужны перед выкладкой host и remotes?</summary><br>
<table><tr><td>

**Короткий ответ**

Загрузка каждого remote, основной cross-remote flow, partial failure, retry, старая/новая совместимая версия,
navigation, auth и rollback configuration. Проверяют также отсутствие блокировки host при optional remote failure.

**Полный ответ**

Запускайте браузер против сборок, которые будут опубликованы. Проверьте путь пользователя через несколько remote:
например, выбор товара в каталоге, переход в корзину, сохранение количества и возврат назад. Утверждения должны
проверять видимый результат и состояние, а не только отсутствие ошибок консоли.

Отдельно воспроизведите отказ сети при загрузке необязательного remote. В Playwright можно перехватить запрос entry
через `page.route` и вернуть 503: ожидайте доступный fallback, рабочую навигацию host и успешное восстановление после
повторной попытки, если это предусмотрено контрактом. Для восстановления выполняйте новый запрос или обновление страницы
согласно механизму загрузки: сбой динамического импорта может сохраняться в рамках текущей вкладки.

Проверьте совместимую прошлую версию с новым host и смену manifest при rollback. Не подменяйте все реальные модули
моками в успешном сценарии; имитация отказов дополняет его. См.
[Playwright Network](https://playwright.dev/docs/network).

</td></tr></table>

</details>

### CSS, UI и Design System

<details>
<summary>Кто должен отвечать за layout: host или remote?</summary><br>
<table><tr><td>

**Короткий ответ**

Host отвечает за page layout, размеры и расположение slots. Remote отвечает за содержимое внутри выделенной области и
должен корректно работать в явно документированных responsive constraints.

**Полный ответ**

Разделяй контракт размеров и внутреннюю реализацию. Host знает, в какой колонке находится виджет, доступную ширину и
место для loading skeleton. Remote знает, как перестроить свои карточки при изменении ширины этой колонки. Одна и та же
страница может содержать два виджета разного размера даже при одинаковом viewport.

Например, remote может использовать размер собственного контейнера:

```css
.widget {
    container-type: inline-size;
}

.cards {
    display: grid;
    gap: 1rem;
}

@container (width >= 480px) {
    .cards {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}
```

Host передает ширину через обычный layout, не зная структуру карточек. В Grid/Flex проверь минимальную ширину slot,
иначе длинное содержимое может растянуть страницу. Размер placeholder выбирай по контракту, а не по предположению о
финальной разметке, чтобы снизить сдвиг layout. См. [CSS Container Queries](https://www.w3.org/TR/css-contain-3/).

</td></tr></table>

</details>

<details>
<summary>Кто должен отвечать за внутренние стили виджета: host или remote?</summary><br>
<table><tr><td>

**Короткий ответ**

Remote владеет своей внутренней разметкой и component styles. Host может передавать semantic design tokens и параметры
контейнера, но не должен зависеть от внутренних selectors remote.

**Полный ответ**

Host задает тему и внешние ограничения, а remote определяет элементы, состояния и раскладку внутри своего компонента.
Например, общий токен должен описывать назначение цвета, а не конкретный DOM-элемент. Разместив токен на контейнере
виджета, можно передавать тему независимо от того, какими тегами remote реализует кнопку.

```css
/* Host */
.orders-slot {
    --app-action-color: #2255aa;
}

/* Remote */
.confirm {
    background: var(--app-action-color, #174080);
}
```

Fallback обеспечивает читаемое состояние при standalone-запуске. CSS custom properties обычно наследуются по DOM,
поэтому отдельно проверь overlay, вынесенный за пределы slot: ему может понадобиться собственный scope темы. Контракт
должен определять допустимые значения токенов и контраст текста, а не только список имен.

</td></tr></table>

</details>

<details>
<summary>Почему host не должен глубоко стилизовать внутренности remote?</summary><br>
<table><tr><td>

**Короткий ответ**

Внутренний DOM не является публичным контрактом и может измениться при независимом release. Deep selectors создают
скрытую связанность и ломают encapsulation, тестирование и безопасный rollout.

**Полный ответ**

Селектор вроде `.orders-slot .table > div:nth-child(2)` привязывает host к текущему DOM. Remote может заменить div на
семантический элемент или добавить wrapper, и обновление без изменений TypeScript API внезапно сломает композицию.

В Angular также не считай `::ng-deep` способом расширения публичного API: для правила он отключает обычное ограничение
области действия emulated styles. Shadow DOM может вообще не предоставить доступ к внутренним элементам. Если продукту
нужен другой размер строки, добавь документированный input или token в remote. Проверяй публичное поведение test host, а
внутреннюю разметку оставляй предметом тестов самого remote. См.
[Angular component styles](https://angular.dev/guide/components/styling).

</td></tr></table>

</details>

<details>
<summary>Какие проблемы со стилями бывают в микрофронтендах?</summary><br>
<table><tr><td>

**Короткий ответ**

Конфликты global selectors, разный reset, несовместимые tokens, дубли fonts/styles, различия responsive behavior и
z-index систем. Виджеты также могут менять layout после поздней загрузки.

**Полный ответ**

Представь, что remote A загружает reset для всех кнопок, а remote B задает глобальный `.card`. При изменении порядка
lazy loading каскад может выбрать другую декларацию, хотя код B не менялся. Аналогично одноименные глобальные
`@keyframes` и `@font-face` принадлежат общей странице, а не TypeScript module graph.

Другой класс проблем связан с позиционированием: overlay с большим z-index не обязательно перекроет соседний slot, если
его предок образовал отдельный stacking context. Не лечи каждый случай увеличением числа: согласуй слои и место
монтирования overlay. Проверь клавиатурную навигацию и восстановление фокуса при закрытии.

Интеграционный тест должен монтировать виджеты одновременно и в обоих порядках загрузки, переключать тему и размеры.
Standalone snapshot одного remote не обнаружит взаимное влияние глобальных правил.

</td></tr></table>

</details>

<details>
<summary>Как избежать конфликта глобальных CSS-стилей между remote-приложениями?</summary><br>
<table><tr><td>

**Короткий ответ**

Минимизировать globals, использовать Angular style encapsulation, scoped naming и согласованный reset в host. Общие
tokens публиковать через CSS custom properties, а не через selectors внутренних элементов.

**Полный ответ**

Angular `ViewEncapsulation.Emulated` ограничивает селекторы component stylesheet с помощью сгенерированных атрибутов, но
не запрещает глобальным стилям host воздействовать на элементы компонента. `ViewEncapsulation.None` делает стили
глобальными; ShadowDom изолирует обычные селекторы по границе shadow tree, но наследуемые значения и CSS custom
properties могут пересекать границу через host element.

Определи единственный reset и базовые стили страницы. Для неизбежных глобальных стилей remote используй стабильный
namespace, например `.orders-widget .card` вместо `.card`. Нативные cascade layers помогают зафиксировать приоритет
между объявленными слоями, но не ограничивают область действия selectors и не заменяют namespace: обычные unlayered
author styles имеют приоритет над обычными layered declarations.

Shadow DOM выбирай с учетом overlay, проекции контента и интеграции сторонних компонентов, а не только ради CSS. См.
[Angular styling](https://angular.dev/guide/components/styling).

</td></tr></table>

</details>

<details>
<summary>Как микрофронтенды могут использовать общую design system?</summary><br>
<table><tr><td>

**Короткий ответ**

Через versioned package компонентов и semantic tokens с документированным compatibility range. Angular package часто
настраивают как shared dependency, если все remote способны использовать совместимую runtime-версию.

**Полный ответ**

Раздели общий пакет на публичные компоненты и согласованный контракт темы. Компоненты можно собирать вместе с каждым
remote либо разделять экземпляр пакета на уровне federation runtime. Второй вариант сокращает дублирование, если
участники действительно совместимы, но накладывает ограничения на независимые обновления.

Например, все remote могут получать семантический `--app-surface` от host, а разные совместимые релизы компонента
использовать его по неизменному контракту. Опубликуй явные диапазоны поддерживаемых Angular и design system, правила для
новых и устаревших токенов. Тестируй не только одинаковые версии всех приложений, но и окно обновления, когда новый host
сосуществует со старым remote.

Webpack Module Federation поддерживает `requiredVersion`, `singleton` и `strictVersion`, но конкретную конфигурацию
подбирай под runtime и реальные peer dependencies. См.
[ModuleFederationPlugin](https://webpack.js.org/plugins/module-federation-plugin/).

</td></tr></table>

</details>

<details>
<summary>Какие риски есть у разных версий design system в разных remote?</summary><br>
<table><tr><td>

**Короткий ответ**

Визуальная несогласованность, разные accessibility fixes, duplicated code и конфликт global assets. При singleton
sharing несовместимые версии могут также привести к runtime-ошибке вместо изолированной копии.

**Полный ответ**

При независимом rollout риск возникает даже у визуально похожих релизов. Например, в новой версии dialog мог изменить
механизм закрытия и восстановления фокуса, а старый remote рассчитывает на прежнее поведение. Глобальные themes с
одинаковыми именами tokens могут иметь разные единицы или семантику; версия JS-пакета сама по себе не решает этот риск.

В Webpack singleton означает единственный экземпляр модуля в share scope, а не автоматическое доказательство
совместимости. При несовпадении диапазона и строгом требовании версии загрузка может завершиться ошибкой. Если разрешены
несколько копий, цена изоляции может включать дополнительный JS, отдельное состояние сервисов и конфликт глобальных
assets.

Перед rollout проверь матрицу host/remote текущего и предыдущего поддерживаемых релизов: theme, overlay, focus и
публичные API. При несовместимом изменении мигрируй контракт или запланируй согласованный upgrade, а не отключай
проверку версий.

</td></tr></table>

</details>

### Testing и security

<details>
<summary>Как тестировать remote-приложение отдельно?</summary><br>
<table><tr><td>

**Короткий ответ**

Проверять компоненты и domain logic unit/integration-тестами, а exposed contract — через standalone harness или test
host. Remote также должен собираться и запускаться независимо от production host.

**Полный ответ**

Начни с тестов логики, Angular-компонентов и адаптеров API: например, movies проверяет выбор фильма без запуска shell.
Затем небольшой test host загружает реальный exposed component, передает ему ожидаемые inputs и подписывается на
outputs. Так можно обнаружить ошибку в публичном контракте, которую unit-тест внутреннего метода не увидит.

Отдельно проверь production artifact: правильный export, загрузку entry и chunks, совместимую версию зависимостей.
Успешная сборка remote или запуск dev server не гарантирует, что host сможет загрузить опубликованный release. Consumer
smoke test на точной версии артефакта дополняет, а не заменяет тесты самого remote.

</td></tr></table>

</details>

<details>
<summary>Как тестировать host без реальных remote?</summary><br>
<table><tr><td>

**Короткий ответ**

Подменить abstraction загрузчика и вернуть локальные test components с теми же inputs/outputs. Так host orchestration и
fallback states тестируются детерминированно без сети и federation runtime.

**Полный ответ**

В unit-тестах host удобнее подменять зависимость, ответственную за загрузку и mount, через DI. Подготовь управляемый
Promise для каждого slot: один разрешается успешно, другой отклоняется. Проверяй состояние и пользовательские действия,
а не только факт вызова loader. Это позволит воспроизводить разные порядки завершения запросов без sleep.

Stub должен возвращать совместимый Angular-компонент или явную ошибку, а не произвольный объект, который host в
реальности не сможет смонтировать. Отдельный integration test с настоящим federation manifest необходим, потому что мок
не проверяет формат entry, resolution модуля, CSS и negotiation shared dependencies. См.
[Angular component testing scenarios](https://angular.dev/guide/testing/components-scenarios).

</td></tr></table>

</details>

<details>
<summary>Как мокать remote widgets в тестах host-приложения?</summary><br>
<table><tr><td>

**Короткий ответ**

Создать минимальные standalone components, реализующие нужный публичный контракт, и настроить loader stub возвращать их
Type. Не нужно копировать внутренний UI настоящего remote.

**Полный ответ**

Например, локальный test double для виджета выбора фильма может иметь тот же input и output, но состоять из одной
кнопки:

```typescript
import {Component, input, output} from '@angular/core';

@Component({
    template: '<button (click)="movieSelected.emit(movieId())">Choose</button>',
})
export class MoviesStub {
    readonly movieId = input.required<string>();
    readonly movieSelected = output<string>();
}
```

Loader возвращает MoviesStub вместо настоящего Type. Затем test host передает movieId и проверяет, что клик приводит к
ожидаемому действию host. Для теста жизненного цикла отдельно проверь, что старый экземпляр уничтожен после retry. Stub
должен использовать имена и типы из согласованного контракта, а не повторять реализацию remote: иначе обе стороны теста
могут содержать одну и ту же ошибку. См.
[Angular programmatic rendering](https://angular.dev/guide/components/programmatic-rendering).

</td></tr></table>

</details>

<details>
<summary>Как проверить fallback UI, если remote недоступен?</summary><br>
<table><tr><td>

**Короткий ответ**

Настроить loader mock на rejected promise или null, запустить mount и проверить доступное сообщение, status error,
наличие retry и сохранение работоспособности независимых slots.

**Полный ответ**

Для опционального виджета задай независимые сценарии: loader ожидает, завершился ошибкой, затем повторная попытка
успешна. Пока рекомендации недоступны, список фильмов должен оставаться видимым и интерактивным. Для обязательного
виджета доступности билетов проверь, что зависимая кнопка бронирования не позволяет совершить неподтвержденное действие.

Не проверяй только наличие текста ошибки. Убедись, что loading сменился на error, кнопка retry запускает именно нужный
slot и после восстановления сообщение исчезает. Отдельно воспроизведи гонку: старая попытка отклоняется уже после
успешной новой и не должна перезаписывать ее состояние. Для e2e теста дополнительно нарушь доступность конкретного entry
на тестовом сервере, чтобы проверить реальный механизм загрузки.

</td></tr></table>

</details>

<details>
<summary>Как тестировать контракты между host и remote?</summary><br>
<table><tr><td>

**Короткий ответ**

Проверять наличие exposed export, совместимость input/output payloads и ожидаемую реакцию на события. Эти тесты
запускают как в producer pipeline, так и на матрице поддерживаемых consumer versions.

**Полный ответ**

Проверка TypeScript типов полезна при разработке, но после независимого деплоя также нужен runtime-контракт. Например,
если remote передает movieId через событие, host не должен принимать пустое или нестроковое значение:

```typescript
function isMovieSelected(value: unknown): value is {movieId: string} {
    return (
        typeof value === 'object' &&
        value !== null &&
        'movieId' in value &&
        typeof value.movieId === 'string' &&
        value.movieId.trim().length > 0
    );
}
```

Consumer проверяет как валидный payload, так и отсутствие поля, неправильный тип и пустую строку. Это проверка формы, а
не бизнес-разрешения на бронирование. Producer тестирует фактический emitted payload; integration harness монтирует
точный опубликованный компонент поддерживаемой версии и выполняет цикл input → пользовательское действие → output. Не
заставляй все команды выпускать изменения синхронно: новые optional поля обычно легче внедрить, чем переименование
обязательного поля без переходного периода.

</td></tr></table>

</details>

<details>
<summary>Что такое supply chain risk в микрофронтендах?</summary><br>
<table><tr><td>

**Короткий ответ**

Это риск компрометации dependency, build pipeline, registry, artifact storage или CDN одного remote. Из-за композиции во
время выполнения вредоносный release попадает в host без изменения его репозитория.

**Полный ответ**

Host может не меняться месяцами, но при загрузке актуального remote начинает исполнять его свежую сборку. Поэтому
проверки source code только host недостаточно. Контролируй зависимости и доступ к сборке каждого producer, фиксируй
версии и проверяй provenance опубликованных артефактов. Manifest должен ссылаться на согласованный проверенный release,
а не на изменяемый набор файлов.

Подпись или provenance подтверждает происхождение, но не гарантирует, что код не содержит уязвимости. Нужны review,
автоматические проверки и план отзыва. Например, при дефекте версии 1.4.2 переключи проверенный manifest на предыдущую
совместимую версию; не удаляй старые chunks до завершения периода поддержки активных клиентов.

</td></tr></table>

</details>

<details>
<summary>Какие security-риски появляются при runtime-загрузке remote-кода?</summary><br>
<table><tr><td>

**Короткий ответ**

Host исполняет JavaScript с правами своего origin: remote может читать доступные данные, менять DOM и выполнять запросы.
Компрометация remote pipeline или CDN становится компрометацией host session.

**Полный ответ**

ES module, загруженный как часть host, не становится отдельным security principal только из-за другого URL. Выполняясь в
обычном контексте страницы, он имеет доступ к DOM и веб-API, доступным этой странице. HttpOnly cookies не читаются
напрямую из JavaScript, но браузер может отправлять их с разрешенными запросами. Поэтому проверка пользовательских
полномочий должна оставаться на сервере.

Выделенный Angular injector, Emulated encapsulation и разделение на npm packages полезны для архитектуры, но не
изолируют недоверенный JavaScript. Для обычной federation применяй ее только к доверенному коду совместного продукта.
Изолированным интеграциям нужен другой механизм, например отдельный origin и ограниченный iframe.

</td></tr></table>

</details>

<details>
<summary>Почему host должен доверять только известным remoteEntry URL?</summary><br>
<table><tr><td>

**Короткий ответ**

URL определяет исполняемый код. Разрешение произвольного адреса из query params или пользовательского ввода превращает
federation loader в механизм удаленного выполнения недоверенного JavaScript.

**Полный ответ**

Host выбирает remote по известному идентификатору, после чего берет точный entry из доверенной конфигурации. Не формируй
URL из параметра навигации. Например:

```typescript
const entries = new Map([
    ['movies', 'https://static.example.test/movies/1.4.2/remoteEntry.json'],
]);

function resolveEntry(name: string): string {
    const entry = entries.get(name);

    if (!entry) {
        throw new Error('Unknown remote');
    }

    return entry;
}
```

Так внешний ввод выбирает только уже одобренный идентификатор. Проверяй также источник и схему самой конфигурации:
разрешенный manifest может содержать дополнительные URL, а редиректы и связанные chunks требуют собственной политики
доверия. Этот пример ограничивает выбор entry, но не заменяет контроль публикации артефактов и CSP.

</td></tr></table>

</details>

<details>
<summary>Что может пойти не так, если manifest можно изменить без контроля?</summary><br>
<table><tr><td>

**Короткий ответ**

Злоумышленник или ошибочная автоматизация может перенаправить host на вредоносный или несовместимый remote. Нужны
ограниченный доступ, audit log, validation, approvals и rollback.

**Полный ответ**

Manifest является конфигурацией исполняемого приложения, а не обычным списком ссылок. Ошибочная запись может выбрать
несовместимую версию Angular или отсутствующий chunk, поэтому перед активацией проверь конкретные версии, наличие
артефактов и минимальный host smoke test. Изменение должно быть атомарным: клиенты получают либо старый, либо новый
согласованный набор записей.

Ограничь права изменения manifest и сохраняй историю того, кто, когда и какой набор версий активировал. Rollback
переключает указатель на предыдущий проверенный набор; это не должно требовать повторной сборки remote. Для клиентского
CDN учитывай кеширование: обновление файла не гарантирует, что все открытые вкладки уже видят новую версию.

</td></tr></table>

</details>

<details>
<summary>Как CSP влияет на загрузку remote-приложений?</summary><br>
<table><tr><td>

**Короткий ответ**

script-src, connect-src и связанные directives должны разрешать доверенные CDN и способы загрузки модулей. Слишком
широкая CSP ослабляет защиту, а слишком узкая блокирует entry, chunks или source maps.

**Полный ответ**

Политика CSP задается для страницы host. Разрешенный origin в connect-src может быть нужен для fetch JSON manifest, но
сам по себе не разрешает исполнение JavaScript; script-src регулирует загрузку скриптов и модулей, style-src — таблиц
стилей. Конкретный federation runtime может использовать разные механизмы загрузки, поэтому проверяй реальные запросы.

В тестовой конфигурации начни с ограничений для доверенных адресов и наблюдай violations, используя
Content-Security-Policy-Report-Only для диагностики до включения enforcement. Не добавляй широкие разрешения только ради
успешной сборки: тестировать необходимо страницу в браузере с фактическим заголовком CSP. Разрешенный CSP скрипт все
равно исполняется с полномочиями страницы. См. [CSP Level 3](https://www.w3.org/TR/CSP3/).

</td></tr></table>

</details>

<details>
<summary>Как ограничить влияние сломанного или небезопасного remote?</summary><br>
<table><tr><td>

**Короткий ответ**

Использовать allowlist URL, CSP, независимые permissions, минимальные публичные данные, мониторинг и аварийное
отключение. Для недоверенного кода нужна более сильная изоляция, например iframe с sandbox, а не обычный Angular
component.

**Полный ответ**

Для отказа доверенного remote используй отдельное состояние slot, управляемое отключение и ограниченные повторные
попытки. Это предотвращает каскадные ошибки загрузки, но не является защитой от произвольного JavaScript. API авторизует
каждую операцию независимо от того, какой виджет создал запрос.

Если код другой стороны недоверенный, размещай его в отдельном origin и iframe с минимально необходимыми sandbox
разрешениями. Обмен данными строится на ограниченном протоколе сообщений: проверяй отправителя, ожидаемый origin для
обычного cross-origin frame и схему payload, не передавай секреты по умолчанию. Sandbox с opaque origin требует
отдельного проектирования проверки сообщений; origin "null" сам по себе не подтверждает личность отправителя. См.
[HTML iframe sandbox](https://html.spec.whatwg.org/multipage/iframe-embed-object.html#attr-iframe-sandbox).

</td></tr></table>

</details>

### Tooling

Feature toggles в Angular часто реализуют через service, guard, directive или provider. Общие типы флагов, lifecycle,
риски и fallback-стратегии описаны в разделе [Feature toggles](../infrastructure/index.md#feature-toggles).

<details>
<summary>Что такое TypeScript program?</summary><br>
<table><tr><td>

**Короткий ответ**

Program — модель набора source files, compiler options и module graph, которую создает TypeScript compiler API. Compiler
выполняет type checking только для файлов, входящих в этот graph. Angular compiler расширяет его анализом decorators и
templates.

**Полный ответ**

TypeScript Program формируется из root files, compiler options и результатов разрешения импортов и типов. Поэтому
перечень файлов на диске и перечень файлов в Program различаются. TypeChecker связывает символы между файлами, а Angular
на основе этого графа получает metadata и строит проверки шаблонов.

Например, компонент может находиться в соседней библиотеке и не попадать под glob приложения, но его импорт из `main.ts`
включит исходник в Program, если resolution указывает на исходник. Если resolution выбирает только декларации
опубликованного пакета, в Program будут декларации, а не оригинальная реализация.

Для диагностики полезен `tsc -p tsconfig.app.json --explainFiles`: он показывает, почему файл попал в граф, а не только
его имя. См. [TypeScript compiler API](https://github.com/microsoft/TypeScript/wiki/Using-the-Compiler-API).

</td></tr></table>

</details>

<details>
<summary>Зачем нужен <code>tsconfig.app.json</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Он задает compiler options и roots именно application build, отделяя их от tests, tools и base tsconfig.json. Angular
builder получает его из angular.json. Разные targets могут использовать разные типы и entry files.

**Полный ответ**

Обычно базовый tsconfig задает общие правила strictness и module resolution, а app-конфиг уточняет состав приложения.
Test target использует другой конфиг, например с типами test runner; перенос этих типов в app может скрыть случайное
использование тестового глобального API в production-коде.

В workspace с несколькими apps у каждой может быть собственный tsconfig, и путь в `angular.json` зависит от target.
Проверяй итоговые options через `tsc -p tsconfig.app.json --showConfig`: массивы files/include/exclude в дочернем
конфиге заменяют одноименные поля базового, а относительные пути интерпретируются относительно конфигурации, где заданы.
См. [TSConfig reference](https://www.typescriptlang.org/tsconfig/) и
[Angular workspace configuration](https://angular.dev/reference/configs/workspace-config).

</td></tr></table>

</details>

<details>
<summary>Чем <code>files</code> отличается от <code>include</code> в tsconfig?</summary><br>
<table><tr><td>

**Короткий ответ**

files перечисляет точные root files, а include выбирает их glob patterns. Imports из root files также входят в program,
если не исключены resolution rules. Узкий files легко случайно оставить без нового entry.

**Полный ответ**

Файлы из `files` перечисляются явно; `include` задает набор начальных файлов по шаблону. Обе настройки участвуют в
формировании roots. `exclude` фильтрует только результаты `include`, а не весь граф: импорт исключенного файла может
вернуть его в compilation.

```json
{
    "compilerOptions": {
        "strict": true
    },
    "files": ["src/main.ts"],
    "exclude": ["src/internal"]
}
```

Если main импортирует `src/internal/widget.ts`, widget все равно будет проверен. Если `src/unused.ts` не импортируется,
он не включается автоматически. Для проверки всего каталога потребовался бы соответствующий include. См.
[TSConfig files/include/exclude](https://www.typescriptlang.org/tsconfig/).

</td></tr></table>

</details>

<details>
<summary>Почему файл может физически существовать, но не входить в TypeScript compilation?</summary><br>
<table><tr><td>

**Короткий ответ**

Он может не совпадать с files/include, быть исключен или не импортироваться ни одним root file. Также builder может
использовать другой tsconfig, чем ожидает разработчик. Проверить состав помогает tsc --listFiles.

**Полный ответ**

Сначала выясни, какой config использует конкретный target: IDE может открыть один проект, а CI собрать другой. Затем
запусти `tsc -p tsconfig.app.json --showConfig` и `--explainFiles`. Если файл отсутствует, проверь roots и resolution
импорта; `--traceResolution` поможет понять, выбран ли исходник, alias или декларация из другого пакета.

Пример: создан `src/widget.ts`, но app-конфиг перечисляет только main.ts и никто не импортирует widget. Ошибка в нем
может быть видна IDE, но не конкретной CLI-сборке. Добавлять все файлы glob стоит только если это соответствует
назначению target: тестовые fixtures и генераторы могут намеренно иметь отдельные compilation contexts.

Важно, что `exclude` не является запретом импорта. Файл может вернуться в Program через зависимость.

</td></tr></table>

</details>

<details>
<summary>Почему Angular compiler требует, чтобы файл с <code>@Component</code> входил в TypeScript compilation?</summary><br>
<table><tr><td>

**Короткий ответ**

Angular анализирует component metadata в рамках TypeScript program. Если файл не является root и не достижим через
imports, compiler не создаст для него Angular definitions. Физического наличия файла в directory недостаточно.

**Полный ответ**

Angular compiler анализирует Angular metadata в контексте TypeScript Program и генерирует определения для тех
компонентов, которые компилируются в данном target. Файл с декоратором сам по себе не регистрируется автоматически во
всех приложениях workspace.

Например, standalone widget для remote должен быть достижим через exposed entry или выбранные root files. Импорт только
интерфейса из другого пакета не означает, что реализация компонента будет включена в bundle. У опубликованной
Angular-библиотеки определения могут уже присутствовать в partial compilation и обрабатываться linker потребителя; не
нужно ради этого включать ее оригинальные TypeScript sources.

Проверь состав TypeScript Program, затем реальный Angular build и exposed export: включение в Program еще не обещает,
что bundler сохранит неиспользуемый компонент в итоговом chunk.

</td></tr></table>

</details>

<details>
<summary>Что такое Angular builder?</summary><br>
<table><tr><td>

**Короткий ответ**

Builder — реализация target вроде build, serve или test, настроенная в angular.json. Она получает options, запускает
compiler/bundler и возвращает результат CLI. Custom builder позволяет заменить или обернуть build pipeline.

**Полный ответ**

CLI выбирает target из конфигурации workspace, передает указанный набор options и имя конфигурации внутреннему
инструменту Architect. Builder реализует конкретную задачу и сообщает об ее результате.

Например, `ng build --configuration production` запускает target `build` выбранного проекта с production-настройками.
Для приложения обычно используется `@angular/build:application`, а для библиотеки — `@angular/build:library`, которая
подготавливает Angular Package Format. Это разные результаты, хотя команда называется одинаково.

Перед заменой builder проверьте схему его options, в том числе пути вывода, работу SSR и контроль размера bundles.
Custom builder нужен для собственной задачи или другой интеграции инструмента, а не для обычной настройки доступных
параметров. См. [Angular CLI builders](https://angular.dev/tools/cli/cli-builder).

</td></tr></table>

</details>

<details>
<summary>Что такое Vite dev server в Angular?</summary><br>
<table><tr><td>

**Короткий ответ**

Современный Angular development server использует Vite для быстрой раздачи и обновления приложения, оставаясь под
управлением Angular builder. Angular CLI настраивает compilation, assets и framework integration. Это не означает, что
проект обязан иметь ручной vite.config.

**Полный ответ**

В новом build pipeline esbuild и Angular compiler собирают приложение, а Vite обслуживает результат в режиме разработки.
При сохранении файла dev server пересобирает затронутый код и обновляет страницу либо стили без полной перезагрузки,
если это поддерживается для конкретного изменения.

Например, `ng serve` позволяет проверить измененные стили и шаблоны, а параметры proxy и порта задаются через serve
target. Prebundling зависимостей сокращает дополнительную работу при разработке. Это не обещание, что HMR всегда
сохраняет любое состояние приложения.

Vite в этом сценарии не является самостоятельной конфигурацией production build: Angular CLI управляет им внутри своего
builder, и обычные Vite plugins не следует считать доступными автоматически. Проверяйте output командой `ng build`, а не
поведением dev server. См. [новую систему сборки](https://angular.dev/tools/cli/build-system-migration).

</td></tr></table>

</details>

<details>
<summary>Какие frontend guidelines особенно важны для Angular-проекта?</summary><br>
<table><tr><td>

**Короткий ответ**

Для Angular-проекта важны соглашения о структуре standalone components, signals и RxJS, smart/presentational components,
forms, HTTP services, error handling, lazy loading, testing и naming. Без таких правил разные части приложения начинают
выглядеть как разные frameworks внутри одного репозитория.

**Полный ответ**

Начните с наиболее дорогих ошибок, а не с длинного списка вкусовых правил. В Angular важно, чтобы feature владела своим
состоянием, а компоненты зависели от публичных API соседних feature. Например, представление получает отображаемое
значение и отправляет событие; загрузка и сохранение принадлежат слою, который координирует этот сценарий.

Для новой функциональности задайте правила выбора средств: signal для текущего значения, RxJS для последовательности
событий с отменой и комбинацией, обычная функция для вычисления без реактивных зависимостей. Не копируйте состояние в
несколько независимых источников. Правила обработки ошибок должны отдельно описывать загрузку, успешный результат,
ошибку и повтор.

Часть соглашений проверяется автоматически: границы импортов линтером, типы шаблонов компилятором и пользовательские
сценарии тестами. Остальные требуют ревью с конкретными примерами. См.
[Angular style guide](https://angular.dev/style-guide).

</td></tr></table>

</details>

<details>
<summary>Что стоит фиксировать в Angular coding guidelines?</summary><br>
<table><tr><td>

**Короткий ответ**

Стоит фиксировать структуру feature folders, правила для components, services, directives и pipes, подход к state
management, forms, error handling, loading states и тестированию. Также полезно описать, когда использовать signals,
когда RxJS, а когда обычные class fields или pure functions.

**Полный ответ**

Соглашения полезно организовать вокруг решений, которые разработчик принимает ежедневно. Например, у feature профиля
есть собственные компоненты, работа с данными и тесты; переиспользуемый UI не импортирует эту feature. Внутренние файлы
называют по назначению, а не складывают все сервисы разных областей в один каталог.

В документе покажите допустимый и нежелательный вариант каждого важного правила. Например, производное значение
состояния выражается через `computed`, а не через отдельный writable signal с ручной синхронизацией: при изменении
исходных зависимостей Angular инвалидирует вычисление. Для единичного вычисления вне реактивного контекста достаточно
обычной функции.

Укажите, какие правила обязательны и чем подтверждаются, а где команда допускает разные подходы. Соглашения должны
адаптироваться к проекту: официальный [Angular style guide](https://angular.dev/style-guide) рекомендует сохранять
согласованность существующего файла, а не смешивать стили.

</td></tr></table>

</details>

### Frontend topics в Angular

<details>
<summary>Требования к написанию кода на TypeScript</summary><br>
<table><tr><td>

**Короткий ответ**

На самом деле требования бывают разные и зависят от команды к команде. Самые эффективные для себя считаю использование
модификаторов доступа и принудительного указания типов данных для всех переменных, методов и членов класса, которые вы
используете в коде. Желательно все необходимые правила конвенции кода настраивать в ESLint.

**Полный ответ**

На самом деле требования бывают разные и зависят от команды к команде. Самые эффективные для себя считаю использование
модификаторов доступа и принудительного указания типов данных для всех переменных, методов и членов класса, которые вы
используете в коде. Желательно все необходимые правила конвенции кода настраивать в ESLint.

```ts filename="my.ts"
export interface My {}

// my-impl.ts
export class MyImp implements My {
    public field: string;

    public myMethod(): void {
        // ...
    }

    private myProtectedMethod(): Date {
        return new Date();
    }

    private myPrivateMethod(): MyClassImpl {
        // ...

        return this;
    }
}
```

</td></tr></table>

</details>

<details>
<summary>Зачем нужен ESLint (TSLint) и Prettier?</summary><br>
<table><tr><td>

**Короткий ответ**

ESLint анализирует код и находит потенциальные ошибки, небезопасные конструкции и нарушения соглашений. С TypeScript он
работает через typescript-eslint, а Angular-правила предоставляет angular-eslint.

**Полный ответ**

**ESLint** анализирует код и находит потенциальные ошибки, небезопасные конструкции и нарушения соглашений. С TypeScript
он работает через typescript-eslint, а Angular-правила предоставляет angular-eslint.

**Prettier** отвечает за форматирование: отступы, переносы, кавычки и другие визуальные правила. Он не заменяет
семантический анализ ESLint.

**TSLint** устарел и больше не развивается; современные TypeScript-проекты используют ESLint.

Обычная схема:

- редактор форматирует Prettier;
- ESLint проверяет качество кода и Angular templates;
- CI запускает lint и format check;
- правила форматирования ESLint, конфликтующие с Prettier, отключаются.

Цель инструментов — быстрый автоматический feedback и единый стиль, а не максимальное количество строгих правил. Правило
должно предотвращать реальную проблему или поддерживать договоренность команды.

</td></tr></table>

</details>

<details>
<summary>Что такое esbuild?</summary><br>
<table><tr><td>

**Короткий ответ**

esbuild — быстрый bundler и transformer на Go. Angular application builder использует его как часть build pipeline для
bundling и оптимизаций вместе с Angular compiler. Он не заменяет template type checking.

**Полный ответ**

В application builder Angular использует esbuild для формирования JavaScript-пакетов, устранения неиспользуемого кода и
оптимизации результата. Но Angular compiler отдельно анализирует компоненты, шаблоны и типы выражений. Быстрая
трансформация TypeScript в JavaScript сама по себе не доказывает корректность типов или Angular DI.

Например, ленивая загрузка маршрута через динамический импорт позволяет вынести код в отдельный chunk; он загружается
при переходе к маршруту. Чтобы проверить выигрыш, сравнивайте размер начальных файлов и сеть при первом открытии, а не
только длительность сборки на машине разработчика.

Не переносите конфигурацию webpack-плагинов автоматически: при миграции нужно проверить поддерживаемые параметры нового
builder и поведение production-сборки. См. [Angular CLI: сборка](https://angular.dev/tools/cli/build).

</td></tr></table>

</details>

<details>
<summary>Что такое SSR entry?</summary><br>
<table><tr><td>

**Короткий ответ**

Это server-side entry, из которого builder создает bundle для обработки HTTP requests или prerender. Он подключает
server providers и экспортирует bootstrap/handler, а не монтирует приложение в browser DOM. Конкретное имя задается
workspace configuration.

**Полный ответ**

Серверная точка входа подготавливает Angular для рендеринга вне браузера. Например, `main.server.ts` может
экспортировать функцию bootstrap с серверной конфигурацией, а `server.ts` принимать HTTP-запросы и передавать их
серверному движку Angular. Это разные обязанности; точные имена и параметры зависят от конфигурации builder.

На маршруте SSR сервер выполняет рендеринг при запросе и возвращает HTML. Браузер загружает клиентский bundle и при
включенной гидратации подключает поведение к существующей разметке. При prerender HTML создается во время сборки.

Код серверной точки входа и выполняемых на сервере компонентов не должен безусловно обращаться к `window` или
`localStorage`. Состояние конкретного пользователя нельзя сохранять в общей глобальной переменной между запросами.
Проверяйте HTTP-ответы, разные запросы и гидратацию уже на собранном приложении. См.
[Angular SSR](https://angular.dev/guide/ssr).

</td></tr></table>

</details>

<details>
<summary>Как тестировать Angular-компонент с async data fetching?</summary><br>
<table><tr><td>

**Короткий ответ**

Проверяют не внутренний вызов метода, а observable behavior: loading state, успешный render, empty state, error state и
отмену устаревшего запроса, если она является частью контракта.

**Полный ответ**

Проверяют не внутренний вызов метода, а observable behavior: loading state, успешный render, empty state, error state и
отмену устаревшего запроса, если она является частью контракта.

Подходы:

- pure logic вынести и покрыть unit tests;
- компонент проверить через TestBed или Angular Testing Library;
- HTTP boundary подменить fake service или `HttpTestingController`;
- для reusable UI components использовать Component Harness;
- critical user flow проверить Playwright/Cypress.

```ts
TestBed.configureTestingModule({
    providers: [{provide: UserApi, useValue: userApiStub}],
});

const fixture = TestBed.createComponent(UserCardComponent);
fixture.componentRef.setInput('userId', '42');
fixture.detectChanges();

expect(fixture.nativeElement.textContent).toContain('Загрузка');
```

Тест должен управлять временем и данными явно, а не ждать произвольные delays.

</td></tr></table>

</details>

<details>
<summary>Как объяснить Angular PWA cache strategies на интервью?</summary><br>
<table><tr><td>

**Короткий ответ**

Нужно разделить app shell, static assets и data requests. App shell и versioned assets можно кешировать агрессивнее,
потому что их имена меняются при build. API data требует отдельной стратегии: freshness, performance, timeout, maxAge,
fallback и правила инвалидирования.

**Полный ответ**

Нужно разделить app shell, static assets и data requests. App shell и versioned assets можно кешировать агрессивнее,
потому что их имена меняются при build. API data требует отдельной стратегии: freshness, performance, timeout, maxAge,
fallback и правила инвалидирования.

В Angular Service Worker конфигурация описывает asset groups и data groups. Хороший ответ упоминает update flow, offline
fallback, риски stale data и то, что Service Worker не заменяет backend authorization.

```json
{
    "dataGroups": [
        {
            "name": "api",
            "urls": ["/api/**"],
            "cacheConfig": {
                "strategy": "freshness",
                "maxAge": "5m",
                "timeout": "3s"
            }
        }
    ]
}
```

</td></tr></table>

</details>

### Практика по Angular frontend tasks

<details>
<summary>Практическая задача: перенесите autocomplete в Angular.</summary><br>
<table><tr><td>

**Короткий ответ**

Что проверяет: typed forms, RxJS cancellation, состояния загрузки, accessibility.

**Полный ответ**

Разделяю ввод, запрос и состояние списка. Важная деталь: если `debounceTime` стоит перед `switchMap`, старый запрос
продолжает работать еще 250 мс после изменения текста. Он может обновить результаты уже для другого значения поля.
Переношу ожидание внутрь `switchMap` и обрабатываю очистку сразу.

```ts
type SearchState =
    | {status: 'idle' | 'loading' | 'error'}
    | {status: 'success'; items: readonly string[]};

readonly query = new FormControl('', {nonNullable: true});

readonly state$ = this.query.valueChanges.pipe(
    startWith(this.query.value),
    map((query) => query.trim()),
    distinctUntilChanged(),
    switchMap((query) => {
        if (!query) {
            return of<SearchState>({status: 'idle'});
        }

        return timer(250).pipe(
            switchMap(() => this.searchApi.search(query)),
            map((items): SearchState => ({status: 'success', items})),
            catchError(() => of<SearchState>({status: 'error'})),
            startWith<SearchState>({status: 'loading'}),
        );
    }),
);
```

Здесь `searchApi.search` возвращает `Observable<readonly string[]>`. Новая строка отменяет и таймер, и уже начатый
запрос. Пустой результат отличается от ошибки; ошибка одного запроса не завершает поток ввода. Пример рассчитан на одну
подписку (например, один `AsyncPipe`).

Проверяю быстрый ввод, очистку до ответа и повторный поиск после ошибки. Для интерфейса нужны связь поля с listbox,
управление стрелками, Enter и Escape, доступное сообщение о результатах. Эти свойства легче проверить отдельно от API с
помощью готового combobox. См. [HttpClient](https://angular.dev/guide/http/making-requests) и
[WAI-ARIA Combobox](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/).

</td></tr></table>

</details>

<details>
<summary>Практическая задача: упростите RxJS-chain, который только переключает boolean.</summary><br>
<table><tr><td>

**Короткий ответ**

Что проверяет: умение не использовать RxJS по привычке.

**Полный ответ**

Если видимость панели меняется только синхронно по нажатию, хранить поток кликов и подписку не нужно:

```ts
readonly expanded = signal(false);

toggle(): void {
    this.expanded.update((value) => !value);
}
```

В шаблоне кнопка вызывает `(click)="toggle()"`, а `[attr.aria-expanded]="expanded()"` отражает текущее состояние.
`update` читает актуальное значение при каждом вызове: два последовательных клика вернут исходное состояние. Если
состояние только читают, например для класса или подписи, достаточно `computed`.

Не заменяю поток событий сигналом автоматически. Например, если на каждое нажатие нужно отправить отдельную запись
аудита, observer сигнала после стабилизации может увидеть только итоговое состояние, а не все переходы. Для debounce,
отмены HTTP и обработки каждого события RxJS остается полезным. Проверка для собеседования: два вызова `toggle()` должны
восстановить исходное значение без таймера и ручной подписки.

См. [Signals](https://angular.dev/guide/signals) и [RxJS interop](https://angular.dev/ecosystem/rxjs-interop).

</td></tr></table>

</details>

<details>
<summary>Практическая задача: выберите RxJS operators для поиска и сохранения формы.</summary><br>
<table><tr><td>

**Короткий ответ**

Что проверяет: выбор switchMap, concatMap, mergeMap, exhaustMap по бизнес-смыслу.

**Полный ответ**

Условие: поиск должен показывать только актуальный запрос, а сохранение должно отправлять снимки формы по порядку. В
поиске использую `switchMap` с задержкой внутри (см. задачу про autocomplete). Отмена записи не означает, что сервер
отменил уже принятый запрос.

Для записи выбираю оператор согласно требованиям:

- `concatMap` сохраняет каждое нажатие по очереди;
- `exhaustMap` игнорирует повторные нажатия до завершения текущего запроса;
- `mergeMap` подходит независимым операциям с ограничением параллелизма;
- `switchMap` не гарантирует отмену серверной записи.

При очереди критически важно считать данные в момент клика, а не в момент старта очередного запроса:

```ts
saveClicks$
    .pipe(
        map(() => structuredClone(form.getRawValue())),
        concatMap((snapshot) =>
            api.save(snapshot).pipe(
                catchError((error: unknown) => {
                    showSaveError(snapshot, error);

                    return EMPTY;
                }),
            ),
        ),
        takeUntilDestroyed(destroyRef),
    )
    .subscribe();
```

Здесь форма содержит сериализуемые данные, а `showSaveError` показывает несохраненный снимок. Пример продолжает очередь
после ошибки только потому, что каждый снимок независим; если операции зависят друг от друга, очередь нужно остановить и
предложить восстановление. Уничтожение компонента прекращает подписку и отбрасывает очередь. Если нужен гарантированный
запуск записей после ухода со страницы, ответственность должна быть у другой сущности.

![Снимки формы фиксируются до очереди, а не при начале HTTP-запроса](assets/save-snapshot-queue.png)

Проверяю: клик с A, клик с B, затем ввод C без клика. После завершения A второй запрос обязан содержать B, а не C.
Повтор POST после сетевой ошибки безопасен только при соответствующей серверной идемпотентности. См.
[concatMap](https://rxjs.dev/api/operators/concatMap) и
[takeUntilDestroyed](https://angular.dev/api/core/rxjs-interop/takeUntilDestroyed).

</td></tr></table>

</details>

<details>
<summary>Практическая задача: спроектируйте компонент для показа ошибок формы.</summary><br>
<table><tr><td>

**Короткий ответ**

Что проверяет: forms, reusable UI, accessibility, presentational component boundaries.

**Полный ответ**

Компонент ошибки получает текст и стабильный id поля от формы. Решение, когда показывать ошибку, остается у родителя:
пустое обязательное поле может быть невалидным уже при открытии страницы, но до blur или попытки submit ругать
пользователя рано.

Например, у родителя есть `email: FormControl<string>` с `Validators.required` и `Validators.email`, а флаг `submitted`
хранится в signal:

```ts
showError(): boolean {
    return this.email.invalid && (this.email.touched || this.submitted());
}
```

```html
<label for="profile-email">Почта</label>
<input
    id="profile-email"
    [attr.aria-describedby]="showError() ? 'profile-email-error' : null"
    [attr.aria-invalid]="showError() ? 'true' : null"
    [formControl]="email"
/>
<p
    id="profile-email-error"
    aria-live="polite"
>
    @if (showError()) {
        {{ email.hasError('required') ? 'Укажите почту' : 'Неверный формат' }}
    }
</p>
```

В реальном переиспользуемом компоненте id должен быть уникальным для экземпляра, а если у поля есть постоянная
подсказка, ее id нужно сохранить в `aria-describedby` вместе с id ошибки. Live region остается в DOM, меняется только
сообщение. Проверка атрибутов не доказывает, что все screen reader одинаково озвучат текст: это проверяется отдельно.

Server error храню рядом с состоянием запроса и связываю с отправленным значением; поздняя ошибка старого значения не
должна отображаться после редактирования. Если просто вызвать `setErrors`, следующее выполнение валидаторов может
перезаписать эту ошибку. См. [AbstractControl.setErrors](https://angular.dev/api/forms/AbstractControl#setErrors).

В тесте проверяю не только наличие текста, но и отсутствие ошибки у нетронутого поля, переход после blur/submit,
исчезновение после исправления и восстановление исходного состояния после reset (в том числе сброс submitted).

</td></tr></table>

</details>

<details>
<summary>Практическая задача: смоделируйте detail panel с выбором элемента и локальным редактированием.</summary><br>
<table><tr><td>

**Короткий ответ**

Что проверяет: linkedSignal(), resource()/httpResource(), draft state.

**Полный ответ**

Разделяю идентификатор выбранной записи, ответ API и локальный черновик. Показывать данные A после выбора B нельзя: его
ответ может прийти уже после смены строки.

```ts
interface Item {
    id: string;
    name: string;
}

readonly selectedId = signal<string | null>(null);
readonly loaded = signal<Item | null>(null);

readonly draft = linkedSignal(() => {
    const item = this.loaded();

    return item && item.id === this.selectedId() ? {...item} : null;
});

select(id: string): void {
    this.selectedId.set(id);
    this.loaded.set(null);
    this.draft.set(null);
}
```

Загрузку связываю с выбранным id через `switchMap` или `resource`; при ручном HTTP-присваивании дополнительно проверяю
актуальность запроса (идентификатор операции, а не только id: иначе A → B → A тоже создает гонку). Редактирование
`draft.update(...)` не должно менять объект в кеше. Save отправляет снимок с его собственным id; ответ сохранения не
должен перезаписывать черновик уже выбранной другой записи.

![После выбора B старое значение A не показывается в панели](assets/detail-draft-selection.png)

Пример намеренно сбрасывает черновик и при новом ответе для того же id. Если продукт должен сохранять локальные правки
при фоновом обновлении, храню dirty/revision и явно определяю правило разрешения конфликта. В отличие от computed,
linkedSignal позволяет записывать локальные значения. См.
[linkedSignal](https://angular.dev/guide/signals/linked-signal).

</td></tr></table>

</details>

<details>
<summary>Практическая задача: исправьте stale view в OnPush-компоненте.</summary><br>
<table><tr><td>

**Короткий ответ**

Что проверяет: reference identity, immutable updates, OnPush и signals.

**Полный ответ**

В Angular 22 OnPush используется по умолчанию. Если родитель передал объект через input и изменил его поле на месте,
ссылка на объект не изменилась. Дочернее представление может быть пропущено при следующей проверке.

```ts
// В родителе:
readonly user = signal({name: 'Alice'});

// Плохо: тот же объект, сигнал не уведомляет потребителей.
this.user().name = 'Bob';

// Хорошо: новая ссылка, сигнал уведомляет представление.
this.user.update((user) => ({...user, name: 'Bob'}));
```

Шаблон родителя передает `[user]="user()"`, дочерний компонент читает `user.name` (обычный input) или `user().name`
(signal input). Новая ссылка меняет значение такого входа. Если дочерний компонент обработает событие или его отдельно
пометят на проверку, старая мутация может случайно отобразиться. Это делает ошибку непостоянной, но не исправляет
контракт передачи состояния.

Проверяю DOM родителя и OnPush-ребенка после изменения, без искусственного `detectChanges()` самого ребенка. Сканирую
мутации вложенных объектов: поверхностная копия внешнего объекта не спасает получателя, которому отдельно передают
неизмененный вложенный объект. `markForCheck()` уместен на границе внешнего callback, но не заменяет разумное владение
состоянием. См. [Skipping component subtrees](https://angular.dev/best-practices/skipping-subtrees).

</td></tr></table>

</details>

<details>
<summary>Практическая задача: найдите утечки в долгоживущем dashboard.</summary><br>
<table><tr><td>

**Короткий ответ**

Что проверяет: lifecycle, takeUntilDestroyed(), WebSocket/polling cleanup, partial failure handling.

**Полный ответ**

Сначала проверяю, растет ли количество активных подписок, таймеров, сокетов и listeners при уходе со страницы, повторном
входе и logout. Сервис, который живет в root injector, не уничтожается при уходе из dashboard. Поэтому есть две границы
очистки: сессия пользователя и жизнь компонента.

```ts
session$
    .pipe(
        switchMap((session) => {
            this.metric.set(null);

            return session ? connect(session) : EMPTY;
        }),
        takeUntilDestroyed(this.destroyRef),
    )
    .subscribe((metric) => this.metric.set(metric));
```

Здесь `session$` испускает null при logout, а `connect` возвращает Observable с teardown, который закрывает или
отсоединяет принадлежащий этой подписке ресурс. При logout switchMap отменяет активный источник; при destroy то же
делает внешняя отписка. Если поставить `takeUntilDestroyed` перед switchMap, внешний поток завершится, но долгоживущий
внутренний источник может продолжить работу. Проверить это можно счетчиком teardown и поздним событием.

![Отписка на границах сессии и компонента](assets/dashboard-teardown.png)

Для polling использую timer с явной политикой конкурентности (например, exhaustMap, если повторный тик нужно
проигнорировать до ответа). Обрабатываю ошибки отдельного запроса внутри него, иначе одна ошибка завершит polling.
Каждый виджет должен иметь собственное состояние ошибки, чтобы падение одного WebSocket не гасило весь dashboard. На
logout закрываю принадлежащие сессии ресурсы в их владельце, а не только подписку на общий Subject.

В тесте повторяю mount/unmount и logout/login: число активных ресурсов после каждого цикла возвращается к исходному.
Heap snapshots пригодятся для поиска удерживающих объектов, если счетчики уже сошлись, но память все равно растет. См.
[takeUntilDestroyed](https://angular.dev/api/core/rxjs-interop/takeUntilDestroyed) и контракт
[switchMap](https://rxjs.dev/api/operators/switchMap).

</td></tr></table>

</details>

<details>
<summary>Практическая задача: решите, где использовать lazy route, а где @defer.</summary><br>
<table><tr><td>

**Короткий ответ**

Что проверяет: bundle splitting, startup path, waterfall loading.

**Полный ответ**

Условие: основной checkout нужен сразу, тяжелый график аналитики находится ниже первого экрана, а `/admin` предназначен
только для сотрудников.

Маршрут отделяет загрузку целой страницы. Для обычной навигации на `/admin` Router вызывает loader; если настроен
preloading, код может быть загружен раньше.

```ts
import {type Routes} from '@angular/router';
import {CheckoutPage} from './checkout';

export const routes: Routes = [
    {path: 'checkout', component: CheckoutPage},
    {path: 'admin', loadComponent: () => import('./admin').then((m) => m.AdminPage)},
];
```

Внутри checkout можно разделить момент загрузки кода и отображения графика. Например, скачать его при простое браузера,
но создать компонент только после нажатия кнопки (раннее нажатие само начнет загрузку):

```html
<button #trigger>Показать график</button>
@defer (on interaction(trigger); prefetch on idle) {
    <report-chart />
} @placeholder {
    <p>График еще не открыт</p>
} @loading {
    <p>Загрузка</p>
} @error {
    <p>График недоступен</p>
}
```

Чтобы компилятор действительно отложил зависимость, ReportChart должен быть standalone и не использоваться вне @defer в
том же файле (например, в обычном шаблоне или в ViewChild). В противном случае блок остается отложенным на уровне
отображения, но код может попасть в исходный bundle. Lazy route и @defer не обеспечивают авторизацию: доступ к данным
проверяется сервером независимо от загрузки кода.

Для SSR нужно учитывать placeholder и настройки incremental hydration. Резервирую место для графика в placeholder.
Проверяю production bundle и waterfall на слабой сети, CLS при замене placeholder, LCP и время от нажатия до появления
графика. Unit-тест состояний @defer не доказывает разбиение bundle.

![Разные моменты загрузки маршрута и отображения блока](assets/lazy-route-defer.png)

См. [Route Loading Strategies](https://angular.dev/guide/routing/loading-strategies) и
[Deferred loading with @defer](https://angular.dev/guide/templates/defer).

</td></tr></table>

</details>

<details>
<summary>Практическая задача: оптимизируйте таблицу на 10 000 строк.</summary><br>
<table><tr><td>

**Короткий ответ**

Что проверяет: profiling, rendering cost, track, virtual scroll, template hot paths.

**Полный ответ**

Сначала выясняю, что занимает время: запрос, сортировка/фильтрация, создание DOM, change detection или layout. Измеряю
production build, число DOM-узлов, время первого рендера, реакцию на ввод фильтра и прокрутку.

- Если при сортировке пересоздаются DOM-узлы, задаю стабильный ключ `@for (row of rows(); track row.id)`. Даже новые
  объекты с прежними id позволяют переиспользовать строки. Но при 10 000 строк `track` не сокращает их число.
- Если проблема в большом DOM, использую [CDK virtual scroll](https://material.angular.dev/cdk/scrolling/overview) или
  пагинацию. При виртуализации в DOM присутствует окно видимых строк с буфером, а не все записи.
- Если дорого вычисляется содержимое ячейки, выношу чистые преобразования в `computed()` на уровне таблицы. Не превращаю
  каждое простое выражение шаблона в отдельный signal.
- Если узкое место в сетевом трафике или client-side sort больших данных, рассматриваю серверную пагинацию и фильтрацию.

При виртуализации проверяю высоту строк, управление фокусом и доступность. Редактирование или выбор должны быть
привязаны к id, а не к переиспользованному DOM-элементу: иначе после прокрутки черновик может оказаться у другой записи.
Для таблицы с переменной высотой строк сначала проверяю поддержку выбранной стратегии виртуализации.

Проверка идентичности DOM-узлов после перестановки данных подтверждает корректность track, но не измеряет скорость
отрисовки браузером. Сравниваю trace до и после изменения на одном наборе данных, не называю ускорением сам факт
использования OnPush или signals.

</td></tr></table>

</details>

<details>
<summary>Практическая задача: подготовьте feature к zoneless Angular.</summary><br>
<table><tr><td>

**Короткий ответ**

Что проверяет: понимание Zone.js-era кода, signals, third-party integrations.

**Полный ответ**

Zoneless используется по умолчанию с Angular 21. Проверяю, не осталось ли `provideZoneChangeDetection()` и не
рассчитывает ли библиотека на автоматический тик после каждого таймера.

Например, сторонний SDK вызывает callback при обновлении статуса соединения. Если написать только `this.status = value`
для обычного поля, Angular может не узнать об изменении. Для состояния, читаемого в шаблоне, подходит сигнал:

```ts
readonly status = signal('offline');

connect(sdk: StatusSource): void {
    const off = sdk.onStatus((value) => this.status.set(value));

    this.destroyRef.onDestroy(off);
}
```

Здесь предполагается, что `connect` вызывается один раз, а SDK возвращает функцию удаления callback. Альтернатива для
обычного поля: после изменения вызвать `markForCheck()`. Сохраняю cleanup при повторном подключении, если SDK может
перезапускаться.

Тест имитирует внешний callback, затем ожидает `fixture.whenStable()` без ручного `fixture.detectChanges()` после
события; так можно поймать отсутствующее уведомление. Проверяю также destroy, ошибку источника и повторное подключение.
Ручной detectChanges в тесте способен скрыть исходный дефект. См. [Zoneless](https://angular.dev/guide/zoneless).

</td></tr></table>

</details>

<details>
<summary>Практическая задача: разделите Angular-приложение между двумя командами.</summary><br>
<table><tr><td>

**Короткий ответ**

Что проверяет: feature boundaries, lazy routes, public API, ownership.

**Полный ответ**

**Что проверяет:** feature boundaries, lazy routes, public API, ownership.

Условие: приложение выросло, две команды постоянно конфликтуют в одних service и shared folders.

Хороший план:

- выделить domain/feature routes и lazy-loaded boundaries;
- определить owners для feature folders;
- оставить shared layer маленьким и dependency-light;
- запретить feature-to-feature imports без публичного contract;
- вынести reusable UI в library/design system, а product-specific logic оставить в feature;
- договориться о правилах state ownership, DTO mapping и public API.

Цель не в количестве папок, а в том, чтобы команды могли менять свою область без случайной связности с соседней.

</td></tr></table>

</details>
