/*
 * SpotiFlee
 * Browser-only Spotify account migration. No server, analytics, or token storage.
 */

const SPOTIFY_AUTH = 'https://accounts.spotify.com/authorize';
const SPOTIFY_TOKEN = 'https://accounts.spotify.com/api/token';
const SPOTIFY_API = 'https://api.spotify.com/v1';
const SOURCE_SCOPES = [
  'user-read-private',
  'user-library-read',
  'user-follow-read',
  'playlist-read-private'
];
const TARGET_SCOPES = [
  'user-read-private',
  'user-library-modify',
  'user-follow-modify',
  'playlist-read-private',
  'playlist-modify-private'
];

const $ = (id) => document.getElementById(id);
const clientInput = $('client-id');
const redirectInput = $('redirect-uri');
const sourceCard = $('source-card');
const reviewCard = $('review-card');
const setupError = $('setup-error');
const sourceError = $('source-error');
const transferError = $('transfer-error');
let accessToken = null;
let activeAccount = null;
let sourceSnapshot = null;
let transferReport = null;
let authPopup = null;
let authChannel = null;

const OAUTH_CALLBACK_MESSAGE = 'spotiflee:oauth-callback';

redirectInput.value = window.location.origin + window.location.pathname;

function setError(element, message) {
  element.textContent = message;
  element.hidden = !message;
}

function setStep(step) {
  const cards = [$('setup-card'), sourceCard, reviewCard];
  cards.forEach((card, index) => {
    card.classList.toggle('active', index + 1 === step);
    card.classList.toggle('done', index + 1 < step);
  });
}

function base64Url(bytes) {
  let binary = '';
  bytes.forEach((byte) => { binary += String.fromCharCode(byte); });
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

async function makeCodeChallenge(verifier) {
  const data = new TextEncoder().encode(verifier);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return base64Url(new Uint8Array(digest));
}

async function beginLogin(role) {
  setError(setupError, '');
  setError(sourceError, '');
  setError(transferError, '');
  const clientId = clientInput.value.trim();
  if (!clientId) {
    setError(setupError, 'Enter your Spotify app Client ID.');
    clientInput.focus();
    return;
  }
  if (!window.isSecureContext) {
    setError(setupError, 'OAuth requires HTTPS. Open the GitHub Pages site or localhost.');
    return;
  }

  if (authPopup && !authPopup.closed) authPopup.close();
  if (authChannel) authChannel.close();
  authPopup = window.open('about:blank', 'spotiflee-spotify-login', 'popup,width=520,height=720');

  const verifier = base64Url(crypto.getRandomValues(new Uint8Array(64)));
  const challenge = await makeCodeChallenge(verifier);
  const state = base64Url(crypto.getRandomValues(new Uint8Array(24)));
  sessionStorage.setItem('taste_transfer_client_id', clientId);
  sessionStorage.setItem('taste_transfer_redirect_uri', redirectInput.value);
  sessionStorage.setItem('taste_transfer_verifier', verifier);
  sessionStorage.setItem('taste_transfer_state', state);
  sessionStorage.setItem('taste_transfer_role', role);

  if (authPopup && 'BroadcastChannel' in window) {
    authChannel = new BroadcastChannel(`spotiflee-oauth-${state}`);
    authChannel.onmessage = (event) => {
      if (event.data?.type !== OAUTH_CALLBACK_MESSAGE) return;
      const callbackQuery = new URLSearchParams(event.data.search || '');
      if (callbackQuery.get('state') !== sessionStorage.getItem('taste_transfer_state')) return;
      authChannel.close();
      authChannel = null;
      authPopup = null;
      void finishLogin(event.data.search);
    };
  }

  const query = new URLSearchParams({
    client_id: clientId,
    response_type: 'code',
    redirect_uri: redirectInput.value,
    scope: (role === 'source' ? SOURCE_SCOPES : TARGET_SCOPES).join(' '),
    state,
    code_challenge_method: 'S256',
    code_challenge: challenge,
    show_dialog: 'true'
  });
  const authorizationUrl = `${SPOTIFY_AUTH}?${query.toString()}`;
  if (authPopup && !authPopup.closed) {
    authPopup.location.assign(authorizationUrl);
    authPopup.focus();
  } else {
    window.location.assign(authorizationUrl);
  }
}

function relayPopupCallback() {
  const query = new URLSearchParams(window.location.search);
  if (!query.has('code') && !query.has('error')) return false;
  if (!window.opener || window.opener.closed) return false;

  const message = { type: OAUTH_CALLBACK_MESSAGE, search: window.location.search };
  const state = query.get('state');
  if (state && 'BroadcastChannel' in window) {
    const channel = new BroadcastChannel(`spotiflee-oauth-${state}`);
    channel.postMessage(message);
    channel.close();
  } else {
    window.opener.postMessage(message, window.location.origin);
  }
  window.close();
  return true;
}

async function finishLogin(search = window.location.search) {
  const query = new URLSearchParams(search);
  const code = query.get('code');
  const providerError = query.get('error');
  if (!code && !providerError) return;

  const role = sessionStorage.getItem('taste_transfer_role');
  const expectedState = sessionStorage.getItem('taste_transfer_state');
  const verifier = sessionStorage.getItem('taste_transfer_verifier');
  const redirectUri = sessionStorage.getItem('taste_transfer_redirect_uri');
  const clientId = sessionStorage.getItem('taste_transfer_client_id');
  if (window.location.search) {
    window.history.replaceState({}, document.title, redirectUri || window.location.pathname);
  }

  if (providerError) {
    showAuthError(role, `Spotify could not complete sign-in: ${providerError}.`);
    return;
  }
  if (!role || !expectedState || query.get('state') !== expectedState || !verifier || !clientId) {
    showAuthError(role, 'Could not verify sign-in. Clear the data and start over.');
    return;
  }

  try {
    const tokenResponse = await fetch(SPOTIFY_TOKEN, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: clientId,
        grant_type: 'authorization_code',
        code,
        redirect_uri: redirectUri,
        code_verifier: verifier
      })
    });
    const tokenData = await tokenResponse.json();
    if (!tokenResponse.ok || !tokenData.access_token) {
      throw new Error(tokenData.error_description || tokenData.error || `OAuth error ${tokenResponse.status}`);
    }
    accessToken = tokenData.access_token;
    sessionStorage.removeItem('taste_transfer_verifier');
    sessionStorage.removeItem('taste_transfer_state');
    sessionStorage.removeItem('taste_transfer_role');

    activeAccount = await getJson('/me', accessToken);
    if (role === 'source') {
      $('source-status').textContent = 'Reading saved tracks, albums, followed artists, and your playlists…';
      $('connect-source').disabled = true;
      const snapshot = await collectSource(accessToken, activeAccount);
      sourceSnapshot = snapshot;
      sessionStorage.setItem('taste_transfer_source', JSON.stringify(snapshot));
      renderSource(snapshot);
      setStep(2);
      scrollToCard(sourceCard);
    } else {
      sourceSnapshot = readSourceSnapshot();
      if (!sourceSnapshot) throw new Error('Old account snapshot not found. Connect the source account again.');
      if (activeAccount.id === sourceSnapshot.profile.id) {
        accessToken = null;
        throw new Error('This is the same account as the source. Sign out of Spotify and connect the new account.');
      }
      renderReview(sourceSnapshot, activeAccount);
      setStep(3);
      scrollToCard(reviewCard);
    }
  } catch (error) {
    accessToken = null;
    showAuthError(role, error.message || 'Could not connect to Spotify.');
  }
}

function showAuthError(role, message) {
  if (role === 'target') {
    setError(transferError, message);
    setStep(3);
    scrollToCard(reviewCard);
  } else {
    setError(sourceError, message);
    setStep(1);
    $('connect-source').disabled = false;
  }
}

async function fetchSpotify(url, token, options = {}) {
  let attempt = 0;
  while (true) {
    const response = await fetch(url.startsWith('http') ? url : `${SPOTIFY_API}${url}`, {
      ...options,
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${token}`,
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...(options.headers || {})
      }
    });
    if (response.status === 429 && attempt < 5) {
      const seconds = Number(response.headers.get('Retry-After') || 5);
      await new Promise((resolve) => window.setTimeout(resolve, Math.min(seconds, 60) * 1000));
      attempt += 1;
      continue;
    }
    if (response.status >= 500 && attempt < 4) {
      await new Promise((resolve) => window.setTimeout(resolve, Math.min(2 ** attempt, 16) * 1000));
      attempt += 1;
      continue;
    }
    if (!response.ok) {
      let detail = '';
      try {
        const body = await response.json();
        detail = body.error?.message || body.error_description || '';
      } catch (_) { /* Response may not contain JSON. */ }
      const guidance = response.status === 403
        ? ' In Personal Tier, add this Spotify account under Users and Access; the app owner needs Premium.'
        : '';
      throw new Error(`Spotify API ${response.status}${detail ? `: ${detail}` : ''}${guidance}`);
    }
    const responseText = await response.text();
    if (!responseText.trim()) return null;
    try {
      return JSON.parse(responseText);
    } catch (_) {
      throw new Error(`Spotify API returned invalid JSON (${response.status}).`);
    }
  }
}

async function getJson(path, token) {
  return fetchSpotify(path, token);
}

async function getAllPages(path, token) {
  let url = path;
  const all = [];
  while (url) {
    const page = await getJson(url, token);
    if (Array.isArray(page?.items)) all.push(...page.items);
    url = page?.next;
  }
  return all;
}

function getUri(item, property) {
  const object = item && item[property];
  return object && typeof object.uri === 'string' ? object.uri : null;
}

async function getFollowedArtists(token) {
  let url = `${SPOTIFY_API}/me/following?type=artist&limit=50`;
  const artists = [];
  while (url) {
    const page = await fetchSpotify(url, token);
    const section = page?.artists || {};
    artists.push(...(section.items || []));
    url = section.next;
  }
  return artists;
}

async function collectPlaylistItems(playlistId, token) {
  const entries = await getAllPages(`/playlists/${encodeURIComponent(playlistId)}/items?limit=100`, token);
  return entries.map((entry) => {
    const item = entry?.item || entry?.track;
    if (!item || item.is_local || item.type !== 'track' || !item.uri) return null;
    return item.uri;
  });
}

async function collectSource(token, profile) {
  const savedTracks = await getAllPages('/me/tracks?limit=50', token);
  const savedAlbums = await getAllPages('/me/albums?limit=50', token);
  const followedArtists = await getFollowedArtists(token);
  const allPlaylists = await getAllPages('/me/playlists?limit=50', token);
  const playlists = [];

  for (let i = 0; i < allPlaylists.length; i += 1) {
    const playlist = allPlaylists[i];
    if (!playlist?.id || playlist.owner?.id !== profile.id || playlist.collaborative) continue;
    setProgress(i + 1, allPlaylists.length, `Reading playlists: ${i + 1} of ${allPlaylists.length}`);
    const items = await collectPlaylistItems(playlist.id, token);
    playlists.push({
      id: playlist.id,
      name: playlist.name || 'Untitled',
      description: playlist.description || '',
      public: Boolean(playlist.public),
      url: playlist.external_urls?.spotify || `https://open.spotify.com/playlist/${playlist.id}`,
      items
    });
  }
  $('progress-wrap').hidden = true;

  return {
    profile: { id: profile.id, name: profile.display_name || profile.id },
    saved_tracks: [...new Set(savedTracks.map((item) => getUri(item, 'track')).filter(Boolean))],
    saved_albums: [...new Set(savedAlbums.map((item) => getUri(item, 'album')).filter(Boolean))],
    followed_artists: [...new Set(followedArtists.map((artist) => artist?.uri).filter(Boolean))],
    playlists,
    collected_at: new Date().toISOString()
  };
}

function readSourceSnapshot() {
  if (sourceSnapshot) return sourceSnapshot;
  try {
    sourceSnapshot = JSON.parse(sessionStorage.getItem('taste_transfer_source') || 'null');
    return sourceSnapshot;
  } catch (_) {
    return null;
  }
}

function stat(value, label) {
  const item = document.createElement('div');
  item.className = 'stat';
  const number = document.createElement('span');
  number.className = 'stat-value';
  number.textContent = String(value);
  const caption = document.createElement('span');
  caption.className = 'stat-label';
  caption.textContent = label;
  item.append(number, caption);
  return item;
}

function renderSource(snapshot) {
  $('source-status').textContent = 'Here’s what I found in the old account.';
  const accountBox = $('source-account');
  accountBox.replaceChildren();
  const label = document.createElement('strong');
  label.textContent = snapshot.profile.name;
  const id = document.createElement('span');
  id.textContent = ` · Spotify ID ${snapshot.profile.id}`;
  accountBox.append(label, id);
  accountBox.hidden = false;

  const stats = $('source-stats');
  stats.replaceChildren(
    stat(snapshot.saved_tracks.length, 'saved tracks'),
    stat(snapshot.saved_albums.length, 'saved albums'),
    stat(snapshot.followed_artists.length, 'followed artists'),
    stat(snapshot.playlists.length, 'your playlists'),
    stat(snapshot.playlists.reduce((sum, playlist) => sum + playlist.items.filter(Boolean).length, 0), 'tracks in playlists')
  );
  stats.hidden = false;
  $('connect-target').disabled = false;
  setStep(2);
}

function renderReview(snapshot, destination) {
  const comparison = $('account-compare');
  comparison.replaceChildren();
  comparison.append(accountCell('OLD ACCOUNT', snapshot.profile.name, snapshot.profile.id));
  const arrow = document.createElement('span');
  arrow.textContent = '→';
  comparison.append(arrow);
  comparison.append(accountCell('NEW ACCOUNT', destination.display_name || destination.id, destination.id));
  comparison.hidden = false;

  const summary = $('transfer-summary');
  summary.replaceChildren(
    stat(snapshot.saved_tracks.length, 'tracks to library'),
    stat(snapshot.saved_albums.length, 'albums to library'),
    stat(snapshot.followed_artists.length, 'artists'),
    stat(snapshot.playlists.length, 'private playlist copies')
  );
  summary.hidden = false;
  $('start-transfer').disabled = false;
}

function accountCell(label, name, id) {
  const cell = document.createElement('div');
  const heading = document.createElement('span');
  heading.textContent = `${label} · `;
  const accountName = document.createElement('strong');
  accountName.textContent = name;
  const accountId = document.createElement('div');
  accountId.className = 'field-help';
  accountId.textContent = `Spotify ID ${id}`;
  cell.append(heading, accountName, accountId);
  return cell;
}

function setProgress(value, max, label) {
  $('progress-wrap').hidden = false;
  $('progress-fill').style.width = `${max ? Math.min(100, (value / max) * 100) : 0}%`;
  $('progress-label').textContent = label;
}

function scrollToCard(card) {
  window.setTimeout(() => card.scrollIntoView({ behavior: 'smooth', block: 'center' }), 80);
}

function chunks(items, size) {
  const result = [];
  for (let index = 0; index < items.length; index += size) result.push(items.slice(index, index + size));
  return result;
}

async function saveLibraryItems(token, uris, type, progress) {
  const unique = [...new Set(uris)];
  const batches = chunks(unique, 40);
  for (let index = 0; index < batches.length; index += 1) {
    const query = new URLSearchParams({ uris: batches[index].join(',') });
    await fetchSpotify(`/me/library?${query}`, token, { method: 'PUT' });
    progress(type, Math.min((index + 1) * 40, unique.length), unique.length);
  }
  return unique.length;
}

async function createPlaylist(token, playlist) {
  const marker = `[SpotiFlee source playlist: ${playlist.id}]`;
  const descriptionParts = [marker, playlist.description, `Source: ${playlist.url}`].filter(Boolean);
  return fetchSpotify('/me/playlists', token, {
    method: 'POST',
    body: JSON.stringify({
      name: `${playlist.name} (copy)`.slice(0, 100),
      description: descriptionParts.join(' ').slice(0, 300),
      public: false,
      collaborative: false
    })
  });
}

function isPlaylistPrefix(candidate, source) {
  return candidate.length <= source.length && candidate.every((uri, index) => uri === source[index]);
}

async function findExistingPlaylistCopy(token, sourcePlaylist, targetPlaylists, targetAccountId) {
  const marker = `[SpotiFlee source playlist: ${sourcePlaylist.id}]`;
  // Older versions named copies "<name> (копия)", so accept both suffixes.
  const copyNames = [`${sourcePlaylist.name} (copy)`, `${sourcePlaylist.name} (копия)`];
  const matches = targetPlaylists.filter((playlist) => {
    if (playlist.owner?.id !== targetAccountId) return false;
    const description = playlist.description || '';
    return description.includes(marker)
      || description.includes(sourcePlaylist.url)
      || (copyNames.includes(playlist.name) && description.includes('SpotiFlee'));
  });
  if (!matches.length) return null;

  const sourceUris = sourcePlaylist.items.filter(Boolean);
  let bestPrefix = null;
  let firstMismatch = null;
  for (const playlist of matches) {
    const targetUris = await collectPlaylistItems(playlist.id, token);
    const candidate = { playlist, targetUris, matchCount: matches.length };
    if (isPlaylistPrefix(targetUris, sourceUris)) {
      if (!bestPrefix || targetUris.length > bestPrefix.targetUris.length) bestPrefix = candidate;
    } else if (!firstMismatch) {
      firstMismatch = candidate;
    }
  }
  return bestPrefix || { ...firstMismatch, needsReview: true };
}

async function addPlaylistTracks(token, playlistId, uris, progress) {
  const batches = chunks(uris.filter(Boolean), 100);
  for (let index = 0; index < batches.length; index += 1) {
    await fetchSpotify(`/playlists/${encodeURIComponent(playlistId)}/items`, token, {
      method: 'POST',
      body: JSON.stringify({ uris: batches[index] })
    });
    progress(Math.min((index + 1) * 100, uris.length), uris.length);
  }
}

async function runTransfer() {
  setError(transferError, '');
  const token = accessToken;
  const destination = activeAccount;
  const snapshot = readSourceSnapshot();
  if (!token || !destination || !snapshot) {
    setError(transferError, 'Session expired. Connect the new account again.');
    return;
  }
  if (destination.id === snapshot.profile.id) {
    setError(transferError, 'The old and new accounts are the same. Connect a different account.');
    return;
  }

  $('start-transfer').disabled = true;
  $('progress-wrap').hidden = false;
  $('progress-fill').style.width = '0%';
  const resultBox = $('result-box');
  resultBox.hidden = true;
  transferReport = {
    app: 'SpotiFlee',
    completed_at: null,
    source_account: snapshot.profile,
    target_account: { id: destination.id, name: destination.display_name || destination.id },
    transferred: { saved_tracks: 0, saved_albums: 0, followed_artists: 0, playlists: [] },
    errors: []
  };

  try {
    const totals = snapshot.saved_tracks.length + snapshot.saved_albums.length + snapshot.followed_artists.length + snapshot.playlists.length;
    let done = 0;
    const update = (label, count, total) => {
      const transferKey = { 'Liked Songs': 'saved_tracks', Albums: 'saved_albums', Artists: 'followed_artists' }[label];
      if (transferKey) transferReport.transferred[transferKey] = count;
      done += count === total ? 1 : 0;
      const fraction = totals ? Math.min(94, (done / (snapshot.playlists.length + 4)) * 94) : 90;
      $('progress-fill').style.width = `${fraction}%`;
      $('progress-label').textContent = `${label}${total > 0 ? `: ${count} of ${total}` : ''}`;
    };

    const targetPlaylists = snapshot.playlists.length
      ? await getAllPages('/me/playlists?limit=50', token)
      : [];

    transferReport.transferred.saved_tracks = await saveLibraryItems(token, snapshot.saved_tracks, 'Liked Songs', update);
    transferReport.transferred.saved_albums = await saveLibraryItems(token, snapshot.saved_albums, 'Albums', update);
    transferReport.transferred.followed_artists = await saveLibraryItems(token, snapshot.followed_artists, 'Artists', update);

    for (let index = 0; index < snapshot.playlists.length; index += 1) {
      const sourcePlaylist = snapshot.playlists[index];
      const trackUris = sourcePlaylist.items.filter(Boolean);
      $('progress-label').textContent = `Checking playlist copy ${index + 1} of ${snapshot.playlists.length}: ${sourcePlaylist.name}`;
      const existing = await findExistingPlaylistCopy(token, sourcePlaylist, targetPlaylists, destination.id);
      let targetPlaylist = existing?.playlist;
      let action = 'created';
      let tracksAdded = 0;

      if (existing?.needsReview) {
        action = 'needs_review';
      } else if (existing) {
        const remaining = trackUris.slice(existing.targetUris.length);
        if (remaining.length) {
          action = 'resumed';
          $('progress-label').textContent = `Resuming “${sourcePlaylist.name}”: adding ${remaining.length} tracks`;
          await addPlaylistTracks(token, targetPlaylist.id, remaining, (count) => {
            tracksAdded = count;
          });
        } else {
          action = 'already_complete';
        }
      } else {
        $('progress-label').textContent = `Creating playlist ${index + 1} of ${snapshot.playlists.length}: ${sourcePlaylist.name}`;
        targetPlaylist = await createPlaylist(token, sourcePlaylist);
        targetPlaylists.push(targetPlaylist);
        await addPlaylistTracks(token, targetPlaylist.id, trackUris, (count) => {
          tracksAdded = count;
        });
      }

      transferReport.transferred.playlists.push({
        source_name: sourcePlaylist.name,
        target_name: targetPlaylist.name,
        target_url: targetPlaylist.external_urls?.spotify || `https://open.spotify.com/playlist/${targetPlaylist.id}`,
        tracks_total: trackUris.length,
        tracks_added: tracksAdded,
        action,
        matching_copies: existing?.matchCount || 0
      });
    }

    transferReport.completed_at = new Date().toISOString();
    $('progress-fill').style.width = '100%';
    $('progress-label').textContent = 'Transfer complete.';
    accessToken = null;
    sessionStorage.removeItem('taste_transfer_source');
    sourceSnapshot = null;
    showResult(transferReport);
  } catch (error) {
    transferReport.errors.push(error.message || String(error));
    transferReport.completed_at = new Date().toISOString();
    $('start-transfer').disabled = false;
    $('progress-label').textContent = 'Transfer stopped due to an error. Some data may already have been copied.';
    showResult(transferReport);
    setError(transferError, error.message || 'Spotify stopped the transfer. Check app access and try again.');
  }
}

function showResult(report) {
  const box = $('result-box');
  box.replaceChildren();
  const heading = document.createElement('strong');
  heading.textContent = report.errors.length ? 'Partial transfer report' : 'Done. Available music library transferred.';
  const summary = document.createElement('p');
  summary.textContent = `${report.transferred.saved_tracks} liked songs · ${report.transferred.saved_albums} albums · ${report.transferred.followed_artists} artists · ${report.transferred.playlists.length} playlists checked`;
  box.append(heading, summary);
  report.transferred.playlists.forEach((playlist) => {
    const link = document.createElement('a');
    link.href = playlist.target_url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = `Open “${playlist.target_name}” ↗`;
    const status = document.createElement('p');
    if (playlist.action === 'created') status.textContent = `Copy created; added ${playlist.tracks_added} of ${playlist.tracks_total} tracks.`;
    if (playlist.action === 'resumed') status.textContent = `Found an incomplete copy; added ${playlist.tracks_added} more tracks.`;
    if (playlist.action === 'already_complete') status.textContent = 'Copy is complete; no duplicate playlist was created.';
    if (playlist.action === 'needs_review') status.textContent = 'This playlist matches the source, but its contents were changed. It was left untouched to avoid duplicates.';
    if (playlist.matching_copies > 1) status.textContent += ` Found ${playlist.matching_copies} matches. Used the most complete copy.`;
    box.append(link, status);
  });
  if (report.errors.length) {
    const error = document.createElement('p');
    error.textContent = report.errors.join('; ');
    box.append(error);
  }
  box.hidden = false;
}

function clearAll() {
  accessToken = null;
  activeAccount = null;
  sourceSnapshot = null;
  transferReport = null;
  [
    'taste_transfer_client_id', 'taste_transfer_redirect_uri',
    'taste_transfer_verifier', 'taste_transfer_state',
    'taste_transfer_role', 'taste_transfer_source'
  ].forEach((key) => sessionStorage.removeItem(key));
  $('connect-source').disabled = false;
  $('connect-target').disabled = true;
  $('start-transfer').disabled = true;
  $('source-account').hidden = true;
  $('source-stats').hidden = true;
  $('account-compare').hidden = true;
  $('transfer-summary').hidden = true;
  $('progress-wrap').hidden = true;
  $('result-box').hidden = true;
  $('source-status').textContent = 'After sign-in, I’ll show what I could read.';
  setError(setupError, '');
  setError(sourceError, '');
  setError(transferError, '');
  setStep(1);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

$('copy-redirect').addEventListener('click', async () => {
  const button = $('copy-redirect');
  const label = button.dataset.label || button.textContent;
  button.dataset.label = label;
  try {
    await navigator.clipboard.writeText(redirectInput.value);
    button.textContent = 'Copied';
    window.setTimeout(() => { button.textContent = label; delete button.dataset.label; }, 1500);
  } catch (_) {
    redirectInput.select();
    document.execCommand('copy');
  }
});
$('connect-source').addEventListener('click', () => beginLogin('source'));
$('connect-target').addEventListener('click', () => beginLogin('target'));
$('start-transfer').addEventListener('click', runTransfer);
$('clear-data').addEventListener('click', clearAll);

window.addEventListener('message', (event) => {
  if (event.origin !== window.location.origin
    || event.source !== authPopup
    || event.data?.type !== OAUTH_CALLBACK_MESSAGE) return;
  authPopup = null;
  void finishLogin(event.data.search);
});

async function init() {
  const storedClientId = sessionStorage.getItem('taste_transfer_client_id');
  if (storedClientId) clientInput.value = storedClientId;
  sourceSnapshot = readSourceSnapshot();
  if (sourceSnapshot) renderSource(sourceSnapshot);
  if (relayPopupCallback()) return;
  await finishLogin();
}

init().catch((error) => {
  setError(setupError, error.message || 'Could not open the app.');
});
