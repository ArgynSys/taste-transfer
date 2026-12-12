# SpotiFlee

Spotify has no button for moving your library to another account, so I made a small site that does it. It copies liked songs, saved albums, followed artists and the playlists you created from one account to another.

Site: https://argynsys.github.io/taste-transfer/ · [privacy](https://argynsys.github.io/taste-transfer/privacy.html)

Everything runs in your browser and talks to Spotify directly. There's no backend.

## What gets copied

- Liked songs go into Liked Songs on the new account (not into a playlist).
- Saved albums and followed artists are copied as-is.
- Playlists you own are copied as private playlists, same track order.
- Other people's and collaborative playlists are skipped.
- Listening history, Wrapped and recommendations can't be moved: Spotify's API doesn't expose them.

The old account is only read, never changed. If something breaks halfway, just run it again: finished playlists are skipped and unfinished ones continue. If you edited a copied playlist by hand, it's left alone and shown in the report.

## Setup

Spotify doesn't let random people log into a hobby app, so you need your own Client ID:

1. Create an app in the [Spotify Developer Dashboard](https://developer.spotify.com/dashboard).
2. Add the Redirect URI shown on the site to the app settings.
3. In **Users and Access**, add both accounts (old and new).
4. Paste the Client ID on the site, log into the old account, then the new one, and start.

No Client Secret needed. The app owner needs Premium, the accounts you transfer between don't. Details: [access tiers](https://developer.spotify.com/personal/documentation/web-api/concepts/access-tiers), [user management](https://developer.spotify.com/personal/documentation/web-api/concepts/user-management). If you get a 403 after logging in, the account most likely isn't in the Users and Access list.

## Privacy

The token lives only in the tab's memory. A snapshot of the old library sits in `sessionStorage` while you switch accounts and is deleted after the transfer. No analytics, no ads, fonts are self-hosted. Full notice: [privacy.html](https://argynsys.github.io/taste-transfer/privacy.html).

## Running locally

It's a static site:

```sh
python3 -m http.server 8000
```

Then add `http://localhost:8000/` as a Redirect URI in your Spotify app. Opening `index.html` via `file://` won't work, OAuth needs a real origin.

The UI is in English, Russian, Kazakh, Ukrainian, French, Hindi, Chinese, German and Polish.

Not affiliated with Spotify.

---

## По-русски

У Spotify нет кнопки, чтобы переехать на другой аккаунт, поэтому я сделал сайт, который это делает. Он переносит лайкнутые треки, альбомы, подписки на артистов и твои плейлисты с одного аккаунта на другой.

Сайт: https://argynsys.github.io/taste-transfer/

Всё работает в браузере, запросы идут напрямую в Spotify, своего сервера нет. Старый аккаунт только читается. Чужие и совместные плейлисты пропускаются, историю прослушивания и Wrapped API Spotify перенести не даёт. Если перенос оборвался, просто запусти ещё раз: готовые плейлисты пропустятся, недокопированные продолжатся.

Как настроить:

1. Создай приложение в [Spotify Developer Dashboard](https://developer.spotify.com/dashboard).
2. Добавь в его настройки Redirect URI, который показывает сайт.
3. В **Users and Access** добавь оба аккаунта: старый и новый.
4. Вставь Client ID на сайте, войди в старый аккаунт, потом в новый, и запускай.

Client Secret не нужен. Premium нужен только владельцу приложения. Если после входа прилетает 403, скорее всего, аккаунта нет в Users and Access.

Локально: `python3 -m http.server 8000`, потом добавь `http://localhost:8000/` в Redirect URI.
