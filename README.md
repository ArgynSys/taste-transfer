# SpotiFlee

**Move your music from one Spotify account to another.** SpotiFlee is a free, open-source website that transfers saved tracks, albums, followed artists, and playlists you own. It runs in your browser; there is no SpotiFlee server.

<p align="center"><a href="https://argynsys.github.io/taste-transfer/"><strong>🌐 Open SpotiFlee</strong></a> · <a href="https://argynsys.github.io/taste-transfer/privacy.html">Privacy</a></p>

The site follows your browser language and supports English, Russian, Kazakh, Ukrainian, French, Hindi, Simplified Chinese, German, and Polish. You can also choose a language manually.

## What transfers

| Spotify data | Result |
| --- | --- |
| Liked tracks | Saved to the destination account’s **Liked Songs**, not copied into a playlist |
| Saved albums | Saved to the destination library |
| Followed artists | Followed from the destination account |
| Playlists owned by the source account | Copied as private playlists, preserving track order |
| Playlists owned by someone else or collaborative playlists | Skipped |
| Listening history, Wrapped, and Spotify’s internal Taste Profile | Not available through this transfer |

A rerun skips complete playlist copies and resumes incomplete copies. If a copy was edited manually, SpotiFlee leaves it alone and flags it for review. The source account is never modified.

## Use the website

1. Create a Spotify app in the [Spotify Developer Dashboard](https://developer.spotify.com/dashboard) and copy its **Client ID**. SpotiFlee never asks for a Client Secret.
2. Add the exact Redirect URI displayed on the site to your Spotify app settings and save it.
3. Enter the Client ID on the [SpotiFlee website](https://argynsys.github.io/taste-transfer/).
4. Connect the old account, review the data, connect the new account, and start the transfer.

Spotify sign-in opens in a small popup. If your browser blocks it, sign-in continues in the same tab.

## Spotify access requirements

The website is public, but Spotify controls which accounts can use a developer app. The project does not have a shared OAuth app for public sign-in, so visitors need a Client ID from an app they own or are allowed to use.

For Spotify Personal Tier, the **app owner needs Premium**. The owner can add up to five other Spotify accounts under **Users and Access**; add both source and destination accounts. The accounts being transferred do not need Premium just to use the Web API. A generally available app requires Spotify Business Tier, a registered organization, business verification, and Spotify approval.

See Spotify’s [access tiers](https://developer.spotify.com/personal/documentation/web-api/concepts/access-tiers) and [user management](https://developer.spotify.com/personal/documentation/web-api/concepts/user-management) documentation. An OAuth consent screen by itself does not confirm API access; an account outside the allowlist can still receive a 403 response.

## Privacy

- Spotify API requests run directly from your browser to Spotify.
- Access tokens stay in the current tab’s memory.
- A compact source-library snapshot is held in `sessionStorage` while you switch accounts, then removed after a successful transfer. You can also clear it from the site.
- The site has no project API server, database, analytics, ads, or third-party font requests. Fonts are hosted in this repository.
- The transfer only adds items to the destination account. It does not remove items from the source account.

Read the full [Privacy notice](https://argynsys.github.io/taste-transfer/privacy.html).

## Run locally

Serve the repository as a static site:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/` and add that exact origin as a Redirect URI in your Spotify app. OAuth does not work when opening `index.html` directly with `file://`.

## Not supported yet

Spotify does not provide an API to export or write its internal recommendation profile, Wrapped, or full listening history through this flow. YouTube Music, Deezer, and SoundCloud are not connected yet. Each needs its own API and permissions review; regular YouTube channel subscriptions will not be treated as music follows.

SpotiFlee is an independent open-source project and is not affiliated with Spotify.

---

## Русский

**Перенеси свою музыку с одного аккаунта Spotify на другой.** SpotiFlee — бесплатный сайт с открытым исходным кодом. Он переносит сохранённые треки и альбомы, подписки на артистов и собственные плейлисты. Сайт работает в браузере: сервер SpotiFlee не нужен.

<p align="center"><a href="https://argynsys.github.io/taste-transfer/"><strong>🌐 Открыть SpotiFlee</strong></a> · <a href="https://argynsys.github.io/taste-transfer/privacy.html">Конфиденциальность</a></p>

Сайт выбирает язык по настройкам браузера. Доступны английский, русский, казахский, украинский, французский, хинди, упрощённый китайский, немецкий и польский. Язык можно сменить вручную.

### Что переносится

| Данные Spotify | Результат |
| --- | --- |
| Лайкнутые треки | Сохраняются в «Любимые треки» нового аккаунта, а не в плейлист |
| Сохранённые альбомы | Сохраняются в библиотеке нового аккаунта |
| Подписки на артистов | Переносятся на новый аккаунт |
| Плейлисты старого аккаунта | Копируются как приватные, с сохранением порядка треков |
| Чужие и совместные плейлисты | Пропускаются |
| История прослушивания, Wrapped и внутренний Taste Profile Spotify | Не переносятся через этот API |

При повторном запуске готовые копии плейлистов пропускаются, а незавершённые продолжаются. Если копию меняли вручную, SpotiFlee оставит её как есть и отметит в отчёте. Старый аккаунт не меняется.

### Как пользоваться

1. Создай приложение в [Spotify Developer Dashboard](https://developer.spotify.com/dashboard) и скопируй **Client ID**. Client Secret не нужен.
2. Добавь в настройки приложения точный Redirect URI, который показывает сайт, и сохрани изменения.
3. Введи Client ID на [сайте SpotiFlee](https://argynsys.github.io/taste-transfer/).
4. Подключи старый аккаунт, проверь найденное, подключи новый и запусти перенос.

Вход Spotify открывается в небольшом окне. Если браузер блокирует его, авторизация продолжится в этой же вкладке.

### Ограничения Spotify

Сайт открыт всем, но доступ к Spotify API контролирует Spotify. У проекта пока нет общего OAuth-приложения для входа всех посетителей. Нужен Client ID приложения, которым ты владеешь или к которому тебя добавили.

В Spotify Personal Tier **владелец приложения должен иметь Premium**. Владелец может добавить ещё до пяти Spotify-аккаунтов в разделе **Users and Access** — добавь оба аккаунта, между которыми переносишь музыку. Самим переносимым аккаунтам Premium для доступа к Web API не нужен. Для общего публичного приложения нужны Spotify Business Tier, зарегистрированная организация, проверка бизнеса и одобрение Spotify.

Подробнее: [уровни доступа](https://developer.spotify.com/personal/documentation/web-api/concepts/access-tiers) и [список разрешённых пользователей](https://developer.spotify.com/personal/documentation/web-api/concepts/user-management). Согласие на OAuth само по себе не подтверждает доступ к API: если аккаунта нет в списке, запрос может завершиться ошибкой 403.

### Конфиденциальность

- Запросы к Spotify API отправляются прямо из браузера.
- Токен доступа хранится только в памяти текущей вкладки.
- Временный снимок библиотеки хранится в `sessionStorage`, пока ты переключаешь аккаунты; после успешного переноса он удаляется. Его также можно очистить на сайте.
- У проекта нет API-сервера, базы данных, аналитики, рекламы или внешних запросов за шрифтами. Шрифты хранятся в репозитории.
- Перенос добавляет данные в новый аккаунт и ничего не удаляет из старого.

Полная [политика конфиденциальности](https://argynsys.github.io/taste-transfer/privacy.html).

### Локальный запуск

Запусти статический сервер из папки проекта:

```sh
python3 -m http.server 8000
```

Открой `http://localhost:8000/` и добавь этот адрес в Redirect URI приложения Spotify. OAuth не работает при открытии `index.html` через `file://`.

### Пока не поддерживается

Этот перенос не получает из Spotify алгоритмический Taste Profile, Wrapped или полную историю прослушивания. YouTube Music, Deezer и SoundCloud пока не подключены. Для каждого сервиса отдельно проверю API и разрешения; обычные подписки на YouTube-каналы не будут считаться подписками на артистов.

SpotiFlee — независимый open-source проект, не связанный со Spotify.
