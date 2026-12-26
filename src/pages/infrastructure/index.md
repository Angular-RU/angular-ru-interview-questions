---
layout: ../../layouts/Layout.astro
title: DevOps
description: CI/CD, deployment, feature toggles и delivery frontend-приложений
category: Инфраструктура
kind: questions
order: 160
---

## DevOps

### CI/CD overview

<details>
<summary>Что такое CI/CD?</summary><br>
<table><tr><td>

**Короткий ответ**

На уровне командного процесса CI/CD отвечает за правило: каждое изменение должно проходить одинаковые автоматические
проверки, а доставка в окружения должна быть понятной и воспроизводимой.

**Полный ответ**

На уровне командного процесса CI/CD отвечает за правило: каждое изменение должно проходить одинаковые автоматические
проверки, а доставка в окружения должна быть понятной и воспроизводимой.

CI регулярно объединяет изменения и автоматически запускает проверки. CD отвечает за доставку проверенного artifact в
окружения. Continuous delivery оставляет production release под ручным подтверждением, а continuous deployment
автоматически публикует каждое прошедшее изменение.

Deployment, artifacts, CDN cache и rollback описаны ниже в разделе [Frontend deployment](#frontend-deployment).

</td></tr></table>

</details>

### CI/CD для frontend delivery

<details>
<summary>Что проверяет frontend CI pipeline?</summary><br>
<table><tr><td>

**Короткий ответ**

Обычно pipeline устанавливает зависимости по lock-файлу, запускает type check, lint, unit/integration tests и production
build. Для критичных пользовательских flows добавляют E2E или component tests в браузере.

**Полный ответ**

Обычно pipeline устанавливает зависимости по lock-файлу, запускает type check, lint, unit/integration tests и production
build. Для критичных пользовательских flows добавляют E2E или component tests в браузере.

Важно сохранять artifacts диагностики: test reports, coverage, traces, screenshots и build logs.

</td></tr></table>

</details>

<details>
<summary>Что делает CD pipeline для frontend?</summary><br>
<table><tr><td>

**Короткий ответ**

CD берет уже проверенный build artifact и доставляет его в окружение: preview, staging или production. Хороший pipeline
не пересобирает произвольный другой код на этапе выкладки, а продвигает понятный artifact между окружениями.

**Полный ответ**

CD берет уже проверенный build artifact и доставляет его в окружение: preview, staging или production. Хороший pipeline
не пересобирает произвольный другой код на этапе выкладки, а продвигает понятный artifact между окружениями.

Для static frontend важно настроить cache headers: hashed chunks можно кешировать долго, а `index.html` и runtime config
обычно обновляют осторожнее. Rollback должен возвращать совместимую версию `index.html`, assets и config.

</td></tr></table>

</details>

### Frontend deployment

<details>
<summary>Что значит интегрировать frontend code в production environment?</summary><br>
<table><tr><td>

**Короткий ответ**

Это значит не только собрать bundle, но и доставить его в окружение, где работают routing, API, CDN, cache, runtime
config, security headers, monitoring и rollback. Для SPA важно настроить fallback на index.html, версионирование assets
и стратегию cache invalidation, чтобы пользователь не получил несовместимые версии файлов.

**Полный ответ**

Это значит не только собрать bundle, но и доставить его в окружение, где работают routing, API, CDN, cache, runtime
config, security headers, monitoring и rollback. Для SPA важно настроить fallback на `index.html`, версионирование
assets и стратегию cache invalidation, чтобы пользователь не получил несовместимые версии файлов.

</td></tr></table>

</details>

<details>
<summary>Какие вопросы нужно задать перед production deployment frontend-приложения?</summary><br>
<table><tr><td>

**Короткий ответ**

Нужно понять, где собирается приложение, где хранятся artifacts, как задаются environment variables, кто отвечает за
release, как работает rollback, какие checks обязательны и как мониторятся ошибки. Без этих ответов deployment остается
ручной и рискованной процедурой.

**Полный ответ**

Нужно понять, где собирается приложение, где хранятся artifacts, как задаются environment variables, кто отвечает за
release, как работает rollback, какие checks обязательны и как мониторятся ошибки. Без этих ответов deployment остается
ручной и рискованной процедурой.

</td></tr></table>

</details>

<details>
<summary>Что является артефактом frontend build?</summary><br>
<table><tr><td>

**Короткий ответ**

Обычно это index.html, hashed JavaScript/CSS chunks, images, fonts и manifests. SSR дополнительно создает server bundle.
Artifact должен быть immutable и одинаково проходить stage и production.

**Полный ответ**

Обычно это `index.html`, hashed JavaScript/CSS chunks, images, fonts и manifests. SSR дополнительно создает server
bundle. Artifact должен быть immutable и одинаково проходить stage и production.

</td></tr></table>

</details>

<details>
<summary>Чем dev server отличается от production hosting?</summary><br>
<table><tr><td>

**Короткий ответ**

Dev server дает watch, source maps и HMR, но не рассчитан на security, compression, caching и нагрузку. Production
hosting раздает готовые artifacts через web server/CDN. Проверка только через dev server недостаточна.

**Полный ответ**

Dev server дает watch, source maps и HMR, но не рассчитан на security, compression, caching и нагрузку. Production
hosting раздает готовые artifacts через web server/CDN. Проверка только через dev server недостаточна.

</td></tr></table>

</details>

<details>
<summary>Где обычно хранят production frontend assets?</summary><br>
<table><tr><td>

**Короткий ответ**

В object storage, CDN origin, web server image или managed hosting. Static assets удобно хранить отдельно от backend.
Доступ должен поддерживать HTTPS, correct MIME types и cache headers.

**Полный ответ**

В object storage, CDN origin, web server image или managed hosting. Static assets удобно хранить отдельно от backend.
Доступ должен поддерживать HTTPS, correct MIME types и cache headers.

</td></tr></table>

</details>

<details>
<summary>Что такое CDN?</summary><br>
<table><tr><td>

**Короткий ответ**

CDN кеширует и отдает content с edge servers ближе к пользователю. Он снижает latency и нагрузку на origin. Нужно
управлять cache keys, invalidation, compression и security headers.

**Полный ответ**

CDN кеширует и отдает content с edge servers ближе к пользователю. Он снижает latency и нагрузку на origin. Нужно
управлять cache keys, invalidation, compression и security headers.

</td></tr></table>

</details>

<details>
<summary>Как CDN меняет путь от браузера до сервера?</summary><br>
<table><tr><td>

**Короткий ответ**

Браузер обычно идет не напрямую на origin server, а на ближайший edge node CDN. Edge может отдать cached response,
сделать TLS termination, применить redirects/security headers/compression или проксировать request дальше на origin.

**Полный ответ**

Браузер обычно идет не напрямую на origin server, а на ближайший edge node CDN. Edge может отдать cached response,
сделать TLS termination, применить redirects/security headers/compression или проксировать request дальше на origin.

Для frontend это меняет диагностику: низкий TTFB может означать cache hit на edge, высокий TTFB — cache miss, долгий
origin fetch или проблему географии. Важно смотреть response headers вроде `Cache-Control`, `Age`, `Via`, `X-Cache` и
trace id.

</td></tr></table>

</details>

<details>
<summary>Что такое load balancing?</summary><br>
<table><tr><td>

**Короткий ответ**

Load balancing распределяет запросы между несколькими instance приложения или сервиса. Он повышает доступность,
позволяет переживать рост нагрузки и выводить instance из rotation при проблемах.

**Полный ответ**

Load balancing распределяет запросы между несколькими instance приложения или сервиса. Он повышает доступность,
позволяет переживать рост нагрузки и выводить instance из rotation при проблемах.

Frontend-разработчику важно понимать последствия: запросы могут попадать на разные backend instance, поэтому нельзя
полагаться на локальную память одного сервера. Для UI это влияет на sticky sessions, WebSocket-подключения, retry и
диагностику ошибок по trace id.

</td></tr></table>

</details>

<details>
<summary>Как load balancer влияет на frontend?</summary><br>
<table><tr><td>

**Короткий ответ**

Load balancer может отправлять соседние API-запросы на разные backend instances. Поэтому frontend не должен полагаться
на состояние в памяти одного сервера, а backend должен хранить session/data в общем хранилище или использовать
осознанные sticky sessions.

**Полный ответ**

Load balancer может отправлять соседние API-запросы на разные backend instances. Поэтому frontend не должен полагаться
на состояние в памяти одного сервера, а backend должен хранить session/data в общем хранилище или использовать
осознанные sticky sessions.

Практические эффекты: WebSocket может требовать sticky routing, retries могут попасть на другой instance, часть ошибок
видна только на одном pod/server. Для расследования нужны request id, release version, region и понятные error headers.

</td></tr></table>

</details>

<details>
<summary>Что такое cache invalidation?</summary><br>
<table><tr><td>

**Короткий ответ**

Cache invalidation — правила, по которым кеш перестает считать данные актуальными. Это может быть TTL, revalidation
через ETag, purge в CDN, versioned URL или явное обновление application cache после mutation.

**Полный ответ**

Cache invalidation — правила, по которым кеш перестает считать данные актуальными. Это может быть TTL, revalidation
через `ETag`, purge в CDN, versioned URL или явное обновление application cache после mutation.

Во frontend важно понимать, какой слой кеша отвечает за данные: browser HTTP cache, Service Worker, CDN, клиентский
state manager или backend. Иначе можно исправить данные на сервере, но продолжать показывать stale UI из другого кеша.

Для deployment особенно важно разделять `index.html` и hashed assets: HTML обычно кешируют осторожно, а JS, CSS и media
с content hash можно кешировать дольше. Иначе браузер или CDN могут смешать старый HTML с новыми chunks или наоборот.

</td></tr></table>

</details>

<details>
<summary>Что такое queue или message broker на базовом уровне?</summary><br>
<table><tr><td>

**Короткий ответ**

Queue хранит сообщения или задачи до обработки consumer-ом. Message broker помогает передавать события между сервисами,
выравнивать пики нагрузки и повторять обработку при временных сбоях.

**Полный ответ**

Queue хранит сообщения или задачи до обработки consumer-ом. Message broker помогает передавать события между сервисами,
выравнивать пики нагрузки и повторять обработку при временных сбоях.

Для frontend это важно в сценариях, где пользователь отправил действие, а результат появится позже: генерация отчета,
импорт файла, отправка email, обработка платежа. UI должен показывать pending state, polling или push-обновления,
обрабатывать retry и не обещать мгновенный результат там, где система асинхронна.

</td></tr></table>

</details>

<details>
<summary>Что такое retry, timeout и backoff?</summary><br>
<table><tr><td>

**Короткий ответ**

Timeout ограничивает время ожидания операции. Retry повторяет запрос после временной ошибки. Backoff увеличивает паузу
между повторами, чтобы не усилить нагрузку на уже проблемный сервис.

**Полный ответ**

Timeout ограничивает время ожидания операции. Retry повторяет запрос после временной ошибки. Backoff увеличивает паузу
между повторами, чтобы не усилить нагрузку на уже проблемный сервис.

Во frontend retry уместен для безопасных idempotent operations, например чтения данных. Для mutation-запросов нужно быть
осторожнее: повторная отправка формы может создать дубль, если backend не поддерживает idempotency key.

```ts
const idempotencyKey = crypto.randomUUID();

await fetch('/api/orders', {
    method: 'POST',
    headers: {'Idempotency-Key': idempotencyKey},
    body: JSON.stringify(orderDraft),
});
```

</td></tr></table>

</details>

<details>
<summary>Что такое idempotency и почему это важно для frontend forms?</summary><br>
<table><tr><td>

**Короткий ответ**

Idempotency означает, что повтор той же операции не меняет результат сверх первого успешного выполнения. Для форм это
критично при double click, retry после timeout, восстановлении сети и повторной отправке вкладкой.

**Полный ответ**

Idempotency означает, что повтор той же операции не меняет результат сверх первого успешного выполнения. Для форм это
критично при double click, retry после timeout, восстановлении сети и повторной отправке вкладкой.

UI помогает блокировкой submit, loading state и защитой от повторного клика, но настоящую гарантию должен давать backend
через idempotency key или уникальные constraints. Frontend не может надежно отличить "запрос не дошел" от "запрос дошел,
но ответ потерялся".

</td></tr></table>

</details>

<details>
<summary>Что такое CAP theorem на базовом уровне?</summary><br>
<table><tr><td>

**Короткий ответ**

CAP theorem говорит, что при network partition распределенная система выбирает компромисс между consistency и
availability. Это не значит, что всегда выбирают только две буквы из трех; важно понимать поведение системы во время
сбоев сети.

**Полный ответ**

CAP theorem говорит, что при network partition распределенная система выбирает компромисс между consistency и
availability. Это не значит, что всегда выбирают только две буквы из трех; важно понимать поведение системы во время
сбоев сети.

Frontend-разработчику это полезно для UX: данные могут быть временно stale, операция может быть принята асинхронно, а
разные пользователи могут некоторое время видеть разные состояния. UI должен явно показывать pending, conflict, refresh
и eventual update, а не притворяться, что распределенность не существует.

</td></tr></table>

</details>

<details>
<summary>Что такое sharding?</summary><br>
<table><tr><td>

**Короткий ответ**

Sharding делит данные на части по ключу, например по tenant, user id или региону. Это помогает масштабировать хранение и
нагрузку, но усложняет запросы, миграции, балансировку и операции между shard-ами.

**Полный ответ**

Sharding делит данные на части по ключу, например по tenant, user id или региону. Это помогает масштабировать хранение и
нагрузку, но усложняет запросы, миграции, балансировку и операции между shard-ами.

Для frontend sharding обычно невидим, но его последствия проявляются в API constraints: нельзя быстро получить
глобальную сортировку по всем данным, некоторые отчеты становятся асинхронными, а cross-tenant операции требуют особой
архитектуры.

</td></tr></table>

</details>

<details>
<summary>Что такое eventual consistency?</summary><br>
<table><tr><td>

**Короткий ответ**

Eventual consistency означает, что система не обещает мгновенно одинаковое состояние во всех местах, но при отсутствии
новых изменений со временем сходится к согласованному результату.

**Полный ответ**

Eventual consistency означает, что система не обещает мгновенно одинаковое состояние во всех местах, но при отсутствии
новых изменений со временем сходится к согласованному результату.

Во frontend это влияет на optimistic updates, кеши, списки уведомлений, статусы заказов и read-after-write. Хороший UI
показывает "сохраняем", "обновляем", "данные появятся позже", умеет откатить optimistic update и не делает жестких
предположений о мгновенной синхронности.

</td></tr></table>

</details>

<details>
<summary>Почему <code>index.html</code> и hashed assets кешируют по-разному?</summary><br>
<table><tr><td>

**Короткий ответ**

Content-hashed assets не меняются под тем же URL, поэтому их безопасно кешировать долго: Cache-Control: public,
max-age=31536000, immutable. Новый release создает новые filenames, а старые assets можно держать до окончания активных
сессий.

**Полный ответ**

HTML — точка входа релиза: по одному URL сегодня может вернуться документ со ссылкой на `main.a1.js`, завтра — на
`main.b2.js`. JS-файл с content hash, напротив, должен сохранять те же байты по тому же URL.

Пример заголовков для публичного статического приложения:

| Ресурс                   | Cache-Control                         | Причина                                        |
| ------------------------ | ------------------------------------- | ---------------------------------------------- |
| `/index.html`            | `no-cache`                            | Перед повторным использованием нужна валидация |
| `/assets/main.a1.js`     | `public, max-age=31536000, immutable` | Долгий кеш неизменяемого артефакта             |
| Публичный runtime config | `no-cache` или короткий TTL           | Настройки могут изменяться отдельно от сборки  |

`no-cache` не запрещает хранение. С ETag кеш может послать `If-None-Match` и получить 304 без передачи всего HTML.
`no-store` нужен, если ответ не должен храниться. Для персонализированного HTML нельзя автоматически использовать
публичный кеш.

Порядок выката важен: сначала загрузить новые assets, потом обновить HTML, сохранить прежние chunks для уже открытых
вкладок и rollback. В том числе проверить lazy-import старой вкладки после деплоя. Service worker может применять
собственную политику, поэтому HTTP-заголовки проверяют вместе с его обновлением. См.
[RFC 9111](https://www.rfc-editor.org/rfc/rfc9111.html).

</td></tr></table>

</details>

<details>
<summary>Что такое cache busting?</summary><br>
<table><tr><td>

**Короткий ответ**

Это изменение URL ресурса при изменении content, чтобы кеш не вернул старую версию. Наиболее надежный способ — content
hash в filename. Query string поддерживается не всеми cache policies одинаково.

**Полный ответ**

Cache busting меняет идентификатор ресурса при изменении его содержимого, например `app.abc.js` → `app.def.js`.
Браузер/прокси видит новый URL, поэтому прежнее кешированное представление другого URL не подставляется.

Это отличается от cache invalidation: invalidation удаляет или делает неактуальной запись по существующему URL.
Hash-имена уменьшают необходимость purge большого набора чанков; HTML-манифест всё равно должен своевременно указать на
новые URL.

Query-version (`app.js?v=2`) также может работать: HTTP cache обычно учитывает URI, в том числе query. Но нужно
проверить фактическую CDN cache key policy, которая может исключить часть параметров. Если сервер перезаписывает один
файл, старый URL `?v=1` после cache miss может вернуть новые байты. Это уже не immutable контракт.

Практически проверяю, что при двух сборках неизменившийся файл сохраняет имя, изменившийся получает новое, а открытая
старая вкладка может догрузить ленивый chunk. Не стоит выставлять timestamp заново всем ресурсам при каждом запросе:
обычно это уничтожает пользу кеширования.

</td></tr></table>

</details>

<details>
<summary>Как hash в имени файла помогает кешированию?</summary><br>
<table><tr><td>

**Короткий ответ**

Одинаковый content получает стабильный URL, измененный — новый URL. Старый и новый releases могут временно существовать
вместе. Это позволяет долго кешировать chunks без ручной invalidation.

**Полный ответ**

Bundler вычисляет отпечаток содержимого и включает его в имя файла. В графе ES-модулей поменявшийся импорт может
изменить также родительский chunk, даже если исходный код родителя не редактировали.

Упрощённое вычисление имени на Node.js (в реальном проекте этим занимается bundler):

```js
import {createHash} from 'node:crypto';

function assetName(content) {
    const hash = createHash('sha256').update(content).digest('hex');

    return `app.${hash}.js`;
}

console.log(assetName('console.log(1)') === assetName('console.log(1)')); // true
console.log(assetName('console.log(1)') === assetName('console.log(2)')); // false
```

Hash в имени сам по себе не заставляет браузер кешировать. Сервер выставляет подходящие Cache-Control, отдаёт правильные
MIME-типы и не перезаписывает существующий URL другими байтами. Для защиты от неподходящего содержимого в браузере
используют отдельный механизм Subresource Integrity там, где он применим; имя файла не является такой проверкой.

Во время blue/green релиза старые HTML и модули ещё существуют у пользователей. Поэтому прежние артефакты удаляют только
с учётом допустимого срока активных сессий, кешей, service worker и rollback, а не сразу после загрузки новой версии.

</td></tr></table>

</details>

<details>
<summary>Как environment variables попадают во frontend?</summary><br>
<table><tr><td>

**Короткий ответ**

При build-time configuration bundler заменяет значения и они становятся частью публичного JavaScript. Static app не
читает environment server после загрузки. Секреты во frontend передавать нельзя.

**Полный ответ**

Статический JavaScript в браузере не имеет доступа к переменным окружения контейнера, в котором его собрали или раздают.
Bundler может подставить публичные значения при сборке.

Например, в Vite:

```ts
const flags = {
    charts: import.meta.env.VITE_CHARTS_ENABLED === 'true',
};

console.log(flags.charts);
```

[Переменные Vite](https://vite.dev/guide/env-and-mode) с префиксом VITE_ доступны клиентскому коду. Их значения —
строки, поэтому `Boolean('false')` ошибочно даст true. После сборки это обычные байты публичного JS; смена переменной
контейнера без пересборки не изменит их. В Angular аналогичный build-time подход возможен через file replacements или
механизм конкретного builder, а не обязательный глобальный process.env.

Если нужен один артефакт для staging и production, приложение может при старте загрузить публичный JSON config и
проверить его схему. Серверные секреты при этом остаются только на сервере: API token с привилегиями нельзя помещать ни
в bundle, ни в runtime config, ни в скрытые sourcemaps. Клиенту можно отдавать лишь явно публичные параметры.

</td></tr></table>

</details>

<details>
<summary>Почему runtime config иногда лучше build-time config?</summary><br>
<table><tr><td>

**Короткий ответ**

Один artifact можно продвигать между окружениями, меняя небольшой config JSON при старте или запросе. Это упрощает
rollback и снижает число сборок. Нужно обработать загрузку, schema validation и cache config.

**Полный ответ**

Runtime config позволяет продвинуть ровно проверенный статический артефакт в другое окружение, не пересобирая его только
ради адреса API или публичной настройки. Это снижает риск различий между проверенной и развернутой сборкой.

Пример загрузки публичной настройки с проверкой контракта:

```ts
type Config = {apiBase: '/api'; charts: boolean};

async function loadConfig(signal: AbortSignal): Promise<Config> {
    const response = await fetch('/config.json', {cache: 'no-cache', signal});

    if (!response.ok) throw new Error('Config unavailable');

    const value: unknown = await response.json();

    if (
        typeof value !== 'object' ||
        value === null ||
        !('apiBase' in value) ||
        value.apiBase !== '/api' ||
        !('charts' in value) ||
        typeof value.charts !== 'boolean'
    ) {
        throw new Error('Invalid config');
    }

    return {apiBase: value.apiBase, charts: value.charts};
}
```

Здесь разрешён только ожидаемый API того же origin. Вызывающая сторона задаёт конечный deadline, обрабатывает сетевую
ошибку и не запускает зависимые запросы до получения годной конфигурации.

Цена решения — дополнительный сетевой шаг, возможная недоступность config и совместимость схем управления с уже
открытыми старыми версиями клиента. Для compile-time tree shaking или разных публичных возможностей продукта build-time
иногда лучше. Runtime config не место для секретов и не механизм авторизации.

</td></tr></table>

</details>

<details>
<summary>Как откатить frontend-релиз?</summary><br>
<table><tr><td>

**Короткий ответ**

Вернуть предыдущий immutable artifact или переключить pointer/route на него. Старые hashed assets сохраняют до истечения
активных сессий и cache TTL. Rollback проверяют как часть release process.

**Полный ответ**

Лучше откатывать не путём новой сборки предыдущего коммита, а переключением трафика или HTML-манифеста на уже
проверенный неизменяемый артефакт. Сборка «того же» коммита может получить другие зависимости или конфигурацию.

План release/rollback:

1. Сохранить артефакт предыдущего релиза, manifest и совместимую версию публичного runtime config.
2. Загрузить новые assets до переключения входной точки.
3. Проверить smoke-сценарии, ошибки загрузки chunks и ключевое бизнес-поведение, затем расширять rollout.
4. При регрессии вернуть route/pointer, перевалидировать HTML/manifest в CDN и убедиться, что старые assets доступны.

Откат HTML не перезагрузит уже открытые вкладки и не обязательно заменит активный service worker. Старый клиент должен
сохранять совместимость с backend; необратимая миграция данных может делать откат frontend небезопасным. Например,
удаление обязательного поля API одновременно с новым UI ломает восстановленный старый UI. Совместимые expand/contract
миграции уменьшают эту проблему.

Контроль: открываю старую вкладку, выкатываю новый релиз, проверяю её lazy-route, затем выполняю rollback и проверяю
новый заход и API. Для автономно обновляемого service worker нужен отдельный сценарий активации и очистки кешей.

</td></tr></table>

</details>

<details>
<summary>Какие метрики важно смотреть после деплоя frontend?</summary><br>
<table><tr><td>

**Короткий ответ**

JavaScript errors, failed asset/API requests, Core Web Vitals, conversion и ключевые user flows. Метрики сравнивают по
release version и сегментам. Нужны alerts и быстрый способ отключить проблемную функцию.

**Полный ответ**

JavaScript errors, failed asset/API requests, Core Web Vitals, conversion и ключевые user flows. Метрики сравнивают по
release version и сегментам. Нужны alerts и быстрый способ отключить проблемную функцию.

</td></tr></table>

</details>

### Feature toggles

<details>
<summary>Что такое feature toggle?</summary><br>
<table><tr><td>

**Короткий ответ**

Feature toggle, или feature flag, — механизм включения и выключения функциональности без нового деплоя. Код уже может
находиться в production, но пользователи увидят фичу только после включения флага.

**Полный ответ**

Feature toggle, или feature flag, — механизм включения и выключения функциональности без нового деплоя. Код уже может
находиться в production, но пользователи увидят фичу только после включения флага.

</td></tr></table>

</details>

<details>
<summary>Что такое kill switch?</summary><br>
<table><tr><td>

**Короткий ответ**

Kill switch — ops flag для быстрого отключения проблемной функциональности в production без нового деплоя. Например, им
можно вернуть старый checkout при росте ошибок оплаты. Переключение и fallback следует проверить заранее.

**Полный ответ**

Kill switch — операционный способ быстро остановить проблемный сценарий без полноценной пересборки. Например, отключить
загрузку нового тяжёлого графика, оставив доступной обычную таблицу.

Для этого решение о запуске работы должно приниматься до side effect: отключение только видимости компонента не
остановит уже запущенные запросы, подписки или загрузку remote. Нужно отдельно определить, что происходит с действием,
которое уже начато, и не потерять несохранённые данные.

Если флаг обновляется через config с TTL, слово «быстро» ограничено фактическим временем доставки, кешем,
offline-режимом и поведением открытых вкладок. Для действительно опасной операции backend обязан иметь собственный
запрет; frontend kill switch улучшает UX, но не гарантирует прекращение вызовов.

Проверяю переключение в работающей сессии, отсутствие новых запросов после выключения, доступность fallback и поведение
при недоступном источнике флагов. Полезно заранее иметь владельца, историю изменения, сигнал для активации и тест
обратного включения, чтобы не превратить временный переключатель в постоянную необслуживаемую настройку.

</td></tr></table>

</details>

<details>
<summary>Чем deploy отличается от release?</summary><br>
<table><tr><td>

**Короткий ответ**

Deploy — доставка кода в окружение, release — предоставление функциональности пользователям. Feature toggles разделяют
эти этапы: код можно задеплоить заранее, проверить и включить позднее.

**Полный ответ**

Deploy — размещение версии приложения в целевом окружении. Release — предоставление конкретной возможности
пользователям. Они могут совпасть, но необязательно.

Например, новая страница отчётов уже входит в production bundle и покрыта smoke тестом для тестовой группы. Feature flag
держит новый вход закрытым для остальных пользователей. Затем настройка разрешает его определённому сегменту, и только
после проверки метрик — всей аудитории.

Так можно отдельно управлять техническими и продуктовыми рисками. Если проблема только в новой функции, достаточно
выключить флаг. Если проблема возникает в основном bundle или процессе старта, флаг может не помочь: потребуется
rollback артефакта.

Нужно отличать «исключить из сборки» от «спрятать UI»: отправленный клиенту код может быть изучен, даже если маршрут
закрыт. Поэтому конфиденциальную информацию и право на операцию защищает сервер, а не календарь release.

На интервью я описываю конкретную последовательность: проверенная версия артефакта → deploy без открытия новой
возможности → ограниченный release → мониторинг → расширение или выключение.

</td></tr></table>

</details>

<details>
<summary>Зачем нужны feature toggles во frontend?</summary><br>
<table><tr><td>

**Короткий ответ**

Они позволяют постепенно выкатывать изменения, проводить A/B-тесты, давать доступ отдельным группам и быстро отключать
проблемный UI. Это уменьшает риск релиза, но требует контроля жизненного цикла флагов.

**Полный ответ**

Они позволяют постепенно выкатывать изменения, проводить A/B-тесты, давать доступ отдельным группам и быстро отключать
проблемный UI. Это уменьшает риск релиза, но требует контроля жизненного цикла флагов.

</td></tr></table>

</details>

<details>
<summary>Какие бывают типы feature toggles?</summary><br>
<table><tr><td>

**Короткий ответ**

У типов разные владельцы и срок жизни: например, release flag обычно удаляют, а permission rule может быть постоянной.

**Полный ответ**

- Release toggles временно скрывают незавершенную или постепенно выкатываемую фичу.
- Experiment toggles распределяют варианты A/B-теста.
- Ops toggles позволяют оперативно отключить функциональность.
- Permission toggles отражают доступ по роли, правам или тарифу.
- Environment toggles задают различия между dev, stage и production.

У типов разные владельцы и срок жизни: например, release flag обычно удаляют, а permission rule может быть постоянной.

</td></tr></table>

</details>

<details>
<summary>Чем feature toggle отличается от permission check?</summary><br>
<table><tr><td>

**Короткий ответ**

Feature toggle управляет выпуском или экспериментом, а permission check — правами конкретного пользователя. Условия
могут выглядеть похоже, но имеют разные причины изменения, владельцев и требования к безопасности.

**Полный ответ**

Feature toggle управляет выпуском или экспериментом, а permission check — правами конкретного пользователя. Условия
могут выглядеть похоже, но имеют разные причины изменения, владельцев и требования к безопасности.

</td></tr></table>

</details>

<details>
<summary>Чем feature toggle отличается от environment config?</summary><br>
<table><tr><td>

**Короткий ответ**

Environment config обычно фиксирован для dev, stage или production. Feature toggle может меняться во время работы и
зависеть от пользователя, роли, процента аудитории или варианта эксперимента.

**Полный ответ**

Environment config обычно фиксирован для dev, stage или production. Feature toggle может меняться во время работы и
зависеть от пользователя, роли, процента аудитории или варианта эксперимента.

</td></tr></table>

</details>

<details>
<summary>Что лучше: build-time flag или runtime flag?</summary><br>
<table><tr><td>

**Короткий ответ**

Build-time flag встраивается в bundle и требует новой сборки и деплоя для изменения. Runtime flag загружается при
запуске или обновляется во время работы. Для оперативного production rollout обычно нужен runtime flag, а build-time
подходит для постоянных различий сборок и dead-code elimination.

**Полный ответ**

Выбор зависит от того, должен ли флаг меняться после сборки и нужен ли код обеих веток в артефакте.

Build-time позволяет bundler исключить статически недостижимый код при подходящей оптимизации. Например, специальная
сборка продукта вообще не включает модуль экспериментального диаграммного движка. Но для изменения решения нужна новая
сборка и выпуск.

Runtime flag оставляет решение о включении на время загрузки или работы клиента. Один артефакт можно выкатывать
постепенно и отключать функцию без пересборки. Если тяжёлый модуль загружается динамическим import только после проверки
флага, выключенный клиент не должен запрашивать его chunk.

У runtime варианта есть сетевые состояния, версии config, кеширование, стабильность сегментации и дополнительные тесты.
У build-time — множество комбинаций сборок и риск, что CI проверил не ту, которую развернули.

Не смешиваю механизмы без необходимости: compile-time выбирает состав продукта, runtime управляет доступностью
допустимой функциональности. Оба варианта не заменяют backend authorization.

</td></tr></table>

</details>

<details>
<summary>Где хранить feature flags config?</summary><br>
<table><tr><td>

**Короткий ответ**

Флаги можно хранить в backend/config service, remote config, CMS, admin panel или feature-management service. Для
production предпочтителен централизованный источник с audit log, валидацией, контролем доступа и возможностью изменить
runtime-конфигурацию без нового frontend build.

**Полный ответ**

Флаги можно хранить в backend/config service, remote config, CMS, admin panel или feature-management service. Для
production предпочтителен централизованный источник с audit log, валидацией, контролем доступа и возможностью изменить
runtime-конфигурацию без нового frontend build.

</td></tr></table>

</details>

<details>
<summary>Какие риски есть у feature toggles?</summary><br>
<table><tr><td>

**Короткий ответ**

Нужны владелец, срок удаления, audit log, безопасное значение по умолчанию и наблюдаемость по варианту флага.

**Полный ответ**

- Старые флаги забывают удалить.
- Условия усложняют код и увеличивают число сценариев.
- Разные пользователи видят разное поведение, что затрудняет диагностику.
- Сырую фичу можно включить ошибочно.
- Frontend flag ошибочно принимают за security boundary.

Нужны владелец, срок удаления, audit log, безопасное значение по умолчанию и наблюдаемость по варианту флага.

</td></tr></table>

</details>

<details>
<summary>Почему frontend feature toggle не заменяет backend authorization?</summary><br>
<table><tr><td>

**Короткий ответ**

Frontend-код и сетевые запросы можно изучить и изменить. Флаг может скрыть UI, но backend обязан независимо проверять
права на данные и операции. Иначе пользователь сможет обойти ограничение прямым API-запросом.

**Полный ответ**

Frontend-код и сетевые запросы можно изучить и изменить. Флаг может скрыть UI, но backend обязан независимо проверять
права на данные и операции. Иначе пользователь сможет обойти ограничение прямым API-запросом.

</td></tr></table>

</details>

<details>
<summary>Как тестировать feature toggles?</summary><br>
<table><tr><td>

**Короткий ответ**

Минимально тестируют включенный и выключенный флаг. Для критичной фичи также проверяют безопасный default, ошибку и
задержку загрузки config, права доступа, постепенный rollout и rollback. Тесты должны явно задавать набор флагов, чтобы
не зависеть от внешнего сервиса.

**Полный ответ**

Минимально тестируют включенный и выключенный флаг. Для критичной фичи также проверяют безопасный default, ошибку и
задержку загрузки config, права доступа, постепенный rollout и rollback. Тесты должны явно задавать набор флагов, чтобы
не зависеть от внешнего сервиса.

</td></tr></table>

</details>

<details>
<summary>Когда feature toggle нужно удалить?</summary><br>
<table><tr><td>

**Короткий ответ**

Release toggle удаляют после стабильного выката на всю аудиторию вместе с устаревшей веткой кода и тестами для нее.
Полезно заранее назначить владельца и дату удаления, иначе флаги превращаются в постоянный технический долг.

**Полный ответ**

Release toggle удаляют после стабильного выката на всю аудиторию вместе с устаревшей веткой кода и тестами для нее.
Полезно заранее назначить владельца и дату удаления, иначе флаги превращаются в постоянный технический долг.

</td></tr></table>

</details>

<details>
<summary>Как feature toggles помогают с микрофронтендами?</summary><br>
<table><tr><td>

**Короткий ответ**

Host может скрыть вход в фичу, не загружать сломанный remote и показать fallback UI. Runtime flag позволяет сделать это
без срочного деплоя host-приложения, если решение о загрузке принимается до импорта remote.

**Полный ответ**

Host может решать, загружать ли remote, до импорта его entry и зависимостей. Это помогает локализовать сбой независимой
части без выпуска новой версии всего host.

```ts
async function openReports<T>(
    enabled: boolean,
    load: () => Promise<T>,
): Promise<T | 'fallback'> {
    if (!enabled) return 'fallback';

    try {
        return await load();
    } catch {
        return 'fallback';
    }
}
```

В примере `load` поздно вызывает dynamic import remote; при выключенном флаге не будет даже вызова загрузчика. Если
выключить только видимость уже смонтированного компонента, remote может продолжить работу, выполнять запросы и
удерживать подписки. При runtime-переключении необходима явная очистка; начатый import не обязательно можно отменить.

У host должен быть fallback, совместимый с backend и текущей версией shared dependencies. Флаг не исправит
несовместимость shared библиотеки, которую host загрузил заранее, или ошибку bootstrap. Проверяю отключённый remote (нет
запроса), отказ загрузки, корректную загрузку и открытые вкладки при выключении. Ошибку передаю в диагностику без
скрытия её за пустым успешным экраном.

</td></tr></table>

</details>

<details>
<summary>Что может пойти не так при загрузке feature flags?</summary><br>
<table><tr><td>

**Короткий ответ**

Config service может быть недоступен или ответить поздно; разные части приложения могут получить разные версии; UI может
сначала показать одну ветку, а затем другую. Нужны timeout, кеширование, согласованный snapshot конфигурации, schema
validation и явные fallback-значения.

**Полный ответ**

Особенно неприятная гонка возникает, когда приложение меняет пользователя или tenant, а ответ от старого контекста
приходит позже нового. Даже отмена запроса не гарантирует, что поздний обработчик никогда не выполнится. Нужна проверка
актуальности контекста при публикации снимка.

Упрощённый пример:

```ts
type Flags = {charts: boolean};

let revision = 0;
let snapshot: Flags | null = null;

async function refreshFlags(load: () => Promise<Flags>): Promise<void> {
    const current = ++revision;
    snapshot = null;

    try {
        const flags = await load();

        if (current === revision) snapshot = flags;
    } catch {
        if (current === revision) snapshot = null;
    }
}
```

В production revision связан с конкретным контекстом, входные данные валидируются, запрос ограничен по времени и
отменяется там, где возможно. При смене контекста прежняя настройка не должна оставаться активной. Для некритичного
обновления внутри одного контекста отдельно можно определить допустимый срок last-known-good.

Другие проблемы: «false» вместо boolean, запоздалый snapshot, частичное обновление взаимозависимых флагов, старый config
после rollback. Для стабильного percentage rollout нужен постоянный targeting key, а не новый random при каждом рендере.
См. [OpenFeature evaluation context](https://openfeature.dev/specification/sections/evaluation-context/).

</td></tr></table>

</details>

<details>
<summary>Что показывать, пока feature flags загружаются или если config недоступен?</summary><br>
<table><tr><td>

**Короткий ответ**

Выбор зависит от риска. Для некритичной UI-фичи подойдет безопасное default value. Для оплаты, прав доступа и других
критичных сценариев используют loading state или conservative fallback: новая функциональность остается выключенной,
пока конфигурация не подтверждена.

**Полный ответ**

Различаю состояния loading, ready, unavailable, а не только boolean. Это позволяет отдельно показать загрузку и ошибку,
при этом не запускать новую рискованную функцию до подтверждённого включения.

```ts
type FlagsState =
    {status: 'loading'} | {status: 'unavailable'} | {status: 'ready'; charts: boolean};

function showCharts(state: FlagsState): boolean {
    return state.status === 'ready' && state.charts;
}
```

Для необязательного графика можно сохранить старое представление (например, таблицу), не блокируя весь экран. Для
обязательного сценария нужно честно показать невозможность операции, а не «успешный» пустой результат. Если доступен
годный last-known-good, его используют только по согласованному сроку и для того же пользователя/tenant.

При переходе после SSR сервер и клиент должны начинать с совместимого снимка флагов, иначе возможны мигание или
несовпадение гидратации. При ошибке загрузки UI должен дать понятный путь продолжить работу или повторить запрос.
Backend всё равно проверяет право на операцию независимо от выбранного frontend fallback.

</td></tr></table>

</details>
