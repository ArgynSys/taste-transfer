<p align="center"><img src="assets/spotiflee-duck.png" alt="Утка SpotiFlee уносит пластинки в чемодане" width="240"></p>

# SpotiFlee

<p align="center"><a href="https://argynsys.github.io/taste-transfer/"><strong>🌐 Открыть SpotiFlee</strong></a> · <a href="https://argynsys.github.io/taste-transfer/privacy.html">Конфиденциальность</a></p>

Я сделал этот проект для переезда со старого Spotify-аккаунта на новый. Не хотелось заново собирать библиотеку и артистов вручную, поэтому сначала переношу сохранённую музыку, подписки и собственные плейлисты. Старый аккаунт при этом остаётся как есть.

Это статический сайт: личный сервер не нужен, а Spotify-токен остаётся в памяти вкладки. Проект пока использует Spotify Web API и требует Client ID приложения Spotify.

## Что переносится

| Данные | Перенос |
| --- | --- |
| Лайкнутые треки | Добавляются в «Любимые треки» нового аккаунта, не в плейлист |
| Сохранённые альбомы | Да |
| Подписки на артистов | Да |
| Плейлисты, созданные старым аккаунтом | Копируются; в новом аккаунте создаются закрытыми |
| Плейлисты, созданные другими пользователями | Нет |
| Совместные плейлисты | Нет |
| История прослушивания, Wrapped и рекомендации Spotify | Не импортируются |

Spotify не предоставляет API для чтения или записи своей внутренней модели рекомендаций. Перенос библиотеки и собственных плейлистов сохраняет доступные данные аккаунта, но не восстанавливает алгоритмические рекомендации.

## Как пользоваться

1. На [сайте SpotiFlee](https://argynsys.github.io/taste-transfer/) укажи Client ID своего Spotify-приложения.
2. Подключи старый аккаунт и проверь найденные данные.
3. Подключи новый аккаунт и сверь оба Spotify ID.
4. Запусти перенос. Лайкнутые треки сохраняются в раздел «Любимые треки», а собственные плейлисты копируются отдельно и остаются приватными.

При повторном запуске SpotiFlee находит свои копии плейлистов: завершённые пропускает, а прерванные продолжает с недобавленных треков. Если состав найденной копии вручную меняли, программа оставляет её как есть и сообщает об этом, чтобы случайно не затереть изменения.

## Запуск

1. Создай приложение в [Spotify Developer Dashboard](https://developer.spotify.com/dashboard) и скопируй Client ID. Client Secret не нужен.
2. Добавь в приложении Redirect URI, который показывает сайт; адрес должен совпадать полностью.
3. Для Personal Tier владелец приложения должен иметь Premium и добавить оба аккаунта в Users and Access. Лимит — до пяти пользователей приложения.
4. Открой сайт по HTTPS, введи Client ID и следуй трём шагам на странице.

На GitHub Pages сайт будет открываться по HTTPS. Для локальной разработки запусти простой статический сервер из папки проекта, например:

```sh
python3 -m http.server 8000
```

Открой `http://localhost:8000/` и добавь этот адрес в Redirect URIs приложения Spotify. OAuth не работает при открытии страницы напрямую через `file://`.

## Публикация и индексация

Файлы проекта можно опубликовать как GitHub Pages без сборки. В настройках репозитория выбери **Settings → Pages → Deploy from a branch**, ветку `main` и папку `/ (root)`.

В `index.html`, `privacy.html`, `robots.txt` и `sitemap.xml` указаны адреса `https://argynsys.github.io/taste-transfer/`. Если изменится владелец или имя репозитория, поправь их перед публикацией.

Для поисковых систем уже подготовлены title, description, Open Graph, canonical URL, структурированные данные `SoftwareApplication`, `robots.txt` и `sitemap.xml`. Это делает страницы доступными для индексации, но не гарантирует сроки или факт появления в поиске. После публикации можно отправить sitemap в Google Search Console.

Публичная GitHub Pages-страница сама по себе не снимает ограничения OAuth приложения. Personal Tier рассчитан на личные проекты и допускает до пяти пользователей; оба Spotify-аккаунта для переноса нужно добавить в Users and Access. Владелец приложения должен иметь Premium. Для общего Client ID и всех посетителей нужен Business Tier с проверкой бизнеса и одобрением Spotify.

## Данные и безопасность

- Client ID вводится в браузере и используется только для Spotify OAuth.
- Client Secret не запрашивается и не хранится.
- Access token находится в памяти вкладки и не записывается на диск.
- Сокращённый снимок библиотеки временно лежит в `sessionStorage`, чтобы пережить переход к странице авторизации и обратно.
- После успешного переноса снимок удаляется. Кнопка «Очистить данные» удаляет снимок и временную настройку Client ID.
- Запросы идут из браузера напрямую к Spotify. У проекта нет API-сервера, базы данных, аналитики и рекламных скриптов. Шрифты лежат в репозитории, поэтому страница не обращается к Google Fonts.
- Перенос добавляет данные в целевой аккаунт. Он не удаляет ничего из исходного аккаунта и не отменяет подписки.

Если запрос завершится ошибкой в середине работы, Spotify может уже сохранить часть изменений. При повторном запуске лайкнутые треки отправляются в библиотеку через endpoint сохранённых элементов, а плейлисты проверяются по маркеру источника. Полная копия пропускается; неполная продолжается с оставшихся треков. Изменённые вручную копии программа не переписывает и помечает для проверки.

## Границы API

Перенос касается только музыкальной библиотеки, доступной через Spotify Web API. Снимок не включает полную историю прослушивания и внутренний Taste Profile. Историю или архивы Spotify не анализируем и не используем для построения профиля рекомендаций.

Spotify разрешает передачу личных данных пользователя и метаданных его собственных плейлистов; проект работает в этих пределах. Подробнее: [Spotify Developer Policy](https://developer.spotify.com/policy) и [Spotify Web API](https://developer.spotify.com/documentation/web-api).

YouTube Music, Deezer и SoundCloud пока не подключены. Для YouTube Music отдельно проверим официальный API, чтобы не переносить обычные YouTube-подписки как подписки на артистов.

## English

SpotiFlee is a small browser-based tool for moving from one Spotify account to another. [Open the site](https://argynsys.github.io/taste-transfer/). It copies saved music, followed artists, and user-owned playlists. The site is static: Spotify requests run in the browser, with no project server or database.

### Current scope

- Liked tracks are saved to the destination account’s “Liked Songs” library, not made into a playlist. Albums are saved to the library too.
- Followed artists are followed on the destination account.
- Playlists owned by the source account are copied as private playlists.
- Playlists owned by other people and collaborative playlists are skipped.
- Re-running detects completed copies and resumes interrupted ones; playlists whose contents were changed manually are left untouched and flagged for review.
- Listening history, Wrapped, and Spotify's internal recommendation model cannot be imported.

To run it, create a Spotify Developer app, enter its Client ID on the page, and register the exact Redirect URI shown there. No Client Secret is used. Personal Tier requires Premium for the app owner and allows up to five users; add both Spotify accounts to Users and Access.

For GitHub Pages, publish the repository root from the `main` branch. Update the canonical URLs and sitemap if the repository owner or name changes. Metadata, Open Graph tags, JSON-LD, `robots.txt`, and `sitemap.xml` are included for search engines. Indexing is not guaranteed.

The access token stays in browser memory. A compact snapshot is held in `sessionStorage` only while the account switch is in progress. Nothing is sent to a project server. Fonts are self-hosted; the page does not request Google Fonts. Spotify's policy allows transfer of a user's personal data and metadata for their own playlists; the project stays within that scope.

YouTube Music, Deezer, and SoundCloud are not connected yet. Each needs a separate review of its supported API and account permissions before it is added.

## Ссылки на API / API references

- [Spotify library endpoints](https://developer.spotify.com/documentation/web-api/reference/save-library-items)
- [Spotify user libraries](https://developer.spotify.com/documentation/web-api/reference/get-users-saved-tracks)
- [Spotify playlists](https://developer.spotify.com/documentation/web-api/concepts/playlists)
- [Spotify PKCE authorization](https://developer.spotify.com/documentation/web-api/tutorials/code-pkce-flow)
