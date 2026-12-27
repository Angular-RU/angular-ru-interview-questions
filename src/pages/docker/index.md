---
layout: ../../layouts/Layout.astro
title: Docker
description: Docker, containers, images, Dockerfile и Docker Compose для frontend-разработчика
category: Инфраструктура
kind: questions
order: 76
---

## Docker

### Docker для frontend-разработчика

<details>
<summary>Что нужно знать frontend-разработчику о Docker?</summary><br>
<table><tr><td>

**Короткий ответ**

На уровне рабочего окружения достаточно понимать, что Docker фиксирует одинаковую среду для локального запуска, CI или
integration tests. Глубокие вопросы про image, container, Dockerfile, Compose и frontend multi-stage build раскрыты в
этом разделе.

**Полный ответ**

Для frontend полезно разделять три сценария: разработка, сборка артефакта и запуск готового сайта. В dev container можно
запустить Node.js нужной версии, смонтировать исходники и опубликовать порт dev server. В CI из того же lockfile
собирают bundle и выполняют проверки. Production-образ статического SPA может содержать только готовые файлы и
HTTP-сервер, без Node.js, TypeScript или исходников.

Docker уменьшает расхождения окружений, но не гарантирует идентичность автоматически. Нужно фиксировать версию базового
образа, lockfile, архитектуру и конфигурацию. Например, native dependencies из `node_modules`, собранных на macOS ARM64,
нельзя без проверки переносить в Linux-контейнер. Если локально dev server доступен, а из контейнера нет, проверьте
интерфейс прослушивания, публикацию порта и адрес API с точки зрения браузера. Это полезнее, чем пытаться лечить любую
проблему пересборкой образа.

На интервью стоит объяснить путь от исходников до неизменяемого артефакта и способ передачи конфигурации на окружение. У
Docker есть стоимость: скачивание и хранение образов, время сборки, обновления базовых образов и дополнительная
конфигурация сети.

</td></tr></table>

</details>

### Docker basics

<details>
<summary>Что такое Docker?</summary><br>
<table><tr><td>

**Короткий ответ**

Docker — инструменты и формат для сборки и запуска containers из reproducible images. Container упаковывает приложение,
runtime и filesystem dependencies. Это упрощает одинаковый запуск в CI, local и production.

**Полный ответ**

Docker предоставляет клиент, движок и инструменты сборки, хранения и запуска контейнеров. Docker CLI отправляет запросы
движку; builder создает image из Dockerfile и контекста сборки, registry позволяет сохранять и распространять готовые
images. Container является экземпляром image со своей конфигурацией, состоянием и процессами.

```bash
docker pull nginx:alpine
docker run --name interview-web --rm -p 127.0.0.1:8080:80 nginx:alpine
```

Первая команда скачивает образ, вторая создает и запускает контейнер из него. Порт 80 контейнера доступен на порту 8080
локального хоста. По завершении контейнер удалится, но образ останется и может быть использован снова. Команда не
требует локальной установки Nginx.

Docker не включает в каждый image отдельный kernel. На macOS и Windows для Linux-контейнеров обычно используется Linux
VM. Даже с Docker нельзя автоматически считать образ воспроизводимым во времени: тег может измениться, а загрузка
зависимостей без фиксированных версий дает разные результаты. См.
[Docker overview](https://docs.docker.com/get-started/docker-overview/).

</td></tr></table>

</details>

<details>
<summary>Чем container отличается от virtual machine?</summary><br>
<table><tr><td>

**Короткий ответ**

VM включает гостевую ОС и виртуализирует hardware, container разделяет kernel host OS и изолирует процессы. Containers
обычно запускаются быстрее и занимают меньше места. Изоляция отличается от полной VM и требует security hardening.

**Полный ответ**

Различие прежде всего в границе изоляции. VM запускает отдельную гостевую ОС со своим kernel, а Linux container
представляет изолированные процессы на общем Linux kernel. Namespaces ограничивают видимость процессов, сети и mount
points, cgroups позволяют учитывать и ограничивать потребление ресурсов.

Например, для локальной разработки можно запустить несколько nginx-контейнеров из одного image, используя общие
неизменяемые layers и разные writable layers. Для каждой VM обычно потребуется своя загруженная ОС, что увеличивает
startup time и расход памяти.

Это не означает, что контейнер всегда беспечен в эксплуатации или равнозначен VM с отдельным kernel. Уязвимость общего
kernel, избыточные capabilities, привилегированный режим и доступ к Docker socket могут разрушить предполагаемую границу
изоляции. Для недоверенной нагрузки отдельная VM или дополнительная песочница может быть уместнее. На macOS Docker
Desktop запускает Linux kernel внутри VM, а уже внутри него работают Linux containers. Образ также должен
соответствовать архитектуре процессора (или запускаться через поддерживаемую эмуляцию).

</td></tr></table>

</details>

<details>
<summary>Что такое Docker image?</summary><br>
<table><tr><td>

**Короткий ответ**

Image — immutable шаблон filesystem и metadata для запуска container. Он состоит из layers и обычно хранится в registry.
Один image можно запускать много раз с разной конфигурацией.

**Полный ответ**

Image описывает файловую систему и метаданные (например, рабочий каталог, пользователь и команда запуска). Файловая
система представлена последовательностью неизменяемых layers, которые могут использоваться разными images. При запуске
Docker добавляет отдельное состояние контейнера, а не изменяет общий image.

```bash
docker image pull nginx:alpine
docker image inspect nginx:alpine --format '{{json .RepoDigests}}'
docker image history nginx:alpine
```

Первая команда получает image, вторая показывает связанные registry digests, третья - информацию о слоях. Тег
`nginx:alpine` является удобным изменяемым именем, а digest идентифицирует конкретное содержимое. Для воспроизводимого
выпуска используют digest или контролируемые версии, обновляя их при исправлениях безопасности. Фиксация digest сама по
себе не делает образ безопасным.

Мультиплатформенный тег может указывать на image index, из которого движок выбирает вариант для конкретной платформы.
Поэтому одного совпадения имени тега недостаточно для утверждения, что локальное и CI окружение запустили одинаковый
бинарный артефакт.

</td></tr></table>

</details>

<details>
<summary>Что такое Docker container?</summary><br>
<table><tr><td>

**Короткий ответ**

Container — запущенный instance image с writable layer, process и настройками сети. После удаления его локальные
изменения исчезают, если данные не вынесены в volume. Container должен быть заменяемым.

**Полный ответ**

Container создается на основе image, но имеет собственные имя, ID, сетевые параметры и writable layer. Он может быть
создан, запущен, остановлен и снова запущен. При остановке writable layer еще существует, а при удалении контейнера
исчезает.

```bash
docker run --name interview-state alpine:3.22 sh -c 'echo hello > /note'
docker diff interview-state
docker start -a interview-state
docker rm interview-state
```

После первой команды процесс уже завершен, но контейнер остается, поскольку не задан `--rm`. `docker diff` показывает
изменения файловой системы контейнера относительно image; повторный start запустит исходную команду и сохраненный
writable layer. Удаление освобождает его. Если новое приложение запустить из того же image в другом контейнере, файл
`/note` туда не попадет.

Жизненный цикл контейнера привязан к главному процессу: если он завершился, контейнер останавливается. Для production
состояние базы данных, пользовательские загрузки и другие нужные данные следует хранить вне writable layer. См.
[Storage](https://docs.docker.com/engine/storage/).

</td></tr></table>

</details>

<details>
<summary>Что такое Dockerfile?</summary><br>
<table><tr><td>

**Короткий ответ**

Это декларативная последовательность инструкций сборки image: base image, files, commands и startup metadata.
Multi-stage build отделяет тяжелую сборочную среду от компактного runtime image. Секреты нельзя записывать в layers.

**Полный ответ**

Dockerfile содержит последовательность инструкций построения image. `FROM` выбирает базовый образ, `RUN` выполняет
команды на этапе сборки, `COPY` добавляет файлы, `WORKDIR` задает рабочий каталог. `CMD` и `ENTRYPOINT` определяют
поведение при запуске контейнера, а не выполняют приложение во время сборки.

```dockerfile
FROM node:22-alpine AS build

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM nginx:alpine

COPY --from=build /app/dist/browser /usr/share/nginx/html

EXPOSE 80
```

Пример предполагает SPA, у которого выходные файлы находятся в `dist/browser`; путь нужно сверить с output path проекта
(в Angular часто `dist/<имя-проекта>/browser`). Для клиентского роутинга настраивают fallback на `index.html`, а для SSR
нужен отдельный runtime, выполняющий серверный код. Node.js и dev dependencies остаются в build stage и не попадают в
финальный образ, если их не копировать.

Копирование lockfile до исходников позволяет повторно использовать слой установки зависимостей. Для CI фиксируйте base
image, исключайте локальные секреты из context. Если сборке нужен credential, используйте BuildKit secret mount, не
`ARG`/ `ENV` и не копирование файла с последующим удалением. См.
[Dockerfile reference](https://docs.docker.com/reference/dockerfile/).

</td></tr></table>

</details>

<details>
<summary>Что такое build context?</summary><br>
<table><tr><td>

**Короткий ответ**

Это directory и набор файлов, отправляемых Docker daemon/build engine для сборки. Инструкции COPY видят только context.
Слишком большой context замедляет build и может случайно включить секреты.

**Полный ответ**

Build context определяет набор исходных файлов, доступных инструкциям `COPY` и `ADD`. Это может быть локальная
директория, удаленный Git-репозиторий или архив. Положение Dockerfile и корень контекста могут различаться.

```bash
docker build -f deploy/Dockerfile -t frontend-app:local .
```

Здесь Dockerfile находится в `deploy/`, а точка задает context в корне проекта. `COPY package.json ./` относится к файлу
в корне context, а не к `deploy/package.json`. Нельзя использовать обычный `COPY ../private-file ...` для получения
файла за пределами контекста. Для дополнительных источников существуют явно передаваемые named contexts или другие
stages.

Для monorepo слишком узкий context может исключить нужные workspace packages, а слишком широкий замедляет сборку и
делает лишние файлы доступными builder. Исключайте ненужное через `.dockerignore`, не полагайтесь только на
`.gitignore`. Особенно важно это при использовании удаленного builder. См.
[Build context](https://docs.docker.com/build/concepts/context/).

</td></tr></table>

</details>

<details>
<summary>Что такое layer в Docker image?</summary><br>
<table><tr><td>

**Короткий ответ**

Большинство Dockerfile instructions создают кешируемый immutable layer. Изменение раннего layer инвалидирует следующие.
Поэтому manifests копируют и устанавливают dependencies до копирования часто меняющегося source code.

**Полный ответ**

Layers представляют изменения файловой системы относительно предыдущих layers. Не каждая инструкция создает изменения
файлов (например, `CMD` задает метаданные). При сборке builder может переиспользовать результаты предыдущих инструкций,
если их входы не изменились.

```dockerfile
FROM node:22-alpine
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build
```

Если изменился только исходник компонента, первые COPY и RUN обычно могут взять результат из кеша. Изменение lockfile
потребует новой установки зависимостей и повторного выполнения следующих шагов. Обновление base image также может
инвалидировать цепочку. Смена содержимого удаленного registry сама по себе не обязательно приводит к повторному запуску
кешированного RUN.

Удаление файла отдельным последующим RUN не стирает его из предыдущего слоя. Поэтому нельзя сначала копировать секрет в
image, а затем рассчитывать, что `rm` очистит историю. Большие временные файлы можно создавать и удалять в одной
инструкции или оставлять в build stage. Cache mounts BuildKit помогают повторно использовать скачанные packages даже при
повторной установке. См. [Build cache](https://docs.docker.com/build/cache/).

</td></tr></table>

</details>

<details>
<summary>Что такое <code>.dockerignore</code>?</summary><br>
<table><tr><td>

**Короткий ответ**

Файл исключает пути из build context, например nodemodules, .git, dist и local secrets. Это ускоряет передачу context и
уменьшает риск утечки. Он работает похоже на .gitignore, но правила относятся к Docker build.

**Полный ответ**

Этот файл исключает ненужные пути из build context до передачи их builder. Он позволяет уменьшить объем контекста,
предотвратить попадание локальных артефактов и снизить риск утечек при `COPY . .`.

```text
node_modules
.git
dist
coverage
.env
.env.*
!.env.example
```

В примере `.env.example` остается в context, если этот файл содержит только безопасный шаблон. `node_modules` лучше
установить заново внутри сборочной среды: локальные native packages могут не соответствовать OS и архитектуре контейнера
и перезаписать корректно установленные зависимости.

Файл в корне проекта действует для этого build context; при нескольких Dockerfile можно использовать отдельный
ignore-файл с именем Dockerfile и суффиксом `.dockerignore`, причем он имеет приоритет. Порядок совпадающих правил и
исключений важен. Это не полноценное средство контроля секретов: даже разрешенный файл может сам содержать credential, а
build argument имеет собственные риски. См.
[Dockerignore](https://docs.docker.com/build/concepts/context/#dockerignore-files).

</td></tr></table>

</details>

<details>
<summary>Что такое port mapping?</summary><br>
<table><tr><td>

**Короткий ответ**

Mapping публикует port container на host, например -p 8080:80. Приложение внутри должно слушать нужный interface и
container port. EXPOSE документирует port, но само mapping не создает.

**Полный ответ**

Контейнер имеет свой сетевой namespace, поэтому его порт 80 и порт 80 хоста - разные endpoints. Mapping задает адрес и
порт хоста и нужный порт внутри контейнера.

```bash
docker run --rm -p 127.0.0.1:8080:80 nginx:alpine
```

В другом локальном терминале можно обратиться к `http://127.0.0.1:8080`. Указание IP loopback ограничивает обычную
публикацию локальным хостом; без него `-p 8080:80` по умолчанию публикует порт на всех интерфейсах хоста. Для
dev-сервера внутри контейнера важно слушать нужный интерфейс (обычно `0.0.0.0`), иначе привязка только к контейнерному
localhost помешает запросам через опубликованный порт.

`EXPOSE` описывает ожидаемый порт image, но не публикует его. Контейнеры в общей bridge-сети могут обращаться к
внутренним портам друг друга без host mapping. Для доступа браузера, запущенного вне Docker, обычно используют адрес
хоста или reverse proxy, а не внутреннее имя Compose service. См.
[Port publishing](https://docs.docker.com/engine/network/port-publishing/).

</td></tr></table>

</details>

<details>
<summary>Что такое volume?</summary><br>
<table><tr><td>

**Короткий ответ**

Volume хранит данные вне writable layer container. Он переживает пересоздание container и может монтировать host
directory для разработки. Для static frontend production volume обычно не нужен, а backend/database используют его
часто.

**Полный ответ**

Docker volumes и bind mounts выносят данные за пределы writable layer, но имеют разные области ответственности. Named
volume управляется Docker, а bind mount связывает путь на хосте с путем в контейнере. Tmpfs хранит данные в памяти и не
предназначен для постоянного состояния.

```bash
docker volume create interview-data
docker run --rm --mount type=volume,source=interview-data,target=/data alpine:3.22 sh -c 'echo hello > /data/note'
docker run --rm --mount type=volume,source=interview-data,target=/data alpine:3.22 cat /data/note
```

Второй контейнер прочитает сохраненную строку, хотя первый был удален. Named volume продолжит существовать, пока его
явно не удалят, например `docker volume rm interview-data` (выполнять только когда данные больше не нужны). Backup и
миграции остаются отдельной задачей: volume не является резервной копией.

Bind mount подходит для исходников во время разработки, но скрывает файлы в image под точкой монтирования. Если
смонтировать весь проект поверх `/app`, установленные во время build зависимости в этом каталоге могут стать недоступны.
Bind mount также зависит от пути и прав на хосте Docker daemon. См.
[Volumes](https://docs.docker.com/engine/storage/volumes/) и
[Bind mounts](https://docs.docker.com/engine/storage/bind-mounts/).

</td></tr></table>

</details>

<details>
<summary>Что такое environment variables в Docker?</summary><br>
<table><tr><td>

**Короткий ответ**

Они передают runtime configuration процессу container через -e, Compose или platform settings. Значения не следует
встраивать в image как secrets. Browser frontend не может прочитать server environment после статической сборки без
runtime config механизма.

**Полный ответ**

`ENV` в Dockerfile задает переменные, доступные в образе и по умолчанию при runtime. При запуске их можно переопределить
через `-e` или `--env-file`. `ARG` относится к этапу сборки и не является обычной runtime-переменной процесса, если не
перенести значение явным образом.

```bash
docker run --rm -e APP_MODE=staging node:22-alpine node -p 'process.env.APP_MODE'
```

Node.js внутри контейнера выведет `staging`. Эта переменная не попадет автоматически в JavaScript, который исполняется в
браузере после загрузки статического сайта. Angular SPA можно собрать один раз и передавать публичную
runtime-конфигурацию через отдельный JSON endpoint или файл, создаваемый при старте контейнера. URL API в таком файле -
публичные данные, пароль от базы - нет.

Не используйте build arguments и ENV для секретов: они могут остаться в конфигурации, history, provenance или сборочных
артефактах. Runtime environment также доступен процессу и может быть виден через инспекцию контейнера. Используйте
поддерживаемый механизм передачи секретов конкретной платформы, не выводите их в логи. См.
[Build variables](https://docs.docker.com/build/building/variables/).

</td></tr></table>

</details>

<details>
<summary>Как собрать Docker image?</summary><br>
<table><tr><td>

**Короткий ответ**

Команда читает Dockerfile и build context, создавая image с заданным tag.

**Полный ответ**

Команда `docker build` выбирает Dockerfile и контекст сборки. Например, из корня frontend-проекта, в котором уже есть
Dockerfile:

```bash
docker build -t frontend-app:local .
docker image inspect frontend-app:local --format '{{.Id}}'
```

Точка в конце означает путь к контексту, `-t` задает имя и тег результата. Сборка не запускает приложение для
пользователей: инструкции `RUN` выполняются при сборке, а `CMD` задает команду для будущих контейнеров. Второй вызов
проверяет, что образ появился локально. Если Dockerfile расположен в другом каталоге, укажите его через `-f`, сохранив
нужный контекст.

После изменения исходников или lockfile пересоберите образ. Builder может использовать кеш слоев; для диагностики
полного пересчета есть `--no-cache`, но он не обновляет базовый образ автоматически. За получение новой версии базового
образа отвечает `--pull`. Не используйте пересборку без кеша как штатное решение всех проблем.

См. [docker build](https://docs.docker.com/reference/cli/docker/buildx/build/).

</td></tr></table>

</details>

<details>
<summary>Как запустить container?</summary><br>
<table><tr><td>

**Короткий ответ**

--rm удалит остановленный container, а -p опубликует port.

**Полный ответ**

Команда `docker run` создает новый контейнер из образа и запускает его главный процесс. Для собранного ранее образа с
HTTP-сервером на порту 80:

```bash
docker run -d --name interview-web -p 127.0.0.1:8080:80 frontend-app:local
docker ps --filter name=interview-web
curl --fail http://127.0.0.1:8080/
```

`-d` освобождает терминал, `--name` позволяет обращаться к контейнеру по имени. Порт 8080 хоста перенаправляется на 80
контейнера; привязка к loopback ограничивает публикацию локальным хостом. Сервер внутри контейнера должен слушать
доступный интерфейс, а не только свой localhost. Для запуска с автоматическим удалением добавьте `--rm`; в примере он
намеренно отсутствует, чтобы после остановки можно было посмотреть состояние.

Успешное создание контейнера не означает готовность приложения: HTTP-проверку выполняют после запуска сервера, при
необходимости с ограниченным повтором. Если процесс завершился, контейнер исчезнет из обычного `docker ps`;
`docker ps -a` покажет и остановленные экземпляры. `docker start` запускает уже существующий контейнер, `docker run`
создает новый.

![Сборка образа, запуск, остановка, повторный запуск и удаление контейнера](assets/container-lifecycle.png)

См. [docker run](https://docs.docker.com/reference/cli/docker/container/run/).

</td></tr></table>

</details>

<details>
<summary>Как посмотреть логи container?</summary><br>
<table><tr><td>

**Короткий ответ**

Сначала находят container, затем читают stdout/stderr. Приложение должно писать operational logs в стандартные streams.

**Полный ответ**

Контейнер можно найти даже после завершения его главного процесса:

```bash
docker ps -a
docker logs --tail 50 --timestamps interview-web
docker logs --since 5m --follow interview-web
```

Первая команда находит имя и статус, вторая ограничивает вывод последними 50 строками с отметками времени, третья
показывает недавние сообщения и продолжает читать новый вывод. Прерывание просмотра логов через Ctrl+C не останавливает
сам контейнер.

Приложение должно писать диагностические сообщения в stdout и stderr. Файл логов внутри контейнера сам по себе не
попадет в результат `docker logs`. Доступность истории также зависит от настроенного logging driver и ротации. Если
процесс падает до обработки запроса, сопоставьте последние сообщения с кодом выхода из
`docker inspect --format '{{.State.ExitCode}}' interview-web`. Не публикуйте в логах токены и персональные данные.

См. [docker logs](https://docs.docker.com/reference/cli/docker/container/logs/).

</td></tr></table>

</details>

<details>
<summary>Как остановить container?</summary><br>
<table><tr><td>

**Короткий ответ**

docker stop отправляет graceful signal и после timeout завершает process. Приложение должно корректно обрабатывать
shutdown.

**Полный ответ**

Обычная остановка дает процессу возможность завершить текущие операции, закрыть соединения и сохранить состояние:

```bash
docker stop --timeout 20 interview-web
docker inspect --format '{{.State.Status}}' interview-web
docker start interview-web
```

Docker отправляет главному процессу сигнал завершения (обычно SIGTERM, переопределяемый через `STOPSIGNAL`), ждет
заданное время и при необходимости посылает SIGKILL. Приложение должно обрабатывать сигнал; запускающая shell-обертка
должна передавать его процессу или заменять себя через `exec`. Принудительное завершение не позволяет выполнить
обработчик очистки.

Остановка сохраняет контейнер и его writable layer, если не был указан `--rm`. Поэтому после состояния `exited` его
можно запустить повторно. Для удаления остановленного экземпляра используется `docker rm`; это отличается от удаления
образа и не является способом сохранять пользовательские данные. Длительные операции должны укладываться в бюджет
graceful shutdown.

См. [docker stop](https://docs.docker.com/reference/cli/docker/container/stop/).

</td></tr></table>

</details>

<details>
<summary>Как зайти внутрь container?</summary><br>
<table><tr><td>

**Короткий ответ**

exec запускает новый process в работающем container. Команда полезна для диагностики, но production fixes нужно вносить
в image, а не вручную.

**Полный ответ**

Команда `docker exec` запускает дополнительный процесс внутри уже работающего контейнера, не заменяя его главный
процесс:

```bash
docker exec interview-web pwd
docker exec -it interview-web sh
```

Первая команда выполняется без интерактивного терминала и подходит для автоматической проверки. Во второй `-i` сохраняет
stdin, `-t` выделяет псевдотерминал для shell. Команда `exit` завершает только эту shell, а сервер продолжает работать.

Shell должна присутствовать в образе: в минимальном runtime может не быть даже `sh`, а `bash` не обязателен. Тогда
используйте имеющиеся команды, логи и inspect. В остановленном контейнере `exec` не запустится. В отличие от
`docker attach`, который подключается к потокам главного процесса, `exec` создает новый процесс. Изменения файлов
вручную не попадут в новый image; исправления внесите в исходники или Dockerfile и пересоберите образ.

См. [docker exec](https://docs.docker.com/reference/cli/docker/container/exec/).

</td></tr></table>

</details>

### Docker Compose

<details>
<summary>Что такое Docker Compose?</summary><br>
<table><tr><td>

**Короткий ответ**

Compose описывает несколько связанных containers, networks и volumes в YAML. Он удобен для локального окружения и
integration tests. Production orchestration может использовать другие платформы.

**Полный ответ**

Compose — декларативное описание многоконтейнерного приложения. Вместо серии команд `docker run` команда хранит в
репозитории `compose.yaml`: какие образы запустить, как соединить контейнеры, какие настройки передать и где хранятся
данные. Compose строит модель проекта и создает или обновляет его ресурсы через Docker Engine.

Например, для интеграционного теста API можно поднять приложение с PostgreSQL и Redis в отдельном проекте. У каждого
разработчика одинаковый набор сервисов, а имя проекта позволяет запускать несколько экземпляров окружения с разными
сетями и томами.

Compose не гарантирует готовность приложения только потому, что контейнер запущен. Для этого нужны проверки здоровья и
обработка ошибок подключения. Compose подходит для локальной разработки и простых deployment на одном сервере, но не
предоставляет сам по себе распределенное планирование и failover нескольких узлов. См.
[модель приложения Compose](https://docs.docker.com/compose/intro/compose-application-model/).

</td></tr></table>

</details>

<details>
<summary>Чем Docker Compose отличается от Docker?</summary><br>
<table><tr><td>

**Короткий ответ**

Docker CLI управляет отдельными images и containers, Compose — набором services как одним проектом. Compose вызывает тот
же container runtime. Он добавляет декларативную конфигурацию связей и lifecycle.

**Полный ответ**

Docker предоставляет Engine для сборки образов и запуска контейнеров, а его CLI — команды `docker build`, `docker run`,
`docker network`, `docker volume`. Compose является CLI-плагином `docker compose`, который использует тот же Engine и
добавляет декларативное управление приложением как проектом.

Например, при ручном запуске API и базы данных нужно создать сеть, подключить контейнеры, передать строку подключения и
задать том. В Compose эти связи описываются один раз, а `docker compose up` приводит окружение к описанной конфигурации.
Повторный `up` может пересоздать сервис с изменившимся образом или настройками, не затрагивая неизмененные сервисы.

Compose не заменяет Dockerfile: инструкция `build` указывает, как получить образ сервиса, Dockerfile описывает
содержимое самого образа. `docker ps` покажет и контейнеры Compose, а `docker compose ps` ограничивает список текущим
проектом.

</td></tr></table>

</details>

<details>
<summary>Что такое service в docker-compose.yml?</summary><br>
<table><tr><td>

**Короткий ответ**

Service описывает image/build, command, ports, environment, volumes и dependencies одного типа container. Compose
создает container instances service. Имя service также работает как DNS hostname внутри default network.

**Полный ответ**

`services` содержит именованные определения компонентов приложения. У каждого сервиса как минимум задается готовый
`image` или контекст `build`, а при необходимости переопределяются команда, окружение, mounts и сети. Compose создает
контейнеры по этим определениям.

Имя `backend` — логическое имя сервиса, а не идентификатор одного конкретного контейнера. В общей сети сервис доступен
по этому имени, даже если его контейнер пересоздали. Сервис можно масштабировать до нескольких экземпляров;
фиксированное `container_name` мешает масштабированию, а одинаковый опубликованный host port создаст конфликт на одной
машине.

Зависимость `depends_on` управляет порядком запуска, но без `condition: service_healthy` не означает, что приложение уже
принимает запросы. Полный список свойств описан в
[Compose file reference](https://docs.docker.com/reference/compose-file/services/).

</td></tr></table>

</details>

<details>
<summary>Что такое network в Docker Compose?</summary><br>
<table><tr><td>

**Короткий ответ**

Network соединяет services и изолирует их от других проектов. Containers обращаются друг к другу по service name и
внутреннему port. Host port mapping для межконтейнерной связи не нужен.

**Полный ответ**

По умолчанию Compose создает отдельную сеть проекта. Контейнеры в ней получают DNS-имена сервисов и обращаются к ним по
внутреннему порту, даже если эти порты не опубликованы на хосте.

Если у API задано `ports: ['127.0.0.1:8081:3000']`, браузер на машине разработчика обращается к `http://localhost:8081`,
а другой контейнер в той же сети — к `http://api:3000`. Важно не использовать `localhost` внутри соседнего контейнера:
это его собственный loopback. Также DNS-имя `api` из Compose обычно недоступно браузеру на хосте.

При пересоздании IP контейнера может меняться, поэтому лучше использовать имя сервиса и повторно устанавливать
соединение при сбоях. Для ограничения доступа можно разделить frontend/backend и database по сетям, подключив API к
обеим; сетевое разделение не заменяет авторизацию в самом API. См.
[сетевую модель Compose](https://docs.docker.com/compose/how-tos/networking/).

</td></tr></table>

</details>

<details>
<summary>Что такое volume в Docker Compose?</summary><br>
<table><tr><td>

**Короткий ответ**

Volume объявляет persistent или bind-mounted storage для services. Named volume управляется Docker, bind mount связывает
конкретный host path. Неправильный mount может скрыть файлы из image.

**Полный ответ**

Тома позволяют хранить изменяемые данные за пределами writable layer контейнера. Named volume управляется Docker, обычно
имеет имя с префиксом проекта и продолжает существовать после удаления контейнера. Bind mount подключает путь хостовой
файловой системы непосредственно в контейнер.

Например, `db-data:/var/lib/postgresql/data` используют для данных PostgreSQL 16, а `./src:/app/src` — для локального
исходного кода с hot reload. Относительные пути зависят от расположения Compose-файла, а bind mount зависит от файловой
системы хоста. Если подключить каталог поверх уже существующих файлов образа, эти файлы будут скрыты, пока mount
активен; так легко случайно скрыть установленные зависимости. Для конфигурации, которую не нужно менять из контейнера,
полезен режим read-only (`:ro`).

Сохранение named volume после `down` защищает от обычного пересоздания контейнеров, но не заменяет backup:
`down --volumes` удаляет принадлежащие проекту тома. См. [volumes](https://docs.docker.com/engine/storage/volumes/) и
[bind mounts](https://docs.docker.com/engine/storage/bind-mounts/).

</td></tr></table>

</details>

<details>
<summary>Как запустить несколько сервисов одной командой?</summary><br>
<table><tr><td>

**Короткий ответ**

up создает network, builds нужные images и запускает services. --build принудительно учитывает изменения Dockerfile и
context.

**Полный ответ**

В каталоге с `compose.yaml` запускают `docker compose up`. При необходимости Compose создает ресурсы проекта, получает
образы, создает или пересоздает контейнеры, подключает их к сетям и запускает в порядке зависимостей.

```bash
docker compose config -q
docker compose up --build -d --wait
docker compose ps
```

`config -q` проверяет итоговую Compose-конфигурацию, `--build` собирает образы перед запуском (но не отключает build
cache), `-d` оставляет окружение работать в фоне, `--wait` ожидает состояния running или healthy у сервисов. Без
healthcheck running не гарантирует готовность API или базы данных.

В CI полезно задавать уникальный project name, чтобы параллельные запуски не разделяли сети и тома. При этом
фиксированные host ports все равно конфликтуют между проектами. См.
[docker compose up](https://docs.docker.com/reference/cli/docker/compose/up/).

</td></tr></table>

</details>

<details>
<summary>Как посмотреть логи через Docker Compose?</summary><br>
<table><tr><td>

**Короткий ответ**

Команда агрегирует logs всех services; можно указать имя одного service. -f продолжает следить за output.

**Полный ответ**

`docker compose logs` объединяет вывод stdout/stderr контейнеров проекта. По префиксу строки видно, какой сервис и
экземпляр ее записал. Для диагностики удобно ограничить время, количество строк и список сервисов:

```bash
docker compose ps -a
docker compose logs --timestamps --since=10m --tail=100 api db
docker compose logs -f api
```

Первый вызов помогает заметить уже остановившийся контейнер, второй позволяет сопоставить ошибку API с событием в базе,
третий показывает новые сообщения. `Ctrl+C` прекращает просмотр логов, но не останавливает сервисы, запущенные в фоне.

Логи доступны при поддержке чтения выбранным logging driver; файлы, в которые приложение пишет напрямую, могут в этот
вывод не попасть. Логи не заменяют метрики, а для воспроизведения ошибки важно не публиковать секреты из вывода. См.
[docker compose logs](https://docs.docker.com/reference/cli/docker/compose/logs/).

</td></tr></table>

</details>

<details>
<summary>Как остановить окружение?</summary><br>
<table><tr><td>

**Короткий ответ**

down останавливает и удаляет containers и project network. Named volumes сохраняются, если не добавить --volumes.

**Полный ответ**

`docker compose stop` останавливает контейнеры, сохраняя их для следующего `docker compose start`. `docker compose down`
удаляет контейнеры и созданные сети проекта, оставляя обычные named volumes и образы по умолчанию.

```bash
docker compose stop
docker compose start
docker compose down
```

После `down` следующая команда `up` создаст новые контейнеры и подключит сохраненные named volumes. Anonymous volumes по
умолчанию тоже не удаляются, но их случайные имена не гарантируют повторное подключение при новом `up`.

Для одноразовой тестовой базы `down --volumes` позволяет намеренно сбросить данные, но использовать его в рабочем
окружении без проверки нельзя. External сети и тома Compose не удаляет. См.
[docker compose down](https://docs.docker.com/reference/cli/docker/compose/down/).

</td></tr></table>

</details>

<details>
<summary>Как Docker Compose помогает frontend-разработчику?</summary><br>
<table><tr><td>

**Короткий ответ**

Одной командой поднимает frontend, backend, database и mocks с согласованными адресами. Это уменьшает расхождения
локального окружения и onboarding. Health checks и seed data делают сценарий надежнее простого порядка запуска.

**Полный ответ**

Frontend-разработчик может поднимать API, тестовые данные и веб-сервер с одинаковыми адресами независимо от локально
установленных языков и runtime. При этом важно различать адреса, доступные контейнерам, и адреса, доступные браузеру.

Минимальный пример с nginx: backend выступает статическим mock-сервером, frontend раздает страницу и проксирует запросы
`/api/` во внутреннюю сеть. Создайте рядом с `compose.yaml` файл `default.conf` из следующего примера.

```yaml
services:
  frontend:
    image: nginx:alpine
    ports:
      - '127.0.0.1:4200:80'
    volumes:
      - ./default.conf:/etc/nginx/conf.d/default.conf:ro
    depends_on:
      backend:
        condition: service_healthy

  backend:
    image: nginx:alpine
    healthcheck:
      test: ['CMD', 'wget', '-q', '-O', '/dev/null', 'http://127.0.0.1/']
      interval: 5s
      timeout: 2s
      retries: 5
```

Содержимое `default.conf`:

```nginx
server {
    listen 80;
    root /usr/share/nginx/html;

    location /api/ {
        proxy_pass http://backend/;
    }
}
```

После `docker compose up -d --wait` запрос `curl http://localhost:4200/api/` должен вернуть стандартную страницу nginx
от backend. В реальном приложении вместо mock будет API, а вместо стандартной страницы frontend — сборка SPA. В браузере
достаточно относительного адреса `/api/`: он не должен знать имя `backend`, а отдельный опубликованный порт backend не
требуется. Healthcheck обеспечивает стартовую готовность, но не гарантирует, что backend не упадет позже. См.
[управление порядком запуска](https://docs.docker.com/compose/how-tos/startup-order/) и
[proxy_pass](https://nginx.org/en/docs/http/ngx_http_proxy_module.html#proxy_pass).

</td></tr></table>

</details>
