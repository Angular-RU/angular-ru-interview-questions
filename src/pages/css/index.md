---
layout: ../../layouts/Layout.astro
title: CSS
description: CSS core, layout, Flexbox, Grid, responsive design, архитектура стилей, rendering и performance
category: Frontend
kind: questions
order: 40
---

## CSS

### CSS Core

<details>
<summary>Что такое CSS и как браузер применяет его к HTML?</summary><br>
<table><tr><td>

**Короткий ответ**

CSS описывает presentation документа. Браузер разбирает stylesheets в CSSOM, сопоставляет selectors с DOM, разрешает
cascade и inheritance, вычисляет значения, а затем использует их для layout, paint и compositing.

**Полный ответ**

CSS задает правила presentation для DOM: какие элементы участвуют в layout, какие у них размеры, цвета, шрифты, эффекты
и как эти значения меняются в разных состояниях.

Упрощенно browser проходит несколько этапов:

1. разбирает stylesheets и строит CSSOM;
2. находит rules, selectors которых подходят DOM elements;
3. для каждого property разрешает cascade;
4. применяет inheritance и CSS-wide values;
5. получает computed values;
6. использует результат при построении layout, paint и compositing.

Например:

```css
.button {
    color: white;
    background: royalblue;
    padding: 0.75rem 1rem;
}
```

Selector `.button` определяет область применения rule, а declarations становятся кандидатами на значения конкретных
properties. Если другой rule тоже задает `color`, browser не просто берет «последний CSS»: сначала учитываются cascade
origin, importance/layer, specificity и другие этапы cascade.

CSS parsing устойчив к ошибкам. Если browser не понимает отдельную declaration, например неизвестное property или
невалидное value, он обычно игнорирует ее и продолжает разбирать stylesheet. Это позволяет писать progressive fallback:

```css
.card {
    background: rgb(20 20 20);
    background: color(display-p3 0.1 0.1 0.1);
}
```

Если DOM, class, media/container condition или используемая custom property меняется, browser может выполнить style
recalculation. Но изменение CSS не означает автоматически полный layout: `color` в основном влияет на paint, а `width`
может потребовать layout; `transform` часто можно обработать на compositing stage.

На интервью полезно связать CSS с rendering pipeline: **selector matching и cascade дают computed styles, после чего
конкретные properties определяют, понадобится ли layout, paint или только compositing**.

</td></tr></table>

</details>

<details>
<summary>Что такое selector и declaration?</summary><br>
<table><tr><td>

**Короткий ответ**

Selector выбирает элементы, declaration задает пару `property: value` внутри rule. Несколько rules могут задавать одно
property одному элементу, после чего cascade выбирает итоговое значение.

**Полный ответ**

CSS rule обычно состоит из **selector** и блока **declarations**:

```css
.card > .title {
    color: darkslateblue;
    font-weight: 600;
}
```

`.card > .title` — selector. Он описывает, каким DOM elements подходит правило.

Внутри блока две declarations:

```text
color: darkslateblue
font-weight: 600
```

У каждой declaration есть property и value. Browser рассматривает конфликт **по каждому property отдельно**: один rule
может победить для `color`, а другое подходящее правило — для `font-size`.

Selectors бывают разного типа:

```css
button {
} /* type selector */
.action {
} /* class selector */
[aria-expanded='true'] {
} /* attribute selector */
.card > .title {
} /* combinators */
.button:hover {
} /* pseudo-class */
.button::before {
} /* pseudo-element */
```

Shorthand declaration может задавать сразу несколько longhand properties:

```css
.card {
    margin: 1rem 2rem;
}
```

Она влияет на `margin-top`, `margin-right`, `margin-bottom` и `margin-left`, поэтому более поздний longhand способен
переопределить только одну сторону.

Важно не связывать selector с application state сильнее необходимого. Например, `.sidebar > ul > li > button` сильно
зависит от DOM structure, а `.sidebar-action` переживет дополнительный wrapper гораздо легче.

На интервью: **selector отвечает «кому», declaration — «какое property/value», а cascade разрешает конфликты между
подходящими declarations независимо для каждого property**.

</td></tr></table>

</details>

<details>
<summary>Что такое cascade?</summary><br>
<table><tr><td>

**Короткий ответ**

Cascade разрешает конфликт declarations по relevance, origin/importance, cascade layer, specificity, scope proximity и
порядку объявления. Specificity — только один из этапов.

**Полный ответ**

Cascade отвечает на вопрос: **какая declaration победит, если одному element подходят несколько значений одного
property?**

Упрощенный порядок принятия решения:

1. **Relevance** — rule вообще должен быть активен, например совпадает ли `@media` condition.
2. **Origin и importance** — user-agent, user и author styles, normal/`!important`, animations/transitions.
3. **Cascade layers** — внутри origin учитывается порядок `@layer`.
4. **Specificity** — сравнивается вес selectors, которые еще остаются кандидатами.
5. **Scoping proximity** — для конфликтующих `@scope` rules ближний scope root может получить приоритет.
6. **Order of appearance** — если предыдущие условия равны, побеждает более поздняя declaration.

Пример layers:

```css
@layer reset, components, overrides;

@layer components {
    .button {
        color: blue;
    }
}

@layer overrides {
    .button {
        color: purple;
    }
}
```

Для обычных declarations более поздний layer имеет больший приоритет, поэтому `purple` победит без увеличения
specificity. Это позволяет управлять архитектурой cascade явно вместо гонки selectors.

Важный нюанс: `!important` не «добавляет specificity». Сначала declaration попадает в другой importance bucket, и уже
внутри конкурирующих important declarations применяются остальные правила. Порядок layers для important declarations
также инвертируется, чтобы ранние защитные layers нельзя было случайно перебить поздними overrides.

Поэтому такой подход хрупок:

```css
#app .page .form .button.primary {
    color: red !important;
}
```

Он создает escalation: следующему разработчику приходится писать еще более сильный selector или новый `!important`. Чаще
лучше уменьшить specificity, использовать component boundary или cascade layers.

На интервью сильный ответ: **specificity не равна cascade; сначала browser определяет cascade bucket/layer, затем
сравнивает specificity, scope proximity и только потом source order**.

</td></tr></table>

</details>

<details>
<summary>Что такое inheritance в CSS?</summary><br>
<table><tr><td>

**Короткий ответ**

Некоторые properties, например `color` и `font-family`, по умолчанию наследуют computed value родителя; box/layout
properties обычно нет. `inherit` позволяет запросить наследование явно.

**Полный ответ**

Inheritance позволяет descendant element получить значение property от parent, если у него нет собственного результата
cascade и само property является inherited.

Типичные inherited properties относятся к тексту:

```css
body {
    color: #222;
    font-family: system-ui;
}
```

Большая часть текста внутри `body` автоматически получит эти значения без отдельного rule для каждого element.

Layout properties обычно не наследуются:

```css
.parent {
    margin: 2rem;
    border: 1px solid;
}
```

Child не получает `margin` и `border`, иначе layout быстро стал бы непредсказуемым.

Наследуется не source text declaration, а **computed value** родителя. Это особенно заметно с relative values:

```css
.parent {
    color: currentColor;
}
```

и custom properties, которые по умолчанию тоже наследуются:

```css
.theme-dark {
    --surface: #111;
}

.card {
    background: var(--surface);
}
```

Наследование можно включить явно даже для non-inherited property:

```css
.child {
    border-color: inherit;
}
```

или сбросить через `initial`, `unset`, `revert` и другие CSS-wide keywords.

Важно не путать inheritance с descendant selectors. Rule `.parent .child` применяется из-за selector matching, а не
потому, что CSS property «унаследовалось».

Практически inheritance полезно использовать для typography, color и design tokens, но опасно строить на нем скрытые
component contracts. Если component работает только потому, что где-то далеко ancestor задает случайную custom property,
его reuse становится сложнее.

На интервью: **inheritance — это передача computed value по DOM parent-child relation для определенных properties, а не
механизм выбора selector**.

</td></tr></table>

</details>

<details>
<summary>Что такое initial value и что делают <code>inherit</code>, <code>initial</code>, <code>unset</code>, <code>revert</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Каждое property имеет specification initial value. `inherit` берет значение parent, `initial` возвращает specification
default, `unset` выбирает `inherit` или `initial` по природе property, `revert` откатывает текущий cascade origin. Для
отката текущего layer есть `revert-layer`.

**Полный ответ**

У каждого CSS property есть **initial value**, определенное спецификацией. Это не обязательно то, что browser визуально
показывает элементу по умолчанию, потому что поверх initial values работают user-agent styles.

Например:

```css
div {
    display: initial;
}
```

Initial value для `display` — `inline`, поэтому это не то же самое, что browser default `display: block` для `div`.

CSS-wide keywords решают разные задачи.

**`inherit`** — взять computed value parent независимо от того, наследуется ли property обычно:

```css
.child {
    border-color: inherit;
}
```

**`initial`** — использовать specification initial value:

```css
.element {
    color: initial;
}
```

**`unset`** — вести себя как `inherit` для inherited property и как `initial` для остальных:

```css
.component {
    all: unset;
}
```

`all: unset` выглядит как удобный reset, но может убрать display, interaction-related styles и ожидаемые browser
defaults, поэтому использовать его нужно осознанно.

**`revert`** — убрать влияние declarations текущего cascade origin и вернуться к результату предыдущего origin. Для
author styles это часто позволяет снова увидеть user/user-agent behavior:

```css
button {
    font: revert;
}
```

**`revert-layer`** — более локальный вариант: игнорирует declaration текущего cascade layer и ищет значение в предыдущих
layers того же origin.

```css
@layer base, components;

@layer components {
    .special {
        color: revert-layer;
    }
}
```

На интервью важно не говорить «initial возвращает browser default». **Initial — значение из specification, revert —
возврат по cascade origin, revert-layer — возврат по layer**.

</td></tr></table>

</details>

<details>
<summary>Что такое CSS box model?</summary><br>
<table><tr><td>

**Короткий ответ**

Box состоит из content, padding, border и margin. При `content-box` `width`/`height` относятся к content, при
`border-box` включают padding и border. Margin находится снаружи border box.

**Полный ответ**

Большинство visual elements browser представляет как boxes. Классическая box model состоит из четырех областей:

```text
margin
  border
    padding
      content
```

При default `box-sizing: content-box`:

```css
.card {
    width: 200px;
    padding: 20px;
    border: 2px solid;
}
```

`200px` относится только к content box. Фактическая ширина border box будет:

```text
200 + 20 + 20 + 2 + 2 = 244px
```

При `box-sizing: border-box` те же `width: 200px` уже включают content + padding + border, поэтому внешний размер
предсказуемее.

Margin находится за border и не входит в `width` border box. У vertical margins обычных block elements в normal flow
есть еще один важный edge case — **margin collapsing**: соседние vertical margins могут схлопываться вместо простого
сложения. Во Flexbox/Grid такого классического collapsing между items нет.

Не все visual effects входят в box model. Например, `outline` и `box-shadow` могут рисоваться за border box, но обычно
не увеличивают layout size элемента.

Sizing также ограничивают `min-width`, `max-width`, intrinsic sizes и правила конкретного layout mode. Поэтому
`width: 100%` не всегда означает «ровно ширина родителя» — padding, box-sizing, min-content constraints и containing
block тоже имеют значение.

На интервью: **box model объясняет, из каких областей складывается layout size; затем нужно связать ее с `box-sizing`,
margin collapsing и тем, что paint effects не обязательно участвуют в layout**.

</td></tr></table>

</details>

<details>
<summary>Чем единицы <code>em</code>, <code>rem</code>, <code>%</code>, <code>vw</code>, <code>vh</code> и <code>px</code> отличаются?</summary><br>
<table><tr><td>

**Короткий ответ**

`rem` зависит от root font size, `em` — от font size контекста, `%` — от правила конкретного property, viewport units —
от viewport, `px` — CSS pixel. Единицу выбирают по тому, относительно чего значение должно масштабироваться.

**Полный ответ**

Универсально «лучшей» CSS unit нет. Вопрос в том, **какую зависимость мы хотим выразить**.

**`px`** — CSS pixel, логическая единица browser, а не гарантированно один physical pixel экрана. Удобен для значений,
которые не должны зависеть от typography: например, тонкий border или конкретный minimum size.

**`rem`** зависит от computed `font-size` root element (`html`):

```css
.card {
    padding: 1rem;
}
```

Это удобно для глобальной typography/spacing scale, которая реагирует на root font size.

**`em`** зависит от font size текущего контекста. Для `font-size` самого element reference берется из parent font size,
а для большинства других properties — из computed font size самого element:

```css
.badge {
    font-size: 0.875rem;
    padding-inline: 0.75em;
}
```

Так padding badge масштабируется вместе с его текстом.

**`%`** зависит от property. Например, `width: 50%` обычно связан с containing block, а percentage в `transform` может
относиться к box самого transformed element. Поэтому `%` нельзя объяснить одной фразой «процент от родителя».

**Viewport units**:

```css
.hero {
    min-height: 100dvh;
}
```

`vw`/`vh` относятся к viewport, но на mobile классический `100vh` исторически неудобен из-за browser chrome. Современные
`svh`, `lvh`, `dvh` различают small, large и dynamic viewport size и позволяют выбрать нужное поведение.

Практический выбор часто выглядит так:

- typography и scalable spacing — `rem`;
- размеры, связанные с локальным text — `em`;
- fluid layout — `%`, `fr`, container/viewport units;
- точные технические ограничения — иногда `px`.

Не стоит запрещать `px` догматически. Accessibility определяется тем, может ли интерфейс zoom/reflow и уважает ли
пользовательские настройки, а не самим наличием символов `px` в stylesheet.

На интервью: **unit — это dependency. Сильный ответ объясняет reference value каждой единицы и выбирает ее из desired
responsive behavior**.

</td></tr></table>

</details>

<details>
<summary>Что такое CSS custom properties?</summary><br>
<table><tr><td>

**Короткий ответ**

Custom properties объявляются как `--token` и используются через `var()`. Они участвуют в cascade, по умолчанию
наследуются и вычисляются runtime; `@property` может задать тип, initial value и управление inheritance.

**Полный ответ**

CSS custom property — настоящее CSS property с именем, начинающимся на `--`:

```css
:root {
    --color-accent: #5b5bd6;
}

.button {
    background: var(--color-accent);
}
```

В отличие от Sass variable, custom property существует **в browser runtime**. Поэтому она участвует в cascade и
inheritance, может меняться под class/media condition и через DOM API.

Это делает custom properties удобной основой themes/design tokens:

```css
:root {
    --surface: white;
    --text: #222;
}

[data-theme='dark'] {
    --surface: #151515;
    --text: #f5f5f5;
}

.card {
    color: var(--text);
    background: var(--surface);
}
```

У `var()` есть fallback:

```css
.card {
    color: var(--card-color, currentColor);
}
```

Fallback используется, когда custom property недоступна/invalid для substitution, а не как polyfill для browsers без
поддержки custom properties.

Есть важный edge case: обычная `--custom-property` принимает почти произвольный token stream. Ошибка может проявиться
только **at computed-value time**:

```css
:root {
    --theme-color: 45deg;
}

.card {
    background-color: var(--theme-color);
}
```

`--theme-color` сама по себе syntactically допустима, но после substitution `45deg` не является цветом. Итоговое
`background-color` станет invalid at computed-value time и откатится по правилам property, что иногда дает неожиданный
результат.

`@property` позволяет зарегистрировать typed custom property:

```css
@property --progress {
    syntax: '<number>';
    inherits: false;
    initial-value: 0;
}
```

Это дает validation, initial value, контроль inheritance и более предсказуемую animation/interpolation.

Ограничение: `var()` подставляет values, но не может динамически создавать property names, selectors или conditions в
`@media`/container query.

На интервью: **custom properties — часть cascade/runtime model CSS, а не просто текстовая замена переменных; нужно
упомянуть inheritance, fallback и `@property`**.

</td></tr></table>

</details>

<details>
<summary>Что такое <code>currentColor</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

`currentColor` означает computed значение property `color`. Его используют в borders, SVG, shadows и других color
positions, чтобы visual parts автоматически следовали цвету текста/состоянию компонента.

**Полный ответ**

`currentColor` — CSS keyword, который подставляет текущее computed значение `color` элемента.

Например:

```css
.link {
    color: royalblue;
    border-bottom: 1px solid currentColor;
}
```

При `:hover` достаточно изменить одно property:

```css
.link:hover {
    color: darkblue;
}
```

Border автоматически станет `darkblue`, потому что его цвет связан с `currentColor`.

Особенно полезен этот pattern для monochrome SVG icons:

```html
<svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    class="icon"
>
    <path
        d="..."
        fill="currentColor"
    />
</svg>
```

```css
.icon-button {
    color: var(--icon-color);
}
```

Так icon следует hover/disabled/theme state без отдельного asset или selector для внутреннего `path`.

Некоторые properties и так используют `currentColor` как initial color behavior, например border colors. Явная запись
все равно может быть полезна как documentation intent в component API.

Trade-off: `currentColor` связывает два визуальных канала. Для multi-color illustration или border, который должен иметь
независимый semantic token, такая связь уже не подходит.

На интервью: **currentColor позволяет выразить dependency «этот цвет такой же, как text color» и уменьшает количество
синхронизируемых state rules**.

</td></tr></table>

</details>

<details>
<summary>Веса в CSS</summary><br>
<table><tr><td>

**Короткий ответ**

Specificity selector обычно сравнивают как `ID - class/attribute/pseudo-class - type/pseudo-element`. `!important`,
origin и cascade layer не являются частью specificity и обрабатываются раньше в cascade.

**Полный ответ**

Specificity — один из tie-breakers cascade. Ее удобно представлять тремя группами:

```text
ID | CLASS | TYPE
```

Примеры:

```css
* {
} /* 0-0-0 */
button {
} /* 0-0-1 */
.button {
} /* 0-1-0 */
[type='button'] {
} /* 0-1-0 */
.button:hover {
} /* 0-2-0 */
#checkout .button {
} /* 1-1-0 */
```

Если competing declarations уже находятся в одном cascade bucket/layer, более высокая specificity побеждает. При равной
specificity дальше учитываются scope proximity и source order.

Есть важные modern pseudo-class rules.

**`:where()` имеет нулевую specificity:**

```css
:where(.card .title) {
    margin: 0;
}
```

Это удобно для defaults, которые consumers должны легко переопределять.

**`:is()`, `:not()` и `:has()` сами не добавляют обычный class-weight; их specificity определяется наиболее специфичным
selector из переданного списка:**

```css
:is(.button, #critical) {
    /* specificity учитывает #critical */
}
```

Поэтому случайный ID внутри `:is()` способен неожиданно усилить rule.

Inline style имеет отдельный высокий author priority относительно обычных selector rules. `!important` тоже не является
«четвертой цифрой» specificity: он переводит declaration в important cascade, где затем снова сравниваются layers,
specificity и остальные criteria.

Практическая проблема — specificity escalation. Если component требует selectors вроде `#app .page .dialog .button`,
переопределения становятся дорогими. Cascade layers, low-specificity defaults через `:where()` и component boundaries
обычно масштабируются лучше.

На интервью: **specificity нужно уметь считать, но еще важнее сказать, где она находится внутри cascade и почему
`!important`/layers нельзя смешивать с ее весом**.

![img.png](assets/css-specificity.png)

</td></tr></table>

</details>

<details>
<summary>Что такое user agent style?</summary><br>
<table><tr><td>

**Короткий ответ**

User agent stylesheet — встроенные browser styles для HTML elements. Благодаря им headings, links, buttons, inputs и
другие native elements имеют базовый вид и behavior даже без author CSS.

**Полный ответ**

Browser поставляет собственный **user agent stylesheet**. Поэтому страница без единой author declaration все равно не
выглядит как неформатированный текст:

```html
<h1>Hello</h1>
<p>Text</p>
<button>Click</button>
```

Browser обычно задает heading размер/weight/margins, link — color/decoration, button/input — platform form appearance.
Конкретные defaults могут отличаться между browser/OS.

Упрощенный пример UA rules:

```css
h1 {
    display: block;
    font-size: 2em;
    font-weight: bold;
}
```

Author styles в обычной ситуации переопределяют normal UA declarations через cascade:

```css
h1 {
    margin: 0;
}
```

Но важно различать **UA default и specification initial value**. Например, `display: initial` не означает «верни обычный
display этого HTML tag»: initial value `display` — `inline`, тогда как UA stylesheet делает `div` block. Для возврата к
более раннему cascade origin чаще подходит `revert`.

UA styles также несут полезное platform behavior: focus outlines, form control appearance, disabled states. Aggressive
reset вида `button { all: unset; }` может удалить важные affordances, которые потом придется восстанавливать вручную.

В DevTools user agent rules обычно видны рядом с author styles, поэтому при странном margin/input appearance стоит
сначала проверить cascade, а не считать это «магией браузера».

На интервью: **UA stylesheet — самый базовый style origin browser; reset/normalize взаимодействуют именно с этими
defaults, а не меняют HTML semantics**.

</td></tr></table>

</details>

<details>
<summary>Что делает box-sizing: border-box?</summary><br>
<table><tr><td>

**Короткий ответ**

При `box-sizing: border-box` заданные `width` и `height` включают content, padding и border. Это делает внешние размеры
компонента предсказуемее.

**Полный ответ**

Default `box-sizing` для большинства elements — `content-box`. Поэтому:

```css
.card {
    width: 300px;
    padding: 20px;
    border: 2px solid;
}
```

дает border box шириной `344px`.

С `border-box`:

```css
.card {
    box-sizing: border-box;
    width: 300px;
    padding: 20px;
    border: 2px solid;
}
```

внешняя ширина до margin остается `300px`, а content area уменьшается, чтобы освободить место padding/border.

Поэтому многие projects задают global baseline:

```css
*,
*::before,
*::after {
    box-sizing: border-box;
}
```

или наследуемый вариант:

```css
html {
    box-sizing: border-box;
}

*,
*::before,
*::after {
    box-sizing: inherit;
}
```

Второй pattern позволяет отдельному subtree при необходимости сменить sizing model и передать ее descendants.

`border-box` не означает, что element всегда физически поместится в parent. `min-width`, intrinsic content, long
unbreakable text, grid/flex sizing и margin все равно могут создать overflow.

Также `margin` никогда не включается в `border-box`, а `outline`/shadow не участвуют в вычислении declared width.

На интервью: **border-box меняет интерпретацию declared width/height, но не отменяет остальные правила intrinsic и
layout sizing**.

</td></tr></table>

</details>

<details>
<summary>Как браузер сопоставляет CSS selector с элементами?</summary><br>
<table><tr><td>

**Короткий ответ**

Browser engines оптимизируют selector matching и концептуально проверяют selector от правой части к ancestors. Глубокие
или слишком общие selectors могут увеличить работу, но чаще реальные CSS bottlenecks связаны со style invalidation,
layout/paint и размером DOM.

**Полный ответ**

Для rule:

```css
.sidebar .menu > li.active a {
    color: red;
}
```

browser должен найти elements, которые удовлетворяют всей цепочке relationships. Удобная mental model — matching идет
справа налево: сначала рассматривается `a`, затем проверяются нужные ancestors/siblings/conditions слева.

Но современные engines используют индексы, bloom filters, caches и другие оптимизации, поэтому правило «любой длинный
selector медленный» слишком грубое. На обычной странице замена `.list .item` на `.item` редко даст заметный performance
win сама по себе.

Важнее **style invalidation**. Когда class/attribute/DOM relation меняется, browser должен понять, какие elements могли
потерять или получить matching rules и для каких computed styles нужен пересчет.

Например relational selectors вроде `:has()` позволяют parent зависеть от descendants:

```css
.card:has(.error) {
    border-color: red;
}
```

Engines оптимизируют и такие cases, но dependency graph становится шире, поэтому на очень больших/часто меняющихся trees
важно измерять реальные invalidation costs, а не полагаться на intuition.

Еще одна причина избегать глубоких selectors — maintainability:

```css
.page > .sidebar > ul > li > a {
}
```

сломается от дополнительного wrapper гораздо раньше, чем простой component class.

Для performance investigation полезнее смотреть DevTools Performance trace: время Recalculate Style, Layout, Paint,
размер DOM и frequency mutations. Selector micro-benchmark без реального scenario часто оптимизирует не тот bottleneck.

На интервью: **matching — только часть style calculation; архитектурно важны простые selectors, а performance решается
через measurement style invalidation + rendering pipeline**.

</td></tr></table>

</details>

<details>
<summary>Чем reset CSS отличается от normalize CSS?</summary><br>
<table><tr><td>

**Короткий ответ**

Reset CSS aggressively убирает browser defaults, Normalize сохраняет полезные defaults и точечно выравнивает browser
различия. Современный project часто использует небольшой собственный base layer вместо полного универсального reset.

**Полный ответ**

Оба подхода пытаются сделать стартовые styles предсказуемее, но философия разная.

**Reset CSS** обычно удаляет большую часть UA styling:

```css
h1,
h2,
p {
    margin: 0;
}
```

Плюс — design system получает почти чистый canvas. Минус — полезные defaults нужно восстановить: typography, list
markers, focus indicators, form control behavior и spacing.

**Normalize CSS** старается сохранить нормальные browser conventions, но исправить известные cross-browser differences.
То есть цель не «все обнулить», а «сделать разумные defaults более согласованными».

В современном application/design system часто достаточно небольшого **base layer**:

```css
@layer base {
    *,
    *::before,
    *::after {
        box-sizing: border-box;
    }

    body {
        margin: 0;
    }

    button,
    input,
    textarea,
    select {
        font: inherit;
    }
}
```

После этого component library явно определяет остальные contracts.

Опасный reset:

```css
* {
    all: unset;
}
```

может убрать display, inherited behavior и accessibility-related visual defaults. Особенно опасно удалять focus outline
без равноценной замены.

Выбор reset/normalize зависит от продукта: content site часто выигрывает от browser typography defaults, а строгая
cross-platform design system может хотеть больше контроля.

На интервью: **reset покупает контроль ценой восстановления defaults; normalize покупает совместимость, сохраняя
platform behavior. Сильный production answer — иметь минимальный осознанный base layer**.

</td></tr></table>

</details>

<details>
<summary>Какие ошибки делают CSS неэффективным?</summary><br>
<table><tr><td>

**Короткий ответ**

Проблемы бывают на разных стадиях: oversized/unused CSS, частый style recalculation, layout thrashing, дорогой paint,
лишние layers и тяжелые animations. Оптимизировать нужно по Performance/Coverage data, а не по мифам о selectors.

**Полный ответ**

«Медленный CSS» полезно разделять по стадиям rendering pipeline.

**1. Delivery/parsing**

Большой global stylesheet с десятками килобайт unused rules увеличивает network, parse и style data. Code splitting,
critical CSS strategy и удаление legacy rules часто дают больше, чем micro-optimization selector syntax.

**2. Style recalculation**

Частые DOM/class mutations на большом tree могут постоянно инвалидировать styles. Особенно стоит проверить components,
которые на scroll/mousemove меняют classes у большого числа descendants.

**3. Layout**

Анимация geometry properties:

```css
.panel {
    transition: width 300ms;
}
```

может запускать layout каждый frame и затрагивать соседние elements. Для purely visual movement часто лучше `transform`,
если semantics/layout действительно не должны меняться.

**4. Paint**

Большие blurred shadows, filters, masks, gradients и massive areas с frequent repaint могут быть дорогими даже без
layout.

**5. Compositing**

`transform`/`opacity` часто compositor-friendly, но это не означает «бесплатно». Принудительное создание множества
layers через бессистемный `will-change` расходует memory и может ухудшить performance.

Типичные anti-patterns:

```css
* {
    transition: all 300ms;
}
```

`transition: all` трудно контролировать: будущая declaration неожиданно начинает анимироваться. Лучше перечислять
конкретные properties.

Также performance и maintainability часто деградируют вместе из-за огромных global selectors, duplicated rules и styles,
жестко связанных с глубокой DOM structure.

Проверять нужно реальный scenario в DevTools: Coverage для unused CSS, Performance trace для Recalculate Style/Layout/
Paint, FPS/long frames для animations и field metrics для user-visible результата.

На интервью: **не существует одной категории «CSS performance». Нужно определить stage — bytes, style, layout, paint или
composite — и оптимизировать измеренный bottleneck**.

</td></tr></table>

</details>

### CSS Layout

<details>
<summary>Что такое normal flow?</summary><br>
<table><tr><td>

**Короткий ответ**

Normal flow — стандартное размещение элементов без positioning, float и специальных layout-контекстов. Block-элементы
идут сверху вниз, inline-контент располагается внутри строк. Flex и Grid создают собственные правила раскладки для
дочерних элементов.

**Полный ответ**

Normal flow — базовая модель раскладки, в которой boxes участвуют в обычном document flow, если их не выводят из него
`float`, `position: absolute/fixed` или другие специальные механизмы.

Внутри normal flow browser использует formatting contexts. Например, block-level boxes в block formatting context обычно
идут один за другим по block axis, а inline-level content формирует line boxes:

```html
<article>
    <h2>Заголовок</h2>
    <p>
        Текст
        <strong>в строке</strong>
        продолжается дальше.
    </p>
</article>
```

`h2` и `p` участвуют в block layout, а текст и `strong` внутри `p` — в inline formatting context.

Важно: элемент может сам участвовать в outer normal flow, но создавать другой layout context для детей. Например:

```css
.toolbar {
    display: flex;
}
```

`.toolbar` как box остается частью layout своего parent, но ее children уже раскладываются по правилам Flexbox.

`position: relative` тоже не выводит box из normal flow: исходное место сохраняется, даже если box визуально смещен
через inset properties. `absolute` и `fixed`, наоборот, out-of-flow и не резервируют обычное место среди siblings.

На интервью полезно объяснить normal flow как **baseline layout model**, от которой уже отличаются float, positioning,
Flexbox и Grid.

</td></tr></table>

</details>

<details>
<summary>Что такое block formatting context?</summary><br>
<table><tr><td>

**Короткий ответ**

BFC — независимый контекст block layout. Он содержит floats и разделяет некоторые случаи margin collapsing. Его явно
создают через `display: flow-root`; также BFC создают floats, `inline-block`, absolute/fixed positioning и block
containers с `overflow`, отличным от `visible`/`clip`. Flex/Grid создают собственные formatting contexts, а не BFC для
items.

**Полный ответ**

Block formatting context (BFC) — независимая область block layout. Block boxes внутри нее раскладываются по своим
правилам, а влияние floats и collapsing margins не пересекает некоторые границы BFC.

Типичные способы создать BFC:

```css
.component {
    display: flow-root;
}
```

Также BFC создают, например, floats, absolutely/fixed positioned block containers, `inline-block` и block containers с
`overflow`, отличным от `visible` и `clip`.

`display: flow-root` обычно лучший явный способ, когда нужен именно новый BFC без побочных эффектов:

```html
<div class="article">
    <img
        alt=""
        class="preview"
    />
    <p>Текст рядом с изображением</p>
</div>
```

```css
.article {
    display: flow-root;
}

.preview {
    float: left;
}
```

Теперь parent учитывает float при вычислении своей высоты — исторический clearfix больше не нужен.

BFC также помогает изолировать обтекание float: внешний float не должен перекрывать содержимое соседнего BFC так, как он
мог бы влиять на обычный block content.

Важно не смешивать термины. Flex и Grid containers создают **свои independent formatting contexts**, а не block
formatting context для flex/grid children. При этом они действительно устраняют ряд похожих эффектов, например margin
collapsing между items.

На интервью: **BFC — не generic «изоляция CSS», а конкретный block-layout context; `flow-root` — современный способ
запросить его явно**.

</td></tr></table>

</details>

<details>
<summary>Что такое inline formatting context?</summary><br>
<table><tr><td>

**Короткий ответ**

В нем текст и inline boxes формируют строки внутри контейнера. На расположение влияют line-height, baseline,
vertical-align и доступная ширина. Перенос строки создает новый line box.

**Полный ответ**

Inline formatting context появляется, когда inline-level content раскладывается внутри block container. Text fragments и
inline boxes собираются в line boxes, а при нехватке inline-size создается следующая строка.

```html
<p>
    Текст
    <strong>важный фрагмент</strong>
    и продолжение.
</p>
```

Browser разбивает содержимое `p` на строки с учетом доступной ширины, font metrics, whitespace, bidi/writing mode и
возможностей переноса.

На вертикальное расположение inline content влияют baseline, `line-height` и `vertical-align`:

```css
.icon {
    vertical-align: middle;
}
```

Но `vertical-align` здесь не является универсальным способом «центрировать что угодно по вертикали». Он работает в
inline/table-cell context и выравнивает inline-level boxes относительно line box/baseline.

У обычного non-replaced inline element `width`/`height` не работают так, как у block box: его геометрия определяется
содержимым и фрагментацией по строкам. У replaced inline elements вроде `img` sizing behavior другой.

Частый практический edge case — слишком маленький `line-height`: glyphs могут визуально пересекаться между строками,
хотя сами line boxes формально существуют отдельно.

На интервью: **inline formatting context нужно связывать с line boxes, baseline и переносом текста, а не просто с
`display: inline`**.

</td></tr></table>

</details>

<details>
<summary>Что такое margin collapsing?</summary><br>
<table><tr><td>

**Короткий ответ**

Вертикальные margin соседних block boxes в normal flow могут объединиться в один margin вместо суммы. Обычно остается
наибольший положительный отступ, а отрицательные значения участвуют по отдельным правилам. Flex и Grid items не
схлопывают margin.

**Полный ответ**

Margin collapsing — правило normal block layout, при котором adjoining vertical margins некоторых block boxes
объединяются в один collapsed margin вместо обычного сложения.

```html
<section class="first"></section>
<section class="second"></section>
```

```css
.first {
    margin-bottom: 24px;
}

.second {
    margin-top: 16px;
}
```

Расстояние между блоками обычно будет `24px`, а не `40px`.

Если все adjoining margins положительные, берется максимальный. Если есть отрицательные значения, результат считается
как максимальный положительный margin плюс наиболее отрицательный. Если все margins отрицательные, остается наиболее
отрицательный.

Collapsing бывает не только между siblings: margin первого/последнего child иногда может схлопнуться с parent, а у
пустого block top/bottom margins способны схлопнуться друг с другом.

Горизонтальные margins не схлопываются. Flex/Grid items также не используют классический margin collapsing.

Практический вывод: когда spacing — часть layout container, `gap` обычно выражает намерение лучше, чем зависимость от
collapsing margins.

На интервью: **margin collapsing — специальное правило adjoining vertical margins в block flow, а не баг browser**.

</td></tr></table>

</details>

<details>
<summary>Когда margin схлопывается?</summary><br>
<table><tr><td>

**Короткий ответ**

Между соседними block-элементами, а также между parent и первым или последним child при отсутствии border, padding,
inline content и разделяющей высоты. Может схлопываться margin пустого блока. Это относится к block formatting context.

**Полный ответ**

Margin collapsing возникает только для определенных adjoining vertical margins block-level boxes в normal flow.

Основные случаи:

1. **Соседние siblings** в одном block formatting context:

```css
.a {
    margin-bottom: 2rem;
}

.b {
    margin-top: 1rem;
}
```

Между ними получится один collapsed margin.

2. **Parent и первый child** — если между их top margins нет border, padding, inline content, clearance или другого
   разделителя.

3. **Parent и последний child** — при подходящих условиях, когда bottom edge parent не отделен border/padding и sizing
   не запрещает collapsing.

4. **Пустой block** — его top/bottom margins могут collapse через сам element, если внутри нет content, padding, border
   и sizing, разделяющих эти margins.

Из-за parent-child collapsing отступ иногда визуально оказывается «снаружи parent», что часто воспринимают как странный
баг:

```html
<div class="card">
    <h2>Title</h2>
</div>
```

Если у `h2` есть `margin-top`, а у `.card` нет top padding/border, margin может участвовать в collapsing с parent.

На интервью лучше назвать **siblings, parent-child и empty block**, а затем добавить, что collapsing требует normal
block flow и adjoining margins.

</td></tr></table>

</details>

<details>
<summary>Как избежать схлопывания margin?</summary><br>
<table><tr><td>

**Короткий ответ**

Предпочесть gap, добавить осмысленный padding/border или создать BFC через display: flow-root. Не стоит добавлять
случайный overflow: hidden, если обрезание содержимого нежелательно. Решение должно соответствовать layout-смыслу.

**Полный ответ**

Способ зависит от того, какое layout-намерение нужно выразить. Не стоит лечить collapsing случайным CSS side effect.

Если нужен контролируемый spacing между items, предпочтительнее `gap`:

```css
.stack {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}
```

Если parent действительно должен иметь внутренний отступ, используйте `padding`. Если по дизайну нужен border — border
также разделит parent/child margins.

Когда нужен новый block formatting context без визуальных побочных эффектов:

```css
.container {
    display: flow-root;
}
```

Это обычно лучше исторического хака:

```css
.container {
    overflow: hidden;
}
```

`overflow: hidden` тоже может прекратить collapsing через создание independent formatting context, но одновременно
обрезает overflow и делает box scroll container для программной прокрутки. Это уже другой semantic/behavior contract.

Flex/Grid containers также убирают классическое collapsing между своими items, но переводить layout на Flexbox только
ради одного margin не всегда оправданно.

На интервью: **выбирать `gap`, padding/border или `flow-root` по смыслу; не добавлять `overflow: hidden` как магический
clearfix/margin hack без учета clipping**.

</td></tr></table>

</details>

<details>
<summary>Когда margin не схлопывается?</summary><br>
<table><tr><td>

**Короткий ответ**

У flex/grid items, absolutely positioned elements, floats и элементов в разных BFC. Border, padding или inline content
между parent и child также разделяют margin. Горизонтальные margin не схлопываются.

**Полный ответ**

Классическое margin collapsing не происходит во многих layout situations:

- horizontal margins не collapse;
- margins flex/grid items не collapse друг с другом или с container;
- out-of-flow absolutely/fixed positioned boxes не участвуют в таком collapsing;
- floats не collapse своими margins с обычными block boxes;
- margins boxes из разных block formatting contexts не collapse через границу context;
- `inline-block` создает boundary, через которую его внутренние margins не collapse наружу.

Для parent-child случая collapsing также прерывают реальные разделители вроде `border`, `padding`, inline content или
clearance.

```css
.card {
    padding-block-start: 1px;
}
```

технически разорвет collapsing, но добавлять фиктивный `1px` только ради этого — плохой contract. Если нужна именно
formatting boundary, лучше:

```css
.card {
    display: flow-root;
}
```

А если задача — spacing между children, обычно лучше container layout + `gap`.

На интервью: **margin collapsing принадлежит normal block flow; смена formatting context или появление разделяющего box
edge прекращает его**.

</td></tr></table>

</details>

<details>
<summary>Что такое positioning в CSS?</summary><br>
<table><tr><td>

**Короткий ответ**

Свойство position определяет, участвует ли box в normal flow и относительно чего работают inset-свойства top, right,
bottom, left. Positioning используют для overlays, sticky headers и локального смещения. Основной layout обычно лучше
строить Flexbox или Grid.

**Полный ответ**

`position` выбирает positioning scheme для box и определяет две важные вещи: остается ли element в normal flow и
относительно какого containing block работают inset properties.

Основные значения:

```css
.element {
    position: static | relative | absolute | fixed | sticky;
}
```

`static` — обычный flow; inset properties для него не позиционируют box. `relative` оставляет element в flow, но
разрешает visual offset. `absolute` и `fixed` выводят box из flow. `sticky` остается in-flow, но при scroll может
смещаться внутри заданных constraints.

Вместо физических `top/right/bottom/left` в component library полезно помнить и logical insets:

```css
.badge {
    position: absolute;
    inset-block-start: 0;
    inset-inline-end: 0;
}
```

Они лучше работают с разными writing modes/directions.

Positioning тесно связан с **containing block** и **stacking**. Например, absolute descendant часто позиционируют
относительно ближайшего подходящего ancestor:

```css
.card {
    position: relative;
}

.badge {
    position: absolute;
    inset: 0 auto auto 0;
}
```

Основную раскладку страницы обычно не стоит строить absolute coordinates: siblings перестают автоматически учитывать
размеры друг друга, и responsive layout становится хрупким.

На интервью: **positioning — это не просто `top/left`, а flow participation + containing block + inset resolution +
stacking behavior**.

</td></tr></table>

</details>

<details>
<summary>Чем отличаются <code>relative</code>, <code>absolute</code>, <code>fixed</code> и <code>sticky</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

relative сохраняет место в flow и создает containing block для потомков. absolute исключается из flow, fixed обычно
привязан к viewport, sticky ведет себя как normal flow до заданного scroll threshold. Sticky требует подходящего scroll
container и inset, например top: 0.

**Полный ответ**

У этих schemes разное участие в flow и разные reference rectangles.

| Значение   | В normal flow | Основная идея                                                      |
| ---------- | ------------- | ------------------------------------------------------------------ |
| `relative` | да            | сместить in-flow box относительно его обычной позиции              |
| `absolute` | нет           | позиционировать относительно absolute-positioning containing block |
| `fixed`    | нет           | как absolute, но обычно относительно viewport/page area            |
| `sticky`   | да            | in-flow box, который ограниченно «прилипает» при scroll            |

**`relative`** сохраняет исходное место. Сдвиг через inset не заставляет siblings занять новое положение:

```css
.item {
    position: relative;
    inset-inline-start: 8px;
}
```

Он также часто используется, чтобы установить containing block для absolute descendants.

**`absolute`** не влияет на обычное размещение siblings. Его containing block формирует ближайший ancestor, который
устанавливает absolute-positioning containing block; это не обязательно непосредственный parent.

**`fixed`** обычно привязан к viewport, но не всегда: transform/filter/contain и некоторые другие properties ancestor
могут сформировать fixed-positioning containing block. Поэтому `position: fixed` внутри transformed container способен
вести себя не как глобальный overlay.

**`sticky`** сначала участвует в flow, затем смещается относительно ближайшего scrollport при достижении inset
constraint:

```css
.header {
    position: sticky;
    top: 0;
}
```

Без подходящего inset вроде `top: 0` «прилипать» нечему. Sticky также ограничен containing block и может неожиданно
перестать работать из-за ancestor со scrollable `overflow` или отсутствия пространства для движения.

`fixed` и `sticky` сами создают stacking contexts. Для overlays это тоже влияет на поведение `z-index`.

На интервью лучше раскрыть **flow, containing block и scroll behavior**, а не просто перечислить четыре определения.

</td></tr></table>

</details>

<details>
<summary>Что такое stacking context?</summary><br>
<table><tr><td>

**Короткий ответ**

Это локальная система наложения элементов. Новый context создают, например, positioned element с z-index, opacity меньше
1, transform и isolation: isolate. Дочерний элемент не может выйти своим z-index за пределы context родителя.

**Полный ответ**

Stacking context — локальная координатная система по оси наложения. Его descendants сравнивают `z-index` между собой, а
затем весь context участвует во внешнем stacking order как единое целое.

Поэтому child с огромным `z-index` не может «выпрыгнуть» из parent context:

```css
.panel {
    position: relative;
    z-index: 1;
}

.panel__tooltip {
    position: absolute;
    z-index: 999999;
}

.modal {
    position: relative;
    z-index: 2;
}
```

Если `.panel` и `.modal` находятся в одном внешнем context, tooltip остается внутри слоя `z-index: 1` и не перекроет
`.modal` с `2`.

Stacking context создают, среди прочего:

- root element;
- positioned element с integer `z-index`;
- `position: fixed` и `position: sticky`;
- `opacity < 1`;
- `transform`, `filter`, `perspective`;
- `mix-blend-mode` не `normal`;
- `isolation: isolate`;
- некоторые `contain`/`will-change` cases.

Это одна из причин, почему случайный `transform: translateZ(0)` может неожиданно поменять layering.

Для dialogs/popovers есть еще **top layer** platform: native `<dialog>`/popover могут находиться выше обычной document
stacking hierarchy, поэтому гонка `z-index: 999999` не является заменой правильному overlay primitive.

При отладке нужно подниматься по ancestors и искать, где появился новый stacking context.

На интервью: **stacking context делает `z-index` локальным; сначала сравниваются contexts, а не все descendants страницы
глобально**.

</td></tr></table>

</details>

<details>
<summary>Что такое z-index и почему он иногда не работает?</summary><br>
<table><tr><td>

**Короткий ответ**

z-index задает порядок внутри текущего stacking context, а не глобально на странице. Большое число проиграет элементу из
context, который целиком расположен выше. Нужно искать родителей, создающих contexts, а не увеличивать значение.

**Полный ответ**

`z-index` задает stack level box внутри его текущего stacking context. Это не глобальный номер слоя страницы.

Типичная ошибка:

```css
.tooltip {
    position: absolute;
    z-index: 10000;
}
```

и ожидание, что tooltip теперь выше всего. Если ancestor tooltip находится в stacking context `z-index: 1`, а соседний
context имеет `z-index: 2`, весь первый subtree остается ниже независимо от `10000` внутри него.

Новый stacking context часто создают незаметные properties: `transform`, `opacity < 1`, `filter`, `isolation`, `contain`
и другие. Поэтому debug начинается не с увеличения числа, а с проверки ancestors.

Еще один нюанс: `z-index` применяется к positioned boxes, а Flexbox/Grid разрешают `z-index` своим items без
обязательного `position`. Для обычного static block добавление одного `z-index` само по себе не превращает его в
positioned element.

Integer `z-index` у подходящего element обычно также создает собственный stacking context, поэтому архитектурно полезно
держать небольшой осмысленный scale:

```css
:root {
    --z-dropdown: 10;
    --z-overlay: 20;
    --z-toast: 30;
}
```

Но design tokens не исправят неправильно вложенные contexts — иногда overlay нужно portal-нуть выше или использовать
platform top layer.

На интервью: **если `z-index` «не работает», сначала найти stacking context boundary и сравнить stack level parents**.

</td></tr></table>

</details>

<details>
<summary>Что такое overflow?</summary><br>
<table><tr><td>

**Короткий ответ**

Overflow описывает поведение содержимого, выходящего за padding box. Он может обрезать содержимое или создать scroll
container. Это влияет на sticky positioning, доступность скрытого контента и layout.

**Полный ответ**

Overflow описывает, что происходит с содержимым, которое выходит за box в inline/block axis. Управление задается через
`overflow`, `overflow-x`/`overflow-y` и logical variants.

Initial value — `visible`: overflow может рисоваться за box, и сам box не становится scroll container.

```css
.code {
    overflow-x: auto;
}
```

В таком случае horizontal overflow можно прокрутить, не ломая ширину layout.

`hidden`, `auto` и `scroll` относятся к scrollable overflow values и создают scroll container. Для block box они также
устанавливают independent formatting context. `clip`, в отличие от `hidden`, не создает scroll container и не дает
программно прокручивать clipped content.

Overflow влияет не только на scrollbar:

- может обрезать shadows, focus rings и positioned descendants;
- меняет ближайший scroll container, что важно для `position: sticky`;
- влияет на scroll APIs и переход к focused descendant;
- может скрыть важный content от пользователя, если UI не дает способа его увидеть.

Отдельный edge case — axes взаимодействуют: если одна ось использует scrollable value, `visible`/`clip` другой оси могут
вычисляться иначе, чем ожидается. Поэтому `overflow-x: hidden; overflow-y: visible` не всегда означает независимые
behaviors.

Для длинного текста overflow часто не нужно скрывать: лучше сначала проверить `overflow-wrap`, `word-break`, intrinsic
sizing и `min-width: 0` во Flex/Grid.

На интервью: **overflow — это clipping + scroll-container semantics + влияние на formatting/sticky, а не просто
«показать scrollbar»**.

</td></tr></table>

</details>

<details>
<summary>Чем отличаются <code>overflow: hidden</code>, <code>auto</code>, <code>scroll</code> и <code>clip</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

`hidden` обрезает content, но оставляет программную прокрутку и scroll-container semantics. `auto` дает scrolling UI при
необходимости, `scroll` запрашивает его всегда, `clip` обрезает без scroll container и запрещает scrolling. `clip` сам
по себе не создает formatting context.

**Полный ответ**

Все четыре значения работают с overflow по-разному.

**`hidden`** — content обрезается по padding box, пользовательский scrolling UI не показывается, но box остается scroll
container и его можно прокрутить программно:

```js
container.scrollTo({left: 100});
```

То есть `hidden` не означает «прокрутки не существует».

**`auto`** — box становится scroll container; scrolling UI появляется, когда есть scrollable overflow и platform
действительно показывает scrollbars.

**`scroll`** — тоже scroll container, но UA должен предоставлять scrolling mechanism даже когда overflow отсутствует. На
системах с overlay scrollbars это не обязательно означает постоянно занятую полосу layout.

**`clip`** — content обрезается по overflow clip edge, но box **не** становится scroll container и не поддерживает
programmatic scrolling. В отличие от `hidden`, сам `clip` не создает новый formatting context. Если нужны и clipping, и
formatting boundary:

```css
.box {
    overflow: clip;
    display: flow-root;
}
```

Практический выбор:

- scrollable panel/code/table — обычно `auto`;
- намеренно скрытая область, которую code может прокручивать — иногда `hidden`;
- жесткое clipping без scroll semantics — `clip`;
- `scroll` полезен, когда стабильное наличие scrolling mechanism важнее появления по необходимости; для layout stability
  также существует `scrollbar-gutter`.

Нельзя скрывать overflow только ради визуальной чистоты, если так пользователь теряет focusable или значимый content.

На интервью особенно важно различить **`hidden` vs `clip`: первый остается scroll container, второй запрещает scrolling
полностью**.

</td></tr></table>

</details>

<details>
<summary>Что такое scroll-snap?</summary><br>
<table><tr><td>

**Короткий ответ**

Scroll Snap позволяет контейнеру после прокрутки остановиться у заданных snap positions. Контейнер задает ось и
строгость, элементы — точки выравнивания. Это CSS-enhancement, а не замена доступной навигации carousel.

**Полный ответ**

CSS Scroll Snap позволяет scroll container после прокрутки выравниваться по заранее определенным snap positions вместо
остановки в произвольной точке.

Контейнер задает ось и строгость snapping:

```css
.carousel {
    display: flex;
    overflow-x: auto;
    scroll-snap-type: x proximity;
}
```

А children объявляют, как их snap area должна выравниваться со snapport контейнера:

```css
.slide {
    flex: 0 0 80%;
    scroll-snap-align: start;
}
```

Важно различать два понятия:

- `scroll-snap-type` — включает snapping на container и выбирает axis/strictness;
- `scroll-snap-align` — задает snap position для item.

`proximity` оставляет browser больше свободы и обычно ощущается как enhancement обычной прокрутки. `mandatory` требует
завершать scroll на допустимой snap position, поэтому может быть слишком агрессивным для длинного или неоднородного
content.

На фактическую точку выравнивания также влияют `scroll-padding` и `scroll-margin`:

```css
.carousel {
    scroll-padding-inline: 1rem;
}

.slide {
    scroll-margin-inline: 0.5rem;
}
```

Это особенно полезно, если начало content не должно прилипать прямо к edge scrollport или сверху есть sticky header.

Scroll Snap применяется и к programmatic scrolling: browser выбирает итоговую snap position после поддерживаемой
операции прокрутки. Поэтому JavaScript-карусель не должна одновременно вручную «дотягивать» scroll и конкурировать с CSS
snapping без необходимости.

На интервью: **Scroll Snap описывает допустимые позиции завершения прокрутки; container управляет axis/strictness, items
— alignment, а `scroll-padding`/`scroll-margin` корректируют геометрию snapping**.

</td></tr></table>

</details>

<details>
<summary>Когда стоит использовать scroll-snap?</summary><br>
<table><tr><td>

**Короткий ответ**

Для горизонтальных галерей, paged sections и сценариев, где остановка на целом элементе ожидаема пользователем. Нужно
оставить обычную прокрутку и элементы управления. Для длинного читаемого контента mandatory snapping часто мешает.

**Полный ответ**

Scroll Snap полезен, когда content естественно состоит из дискретных visual units и пользователю ожидаемо
останавливаться на границе одного из них.

Хорошие сценарии:

- горизонтальная gallery/carousel;
- список карточек, где следующий item должен аккуратно входить в viewport;
- paged onboarding;
- короткие полноэкранные sections, если такой interaction действительно соответствует продукту.

Например:

```css
.gallery {
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: min(80%, 24rem);
    overflow-x: auto;
    gap: 1rem;
    scroll-snap-type: inline proximity;
}

.gallery > * {
    scroll-snap-align: start;
}
```

Здесь `proximity` улучшает обычную horizontal scroll, но не заставляет пользователя обязательно перескакивать на
соседнюю карточку.

`mandatory` оправдан, когда каждая snap area действительно является отдельной page/state и промежуточное положение не
имеет пользы. Oversized snap area сама по себе обрабатывается UA: пока area полностью покрывает snapport, пользователь
может свободно прокручивать внутри нее. Риск возникает, если mandatory snap positions привязаны к далеко разнесенным
elements, например только к headings: content между snap areas может стать недоступным.

CSS snapping не заменяет controls и semantics carousel. Если пользователю нужны «назад/вперед», индикатор текущего
slide, keyboard navigation или announcement для assistive technologies, это отдельные interaction/accessibility задачи.

Также полезно сохранять базовую прокрутку рабочей без snapping: Scroll Snap должен улучшать layout, а не быть
единственным способом добраться до content.

На интервью: **использовать snap там, где UX уже дискретный по своей природе; для обычной ленты чаще начинать с
`proximity`, а не превращать каждую прокрутку в mandatory paging**.

</td></tr></table>

</details>

<details>
<summary>Какие проблемы бывают у scroll-snap на мобильных устройствах?</summary><br>
<table><tr><td>

**Короткий ответ**

Слишком строгий snap может бороться с жестом пользователя, затруднять диагональную прокрутку и перескакивать после
изменения размера контента. Safe areas и browser chrome меняют viewport. Поведение нужно проверять на touch devices и с
увеличенным шрифтом.

**Полный ответ**

На touch devices Scroll Snap взаимодействует не с отдельным mouse wheel tick, а с gesture, momentum scrolling, nested
scroll containers и меняющейся геометрией viewport/content. Поэтому слишком строгий snapping быстро становится заметным.

Типичный проблемный сценарий — horizontal carousel внутри вертикальной страницы:

```css
.carousel {
    overflow-x: auto;
    scroll-snap-type: x mandatory;
}
```

Пользователь начинает диагональный gesture, browser выбирает scroll axis, а mandatory snap после momentum может увести
carousel дальше, чем ожидалось. Поэтому `proximity` часто дает более естественный результат.

Еще несколько edge cases:

- после lazy-loading image или изменения размера item browser может пересчитать snap positions и повторно выровнять
  container;
- sticky controls/header могут перекрыть snapped content — помогает `scroll-padding`;
- nested scroll containers усложняют понимание, какой container должен получить gesture;
- очень широкие/высокие snap areas плохо сочетаются с `mandatory`, потому что пользователь хочет читать content внутри
  item, а не постоянно возвращаться к его boundary;
- zoom, увеличенный text и orientation change меняют размеры карточек и доступные snap positions.

Не стоит блокировать native scrolling JavaScript-обработчиками `touchmove` только ради более «идеального» carousel. Это
легко ухудшает responsiveness и accessibility.

Проверять нужно не только эмуляцию desktop DevTools, но и реальные touch interactions: медленный drag, быстрый fling,
изменение orientation, zoom/text scaling и navigation controls.

На интервью: **главный trade-off Scroll Snap на mobile — баланс между предсказуемым alignment и сохранением контроля
пользователя над native scrolling**.

</td></tr></table>

</details>

<details>
<summary>Что такое containing block?</summary><br>
<table><tr><td>

**Короткий ответ**

Containing block — прямоугольник, относительно которого вычисляются position и percentage sizes элемента. Его источник
зависит от position, formatting context и properties ancestors; для absolute element это не всегда непосредственный
родитель.

**Полный ответ**

Containing block — reference rectangle, относительно которого CSS вычисляет геометрию некоторых descendants: percentage
sizes и inset coordinates positioned elements.

Это не обязательно непосредственный DOM parent.

Для обычного in-flow block percentage width обычно связан с containing block, сформированным content box его block
container:

```css
.parent {
    width: 600px;
}

.child {
    width: 50%;
}
```

`child` получает reference size из containing block и в простом случае становится `300px` шириной.

Для `position: absolute` containing block часто создается ближайшим ancestor, который устанавливает absolute-positioning
containing block. Классический пример:

```css
.card {
    position: relative;
}

.badge {
    position: absolute;
    inset-block-start: 0;
    inset-inline-end: 0;
}
```

`.card` здесь становится reference для offsets `.badge`.

Но правило «absolute всегда относительно ближайшего `position: relative`» — только удобное упрощение. Containing block
могут устанавливать и другие свойства/механизмы, например transforms или containment. Поэтому при странном positioning
нужно искать не просто DOM parent, а ancestor, который реально establishes containing block.

`position: fixed` обычно позиционируется относительно viewport/initial containing block, но некоторые ancestors,
например с transform, способны создать для fixed descendant другой containing block. Это объясняет распространенный баг
«fixed внезапно прокручивается вместе с component».

Containing block связан с sizing, а не со stacking order: его не нужно путать со stacking context. Один ancestor может
создавать оба механизма, но это разные обязанности CSS.

На интервью: **containing block — геометрическая система координат для sizing/positioning; конкретный ancestor зависит
от positioning scheme и properties, а не только от DOM hierarchy**.

</td></tr></table>

</details>

<details>
<summary>Что такое float и почему сейчас его редко используют для layout?</summary><br>
<table><tr><td>

**Короткий ответ**

float изначально нужен для обтекания изображений и вставок текстом. Раньше на нем строили колонки, но это требовало
clearfix, ломало высоты контейнеров и плохо выражало намерение layout. Для современной раскладки обычно выбирают Flexbox
или Grid, а float оставляют для настоящего text wrapping.

**Полный ответ**

`float` перемещает box к inline-start/inline-end стороне container, позволяя последующему inline content обтекать его.
Именно text wrapping вокруг media — исходный и до сих пор хороший use case.

```html
<article>
    <img
        alt="..."
        class="photo"
    />
    <p>Длинный текст статьи...</p>
</article>
```

```css
.photo {
    float: inline-start;
    inline-size: 10rem;
    margin-inline-end: 1rem;
}
```

Текстовые line boxes адаптируются вокруг float — это поведение сложно и бессмысленно воспроизводить Flexbox/Grid, потому
что здесь float выражает именно semantics layout.

Исторически floats использовали для колонок:

```css
.sidebar {
    float: left;
    width: 30%;
}

.content {
    float: left;
    width: 70%;
}
```

Но это был workaround до появления layout systems. Возникали проблемы:

- parent мог не расширяться визуально под floating children;
- требовались clearfix/`clear` hacks;
- vertical alignment и equal-height columns были неудобны;
- source order и wrapping влияли на layout неочевидно;
- responsive перестройка требовала больше специальных правил.

Flexbox и Grid напрямую моделируют rows/columns, alignment, gap, flexible sizing и order constraints, поэтому для
application layout они почти всегда выразительнее.

Важно не говорить, что float «устарел». Устарело использование float как универсальной grid system; для обтекания
editorial content это по-прежнему подходящий CSS primitive.

На интервью: **float нужен для flow-around-content; Flexbox/Grid вытеснили его из общего page layout, потому что
моделируют layout intent напрямую и не требуют clearing hacks**.

</td></tr></table>

</details>

<details>
<summary>Какие способы clearing существуют и когда они нужны?</summary><br>
<table><tr><td>

**Короткий ответ**

Clearing нужен, когда контейнер должен учитывать плавающие элементы. Исторически использовали clear: both и clearfix
через pseudo-element; современный простой вариант — создать BFC через display: flow-root. Лучше сначала проверить, нужен
ли float вообще, потому что Flexbox и Grid обычно снимают эту проблему.

**Полный ответ**

Clearing решает две связанные исторические задачи: остановить обтекание конкретного float и заставить container
корректно охватывать floating descendants.

Property `clear` применяется к следующему box:

```css
.footer {
    clear: both;
}
```

Так block начинает располагаться ниже соответствующих floats вместо обтекания рядом с ними.

Для container с floating children долго использовали clearfix:

```css
.container::after {
    content: '';
    display: table;
    clear: both;
}
```

Pseudo-element после floats заставляет parent layout учитывать нужную высоту. Это важно знать при поддержке legacy CSS,
но в новом коде обычно есть более прямой способ.

Современный вариант — явно создать block formatting context:

```css
.container {
    display: flow-root;
}
```

`flow-root` описывает намерение «этот element является root нового block formatting context» без искусственного
pseudo-element и без clipping side effects `overflow: hidden`.

`overflow: hidden/auto` исторически тоже использовали как clearfix, потому что они могут создать новый formatting
context, но это связывает две независимые задачи: float containment и overflow behavior. Если content должен выходить за
bounds, такой hack ломает интерфейс.

Если clearing понадобился только потому, что floats используются для columns/cards, лучший fix часто не clearfix, а
миграция layout на Flexbox/Grid. Но если float реально нужен для editorial wrapping, `clear` и `flow-root` остаются
корректными инструментами.

На интервью: **`clear` управляет отношением следующего box к float, clearfix — legacy pattern, `flow-root` — современная
явная boundary для float containment**.

</td></tr></table>

</details>

<details>
<summary>Как решать browser-specific CSS issues?</summary><br>
<table><tr><td>

**Короткий ответ**

Сначала нужно воспроизвести проблему в конкретном браузере, проверить поддержку свойства, cascade, computed styles и
минимальный пример. Затем выбирают feature detection через @supports, progressive enhancement, fallback или ограниченный
workaround. User agent sniffing оставляют как последний вариант для документированного browser bug.

**Полный ответ**

Начинать нужно не с browser hack, а с классификации проблемы: unsupported feature, различие defaults, ошибка
собственного cascade/layout или реальный browser bug.

Практический порядок:

1. воспроизвести проблему в минимальном example;
2. проверить computed styles и layout в DevTools;
3. сверить поддержку конкретного property/value/selector;
4. понять, можно ли дать рабочий baseline без новой возможности;
5. добавить enhancement через normal cascade или `@supports`;
6. только для подтвержденного engine bug использовать локальный документированный workaround.

CSS уже умеет graceful fallback через invalid-at-parse-time declarations:

```css
.card {
    width: 100%;
    width: min(100%, 40rem);
}
```

Browser, который не понимает второе value, игнорирует declaration и сохраняет первое.

Когда enhancement состоит из группы связанных rules, подходит feature query:

```css
.layout {
    display: block;
}

@supports (display: grid) {
    .layout {
        display: grid;
        grid-template-columns: 16rem 1fr;
    }
}
```

`@supports` проверяет, принимает ли implementation запрошенную syntax/property-value (а в modern syntax может проверять
selector support), но это не доказательство отсутствия behavioral bugs. Поэтому feature detection не отменяет testing.

User-agent sniffing и browser-specific selectors/hacks хрупки: version string меняется, workaround переживает исходный
bug и начинает ломать будущие engines. Если без него нельзя, scope должен быть минимальным, с comment/link на bug и
условием удаления.

Также vendor prefixes лучше получать из toolchain/browser-support policy, а не писать вручную по памяти.

На интервью: **progressive enhancement и feature detection — default strategy; browser sniffing допустим только как
последний локальный workaround для подтвержденного engine bug**.

</td></tr></table>

</details>

<details>
<summary>Что такое feature-constrained browser?</summary><br>
<table><tr><td>

**Короткий ответ**

Это не стандартный CSS-термин. Обычно так называют browser/WebView с ограниченной поддержкой нужных platform features.
Базовый UI должен оставаться рабочим, а новые возможности добавляются через progressive enhancement и feature detection.
Слабое устройство само по себе — performance constraint, а не feature support.

**Полный ответ**

`feature-constrained browser` — не формальный термин CSS specification. В практическом разговоре так можно назвать
browser/WebView, который не поддерживает часть возможностей, на которые рассчитывает современный application.

Причины могут быть разными:

- старый engine в корпоративной среде;
- embedded WebView, обновляемый отдельно от system browser;
- kiosk/TV/in-app browser с ограниченным engine;
- target environment, где конкретное CSS/API feature отключено или еще не реализовано.

Важно отделять **feature support** от **device performance**. Слабый CPU или режим энергосбережения может сделать
animations дорогими, но сам по себе не означает, что browser «не поддерживает CSS Grid». Это уже performance constraint,
а не feature constraint.

Рабочая стратегия — baseline first:

```css
.toolbar {
    display: flex;
    flex-wrap: wrap;
}

@supports (container-type: inline-size) {
    .card-list {
        container-type: inline-size;
    }
}
```

Baseline должен сохранять content и основные действия. Новая feature добавляет удобство/layout enhancement, когда
environment ее понимает.

Но `@supports` нужен не всегда. CSS parsing уже игнорирует unsupported declarations, поэтому простой ordered fallback
часто дешевле:

```css
.title {
    color: #663399;
    color: oklch(50% 0.2 300);
}
```

Для product decision нужна явная browser support policy: какие environments поддерживаются, насколько деградация
допустима и какие сценарии обязательно тестируются. Иначе команда либо тащит бесконечные polyfills/hacks, либо случайно
ломает реальные user environments.

На интервью: **это скорее архитектурная категория environment constraints, а не специальный тип браузера; решение —
capability-based progressive enhancement и заранее определенный support contract**.

</td></tr></table>

</details>

<details>
<summary>Какие плюсы и минусы у CSS preprocessors?</summary><br>
<table><tr><td>

**Короткий ответ**

Sass/Less дают nesting, mixins, functions, modules и удобства для дизайн-систем. Минусы: дополнительная сборка, риск
глубокой вложенности, абстракций поверх CSS и расхождения с runtime-возможностями браузера. Многие задачи сегодня
закрывают native CSS custom properties, nesting, cascade layers и modern selectors.

**Полный ответ**

CSS preprocessor принимает source вроде Sass/Less и **до браузера** компилирует его в обычный CSS. Поэтому его
возможности делятся на две группы: удобный authoring syntax и compile-time programming.

Например, Sass может дать variables, mixins, functions, loops и modules:

```scss
$space: 8px;

@mixin focus-ring {
    outline: 2px solid currentColor;
    outline-offset: 2px;
}

.button {
    padding: $space $space * 2;

    &:focus-visible {
        @include focus-ring;
    }
}
```

После build browser видит только сгенерированный CSS. Sass variable `$space` уже не существует в runtime, поэтому
JavaScript, cascade или media query не могут изменить ее значение после загрузки страницы.

Это важное отличие от CSS custom properties:

```css
:root {
    --space: 0.5rem;
}

.card {
    padding: var(--space);
}
```

`--space` остается частью CSSOM, участвует в cascade/inheritance и может меняться в runtime. Поэтому Sass variables и
custom properties решают пересекающиеся, но не одинаковые задачи.

Плюсы preprocessors:

- compile-time functions/mixins помогают генерировать повторяющиеся patterns;
- modules позволяют организовать большую style codebase;
- зрелые ecosystems дают utilities для color/math и design-token generation;
- legacy projects могут иметь большой объем готовых Sass/Less abstractions.

Минусы:

- дополнительная build dependency и время compilation;
- source map/debugging сложнее прямого CSS;
- легко создать слишком глубокую nesting и огромный generated output;
- compile-time abstractions иногда скрывают реальную cascade/specificity;
- часть старых причин использовать preprocessor теперь закрывает native CSS.

Например, browser уже поддерживает CSS nesting:

```css
.card {
    padding: 1rem;

    & > .title {
        font-weight: 600;
    }
}
```

Но native nesting **не является Sass один-в-один**. Например, Sass-паттерн `&__title` конкатенирует selector name, а CSS
nesting так делать не умеет. Поэтому миграция с Sass не всегда сводится к удалению build step.

Современный выбор обычно такой: если проекту нужны в основном variables, nesting и cascade organization, стоит сначала
проверить native CSS custom properties, nesting и `@layer`. Если реально нужны compile-time loops, reusable functions
или существующая Sass ecosystem, preprocessor по-прежнему оправдан.

На интервью: **preprocessor — compile-time layer над CSS. Он полезен там, где нужна генерация/абстракция до browser, но
runtime theming и cascade лучше решать native CSS primitives**.

</td></tr></table>

</details>

<details>
<summary>Зачем нужны CSS postprocessors?</summary><br>
<table><tr><td>

**Короткий ответ**

CSS postprocessors обрабатывают уже написанный CSS: добавляют vendor prefixes, оптимизируют output, раскрывают
современный синтаксис или проверяют правила. Типичный пример — PostCSS с Autoprefixer. Это снижает ручную работу, но
должно опираться на реальную browser support policy, а не на настройки на всякий случай.

**Полный ответ**

CSS postprocessor работает с CSS как с входными данными и преобразует его в build pipeline. На практике чаще всего речь
идет об инструментах на базе PostCSS, которые разбирают CSS в AST и запускают plugins.

Классический пример — Autoprefixer:

```css
.example {
    user-select: none;
}
```

В зависимости от target browsers pipeline может добавить только реально необходимые vendor-prefixed declarations. Важно,
что решение принимается по browser support policy, обычно через Browserslist, а не по памяти разработчика.

Другие типичные задачи postprocessing:

- преобразование части нового CSS syntax для выбранных targets;
- minification и объединение безопасных rules;
- удаление comments/dead artifacts;
- linting или custom AST checks;
- нормализация output сторонних generators.

Например, `postcss-preset-env` может позволить писать часть современного CSS и преобразовать ее в форму, понятную target
browsers. Но такое преобразование не означает, что **любую** новую browser feature можно polyfill-ить
CSS-трансформацией. Если feature зависит от runtime layout algorithm или platform API, build tool может быть бессилен.

Postprocessor также не должен превращаться в безусловный набор «всех prefix на свете»:

```css
/* плохо поддерживать вручную */
-webkit-something: value;
-moz-something: value;
something: value;
```

Ручные prefixes устаревают вместе с browser matrix. Лучше иметь единую target policy и воспроизводимый pipeline.

Trade-offs тоже есть:

- больше plugins — больше complexity и update surface;
- transform может изменить semantics нового syntax или затруднить debugging;
- minifier должен сохранять observable behavior;
- source maps нужны, чтобы DevTools указывал на исходный source, а не только generated CSS.

Термин «postprocessor» исторический: современный PostCSS pipeline может стоять на разных этапах build и работать не
только «после всего CSS». Важнее понимать функцию — **AST transformation готового CSS syntax**.

На интервью: **postprocessing автоматизирует compatibility/optimization policy; Autoprefixer должен следовать target
browsers, а не заменять понимание browser support**.

</td></tr></table>

</details>

<details>
<summary>Как подключать нестандартные шрифты?</summary><br>
<table><tr><td>

**Короткий ответ**

Шрифты подключают через @font-face, задают font-family, src, font-weight, font-style и font-display. Используют WOFF2,
preload только для критичных начертаний и fallback stack с похожими метриками, чтобы снизить CLS. Слишком много
начертаний ухудшает LCP и first render.

**Полный ответ**

Web font обычно объявляют через `@font-face`, после чего используют его обычным `font-family`.

Минимальный пример:

```css
@font-face {
    font-family: 'Product Sans';
    src: url('/fonts/product-sans-regular.woff2') format('woff2');
    font-weight: 400;
    font-style: normal;
    font-display: swap;
}

body {
    font-family: 'Product Sans', system-ui, sans-serif;
}
```

Для web обычно предпочитают WOFF2: он сжат специально для доставки fonts. Каждое реально используемое начертание должно
быть корректно описано через `font-weight`/`font-style`, иначе browser может синтезировать bold/italic или загрузить не
тот face.

Variable font способен покрыть диапазон weights одним resource:

```css
@font-face {
    font-family: 'Product Sans Variable';
    src: url('/fonts/product-sans.woff2') format('woff2');
    font-weight: 100 900;
    font-style: normal;
    font-display: swap;
}
```

Но variable file не автоматически меньше любого набора static fonts: нужно сравнивать реальные assets/subsets.

`font-display` задает стратегию между invisible text, fallback font и поздней заменой. Часто выбирают `swap`, `fallback`
или `optional` в зависимости от важности brand font и допустимого layout shift.

Для performance важны не только CSS declarations:

- preload нужен только для действительно critical font resource, который понадобится на первом render;
- URL в preload должен совпадать с URL в `@font-face`;
- cross-origin правила должны быть настроены корректно;
- subset/`unicode-range` может не загружать glyphs, которые странице не нужны;
- не стоит загружать пять weights, если интерфейс использует два.

Web font способен вызвать layout shift, если fallback сильно отличается по metrics. Помимо выбора похожего system
fallback, CSS Fonts дает descriptors вроде `size-adjust`, `ascent-override`, `descent-override` и `line-gap-override`,
которыми можно приблизить fallback metrics к web font. Их поддержку нужно учитывать в target browsers.

```css
@font-face {
    font-family: 'Product Fallback';
    src: local('Arial');
    size-adjust: 102%;
}
```

Preload не нужно использовать «на всякий случай»: каждый preload конкурирует за network priority с CSS, images и другими
critical resources.

На интервью: **правильное подключение font — это не только `@font-face`: нужно описать faces, выбрать loading strategy,
минимизировать bytes и контролировать fallback metrics/CLS**.

</td></tr></table>

</details>

<details>
<summary>Что такое FOUT и FOIT?</summary><br>
<table><tr><td>

**Короткий ответ**

FOUT означает, что браузер сначала показывает fallback font, а потом заменяет его на custom font. FOIT означает, что
текст временно невидим, пока custom font не загрузится. Обычно этим управляют через font-display, preload только
критичных fonts, subset и fallback с близкими метриками.

**Полный ответ**

FOUT и FOIT описывают, что пользователь видит, пока downloadable web font еще не готов.

**FOIT — Flash of Invisible Text**: browser некоторое время скрывает glyphs, ожидая web font. Текст занимает место через
invisible fallback, но визуально пользователь его не видит.

**FOUT — Flash of Unstyled Text**: browser сразу показывает fallback font, а после загрузки заменяет его web font.
Контент доступен раньше, но при заметно разных metrics возможен layout shift.

Этим поведением управляет `font-display` внутри `@font-face`:

```css
@font-face {
    font-family: 'Brand';
    src: url('/brand.woff2') format('woff2');
    font-display: swap;
}
```

У font loading есть block period, swap period и затем failure behavior. Конкретная продолжительность зависит от user
agent, поэтому не стоит заучивать одно универсальное число миллисекунд.

Основные стратегии:

- `block` допускает короткий период invisible text, затем длительный swap period;
- `swap` почти сразу показывает fallback и разрешает заменить его позже;
- `fallback` дает небольшой шанс font загрузиться быстро, но ограничивает поздний swap;
- `optional` минимизирует блокировку и может оставить fallback до следующей navigation/session, если font не пришел
  достаточно быстро;
- `auto` оставляет стратегию browser.

`swap` часто улучшает perceived availability текста, но не гарантирует лучший UX автоматически. Если brand font сильно
шире fallback, поздняя замена может двигать строки и элементы.

Для снижения проблемы комбинируют:

- небольшой WOFF2/subset;
- preload только critical face;
- хороший fallback stack;
- metric matching через `size-adjust` и font metric overrides там, где это подходит support policy;
- отказ от ненужных weights/styles.

FOIT/FOUT — не отдельные CSS bugs, а trade-off между **скоростью появления текста, визуальной стабильностью и brand
typography**.

На интервью: **`font-display` управляет timeline загрузки; FOUT показывает fallback раньше, FOIT временно скрывает text,
а оптимизация должна учитывать и readability, и CLS**.

</td></tr></table>

</details>

<details>
<summary>Что такое pseudo-element?</summary><br>
<table><tr><td>

**Короткий ответ**

Pseudo-element создает стилизуемую часть элемента, которой нет как отдельного DOM-узла: ::before, ::after, ::marker,
::placeholder, ::selection. Его используют для декоративного контента, markers и визуальных деталей. Смысловой текст
лучше хранить в HTML, чтобы он был доступен assistive technologies и копированию.

**Полный ответ**

Pseudo-element позволяет выбрать и стилизовать **часть/абстрактный элемент render tree**, которой не обязательно
соответствует отдельный DOM node.

Синтаксис использует двойное двоеточие:

```css
selector::pseudo-element {
    /* declarations */
}
```

Примеры решают разные задачи:

```css
li::marker {
    color: tomato;
}

input::placeholder {
    color: gray;
}

p::first-line {
    font-weight: 600;
}
```

`::marker` адресует marker list item, `::placeholder` — placeholder form control, `::first-line` — первую formatted
line. Это показывает, почему pseudo-element нельзя сводить только к «виртуальному `div`».

`::before` и `::after` создают generated boxes, когда `content` приводит к их генерации:

```css
.external-link::after {
    content: ' ↗';
}
```

Но meaningful content лучше не хранить только в CSS. Generated content может по-разному попадать в accessibility tree,
не всегда удобно копируется и исчезает вместе со styles. Для обязательной подписи/инструкции правильнее HTML.

Pseudo-element также не является обычным DOM `Element`:

```js
document.querySelector('.external-link::after'); // не возвращает pseudo-element
```

Его existence и допустимые properties определяются конкретной CSS specification. Например, набор свойств для
`::first-line` ограничен сильнее, чем для обычного element.

Ранние pseudo-elements исторически поддерживали syntax с одним colon (`:before`), но современная запись — `::before`,
чтобы визуально отличать pseudo-elements от pseudo-classes.

На интервью: **pseudo-element адресует часть formatting/render structure без отдельного DOM node; `::before`/`::after` —
только два частных примера**.

</td></tr></table>

</details>

<details>
<summary>Что такое pseudo-class?</summary><br>
<table><tr><td>

**Короткий ответ**

Pseudo-class выбирает элемент по состоянию или отношению: :hover, :focus-visible, :checked, :disabled, :first-child,
:has(). Она не создает новый box, а уточняет selector. Для accessibility особенно важны :focus-visible, disabled states
и состояния form controls.

**Полный ответ**

Pseudo-class добавляет к selector условие, которое определяется state, structure или relation элемента, а не отдельным
class attribute в markup.

Примеры state:

```css
button:hover {
}
button:focus-visible {
}
input:checked {
}
input:disabled {
}
```

Structural pseudo-classes описывают положение среди siblings:

```css
li:first-child {
}
li:nth-child(odd) {
}
```

Functional pseudo-classes могут выражать более сложные relations:

```css
.card:has(> img) {
}
:is(h1, h2, h3) > a {
}
button:not(:disabled) {
}
```

В отличие от pseudo-element, pseudo-class **не создает и не адресует отдельную часть render tree** — она уточняет, когда
сам element совпадает с selector.

Важно помнить specificity. Большинство pseudo-classes дают вес class selector. Но есть специальные rules:

- `:where(...)` всегда имеет нулевую specificity;
- `:is(...)`, `:not(...)` и `:has(...)` сами не добавляют обычный class-weight — итоговый вклад определяется наиболее
  специфичным selector из их аргументов.

Например:

```css
:where(.dialog, .popover) button {
    font: inherit;
}
```

удобен для low-specificity base rules, которые потом легко переопределять.

Accessibility edge case: `:hover` нельзя считать единственным способом открыть важное управление, потому что
touch/keyboard users могут не иметь hover. Для keyboard focus обычно нужен `:focus-visible`/`:focus-within` или явное
application state.

На интервью: **pseudo-class выбирает существующий element по состоянию/структуре/отношению; pseudo-element выбирает
часть formatting/render structure**.

</td></tr></table>

</details>

<details>
<summary>Чем <code>nth-child()</code> отличается от <code>nth-of-type()</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

:nth-child() считает элемент среди всех siblings, а :nth-of-type() — только среди siblings того же tag name. Например,
p:nth-child(2) выберет p, только если он второй child вообще, а p:nth-of-type(2) выберет второй p. Разница важна, когда
структура содержит смешанные элементы.

**Полный ответ**

Обе pseudo-classes используют формулу `An+B`, но считают разные наборы siblings.

`p:nth-child(2)` означает: **element должен быть `p` и одновременно вторым child среди всех element siblings**.

```html
<section>
    <h2>Title</h2>
    <p>First paragraph</p>
    <p>Second paragraph</p>
</section>
```

```css
p:nth-child(2) {
    color: red;
}
```

Выберет `First paragraph`, потому что этот `p` — второй child вообще.

`p:nth-of-type(2)` сначала рассматривает siblings с тем же type selector `p` и выбирает второй из них:

```css
p:nth-of-type(2) {
    color: blue;
}
```

Здесь будет выбран `Second paragraph`.

Поэтому эти selectors легко перепутать, если между одинаковыми tags добавляется другой element: `:nth-child()` реагирует
на общую sibling structure, `:nth-of-type()` — на позицию среди того же element type.

У современного `:nth-child()` есть дополнительная форма `of <selector-list>`:

```css
tr:nth-child(even of :not([hidden])) {
    background: var(--stripe);
}
```

Она сначала фильтрует siblings по selector list, а затем применяет `An+B`. Это полезно для zebra striping, когда часть
rows скрыта: counting идет только по видимому subset.

Это не делает `:nth-of-type()` ненужным. `:nth-of-type()` лаконично выражает именно counting одного tag type;
`:nth-child(... of S)` умеет считать произвольный filtered set, например `.item:not(.disabled)`.

При динамическом DOM position пересчитывается автоматически, поэтому selector может начать matching другой element после
insert/remove sibling. Если выбор должен отражать business identity, positional pseudo-class не заменяет semantic
class/data attribute.

На интервью: **`nth-child` считает общий или явно отфильтрованный sibling set, `nth-of-type` — siblings того же element
type; сначала определите, какой набор вы вообще хотите нумеровать**.

</td></tr></table>

</details>

<details>
<summary>Чем responsive layout отличается от mobile-first strategy?</summary><br>
<table><tr><td>

**Короткий ответ**

Responsive layout — результат: интерфейс адаптируется к доступному пространству и возможностям среды. Mobile-first —
стратегия authoring, где базовый layout рассчитан на узкое пространство, а более широкие варианты добавляются через
`min-width`/range media queries. Mobile-first не обязателен для responsive UI и сам по себе не гарантирует performance.

**Полный ответ**

**Responsive design** и **mobile-first** отвечают на разные вопросы.

Responsive layout описывает **поведение интерфейса**: content и controls должны оставаться удобными при разных размерах
container/viewport, zoom, orientation и input capabilities.

Например, layout может плавно менять количество колонок без привязки к конкретным device names:

```css
.cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(16rem, 100%), 1fr));
    gap: 1rem;
}
```

А когда нужен явный structural breakpoint, можно использовать media query:

```css
.page {
    display: block;
}

@media (width >= 48rem) {
    .page {
        display: grid;
        grid-template-columns: 16rem minmax(0, 1fr);
    }
}
```

Это **mobile-first authoring**: narrow layout является baseline, а правило для большего пространства добавляет новое
состояние.

Desktop-first тоже может быть responsive:

```css
.page {
    display: grid;
    grid-template-columns: 16rem minmax(0, 1fr);
}

@media (width < 48rem) {
    .page {
        display: block;
    }
}
```

Поэтому mobile-first — не требование responsive design, а способ организовать cascade.

Breakpoints лучше выбирать там, где **ломается content**, а не по каталогам «phone/tablet/desktop». Устройства меняются,
окна desktop browser могут быть узкими, а component может находиться в sidebar. Для component-level adaptation часто
лучше подходят container queries, потому что они реагируют на доступное пространство component, а не всего viewport.

Responsive design также не ограничивается width. Media features позволяют учитывать, например, `hover`, `pointer`,
`prefers-reduced-motion`, contrast/color preferences и другие возможности среды.

Важный trade-off: mobile-first **не означает автоматически более быстрый mobile page**. Browser все равно загружает
stylesheet, а network/images/JavaScript и rendering cost зависят от отдельной performance architecture. Его реальное
преимущество — удобный baseline и часто более простой progressive cascade, если продукт действительно проектируется от
минимально доступного пространства.

На интервью: **responsive — свойство результата, mobile-first — стратегия написания CSS; выбирайте breakpoints по
content constraints и не выдавайте mobile-first за performance optimization сам по себе**.

</td></tr></table>

</details>

<details>
<summary>Что такое fixed, fluid и responsive layout?</summary><br>
<table><tr><td>

**Короткий ответ**

Fixed layout опирается на жесткие размеры/constraints, fluid использует доступное пространство через flexible units, а
responsive меняет layout при изменении условий. На практике чаще используют hybrid: fluid sizing внутри `min`/`max`
constraints плюс media/container queries там, где действительно меняется структура.

**Полный ответ**

Эти термины описывают разные способы связывать layout с доступным пространством.

**Fixed layout** задает размеры, которые почти не зависят от viewport:

```css
.page {
    inline-size: 60rem;
}
```

Такой layout предсказуем, но на viewport уже `60rem` появится overflow или потребуется отдельная adaptation logic.
«Fixed» не обязательно означает только `px`: суть в жестком constraint, а не конкретной CSS unit.

**Fluid layout** использует flexible sizing:

```css
.page {
    inline-size: 100%;
}

.sidebar {
    inline-size: 30%;
}
```

Современный fluid CSS обычно богаче простых percentages:

```css
.page {
    inline-size: min(100% - 2rem, 75rem);
    margin-inline: auto;
}

.title {
    font-size: clamp(1.5rem, 1rem + 2vw, 3rem);
}
```

`min()`, `max()`, `clamp()`, `fr`, `minmax()` и intrinsic sizing позволяют layout плавно адаптироваться без большого
числа breakpoints.

**Responsive layout** меняет presentation в ответ на conditions:

```css
.layout {
    display: grid;
    grid-template-columns: 1fr;
}

@media (width >= 60rem) {
    .layout {
        grid-template-columns: 18rem minmax(0, 1fr);
    }
}
```

Для reusable component условием может быть container, а не viewport:

```css
.card-list {
    container-type: inline-size;
}

@container (width >= 40rem) {
    .card {
        grid-template-columns: 12rem 1fr;
    }
}
```

В production эти подходы обычно смешиваются: wrapper имеет fluid width с `max-inline-size`, typography использует
`clamp()`, Grid/Flexbox распределяют свободное пространство, а media/container query применяется только в точке, где
нужна **структурная** перестройка.

Нежелательный pattern — десятки breakpoints только потому, что существует много device resolutions. Это привязывает CSS
к каталогу устройств вместо реальных constraints интерфейса.

На интервью: **fixed = жесткие constraints, fluid = плавное использование доступного пространства, responsive = смена
layout state по conditions; современный UI обычно hybrid**.

</td></tr></table>

</details>

<details>
<summary>Чем <code>display: block</code>, <code>inline</code>, <code>inline-block</code>, <code>flex</code>, <code>grid</code> отличаются друг от друга?</summary><br>
<table><tr><td>

**Короткий ответ**

`display` определяет и внешнюю роль box в layout родителя, и внутренний formatting context для children. `block` —
block-level flow box, `inline` — inline flow, `inline-block` — inline-level `flow-root`, `flex` — block-level flex
container, `grid` — block-level grid container.

**Полный ответ**

Полезнее понимать `display` не как список несвязанных keywords, а как комбинацию **outer** и **inner display type**.

- outer type отвечает, как principal box участвует в layout родителя;
- inner type определяет formatting context для descendants.

CSS Display описывает common значения так:

| Короткая запись | Концептуально      | Что происходит                                           |
| --------------- | ------------------ | -------------------------------------------------------- |
| `block`         | `block flow`       | block-level box, children используют normal flow         |
| `inline`        | `inline flow`      | inline box внутри line boxes родителя                    |
| `inline-block`  | `inline flow-root` | atomic inline-level box с собственным formatting context |
| `flex`          | `block flex`       | block-level flex container                               |
| `grid`          | `block grid`       | block-level grid container                               |

`block` в обычном horizontal writing mode с `inline-size: auto` часто растягивается на доступную ширину, но фраза «block
всегда занимает всю строку» — упрощение. Его реальная роль — block-level participation в flow layout.

```css
.block {
    display: block;
}
```

Non-replaced `inline` участвует в inline formatting context и может разбиваться по строкам. Обычные `width`/`height` не
задают ему box size так же, как block box:

```css
.label {
    display: inline;
}
```

`inline-block` остается единым atomic inline-level box рядом с текстом, но внутри создает `flow-root`, поэтому ему
удобно задавать dimensions/padding:

```css
.badge {
    display: inline-block;
    inline-size: 6rem;
}
```

`flex` и `grid` отличаются прежде всего **inner layout model**:

```css
.toolbar {
    display: flex;
}

.dashboard {
    display: grid;
}
```

Flex formatting context оптимизирован под распределение items преимущественно по одной main axis с cross-axis alignment.
Grid моделирует tracks по двум осям и relationships rows/columns.

Если container должен сам быть inline-level, существуют `inline-flex` и `inline-grid`: меняется outer participation, но
внутри остается flex/grid formatting context.

`display` не меняет semantic meaning HTML element. Например, `nav { display: grid }` остается navigation landmark;
layout и document semantics — разные уровни.

На интервью: **`display` задает outer participation + inner formatting context; поэтому `inline-block` — не просто
«inline, которому разрешили width», а `inline flow-root`, а `flex/grid` меняют layout model children**.

</td></tr></table>

</details>

<details>
<summary>Как визуально скрыть элемент, но оставить его доступным для screen reader?</summary><br>
<table><tr><td>

**Короткий ответ**

Используют visually-hidden pattern: элемент остается в DOM/accessibility tree, но его visual box сводят к 1px и
clipping. `display: none`, `visibility: hidden`, `hidden` и `aria-hidden="true"` не подходят, если content должен
читаться assistive technology. Focusable skip-link должен становиться видимым при focus.

**Полный ответ**

Если content нужен assistive technology, но не должен занимать visual space, используют специальный visually-hidden
utility, а не `display: none`.

Один из patterns, приведенных WAI:

```css
.visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(1px, 1px, 1px, 1px);
    clip-path: inset(100%);
    white-space: nowrap;
}
```

Так element остается в document/accessibility tree, но visual box становится практически незаметным и не влияет на
обычный layout.

Важно не подменять эту задачу другими способами скрытия:

```css
.hidden {
    display: none;
}
```

`display: none` убирает subtree из box tree и в обычном случае из accessibility presentation. Аналогично
`visibility: hidden` не является screen-reader-only pattern. `aria-hidden="true"` прямо сообщает accessibility API, что
content нужно скрыть от assistive technology — это противоположная задача.

`opacity: 0` тоже плохая generic замена: element продолжает занимать место, а interactive control может остаться
невидимо focusable/clickable.

Особый случай — skip link. Keyboard user должен **увидеть** control, когда тот получает focus:

```css
.skip-link:not(:focus) {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(100%);
    white-space: nowrap;
}

.skip-link:focus {
    position: fixed;
    inset: 1rem auto auto 1rem;
}
```

WAI отдельно отмечает, что скрытый skip link допустим, если при keyboard focus он становится хорошо видимым.

Не стоит превращать visually-hidden в способ дублировать весь visual UI для screen readers. Semantic HTML, корректные
labels и accessible names обычно лучше отдельного параллельного текста.

На интервью: **screen-reader-only pattern визуально clips content, но сохраняет его для AT; interactive hidden content
требует отдельного focus behavior, а `display:none`/`aria-hidden` решают обратную задачу**.

</td></tr></table>

</details>

<details>
<summary>Какие media types кроме <code>screen</code> существуют?</summary><br>
<table><tr><td>

**Короткий ответ**

В Media Queries Level 4 актуальны `all`, `print` и `screen`. Старые `speech`, `handheld`, `tv`, `projection`, `tty`,
`braille`, `embossed`, `aural` deprecated: authors не должны их использовать, а user agents должны заставлять их match
nothing. Обычно важнее media features, чем media types.

**Полный ответ**

Современная Media Queries specification оставляет всего три media types:

- `all` — все устройства/среды;
- `print` — печать и Print Preview;
- `screen` — все устройства, которые не относятся к `print`.

Например, print stylesheet может убрать application chrome и настроить документ для бумаги:

```css
@media print {
    nav,
    .toolbar {
        display: none;
    }

    a[href]::after {
        content: ' (' attr(href) ')';
    }
}
```

`all` обычно писать не нужно: query без media type уже применяется ко всем media types, если его conditions true.

```css
@media (width >= 60rem) {
    /* effectively all + width condition */
}
```

Исторически существовали `tty`, `tv`, `projection`, `handheld`, `braille`, `embossed`, `aural`, `speech`. В Media
Queries Level 4 они **deprecated**. Specification требует, чтобы user agents распознавали их как valid media types, но
они должны match nothing. Поэтому совет «используйте `speech` для screen reader» сегодня неверен.

Почему старые categories ушли: device category слишком грубо описывает capabilities. Phone может иметь high-resolution
screen, mouse/keyboard и print support; desktop window может быть узким. Поэтому modern CSS чаще спрашивает конкретную
feature:

```css
@media (hover: hover) and (pointer: fine) {
    .menu-item:hover {
        text-decoration: underline;
    }
}

@media (prefers-reduced-motion: reduce) {
    * {
        scroll-behavior: auto;
    }
}
```

Media features отвечают на реальное условие лучше, чем попытка угадать тип устройства.

На интервью: **сейчас media types — `all`, `print`, `screen`; остальные исторические types deprecated и match nothing, а
device capabilities выражают media features**.

</td></tr></table>

</details>

<details>
<summary>Что такое retina graphics и какие техники использовать?</summary><br>
<table><tr><td>

**Короткий ответ**

Retina — marketing term для high-density displays. В web важно не название устройства, а effective pixel density. Для
растровых `<img>` используют `srcset`: `x` descriptors при фиксированном rendered size или `w` + `sizes`, когда размер
зависит от layout. Для vector graphics обычно подходит SVG; background images могут использовать `image-set()`.

**Полный ответ**

«Retina» — брендовый/исторический термин. Для web-разработки полезнее говорить о **high-density display** и соотношении
CSS pixels с device pixels.

Одна и та же картинка, растянутая на `200 × 100` CSS pixels, на high-density screen может потребовать resource с большей
intrinsic resolution, чтобы не выглядеть размытой.

Если rendered size известен, `srcset` с density descriptors описывает варианты одного изображения:

```html
<img
    alt="Профиль пользователя"
    height="200"
    src="avatar-200.jpg"
    srcset="avatar-200.jpg 1x, avatar-400.jpg 2x"
    width="200"
/>
```

User agent выбирает candidate не только по nominal screen density: HTML specification позволяет учитывать pixel density,
zoom и другие факторы, включая network conditions.

Если rendered width зависит от responsive layout, обычно правильнее `w` descriptors + `sizes`:

```html
<img
    alt="Городская площадь"
    height="900"
    sizes="(width < 40rem) 100vw, 50vw"
    src="photo-640.jpg"
    srcset="photo-480.jpg 480w, photo-960.jpg 960w, photo-1440.jpg 1440w"
    width="1440"
/>
```

Browser знает candidate intrinsic widths и ожидаемый rendered size, вычисляет effective density и сам выбирает resource.
Это лучше, чем JavaScript-проверка `devicePixelRatio` и ручная замена `src`: browser может начать image preload еще до
выполнения script.

Для SVG отдельный 2x asset обычно не нужен: vector geometry масштабируется без потери четкости. SVG хорошо подходит для
icons, logos и diagram-like graphics, но фотографию не следует превращать в SVG только ради density.

Для CSS background можно использовать `image-set()`:

```css
.hero {
    background-image: image-set(url('/hero.webp') 1x, url('/hero@2x.webp') 2x);
}
```

Не нужно всегда отправлять самый большой raster «на всякий случай»: high-resolution image увеличивает transfer/decode
cost. Responsive images позволяют browser выбрать достаточный, а не максимальный resource.

Также стоит задавать intrinsic `width`/`height` для `<img>`, чтобы browser мог зарезервировать aspect-ratio space до
загрузки и уменьшить layout shift.

На интервью: **retina-specific CSS почти не нужен; решайте задачу density через declarative responsive images,
используйте SVG для vector content и не заставляйте high-DPR devices всегда скачивать максимальный raster**.

</td></tr></table>

</details>

### Практика по CSS

- [Примеры Flexbox](/examples/css/flexbox/index.html)
- [Примеры CSS Grid](/examples/css/grid/index.html)

### CSS Flexbox

Практический пример: [`examples/css/flexbox`](/examples/css/flexbox/index.html)

<details>
<summary id="flexbox-what">Что такое Flexbox?</summary><br>
<table><tr><td>

**Короткий ответ**

Flexbox — одномерная layout model для распределения и выравнивания flex items вдоль main axis с управлением cross-axis
alignment. `display: flex` делает in-flow children flex items; их размеры могут расти, сжиматься и учитывать доступное
пространство.

**Полный ответ**

Flexbox — отдельная CSS layout model, оптимизированная под интерфейсные раскладки. Элемент с `display: flex` становится
flex container, а его in-flow children — flex items.

Главная идея: container раскладывает items вдоль **main axis**, а затем позволяет управлять:

- направлением этой оси через `flex-direction`;
- переносом на несколько flex lines через `flex-wrap`;
- распределением свободного места через flex sizing;
- выравниванием по main/cross axis;
- расстояниями через `gap`.

```css
.toolbar {
    display: flex;
    align-items: center;
    gap: 0.75rem;
}
```

Flexbox называют **одномерной** моделью не потому, что он всегда рисует одну физическую строку. `flex-wrap` может
создать несколько flex lines, но sizing и распределение элементов выполняются по каждой line отдельно. Между строками
нет общей системы tracks, как в Grid.

Например, карточка может сама быть column flex container:

```css
.card {
    display: flex;
    flex-direction: column;
}
```

а ее footer можно прижать вниз через auto margin. Это типичный пример того, что Flexbox хорошо решает component-level
layout, а не только горизонтальные menus.

Еще один важный момент: физические направления зависят от `writing-mode` и `direction`. `row` следует inline axis,
поэтому фраза «Flexbox — это горизонтальная раскладка» слишком упрощает модель.

На интервью: **Flexbox — одномерная модель, где container управляет main/cross axes, flexing и alignment своих items;
для независимых двухмерных tracks обычно лучше Grid**.

Практика: [`Flexbox: оси и выравнивание`](/examples/css/flexbox/example1/index.html)

</td></tr></table>

</details>

<details>
<summary id="flexbox-tasks">Какие задачи решает Flexbox?</summary><br>
<table><tr><td>

**Короткий ответ**

Flexbox лучше всего подходит для одномерных component layouts: toolbar, navigation, button group, sidebar/content,
вертикальной карточки и распределения свободного места. Если нужны согласованные строки и колонки одновременно, обычно
лучше Grid.

**Полный ответ**

Flexbox особенно удобен, когда главная задача формулируется как **«расположить набор элементов вдоль одной оси и
правильно распределить свободное место»**.

Типичные сценарии:

- toolbar или navigation row;
- группа кнопок с выравниванием;
- avatar + text + actions;
- sidebar + flexible content;
- вертикальная карточка, где footer должен уйти вниз;
- равномерное распределение items;
- переносимый список tags/chips.

Например, header с гибким центральным блоком:

```css
.header {
    display: flex;
    align-items: center;
    gap: 1rem;
}

.header__title {
    flex: 1 1 auto;
    min-width: 0;
}
```

Flexbox полезен не только для визуального выравнивания. Его sizing algorithm умеет распределять **positive free space**
и **negative free space**, поэтому элементы могут расти и сжиматься относительно своей flex base size.

Но есть граница применения. Если элементы должны согласованно стоять по строкам **и** колонкам, например dashboard
matrix или таблицеподобный layout, Flexbox часто приводит к ручным widths и синхронизации между отдельными lines. Для
этого Grid обычно выражает намерение лучше.

Еще один anti-pattern — применять Flexbox только ради `display: flex` на каждом wrapper. Layout model стоит выбирать по
задаче: обычный document flow, Flexbox и Grid имеют разные algorithms и semantics размещения.

На интервью: **Flexbox выбирают для one-dimensional distribution/alignment; если появляется необходимость
синхронизировать обе оси, это сигнал проверить Grid**.

Практика: [`Flexbox: оси и выравнивание`](/examples/css/flexbox/example1/index.html)

</td></tr></table>

</details>

<details>
<summary id="flexbox-axes">Что такое main axis и cross axis?</summary><br>
<table><tr><td>

**Короткий ответ**

Main axis — основная ось размещения flex items, cross axis ей перпендикулярна. Их физическое направление зависит от
`flex-direction`, `writing-mode` и `direction`: `row` следует inline axis, `column` — block axis.

**Полный ответ**

Flexbox использует flow-relative термины вместо жестких «horizontal/vertical».

**Main axis** — ось, вдоль которой раскладываются flex items. **Cross axis** ей перпендикулярна.

```css
.container {
    display: flex;
    flex-direction: row;
}
```

Для обычного horizontal writing mode `row` визуально идет слева направо при `direction: ltr`, поэтому main axis кажется
горизонтальной. Но формально `row` следует **inline axis**, а `column` — **block axis**.

Из-за этого нужно учитывать writing direction:

```css
.rtl-toolbar {
    direction: rtl;
    display: flex;
    flex-direction: row;
}
```

Здесь main-start находится с другой физической стороны, хотя `flex-direction` по-прежнему `row`.

Связь properties с axes:

- `justify-content` работает вдоль main axis;
- `align-items` / `align-self` — вдоль cross axis;
- `align-content` распределяет flex lines вдоль cross axis у multi-line container.

Поэтому вопрос «почему `justify-content` вдруг центрирует по вертикали?» обычно означает, что container переключили на
`flex-direction: column`: main axis стала соответствовать block axis.

На интервью: **не привязывайте main axis к horizontal, а cross axis к vertical; сначала определите `flex-direction` +
writing mode, затем уже интерпретируйте alignment properties**.

Практика: [`Flexbox: column direction`](/examples/css/flexbox/example2/index.html)

</td></tr></table>

</details>

<details>
<summary id="flexbox-direction">Что делает <code>flex-direction</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

`flex-direction` задает main axis и ее направление: `row`, `row-reverse`, `column`, `column-reverse`. `row` следует
inline axis, `column` — block axis; `*-reverse` меняет визуальное направление, но не DOM/source order.

**Полный ответ**

`flex-direction` определяет, какая flow-relative ось станет main axis и где будут main-start/main-end.

Значения:

- `row` — main axis совпадает с inline axis;
- `row-reverse` — та же ось, но main-start/main-end меняются местами;
- `column` — main axis совпадает с block axis;
- `column-reverse` — block axis в обратном направлении.

```css
.stack {
    display: flex;
    flex-direction: column;
}
```

Такой container удобен для вертикального layout карточки или dialog content.

Важно: `row` не означает буквально «left → right». При RTL или другом `writing-mode` физическое направление будет иным.

`row-reverse` и `column-reverse` требуют осторожности:

```css
.actions {
    display: flex;
    flex-direction: row-reverse;
}
```

Они меняют **визуальное** направление flex items, но source order в DOM не переписывают. Screen readers, sequential
keyboard navigation и логический порядок документа могут по-прежнему следовать source order. Поэтому reverse/order не
стоит использовать, чтобы исправлять неправильную семантическую последовательность markup.

Если нужно одновременно задать direction и wrapping, есть shorthand:

```css
.list {
    display: flex;
    flex-flow: row wrap;
}
```

На интервью: **`flex-direction` управляет flow-relative main axis, а reverse — presentation tool, не замена правильному
DOM order**.

Практика: [`Flexbox: column direction`](/examples/css/flexbox/example2/index.html)

</td></tr></table>

</details>

<details>
<summary id="flexbox-wrap">Что делает <code>flex-wrap</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

`flex-wrap` определяет, будет container single-line (`nowrap`) или сможет создавать несколько flex lines
(`wrap`/`wrap-reverse`). Каждая line выполняет flex sizing отдельно; `align-content` управляет распределением нескольких
lines по cross axis.

**Полный ответ**

По умолчанию flex container имеет `flex-wrap: nowrap`: все items пытаются остаться в одной flex line. Если суммарного
места не хватает, дальше вступают flex shrinking и min-size constraints.

```css
.tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
}
```

При `wrap` browser создает дополнительные flex lines, когда items больше не помещаются вдоль main axis.

Значения:

- `nowrap` — одна flex line;
- `wrap` — разрешены новые lines в обычном cross direction;
- `wrap-reverse` — разрешены lines, но cross-start/cross-end меняются местами.

Ключевой нюанс: multi-line Flexbox не превращается в Grid. Каждая flex line раскладывается независимо при распределении
свободного места. Поэтому items во второй строке не обязаны совпадать по ширине с items в первой.

```css
.cards {
    display: flex;
    flex-wrap: wrap;
}

.card {
    flex: 1 1 16rem;
}
```

Если последняя строка содержит меньше карточек, они могут растянуться иначе, чем элементы предыдущих строк. Если нужны
общие column tracks между строками, Grid обычно подходит лучше.

`align-content` относится к **flex lines**, а не отдельным items, и имеет смысл для multi-line container при наличии
свободного места по cross axis. `align-items` при этом продолжает выравнивать items внутри каждой line.

На интервью: **`flex-wrap` создает несколько независимых flex lines; wrapping решает перенос, но не дает двухмерную
track system Grid**.

Практика: [`Flexbox: wrap`](/examples/css/flexbox/example3/index.html)

</td></tr></table>

</details>

<details>
<summary id="flexbox-gap">Что делает <code>gap</code> во Flexbox?</summary><br>
<table><tr><td>

**Короткий ответ**

`gap` задает минимальные gutters между flex items и flex lines без добавления отступа по внешним краям container. В row
flexbox `column-gap` разделяет items по main axis, `row-gap` — соседние lines по cross axis; для column направление
меняется.

**Полный ответ**

`gap`, `row-gap` и `column-gap` задают spacing **между** соседними boxes внутри layout context.

```css
.toolbar {
    display: flex;
    gap: 0.75rem;
}
```

В отличие от margin, `gap` принадлежит container и не добавляет такой же отступ перед первым или после последнего item.

Для row flex container:

```css
.tags {
    display: flex;
    flex-wrap: wrap;
    row-gap: 0.75rem;
    column-gap: 0.5rem;
}
```

- `column-gap` оказывается на main axis и разделяет items внутри flex line;
- `row-gap` оказывается на cross axis и разделяет соседние flex lines.

Для `flex-direction: column` соответствие main/cross axes меняется, поэтому не стоит мысленно переводить `row-gap` в
«vertical gap для любого Flexbox».

Еще один нюанс: `gap` задает **минимальный gutter**. Distributed alignment вроде `justify-content: space-between` может
добавить дополнительное свободное пространство между items сверх указанного gap.

```css
.actions {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
}
```

Здесь видимое расстояние между controls может быть больше `1rem`.

Margin все еще нужен, когда spacing относится к конкретному item или должен участвовать в auto-margin alignment. `gap`
лучше описывает регулярный внутренний ритм siblings.

На интервью: **`gap` — container-level gutter, а не замена всех margins; в Flexbox его row/column axes нужно
интерпретировать вместе с `flex-direction`**.

Практика: [`Flexbox: row-gap и column-gap`](/examples/css/flexbox/example4/index.html)

</td></tr></table>

</details>

<details>
<summary id="flexbox-flex-1">Что значит <code>flex: 1</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

`flex: 1` — числовая форма shorthand `flex`, концептуально `flex: 1 1 0`: item может расти и сжиматься, а распределение
начинается с нулевой flex basis. Это не означает `width: 100%`. Automatic minimum size все еще действует, поэтому для
сжимаемого контента часто нужен `min-width: 0`.

**Полный ответ**

`flex` — shorthand для трех свойств в порядке `flex-grow`, `flex-shrink`, `flex-basis`.

Для одного положительного числа:

```css
.item {
    flex: 1;
}
```

смысл соответствует:

```css
.item {
    flex: 1 1 0;
}
```

То есть:

- `flex-grow: 1` — item участвует в распределении positive free space;
- `flex-shrink: 1` — item может участвовать в распределении negative free space;
- `flex-basis: 0` — flexing начинается с нулевой базы, а не с preferred/content size.

Поэтому три одинаковых item обычно делят доступное main-axis пространство поровну:

```css
.columns {
    display: flex;
    gap: 1rem;
}

.column {
    flex: 1;
    min-width: 0;
}
```

Важно: `flex: 1` **не равно** `width: 100%`. `width` задает preferred main size, а `flex` участвует в отдельном
алгоритме, который сначала определяет flex base sizes, затем распределяет свободное пространство и применяет min/max
constraints.

Также нулевая basis не отменяет automatic minimum size flex item. Длинная строка, `white-space: nowrap` или широкий
вложенный элемент могут не дать колонке сжаться. Для row Flexbox типичный opt-out:

```css
.column {
    flex: 1;
    min-width: 0;
}
```

В DevTools/browser serialization числовой shorthand может отображаться с `0%` basis. Для понимания layout важнее идея:
**числовой `flex` использует нулевую basis**, в отличие от `flex: auto` (`1 1 auto`).

Сравнение частых shorthand:

```css
.initial {
    flex: initial;
} /* 0 1 auto */
.auto {
    flex: auto;
} /* 1 1 auto */
.none {
    flex: none;
} /* 0 0 auto */
.one {
    flex: 1;
} /* numeric flex, zero basis */
```

На интервью: **`flex: 1` означает не «занять всю ширину», а grow/shrink от нулевой flex basis; итоговый размер все равно
ограничивают siblings, gaps и min/max sizes**.

Практика: [`Flexbox: flex-grow`](/examples/css/flexbox/example7/index.html)

</td></tr></table>

</details>

<details>
<summary id="flexbox-card-bottom">Как прижать кнопку или блок к низу карточки через Flexbox?</summary><br>
<table><tr><td>

**Короткий ответ**

Карточку делают flex-контейнером с flex-direction: column, а нужному нижнему блоку задают margin-top: auto. Auto margin
забирает свободное пространство и отталкивает блок к нижнему краю карточки.

**Полный ответ**

Надежный pattern — сделать карточку column flex container, а нижнему блоку отдать свободное место перед ним через auto
margin:

```css
.card {
    display: flex;
    flex-direction: column;
    min-block-size: 18rem;
}

.card__actions {
    margin-block-start: auto;
}
```

В column Flexbox main axis идет по block direction. После того как browser вычислил размеры обычного content, оставшееся
**positive free space** может быть поглощено auto margin. Поэтому `margin-block-start: auto` растягивается и отталкивает
`.card__actions` к main-end.

Физическая запись `margin-top: auto` работает в обычном horizontal writing mode, но logical property лучше выражает
намерение и не привязывает component к конкретному writing mode.

Важно, чтобы у карточки действительно было свободное пространство. Если ее высота равна сумме content, auto margin будет
`0` и ничего визуально не сдвинет. В card grid одинаковую высоту часто дает сам Grid/Flex parent или явный
`min-block-size`.

Этот pattern обычно точнее, чем:

```css
.card {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
}
```

`space-between` распределяет свободное место **между всеми** flex items. Если между заголовком, описанием и footer есть
несколько элементов, интервалы могут неожиданно растянуться. Auto margin создает один явный flexible separator перед
нужным блоком.

Если content становится выше карточки, footer не накладывается на него: свободного места больше нет, и нижний блок идет
после content в normal flex flow. Если дизайн требует фиксированную высоту с прокруткой body, это уже отдельный
contract: обычно scrollable section получает `min-height: 0` и `overflow: auto`.

На интервью: **auto margin во Flexbox поглощает оставшееся пространство по main axis; для footer карточки это локальнее
и предсказуемее, чем распределять весь content через `space-between`**.

Практика: [`Flexbox: auto margin`](/examples/css/flexbox/example10/index.html)

</td></tr></table>

</details>

<details>
<summary id="flexbox-centering">Как центрировать элемент по горизонтали и вертикали через Flexbox?</summary><br>
<table><tr><td>

**Короткий ответ**

Для обычного `flex-direction: row` центрирование по обеим осям задают `justify-content: center` и `align-items: center`.
Но корректнее мыслить main/cross axes: при `column` те же properties поменяют физические направления.

**Полный ответ**

Базовый рецепт центрирования flex item:

```css
.center {
    display: flex;
    justify-content: center;
    align-items: center;
}
```

Но важно понимать **почему** он работает:

- `justify-content: center` распределяет свободное пространство вдоль main axis;
- `align-items: center` задает cross-axis alignment flex items.

При default `flex-direction: row` в horizontal writing mode main axis обычно горизонтальная, а cross axis вертикальная.
Поэтому визуально получается центрирование по X и Y.

Если направление изменить:

```css
.center {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
}
```

`justify-content` теперь центрирует вдоль block/main axis, а `align-items` — вдоль inline/cross axis. CSS не меняет
meaning properties на «horizontal/vertical» — меняется mapping axes.

Для вертикального центрирования container должен иметь **свободное пространство** по нужной оси:

```css
.viewport-center {
    min-block-size: 100dvh;
    display: flex;
    align-items: center;
    justify-content: center;
}
```

Если высота container равна высоте content, распределять по вертикали просто нечего.

Для одного item cross-axis alignment можно переопределить через `align-self`. А иногда вместо `justify-content` нужен
auto margin, если надо прижать один элемент к краю, а не распределять всю группу.

На интервью: **центрирование Flexbox — это center по main + cross axes при наличии свободного пространства, а не
магическая пара horizontal/vertical properties**.

Практика: [`Flexbox: центрирование items`](/examples/css/flexbox/example5/index.html)

</td></tr></table>

</details>

<details>
<summary id="flexbox-justify-align">Чем <code>justify-content</code> отличается от <code>align-items</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

`justify-content` распределяет flex items и свободное пространство в каждой flex line вдоль main axis. `align-items`
задает default cross-axis alignment items внутри line; отдельный item может переопределить его через `align-self`.

**Полный ответ**

Главное различие — **какая axis и какой alignment subject**.

`justify-content` работает вдоль main axis и распределяет items **внутри каждой flex line** после того, как sizing
algorithm определил их размеры.

```css
.toolbar {
    display: flex;
    justify-content: space-between;
}
```

Если после sizing осталось положительное свободное место, оно может быть размещено в начале, конце, по центру или
распределено между items.

`align-items` задает default alignment flex items вдоль cross axis:

```css
.toolbar {
    display: flex;
    align-items: center;
}
```

Для отдельного item есть `align-self`:

```css
.toolbar__badge {
    align-self: flex-start;
}
```

Важно не путать `align-items` и `align-content`:

- `align-items` — items внутри flex line;
- `align-content` — сами flex lines внутри multi-line flex container.

Еще один нюанс: `justify-content` не заменяет flex sizing. Если `flex-grow` уже поглотил все positive free space,
`justify-content` может практически не иметь пространства для распределения.

```css
.item {
    flex: 1 1 0;
}
```

Несколько таких items могут занять всю main axis, поэтому `justify-content: space-between` уже нечего распределять между
ними.

На интервью: **`justify-content` = content distribution по main axis; `align-items` = default self-alignment items по
cross axis; `align-content` = alignment flex lines**.

Практика: [`Flexbox: justify-content и align-items`](/examples/css/flexbox/example1/index.html)

</td></tr></table>

</details>

<details>
<summary id="flexbox-gap-vs-margin">Почему <code>gap</code> часто удобнее, чем margin между элементами?</summary><br>
<table><tr><td>

**Короткий ответ**

`gap` описывает внутреннее расстояние между соседними элементами на уровне контейнера. Не нужны отдельные правила для
первого или последнего элемента, отрицательные margin и компенсация краев. Margin лучше оставлять для внешнего
расстояния между независимыми блоками.

**Полный ответ**

`gap` принадлежит layout container и задает регулярный gutter **между** соседними flex items или flex lines:

```css
.actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
}
```

Если item добавится, удалится или перейдет на следующую line, browser сам сохранит spacing там, где есть соседство. Не
нужны selectors вроде `:not(:last-child)`, отрицательные margins или компенсация внешних краев.

С margin тот же layout часто требует item-level rules:

```css
.actions > *:not(:last-child) {
    margin-inline-end: 0.75rem;
}
```

Такой вариант хуже переживает `flex-wrap`: последний item визуальной строки не обязательно является `:last-child`,
поэтому горизонтальный margin может остаться в неожиданном месте. `gap` знает структуру flex lines и решает эту задачу
на уровне layout algorithm.

Еще одно различие — **ownership**. `gap` говорит: «этот container управляет ритмом своих children». Margin говорит:
«конкретный item требует пространство вокруг себя». Для component architecture первое часто устойчивее: reusable child
не обязан знать, с каким расстоянием его поставят рядом с siblings.

Но `gap` не заменяет margin полностью. Margin нужен, например, когда:

- отступ относится только к одному item;
- нужно внешнее расстояние между независимыми blocks;
- используется auto margin для поглощения free space;
- нужен intentional negative offset.

Также `gap` задает минимальный gutter. Если container использует `justify-content: space-between`, distributed free
space добавится **сверх** gap, поэтому фактическое расстояние между items может быть больше указанного значения.

На интервью: **`gap` — container-owned spacing между items/lines, margin — property конкретного box; для регулярного
внутреннего ритма `gap` обычно проще и лучше переживает динамический content и wrapping**.

Практика: [`Flexbox: gap`](/examples/css/flexbox/example3/index.html)

</td></tr></table>

</details>

<details>
<summary id="flexbox-grow-shrink-basis">Что делают <code>flex-grow</code>, <code>flex-shrink</code> и <code>flex-basis</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

`flex-basis` задает исходную main size для flexing. Если после bases остается positive free space, его распределяет
`flex-grow`; если места не хватает, negative free space распределяется через `flex-shrink`. Итог дополнительно
ограничивается min/max sizes и automatic minimum size.

**Полный ответ**

Три свойства описывают разные части flex sizing algorithm:

```css
.item {
    flex-grow: 1;
    flex-shrink: 1;
    flex-basis: 12rem;
}
```

### `flex-basis`

Это стартовая **main-axis base size**, от которой алгоритм считает свободное пространство.

Для row container basis относится к width/main size, для column — к height/main size.

```css
.item {
    flex-basis: 12rem;
}
```

До flexing два таких item условно запрашивают по `12rem`.

### `flex-grow`

Работает, когда после учета flex bases остается **positive free space**:

```css
.a {
    flex: 1 1 10rem;
}
.b {
    flex: 2 1 10rem;
}
```

Если есть свободное место, `.b` получает его вдвое быстрее `.a` по отношению grow factors `1:2`. Это отношение долей
**свободного пространства**, а не обещание, что итоговая ширина `.b` всегда будет ровно в два раза больше `.a`.

### `flex-shrink`

Работает, когда сумма bases больше доступной main size и появляется **negative free space**.

```css
.a {
    flex: 0 1 20rem;
}
.b {
    flex: 0 2 20rem;
}
```

Shrink распределяется не только по raw factor. Алгоритм учитывает scaled shrink factor: `flex-shrink × flex base size`.
Это нужно, чтобы маленький item с тем же factor не терял столько же абсолютных pixels, сколько большой.

После распределения item может быть заморожен на `min-width`, `max-width`, `min-height`, `max-height` или automatic
minimum size. Поэтому формула grow/shrink не является последним шагом.

На практике лучше задавать согласованный shorthand:

```css
.sidebar {
    flex: 0 0 18rem;
}
.content {
    flex: 1 1 auto;
}
```

чем менять один longhand и случайно оставить старые значения двух других.

На интервью: **basis определяет старт, grow делит positive free space, shrink делит negative free space; финальный used
size получается после flexing и min/max clamping**.

Практика: [`Flexbox: flex-grow`](/examples/css/flexbox/example8/index.html) и
[`Flexbox: flex-shrink`](/examples/css/flexbox/example6/index.html)

</td></tr></table>

</details>

<details>
<summary id="flexbox-basis-0-auto">Чем <code>flex-basis: 0</code> отличается от <code>flex-basis: auto</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

`flex-basis: 0` начинает flexing с нулевой базы, поэтому одинаковые grow factors стремятся делить доступное пространство
независимо от preferred width/content size. `flex-basis: auto` сначала берет main-size property (`width`/`height`), а
если она `auto` — content-based size, и уже затем распределяет free space.

**Полный ответ**

Разница в том, **какую стартовую main size item приносит в flex algorithm**.

### `flex-basis: 0`

```css
.item {
    flex: 1 1 0;
}
```

Basis равна нулю. Если несколько items имеют одинаковый grow factor и одинаковые constraints, доступное пространство
распределяется от одинаковой стартовой базы. Это типичный прием для равных колонок.

### `flex-basis: auto`

```css
.item {
    flex: 1 1 auto;
    width: 20rem;
}
```

`auto` сначала берет main-size property: для row Flexbox это обычно `width`, для column — `height`. Если main-size
property сама `auto`, basis становится content-based.

Из-за этого два `flex: 1 1 auto` item с разным содержимым могут закончить flexing с разными размерами:

```css
.short {
    flex: 1 1 auto;
}
.long {
    flex: 1 1 auto;
}
```

Одинаковый `flex-grow: 1` добавляет им одинаковую **долю free space поверх разных bases**, а не делает итоговые размеры
одинаковыми.

С нулевой basis намерение другое:

```css
.short,
.long {
    flex: 1 1 0;
    min-width: 0;
}
```

Теперь starting basis одинакова, но min/max constraints и automatic minimum size по-прежнему могут нарушить визуальное
равенство. Поэтому `min-width: 0` часто идет вместе с этим pattern.

Отдельный edge case: `0` как definite length и `0%` как percentage не абсолютно идентичны при **indefinite main size**
container. Percentage `flex-basis` в таком случае может перейти к content-based sizing. Поэтому в явной трехкомпонентной
записи `flex: 1 1 0` хорошо выражает именно definite zero basis.

На интервью: **`0` говорит «не учитывай preferred/content size как стартовую базу», `auto` говорит «начни с main-size
property или content»**.

Практика: [`Flexbox: flex-grow`](/examples/css/flexbox/example8/index.html)

</td></tr></table>

</details>

<details>
<summary id="flexbox-min-width-0">Почему во Flexbox часто нужен <code>min-width: 0</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

У flex item `min-width: auto` по умолчанию. В main axis для non-scrollable item это может дать content-based automatic
minimum size, из-за которой item не сжимается до доступной ширины. `min-width: 0` снимает этот минимум для row Flexbox;
для column аналогичная проблема обычно решается `min-height: 0`.

**Полный ответ**

Частая ситуация:

```css
.row {
    display: flex;
}

.content {
    flex: 1;
}
```

Внутри `.content` появляется длинный URL, `white-space: nowrap`, table или другой элемент с большой intrinsic width — и
родитель неожиданно начинает overflow.

Причина не обязательно в `flex-shrink`. У flex item initial `min-width` равен `auto`, а automatic minimum size в main
axis для non-scrollable item может быть **content-based**. То есть item имеет право сказать flex algorithm: «меньше этой
границы меня не сжимай».

Явный opt-out:

```css
.content {
    flex: 1 1 auto;
    min-width: 0;
}
```

После этого flex item может стать уже своего content-based minimum, а уже внутри можно выбирать нужное overflow
behavior:

```css
.title {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
```

Важно разделять уровни: `min-width: 0` разрешает **flex item** сжаться, а `overflow`/wrapping определяет, что делать с
его **content** после сжатия.

Для column container проблема переезжает в main/block axis:

```css
.page {
    display: flex;
    flex-direction: column;
    block-size: 100dvh;
}

.main {
    flex: 1;
    min-height: 0;
    overflow: auto;
}
```

Здесь `min-height: 0` позволяет `.main` занять оставшуюся высоту вместо растягивания всей страницы содержимым.

Есть нюанс: для flex item с scrollable overflow automatic minimum size в main axis может и так стать zero. Но полагаться
на побочный эффект `overflow` вместо явного sizing intent обычно хуже для читаемости layout.

На интервью: **`min-width: 0` нужен не потому, что Flexbox «плохо shrink-ится», а потому что automatic minimum size
может ограничивать результат flex-shrink**.

Практика: [`Flexbox: flex-shrink`](/examples/css/flexbox/example6/index.html)

</td></tr></table>

</details>

<details>
<summary id="flexbox-fixed-fluid-columns">Как сделать две колонки, где одна занимает фиксированную ширину, а вторая все остальное место?</summary><br>
<table><tr><td>

**Короткий ответ**

Контейнеру задают `display: flex`, sidebar — `flex: 0 0 17.5rem`, а content — `flex: 1 1 auto` и `min-width: 0`. Sidebar
не растет и не сжимается, content получает оставшееся пространство. На узких экранах fixed basis нужно отдельно
адаптировать, иначе layout может overflow.

**Полный ответ**

Базовый pattern:

```css
.layout {
    display: flex;
    gap: 1rem;
}

.sidebar {
    flex: 0 0 17.5rem;
}

.content {
    flex: 1 1 auto;
    min-width: 0;
}
```

`sidebar` расшифровывается так:

- `flex-grow: 0` — не забирает дополнительное свободное место;
- `flex-shrink: 0` — не отдает свою basis при нехватке места;
- `flex-basis: 17.5rem` — стартовая и фактически фиксированная main size.

`content` с `flex: 1 1 auto` может расти и сжиматься. `min-width: 0` важен, если внутри есть длинный content, который
иначе удерживает automatic minimum size.

Этот pattern не означает, что sidebar обязан быть фиксированным на всех viewport. При очень узком container
`flex-shrink: 0` способен вызвать overflow. В responsive UI можно переключить layout:

```css
@media (width < 48rem) {
    .layout {
        flex-direction: column;
    }

    .sidebar {
        flex-basis: auto;
    }
}
```

или сделать sidebar ограниченно гибким через `clamp()`/другую basis, если продукт этого требует.

Если sidebar **разрешено** сжимать, нельзя механически использовать `0 0`: например `flex: 0 1 17.5rem` оставляет grow
выключенным, но разрешает shrink.

На интервью: **fixed + fluid columns — это разные flex contracts: sidebar с контролируемой basis/factors и content,
который поглощает остаток; отдельно продумайте narrow-container behavior**.

Практика: [`Flexbox: flex-grow`](/examples/css/flexbox/example7/index.html)

</td></tr></table>

</details>

<details>
<summary id="flexbox-equal-columns">Как сделать равные колонки через Flexbox?</summary><br>
<table><tr><td>

**Короткий ответ**

Для равных flex-колонок обычно используют одинаковый `flex: 1 1 0` и `min-width: 0`. Zero basis убирает влияние
preferred/content width из стартового распределения, а одинаковый grow factor делит free space поровну. Min/max sizes,
padding и intrinsic constraints все еще могут повлиять на фактический внешний размер.

**Полный ответ**

Типичный вариант:

```css
.columns {
    display: flex;
    gap: 1rem;
}

.column {
    flex: 1 1 0;
    min-width: 0;
}
```

Почему не просто `flex-grow: 1`?

У initial `flex-basis` значение `auto`, поэтому разные content/preferred sizes сначала дадут разные bases, и одинаковый
grow factor лишь добавит одинаковую долю оставшегося пространства поверх них.

`flex: 1 1 0` начинает все items с одинаковой нулевой basis. При одинаковых grow factors positive free space делится
равными долями.

Но «равные flex values» не отменяют constraints:

```css
.column--featured {
    min-width: 20rem;
}
```

Такой item может быть зафиксирован minimum size, после чего алгоритм перераспределит пространство между остальными.
Automatic minimum size делает похожее неявно, поэтому для контентных колонок часто нужен `min-width: 0`.

Padding/borders тоже относятся к box model. Если у колонок разное оформление, одинаковый flexed content size не всегда
означает одинаковую визуальную outer width. Для строгого равенства лучше держать одинаковую box structure или переносить
разное внутреннее оформление во вложенный элемент.

Если задача именно «N согласованных равных tracks», особенно между несколькими строками, Grid выражает ее прямее:

```css
.columns {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1rem;
}
```

Flexbox удобен, когда это одна flex line или когда content distribution важнее общей двухмерной сетки.

На интервью: **для равных flex items используйте одинаковый grow + zero basis, но помните, что min/max/automatic minimum
sizes могут вмешаться; для настоящих равных tracks часто лучше Grid**.

Практика: [`Flexbox: flex-grow`](/examples/css/flexbox/example7/index.html)

</td></tr></table>

</details>

<details>
<summary id="flexbox-common-mistakes">Какие типичные ошибки бывают при использовании Flexbox?</summary><br>
<table><tr><td>

**Короткий ответ**

Частые ошибки: путать main axis и cross axis, ждать от Flexbox полноценной двумерной сетки, забывать про flex-wrap,
использовать margin вместо gap для внутренних расстояний, не учитывать flex-shrink и не задавать min-width: 0 для
колонок с длинным контентом.

**Полный ответ**

Типичные Flexbox bugs обычно появляются не из-за одного «плохого property», а из-за неправильной mental model layout.

**1. Путать физические направления с main/cross axes.**

`justify-content` не означает «по горизонтали», а `align-items` — «по вертикали». После `flex-direction: column` mapping
меняется. Сначала нужно определить main axis, потом выбирать alignment property.

**2. Использовать Flexbox как двухмерную сетку.**

`flex-wrap` создает несколько независимых flex lines. Колонки между строками не образуют общие tracks, поэтому карточки
могут иметь разные widths в разных lines. Если нужно согласование и rows, и columns, обычно лучше Grid.

**3. Забывать про wrapping и shrink.**

По умолчанию container имеет `flex-wrap: nowrap`, а items — `flex-shrink: 1`. Поэтому controls могут неожиданно сжаться
вместо переноса:

```css
.toolbar {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
}
```

Если конкретный item нельзя сжимать, это тоже нужно выразить явно через подходящий `flex` contract, а не случайный
`width`.

**4. Считать `flex-shrink` единственной причиной overflow.**

Даже item с разрешенным shrink может удерживаться automatic minimum size:

```css
.content {
    flex: 1 1 auto;
    min-width: 0;
}
```

Для column Flexbox аналогичная проблема часто требует `min-height: 0`. Это особенно заметно с длинными строками, tables,
images и вложенными scroll containers.

**5. Ожидать, что `flex: 1` автоматически делает любые элементы визуально одинаковыми.**

На итоговый размер все еще влияют min/max constraints, automatic minimum size, padding/borders и выбранная flex basis.
Для равных columns намерение лучше выразить согласованным `flex: 1 1 0` + подходящими min-size constraints или перейти
на Grid, если нужны настоящие tracks.

**6. Использовать `order` или `*-reverse` для исправления неправильного DOM order.**

Flexbox может поменять visual order, но это не переписывает source order. Keyboard navigation и assistive technologies
могут сохранить логическую последовательность DOM, поэтому semantic order должен быть правильным без CSS-reordering.

**7. Решать container spacing item-level margins без необходимости.**

Для регулярного расстояния между siblings `gap` обычно проще и лучше работает с wrapping. Margin остается правильным,
когда отступ принадлежит конкретному item или нужен auto margin.

При отладке полезно проверять не только declarations самого item, но и `flex-direction`, `flex-wrap`, computed
`flex-basis`, min/max sizes и наличие реального free space в container.

На интервью: **сильный ответ связывает симптомы с алгоритмом: axes → alignment, basis/grow/shrink → sizing, automatic
minimum size → overflow, flex lines → wrapping, source order → accessibility**.

Практика: [`Примеры Flexbox`](/examples/css/flexbox/index.html)

</td></tr></table>

</details>

### CSS Grid

Практический пример: [`examples/css/grid`](/examples/css/grid/index.html)

<details>
<summary id="grid-what">Что такое CSS Grid?</summary><br>
<table><tr><td>

**Короткий ответ**

Grid — двумерная система раскладки со строками, колонками и областями. Она позволяет определить структуру контейнера, а
элементам — занимать одну или несколько ячеек. Grid удобен для карточек и page-level layout.

**Полный ответ**

Grid — двумерная layout model, где container создает систему **columns и rows**, а items размещаются относительно grid
lines, cells или named areas.

```css
.layout {
    display: grid;
    grid-template-columns: 16rem minmax(0, 1fr);
    grid-template-rows: auto 1fr;
    gap: 1rem;
}
```

В отличие от обычного flow, несколько элементов могут выравниваться по одним и тем же границам tracks. Item может
занимать одну cell или несколько tracks через `grid-column` / `grid-row`.

Важно различать **explicit grid** и **implicit grid**. Explicit tracks объявляются через `grid-template-*`; если item
оказывается за их пределами, browser автоматически создает implicit tracks, размер которых можно контролировать через
`grid-auto-rows` и `grid-auto-columns`.

Grid не обязан быть жестким: tracks могут быть flexible и intrinsic — например `1fr`, `min-content`, `max-content`,
`minmax()` и `repeat(auto-fit, ...)`.

На практике Grid особенно удобен для page shells, dashboards, forms и card grids, где важны общие row/column boundaries.
Внутри отдельной grid cell при этом часто используют Flexbox или normal flow.

На интервью: **Grid — track-based двумерная модель; container определяет rows/columns, items размещаются по grid lines,
а explicit и implicit grid вместе формируют итоговую раскладку**. Практика:
[`CSS Grid: явная сетка 3 на 3`](/examples/css/grid/example1/index.html) и
[`CSS Grid: адаптивная сетка товаров`](/examples/css/grid/example11/index.html)

</td></tr></table>

</details>

<details>
<summary id="grid-template-tracks">Что делают <code>grid-template-columns</code> и <code>grid-template-rows</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Они описывают явные tracks сетки и их размеры. Можно использовать px, %, fr, minmax(), repeat() и intrinsic keywords.
Неявные tracks создаются автоматически для элементов вне заданной сетки.

**Полный ответ**

`grid-template-columns` и `grid-template-rows` задают **explicit tracks** и их sizing functions.

```css
.page {
    display: grid;
    grid-template-columns: 15rem minmax(0, 1fr);
    grid-template-rows: auto 1fr auto;
}
```

Track может быть fixed, flexible или intrinsic:

```css
.grid {
    grid-template-columns: 12rem 25% 1fr minmax(10rem, 2fr) max-content;
}
```

`fr` делит оставшееся free space после fixed/intrinsic tracks и gaps. `minmax()` задает диапазон, а `repeat()` сокращает
повторяющиеся definitions.

Если items выходят за explicit grid, создаются implicit tracks:

```css
.grid {
    grid-template-columns: repeat(3, 1fr);
    grid-auto-rows: minmax(6rem, auto);
}
```

Четвертый и следующие ряды уже не перечислены в `grid-template-rows`, но получают размер через `grid-auto-rows`.

Частый production edge case — длинный content в `1fr` track. Automatic minimum может не дать колонке сжаться, поэтому
для остаточной области часто пишут `minmax(0, 1fr)`.

На интервью: **template properties описывают explicit grid, а implicit tracks настраиваются через `grid-auto-*`; track
sizing может быть fixed, intrinsic или flexible**. Практика:
[`CSS Grid: фиксированные tracks`](/examples/css/grid/example1/index.html) и
[`CSS Grid: fr-единицы`](/examples/css/grid/example2/index.html)

</td></tr></table>

</details>

<details>
<summary id="flexbox-vs-grid-when">Когда лучше использовать Flexbox, а когда CSS Grid?</summary><br>
<table><tr><td>

**Короткий ответ**

Flexbox выбирают для строки, колонки, выравнивания и неизвестного числа элементов. Grid — когда важны согласованные
колонки, строки или двумерные области. Если приходится имитировать строки вложенными flex-контейнерами, Grid обычно
проще.

**Полный ответ**

Выбор лучше начинать с главного layout constraint.

Flexbox обычно подходит, когда задача звучит как «распределить items вдоль одной main axis и позволить content влиять на
их размеры»:

```css
.toolbar {
    display: flex;
    align-items: center;
    gap: 0.75rem;
}
```

Grid лучше, когда нужны общие rows/columns, по которым должны выровняться несколько элементов:

```css
.form {
    display: grid;
    grid-template-columns: 10rem minmax(0, 1fr);
    gap: 0.75rem 1rem;
}
```

Сигналы в пользу Flexbox: toolbar, navigation, button group, avatar + text, распределение free space, auto margin.
Сигналы в пользу Grid: одинаковые column boundaries между rows, spanning, named areas, responsive число колонок,
двумерная структура.

`flex-wrap` не превращает Flexbox в Grid: каждая flex line рассчитывается отдельно. Если приходится вручную
синхронизировать widths между wrapped rows, это сильный сигнал проверить Grid.

Модели нормально комбинируются: page shell может быть Grid, а toolbar внутри одной area — Flexbox.

На интервью: **Flexbox — distribution-first вдоль одной оси, Grid — track/layout-first по двум осям; выбирать нужно по
constraint, а не по названию компонента**. Практика: [`Flexbox: wrap`](/examples/css/flexbox/example3/index.html) и
[`CSS Grid: адаптивная сетка товаров`](/examples/css/grid/example11/index.html)

</td></tr></table>

</details>

<details>
<summary id="grid-vs-flexbox">Чем Grid отличается от Flexbox?</summary><br>
<table><tr><td>

**Короткий ответ**

Grid управляет двумя измерениями одновременно и начинает с структуры контейнера. Flexbox распределяет элементы вдоль
одной основной оси и лучше адаптируется к содержимому. Их часто комбинируют: Grid для страницы, Flexbox внутри
компонентов.

**Полный ответ**

Главное различие — в алгоритме раскладки.

Flexbox берет items, определяет main axis и распределяет positive/negative free space между ними. Даже при `flex-wrap`
каждая line flex-ится отдельно. Grid сначала формирует rows/columns и их размеры, а затем размещает items относительно
общей системы grid lines.

```css
.toolbar {
    display: flex;
    gap: 1rem;
}

.dashboard {
    display: grid;
    grid-template-columns: 18rem minmax(0, 1fr);
    grid-template-rows: auto 1fr;
    gap: 1rem;
}
```

Поэтому wrapped Flexbox может дать последней строке другое распределение ширины, а Grid сохраняет общие column tracks
для всей сетки.

Но Grid не «лучше». Для простого push одного action к краю Flexbox с `margin-inline-start: auto` обычно понятнее, чем
создание grid tracks.

Обе модели поддерживают alignment, `gap`, intrinsic sizing и могут overflow-ить при неверных min-size constraints.
Правило «Grid для page, Flexbox для component» полезно только как эвристика.

На интервью: **Flexbox flex-ит items по одной основной оси, Grid size-ит общие tracks по двум осям; в реальном UI их
часто используют вместе**. Практика: [`CSS Grid: именованные области`](/examples/css/grid/example6/index.html) и
[`Flexbox: wrap`](/examples/css/flexbox/example3/index.html)

</td></tr></table>

</details>

<details>
<summary id="grid-when">Когда лучше использовать Grid вместо Flexbox?</summary><br>
<table><tr><td>

**Короткий ответ**

Grid лучше выбирать для двумерной структуры: согласованных строк, колонок, областей страницы и карточных сеток. Flexbox
удобнее для одномерного распределения элементов внутри компонента. Если layout одновременно зависит и от строк, и от
колонок, Grid обычно проще и устойчивее.

**Полный ответ**

Grid стоит выбирать, когда общая двумерная структура важнее индивидуального распределения каждого ряда.

```css
.page {
    display: grid;
    grid-template-areas:
        'header header'
        'sidebar main';
    grid-template-columns: 16rem minmax(0, 1fr);
    gap: 1rem;
}
```

Grid особенно удобен, если несколько rows должны делить одинаковые column tracks, элементы занимают несколько
rows/columns, layout естественно описывается areas или число колонок должно зависеть от доступной ширины.

Responsive card grid часто обходится без media query:

```css
.cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(18rem, 100%), 1fr));
    gap: 1rem;
}
```

Flexbox лучше оставить для реально одномерных задач: toolbar, actions row, chips, avatar + text. Переход на Grid только
потому, что он «современнее», добавляет complexity без пользы.

На интервью: **если layout одновременно зависит от rows и columns или нужен общий track alignment, Grid обычно выражает
намерение устойчивее Flexbox**. Практика: [`CSS Grid: page layout`](/examples/css/grid/example3/index.html) и
[`CSS Grid: grid-template-areas`](/examples/css/grid/example6/index.html)

</td></tr></table>

</details>

<details>
<summary id="grid-minmax">Что такое <code>minmax()</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

minmax(min, max) задает диапазон размера grid track. Например, колонка может быть не уже 240px, но растягиваться до доли
свободного пространства. Это основа многих responsive grids без media queries.

**Полный ответ**

`minmax(min, max)` задает нижнюю и верхнюю границу размера grid track.

```css
.layout {
    display: grid;
    grid-template-columns: minmax(12rem, 20rem) minmax(0, 1fr);
}
```

Первая колонка растет от `12rem` до `20rem`, а вторая получает остаток и может сжаться до `0`.

Популярный responsive pattern:

```css
.cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
    gap: 1rem;
}
```

Browser создает столько tracks, сколько помещается, каждый не уже `15rem`, а free space распределяется через `1fr`.

Edge case: container может стать уже `15rem` и получить horizontal overflow. Для reusable component безопаснее
`minmax(min(15rem, 100%), 1fr)`.

`minmax(0, 1fr)` тоже важен: обычный `1fr` имеет automatic minimum, связанный с intrinsic content size. Zero minimum
явно разрешает track сжаться ниже min-content.

На интервью: **`minmax()` задает диапазон track sizing; в связке с `fr` и `auto-fit/fill` это основа большинства
responsive Grid patterns**. Практика: [`CSS Grid: адаптивная сетка товаров`](/examples/css/grid/example11/index.html)

</td></tr></table>

</details>

<details>
<summary id="grid-auto-fit-fill">Что такое <code>auto-fit</code> и <code>auto-fill</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Оба значения создают столько повторяющихся tracks, сколько помещается. auto-fill сохраняет пустые tracks, а auto-fit
схлопывает их и растягивает занятые. Разница заметна, когда элементов меньше доступных колонок.

**Полный ответ**

`auto-fill` и `auto-fit` используются внутри `repeat()` как auto-repeat: browser вычисляет, сколько повторяющихся tracks
помещается в доступный размер container.

```css
.cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
    gap: 1rem;
}
```

Пока items достаточно, оба варианта часто выглядят одинаково. Разница проявляется, когда свободных track positions
больше, чем элементов.

**`auto-fill`** сохраняет пустые tracks, поэтому grid продолжает резервировать column slots.

**`auto-fit`** схлопывает пустые tracks, а освободившееся место может перейти занятым `fr` tracks — карточки растянутся.

Практически `auto-fit` чаще используют для card grids, где существующие cards должны заполнить row. `auto-fill` полезен,
когда сама структура пустых column slots имеет смысл.

Это не аналог `flex-wrap`: keywords определяют число Grid tracks, а перенос items делает Grid auto-placement.

На интервью: **оба значения создают максимум auto-repeat tracks; `auto-fill` сохраняет пустые, `auto-fit` их схлопывает
и позволяет занятым tracks растянуться**. Практика:
[`CSS Grid: auto-fit и minmax`](/examples/css/grid/example11/index.html)

</td></tr></table>

</details>

<details>
<summary id="grid-stacking">Что такое Grid stacking?</summary><br>
<table><tr><td>

**Короткий ответ**

Grid stacking — прием, при котором несколько grid items размещают в одной и той же области сетки или в пересекающихся
grid lines. Элементы накладываются друг на друга, а порядок слоя определяется обычными правилами stacking context:
порядком в DOM, z-index, position, opacity, transform и другими свойствами.

**Полный ответ**

Grid позволяет нескольким items занимать одну и ту же cell или area, поэтому controlled overlap можно сделать без
обязательного `position: absolute`.

```css
.hero {
    display: grid;
}

.hero > img,
.hero > .content {
    grid-area: 1 / 1;
}
```

Оба элемента накладываются, но остаются grid items и продолжают участвовать в track sizing. Это важное отличие от
absolute-positioned element, который обычно out-of-flow.

Для grid items можно применять `z-index` даже без `position`:

```css
.hero > img {
    z-index: 0;
}

.hero > .content {
    z-index: 1;
}
```

Обычные stacking context rules никуда не исчезают: descendant с большим `z-index` не может выйти за пределы stacking
context ancestor.

Grid stacking удобен для text-over-image, badge/decorative layers, skeleton/content transitions. Но visual overlap не
меняет DOM order, поэтому focus order и semantics должны оставаться понятными.

На интервью: **несколько grid items могут делить одну area и перекрываться, сохраняя участие в Grid sizing; layering
дальше подчиняется обычным stacking rules**. Практика:
[`CSS Grid: пересекающиеся линии`](/examples/css/grid/example9/index.html) и
[`CSS Grid: текст поверх изображения`](/examples/css/grid/example10/index.html)

</td></tr></table>

</details>

<details>
<summary id="grid-wrapping">Как сделать Grid wrapping?</summary><br>
<table><tr><td>

**Короткий ответ**

В Grid нет прямого аналога flex-wrap, потому что grid items автоматически переходят в новые строки или колонки по
правилам auto-placement. Для карточных сеток обычно задают повторяющиеся колонки через repeat(), auto-fit или auto-fill,
а минимальный и максимальный размер колонки описывают через minmax().

**Полный ответ**

В Grid нет отдельного `flex-wrap`: визуальный перенос получается из **track definition + auto-placement**.

```css
.cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(16rem, 100%), 1fr));
    gap: 1rem;
}
```

Browser определяет число columns, создает cells и размещает items по ним. Когда cells текущей row заканчиваются,
следующие items автоматически переходят в следующую row.

Это отличается от Flexbox wrapping: каждая flex line рассчитывается независимо, а Grid rows используют общую систему
column tracks.

Даже с фиксированным числом columns новые rows создаются автоматически:

```css
.grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-auto-rows: minmax(8rem, auto);
}
```

Четвертый item попадет в implicit row, размер которой задает `grid-auto-rows`.

`grid-auto-flow: column` может создавать implicit columns, а `grid-auto-flow: dense` заполняет holes более поздними
items. `dense` требует осторожности: visual order способен отличаться от DOM order, что важно для keyboard navigation.

На интервью: **Grid wrapping — это не отдельное property; tracks задают доступные cells, а auto-placement переносит
items в следующие rows или columns**. Практика: [`CSS Grid: auto-fit и minmax`](/examples/css/grid/example11/index.html)

</td></tr></table>

</details>

### CSS Responsive

<details>
<summary>Чем responsive design отличается от adaptive design?</summary><br>
<table><tr><td>

**Короткий ответ**

Responsive layout плавно подстраивается под доступное пространство, а adaptive обычно выбирает несколько заранее
подготовленных layouts для диапазонов устройств. На практике подходы комбинируют, а границы выбирают по content, не по
моделям телефонов.

**Полный ответ**

Термины responsive и adaptive используют скорее как **архитектурные подходы**, а не как жестко стандартизированные CSS
режимы.

**Responsive design** обычно означает, что layout непрерывно использует доступное пространство: flexible tracks,
проценты, `fr`, `minmax()`, `clamp()`, wrapping и media/container queries.

```css
.cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(16rem, 100%), 1fr));
    gap: 1rem;
}
```

Здесь число колонок меняется из-за доступной ширины, а не потому, что код знает конкретную модель устройства.

**Adaptive design** чаще подразумевает несколько дискретных состояний layout:

```css
.page {
    display: grid;
    grid-template-columns: 1fr;
}

@media (width >= 64rem) {
    .page {
        grid-template-columns: 18rem minmax(0, 1fr);
    }
}
```

До breakpoint это один layout, после него — другой. Такой переход может быть правильнее плавного масштабирования, если
структура действительно должна измениться: например sidebar становится drawer, table превращается в cards, actions
переезжают в menu.

На практике современные интерфейсы почти всегда **гибридные**: размеры и gaps fluid, а в нескольких точках меняется
структура. Breakpoint лучше выбирать там, где content перестает помещаться или нарушается hierarchy, а не по названиям
`mobile/tablet/desktop` и не по конкретным моделям устройств.

Trade-off: слишком много adaptive breakpoints увеличивает число состояний для тестирования, а попытка сделать абсолютно
все fluid может оставить неудобную структуру на промежуточных размерах.

На интервью: **responsive — про непрерывную адаптацию к available space, adaptive — про несколько дискретных layout
states; в production обычно используют оба подхода вместе**.

</td></tr></table>

</details>

<details>
<summary>Что такое mobile-first?</summary><br>
<table><tr><td>

**Короткий ответ**

Mobile-first начинает с базового layout для узкого экрана и добавляет возможности через min-width queries. Это помогает
приоритизировать content и progressive enhancement, но не отменяет тестирование desktop, touch, keyboard и разных input
capabilities.

**Полный ответ**

Mobile-first — это **стратегия authoring**, при которой базовые styles подходят узкому viewport, а более просторные
варианты добавляются по мере появления места.

```css
.profile {
    display: grid;
    gap: 1rem;
}

@media (width >= 48rem) {
    .profile {
        grid-template-columns: 14rem minmax(0, 1fr);
    }
}
```

Базовый rule работает без media query, а `min-width` добавляет enhancement. Это часто дает более простой cascade: не
нужно сначала объявлять desktop layout, а потом отменять десятки declarations для narrow screen.

Плюсы подхода:

- заставляет рано определить приоритетный content и минимально рабочий UI;
- хорошо сочетается с progressive enhancement;
- часто уменьшает количество override rules;
- проще мыслить как «добавить возможности при появлении пространства».

Но mobile-first **сам по себе не является performance optimization**. Если CSS скрывает тяжелый desktop widget на
mobile, его JavaScript, data request или image все равно могут загрузиться. Performance зависит от loading strategy,
code splitting, responsive images и runtime architecture, а не от направления media queries.

Также width не описывает input device. Широкий touchscreen может иметь `hover: none`, а узкое desktop window — точный
mouse pointer. Для interaction capabilities есть отдельные queries:

```css
@media (hover: hover) and (pointer: fine) {
    .card:hover {
        box-shadow: 0 0.5rem 2rem rgb(0 0 0 / 0.15);
    }
}
```

Desktop-first тоже может быть оправдан, например при постепенном упрощении legacy desktop application. Важнее
предсказуемый cascade и проверенное поведение во всех relevant sizes.

На интервью: **mobile-first = базовый narrow layout + enhancements через `min-width`; это организация CSS, а не
автоматическая гарантия скорости или доступности**.

</td></tr></table>

</details>

<details>
<summary>Что такое safe area?</summary><br>
<table><tr><td>

**Короткий ответ**

Safe area учитывает вырезы, скругления и системные overlays устройства. Значения env(safe-area-inset-) добавляют
необходимые padding при подходящем viewport configuration, особенно для fixed controls у краев экрана.

**Полный ответ**

Safe area — область viewport, внутри которой важный content не перекрывается физической формой display или системными
элементами у края экрана. Browser предоставляет четыре environment variables:

- `safe-area-inset-top`;
- `safe-area-inset-right`;
- `safe-area-inset-bottom`;
- `safe-area-inset-left`.

Их читают через `env()`:

```css
.bottom-bar {
    padding: 0.75rem max(1rem, env(safe-area-inset-right)) max(0.75rem, env(safe-area-inset-bottom))
        max(1rem, env(safe-area-inset-left));
}
```

`max()` здесь сохраняет обычный design padding даже на устройстве, где inset равен `0`.

Safe area особенно важна для элементов, прижатых к viewport edge:

```css
.floating-action {
    position: fixed;
    right: max(1rem, env(safe-area-inset-right));
    bottom: max(1rem, env(safe-area-inset-bottom));
}
```

На iOS edge-to-edge layout исторически связан с viewport configuration вроде `viewport-fit=cover`; без выхода content к
краям необходимость компенсировать inset может вообще не возникнуть.

Важно не превращать safe-area padding в глобальное правило для каждого container. Обычно его применяют на boundary
component: page shell, fixed navigation, full-bleed media или bottom sheet.

Safe area также не равна «всем возможным перекрытиям UI». On-screen keyboard, dynamic browser chrome, fold/hinge и
multi-segment viewport имеют отдельные механизмы и могут требовать другой стратегии (`dvh`, viewport segments и т.д.).

На интервью: **safe-area insets — browser-provided environment values для edge-to-edge layout; применяйте их у краев, а
не как магический padding всего приложения**.

</td></tr></table>

</details>

<details>
<summary>Как учитывать разные плотности экранов?</summary><br>
<table><tr><td>

**Короткий ответ**

Layout строят в CSS pixels, а raster assets предоставляют с подходящим resolution через srcset или image-set. SVG
масштабируется независимо от DPR. Не следует умножать все CSS-размеры на device pixel ratio вручную.

**Полный ответ**

CSS layout строится в **CSS pixels**, а не напрямую в физических pixels display. На Hi-DPI screen одному CSS `px` может
соответствовать несколько device pixels. Отношение часто описывают через device pixel ratio, но оно не должно управлять
обычными размерами UI.

Неправильная идея:

```js
button.style.width = `${120 * window.devicePixelRatio}px`;
```

Browser уже абстрагирует physical density при layout. Такой код обычно делает интерфейс физически слишком большим и
ломает zoom behavior.

Density прежде всего важна для **raster resources**. Для изображения фиксированного visual size можно дать density
candidates:

```html
<img
    alt=""
    height="64"
    src="avatar.png"
    srcset="avatar.png 1x, avatar@2x.png 2x"
    width="64"
/>
```

Для background images есть `image-set()`:

```css
.logo {
    background-image: image-set(url('/logo.png') 1x, url('/logo@2x.png') 2x);
}
```

Для responsive images с меняющейся rendered width обычно лучше width descriptors (`480w`, `960w`) + `sizes`, потому что
browser сможет учитывать и slot size, и effective density.

SVG для logos/icons часто не требует отдельных 2x/3x файлов: vector geometry масштабируется без привязки к raster
resolution.

Если style действительно зависит от output density, существует стандартный media feature `resolution`:

```css
@media (resolution >= 2dppx) {
    /* density-specific detail */
}
```

Но это редкая задача. Не стоит использовать density query вместо responsive image selection или для масштабирования
layout.

На интервью: **CSS px отвечает за layout, density — в основном за достаточное raster resolution; resource selection
лучше делегировать `srcset`/`image-set()`, а не ручному `devicePixelRatio`**.

</td></tr></table>

</details>

<details>
<summary>Как responsive images связаны с responsive layout?</summary><br>
<table><tr><td>

**Короткий ответ**

Layout определяет отображаемую ширину, а sizes сообщает ее браузеру для выбора кандидата из srcset. Если sizes не
соответствует реальному layout, браузер может загрузить слишком большой или размытый ресурс.

**Полный ответ**

Responsive layout определяет, **какой slot** получит изображение, а responsive images позволяют browser выбрать
подходящий raster resource для этого slot и текущей density.

Пример с width descriptors:

```html
<img
    alt="Городская площадь"
    height="900"
    sizes="(width < 48rem) 100vw, 50vw"
    src="photo-960.jpg"
    srcset="photo-480.jpg 480w, photo-960.jpg 960w, photo-1440.jpg 1440w"
    width="1440"
/>
```

`srcset` сообщает intrinsic widths candidates. `sizes` описывает ожидаемую **rendered slot width** по media conditions.
Browser сопоставляет slot, available candidates, effective pixel density и другие факторы и выбирает resource.

Важно: `sizes` не измеряет элемент после layout. Эта информация нужна browser **до загрузки image**, поэтому она должна
правдоподобно описывать CSS layout. Если реальная колонка занимает `50vw`, а `sizes` всегда говорит `100vw`, browser
может регулярно скачивать слишком большой asset.

Для фиксированного rendered size можно использовать density descriptors:

```html
<img
    alt=""
    height="32"
    src="icon.png"
    srcset="icon.png 1x, icon@2x.png 2x"
    width="32"
/>
```

Не смешивают `w` и `x` descriptors в одном `srcset`.

`<picture>` решает другую задачу — **art direction** или format choice:

```html
<picture>
    <source
        media="(width < 40rem)"
        srcset="hero-crop-mobile.avif"
    />
    <source
        srcset="hero.avif"
        type="image/avif"
    />
    <img
        alt="Команда в офисе"
        src="hero.jpg"
    />
</picture>
```

Задавайте intrinsic `width`/`height`, чтобы browser мог зарезервировать aspect-ratio space и уменьшить layout shift.

На интервью: **CSS определяет slot, `sizes` описывает его browser, `srcset` дает candidates; `<picture>` нужен, когда
меняется не только resolution, но и сам content/crop/format**.

</td></tr></table>

</details>

<details>
<summary>Что такое media query?</summary><br>
<table><tr><td>

**Короткий ответ**

@media применяет rules при совпадении характеристик viewport, устройства или предпочтений пользователя: width,
orientation, hover, pointer, prefers-reduced-motion, prefers-color-scheme и других признаков. Media queries используют
не только для breakpoints, но и для адаптации input, motion и contrast. Breakpoints выбирают там, где ломается layout, а
не по названиям устройств.

**Полный ответ**

`@media` условно включает CSS rules по media type и media features. Самый известный случай — viewport size:

```css
@media (width >= 48rem) {
    .layout {
        grid-template-columns: 16rem minmax(0, 1fr);
    }
}
```

Современная range syntax (`width >= 48rem`) выражает условие напрямую; `min-width`/`max-width` остаются валидными и
распространенными.

Media queries не ограничены шириной. Они могут описывать input capabilities:

```css
@media (hover: hover) and (pointer: fine) {
    .card:hover {
        box-shadow: 0 0.5rem 2rem rgb(0 0 0 / 0.15);
    }
}
```

или user preferences:

```css
@media (prefers-reduced-motion: reduce) {
    .animated {
        animation: none;
        scroll-behavior: auto;
    }
}
```

`hover`/`pointer` относятся к primary pointing device; если важна возможность **любого** доступного pointer, есть
`any-hover` и `any-pointer`.

Breakpoint лучше определять по layout constraint: например cards становятся слишком узкими, navigation перестает
помещаться, form labels требуют другую структуру. Device catalog быстро устаревает, а одно устройство может работать в
portrait/landscape, split view или desktop window.

Media query не заменяет feature detection. Если нужно узнать поддержку CSS syntax/property, для этого обычно подходит
`@supports`, а не `@media`.

На интервью: **media queries проверяют environment/user preferences; width breakpoints — только один из сценариев, а
границы layout лучше выбирать по content constraints**.

</td></tr></table>

</details>

<details>
<summary>Что такое container query и чем она отличается от media query?</summary><br>
<table><tr><td>

**Короткий ответ**

Media query смотрит на viewport или device features, container query — на размер или styles ближайшего query container.
Container queries делают компонент адаптивным к месту использования, независимо от ширины всей страницы.

**Полный ответ**

Media query отвечает на вопрос про **environment страницы**: viewport width, orientation, pointer, color scheme и т.д.
Container query позволяет компоненту реагировать на **контекст размещения** — например на inline-size ближайшего query
container.

Для size query сначала объявляют container:

```css
.sidebar-slot {
    container-type: inline-size;
}
```

а внутри component styles используют `@container`:

```css
.card {
    display: grid;
    gap: 0.75rem;
}

@container (width >= 30rem) {
    .card {
        grid-template-columns: 8rem minmax(0, 1fr);
    }
}
```

Один и тот же `.card` теперь может быть horizontal в широкой content area и vertical в узком sidebar **при одинаковой
viewport width**.

Для reusable components это уменьшает связь с page-level breakpoints. Component не должен знать, находится он в modal,
sidebar или dashboard — ему важна доступная ширина.

Containers можно именовать:

```css
.workspace {
    container: workspace / inline-size;
}

@container workspace (width >= 50rem) {
    .panel {
        grid-template-columns: 1fr 1fr;
    }
}
```

Size queries требуют `container-type: inline-size` или `size`, потому что browser должен разорвать потенциальную
feedback loop между размером container и styles descendants. `inline-size` обычно практичнее: компонент чаще
адаптируется по одной inline axis.

Есть также container query units (`cqi`, `cqw` и др.) и другие виды container queries, но для everyday responsive
components size query — основной паттерн.

На интервью: **media query адаптирует страницу к environment, container query адаптирует component к available space его
container; size query требует объявленного size-container**.

</td></tr></table>

</details>

<details>
<summary>Что такое fluid typography и как работает <code>clamp()</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Fluid typography плавно меняет размер между границами. clamp(min, preferred, max) ограничивает вычисленное значение:

**Полный ответ**

Fluid typography позволяет font size изменяться вместе с available space, но оставаться внутри безопасного диапазона.
Для этого удобно использовать `clamp(min, preferred, max)`:

```css
.title {
    font-size: clamp(1.5rem, 1rem + 2vw, 3rem);
}
```

Browser вычисляет preferred expression `1rem + 2vw`, но результат не может стать меньше `1.5rem` или больше `3rem`. Это
часто заменяет несколько typography breakpoints.

Важно не использовать pure viewport scaling без границ:

```css
.title {
    font-size: 4vw;
}
```

На широком screen текст может стать чрезмерно большим, на узком — слишком маленьким. Кроме того, viewport-only formula
может хуже реагировать на text zoom. Смешивание relative font unit (`rem`) и viewport contribution сохраняет связь и с
user font/zoom settings, и с available width.

Для component-level typography preferred part можно связать с container query unit:

```css
.card-title {
    font-size: clamp(1.125rem, 1rem + 1cqi, 1.75rem);
}
```

Это особенно полезно внутри reusable component, но нужно убедиться, что component имеет подходящий query container.

`clamp()` применим не только к typography:

```css
.page {
    padding-inline: clamp(1rem, 4vw, 4rem);
}
```

Accessibility остается отдельным constraint: minimum не должен быть слишком маленьким, maximum не должен мешать
увеличению текста, а layout обязан выдерживать zoom и увеличение font size без потери content.

На интервью: **`clamp()` задает lower bound, fluid preferred value и upper bound; хороший fluid type использует relative
units и все равно тестируется при zoom/large text**.

</td></tr></table>

</details>

### CSS Architecture

<details>
<summary>Что такое CSS methodology и зачем она нужна?</summary><br>
<table><tr><td>

**Короткий ответ**

CSS methodology — это набор правил для организации CSS: например BEM, SMACSS, OOCSS, CSS Modules или utility-first
подход. Методология помогает договориться, как называть классы, где хранить styles и как ограничивать область влияния.
Важно не название методологии, а консистентность, понятные границы и documented exceptions.

**Полный ответ**

CSS methodology — это не конкретная библиотека, а **командный contract** о том, как строить и изменять styles так, чтобы
локальное изменение не превращалось в поиск случайных overrides по всему приложению.

Методология обычно отвечает сразу на несколько вопросов:

- как именовать classes и состояния;
- где проходит boundary component/feature/global styles;
- как переиспользовать declarations и composition;
- какой уровень specificity считается нормальным;
- где допустимы global rules;
- как оформлять variants, themes и responsive states;
- как подключать third-party styles и делать исключения.

Например, BEM делает связь block/element/modifier явной через имена:

```css
.user-card {
}

.user-card__title {
}

.user-card--compact {
}
```

CSS Modules решают другую часть той же задачи — автоматически делают class names локальными для module. Utility-first
подход переносит значительную часть composition в markup. Эти подходы **не взаимоисключающие**: проект может
использовать CSS Modules для isolation, design tokens для values и utilities для частых layout primitives.

Главная польза methodology проявляется не на первом компоненте, а после сотен изменений. Она снижает число неявных
зависимостей и дает разработчику ответ на вопрос: «куда положить style и чем я имею право его переопределить?».

Но слишком жесткая методология тоже вредна. Если правило заставляет писать сложнее без реальной защиты invariant,
команда начинает обходить его через исключения. Поэтому полезнее небольшой набор проверяемых principles, чем десятки
naming rules без объяснения причин.

Часть соглашений можно автоматизировать: stylelint, lint rules, code review, project boundaries. Остальное должно быть
описано как архитектурное решение с примерами и допустимыми exceptions.

На интервью: **CSS methodology — это способ контролировать naming, scope, composition и cascade в большой кодовой базе;
ценность не в названии BEM/SMACSS, а в предсказуемости изменений и явных boundaries**.

</td></tr></table>

</details>

<details>
<summary>Что такое design tokens?</summary><br>
<table><tr><td>

**Короткий ответ**

Tokens — именованные design decisions: colors, spacing, typography, radii, motion. Их хранят в нейтральном source of
truth и преобразуют в CSS custom properties, platform constants и design-tool variables. Семантические tokens вроде
--color-danger устойчивее прямых названий оттенков.

**Полный ответ**

Design tokens — это **именованные design decisions**, которые отделяют смысл значения от конкретной реализации. Вместо
того чтобы каждый component знал конкретный hex, radius или duration, он использует token с понятной ролью.

Обычно выделяют несколько уровней.

Primitive tokens описывают палитру/шкалу:

```css
:root {
    --blue-600: #2563eb;
    --space-2: 0.5rem;
}
```

Semantic tokens описывают назначение:

```css
:root {
    --color-text-primary: #111827;
    --color-action-primary: var(--blue-600);
    --space-control-gap: var(--space-2);
}
```

Component может использовать именно semantic contract:

```css
.button {
    color: white;
    background: var(--color-action-primary);
    gap: var(--space-control-gap);
}
```

Это позволяет theme поменять palette, не переписывая component rules:

```css
[data-theme='dark'] {
    --color-text-primary: #f9fafb;
    --color-action-primary: #60a5fa;
}
```

Важно: **token не равен CSS custom property**. Source of truth может храниться в JSON/дизайн-системе, а build pipeline
преобразует tokens в CSS variables, Sass values, Android/iOS constants или variables дизайн-инструмента. DTCG также
определяет vendor-neutral формат обмена tokens и aliases между инструментами.

Aliases полезны, когда semantic token ссылается на primitive: `action.primary` может указывать на `palette.blue.600`.
Тогда смена brand palette не требует искать raw color по всему продукту.

Антипаттерн — дать компонентам напрямую использовать только primitives вроде `--blue-600`. Такой код знает **как
выглядит** значение, но не **зачем оно нужно**, поэтому theme/refactoring сложнее. Другая крайность — создать token для
каждого одиночного числа и получить тысячи неуправляемых names.

Хорошая token architecture фиксирует ownership и уровни: primitives → semantic decisions → при необходимости
component-specific tokens.

На интервью: **design token — это переносимое именованное design decision; CSS custom property лишь один из возможных
runtime outputs. Semantic tokens уменьшают связь component с конкретной palette и упрощают themes/multi-platform design
systems**.

</td></tr></table>

</details>

<details>
<summary>Что такое cascade layers <code>@layer</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Cascade layers задают явный порядок групп styles до сравнения specificity. Например, reset, base, components и utilities
можно упорядочить один раз, уменьшая войны selectors и !important.

**Полный ответ**

Cascade layers позволяют явно задать **порядок приоритета групп author styles до сравнения specificity**.

Например:

```css
@layer reset, base, components, utilities, overrides;

@layer components {
    .button {
        color: blue;
    }
}

@layer utilities {
    .text-danger {
        color: red;
    }
}
```

Для обычных declarations более поздний layer имеет больший приоритет. Поэтому `.text-danger` из `utilities` может
победить `.button` из `components`, даже если selectors имеют одинаковую или меньшую specificity. Specificity
сравнивается уже **внутри одного cascade layer bucket**, а не между слоями.

Это полезно для architecture: вместо гонки `.page .dialog .button.primary` можно заранее решить, какие группы styles
имеют право переопределять другие.

Third-party CSS удобно намеренно опустить в ранний layer:

```css
@import url('vendor.css') layer(vendor);

@layer vendor, base, components, utilities;
```

Тогда собственные component styles могут переопределять library styles без искусственного повышения specificity.

Есть два важных edge cases.

**Unlayered normal styles** находятся после named layers и имеют больший приоритет, поэтому случайный global rule вне
`@layer` способен обойти всю layer architecture.

Для `!important` порядок **инвертируется**: important declarations в более ранних layers имеют больший приоритет, а
layered important declarations побеждают unlayered important. Это сделано, чтобы ранний защитный layer мог сохранять
важные invariants и чтобы `!important` не превращался просто в «еще один поздний override».

Порядок layer определяется моментом его первого создания. Поэтому его обычно объявляют один раз в начале:

```css
@layer reset, base, components, utilities, overrides;
```

`@layer` не заменяет component isolation и не отменяет необходимость разумной specificity. Он решает другой уровень
задачи — **какая группа styles сильнее другой**.

На интервью: **cascade layers добавляют явную ось приоритета между origin/importance и specificity; для normal rules
позже = сильнее, для important порядок layers обратный**.

</td></tr></table>

</details>

<details>
<summary>Что такое Shadow DOM style encapsulation?</summary><br>
<table><tr><td>

**Короткий ответ**

Shadow DOM создает отдельное tree boundary: обычные document selectors не проникают внутрь, а внутренние styles не
выходят наружу. Наследуемые properties, CSS custom properties, ::part и ::slotted формируют контролируемые точки
настройки.

**Полный ответ**

Shadow DOM создает отдельный **tree/style boundary**. Обычные selectors из document не выбирают descendants внутри
shadow tree, а внутренние selectors не начинают внезапно матчить элементы снаружи.

```js
const root = element.attachShadow({mode: 'open'});
root.innerHTML = `
  <style>
    .title { font-weight: 600; }
  </style>
  <h2 class="title"><slot></slot></h2>
`;
```

Global `.title { ... }` в document не переопределит внутреннюю `.title` только из-за совпадения class name. Это
существенно сильнее naming convention вроде BEM.

Но Shadow DOM — **не абсолютная style isolation**. Есть контролируемые каналы взаимодействия.

Inherited properties и CSS custom properties могут проходить через host:

```css
my-card {
    color: var(--color-text-primary);
    --card-radius: 1rem;
}
```

Внутри shadow tree component может использовать эти values как публичный theming contract.

Сам host можно стилизовать изнутри через `:host`:

```css
:host {
    display: block;
}
```

Для light-DOM content, переданного через `<slot>`, есть `::slotted()`:

```css
::slotted(a) {
    font-weight: 600;
}
```

При этом `::slotted()` выбирает сам slotted element, а не произвольных descendants глубже него.

Если component хочет намеренно разрешить styling внутреннего элемента снаружи, он экспортирует part:

```html
<button part="control">Save</button>
```

```css
my-button::part(control) {
    border-radius: 999px;
}
```

То есть `::part()` — явный public styling API, а не обход encapsulation. Для передачи parts через вложенные shadow
components существует `exportparts`.

Shadow DOM также не является security boundary: он организует DOM/styles и component API, но не предназначен для
сокрытия секретов или недоверенного кода.

На интервью: **Shadow DOM блокирует обычный selector matching через boundary, но оставляет намеренные contracts через
inheritance/custom properties, slots и exported parts**.

</td></tr></table>

</details>

<details>
<summary>Что такое BEM?</summary><br>
<table><tr><td>

**Короткий ответ**

BEM делит CSS-имена на block, element и modifier:

**Полный ответ**

BEM (Block, Element, Modifier) — naming convention, которая кодирует роль class прямо в имени и тем самым снижает
случайные collisions в global CSS.

Базовый пример:

```html
<article class="user-card user-card--compact">
    <h2 class="user-card__title">Max</h2>
</article>
```

```css
.user-card {
}

.user-card__title {
}

.user-card--compact {
}
```

**Block** — самостоятельная сущность, которую можно переиспользовать в другом месте: `user-card`.

**Element** — часть block, не имеющая того же смысла отдельно: `user-card__title`.

**Modifier** — вариант block/element: `user-card--compact`, `button--danger`.

Modifier обычно не заменяет base class, а дополняет его:

```html
<button class="button button--danger">Delete</button>
```

Полезная идея BEM — не отражать DOM nesting один в один. Если внутри title появился wrapper, не нужно превращать имя в
`user-card__header__title`. Element принадлежит block, поэтому обычно достаточно `user-card__title`. Это снижает связь
selectors с текущей HTML structure.

BEM также поощряет низкую specificity:

```css
.user-card__title {
}
```

обычно устойчивее, чем:

```css
.page .sidebar article > header > h2 {
}
```

Но BEM — **соглашение, а не настоящий scope mechanism**. Ошибочный global selector все равно способен затронуть block. В
проектах с CSS Modules, Shadow DOM или framework encapsulation часть задачи collision avoidance уже решена платформой,
поэтому полный BEM syntax может быть избыточен.

На интервью: **BEM делает component relation явной через block/element/modifier и уменьшает зависимость CSS от DOM
nesting; это naming discipline, а не физическая изоляция styles**.

</td></tr></table>

</details>

<details>
<summary>Зачем команде нужны CSS principles?</summary><br>
<table><tr><td>

**Короткий ответ**

CSS principles фиксируют подход к именованию, композиции, специфичности, layout, responsive design и переиспользованию.
Без таких правил CSS быстро превращается в набор случайных overrides. Хороший ответ должен упомянуть локальность стилей,
короткие selectors, осторожность с !important, общий base layer и понятные исключения.

**Полный ответ**

CSS principles — это небольшой набор **архитектурных invariants**, по которым команда принимает решения, когда
конкретной naming rule или готового рецепта нет.

Например, команда может договориться:

1. **Local by default** — feature/component styles не должны случайно менять соседние features.
2. **Global intentionally** — reset, typography, tokens и действительно общие primitives имеют отдельный global layer.
3. **Low specificity** — classes и layer order предпочтительнее длинных descendant chains и `!important` escalation.
4. **Component owns internal layout** — parent определяет место component в page layout, а component владеет своей
   внутренней геометрией.
5. **Values через tokens** — повторяемые product/design decisions не копируются raw literals по коду.
6. **DOM structure не является API без необходимости** — selector не должен ломаться от дополнительного wrapper.
7. **Responsive по constraints** — breakpoints появляются там, где ломается content/layout, а не из списка моделей
   устройств.
8. **Exceptions explicit** — нестандартный override имеет причину и локальный scope.

Principles отличаются от methodology уровнем абстракции. BEM может сказать **как назвать** class, а principle «local by
default» объясняет **зачем** нужен predictable scope независимо от BEM/CSS Modules/Shadow DOM.

Хороший principle проверяем. Например, «не писать плохой CSS» бесполезно, а «не использовать ID selectors в component
styles» можно проверить stylelint rule. Другие invariants контролируются code review и architecture examples.

Principles также помогают миграциям. Команда может перейти с SCSS+BEM на CSS Modules или utilities, сохранив правила про
ownership, specificity, tokens и exceptions.

Слишком много principles превращаются в handbook, который никто не помнит. Лучше несколько правил с rationale, good/bad
examples и описанными exceptions.

На интервью: **CSS principles — устойчивые правила про scope, ownership, cascade и reuse, которые переживают смену
конкретного framework или naming methodology**.

</td></tr></table>

</details>

<details>
<summary>Когда отклонение от CSS methodology допустимо?</summary><br>
<table><tr><td>

**Короткий ответ**

Отклонение допустимо, если стандартный подход плохо решает конкретную задачу: интеграция с внешним UI kit, legacy-код,
performance-ограничение или нестандартный layout. Исключение должно быть локальным, объясненным и по возможности
задокументированным, иначе оно быстро становится новой неявной методологией.

**Полный ответ**

Отклонение допустимо, когда обычное правило **не решает реальную constraint** или создает больший риск, чем локальное
исключение. Важно отличать осознанное exception от удобного способа не следовать архитектуре.

Типичные причины:

- third-party widget не дает достаточного styling API;
- legacy markup пока нельзя изменить;
- browser bug требует workaround;
- performance measurement показал необходимость другого implementation;
- migration идет поэтапно и старый/new style systems временно сосуществуют;
- нестандартный layout действительно проще выразить иначе.

Например, override vendor CSS лучше ограничить wrapper/layer:

```css
@layer vendor, components, overrides;

@layer overrides {
    .payment-widget .vendor-button {
        min-inline-size: 10rem;
    }
}
```

чем добавлять глобальный `.vendor-button { ... }`, который станет скрытым contract для всего приложения.

Хорошее исключение имеет четыре свойства:

1. **Local scope** — понятно, какие элементы оно может затронуть.
2. **Rationale** — комментарий/issue объясняет, почему standard approach недостаточен.
3. **Owner/exit condition** — если workaround временный, понятно, когда его можно удалить.
4. **Не создает новый default** — один exception не означает, что теперь этот pattern разрешен везде.

Например:

```css
/* TODO(PROJ-123): remove after vendor exposes ::part(control) */
.checkout .third-party-control {
    /* narrow workaround */
}
```

Если исключение начинает повторяться в нескольких features, это сигнал пересмотреть methodology: возможно, правило не
отражает реальную architecture и новый pattern уже нужно оформить официально.

На интервью: **exception допустим при конкретной constraint, если он локализован, объяснен и имеет понятный lifecycle;
повторяющиеся exceptions — повод менять правило, а не плодить обходы**.

</td></tr></table>

</details>

<details>
<summary>Как выбрать CSS framework для проекта?</summary><br>
<table><tr><td>

**Короткий ответ**

CSS framework выбирают по требованиям продукта: скорость разработки, accessibility компонентов, кастомизация, bundle
size, качество документации, SSR-совместимость и связь с design system. Важно заранее решить, где команда следует
framework, а где пишет собственный слой, иначе проект обрастает хаотичными overrides.

**Полный ответ**

CSS framework выбирают не по популярности, а по **constraints продукта и команды**. Сначала полезно определить, что
именно нужно получить от framework: набор utilities, layout primitives, готовые accessible components, theming
infrastructure или полноценную design system.

Обычно оценивают несколько групп критериев.

**Product fit:**

- есть ли нужные components и states;
- насколько глубоко требуется brand customization;
- нужны ли SSR/hydration, RTL, responsive behavior и internationalization;
- какие browsers и input modes нужно поддерживать.

**Engineering fit:**

- bundle/runtime cost;
- качество TypeScript/API и документации;
- предсказуемость upgrades и release policy;
- возможность tree-shaking/code splitting;
- совместимость с текущим framework и build pipeline;
- тестируемость и удобство overrides.

**Design-system fit:**

- есть ли tokens и semantic theming API;
- можно ли менять typography, spacing, colors и states без копирования internal selectors;
- совпадают ли accessibility/interaction patterns с требованиями продукта.

Например, если библиотека требует такого override:

```css
.some-page .library-dialog > div:nth-child(2) button.primary {
    /* ... */
}
```

это плохой сигнал: application code зависит от private DOM structure library.

Перед выбором полезно сделать небольшой spike на 2–3 сложных сценариях: form с validation, dialog/overlay, table/grid,
dark theme, SSR. Именно на сложных components быстрее проявляются проблемы customization и integration.

Важно заранее определить **boundary**: где команда использует framework как public API, где разрешены wrappers/adapters
и где допустим собственный CSS. Иначе постепенно появляется второй неформальный framework из локальных overrides.

Lock-in сам по себе не всегда плох: готовая библиотека может экономить годы разработки. Риск начинается, когда замена
невозможна без переписывания business markup и application state. Поэтому полезнее оценивать не «есть ли dependency», а
насколько dependency контролирует architecture приложения.

На интервью: **выбор CSS/UI framework — это trade-off между delivery speed, accessibility/design-system coverage,
customization, runtime/build cost и долгосрочной стоимостью upgrades; проверять его лучше на реальных сложных сценариях,
а не по количеству stars**.

</td></tr></table>

</details>

<details>
<summary>Какие плюсы и минусы у БЭМ?</summary><br>
<table><tr><td>

**Короткий ответ**

БЭМ дает предсказуемые глобальные имена и явно показывает block, element и modifier. Цена — длинные class names,
дисциплина соглашений и возможное дублирование контекста там, где framework уже изолирует component styles.

**Полный ответ**

Сильная сторона БЭМ — предсказуемость **global CSS namespace**. По class name обычно видно, какому block принадлежит
element и является ли class вариантом состояния.

```css
.user-card {
}

.user-card__title {
}

.user-card--compact {
}
```

Плюсы:

- низкая и обычно одинаковая specificity;
- меньше зависимости от DOM nesting;
- class names служат документацией структуры component;
- global styles реже сталкиваются по случайно одинаковым именам;
- block проще переносить между страницами без page-specific selectors.

Например, selector:

```css
.user-card__title {
}
```

устойчивее к дополнительному wrapper, чем:

```css
.sidebar article > header > h2 {
}
```

Но цена тоже заметна.

**Длинные names.** В большой design system modifiers и nested concepts могут делать markup шумной.

**Ручная дисциплина.** Browser не запрещает случайно написать global `.title` или связать block с внешним DOM. БЭМ не
является настоящим scope mechanism.

**Избыточность при реальной encapsulation.** Если CSS Modules, Angular encapsulation или Shadow DOM уже обеспечивают
локальность selectors, повторение полного block prefix во всех classes может не давать прежней пользы.

**Не решает cascade architecture целиком.** БЭМ не определяет порядок layers, tokens, themes и ownership global styles.

Поэтому БЭМ особенно полезен там, где styles действительно живут в общем namespace. В component-scoped architecture
часто сохраняют идеи БЭМ — low specificity, явные states, независимость от DOM — но используют более короткие names.

На интервью: **БЭМ дает понятный naming contract и устойчивый global namespace, но требует дисциплины и может
дублировать работу framework-level style isolation; его ценность — в principles, а не в обязательной длине class name**.

</td></tr></table>

</details>

<details>
<summary>Чем CSS Modules, CSS-in-JS и utility-first CSS отличаются?</summary><br>
<table><tr><td>

**Короткий ответ**

CSS Modules генерируют локальные class names, CSS-in-JS связывает styles с JavaScript runtime или build step,
utility-first собирает UI из небольших готовых classes. Выбор влияет на isolation, runtime cost, theming, tooling,
server rendering и читаемость markup.

**Полный ответ**

Эти подходы решают разные части CSS architecture, поэтому их полезнее сравнивать не как три взаимоисключающих
«framework», а по **scope, generation и месту composition**.

### CSS Modules

CSS пишется в обычном файле, а build step преобразует локальные class names в уникальные identifiers:

```css
/* card.module.css */
.title {
    font-weight: 600;
}
```

Application импортирует mapping и получает compile/build-time isolation. Плюсы — обычный CSS model, хорошее browser
caching, отсутствие обязательного style runtime. Минусы — dynamic styling и cross-module composition требуют отдельных
patterns, а global styles все равно нужно проектировать отдельно.

### CSS-in-JS

Styles описываются из JavaScript/TypeScript API. Важно не сводить весь подход к runtime injection: одни libraries
генерируют styles во время выполнения, другие умеют static extraction/build-time output.

Плюсы:

- удобно связывать styles с component variants и typed API;
- colocated component code;
- powerful theming/composition abstractions.

Trade-offs зависят от реализации: runtime generation может стоить CPU и усложнять SSR/hydration, а build-time variants
уменьшают этот cost, но добавляют compiler/tooling constraints.

### Utility-first

Markup собирается из маленьких reusable classes:

```html
<button class="inline-flex items-center gap-2 rounded-md px-4 py-2">Save</button>
```

Composition переносится ближе к template. Это уменьшает число одноразовых selectors и делает allowed scales/tokens
видимыми через utility API. Цена — более насыщенная markup и необходимость отдельного решения для повторяющихся
component patterns.

Главные оси сравнения:

| Вопрос             | CSS Modules       | CSS-in-JS                | Utility-first               |
| ------------------ | ----------------- | ------------------------ | --------------------------- |
| Scope              | локальные classes | зависит от library       | utilities обычно глобальные |
| Runtime CSS cost   | обычно нет        | от нулевого до заметного | обычно нет                  |
| Dynamic variants   | через classes/CSS | часто очень удобно       | условная композиция classes |
| Markup verbosity   | низкая/средняя    | низкая                   | выше                        |
| Tooling dependency | build mapping     | library/compiler/runtime | generator/build tool        |

Подходы можно комбинировать: например CSS Modules для component styles, utilities для layout primitives и custom
properties для themes.

На интервью: **CSS Modules прежде всего решают local class scope, CSS-in-JS связывает styling API с JS execution/build
model, utility-first переносит composition в markup; выбирать нужно по runtime cost, theming, SSR, tooling и удобству
component ownership**.

</td></tr></table>

</details>

<details>
<summary>Какие плюсы и минусы у Tailwind-подхода?</summary><br>
<table><tr><td>

**Короткий ответ**

Utilities ускоряют композицию, ограничивают произвольные значения и удаляют неиспользуемые rules при сборке. Минусы —
шумная markup, необходимость соглашений для повторяющихся patterns и риск смешать design decisions со случайными
utilities без tokens и component boundaries.

**Полный ответ**

Tailwind — практическая реализация utility-first подхода: вместо создания selector почти для каждого component state
разработчик комбинирует готовые utilities непосредственно в markup.

```html
<button class="inline-flex items-center gap-2 rounded-md px-4 py-2 font-medium">Save</button>
```

Плюсы такого подхода:

- быстрый feedback без переключения между template и stylesheet;
- spacing, typography, colors и breakpoints можно ограничить общей шкалой;
- selectors не накапливают specificity и historical overrides;
- удаление component markup обычно удаляет и большую часть связанных styling references;
- responsive/state variants используют единый синтаксис.

Utility class также делает dependency локальной: увидев `gap-2` рядом с element, разработчик понимает источник spacing
без поиска selector в нескольких files.

Но есть trade-offs.

**Markup становится шумнее.** Сложный component может получить длинную строку classes, особенно при responsive/states.

**Повторение patterns.** Если одинаковая комбинация копируется десятки раз, нужен component boundary, template
abstraction или другой reuse mechanism. Иначе изменение pattern придется синхронизировать вручную.

**Arbitrary values могут разрушить system.** Возможность быстро написать произвольный размер полезна, но если `[37px]`
появляется повсюду, utility-first перестает ограничивать design decisions.

**Utilities не заменяют semantics.** Они хорошо описывают presentation, но состояние `danger` или `selected` все равно
должно иметь component API/semantic source of truth.

**Generated CSS зависит от source detection/configuration.** Динамически собранные class names могут быть невидимы build
tool, если generator не умеет их определить. Поэтому class construction должна соответствовать supported pattern.

Хорошая architecture обычно разделяет уровни: tokens определяют allowed values, utilities дают composition primitives,
components скрывают повторяющиеся product patterns.

На интервью: **Tailwind уменьшает custom selector/cascade overhead и ускоряет composition, но переносит complexity в
markup; качество решения зависит от tokens, component boundaries и дисциплины вокруг arbitrary/dynamic classes**.

</td></tr></table>

</details>

<details>
<summary>Как сделать theme и dark theme?</summary><br>
<table><tr><td>

**Короткий ответ**

Компоненты используют semantic custom properties, а theme переопределяет их на root container. Начальный выбор может
учитывать prefers-color-scheme, пользовательская настройка должна иметь приоритет и сохраняться. Проверяют contrast,
media assets и browser controls через color-scheme.

**Полный ответ**

Устойчивая theme architecture начинается с **semantic custom properties**. Component не должен знать, какой hex является
«dark blue»; он использует role вроде surface/text/action.

```css
:root {
    color-scheme: light;

    --color-surface: white;
    --color-text: #111827;
    --color-action: #2563eb;
}

[data-theme='dark'] {
    color-scheme: dark;

    --color-surface: #111827;
    --color-text: #f9fafb;
    --color-action: #60a5fa;
}

.card {
    color: var(--color-text);
    background: var(--color-surface);
}
```

`color-scheme` сообщает browser, какая схема поддерживается, чтобы встроенные controls, scrollbars и form elements могли
получить подходящее оформление.

System preference удобно использовать как **initial default**:

```css
@media (prefers-color-scheme: dark) {
    :root:not([data-theme]) {
        color-scheme: dark;
        --color-surface: #111827;
        --color-text: #f9fafb;
    }
}
```

Но явный выбор пользователя обычно должен иметь приоритет над OS setting. Его можно хранить в account preference или
local storage и ставить `data-theme` на root element.

Критический edge case — flash неправильной theme при initial render. Если HTML сначала рисуется light, а JavaScript
после hydration читает storage и переключает dark, пользователь увидит заметный flash. Решения:

- определить theme на server, если preference известна;
- применить маленький inline bootstrap script до первого paint;
- не скрывать весь document до загрузки приложения.

Dark theme — не просто инверсия colors. Нужно отдельно проверить:

- contrast текста, borders и disabled states;
- images/logos/illustrations;
- focus indicators;
- shadows и overlays;
- native controls;
- forced-colors/high-contrast modes.

Semantic tokens позволяют иметь больше двух themes без переписывания components: brand/theme меняет mapping, component
API остается тем же.

На интервью: **theme строят через semantic tokens/custom properties, system preference используют как default, explicit
user choice хранится отдельно и имеет приоритет; `color-scheme` и first-paint strategy являются частью полноценной dark
theme реализации**.

</td></tr></table>

</details>

<details>
<summary>Почему глобальные стили могут быть проблемой?</summary><br>
<table><tr><td>

**Короткий ответ**

Широкие selectors создают неявные зависимости, conflicts и regressions в далеких features. Global layer оставляют для
reset, tokens, typography и действительно общих primitives; component и feature styles ограничивают понятными
boundaries.

**Полный ответ**

Global CSS имеет самый широкий **blast radius**: один selector может изменить элементы в features, о которых автор rule
не знает.

Например:

```css
button {
    border: 0;
}

.content h2 {
    margin-block: 0;
}
```

Такие rules легко становятся неявным API всего приложения. Новый component добавляется через год и неожиданно зависит от
старого order/specificity.

Типичные проблемы:

- name collisions;
- regressions в удаленных features;
- зависимость от source order;
- specificity escalation;
- сложность удаления: непонятно, кто использует rule;
- тесты component могут не воспроизводить полный набор global dependencies.

Это не означает «global CSS запрещен». Есть вещи, которые по смыслу глобальны:

- reset/normalize;
- fonts;
- semantic design tokens;
- base typography;
- document-level theme;
- действительно общие utility/primitives.

Полезно выделить их явно:

```css
@layer reset, base, components, utilities;

@layer base {
    :root {
        --color-text: #111827;
    }

    body {
        margin: 0;
        font-family: system-ui, sans-serif;
    }
}
```

Component/feature styles при этом остаются внутри своего boundary.

Опасный pattern — использовать global stylesheet как место для «быстрого фикса», потому что local selector неудобно
переопределять. Со временем такой файл превращается в список exceptions, где любое изменение требует regression testing
всего приложения.

На интервью: **проблема global styles не в самом global scope, а в неявном ownership и большом blast radius; глобальными
стоит оставлять только действительно application-wide contracts, а feature/component rules локализовать**.

</td></tr></table>

</details>

<details>
<summary>Чем SCSS @import отличается от @use?</summary><br>
<table><tr><td>

**Короткий ответ**

Legacy @import глобально объединяет файлы, может загружать их повторно и создает конфликты имен.

**Полный ответ**

Sass `@import` — legacy module mechanism с **общим global namespace**. Импортированные variables, functions и mixins
становятся доступны без namespace, а один и тот же stylesheet может фактически загружаться несколько раз.

```scss
@import 'tokens';
@import 'buttons';

.button {
    color: $primary;
}
```

Из такого файла не видно, откуда пришел `$primary`, а два modules могут случайно объявить одинаковое имя.

Sass `@use` использует module system:

```scss
@use 'tokens';

.button {
    color: tokens.$primary;
}
```

Основные отличия:

- module загружается один раз;
- members доступны через namespace;
- private members не становятся случайным public API;
- dependencies проще анализировать tooling;
- module можно конфигурировать через `with (...)` при первом `@use`.

Для library facade есть `@forward`:

```scss
// _index.scss
@forward 'colors';
@forward 'spacing';
```

Consumer затем импортирует один public entry point.

По актуальной документации Sass, Sass `@import` deprecated начиная с Dart Sass 1.80.0; для нового Sass-кода используют
module system `@use`/`@forward`. Это относится именно к **Sass @import**, а не к стандартному CSS `@import` — у них
разные semantics.

Еще один practical difference: `@use` должен находиться до обычных style rules (кроме `@forward` и допустимой module
configuration), поэтому dependency graph становится более явным.

Migration не всегда сводится к замене строки `@import` на `@use`: код, который полагался на global variables/mixins,
нужно перевести на namespaces или осознанный `as *`, а public API library — оформить через `@forward`.

На интервью: **`@import` смешивает Sass modules в global namespace, `@use` загружает module один раз и дает explicit
namespace; `@forward` формирует public facade. Sass `@import` deprecated, CSS `@import` — отдельный механизм**.

</td></tr></table>

</details>

<details>
<summary>Какие есть способы изоляции стилей?</summary><br>
<table><tr><td>

**Короткий ответ**

Основные варианты:

**Полный ответ**

Style isolation бывает разной силы: от **соглашения именования** до настоящей browser boundary. Поэтому важно понимать,
какую проблему решает каждый механизм.

### Naming convention

BEM/feature prefix уменьшают collisions:

```css
.profile-card__title {
}
```

Но browser все еще видит global selector. Это discipline, а не физический scope.

### Angular ViewEncapsulation.Emulated

Angular по умолчанию переписывает component selectors и добавляет специальные attributes элементам template. Component
styles не должны матчить произвольные элементы в соседних templates, но global styles по-прежнему могут влиять на
component. Это framework-level emulation, не Shadow DOM.

### Shadow DOM

Native shadow root создает реальную selector boundary. Document selectors обычно не входят внутрь, внутренние styles не
выходят наружу. При этом остаются намеренные APIs: inheritance/custom properties, slots и `::part()`.

### CSS Modules

Build tool делает class names локальными для module:

```css
.title {
}
```

может скомпилироваться в уникальный generated class. Это хорошо решает collisions, но global reset/tokens все равно
существуют отдельно.

### Utility-first

Utilities уменьшают число custom selectors, но сами utility classes обычно находятся в общем namespace. Это другой
способ контролировать CSS surface, а не строгая encapsulation.

### Document boundary

Для недоверенного/полностью независимого content отдельный `iframe` дает гораздо более сильную document isolation, но
имеет цену: communication, sizing, accessibility integration и performance.

Также полезны architecture boundaries — отдельные feature entry points, cascade layers, stylelint rules. Они не создают
scope сами по себе, но предотвращают случайные cross-feature dependencies.

Выбор зависит от задачи: naming convention может быть достаточна для маленького статического сайта, CSS Modules/Angular
encapsulation удобны для application components, Shadow DOM — когда нужен web-component boundary с контролируемым public
styling API.

На интервью: **изоляция — это спектр: naming conventions < generated local scope/framework encapsulation < native Shadow
DOM/document boundary; tokens и global base styles при любом варианте требуют отдельного явного contract**.

</td></tr></table>

</details>

<details>
<summary>Какие плюсы и минусы готового UI Kit?</summary><br>
<table><tr><td>

**Короткий ответ**

Плюсы: единый дизайн, accessibility primitives, быстрый старт, готовые сложные компоненты и меньше дублирования.

**Полный ответ**

Готовый UI Kit покупает команде не просто CSS, а **готовые product primitives и накопленные решения**: component APIs,
states, keyboard interaction, overlays, forms, theming и документацию.

Плюсы:

- быстрее собирать типовые screens;
- единый visual language и behavior;
- меньше дублирования сложных controls;
- централизованные fixes и improvements;
- готовые primitives для focus/keyboard/accessibility — если library действительно качественно их реализует;
- проще распространять design-system changes через одну dependency.

Особенно заметна выгода на сложных components: dialog, combobox, date picker, table, menu, tooltip. Написать их
визуально несложно; поддержать keyboard model, focus management, positioning, touch и edge cases значительно дороже.

Минусы:

- dependency/upgrade cost;
- API ограничения и vendor lock-in;
- лишний code/CSS, если tree-shaking недостаточен;
- несовпадение design language с продуктом;
- сложные overrides, если library не дает tokens/public styling API;
- regressions при major migrations.

Важно не считать label «accessible» гарантией. Перед выбором проверяют реальные keyboard/focus behavior, ARIA semantics,
screen-reader scenarios и contrast.

Для Angular/SSR application полезный evaluation checklist:

1. Совместимые Angular/browser versions и понятный release policy.
2. SSR/hydration-safe overlays и DOM access.
3. Forms/control integration.
4. Theming через public API/tokens, а не private selectors.
5. Tree-shaking/lazy-loading сложных components.
6. RTL/i18n.
7. Testability и стабильные public contracts.

Wrapping каждого UI Kit component собственным «универсальным wrapper» тоже может стать проблемой: такой слой часто
скрывает новые возможности library и удваивает API surface. Adapter полезен там, где есть настоящий application
contract, а не автоматически вокруг каждой button.

Перед adoption полезен spike на нескольких самых сложных product scenarios и небольшой upgrade experiment.

На интервью: **UI Kit ускоряет delivery и централизует сложные UI/accessibility primitives, но добавляет dependency,
upgrade и customization cost; выбирать нужно по качеству public API, theming, accessibility и integration, а не только
по внешнему виду demo**.

</td></tr></table>

</details>

### CSS Rendering и Performance

<details>
<summary>Что такое critical CSS?</summary><br>
<table><tr><td>

**Короткий ответ**

Critical CSS — минимальный набор стилей, нужный для первого видимого экрана. Его можно встроить в HTML или выделить
отдельно, чтобы браузер быстрее показал initial view. В Angular SSR/prerender сценариях это может улучшить perceived
performance, но усложняет build pipeline, cache и диагностику визуальных regressions.

**Полный ответ**

Critical CSS — это минимальный набор styles, без которого browser не может корректно показать **первый meaningful
view**. Идея не в том, чтобы «встроить весь CSS в HTML», а в том, чтобы не заставлять first render ждать большой
stylesheet, если большая его часть нужна только ниже fold или на других routes.

Упрощенная схема:

1. Browser получает HTML.
2. Находит render-blocking stylesheet.
3. До построения styled/rendered representation должен получить и разобрать CSS.
4. Только после этого first paint может использовать нужные styles.

Если критичные rules маленькие, их можно inline-ить:

```html
<style>
    .app-shell {
        display: grid;
        min-block-size: 100dvh;
    }

    .hero {
        min-block-size: 20rem;
    }
</style>
```

а non-critical CSS загружать так, чтобы он не блокировал именно initial render. Просто оставить большой external
stylesheet\nrender-blocking и дополнительно inline-ить кусок из него недостаточно.

Потенциальные плюсы:

- меньше round trips на пути к first render;
- быстрее появляется above-the-fold content;
- можно улучшить perceived performance и иногда LCP.

Но есть и цена.

**HTML становится тяжелее.** Inline CSS повторяется в каждом document response и хуже использует отдельный browser
cache.

**Extraction сложнее.** Build должен понимать, какие rules действительно нужны конкретному route/initial state.

**Есть риск рассинхронизации.** Critical и full CSS не должны давать разные layout/state, иначе появятся FOUC или layout
shift.

**Слишком большой inline block вреден.** Он увеличивает HTML и может задержать parsing/transfer вместо выигрыша.

Для SPA/Angular приложение обычно важнее сначала измерить bottleneck. Если основной LCP тормозит image, data или long JS
task, critical CSS не даст магического ускорения. В SSR/prerender сценарии extraction особенно полезен, когда initial
HTML уже содержит meaningful content.

Также critical CSS не равен «CSS для viewport 1366×768». Initial view зависит от route, responsive state, theme, fonts и
user preferences, поэтому production extraction часто консервативнее теоретического минимума.

На интервью: **critical CSS сокращает render-blocking путь для первого экрана, но увеличивает complexity и может
ухудшить cache/maintainability; сначала измеряют bottleneck, затем оптимизируют только реально критичные styles**.

</td></tr></table>

</details>

<details>
<summary>Что такое reflow/layout?</summary><br>
<table><tr><td>

**Короткий ответ**

Layout вычисляет геометрию render tree: размеры и координаты элементов. Изменение ширины, шрифта или структуры может
потребовать пересчета части или всей страницы. Стоимость растет с размером и связанностью layout.

**Полный ответ**

Layout — этап rendering pipeline, на котором browser вычисляет **геометрию boxes**: их размеры и положение с учетом
display mode, containing blocks, intrinsic sizes, fonts, constraints и других layout rules.

Например, изменение width parent может потребовать пересчитать не только его самого:

```js
panel.style.width = '50%';
```

Если от ширины panel зависят grid tracks, wrapping текста и размеры descendants, invalidation распространяется дальше по
layout tree.

Не каждое CSS-изменение вызывает layout. Например, изменение только background color обычно требует paint, но не новой
геометрии. А свойства вроде:

- width/height;
- margin/padding/border;
- position offsets;
- font metrics;
- DOM insertion/removal;

часто влияют именно на geometry.

Важно различать **layout invalidation** и фактический пересчет. Browser старается batching-ить работу до момента, когда
она нужна для следующего frame.

Проблема появляется, когда JavaScript после write сразу требует актуальную geometry:

```js
element.style.width = '20rem';
const width = element.offsetWidth;
```

Чтобы вернуть корректный `offsetWidth`, engine может быть вынужден синхронно завершить style/layout раньше
запланированного. Если такой pattern повторяется в цикле, получается forced synchronous layout/layout thrashing.

Стоимость зависит не только от числа nodes. На нее влияют layout model, dependency graph, fonts, intrinsic sizing,
containment и то, насколько широко распространилась invalidation.

Поэтому правило «layout всегда пересчитывает всю страницу» неверно. Engines умеют делать частичный re-layout, а свойства
`contain` могут ограничивать влияние subtree.

На интервью: **layout/reflow — пересчет geometry boxes; дорого не само наличие layout, а большой affected subtree и
частые forced synchronous recalculations, особенно при чередовании DOM writes и geometry reads**.

</td></tr></table>

</details>

<details>
<summary>Почему GPU не делает любую анимацию бесплатной?</summary><br>
<table><tr><td>

**Короткий ответ**

Compositor может дешево перемещать готовый layer, но его сначала нужно rasterize и хранить в GPU memory. Большие layers,
filters, uploads и частые изменения content создают overhead. Производительность подтверждают trace, а не наличием
transform: translateZ(0).

**Полный ответ**

GPU полезен прежде всего там, где browser может переиспользовать уже подготовленное изображение layer и изменить его при
compositing. Но до этого content нужно style/layout-ить, paint-ить, rasterize-ить и разместить в памяти.

Типичный удачный случай:

```css
.card {
    transition:
        transform 200ms,
        opacity 200ms;
}

.card:hover {
    transform: translateY(-0.25rem);
    opacity: 0.9;
}
```

Если engine вынес card в подходящий compositor layer, отдельные frames могут обновляться без нового layout и без
перерисовки всего содержимого.

Но «есть GPU» не означает «работа бесплатна».

**Layer нужно создать и rasterize.** Большая поверхность требует CPU/GPU work до первого composite.

**Layers занимают memory.** Сотни promoted элементов могут ухудшить performance и вызвать дополнительный raster/cache
pressure.

**Texture upload стоит времени.** Если content постоянно меняется, готовую texture нельзя просто двигать бесконечно.

**Filters и большие blur/shadow могут быть дороги.** Даже если часть работы выполняется GPU, пикселей все равно много.

**Compositing тоже имеет цену.** Engine должен собрать layers, учесть clipping, transforms, opacity и overlaps.

**Promotion не гарантируется API.** Browser сам выбирает compositing strategy; `transform: translateZ(0)` или
`will-change` — не контракт «включить GPU».

Также frame может быть потерян из-за JavaScript/main-thread work, даже если сама animation property compositor-friendly.

Правильная стратегия — смотреть Performance/Layers tooling и измерять конкретную сцену на target devices.

На интервью: **GPU ускоряет отдельные raster/compositing workloads, но layers требуют rasterization, memory и
compositing work; compositor-friendly property уменьшает часть pipeline, а не делает frame бесплатным**.

</td></tr></table>

</details>

<details>
<summary>Что делают <code>contain</code> и <code>content-visibility</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

contain ограничивает влияние layout, paint, size или style элемента на остальную страницу. content-visibility: auto
позволяет пропускать rendering вне viewport, сохраняя content для поиска и accessibility tree. Для стабильной прокрутки
часто задают contain-intrinsic-size.

**Полный ответ**

`contain` позволяет явно сказать browser, что определенные аспекты subtree **не влияют на остальную страницу**. Это дает
engine возможность сильнее локализовать style/layout/paint work.

Основные виды containment включают:

- `size` — внешний размер не зависит от descendants;
- `inline-size` — containment по inline axis;
- `layout` — внутренний layout изолирован от внешнего;
- `paint` — descendants не рисуются за пределами containment box;
- `style` — некоторые style effects/counters scoped внутри subtree.

Например:

```css
.widget {
    contain: layout paint;
}
```

Но containment меняет semantics, поэтому ставить `contain: strict` на все подряд нельзя. Size containment, например,
может изменить вычисление размеров, если element не имеет подходящих explicit/intrinsic dimensions.

`content-visibility: auto` решает более high-level задачу для большого off-screen content:

```css
.feed-section {
    content-visibility: auto;
    contain-intrinsic-size: auto 30rem;
}
```

Browser применяет containment и может **пропускать rendering work**, включая layout/paint contents, пока section не
становится relevant пользователю. Это особенно полезно для длинных documents/feed sections.

Важный nuance: `content-visibility: auto` не равен `display: none`. Даже когда rendering содержимого пропущен, оно
остается semantic content документа: browser должен сохранять его для возможностей вроде find-in-page, tab navigation и
accessibility semantics.

`contain-intrinsic-size` дает placeholder/intrinsic estimate, чтобы off-screen section не схлопывалась до нуля и
scrollbar не прыгал при первом реальном layout. Вариант с `auto` позволяет использовать remembered size после того, как
element уже был отрендерен.

Есть и другой режим:

```css
.panel[hidden] {
    content-visibility: hidden;
}
```

Он ведет себя иначе: skipped content не должен участвовать в user-agent features вроде tab navigation/find-in-page.

Практически `content-visibility: auto` стоит применять к достаточно крупным самостоятельным sections. На маленьких
components overhead и complexity могут не окупиться.

На интервью: **`contain` вручную ограничивает dependency subtree, а `content-visibility: auto` позволяет browser
временно пропускать rendering неактуального content; при `auto` semantic/accessibility presence сохраняется, а
`contain-intrinsic-size` стабилизирует geometry**.

</td></tr></table>

</details>

<details>
<summary>Что такое repaint?</summary><br>
<table><tr><td>

**Короткий ответ**

Paint рисует пиксели для фона, текста, border, shadow и других визуальных свойств. Он может выполняться без нового
layout, если геометрия не изменилась. Большие painted areas и сложные эффекты увеличивают стоимость.

**Полный ответ**

Repaint — разговорное название повторного **paint** для области, чья визуальная часть изменилась, но geometry может
остаться прежней.

Например:

```css
.button.is-active {
    background: tomato;
}
```

Если размер и position button не меняются, новый layout обычно не нужен, но browser должен обновить ее visual output.

На paint stage engine формирует drawing commands для:

- backgrounds;
- text;
- borders;
- shadows;
- images;
- decorations.

Дальше эти commands могут rasterize-иться в pixels/tiles, а затем compositor собирает итоговый frame. Конкретное
разделение paint/raster/composite зависит от browser engine, поэтому полезно мыслить pipeline как модель, а не как
жесткие три функции.

Стоимость repaint зависит от **painted area и эффекта**, а не только от числа измененных properties. Маленькая смена
color на icon обычно дешева; большой blurred shadow/filter поверх viewport может быть заметно дороже.

Browser также умеет invalidation: при изменении одного element не обязательно repaint-ить весь document. Но large
overlapping areas, clipping и effects могут расширить affected region.

Paint можно увидеть в Performance tooling/paint flashing. Оптимизация без measurement часто приводит к лишним hacks.

На интервью: **repaint — повторная отрисовка visual pixels/paint commands без обязательного пересчета geometry; его цена
зависит от площади, effects и того, какую region engine признал invalid**.

</td></tr></table>

</details>

<details>
<summary>Что такое compositing?</summary><br>
<table><tr><td>

**Короткий ответ**

Compositing собирает ранее нарисованные слои в итоговый кадр, применяя трансформации и прозрачность. Эту работу часто
можно передать compositor thread/GPU. Но создание и хранение слоев расходует память.

**Полный ответ**

Compositing — этап, на котором browser собирает **ранее подготовленные painted/rasterized surfaces** в итоговый frame.

Упрощенно pipeline можно представить так:

```text
style -> layout -> paint -> raster -> composite
```

Но реальные engines могут делать часть работы параллельно и хранить content tiles/layers сложнее этой схемы.

Compositor особенно полезен, когда visual content не нужно рисовать заново, а достаточно изменить положение/opacity
готовой surface:

```css
.toast {
    transform: translateY(var(--offset));
    opacity: var(--opacity);
}
```

Если element находится на подходящем compositor layer, следующий frame может свестись к обновлению transform/opacity и
сборке layers.

Но layer — не бесплатная оптимизация:

- surface занимает memory;
- ее нужно rasterize;
- большие textures нужно хранить/upload-ить;
- overlaps/clip/filter могут усложнить composition;
- слишком много layers создают overhead.

Важно также не считать DOM element и compositor layer одним и тем же. Engine сам строит internal layer structure и может
объединять или разделять content по своим heuristics.

Поэтому «compositing происходит на GPU» тоже слишком грубое утверждение. GPU часто участвует в raster/composite, но
browser architecture и fallback path зависят от platform/engine.

На интервью: **compositing собирает готовые surfaces/layers в frame и иногда позволяет менять transform/opacity без
layout/paint, но promotion и hardware acceleration определяет browser, а layers имеют memory/raster cost**.

</td></tr></table>

</details>

<details>
<summary>Чем reflow отличается от repaint?</summary><br>
<table><tr><td>

**Короткий ответ**

Reflow пересчитывает геометрию и обычно приводит к последующему paint. Repaint меняет пиксели без обязательного
пересчета размеров. Compositing может обновить итоговый кадр без обоих этапов для подходящих свойств.

**Полный ответ**

Reflow/layout и repaint/paint меняют разные части rendering pipeline.

**Layout/reflow** отвечает за geometry:

- где находится box;
- какого он размера;
- как распределено доступное место;
- где переносятся строки;
- как вычисляются tracks/flex sizes.

**Paint/repaint** отвечает за visual appearance уже известной geometry:

- color/background;
- border;
- text drawing;
- shadow;
- images и decorations.

Например:

```js
element.style.width = '20rem';
```

изменяет geometry и обычно требует layout, после которого affected content может потребовать paint.

А:

```js
element.style.backgroundColor = 'tomato';
```

обычно не меняет geometry и может ограничиться paint.

Есть и третий важный путь — **compositing**. Для некоторых transforms/opacity browser может переиспользовать уже
rasterized layer и собрать новый frame без нового layout и без repaint его contents.

Полезная модель:

```text
geometry changed
  -> style/layout
  -> usually paint
  -> composite

visual pixels changed, geometry same
  -> paint
  -> composite

only compositor state changed
  -> composite
```

Это не абсолютная таблица CSS properties. Реальный engine может принять другое решение из-за layer structure, filters,
containment или implementation details. Поэтому списки «property X всегда вызывает только paint» полезны как ориентир,
но не как specification guarantee.

На интервью: **reflow пересчитывает geometry, repaint обновляет visual output без обязательного layout, compositing
может переиспользовать готовые surfaces; layout обычно дороже из-за dependency geometry, но оптимизировать нужно по
trace**.

</td></tr></table>

</details>

<details>
<summary>Какие CSS-свойства чаще вызывают layout?</summary><br>
<table><tr><td>

**Короткий ответ**

Свойства размеров и геометрии: width, height, margin, padding, border, position offsets, font metrics и изменения DOM.
Точная область пересчета зависит от layout и containment. Проверять нужно в Performance panel.

**Полный ответ**

Layout нужен, когда изменение может поменять **геометрию** element или его соседей/descendants. Чаще всего это свойства
размеров, spacing, positioning и font metrics.

Типичные примеры:

- `width`, `height`, `min-*`, `max-*`;
- `margin`, `padding`, `border-width`;
- `top`, `right`, `bottom`, `left` для positioned elements;
- `display`, `position`;
- свойства Grid/Flexbox, меняющие tracks или распределение свободного места;
- `font-size`, `font-family`, `line-height`, если меняются text metrics;
- добавление/удаление DOM nodes.

Например:

```js
panel.style.width = '30rem';
```

может изменить ширину panel, перенос текста и размеры descendants, поэтому browser должен пересчитать affected layout.

Но список нельзя воспринимать как таблицу «property X всегда вызывает полный reflow страницы». Engine делает
invalidation и может пересчитать только часть layout tree. На scope влияют:

- тип layout;
- dependency между parent/child sizes;
- intrinsic sizing;
- containment;
- изменившийся subtree;
- implementation конкретного browser.

Например, `contain: layout` или `contain: size` может уменьшить область dependency, если semantics component позволяют
использовать containment.

Есть отдельная проблема **forced synchronous layout**. Browser обычно старается отложить geometry work до следующего
frame, но JavaScript может потребовать актуальный размер сразу:

```js
box.style.width = '20rem';
console.log(box.offsetWidth);
```

Тогда engine может выполнить style/layout немедленно, чтобы вернуть корректное значение.

Поэтому производительность оценивают не по одной строке CSS, а по trace: сколько layout events произошло, сколько они
заняли и какой subtree был затронут.

На интервью: **layout чаще вызывают свойства, меняющие geometry или layout dependencies; важно различать обычную
invalidation и forced synchronous layout, а реальный scope пересчета подтверждать Performance tooling**.

</td></tr></table>

</details>

<details>
<summary>Какие CSS-свойства чаще вызывают paint?</summary><br>
<table><tr><td>

**Короткий ответ**

Цвета, backgrounds, borders, shadows и часть filters обычно требуют paint, но не layout. Чем больше область и сложнее
эффект, тем дороже операция. Реальная pipeline зависит от браузера и layer structure.

**Полный ответ**

Paint нужен, когда geometry может остаться прежней, но меняется **визуальное содержимое pixels**.

Типичные кандидаты:

- `color` и `background-*`;
- `border-color` / часть border styling;
- `box-shadow`;
- `text-shadow`;
- gradients;
- outlines/decorations;
- часть filter/effect scenarios.

Например:

```css
.button.is-active {
    background: tomato;
    color: white;
}
```

Размер button может не измениться, но browser должен обновить ее visual output.

Цена paint зависит не столько от имени property, сколько от **области и сложности эффекта**. Перекрасить маленькую icon
обычно дешево. Большой blur/shadow или effect на большую часть viewport может быть заметно дороже.

Paint также связан с invalidation regions: engine старается перерисовать только нужную область, но overlaps, clipping,
filters и layer structure могут расширить work.

Важно не превращать списки вроде «background = paint» в specification guarantee. Rendering engines меняются, некоторые
эффекты могут быть cached или обработаны иначе, а animation конкретного property может иметь отдельную optimized path.

Практический способ проверить:

1. записать Performance trace;
2. найти Paint events;
3. посмотреть paint duration/affected region;
4. при необходимости включить Paint flashing/Layers tooling.

Если animation можно выразить через compositor-friendly transform/opacity без изменения pixels, browser иногда способен
обойти новый paint. Но это зависит от compositing setup.

На интервью: **paint чаще нужен при изменении visual pixels без новой geometry; его стоимость определяется площадью,
effects и invalidation region, поэтому проверять нужно реальный browser trace, а не только property checklist**.

</td></tr></table>

</details>

<details>
<summary>Почему <code>transform</code> и <code>opacity</code> обычно лучше для анимаций?</summary><br>
<table><tr><td>

**Короткий ответ**

Они часто применяются на этапе compositing без повторного layout и paint содержимого. Это уменьшает работу main thread и
делает кадры стабильнее. Гарантии нет: сложная сцена и лишние layers тоже могут быть дорогими.

**Полный ответ**

`transform` и `opacity` удобны для animation потому, что browser **часто может** менять их на compositor stage, не
пересчитывая geometry и не перерисовывая содержимое element для каждого frame.

Например:

```css
.card {
    transition:
        transform 180ms,
        opacity 180ms;
}

.card.is-leaving {
    transform: translateY(0.5rem);
    opacity: 0;
}
```

Если card находится на подходящей composited surface, frame может свестись к изменению transform/alpha этой surface и
повторному composite.

Сравните с animation ширины:

```css
.card {
    transition: width 180ms;
}
```

Изменение `width` влияет на geometry, поэтому может потребовать layout, затем paint и composite на каждом frame.

Однако формулировка «transform и opacity всегда выполняются на GPU» неверна.

- Browser сам решает, создавать ли отдельный layer.
- Layer сначала нужно paint/rasterize.
- Большие surfaces расходуют memory.
- Filters, clipping, descendants и overlaps могут усложнить pipeline.
- Одновременно тяжелый JavaScript на main thread все равно способен испортить responsiveness.
- Изменение content внутри layer может потребовать repaint/rasterization.

Есть и semantic difference: `transform` меняет visual position, но не участвует в обычном document flow. Если соседние
elements должны реально перестроиться, transform может быть просто неправильным инструментом.

Поэтому transform/opacity — хороший default для purely visual motion/fades, а не универсальная замена layout animations.

На интервью: **transform/opacity часто позволяют ограничить update compositing stage и избежать layout/paint contents,
но это browser optimization, а не гарантия GPU; применять их нужно там, где visual transform соответствует semantics
UI**.

</td></tr></table>

</details>

<details>
<summary>Что выполняется на CPU, а что может уйти на GPU?</summary><br>
<table><tr><td>

**Короткий ответ**

JavaScript, style calculation и layout в основном выполняются CPU/main thread. GPU часто ускоряет rasterization и
compositing слоев. Он не делает произвольную CSS-анимацию бесплатной и не исправляет long JavaScript tasks.

**Полный ответ**

У web rendering нет простой границы «CSS = GPU, JavaScript = CPU». Работа распределяется между main thread, compositor,
raster workers и GPU process в зависимости от browser architecture.

Упрощенная модель:

**Main thread / CPU** обычно занимается:

- JavaScript;
- style calculation;
- layout;
- построением paint records/display lists;
- частью DOM/event work.

**Raster/compositor infrastructure** может выполнять:

- rasterization tiles;
- загрузку/хранение textures;
- transforms и blending composited surfaces;
- final composition frame.

GPU часто ускоряет rasterization и compositing, но детали зависят от engine/platform. Поэтому лучше говорить «может быть
hardware accelerated», а не «это CSS-свойство выполняется на GPU».

Например, animation `transform` может быть compositor-friendly:

```css
.panel {
    transform: translateX(var(--x));
}
```

но если content panel постоянно меняется, browser все равно может repaint/rasterize surface.

Обратный пример: heavy JavaScript loop:

```js
while (performance.now() - start < 100) {
    // blocking work
}
```

не становится быстрее от GPU. Main thread остается занят, input/event handling и часть rendering pipeline могут
задерживаться.

Еще один trade-off — memory. Promotion большого количества elements в layers может снизить main-thread paint work, но
увеличить GPU/shared memory и compositing overhead.

Поэтому optimization strategy:

1. найти bottleneck в Performance trace;
2. понять, это scripting, style/layout, paint/raster или composite;
3. исправлять именно этот этап.

На интервью: **CPU/main thread обычно отвечает за JS, style и layout; GPU/compositor может ускорять raster/composite, но
граница implementation-specific. Hardware acceleration не исправляет long JS tasks и сама имеет memory/compositing
cost**.

</td></tr></table>

</details>

<details>
<summary>Что такое compositor layer?</summary><br>
<table><tr><td>

**Короткий ответ**

Это поверхность, которую браузер может независимо перемещать и смешивать при сборке кадра. Layers полезны для
анимируемых элементов, fixed content и video. Каждый слой требует памяти и может увеличить raster/compositing work.

**Полный ответ**

Compositor layer — внутренняя browser surface, которую engine может **rasterize отдельно и затем независимо
compositить** при сборке frame.

Важно: compositor layer не равен DOM element.

Один DOM subtree может попасть в одну surface, несколько elements могут быть объединены, а часть subtree может получить
отдельный layer из-за video, transform, scrolling, stacking/effects или других engine-specific причин.

Полезный сценарий — moving UI:

```css
.drawer {
    transform: translateX(var(--offset));
}
```

Если drawer уже rasterized в отдельной surface, compositor может двигать готовое изображение, не заставляя browser
перерисовывать все descendants для каждого frame.

Плюсы независимого layer:

- animation transform/opacity иногда обходится без layout/paint contents;
- repaint одного layer может меньше затрагивать соседние surfaces;
- часть work может происходить независимо от main-thread rendering.

Цена:

- layer занимает memory;
- его нужно rasterize;
- large surfaces создают texture/tile cost;
- слишком много layers увеличивают compositing complexity;
- при изменении содержимого surface может потребоваться новый raster.

Также отдельный layer способен менять практическое поведение stacking/overlap optimizations, поэтому искусственно
«промоутить» все elements бессмысленно.

В DevTools Layers/Performance можно посмотреть, какие surfaces создал конкретный browser и почему. Именно это надежнее
догадок по CSS source.

На интервью: **compositor layer — browser-managed raster surface для независимого compositing; он может ускорить visual
updates, но имеет memory/raster cost и не имеет отношения один-к-одному с DOM nodes**.

</td></tr></table>

</details>

<details>
<summary>Что такое layer promotion?</summary><br>
<table><tr><td>

**Короткий ответ**

Браузер решает вынести элемент в отдельный compositor layer из-за transform, animation или других эвристик. Разработчик
может подсказать намерение через will-change, но итог контролирует engine. Promotion нужно подтверждать Layers panel.

**Полный ответ**

Layer promotion — ситуация, когда browser решает разместить content в **отдельной composited surface/layer**, чтобы
обрабатывать его независимо от части остальной страницы.

Причины могут включать:

- active transform/animation;
- video/canvas и другие special content types;
- scrolling/fixed content;
- overlap/stacking requirements;
- hints вроде `will-change`;
- внутренние heuristics engine.

Разработчик не управляет promotion напрямую через стандартный API. Даже популярный hack:

```css
.element {
    transform: translateZ(0);
}
```

не означает стандартизированную команду «создать GPU layer». Browser имеет право выбрать другую strategy.

Зачем promotion вообще полезен? Например, menu, который постоянно двигается:

```css
.menu {
    transform: translateY(var(--offset));
}
```

может быть rasterized заранее, а animation frames будут менять только положение surface.

Но promotion имеет startup cost: layer нужно подготовить, rasterize и сохранить в memory. Поэтому promotion в момент
первого frame animation тоже может вызвать jank — одна из причин, зачем существует `will-change` как advance hint.

Over-promotion вреден: десятки/сотни больших layers расходуют memory и увеличивают raster/composite work.

Проверять результат нужно через browser tooling, а не по наличию transform в stylesheet.

На интервью: **layer promotion — browser decision вынести content в отдельную composited surface; это optimization
heuristic, не гарантированный эффект конкретного CSS hack, и его выгода всегда сравнивается с memory/raster overhead**.

</td></tr></table>

</details>

<details>
<summary>Что делает <code>will-change</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Он заранее сообщает браузеру, какое свойство скоро изменится, чтобы подготовить оптимизацию. Использовать его следует
незадолго до анимации и для ограниченного числа элементов. После завершения долгой подготовки hint можно убрать.

**Полный ответ**

`will-change` — это **hint user agent**, какие свойства или тип поведения скоро изменятся. Он позволяет browser заранее
выполнить потенциально дорогую подготовку к update.

Например:

```css
.card.is-about-to-animate {
    will-change: transform;
}
```

Browser может заранее выбрать подходящую rendering strategy, подготовить compositing resources или выполнить другую
оптимизацию до начала animation.

Ключевое слово — **может**. Спецификация не требует конкретной optimization и тем более не обещает отдельный GPU layer.
Разные browsers и даже разные ситуации в одном browser могут использовать hint по-разному.

Правильный lifecycle обычно выглядит так:

1. определить реальную performance проблему;
2. незадолго до animation добавить `will-change`;
3. дать browser немного времени подготовиться;
4. выполнить animation;
5. убрать hint, когда постоянная оптимизация больше не нужна.

Например:

```js
card.addEventListener('pointerenter', () => {
    card.style.willChange = 'transform';

    requestAnimationFrame(() => {
        card.classList.add('is-open');
    });
});

card.addEventListener('transitionend', () => {
    card.style.willChange = 'auto';
});
```

В реальном component lifecycle timing может быть другим; смысл в том, чтобы не держать hint бесконечно без причины.

Еще один nuance: `will-change` может заранее создавать side effects, связанные с property. Например, для properties,
которые при non-initial value создают stacking context, browser может создать его заранее. MDN отдельно предупреждает об
этом.

Значения включают `auto`, `scroll-position`, `contents` и имена animatable features/properties.

На интервью: **`will-change` заранее сообщает browser о будущем изменении, но не диктует конкретную optimization; его
используют точечно после measurement и обычно включают незадолго до изменения, а не держат глобально постоянно**.

</td></tr></table>

</details>

<details>
<summary>Почему <code>will-change</code> нельзя ставить на все элементы?</summary><br>
<table><tr><td>

**Короткий ответ**

Браузер может создать слишком много слоев и потратить GPU memory. Это увеличивает rasterization, compositing и иногда
ухудшает производительность сильнее исходной проблемы. will-change — точечный hint, а не reset.

**Полный ответ**

`will-change` может заставить browser **дольше сохранять подготовленные optimization resources**, поэтому массовое
использование способно сделать страницу медленнее, а не быстрее.

Например, такой rule — антипаттерн:

```css
* {
    will-change: transform;
}
```

или:

```css
.card {
    will-change: transform;
}
```

если на странице тысячи cards, которые почти никогда не анимируются.

Почему это плохо:

**Memory.** Browser может держать дополнительные surfaces/layers/resources.

**Raster/compositing overhead.** Больше независимых surfaces означает больше работы по их подготовке и сборке.

**Optimization перестает быть временной.** Browser обычно сам включает/убирает internal optimizations по необходимости,
а permanent `will-change` говорит, что изменение ожидается постоянно.

**Visual side effects.** Некоторые hints могут заранее повлиять на stacking context/rendering behavior.

MDN рекомендует использовать `will-change` sparingly и как last resort для уже найденной performance проблемы, а не как
premature optimization.

Практический pattern:

```js
function prepare(element) {
    element.style.willChange = 'transform';
}

function cleanup(element) {
    element.style.willChange = 'auto';
}
```

При этом не обязательно буквально переключать property для каждой короткой transition: если component постоянно и часто
анимируется, trade-off может быть другим. Решение принимают по measurement.

Также нельзя считать отсутствие `will-change` упущенной оптимизацией: modern browsers уже сами применяют rendering
heuristics. Спецификация описывает property именно как advance hint, а не обязательный механизм layer creation.

На интервью: **массовый `will-change` тратит memory/resources и может увеличить compositing complexity; это точечный
advance hint для измеренной проблемы, а не performance reset для всей страницы**.

</td></tr></table>

</details>

<details>
<summary>Почему <code>top/left</code> часто хуже для анимаций, чем <code>transform</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Offsets меняют геометрию positioned element и могут запускать layout и paint. Transform обычно перемещает готовый слой
на этапе compositing. Итог зависит от элемента, поэтому анимацию измеряют.

**Полный ответ**

`top`/`left` меняют **layout position** positioned element, поэтому animation этих offsets может потребовать layout и
последующий paint на каждом frame. `transform` меняет visual transform уже после layout и часто может обрабатываться на
compositor stage.

Например:

```css
/* geometry меняется */
.box {
    position: relative;
    left: 0;
    transition: left 200ms;
}

.box.is-open {
    left: 10rem;
}
```

Для такого transition browser должен учитывать новое положение box в layout model.

Вариант с transform:

```css
.box {
    transform: translateX(0);
    transition: transform 200ms;
}

.box.is-open {
    transform: translateX(10rem);
}
```

не меняет положение element в normal flow. Если browser может переиспользовать rasterized surface, animation иногда
ограничивается compositing.

Но «transform всегда быстрее» — слишком сильное правило.

**Semantics важнее optimization.** Если соседние elements действительно должны перестроиться, transform даст визуальное
смещение без изменения layout и будет неправильным решением.

**Promotion не гарантирован.** Browser сам выбирает layer strategy.

**Большие layers тоже дороги.** Moving huge surface может стоить заметного compositing/raster memory.

**Visual quality может отличаться.** Fractional transforms иногда меняют rasterization текста/edges; это нужно
проверять.

Поэтому для decorative motion, drawer, tooltip, toast, drag preview и fade/slide effects transform обычно хороший
default. Для настоящего layout transition сначала стоит проверить, нельзя ли изменить product interaction или
использовать современный механизм animation layout с приемлемой стоимостью.

На интервью: **`top`/`left` меняют geometry и часто ведут к layout/paint, а `transform` меняет visual presentation и
часто может остаться на compositing stage; выбирать transform нужно только когда visual movement соответствует
semantics**.

</td></tr></table>

</details>

<details>
<summary>Почему <code>box-shadow</code> и <code>filter</code> могут быть дорогими?</summary><br>
<table><tr><td>

**Короткий ответ**

Они требуют вычисления пикселей вокруг элемента, размытия и дополнительных offscreen surfaces. Большой blur radius и
анимация на крупной области особенно дороги. Иногда дешевле использовать подготовленный asset или меньшую область.

**Полный ответ**

`box-shadow` и `filter` могут быть дорогими, потому что их стоимость зависит от **числа обрабатываемых pixels**, blur
radius, размера области и частоты обновления.

Например, большой shadow:

```css
.card {
    box-shadow: 0 2rem 6rem rgb(0 0 0 / 0.35);
}
```

может заставить engine обрабатывать область заметно больше самого card. Чем больше blur/spread и painted area, тем выше
стоимость raster/paint.

С `filter: blur(...)` ситуация похожа:

```css
.backdrop {
    filter: blur(20px);
}
```

Blur требует учитывать соседние pixels для каждого output pixel. На большой surface и особенно при animation это может
стать bottleneck.

Важно не сводить правило к «shadow всегда CPU paint, filter всегда GPU». Современный browser может использовать разные
optimized paths, offscreen surfaces и hardware acceleration. Даже GPU shader остается вычислительной работой, и большой
blur может выйти за frame budget.

Особенно рискованные сценарии:

- animation blur radius;
- shadow/filter на fullscreen surface;
- несколько overlapping translucent layers;
- effect на content, который сам постоянно меняется;
- большие retina/high-density surfaces.

Практические способы уменьшить cost:

- уменьшить blur radius и affected area;
- не анимировать expensive effect каждый frame, если тот же visual result можно получить через opacity/transform;
- вынести static glow/shadow в pseudo-element и анимировать его opacity;
- использовать заранее подготовленный asset, если это действительно дешевле и не ухудшает responsive quality;
- измерять в Performance panel на target devices.

Например:

```css
.card::before {
    position: absolute;
    inset: 0;
    box-shadow: 0 2rem 6rem rgb(0 0 0 / 0.35);
    content: '';
    opacity: 0;
    transition: opacity 200ms;
}

.card:hover::before {
    opacity: 1;
}
```

Здесь сложный shadow можно rasterize как более стабильный visual layer, а animation свести к opacity — если конкретный
browser действительно выберет подходящую compositing strategy.

На интервью: **дорогими являются не названия `box-shadow`/`filter` сами по себе, а большая pixel area, blur и частые
updates; оптимизацию подтверждают trace, а не предположением CPU vs GPU**.

</td></tr></table>

</details>

<details>
<summary>Что такое layout thrashing?</summary><br>
<table><tr><td>

**Короткий ответ**

Это повторное чередование DOM writes и layout reads, вынуждающее браузер синхронно пересчитывать геометрию много раз за
кадр. Проблема часто возникает в циклах. Чтения и записи нужно группировать.

**Полный ответ**

Layout thrashing — это серия **forced synchronous layouts**, возникающая при чередовании DOM/style writes и geometry
reads в одном task/цикле.

Плохой pattern:

```js
for (const item of items) {
    item.style.width = `${container.offsetWidth}px`;
}
```

На первой итерации browser читает `offsetWidth`. После записи `style.width` layout становится dirty. На следующей
итерации снова нужен актуальный `offsetWidth`, поэтому engine может синхронно применить pending style changes и
выполнить layout. Цикл превращается в:

```text
read -> write -> forced layout -> write -> forced layout -> ...
```

Это хуже обычного layout, потому что browser теряет возможность batching-ить работу до конца JavaScript task/начала
следующего frame.

Layout-triggering reads могут включать, в зависимости от ситуации:

- `offsetWidth` / `offsetHeight`;
- `clientWidth` / `clientHeight`;
- `getBoundingClientRect()`;
- часть computed style reads;
- другие geometry APIs, которым нужен актуальный layout.

Правильная стратегия — **read first, write later**:

```js
const width = container.offsetWidth;

for (const item of items) {
    item.style.width = `${width}px`;
}
```

Теперь geometry read выполняется один раз до invalidating writes.

Еще лучше — по возможности вообще не вычислять layout из JavaScript, если задачу можно выразить CSS:

```css
.list {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
}
```

Современный Chrome DevTools умеет отдельно подсвечивать forced reflow/forced synchronous layout в Performance trace, что
помогает найти call stack, который инициировал проблему.

На интервью: **layout thrashing — repeated write/read cycles, которые заставляют browser делать layout синхронно много
раз вместо одного batched calculation; основной прием — сгруппировать reads перед writes и уменьшить JS-driven
geometry**.

</td></tr></table>

</details>

<details>
<summary>Как избежать layout thrashing?</summary><br>
<table><tr><td>

**Короткий ответ**

Сначала прочитать необходимые размеры, затем пакетно изменить DOM. Для кадра использовать requestAnimationFrame, для
списков — class changes вместо множества inline writes. Профилировщик покажет forced synchronous layout.

**Полный ответ**

Главное правило — **не чередовать geometry reads и DOM/style writes**.

Плохой код:

```js
for (const item of items) {
    item.classList.add('expanded');
    console.log(item.offsetHeight);
}
```

Каждый class write может invalidate layout, а следующий `offsetHeight` требует актуальную geometry.

Лучше сначала собрать reads:

```js
const heights = items.map((item) => item.offsetHeight);

items.forEach((item, index) => {
    item.style.setProperty('--previous-height', `${heights[index]}px`);
    item.classList.add('expanded');
});
```

Практические приемы:

1. **Batch reads, затем batch writes.** Не смешивать их в одном tight loop.
2. **Кэшировать geometry**, если значение не обязано быть пересчитано после каждого write.
3. **Использовать CSS layout** вместо ручного JS sizing, когда это возможно.
4. **Менять class/state целиком**, а не делать десятки последовательных inline writes.
5. **Использовать ResizeObserver** для реакции на реальное изменение size вместо polling/частых manual reads.
6. **Профилировать**, потому что не каждый geometry read обязательно вызывает layout: проблема возникает, когда layout
   уже invalidated и read требует свежего значения.

`requestAnimationFrame` полезен для синхронизации visual updates с frame, но сам по себе **не лечит thrashing**:

```js
requestAnimationFrame(() => {
    element.style.width = '20rem';
    console.log(element.offsetWidth); // все еще write -> read
});
```

Внутри одного callback по-прежнему можно принудительно запустить synchronous layout.

Если нужно разделить работу между frames/tasks, важно понимать UX cost: перенос write на следующий frame может добавить
visual latency. Поэтому first choice — правильно упорядочить reads/writes, а не механически добавлять timers.

На интервью: **избегают thrashing через read-before-write batching, CSS-native layout и кэширование geometry;
`requestAnimationFrame` помогает планировать frame work, но не отменяет forced layout при write-then-read внутри
callback**.

</td></tr></table>

</details>

<details>
<summary>Почему чтение <code>offsetWidth</code> после записи стилей может быть проблемой?</summary><br>
<table><tr><td>

**Короткий ответ**

После write вычисленные размеры становятся устаревшими. Чтение offsetWidth требует актуального значения и заставляет
браузер немедленно завершить style/layout вместо отложенной пакетной работы. Повторение этого паттерна создает forced
reflow.

**Полный ответ**

После изменения DOM/style browser обычно не обязан немедленно пересчитывать layout. Он может пометить geometry как dirty
и выполнить style/layout позже, ближе к rendering update.

Например:

```js
element.style.width = '20rem';
```

может только invalidate layout.

Но следующая строка требует **свежего вычисленного значения**:

```js
const width = element.offsetWidth;
```

Чтобы вернуть корректный `offsetWidth`, browser может быть вынужден прямо внутри JavaScript выполнить pending style
recalculation и layout. Это называют forced synchronous layout/forced reflow.

Само единичное чтение не обязательно проблема. Дорого становится, когда pattern повторяется:

```js
for (const item of items) {
    item.style.width = `${item.offsetWidth + 10}px`;
}
```

Здесь каждая итерация потенциально создает новый write -> read dependency.

Лучше:

```js
const widths = items.map((item) => item.offsetWidth);

items.forEach((item, index) => {
    item.style.width = `${widths[index] + 10}px`;
});
```

Все reads используют еще актуальную geometry до того, как writes сделали layout dirty.

Nuance: browser rendering pipeline оптимизирован и implementation-specific. Не каждое обращение к `offsetWidth`
запускает новый layout: если geometry уже актуальна, read может быть дешевым. Проблема именно в том, что **pending
invalidation + layout-dependent read** заставляет engine синхронизироваться раньше, чем он планировал.

В Performance trace стоит искать Layout/Recalculate Style рядом с JavaScript call stack; современные Chrome DevTools
также имеют Forced Reflow insight для таких случаев.

На интервью: **`offsetWidth` после layout-invalidating write может заставить browser немедленно завершить style/layout;
поэтому geometry читают до writes и избегают повторяющихся write-read cycles**.

</td></tr></table>

</details>

<details>
<summary>Как DevTools Performance помогает искать reflow/repaint?</summary><br>
<table><tr><td>

**Короткий ответ**

Запись trace показывает scripting, style recalculation, layout, paint и compositing по кадрам. Можно открыть дорогой
event, увидеть call stack и affected nodes. Paint flashing и Layers дополняют анализ.

**Полный ответ**

Performance panel показывает временную линию frame/runtime work: JavaScript, style recalculation, layout, paint,
raster/compositing-related activity и long tasks.

Базовый workflow:

1. открыть Performance;
2. записать interaction, где виден jank;
3. остановить trace;
4. найти длинный frame/task;
5. раскрыть события `Recalculate Style`, `Layout`, `Paint` и связанные call stacks;
6. проверить affected nodes/regions и повторить experiment после изменения кода.

Для layout проблем важно смотреть не только total time, но и **почему layout начался**. Forced synchronous layout часто
можно связать с конкретным JavaScript read вроде `offsetWidth` после DOM write. В актуальном Chrome DevTools есть Forced
Reflow insight, который помогает выделить такие call stacks.

Для paint можно использовать дополнительные rendering tools, например Paint flashing: browser подсвечивает regions,
которые реально перерисовываются. Это помогает увидеть неожиданно большую invalidation area.

Layers/compositing tooling полезен, когда проблема связана с animation:

- создан ли отдельный compositor layer;
- насколько он большой;
- не стало ли layers слишком много;
- происходит ли повторный raster вместо cheap composite.

Пример diagnostic sequence:

```text
janky click
  -> long task
  -> Layout 22ms
  -> call stack
  -> getBoundingClientRect()
  -> перед ним class/style write
  -> forced synchronous layout
```

После fix нужно записать **новый trace**, а не считать изменение успешным по коду. Performance optimization — это
hypothesis -> measurement -> change -> measurement.

Также полезно тестировать CPU throttling/медленные target devices: проблема, незаметная на developer laptop, может
сильно влиять на interaction latency у пользователя.

На интервью: **DevTools Performance позволяет связать дорогой style/layout/paint event с конкретным frame и call stack;
forced reflow, paint flashing и Layers помогают определить тип bottleneck, а результат fix подтверждают повторным
trace**.

</td></tr></table>

</details>

<details>
<summary>Что такое FPS?</summary><br>
<table><tr><td>

**Короткий ответ**

FPS — число отображенных кадров в секунду. Низкий или нестабильный FPS заметен как рывки анимации и scrolling. Важно
смотреть не только среднее, но и пропущенные кадры.

**Полный ответ**

FPS, frames per second, — сколько **готовых кадров реально отображается за секунду**. Для UI важен не только высокий
average FPS, но и равномерность frame delivery: редкие длинные frames заметны как jank даже при хорошем среднем
значении.

Важно отличать FPS от refresh rate display.

- 60 Hz display дает browser примерно 60 возможностей обновить экран в секунду.
- 120 Hz — примерно 120 возможностей.
- Application может выдавать меньше кадров, если не успевает подготовить их вовремя.
- Отрисовывать «90 FPS» на 60 Hz display обычно не означает, что пользователь увидит 90 уникальных refreshes.

Например, при 60 Hz последовательность durations:

```text
16ms, 16ms, 16ms, 70ms, 16ms, 16ms
```

имеет всего один тяжелый frame, но именно он создаст заметный рывок.

Поэтому performance analysis смотрит не только на число FPS, но и на:

- dropped/missed frames;
- long frames;
- main-thread long tasks;
- style/layout/paint cost;
- responsiveness во время scroll/input.

FPS также зависит от типа content. Static page не обязана постоянно «держать 60 FPS»: если ничего не меняется, browser
может вообще не строить новые frames. Метрика становится важной при animations, scrolling, dragging, games и других
continuous visual updates.

На high-refresh displays требования жестче. UI, который стабильно укладывается в 16 ms, может уже не выдавать новый
frame на каждый refresh при 120 Hz.

Практически FPS измеряют вместе с Performance trace/frame timeline, а не одной средней цифрой.

На интервью: **FPS показывает частоту реально отображаемых frames, но smoothness определяется еще и равномерностью frame
times; refresh rate задает возможности display, а application может пропускать их, если rendering work не укладывается в
доступный интервал**.

</td></tr></table>

</details>

<details>
<summary>Почему 60 FPS означает бюджет около 16.6ms на кадр?</summary><br>
<table><tr><td>

**Короткий ответ**

Секунда делится на 60 интервалов: примерно 1000 / 60 = 16.6ms. В этот бюджет входят input, JavaScript, style, layout,
paint и compositing. На дисплеях 120Hz бюджет еще меньше.

**Полный ответ**

Display с refresh rate 60 Hz обновляется примерно 60 раз в секунду:

```text
1000 ms / 60 ≈ 16.67 ms
```

Поэтому, если application хочет подготовить **новый frame к каждому refresh**, вся необходимая работа должна уложиться
примерно в этот интервал.

В frame могут попадать:

- input/event handling;
- JavaScript;
- style calculation;
- layout;
- paint/raster work;
- compositing;
- browser/OS overhead.

Важно: 16.67 ms — не гарантированный «CPU budget для вашего JavaScript». Часть интервала уже может быть занята browser,
другими tasks и rendering work. Поэтому practical target для application code обычно должен иметь запас.

Для 120 Hz окно вдвое меньше:

```text
1000 ms / 120 ≈ 8.33 ms
```

Для 144 Hz:

```text
1000 ms / 144 ≈ 6.94 ms
```

Отсюда две важные вещи.

**Нельзя hardcode-ить animation шаг на 16.6 ms.** На 120/144 Hz animation иначе будет двигаться с неправильной
скоростью.

**Один long task легко съедает несколько frames.** Например, 50 ms blocking JavaScript при 60 Hz перекрывает примерно
три refresh intervals.

```text
50 / 16.67 ≈ 3
```

При этом browser scheduling не обязан идеально совпадать с простой арифметикой: реальные frame boundaries, compositor
work и OS scheduling сложнее. 16.67 ms — удобная модель budget, а не жесткий SLA.

Для animation progress лучше использовать elapsed time/timestamp, а не «прибавлять один фиксированный шаг на каждый
callback».

На интервью: **60 Hz дает около 16.67 ms между refresh opportunities, 120 Hz — около 8.33 ms; это общий frame interval,
а не полностью доступный JS budget, поэтому work нужно минимизировать и рассчитывать animation по времени, а не по
фиксированному числу кадров**.

</td></tr></table>

</details>

<details>
<summary>Как <code>requestAnimationFrame</code> помогает с анимациями?</summary><br>
<table><tr><td>

**Короткий ответ**

Callback вызывается перед следующим paint и синхронизирует обновление с refresh cycle. Браузер может приостанавливать
его в фоновой вкладке. Тяжелая работа внутри callback все равно блокирует кадр.

**Полный ответ**

`requestAnimationFrame(callback)` просит browser вызвать callback **перед следующим repaint**, когда наступит подходящий
animation frame. Это связывает JavaScript animation с refresh cycle display лучше, чем произвольный таймер.

Базовый loop:

```js
let start;

function animate(timestamp) {
    start ??= timestamp;

    const elapsed = timestamp - start;
    const progress = Math.min(elapsed / 300, 1);

    element.style.transform = `translateX(${progress * 200}px)`;

    if (progress < 1) {
        requestAnimationFrame(animate);
    }
}

requestAnimationFrame(animate);
```

Есть несколько важных свойств API.

**Вызов one-shot.** Один `requestAnimationFrame()` планирует один callback. Для следующего frame его нужно запросить
снова.

**Частота обычно соответствует display refresh rate.** На 120/144 Hz callbacks могут приходить чаще, чем на 60 Hz.

**Нужно использовать timestamp/elapsed time.** Если просто прибавлять фиксированное расстояние на каждый callback,
animation ускорится на high-refresh display.

**Background tabs обычно throttled/paused.** Большинство browsers приостанавливает `requestAnimationFrame` в background
tabs или hidden iframes, что экономит CPU/battery.

Но `requestAnimationFrame` не делает тяжелую работу дешевой:

```js
requestAnimationFrame(() => {
    doExpensiveWorkFor40Ms();
});
```

Такой callback все равно может пропустить frame. API помогает **schedule-ить** visual work, но не ускоряет JavaScript,
layout или paint.

Он также не лечит layout thrashing автоматически:

```js
requestAnimationFrame(() => {
    element.style.width = '20rem';
    console.log(element.offsetWidth);
});
```

write -> geometry read внутри callback все еще может вызвать forced synchronous layout.

Если в одном frame зарегистрировано несколько rAF callbacks, browser может передать им одинаковый frame timestamp. Это
еще одна причина строить animation от времени, а не от количества callback calls.

Для declarative transitions/animations лучше часто оставить animation CSS/Web Animations engine; `requestAnimationFrame`
особенно полезен, когда visual state зависит от JavaScript simulation, pointer/scroll state, canvas или custom timing.

На интервью: **`requestAnimationFrame` синхронизирует JS update с animation frames и обычно с refresh rate display, но
он one-shot и не создает бесплатный performance budget; progress считают по timestamp, а тяжелый JS или forced layout
внутри callback все равно вызывают jank**.

</td></tr></table>

</details>

### CSS rendering pipeline

<details>
<summary>Что такое FOUC и как его уменьшить?</summary><br>
<table><tr><td>

**Короткий ответ**

FOUC, Flash of Unstyled Content, возникает, когда HTML уже отрисован, а нужные CSS или fonts еще не применились.
Помогают critical CSS, корректное размещение stylesheet, preload важных fonts, стабильные fallback fonts и отказ от
поздней загрузки базовых стилей через JavaScript. В Angular также важно, чтобы server-rendered HTML и client styles
давали согласованный first render.

**Полный ответ**

FOUC — это момент, когда пользователь успевает увидеть документ до применения ожидаемых styles. Обычно проблема
возникает не потому, что CSS "медленный" сам по себе, а потому что critical styles стали доступны слишком поздно:
stylesheet загружается после первого render, подключается через JavaScript, спрятан за цепочкой `@import` или разбит
так, что базовый layout приезжает отдельным поздним chunk.

Например, такой подход повышает риск FOUC:

```html
<script>
    import('/styles/theme.js').then(({loadStyles}) => loadStyles());
</script>
```

Если эти styles определяют базовую typography, размеры и layout, browser уже может показать HTML в user-agent styles, а
после загрузки CSS резко перестроить страницу.

Практически помогают:

- подключать critical stylesheet обычным `<link rel="stylesheet">` как можно раньше в `<head>`;
- избегать длинных CSS dependency chains через `@import`;
- inline только небольшой действительно critical CSS, а не весь bundle;
- не откладывать базовые styles до client-side initialization;
- preload использовать только для реально приоритетных ресурсов, иначе он конкурирует за bandwidth;
- для fonts подбирать `font-display` и fallback с близкими metrics, чтобы уменьшить FOIT/FOUT и layout shift.

FOUC и FOUT связаны, но это не одно и то же: **FOUC относится к styles страницы в целом, FOUT — к временному показу
fallback font вместо web font**.

В SSR/Angular приложении отдельный edge case — разные styles между server и client. Если server HTML уже выглядит одним
образом, а client после hydration подключает другой theme или поздний style chunk, пользователь увидит flash даже при
быстром network.

Искать проблему удобно с throttling в DevTools: отключить cache, замедлить network/CPU и посмотреть waterfall вместе с
screenshots. Так видно, какой именно resource приходит после первого paint.

На интервью: **FOUC уменьшают не "магическим preload всего", а тем, что critical styles делают доступными до первого
render и не меняют базовый visual contract поздно на client**.

</td></tr></table>

</details>

<details>
<summary>Как подключение custom fonts влияет на performance?</summary><br>
<table><tr><td>

**Короткий ответ**

Custom fonts могут задерживать отображение текста, влиять на LCP и вызывать FOUT или FOIT. Нужно выбирать WOFF2,
font-display, preload только критичных начертаний, subset и fallback stack с близкими метриками. Чем больше font files и
weights, тем выше риск медленного first render.

**Полный ответ**

Custom font добавляет отдельный network и rendering dependency. Browser сначала должен понять, что конкретный face
нужен, загрузить font file, распарсить его и затем перерисовать текст. Поэтому влияние зависит не только от размера
файла, но и от того, **когда browser обнаруживает font и что показывает до его загрузки**.

Пример:

```css
@font-face {
    font-family: 'App Sans';
    src: url('/fonts/app-sans-latin.woff2') format('woff2');
    font-display: swap;
    font-weight: 400;
    font-style: normal;
}

body {
    font-family: 'App Sans', system-ui, sans-serif;
}
```

При `font-display: swap` browser быстро показывает fallback, а затем заменяет его web font. Это уменьшает риск invisible
text, но может вызвать FOUT и layout shift, если metrics сильно отличаются.

Для production обычно полезно:

1. использовать WOFF2;
2. не грузить начертания и character sets, которые не нужны странице;
3. делать subset по языкам и при необходимости применять `unicode-range`;
4. preload только font, который действительно нужен above the fold;
5. настроить долгий immutable cache для versioned font files;
6. подобрать fallback font с похожими metrics.

Для уменьшения CLS можно точнее согласовать fallback через metric overrides:

```css
@font-face {
    font-family: 'App Sans Fallback';
    src: local('Arial');
    size-adjust: 98%;
    ascent-override: 92%;
    descent-override: 24%;
    line-gap-override: 0%;
}
```

Preload не бесплатен: если preload-нуть пять weights "на всякий случай", они могут вытеснить CSS, JavaScript или LCP
image из network priority. Еще один частый промах — preload одного URL, а CSS затем запрашивает другой из-за неверного
`crossorigin`, format или path, и получается двойная загрузка.

На интервью: **оптимизация fonts — это баланс между временем появления текста, visual stability и качеством typography;
ключевые инструменты — subset, `font-display`, разумный preload и metric-compatible fallback**.

</td></tr></table>

</details>

<details>
<summary>Что такое CSSOM и почему CSS может блокировать рендеринг?</summary><br>
<table><tr><td>

**Короткий ответ**

CSSOM — object model разобранных CSS rules. Браузеру нужен CSSOM, чтобы вычислить стили и построить render tree, поэтому
внешний stylesheet обычно является render-blocking resource для первого render.

**Полный ответ**

CSSOM — представление загруженных и разобранных CSS rules, с которым browser работает при selector matching, cascade и
вычислении styles.

Упрощенно:

```text
CSS bytes -> parsing -> CSSOM
DOM + CSSOM -> computed styles -> layout/paint
```

Пока critical stylesheet не загружен и не разобран, browser не может надежно вычислить final styles для первого render.
Поэтому обычный stylesheet в `<head>`:

```html
<link
    href="/app.css"
    rel="stylesheet"
/>
```

обычно задерживает first paint. При этом HTML parser может продолжать строить DOM; "render-blocking" не означает, что
вообще вся работа browser остановлена.

Задержку увеличивают:

- большой CSS bundle;
- slow origin/CDN;
- цепочки `@import`;
- styles, которые загружаются только после выполнения JavaScript;
- слишком большое количество route-independent CSS, хотя экран использует малую часть.

Не каждый stylesheet одинаково блокирует render. Например, stylesheet с media condition может не блокировать текущий
viewport так же, как unconditional critical CSS:

```html
<link
    href="/print.css"
    media="print"
    rel="stylesheet"
/>
```

Critical CSS может уменьшить время до первого meaningful render:

```html
<style>
    .app-shell {
        min-height: 100vh;
    }
</style>
<link
    href="/app.css"
    rel="stylesheet"
/>
```

Но aggressive inlining имеет trade-off: inline CSS увеличивает HTML и хуже переиспользуется из browser cache между
страницами. Поэтому цель — inline минимальный critical subset, а не весь stylesheet.

На интервью: **CSS блокирует render потому, что browser нужен результат cascade/computed styles до отрисовки;
оптимизация состоит в сокращении critical CSS path, а не просто в уменьшении количества CSS файлов**.

</td></tr></table>

</details>

<details>
<summary>Что такое render tree?</summary><br>
<table><tr><td>

**Короткий ответ**

Render tree — полезная концептуальная модель видимых layout/paint объектов, полученных из DOM и computed styles.
`display: none` не создает layout box, хотя node остается в DOM.

**Полный ответ**

Render tree часто объясняют как промежуточное представление между DOM/CSSOM и layout: browser берет DOM nodes, вычисляет
для них styles и создает internal objects, которые реально участвуют в rendering.

Концептуально:

```text
DOM + CSSOM
    ↓
computed styles
    ↓
render/layout objects
    ↓
layout -> paint -> composite
```

Важно не воспринимать render tree как один стандартизованный JavaScript-доступный объект: современные browser engines
могут хранить rendering data иначе. Для интервью это **модель**, которая помогает объяснить, почему DOM node не всегда
равен layout box.

Например:

```css
.hidden {
    display: none;
}
```

Element остается в DOM и доступен JavaScript, но не создает обычный layout box и не занимает место.

А при:

```css
.invisible {
    visibility: hidden;
}
```

место в layout сохраняется, хотя содержимое не рисуется обычным образом.

Есть и другие edge cases:

- pseudo-elements `::before` / `::after` могут создавать visual content, которого нет отдельным DOM node;
- `display: contents` может убрать собственный principal box элемента, оставив children участвовать в layout;
- text nodes тоже превращаются во внутренние layout objects;
- fixed/absolute positioned elements участвуют в rendering, хотя выпадают из normal flow.

Поэтому фраза "render tree содержит только видимые DOM nodes" слишком грубая. Точнее сказать: **browser строит internal
rendering representation на основе DOM и computed styles, а создание layout boxes зависит от display model и других
properties**.

На интервью хороший пример — сравнить `display: none` и `visibility: hidden`: DOM остается в обоих случаях, но их
участие в layout/paint разное.

</td></tr></table>

</details>

<details>
<summary>Чем layout, paint и compositing отличаются друг от друга?</summary><br>
<table><tr><td>

**Короткий ответ**

Layout, или reflow, вычисляет размеры и положение элементов. Paint превращает styled boxes, text, borders и shadows в
paint commands/rasterized content. Compositing собирает слои в итоговый кадр и иногда позволяет обновить кадр без нового
layout и paint.

**Полный ответ**

Это разные этапы rendering pipeline, и цена изменения зависит от того, до какого этапа browser должен вернуться.

**Layout** вычисляет geometry:

```css
.card {
    width: 50%;
    padding: 1rem;
}
```

Если изменить `width`, browser может потребоваться пересчитать размеры и положение этого элемента и зависимых элементов.

**Paint** определяет, как уже рассчитанные boxes выглядят: background, text, border, shadow и другие visual effects.
Например, изменение `background-color` обычно не меняет geometry, но требует repaint.

**Compositing** объединяет готовые layers в финальный frame. Изменения `transform` или `opacity` часто удается
обработать на compositor stage, если нужный content уже находится в подходящем layer.

Упрощенная стоимость:

```text
geometry change -> style -> layout -> paint -> composite
visual change   -> style -> paint -> composite
layer transform -> style -> composite
```

Это не жесткая таблица для всех browsers. Engine может оптимизировать invalidation, а compositor-only behavior зависит
от layer promotion, размера элемента, memory pressure и конкретного property.

Практический анти-паттерн:

```js
for (const item of items) {
    item.style.width = item.offsetWidth + 1 + 'px';
}
```

Здесь запись style чередуется с layout read, и browser может многократно форсировать synchronous layout. Лучше сначала
собрать measurements, затем сделать writes.

Также "GPU accelerated" не означает "бесплатно": много promoted layers потребляют memory, а большие translucent layers
могут быть дорогими для raster/composite.

На интервью: **сначала назвать роль каждого этапа, затем показать, что performance зависит от invalidation scope и
частоты изменений, а не от списка "хороших" и "плохих" CSS properties в вакууме**.

</td></tr></table>

</details>

<details>
<summary>Что такое Critical Rendering Path?</summary><br>
<table><tr><td>

**Короткий ответ**

Critical Rendering Path — цепочка работы, необходимой до появления начального контента: получить critical HTML/CSS,
построить DOM/CSSOM, вычислить styles, выполнить layout, paint и compositing. Blocking resources, parser-blocking
scripts и long tasks могут удлинять этот путь.

**Полный ответ**

Critical Rendering Path, CRP, описывает зависимости, которые должны быть обработаны до того, как browser сможет показать
пользователю начальный UI.

Упрощенная схема:

```text
HTML request
  ↓
HTML parsing -> DOM
       ↘ discover CSS -> CSSOM
DOM + CSSOM -> computed styles
             -> layout
             -> paint
             -> composite
             -> pixels
```

JavaScript может вмешиваться в этот path. Обычный synchronous script во время parsing останавливает HTML parser до
выполнения script:

```html
<script src="/app.js"></script>
```

`defer` позволяет продолжить parsing и выполнить script после построения документа, а `async` выполняется, когда
загрузка завершена, без сохранения порядка относительно других async scripts. Для application entrypoint выбор должен
соответствовать dependency model, а не правилу "async всегда быстрее".

CRP также связан с resource discovery. Если critical CSS или LCP image обнаруживается только после выполнения client
JavaScript, browser начинает загружать его позднее.

Практические способы сокращения path:

- быстрый server response и streaming там, где это оправдано;
- раннее обнаружение critical CSS;
- минимизация parser/render-blocking dependencies;
- `defer`/modules для scripts, которым не нужно блокировать parsing;
- preload только ресурсов, приоритет которых browser иначе определит слишком поздно;
- уменьшение long tasks перед first render.

Важно различать метрики. Улучшение CRP может ускорить FCP/LCP, но "меньше requests" не гарантирует лучший результат:
один огромный bundle может быть хуже нескольких хорошо приоритизированных chunks.

На интервью: **CRP — это dependency chain до pixels; оптимизировать нужно measured bottleneck в waterfall/main thread, а
не количество тегов само по себе**.

</td></tr></table>

</details>

<details>
<summary>Что такое render-blocking resources?</summary><br>
<table><tr><td>

**Короткий ответ**

Render-blocking resources задерживают первый render, пока browser не сможет применить или выполнить необходимый
resource. Обычно critical stylesheets блокируют render, а synchronous scripts в parsing path могут дополнительно
задерживать DOM и styles processing.

**Полный ответ**

Resource называют render-blocking, если browser откладывает initial rendering, пока этот resource не будет обработан.

Классический пример — stylesheet:

```html
<link
    href="/app.css"
    rel="stylesheet"
/>
```

Browser старается не показать страницу в заведомо неправильных styles, поэтому critical CSS должен быть загружен и
разобран до первого render.

Scripts имеют другой механизм: обычный script во время HTML parsing является **parser-blocking**. Он останавливает
parser, а значит косвенно может задержать и render:

```html
<script src="/vendor.js"></script>
```

Для некритичного JavaScript чаще подходит:

```html
<script
    defer
    src="/analytics.js"
></script>
```

или module script, который имеет defer-like execution semantics.

CSS можно разделять по conditions:

```html
<link
    href="/screen.css"
    rel="stylesheet"
/>
<link
    href="/print.css"
    media="print"
    rel="stylesheet"
/>
```

`print.css` не является таким же critical resource для screen rendering.

Типичные ошибки:

- добавлять `preload` всем assets и создавать priority contention;
- загружать base CSS через runtime JavaScript;
- считать любой JavaScript "render-blocking" без различия parser/execution behavior;
- дробить CSS настолько сильно, что появляется длинная waterfall chain.

Проверять нужно через Network + Performance: какой request реально находится на critical path и что изменилось в FCP/LCP
после оптимизации.

На интервью: **stylesheets и scripts блокируют разные части pipeline; важно объяснить, что именно блокируется и почему,
а затем выбрать `defer`, media conditions, critical CSS или preload по конкретной зависимости**.

</td></tr></table>

</details>

<details>
<summary>Как улучшить scroll performance?</summary><br>
<table><tr><td>

**Короткий ответ**

Нужно уменьшить работу во время scroll: избегать тяжелых handlers и forced layout, виртуализировать большие списки,
снижать paint cost и по возможности отдавать visual effects browser/CSS. Passive listeners помогают там, где event может
блокировать native scrolling, но не делают тяжелый handler быстрым.

**Полный ответ**

Scroll jank появляется, когда browser не успевает подготовить следующий frame: main thread занят JavaScript,
style/layout, paint или слишком тяжелой raster/compositing work.

Первое правило — не выполнять лишнюю работу на каждый `scroll`:

```js
window.addEventListener('scroll', () => {
    const rect = panel.getBoundingClientRect();
    panel.style.height = rect.height + 1 + 'px';
});
```

Такой handler одновременно читает layout и пишет style, что может создавать forced synchronous layout.

Если нужно реагировать на положение элементов, часто лучше `IntersectionObserver`:

```js
const observer = new IntersectionObserver(([entry]) => {
    entry.target.classList.toggle('is-visible', entry.isIntersecting);
});

observer.observe(card);
```

Для `touchstart` / `touchmove` / `wheel` passive listener сообщает browser, что handler не вызовет `preventDefault()`:

```js
element.addEventListener('touchmove', onMove, {passive: true});
```

Это может позволить browser начать scrolling без ожидания handler. Но `passive: true` **не уменьшает CPU cost самого
handler**.

Другие практические меры:

- виртуализировать тысячи rows/cards;
- не делать state update/change detection на каждый pixel scroll;
- использовать `requestAnimationFrame` для visual updates, если они действительно должны следовать frame cadence;
- уменьшать большие blur/shadow/filter regions;
- проверять sticky/parallax на low-end devices;
- применять `content-visibility` или containment там, где они реально уменьшают off-screen work;
- для простых scroll-linked effects рассмотреть native CSS scroll-driven animations, если target browsers подходят.

Throttle/debounce полезны не всегда: throttle уменьшает частоту тяжелой бизнес-логики, но visual animation обычно лучше
синхронизировать с `requestAnimationFrame`.

В Angular отдельная проблема — listener может провоцировать слишком частые application updates. Стоит отделять raw
scroll signal от редких semantic state changes и обновлять UI только когда значение действительно изменилось.

На интервью: **scroll performance диагностируют по main-thread flame chart и frames, затем уменьшают JS/layout/paint
work; passive listeners — только один точечный инструмент**.

</td></tr></table>

</details>

<details>
<summary>Почему не стоит использовать transition: all?</summary><br>
<table><tr><td>

**Короткий ответ**

`transition: all` делает transition контракт неявным: любое новое transitionable property может неожиданно начать
анимироваться, включая дорогие layout/paint changes. Лучше перечислять свойства явно.

**Полный ответ**

`transition: all` означает: "если изменится любое property, которое browser умеет transition-ить, попробуй его
анимировать". Проблема прежде всего в поддерживаемости: будущая правка CSS может случайно попасть в animation contract.

Например:

```css
.card {
    transition: all 200ms ease;
}

.card.expanded {
    width: 100%;
    box-shadow: 0 1rem 3rem rgb(0 0 0 / 20%);
    opacity: 1;
}
```

Здесь browser может анимировать не только `opacity`, но и `width`, вызывая layout на промежуточных frames, а
`box-shadow` добавит paint cost.

Явный вариант лучше:

```css
.card {
    transition:
        transform 200ms ease,
        opacity 200ms ease;
}
```

Так code review сразу показывает, какие visual changes являются частью interaction.

Есть и функциональные edge cases. Допустим, позже разработчик добавит:

```css
.card {
    color: var(--text);
}
```

При `transition: all` смена theme может неожиданно стать плавной только у части UI. Или изменение layout property будет
анимироваться там, где дизайн ожидал мгновенную перестройку.

Это не значит, что каждый `transition: all` всегда создает performance bug: browser анимирует только transitionable
properties, и конкретная стоимость зависит от property и rendering engine. Но explicit list дает более предсказуемый
performance и API component styles.

Также animation должна учитывать пользователя:

```css
@media (prefers-reduced-motion: reduce) {
    .card {
        transition-duration: 0.01ms;
    }
}
```

В реальном design system лучше централизованно определить reduced-motion strategy, а не копировать это буквально в
каждый component.

На интервью: **главный аргумент против `transition: all` — скрытый и расширяющийся contract; explicit properties
защищают и performance, и предсказуемость UI**.

</td></tr></table>

</details>

### Modern CSS

<details>
<summary>Что такое CSS nesting?</summary><br>
<table><tr><td>

**Короткий ответ**

Native nesting позволяет вкладывать relative selectors внутрь style rule. Оно уменьшает повторение context, но глубокая
вложенность повышает specificity и связанность. Синтаксис и результат следует отличать от дополнительных возможностей
Sass.

**Полный ответ**

CSS nesting позволяет описывать связанные selectors рядом с базовым rule без обязательного preprocessor.

Например:

```css
.card {
    padding: 1rem;

    &:hover {
        box-shadow: 0 0.5rem 1.5rem rgb(0 0 0 / 12%);
    }

    & > .title {
        font-weight: 600;
    }
}
```

Здесь `&` означает selector текущего rule. Browser сам разбирает nesting, поэтому для такого синтаксиса не нужен Sass
или другой compile step.

Nesting уменьшает повторение component selector и может сделать state styles заметнее:

```css
.button {
    &.is-loading {
        cursor: progress;
    }

    &[aria-disabled='true'] {
        opacity: 0.6;
    }
}
```

Но nesting не создает encapsulation. Вложенный rule по-прежнему становится обычным CSS selector и участвует в общей
cascade. Поэтому такая структура быстро становится хрупкой:

```css
.page {
    .sidebar {
        .navigation {
            .item {
                .label {
                }
            }
        }
    }
}
```

Она связывает style с конкретной DOM hierarchy и увеличивает сложность overrides. В component styles обычно лучше
ограничиваться одним-двумя уровнями и вкладывать прежде всего states, pseudo-classes и ближайшие structural relations.

Native CSS nesting также не равно Sass nesting: Sass дополнительно умеет variables, mixins, functions, modules и compile
time transformations. Если проект использует Sass только ради nesting, современный CSS может уменьшить зависимость от
preprocessor, но это отдельное архитектурное решение.

На интервью: **nesting уменьшает повторение selectors, но не меняет cascade и не дает component isolation; глубина
nesting должна отражать реальную связь, а не копировать всю DOM structure**.

</td></tr></table>

</details>

<details>
<summary>Что такое <code>:has()</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

`:has()` выбирает element по совпадению relative selector внутри или рядом, например form group с invalid input. Это
позволяет выражать отношения, для которых раньше часто требовался JavaScript.

**Полный ответ**

`:has()` — relational pseudo-class. Она позволяет выбрать element, если относительно него совпадает переданный relative
selector.

Классический пример "parent selector":

```css
.field:has(input:invalid) {
    border-color: crimson;
}
```

`.field` получит style только тогда, когда внутри есть invalid `input`.

Но `:has()` умеет проверять не только descendants. Можно реагировать на соседний element:

```css
.heading:has(+ .description) {
    margin-bottom: 0.25rem;
}
```

Или на checked state:

```css
.card:has(> input[type='checkbox']:checked) {
    outline: 2px solid currentColor;
}
```

Specificity `:has()` определяется наиболее специфичным selector из ее argument list, похожим образом на `:is()` и
`:not()`. Поэтому в design system стоит следить, чтобы удобный relational selector случайно не создавал слишком сильный
override contract.

Performance тоже нельзя описывать правилом "`:has()` всегда медленный". Современные engines оптимизируют selector
matching и invalidation, но очень широкие conditions на большом subtree могут увеличивать объем работы при частых
DOM/state changes. Лучше выражать конкретную relation, а не использовать глобальные selectors без необходимости.

`:has()` особенно полезен для:

- validation state form groups;
- component variants, зависящих от optional child;
- layout, который меняется при наличии action/media;
- sibling-dependent spacing;
- CSS-only UI states, если accessibility и semantics уже обеспечены HTML controls.

При этом `:has()` не заменяет JavaScript для business state. Если состояние нужно отправлять на server, хранить,
валидировать или использовать вне presentation, оно должно существовать в application model, а CSS только отражает его.

На интервью: **`:has()` дает CSS возможность выбирать element по отношению к descendants/siblings, но использовать его
лучше для presentation state, а не как замену application logic**.

</td></tr></table>

</details>

<details>
<summary>Что такое style queries?</summary><br>
<table><tr><td>

**Короткий ответ**

Style container queries применяют rules по computed style container, прежде всего по custom properties. Это позволяет
component реагировать на semantic state контекста, а не только на размер container.

**Полный ответ**

Обычная size container query отвечает на вопрос "какой размер у container?". Style query отвечает на вопрос "какое
computed style value задано container?".

На практике особенно полезны custom properties как semantic contract:

```css
.panel {
    --density: compact;
}

@container style(--density: compact) {
    .item {
        min-height: 2rem;
        padding-block: 0.25rem;
    }
}
```

Здесь descendant реагирует не на конкретную ширину, а на semantic state `compact`. Parent может выбрать этот state из
theme, component input или другого CSS condition, а child не обязан знать, почему state был выбран.

Это отличается от media query:

```css
@media (width < 40rem) {
}
```

Media query смотрит на environment/viewport. Size container query смотрит на размер конкретного ancestor. Style query
смотрит на его computed style.

Практический use case — design-system component:

```css
.toolbar {
    --toolbar-variant: dense;
}

@container style(--toolbar-variant: dense) {
    .toolbar-button {
        padding-inline: 0.5rem;
    }
}
```

Такой подход уменьшает необходимость прокидывать одинаковый modifier class каждому descendant.

Есть ограничения. Style query должна выражать presentation contract, а не скрывать application state в CSS. Если
`--status: approved` нужно читать бизнес-логике, analytics или tests, надежнее иметь этот state в DOM/application model,
а custom property использовать только как производное presentation значение.

Также поддержку конкретного style-query syntax нужно проверять по browser matrix проекта и иметь понятный fallback, если
feature не входит в минимальный target.

На интервью: **style queries позволяют descendant styles зависеть от computed style container; особенно хорошо они
работают с custom properties как semantic design-system contract**.

</td></tr></table>

</details>

<details>
<summary>Что такое logical properties?</summary><br>
<table><tr><td>

**Короткий ответ**

Logical properties описывают стороны относительно text flow: `inline` и `block`, а не физические
`left/right/top/bottom`. Они адаптируются к `direction` и `writing-mode` и уменьшают отдельные overrides для RTL и
vertical writing modes.

**Полный ответ**

Physical properties привязаны к конкретным сторонам viewport:

```css
.card {
    margin-left: 1rem;
    padding-right: 0.5rem;
}
```

Logical properties описывают layout через axes документа:

```css
.card {
    margin-inline-start: 1rem;
    padding-inline-end: 0.5rem;
}
```

Для обычного horizontal LTR текста:

```text
inline-start = left
inline-end   = right
block-start  = top
block-end    = bottom
```

Для RTL inline sides меняются местами автоматически. При vertical writing mode меняется и mapping block/inline axes.

Кроме margins/padding существуют logical sizing и positioning properties:

```css
.dialog {
    inline-size: min(30rem, 100%);
    max-block-size: 80dvb;
    inset-inline-end: 1rem;
    border-start-start-radius: 1rem;
}
```

`inline-size` соответствует размеру вдоль inline axis, а `block-size` — вдоль block axis. Это делает component менее
зависимым от конкретного writing mode.

Logical properties особенно полезны в reusable UI и internationalized applications. Но они не означают, что physical
properties запрещены. Если дизайн действительно привязан к физической стороне — например decorative gradient должен
всегда идти слева направо независимо от языка — physical direction может быть правильнее.

Нужно также отдельно проверять icons и transforms: `margin-inline-start` адаптируется к RTL, а
`transform: translateX(...)` или стрелка "назад" сами по себе не зеркалятся по смыслу.

На интервью: **logical properties выражают layout через semantic flow axes и поэтому лучше масштабируются на RTL и
другие writing modes, но физические координаты остаются уместны для действительно physical design**.

</td></tr></table>

</details>

<details>
<summary>Какие frontend-проблемы появляются при RTL?</summary><br>
<table><tr><td>

**Короткий ответ**

RTL влияет не только на text alignment: меняются inline direction, spacing, directional icons, scrolling,
mixed-direction text и часть interaction patterns. Базу лучше строить на корректном `dir` и logical properties, а не на
наборе ручных `[dir='rtl']` overrides.

**Полный ответ**

Для RTL важно сначала задать направление семантически:

```html
<html
    dir="rtl"
    lang="ar"
>
    ...
</html>
```

HTML `dir` сообщает direction не только CSS, но и browser/text layout semantics. Простого `text-align: right`
недостаточно.

CSS лучше строить на logical properties:

```css
.toolbar {
    padding-inline: 1rem;
}

.icon {
    margin-inline-end: 0.5rem;
}
```

Тогда spacing автоматически меняется для LTR/RTL.

Но layout — только часть задачи. Нужно проверить:

- directional icons: back/forward arrows, chevrons, progress direction;
- mixed text: Arabic/Hebrew рядом с URL, email, code, numbers;
- truncation и ellipsis;
- carousels, horizontal scrolling и scroll position;
- drag and drop;
- charts/timelines, где направление может быть semantic, а не языковым;
- animations/transforms с hardcoded positive/negative X;
- screenshot/visual tests основных flows.

Нельзя механически зеркалить все. Например media controls "play" обычно не меняют направление, а chronological chart
может оставаться слева направо по product convention. Решение зависит от semantics конкретного control.

Также не стоит менять DOM order только ради visual RTL. Keyboard/focus order должен оставаться предсказуемым и
соответствовать meaningful reading/interaction order. CSS reordering через `order` или reverse layouts требует
accessibility проверки.

Для dynamic locale switch полезно иметь tests минимум на один LTR и один RTL locale, а не только набор CSS overrides без
реального content.

На интервью: **RTL — это bidi/layout/accessibility задача, а не "переставить left на right"; правильная основа — `dir`,
logical properties и проверка directional UI semantics**.

</td></tr></table>

</details>

<details>
<summary>Чем <code>:is()</code> отличается от <code>:where()</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Обе pseudo-classes группируют selectors. `:is()` получает specificity наиболее специфичного argument, а `:where()`
всегда имеет нулевую specificity. Поэтому `:where()` удобно использовать для легко переопределяемых defaults.

**Полный ответ**

Обе pseudo-classes уменьшают дублирование selector lists.

Без них:

```css
.card h2,
.card h3,
.card h4 {
    margin-block: 0;
}
```

С `:is()`:

```css
.card :is(h2, h3, h4) {
    margin-block: 0;
}
```

Главное отличие — specificity.

Для:

```css
.card :is(h2, #featured) {
}
```

specificity `:is(...)` определяется самым специфичным selector в списке, поэтому наличие `#featured` влияет на вес всего
selector.

`:where()` специально имеет zero specificity:

```css
:where(.prose h2, .prose h3) {
    margin-block: 1em 0.5em;
}
```

Это удобно для reset/base/component defaults, которые consumers должны легко переопределять обычным class selector без
specificity escalation.

Практический design-system pattern:

```css
:where(.button) {
    font: inherit;
    border: 0;
}
```

А state, который должен участвовать в normal cascade, можно выразить через `:is()`:

```css
.button:is(:hover, :focus-visible) {
    text-decoration: underline;
}
```

Важно: обе pseudo-classes группируют selectors, но сами по себе не создают scope и не меняют DOM relation. Выбор между
ними — прежде всего вопрос желаемого specificity contract.

На интервью: **`:is()` помогает группировать selectors с обычной specificity semantics, а `:where()` позволяет
группировать их без добавления specificity — это особенно полезно для override-friendly APIs**.

</td></tr></table>

</details>

<details>
<summary>Для чего нужны <code>accent-color</code> и <code>color-scheme</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

`accent-color` задает accent для поддерживаемых native controls. `color-scheme` сообщает browser, какие light/dark
schemes поддерживает область, чтобы он мог согласовать native controls, scrollbars и system colors.

**Полный ответ**

`accent-color` позволяет брендировать часть native form controls без полной custom implementation:

```css
:root {
    accent-color: #5b5bd6;
}
```

Browser может применить этот accent к checkbox, radio, range и progress controls. Конкретный visual result остается
platform/browser dependent — это преимущество, если хочется сохранить native accessibility и interaction.

Если нужен полностью custom control, `accent-color` недостаточно. Но перед заменой native control стоит учитывать цену:
keyboard behavior, forced-colors, high contrast, focus styles и accessibility придется поддерживать самостоятельно.

`color-scheme` решает другую задачу:

```css
:root {
    color-scheme: light dark;
}
```

Это сообщает browser, что документ умеет работать в обеих schemes. User agent может согласовать default form controls,
scrollbars, canvas/background defaults и system colors с активной scheme.

Но `color-scheme: dark` не создает полноценную dark theme приложения. Custom colors все равно нужно определить:

```css
:root {
    color-scheme: light dark;
    --surface: light-dark(#fff, #171717);
    --text: light-dark(#171717, #f5f5f5);
}
```

Если design system поддерживает только light theme, объявлять `dark` только ради темных browser controls ошибочно:
native и custom UI могут начать выглядеть несогласованно.

На интервью: **`accent-color` меняет accent поддерживаемых native controls, а `color-scheme` описывает поддерживаемые
color environments для browser; ни одно из них не заменяет theme architecture приложения**.

</td></tr></table>

</details>

<details>
<summary>Как работают <code>prefers-color-scheme</code> и <code>prefers-reduced-motion</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Эти media features отражают user/system preferences. `prefers-color-scheme` помогает выбрать light/dark presentation, а
`prefers-reduced-motion` — уменьшить необязательное движение. User override приложения обычно должен иметь приоритет над
system default.

**Полный ответ**

`prefers-color-scheme` позволяет выбрать styles по системной light/dark preference:

```css
:root {
    --surface: #fff;
    --text: #111;
}

@media (prefers-color-scheme: dark) {
    :root {
        --surface: #171717;
        --text: #f5f5f5;
    }
}
```

Это хороший default для первого визита. Но если приложение дает theme switcher, выбор пользователя обычно нужно хранить
отдельно и ставить выше system preference.

SSR-приложения должны учитывать first render: если server всегда отправляет light theme, а client после startup читает
system/local storage и переключает dark, возникает flash. Theme contract лучше определить до первого paint насколько это
возможно для выбранной архитектуры.

`prefers-reduced-motion` означает, что пользователь просит уменьшить non-essential motion:

```css
@media (prefers-reduced-motion: reduce) {
    .dialog {
        animation: none;
    }

    .carousel {
        scroll-behavior: auto;
    }
}
```

Это не обязательно "выключить любую animation". Иногда motion объясняет spatial transition или state change. В таком
случае лучше заменить большую zoom/slide animation на короткий fade или другое менее интенсивное feedback.

Плохой generic reset вроде "все animations по 1 ms" может сломать logic, которая ошибочно зависит от `animationend`, или
сделать interaction визуально непонятным. Надежнее проектировать reduced-motion variant осознанно.

Обе preferences — входные signals, а не абсолютные business rules. Пользователь может выбрать theme внутри приложения, а
accessibility setting может влиять только на необязательное motion.

На интервью: **media preferences дают sensible default из OS/browser, но application override и accessible fallback
остаются частью UI architecture**.

</td></tr></table>

</details>

<details>
<summary>Для чего нужны <code>aspect-ratio</code> и <code>object-fit</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

`aspect-ratio` задает preferred ratio box и помогает резервировать место. `object-fit` определяет, как replaced content
вроде image/video вписывается в уже заданный box: `contain` показывает весь content, `cover` заполняет область с crop.

**Полный ответ**

`aspect-ratio` участвует в sizing и позволяет сохранить пропорции, когда одна из dimensions определяется автоматически:

```css
.video {
    inline-size: 100%;
    aspect-ratio: 16 / 9;
}
```

Это удобно для placeholders, cards и responsive media, потому что browser может зарезервировать geometry до загрузки
content.

Для реальных images предпочтительно также указывать intrinsic dimensions в HTML:

```html
<img
    alt=""
    height="800"
    src="/photo.jpg"
    width="1200"
/>
```

Browser знает ratio уже из attributes и может уменьшить CLS еще до загрузки image metadata.

`object-fit` применяется к replaced elements внутри заданного content box:

```css
.avatar {
    inline-size: 4rem;
    block-size: 4rem;
    object-fit: cover;
    border-radius: 50%;
}
```

`cover` сохраняет ratio и полностью заполняет box, но часть image может быть обрезана. `contain` сохраняет весь image,
но может оставить свободное место.

Crop можно контролировать:

```css
.hero-image {
    object-fit: cover;
    object-position: 50% 20%;
}
```

Важно не путать эти properties: `aspect-ratio` влияет на preferred geometry самого box, а `object-fit` — на размещение
replaced content внутри уже рассчитанного box.

Для content images crop может быть нежелателен, если обрезается важная информация. Поэтому выбор `cover` — не только
layout decision, но и content/design contract.

На интервью: **`aspect-ratio` помогает browser рассчитать размер box, `object-fit` управляет содержимым внутри него; для
images HTML width/height остаются важны для early layout и CLS**.

</td></tr></table>

</details>

<details>
<summary>Что делают <code>overscroll-behavior</code> и <code>scrollbar-gutter</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

`overscroll-behavior` управляет scroll chaining и overscroll actions на границе scroll container. `scrollbar-gutter`
может зарезервировать место под classic scrollbar, чтобы его появление не сдвигало layout.

**Полный ответ**

Когда вложенный scroll container доходит до края, дальнейший scroll gesture может передаться ancestor. Это называется
scroll chaining.

Например modal:

```css
.modal-content {
    overflow: auto;
    overscroll-behavior: contain;
}
```

`contain` не дает scroll продолжиться на page после достижения края modal, но сохраняет часть local overscroll behavior.

`overscroll-behavior: none` идет дальше и отключает chaining и некоторые platform overscroll effects. Применять его на
root без необходимости опасно: можно сломать ожидаемые navigation/refresh gestures конкретной platform.

Property можно задавать по axes:

```css
.carousel {
    overflow-x: auto;
    overscroll-behavior-inline: contain;
}
```

`scrollbar-gutter` решает другую проблему. При classic scrollbar его появление занимает часть inline size и может
сдвинуть content:

```css
.page {
    scrollbar-gutter: stable;
}
```

`stable` заранее резервирует gutter там, где scrollbar занимает layout space. Для symmetric layouts существует
`stable both-edges`.

На systems с overlay scrollbars отдельная полоса может не занимать layout space, поэтому visible effect будет другим.
Нельзя рассчитывать на `scrollbar-gutter` как на универсальный способ "всегда показать отступ справа".

Практически оба properties стоит применять локально: `overscroll-behavior` там, где chaining действительно мешает
interaction, а `scrollbar-gutter` там, где появление classic scrollbar вызывает заметный layout shift.

На интервью: **одно property управляет передачей scroll gesture между containers, другое — резервированием layout space
под scrollbar; это разные проблемы**.

</td></tr></table>

</details>

<details>
<summary>Когда использовать subgrid?</summary><br>
<table><tr><td>

**Короткий ответ**

`subgrid` нужен, когда nested grid должен использовать tracks родительского grid по rows или columns. Он полезен для
форм, карточек и табличных layouts, где внутренние элементы должны выравниваться по общей сетке.

**Полный ответ**

Обычный nested grid создает собственную независимую track system:

```css
.form-row {
    display: grid;
    grid-template-columns: 10rem 1fr;
}
```

Если каждая группа сама определяет columns, widths могут расходиться. `subgrid` позволяет nested grid продолжить tracks
родителя:

```css
.form {
    display: grid;
    grid-template-columns: max-content minmax(0, 1fr);
    gap: 0.75rem 1rem;
}

.form-group {
    display: grid;
    grid-column: 1 / -1;
    grid-template-columns: subgrid;
}
```

Теперь label/control внутри каждой `.form-group` используют те же columns, что и parent, поэтому labels выравниваются
между groups без дублирования track sizes.

Subgrid можно включить только по одной axis:

```css
.item {
    display: grid;
    grid-template-columns: subgrid;
    grid-template-rows: auto 1fr;
}
```

На subgridded axis nested grid не создает независимые explicit tracks — он участвует в track system parent. Gaps также
связаны с parent grid, хотя их можно переопределять в нужном scope.

`subgrid` полезен, когда alignment должен проходить через component boundary. Если nested layout полностью локальный и
не должен синхронизироваться с siblings, обычный Grid проще.

Нужно также проверить, что markup реально позволяет nested element span нужные parent tracks. Иногда попытка применить
`subgrid` к неподходящей hierarchy сложнее, чем небольшой redesign DOM/grid structure.

На интервью: **обычный nested Grid изолирует tracks, а `subgrid` наследует track definition по выбранной axis, что
решает cross-component alignment без дублирования размеров**.

</td></tr></table>

</details>

### CSS layout и component tasks

<details>
<summary>Практическая задача: сделайте CSS-only star rating display.</summary><br>
<table><tr><td>

**Короткий ответ**

Для read-only rating можно передать значение через custom property и визуально заполнить часть строки звезд gradient.
Если rating интерактивный, CSS-only display уже недостаточен: нужны настоящие form controls, keyboard interaction,
accessible name и понятное состояние для screen reader.

**Полный ответ**

Сначала нужно уточнить requirement: это **только отображение оценки** или пользователь должен ее менять.

Для read-only варианта можно оставить в DOM обычный текст для accessibility, а визуальную часть построить отдельно:

```html
<span
    aria-label="Рейтинг: 3.5 из 5"
    style="--rating: 3.5"
    class="rating"
>
    <span aria-hidden="true">★★★★★</span>
</span>
```

```css
.rating {
    --max-rating: 5;
    --percent: calc(var(--rating) / var(--max-rating) * 100%);

    display: inline-block;
    position: relative;
    font-size: 1.25rem;
    line-height: 1;
}

.rating > span {
    color: #c8c8c8;
}

.rating::after {
    content: '★★★★★';
    position: absolute;
    inset: 0;
    inline-size: var(--percent);
    overflow: hidden;
    color: currentColor;
    white-space: nowrap;
    pointer-events: none;
}
```

Здесь `--rating` задает data-driven value, а overlay показывает только нужную долю заполненных звезд.

Можно сделать и через text gradient:

```css
.rating > span {
    background: linear-gradient(90deg, currentColor var(--percent), #c8c8c8 var(--percent));
    background-clip: text;
    color: transparent;
}
```

Но важно помнить: gradient — presentation. Значение `3.5 из 5` должно оставаться доступным независимо от CSS.

Для fractional rating есть edge cases:

- значение нужно clamp-ить в диапазон `0..5` до передачи в style;
- при RTL direction простой gradient слева направо может заполнять звезды с неправильной стороны;
- icon font может иметь нестабильные metrics, поэтому SVG/icons часто предсказуемее;
- custom font со звездами не должен быть единственным носителем значения;
- нужно проверить forced colors/high contrast mode.

Например для RTL можно менять направление gradient:

```css
[dir='rtl'] .rating > span {
    background-image: linear-gradient(270deg, currentColor var(--percent), #c8c8c8 var(--percent));
}
```

Если задача **интерактивная**, pseudo-elements недостаточно. Нужен semantic input, например radio group:

```html
<fieldset>
    <legend>Оцените товар</legend>

    <label>
        <input
            name="rating"
            type="radio"
            value="1"
        />
        1
    </label>
    <label>
        <input
            name="rating"
            type="radio"
            value="2"
        />
        2
    </label>
    <label>
        <input
            name="rating"
            type="radio"
            value="3"
        />
        3
    </label>
    <label>
        <input
            name="rating"
            type="radio"
            value="4"
        />
        4
    </label>
    <label>
        <input
            name="rating"
            type="radio"
            value="5"
        />
        5
    </label>
</fieldset>
```

Затем CSS может визуально превратить controls в звезды, но keyboard navigation, checked state и form semantics уже
обеспечены нативными controls.

На интервью полезно проговорить ход решения:

1. определить read-only или interactive requirement;
2. отделить semantic value от decorative stars;
3. не хранить business value только в CSS;
4. проверить fractional values, RTL и accessibility;
5. для interactive variant использовать native controls, а CSS оставить presentation layer.

Сильный ответ — не просто показать gradient, а объяснить, **почему CSS-only подходит для display и где его граница как
interaction model**.

</td></tr></table>

</details>

<details>
<summary>Практическая задача: сверстайте responsive card grid без JavaScript.</summary><br>
<table><tr><td>

**Короткий ответ**

Для content-driven responsive grid подходит CSS Grid с `repeat(auto-fit, minmax(...))`: количество колонок меняется без
JavaScript и без жестких breakpoints. Нужно ограничить minimum track size так, чтобы grid не переполнял узкий container,
и отдельно обеспечить стабильные размеры media/content.

**Полный ответ**

Для начала можно решить задачу без media queries:

```css
.cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));
    gap: 1rem;
}

.card {
    min-inline-size: 0;
}
```

Главная часть:

```css
repeat(auto-fit, minmax(min(100%, 18rem), 1fr))
```

означает:

- `18rem` — желаемая minimum ширина карточки;
- `min(100%, 18rem)` не дает minimum track стать шире самого container;
- `1fr` позволяет доступному месту распределяться между колонками;
- `auto-fit` создает столько tracks, сколько помещается, и схлопывает пустые.

Поэтому layout естественно переходит, например, от четырех колонок к трем, двум и одной в зависимости от **реальной
ширины container**, а не от заранее выбранного viewport breakpoint.

Это особенно полезно для reusable component: один и тот же grid может находиться и на full-width page, и в sidebar.

Если container-relative behavior важен еще сильнее, можно добавить container query для деталей карточки:

```css
.cards {
    container-type: inline-size;
}

@container (width < 32rem) {
    .card {
        grid-template-columns: auto 1fr;
    }
}
```

Но сама раскладка колонок в простом случае уже решается Grid без JavaScript и без container query.

Почему не просто:

```css
grid-template-columns: repeat(auto-fit, minmax(18rem, 1fr));
```

На container уже `18rem` minimum track может вызвать horizontal overflow. Обертка `min(100%, 18rem)` разрешает track
сжаться до container width.

Еще один common edge case — intrinsic minimum size descendants. Длинный URL, code или `white-space: nowrap` может
растянуть grid item. Поэтому у внутренних flex/grid children часто нужен:

```css
.card__content {
    min-inline-size: 0;
}
```

и корректная стратегия wrapping:

```css
.card__title {
    overflow-wrap: anywhere;
}
```

Для media нужно заранее резервировать место, чтобы изображения не создавали layout shift:

```css
.card__media {
    aspect-ratio: 16 / 9;
    overflow: hidden;
}

.card__media img {
    inline-size: 100%;
    block-size: 100%;
    object-fit: cover;
}
```

Еще важно понимать `auto-fit` vs `auto-fill`:

- `auto-fill` сохраняет потенциальные пустые tracks;
- `auto-fit` схлопывает пустые tracks, поэтому существующие cards чаще растягиваются на освободившееся место.

Например при трех карточках в широком container `auto-fit` может растянуть эти три columns, а `auto-fill` продолжит
учитывать место под потенциальную четвертую.

При выборе между Grid и Flexbox здесь Grid обычно лучше, потому что задача двумерная: cards должны формировать
согласованные rows/columns. Flexbox подходит, если нужен прежде всего одномерный flow и independent item widths.

Что стоит проверить:

- container шире и уже minimum card size;
- очень длинный title/content;
- одна карточка и неполная последняя row;
- изображения до/после загрузки;
- zoom и увеличенный text;
- RTL, если карточка содержит directional layout;
- отсутствие horizontal scroll на mobile.

На интервью сильный ответ выглядит так: **сначала дать рабочий Grid rule, затем объяснить `auto-fit`, `minmax()`,
intrinsic sizing и layout-shift prevention, а не просто воспроизвести snippet по памяти**.

</td></tr></table>

</details>
