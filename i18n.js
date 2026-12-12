/* Lightweight client-side locale selection. English is the source and fallback. */
(() => {
  // The translation rows below list Hindi before French, so keep that same order here.
  const languages = ['en', 'ru', 'kk', 'uk', 'hi', 'fr', 'zh-Hans', 'de', 'pl'];
  const selectors = [
    ['body:not(.privacy-page) .github-link', 'Source code', 'Исходный код', 'Бастапқы код', 'Вихідний код', 'सोर्स कोड', 'Code source', '源代码'],
    ['.language-label', 'Language', 'Язык', 'Тіл', 'Мова', 'भाषा', 'Langue', '语言'],
    ['#setup-card h3', 'Connect your Spotify app', 'Подключи приложение Spotify', 'Spotify қолданбасын қос', 'Підключи застосунок Spotify', 'अपना Spotify ऐप कनेक्ट करें', 'Connectez votre application Spotify', '连接 Spotify 应用'],
    ['#setup-card > .step-body > p:first-of-type', 'You’ll need a Client ID from the Spotify Developer Dashboard. It identifies your app; it is not a password or secret key.', 'Понадобится Client ID из Spotify Developer Dashboard. Это идентификатор приложения, а не пароль или секретный ключ.', 'Spotify Developer Dashboard ішінен Client ID қажет. Бұл қолданба идентификаторы, құпиясөз не құпия кілт емес.', 'Знадобиться Client ID із Spotify Developer Dashboard. Це ідентифікатор застосунку, а не пароль чи секретний ключ.', 'Spotify Developer Dashboard से Client ID चाहिए। यह ऐप पहचानकर्ता है, पासवर्ड या गुप्त कुंजी नहीं।', 'Il vous faut le Client ID du Spotify Developer Dashboard. Il identifie l’application, ce n’est ni un mot de passe ni une clé secrète.', '你需要从 Spotify Developer Dashboard 获取 Client ID。它是应用标识符，不是密码或密钥。'],
    ['#setup-card .field-help', 'There is no shared Spotify OAuth app for this project yet. Use a Client ID from your own app; it is not embedded in the code. For Personal Tier, the app owner needs Premium. Add both Spotify accounts under Users and Access (up to five users). Public access requires Business Tier and Spotify approval.', 'У проекта пока нет общего OAuth-приложения Spotify, поэтому нужен Client ID твоего собственного приложения — в код сайта он не встроен. В Personal Tier у владельца приложения должен быть Premium. Добавь оба аккаунта Spotify, старый и новый, в разделе Users and Access (до пяти пользователей). Для публичного доступа нужны Business Tier и одобрение Spotify.', 'Жобада әзірге ортақ Spotify OAuth қолданбасы жоқ. Өз қолданбаңның Client ID-ын пайдалан; ол кодта жоқ. Personal Tier үшін иесіне Premium керек. Екі аккаунтты Users and Access бөліміне қос (бес пайдаланушыға дейін). Ашық қолжетімділікке Business Tier және Spotify мақұлдауы қажет.', 'У проєкту поки немає спільного Spotify OAuth-застосунку. Використай Client ID власного застосунку — його немає в коді. Для Personal Tier власнику потрібен Premium. Додай обидва акаунти в Users and Access (до п’яти користувачів). Публічний доступ потребує Business Tier та схвалення Spotify.', 'इस प्रोजेक्ट का साझा Spotify OAuth ऐप अभी नहीं है। अपने ऐप का Client ID डालें; यह कोड में शामिल नहीं है। Personal Tier के लिए मालिक को Premium चाहिए। दोनों खातों को Users and Access में जोड़ें (अधिकतम पाँच उपयोगकर्ता)। सार्वजनिक उपयोग के लिए Business Tier और Spotify की मंज़ूरी चाहिए।', 'Le projet ne dispose pas encore d’application OAuth Spotify partagée. Utilisez le Client ID de votre application ; il n’est pas intégré au code. Le propriétaire doit avoir Premium en Personal Tier. Ajoutez les deux comptes dans Users and Access (cinq utilisateurs max). L’accès public exige Business Tier et l’accord de Spotify.', '此项目目前没有共享的 Spotify OAuth 应用。请使用你自己的应用 Client ID；代码中没有内置该 ID。Personal Tier 要求应用所有者拥有 Premium。请在 Users and Access 中添加两个账号（最多五位用户）。公开访问需要 Business Tier 和 Spotify 批准。'],
    ['#client-id', 'Paste your app’s Client ID', 'Вставь Client ID своего приложения', 'Қолданбаңның Client ID-ын қой', 'Встав Client ID свого застосунку', 'अपने ऐप का Client ID पेस्ट करें', 'Collez le Client ID de votre application', '粘贴你的应用 Client ID'],
    ['label[for="redirect-uri"]', 'Redirect URI for your Spotify app', 'Redirect URI для твоего приложения Spotify', 'Spotify қолданбаңа арналған Redirect URI', 'Redirect URI для твого застосунку Spotify', 'आपके Spotify ऐप के लिए Redirect URI', 'Redirect URI de votre application Spotify', 'Spotify 应用的 Redirect URI'],
    ['#copy-redirect', 'Copy', 'Копировать', 'Көшіру', 'Копіювати', 'कॉपी करें', 'Copier', '复制'],
    ['#setup-card .text-link', 'Open Spotify Developer Dashboard', 'Открыть Spotify Developer Dashboard', 'Spotify Developer Dashboard ашу', 'Відкрити Spotify Developer Dashboard', 'Spotify Developer Dashboard खोलें', 'Ouvrir le Spotify Developer Dashboard', '打开 Spotify Developer Dashboard'],
    ['#redirect-help', 'Add this exact address to your app’s Redirect URIs and save. Spotify sign-in opens in a small window; if blocked, it continues in this tab.', 'Добавь этот точный адрес в Redirect URIs приложения и сохрани. Вход Spotify откроется в небольшом окне; если оно заблокировано, продолжим в этой вкладке.', 'Осы мекенжайды қолданбаңның Redirect URIs бөліміне дәл солай қосып, сақта. Spotify кіруі шағын терезеде ашылады; бұғатталса, осы бетте жалғасады.', 'Додай цю точну адресу до Redirect URIs застосунку й збережи. Вхід у Spotify відкриється в невеликому вікні; якщо його заблоковано, продовжиться в цій вкладці.', 'इस पते को ऐप के Redirect URIs में बिल्कुल वैसे ही जोड़कर सेव करें। Spotify साइन-इन छोटी विंडो में खुलेगा; ब्लॉक होने पर इसी टैब में जारी रहेगा।', 'Ajoutez cette adresse exacte aux Redirect URIs de votre application et enregistrez. La connexion Spotify s’ouvre dans une petite fenêtre, ou continue dans cet onglet si elle est bloquée.', '将此地址原样添加到应用的 Redirect URIs 并保存。Spotify 登录会在小窗口打开；若被拦截，则在当前标签页继续。'],
    ['#connect-source', 'Connect old account', 'Подключить старый аккаунт', 'Ескі аккаунтты қосу', 'Підключити старий акаунт', 'पुराना खाता कनेक्ट करें', 'Connecter l’ancien compte', '连接旧账号'],
    ['#source-card h3', 'Review the source and connect your new account', 'Проверь источник и подключи новый аккаунт', 'Бастапқы аккаунтты тексеріп, жаңасын қос', 'Перевір джерело й підключи новий акаунт', 'स्रोत जाँचें और नया खाता कनेक्ट करें', 'Vérifiez la source et connectez le nouveau compte', '检查来源账号并连接新账号'],
    ['#source-status', 'After sign-in, I’ll show what I could read.', 'После входа покажу, что удалось прочитать.', 'Жүйеге кірген соң оқылған деректерді көрсетемін.', 'Після входу покажу, що вдалося прочитати.', 'साइन इन के बाद मिली जानकारी दिखेगी।', 'Après connexion, je vous montrerai les données trouvées.', '登录后会显示读取到的内容。'],
    ['#connect-target', 'Connect new account', 'Подключить новый аккаунт', 'Жаңа аккаунтты қосу', 'Підключити новий акаунт', 'नया खाता कनेक्ट करें', 'Connecter le nouveau compte', '连接新账号'],
    ['#review-card h3', 'Check the accounts and confirm the transfer', 'Сверь аккаунты и подтверди перенос', 'Аккаунттарды тексеріп, көшіруді раста', 'Звір акаунти й підтвердь перенесення', 'खातों की जाँच कर स्थानांतरण की पुष्टि करें', 'Vérifiez les comptes et confirmez le transfert', '核对账号并确认迁移'],
    ['#start-transfer', 'Start transfer', 'Начать перенос', 'Көшіруді бастау', 'Почати перенесення', 'स्थानांतरण शुरू करें', 'Démarrer le transfert', '开始迁移'],
    ['.clear-button', 'Clear data and start over', 'Очистить данные и начать заново', 'Деректерді тазалап, қайта бастау', 'Очистити дані й почати знову', 'डेटा मिटाकर फिर शुरू करें', 'Effacer les données et recommencer', '清除数据并重新开始'],
    ['footer > span:first-child', 'Independent open-source project. Not affiliated with Spotify.', 'Независимый open-source проект. Не связан со Spotify.', 'Тәуелсіз ашық бастапқы жоба. Spotify-пен байланысы жоқ.', 'Незалежний open-source проєкт. Не пов’язаний зі Spotify.', 'स्वतंत्र ओपन-सोर्स प्रोजेक्ट। Spotify से संबद्ध नहीं।', 'Projet open source indépendant, sans lien avec Spotify.', '独立开源项目，与 Spotify 无关联。']
  ];
  const translations = Object.fromEntries(selectors.map(row => [row[0], Object.fromEntries(languages.map((lang, i) => [lang, row[i + 1]]))]));
  const extraTranslations = {
    'body:not(.privacy-page) .github-link': {de:'Quellcode',pl:'Kod źródłowy'},
    '.language-label': {de:'Sprache',pl:'Język'},
    '#setup-card h3': {de:'Verbinde deine Spotify-App',pl:'Połącz aplikację Spotify'},
    '#setup-card > .step-body > p:first-of-type': {de:'Du brauchst eine Client ID aus dem Spotify Developer Dashboard. Sie identifiziert deine App und ist weder Passwort noch geheimer Schlüssel.',pl:'Potrzebujesz Client ID z Spotify Developer Dashboard. To identyfikator aplikacji, a nie hasło ani tajny klucz.'},
    '#setup-card .field-help': {de:'Für dieses Projekt gibt es noch keine gemeinsame Spotify-OAuth-App. Verwende die Client ID deiner eigenen App; sie ist nicht im Code hinterlegt. Im Personal Tier benötigt der App-Inhaber Premium. Füge beide Spotify-Konten unter Users and Access hinzu (bis zu fünf Nutzer). Öffentlicher Zugriff erfordert Business Tier und die Genehmigung von Spotify.',pl:'Projekt nie ma jeszcze wspólnej aplikacji Spotify OAuth. Użyj Client ID własnej aplikacji — nie ma jej w kodzie. W Personal Tier właściciel aplikacji musi mieć Premium. Dodaj oba konta Spotify w Users and Access (do pięciu użytkowników). Publiczny dostęp wymaga Business Tier i zgody Spotify.'},
    '#client-id': {de:'Füge die Client ID deiner App ein',pl:'Wklej Client ID swojej aplikacji'},
    'label[for="redirect-uri"]': {de:'Redirect URI für deine Spotify-App',pl:'Redirect URI dla Twojej aplikacji Spotify'},
    '#copy-redirect': {de:'Kopieren',pl:'Kopiuj'},
    '#setup-card .text-link': {de:'Spotify Developer Dashboard öffnen',pl:'Otwórz Spotify Developer Dashboard'},
    '#redirect-help': {de:'Füge diese Adresse exakt unter Redirect URIs in deiner App ein und speichere sie. Die Spotify-Anmeldung öffnet sich in einem kleinen Fenster. Wenn es blockiert wird, geht es in diesem Tab weiter.',pl:'Dodaj dokładnie ten adres w Redirect URIs aplikacji i zapisz zmiany. Logowanie Spotify otworzy się w małym oknie. Jeśli przeglądarka je zablokuje, proces będzie kontynuowany w tej karcie.'},
    '#connect-source': {de:'Altes Konto verbinden',pl:'Połącz stare konto'},
    '#source-card h3': {de:'Prüfe das Quellkonto und verbinde das neue Konto',pl:'Sprawdź konto źródłowe i połącz nowe konto'},
    '#source-status': {de:'Nach der Anmeldung zeige ich dir, was ich lesen konnte.',pl:'Po zalogowaniu pokażę, jakie dane udało się odczytać.'},
    '#connect-target': {de:'Neues Konto verbinden',pl:'Połącz nowe konto'},
    '#review-card h3': {de:'Konten prüfen und Übertragung bestätigen',pl:'Sprawdź konta i potwierdź transfer'},
    '#start-transfer': {de:'Übertragung starten',pl:'Rozpocznij transfer'},
    '.clear-button': {de:'Daten löschen und neu starten',pl:'Wyczyść dane i zacznij od nowa'},
    'footer > span:first-child': {de:'Unabhängiges Open-Source-Projekt. Nicht mit Spotify verbunden.',pl:'Niezależny projekt open source. Nie jest powiązany ze Spotify.'}
  };
  for (const [selector, values] of Object.entries(extraTranslations)) Object.assign(translations[selector], values);
  const pageTranslations = {
      ".hero-copy h1": {
          "en": "Moving to a new Spotify account?",
          "ru": "Переезжаешь на новый аккаунт Spotify?",
          "kk": "Жаңа Spotify аккаунтына көшесің бе?",
          "uk": "Переїжджаєш на новий акаунт Spotify?",
          "hi": "नए Spotify खाते पर जा रहे हैं?",
          "fr": "Vous passez à un nouveau compte Spotify ?",
          "zh-Hans": "要换新的 Spotify 账号？",
          "de": "Wechselst du zu einem neuen Spotify-Konto?",
          "pl": "Przenosisz się na nowe konto Spotify?"
      },
      ".hero-copy .intro": {
          "en": "I made this when I switched Spotify accounts and didn’t want to like everything again by hand. It copies your liked songs, saved albums, followed artists and the playlists you made. You’ll see what it found before anything is copied.",
          "ru": "Я сделал это, когда менял аккаунт Spotify и не хотел заново лайкать всё вручную. Сайт копирует лайкнутые треки, сохранённые альбомы, подписки на артистов и твои плейлисты. Перед переносом ты увидишь, что нашлось.",
          "kk": "Мұны Spotify аккаунтымды ауыстырғанда, бәрін қайтадан қолмен лайктағым келмегендіктен жасадым. Сайт ұнаған әндерді, сақталған альбомдарды, жазылған әртістерді және өз плейлистеріңді көшіреді. Көшірмес бұрын не табылғанын көресің.",
          "uk": "Я зробив це, коли міняв акаунт Spotify і не хотів знову лайкати все вручну. Сайт копіює вподобані треки, збережені альбоми, підписки на артистів і твої плейлисти. Перед перенесенням ти побачиш, що знайшлося.",
          "hi": "मैंने इसे तब बनाया जब मैंने Spotify खाता बदला और सब कुछ फिर से हाथ से लाइक नहीं करना चाहता था। यह आपके पसंद किए गाने, सहेजे एल्बम, फ़ॉलो किए कलाकार और आपकी बनाई प्लेलिस्ट कॉपी करता है। कॉपी से पहले आप देखेंगे कि क्या मिला।",
          "fr": "Je l’ai fait en changeant de compte Spotify, pour ne pas tout re-liker à la main. Le site copie vos titres likés, albums enregistrés, artistes suivis et vos propres playlists. Vous voyez ce qui a été trouvé avant toute copie.",
          "zh-Hans": "我换 Spotify 账号时不想再手动点一遍喜欢，就做了这个。它会复制你喜欢的歌曲、收藏的专辑、关注的艺人和你创建的播放列表。复制之前你会先看到找到了什么。",
          "de": "Ich habe das gebaut, als ich mein Spotify-Konto gewechselt habe und nicht alles neu liken wollte. Es kopiert gelikte Songs, gespeicherte Alben, gefolgte Künstler und deine eigenen Playlists. Bevor etwas kopiert wird, siehst du, was gefunden wurde.",
          "pl": "Zrobiłem to, kiedy zmieniałem konto Spotify i nie chciałem znowu wszystkiego lajkować ręcznie. Strona kopiuje polubione utwory, zapisane albumy, obserwowanych artystów i Twoje playlisty. Zanim cokolwiek zostanie skopiowane, zobaczysz, co znaleziono."
      },
      "#moves-title": {
          "en": "What gets copied",
          "ru": "Что переносится",
          "kk": "Не көшіріледі",
          "uk": "Що переноситься",
          "hi": "क्या कॉपी होता है",
          "fr": "Ce qui est copié",
          "zh-Hans": "会复制什么",
          "de": "Was kopiert wird",
          "pl": "Co jest kopiowane"
      },
      ".moves-list li:nth-child(1)": {
          "en": "Liked songs, straight into Liked Songs on the new account (not into a playlist).",
          "ru": "Лайкнутые треки, прямо в «Любимые треки» нового аккаунта (не в плейлист).",
          "kk": "Ұнаған әндер жаңа аккаунттың «Ұнаған әндер» бөліміне түседі (плейлистке емес).",
          "uk": "Вподобані треки, одразу у «Вподобані» нового акаунта (не в плейлист).",
          "hi": "पसंद किए गाने, सीधे नए खाते के Liked Songs में (प्लेलिस्ट में नहीं)।",
          "fr": "Titres likés, directement dans « Titres likés » du nouveau compte (pas dans une playlist).",
          "zh-Hans": "喜欢的歌曲，直接进入新账号的“已点赞的歌曲”（不是播放列表）。",
          "de": "Gelikte Songs, direkt in „Lieblingssongs“ des neuen Kontos (nicht in eine Playlist).",
          "pl": "Polubione utwory, prosto do „Polubionych” na nowym koncie (nie do playlisty)."
      },
      ".moves-list li:nth-child(2)": {
          "en": "Saved albums and followed artists.",
          "ru": "Сохранённые альбомы и подписки на артистов.",
          "kk": "Сақталған альбомдар мен жазылған әртістер.",
          "uk": "Збережені альбоми й підписки на артистів.",
          "hi": "सहेजे एल्बम और फ़ॉलो किए कलाकार।",
          "fr": "Albums enregistrés et artistes suivis.",
          "zh-Hans": "收藏的专辑和关注的艺人。",
          "de": "Gespeicherte Alben und gefolgte Künstler.",
          "pl": "Zapisane albumy i obserwowani artyści."
      },
      ".moves-list li:nth-child(3)": {
          "en": "Playlists you made, as private copies in the same order. Other people’s and collaborative playlists are skipped.",
          "ru": "Твои плейлисты, как приватные копии в том же порядке. Чужие и совместные плейлисты пропускаются.",
          "kk": "Өз плейлистерің, сол ретпен жеке көшірме ретінде. Басқалардың және бірлескен плейлистер өткізіліп жіберіледі.",
          "uk": "Твої плейлисти, як приватні копії в тому ж порядку. Чужі та спільні плейлисти пропускаються.",
          "hi": "आपकी बनाई प्लेलिस्ट, उसी क्रम में निजी कॉपी के रूप में। दूसरों की और सहयोगी प्लेलिस्ट छोड़ दी जाती हैं।",
          "fr": "Vos playlists, en copies privées dans le même ordre. Les playlists d’autres personnes et collaboratives sont ignorées.",
          "zh-Hans": "你创建的播放列表，以相同顺序复制为私密列表。别人的和协作播放列表会跳过。",
          "de": "Deine Playlists, als private Kopien in gleicher Reihenfolge. Fremde und gemeinsame Playlists werden übersprungen.",
          "pl": "Twoje playlisty, jako prywatne kopie w tej samej kolejności. Cudze i wspólne playlisty są pomijane."
      },
      ".moves-list li:nth-child(4)": {
          "en": "Not copied: listening history, Wrapped and recommendations. Spotify’s API doesn’t give access to them.",
          "ru": "Не переносится: история прослушивания, Wrapped и рекомендации. API Spotify их не отдаёт.",
          "kk": "Көшірілмейді: тыңдау тарихы, Wrapped және ұсыныстар. Spotify API оларды бермейді.",
          "uk": "Не переноситься: історія прослуховування, Wrapped і рекомендації. API Spotify їх не віддає.",
          "hi": "कॉपी नहीं होता: सुनने का इतिहास, Wrapped और सुझाव। Spotify API इन्हें नहीं देता।",
          "fr": "Non copié : historique d’écoute, Wrapped et recommandations. L’API Spotify n’y donne pas accès.",
          "zh-Hans": "不会复制：收听历史、Wrapped 和推荐。Spotify API 不提供这些数据。",
          "de": "Nicht kopiert: Hörverlauf, Wrapped und Empfehlungen. Die Spotify-API gibt sie nicht heraus.",
          "pl": "Nie jest kopiowane: historia słuchania, Wrapped i rekomendacje. API Spotify ich nie udostępnia."
      },
      ".privacy-strip p": {
          "en": "There’s no server behind this site. Your Spotify token stays in this tab, and the copy of your old library is deleted after the transfer or when you close the tab.",
          "ru": "У сайта нет своего сервера. Токен Spotify остаётся в этой вкладке, а копия старой библиотеки удаляется после переноса или когда закроешь вкладку.",
          "kk": "Сайттың өз сервері жоқ. Spotify токені осы қойындыда қалады, ал ескі кітапхана көшірмесі көшіруден кейін немесе қойындыны жапқанда өшіріледі.",
          "uk": "У сайту немає власного сервера. Токен Spotify лишається в цій вкладці, а копія старої бібліотеки видаляється після перенесення або коли закриєш вкладку.",
          "hi": "इस साइट के पीछे कोई सर्वर नहीं है। आपका Spotify टोकन इसी टैब में रहता है, और पुरानी लाइब्रेरी की कॉपी ट्रांसफ़र के बाद या टैब बंद करने पर हट जाती है।",
          "fr": "Ce site n’a pas de serveur. Votre jeton Spotify reste dans cet onglet, et la copie de l’ancienne bibliothèque est supprimée après le transfert ou à la fermeture de l’onglet.",
          "zh-Hans": "这个网站没有服务器。你的 Spotify 令牌只留在当前标签页，旧音乐库的副本会在迁移完成或关闭标签页后删除。",
          "de": "Hinter dieser Seite steht kein Server. Dein Spotify-Token bleibt in diesem Tab, und die Kopie deiner alten Bibliothek wird nach der Übertragung oder beim Schließen des Tabs gelöscht.",
          "pl": "Ta strona nie ma serwera. Token Spotify zostaje w tej karcie, a kopia starej biblioteki jest usuwana po transferze lub po zamknięciu karty."
      }
  };
  Object.assign(translations, pageTranslations);
  const matchLanguage = value => {
    const v = (value || '').toLowerCase();
    if (v.startsWith('zh')) return 'zh-Hans';
    const code = v.split(/[-_]/)[0];
    return languages.includes(code) ? code : 'en';
  };
  const saved = (() => { try { return localStorage.getItem('spotiflee-language'); } catch (_) { return null; } })();
  const detected = saved && languages.includes(saved) ? saved : (navigator.languages || [navigator.language]).map(matchLanguage).find(lang => lang !== 'en') || 'en';
  function setLanguage(language, persist = true) {
    const lang = languages.includes(language) ? language : 'en';
    document.documentElement.lang = lang === 'zh-Hans' ? 'zh-CN' : lang;
    document.querySelectorAll('#language-select').forEach(select => { select.value = lang; });
    for (const [selector, map] of Object.entries(translations)) {
      const element = document.querySelector(selector);
      if (!element) continue;
      const value = map[lang] || map.en;
      if (selector === '#connect-source' || selector === '#connect-target' || selector === '#start-transfer') {
        const arrow = element.querySelector('[aria-hidden="true"]');
        element.firstChild.textContent = `${value} `;
        if (arrow) element.append(arrow);
      } else if (selector === '#client-id') {
        element.placeholder = value;
      } else if (selector.includes('.github-link') || selector === '#setup-card .text-link') {
        const arrow = element.querySelector('[aria-hidden="true"]');
        element.firstChild.textContent = `${value} `;
        if (arrow) element.append(arrow);
      } else element.textContent = value;
    }
    const homeLink = document.querySelector('.privacy-page .github-link');
    if (homeLink) homeLink.textContent = ({en:'Home',ru:'На главную',kk:'Басты бет',uk:'На головну',fr:'Accueil',hi:'होम', 'zh-Hans':'首页',de:'Startseite',pl:'Strona główna'})[lang];
    const select = document.querySelector('#language-select');
    if (select) {
      select.value = lang;
      select.setAttribute('aria-label', ({en:'Choose language',ru:'Выбрать язык',kk:'Тілді таңдау',uk:'Обрати мову',fr:'Choisir la langue',hi:'भाषा चुनें','zh-Hans':'选择语言',de:'Sprache wählen',pl:'Wybierz język'})[lang]);
    }
    if (document.querySelector('.privacy-page')) translatePrivacy(lang);
    const titles = {en:'SpotiFlee — move your Spotify library',ru:'SpotiFlee — перенеси свою музыку',kk:'SpotiFlee — музыкаңды көшір',uk:'SpotiFlee — перенеси свою музику',fr:'SpotiFlee — transférez votre musique',hi:'SpotiFlee — संगीत स्थानांतरित करें','zh-Hans':'SpotiFlee — 迁移你的音乐',de:'SpotiFlee — übertrage deine Spotify-Musik',pl:'SpotiFlee — przenieś swoją muzykę ze Spotify'};
    if (document.querySelector('.privacy-page')) {
      const privacyTitles = {en:'Privacy — SpotiFlee',ru:'Конфиденциальность — SpotiFlee',kk:'Құпиялылық — SpotiFlee',uk:'Конфіденційність — SpotiFlee',fr:'Confidentialité — SpotiFlee',hi:'गोपनीयता — SpotiFlee','zh-Hans':'隐私 — SpotiFlee',de:'Datenschutz — SpotiFlee',pl:'Prywatność — SpotiFlee'};
      document.title = privacyTitles[lang];
    } else document.title = titles[lang];
    if (persist) { try { localStorage.setItem('spotiflee-language', lang); } catch (_) {} }
  }
  function translatePrivacy(lang) {
    const rows = [...document.querySelectorAll('[data-privacy]')];
    const texts = {
      en:['Privacy','Your data','stays yours.','SpotiFlee runs as a static web page in your browser. The service does not receive Spotify tokens or send library data to its own server.','What the page uses','When you sign in to Spotify, your browser receives a temporary access token. The script keeps it only in tab memory and uses it for Spotify Web API requests. The token is not saved to local storage, cookies, or the project server.','While switching from the old account to the new one, a reduced library snapshot is stored in browser session storage. It contains Spotify URIs for tracks, albums, and artists, plus names and contents of your own playlists. It preserves data across Spotify sign-in and is cleared after a successful transfer, when you choose “Clear data”, or when the tab closes.','The site has no first-party analytics, ads, or trackers. Fonts are stored in this repository and served by GitHub Pages; there are no external font-service requests. Sign-in and library operations go directly to Spotify and are also subject to Spotify terms and settings.','Delete data and revoke access','Choose “Clear data and start over” on the home page or close the tab to delete the temporary snapshot. You can revoke app access in your Spotify account security settings.','The project never asks for your Spotify password or Client Secret. Your app Client ID is kept only in session storage to finish OAuth after returning to the site.','Last updated: December 9, 2026'],
      ru:['Конфиденциальность','Твои данные','остаются твоими.','SpotiFlee работает как статическая веб-страница в браузере. Сервис не получает токены Spotify и не отправляет библиотеку на собственный сервер.','Что использует страница','При входе Spotify браузер получает временный токен. Скрипт хранит его только в памяти вкладки для запросов к Spotify Web API. Токен не записывается в local storage, cookies или на сервер проекта.','При переключении со старого аккаунта на новый сокращённый снимок библиотеки хранится в session storage браузера. Он содержит Spotify URI треков, альбомов и артистов, а также названия и состав твоих плейлистов. Он помогает сохранить данные при входе через Spotify и очищается после переноса, по кнопке очистки или при закрытии вкладки.','Сайт не использует собственную аналитику, рекламу или трекеры. Шрифты хранятся в репозитории и загружаются с GitHub Pages. Авторизация и операции с библиотекой выполняются напрямую через Spotify и регулируются его условиями и настройками.','Удаление данных и отзыв доступа','Нажми «Очистить данные и начать заново» на главной или закрой вкладку. Отозвать доступ можно в настройках безопасности аккаунта Spotify.','Проект не запрашивает пароль Spotify или Client Secret. Client ID приложения хранится только в session storage для завершения OAuth после возврата на сайт.','Обновлено: 9 декабря 2026'],
      kk:['Құпиялылық','Деректерің','өзіңде қалады.','SpotiFlee браузерде статикалық веб-бет ретінде жұмыс істейді. Қызмет Spotify токендерін алмайды және кітапхананы өз серверіне жібермейді.','Бет нені пайдаланады','Spotify жүйесіне кіргенде браузер уақытша access token алады. Скрипт оны тек қойынды жадында ұстап, Spotify Web API сұрауларына пайдаланады. Токен local storage, cookie немесе жоба серверіне жазылмайды.','Ескі аккаунттан жаңасына ауысқанда кітапхананың қысқаша көшірмесі браузердің session storage жадында сақталады. Ол трек, альбом, әртіс Spotify URI-лерін және плейлистеріңнің атауы мен құрамын қамтиды. Көшіруден кейін, деректерді тазалағанда немесе қойынды жабылғанда өшіріледі.','Сайт жеке аналитика, жарнама не трекер қолданбайды. Қаріптер репозиторийде сақталып, GitHub Pages арқылы беріледі. Кіру мен кітапхана әрекеттері Spotify арқылы тікелей орындалады.','Деректерді жою және рұқсатты қайтару','Басты беттегі деректерді тазалау түймесін бас немесе қойындыны жап. Қолданба рұқсатын Spotify қауіпсіздік баптауларынан қайтаруға болады.','Жоба Spotify құпиясөзін немесе Client Secret сұрамайды. Client ID OAuth аяқтау үшін тек session storage ішінде сақталады.','Жаңартылды: 2026 жылғы 9 желтоқсан'],
      uk:['Конфіденційність','Твої дані','залишаються твоїми.','SpotiFlee працює як статична вебсторінка у браузері. Сервіс не отримує токени Spotify і не надсилає бібліотеку на власний сервер.','Що використовує сторінка','Під час входу Spotify браузер отримує тимчасовий токен. Скрипт тримає його лише в пам’яті вкладки для запитів Spotify Web API. Токен не записується в local storage, cookies чи на сервер проєкту.','Під час переходу зі старого акаунта до нового скорочений знімок бібліотеки зберігається в session storage браузера. Він містить Spotify URI треків, альбомів та артистів, а також назви й склад твоїх плейлистів. Знімок видаляється після перенесення, очищення даних або закриття вкладки.','Сайт не використовує власну аналітику, рекламу чи трекери. Шрифти зберігаються в репозиторії та завантажуються з GitHub Pages. Вхід і дії з бібліотекою відбуваються безпосередньо через Spotify.','Видалення даних і скасування доступу','Натисни «Очистити дані й почати знову» на головній або закрий вкладку. Доступ можна скасувати в налаштуваннях безпеки Spotify.','Проєкт не запитує пароль Spotify чи Client Secret. Client ID зберігається лише в session storage для завершення OAuth.','Оновлено: 9 грудня 2026'],
      fr:['Confidentialité','Vos données','restent les vôtres.','SpotiFlee fonctionne comme une page statique dans votre navigateur. Le service ne reçoit pas les jetons Spotify et n’envoie pas la bibliothèque sur son propre serveur.','Données utilisées par la page','Lors de la connexion Spotify, le navigateur reçoit un jeton temporaire. Le script le conserve uniquement en mémoire dans l’onglet pour les requêtes Spotify Web API. Il n’est enregistré ni dans le stockage local, ni dans les cookies, ni sur le serveur du projet.','Lors du passage de l’ancien compte au nouveau, un instantané réduit de la bibliothèque est stocké dans session storage. Il contient les URI Spotify des titres, albums et artistes, ainsi que les noms et contenus de vos playlists. Il est supprimé après le transfert, sur demande ou à la fermeture de l’onglet.','Le site n’utilise ni analytique propriétaire, ni publicité, ni traceur. Les polices sont hébergées dans ce dépôt et servies par GitHub Pages. La connexion et les opérations passent directement par Spotify.','Supprimer les données et révoquer l’accès','Choisissez « Effacer les données et recommencer » sur l’accueil ou fermez l’onglet. Révoquez l’accès dans les paramètres de sécurité Spotify.','Le projet ne demande jamais votre mot de passe Spotify ni de Client Secret. Le Client ID est conservé uniquement dans session storage pour terminer OAuth.','Dernière mise à jour : 9 décembre 2026'],
      hi:['गोपनीयता','आपका डेटा','आपका ही रहता है।','SpotiFlee आपके ब्राउज़र में स्थिर वेबपेज के रूप में चलता है। यह Spotify टोकन प्राप्त नहीं करता और लाइब्रेरी डेटा अपने सर्वर पर नहीं भेजता।','पेज क्या उपयोग करता है','Spotify में साइन इन करने पर ब्राउज़र को अस्थायी access token मिलता है। स्क्रिप्ट इसे केवल टैब की मेमोरी में रखती है और Spotify Web API अनुरोधों में उपयोग करती है। यह local storage, cookies या प्रोजेक्ट सर्वर में सेव नहीं होता।','पुराने से नए खाते पर जाते समय लाइब्रेरी का सीमित स्नैपशॉट session storage में रहता है। इसमें ट्रैक, एल्बम और कलाकारों के Spotify URI तथा आपकी प्लेलिस्ट के नाम और सामग्री होती है। स्थानांतरण के बाद, डेटा साफ करने पर या टैब बंद होने पर यह मिट जाता है।','साइट अपनी analytics, विज्ञापन या trackers का उपयोग नहीं करती। फ़ॉन्ट इसी रिपॉज़िटरी में हैं और GitHub Pages से आते हैं। साइन-इन और लाइब्रेरी कार्रवाइयाँ सीधे Spotify से होती हैं।','डेटा हटाएँ और पहुँच वापस लें','होम पेज पर डेटा साफ करें या टैब बंद करें। Spotify सुरक्षा सेटिंग्स में ऐप की पहुँच रद्द करें।','प्रोजेक्ट Spotify पासवर्ड या Client Secret नहीं माँगता। OAuth पूरा करने के लिए Client ID केवल session storage में रहता है।','अंतिम अपडेट: 9 दिसंबर 2026'],
      'zh-Hans':['隐私','你的数据','始终由你掌控。','SpotiFlee 以静态网页形式在浏览器中运行。服务不会获取 Spotify 令牌，也不会将音乐库数据发送到自有服务器。','页面会使用什么','登录 Spotify 时，浏览器会收到临时 access token。脚本仅将其保存在当前标签页内存中，用于 Spotify Web API 请求。令牌不会写入 local storage、Cookie 或项目服务器。','从旧账号切换到新账号期间，精简的音乐库快照会保存在浏览器 session storage 中。它包含歌曲、专辑和艺人的 Spotify URI，以及你自有播放列表的名称和内容。迁移完成、手动清除或关闭标签页后会删除。','网站不使用自有分析、广告或跟踪器。字体托管在此仓库并由 GitHub Pages 提供。登录和音乐库操作均直接连接 Spotify。','删除数据并撤销访问权限','在首页选择“清除数据并重新开始”或关闭标签页即可删除临时快照。可在 Spotify 账号安全设置中撤销应用访问权限。','项目不会索取 Spotify 密码或 Client Secret。Client ID 仅保存在 session storage 中，以便返回网站后完成 OAuth。','最后更新：2026年12月9日']
    };
    texts.de = ['Datenschutz','Deine Daten','bleiben deine.','SpotiFlee läuft als statische Webseite in deinem Browser. Der Dienst erhält keine Spotify-Tokens und sendet keine Bibliotheksdaten an einen eigenen Server.','Was die Seite verwendet','Bei der Spotify-Anmeldung erhält dein Browser ein temporäres Access-Token. Das Skript hält es nur im Arbeitsspeicher des Tabs und nutzt es für Spotify-Web-API-Anfragen. Es wird weder im Local Storage noch in Cookies oder auf dem Projektserver gespeichert.','Beim Wechsel vom alten zum neuen Konto wird ein verkleinerter Bibliotheks-Snapshot im Session Storage des Browsers gespeichert. Er enthält Spotify-URIs von Titeln, Alben und Künstlern sowie Namen und Inhalte deiner eigenen Playlists. Nach der Übertragung, beim Löschen der Daten oder beim Schließen des Tabs wird er entfernt.','Die Website verwendet keine eigene Analyse, Werbung oder Tracker. Schriftarten liegen in diesem Repository und werden über GitHub Pages geladen. Anmeldung und Bibliotheksaktionen laufen direkt über Spotify.','Daten löschen und Zugriff widerrufen','Wähle auf der Startseite „Daten löschen und neu starten“ oder schließe den Tab, um den temporären Snapshot zu entfernen. Den App-Zugriff kannst du in den Sicherheitseinstellungen deines Spotify-Kontos widerrufen.','Das Projekt fragt weder nach deinem Spotify-Passwort noch nach einem Client Secret. Die Client ID wird nur im Session Storage gespeichert, um OAuth nach der Rückkehr zur Seite abzuschließen.','Zuletzt aktualisiert: 9. Dezember 2026'];
    texts.pl = ['Prywatność','Twoje dane','pozostają Twoje.','SpotiFlee działa jako statyczna strona internetowa w przeglądarce. Serwis nie otrzymuje tokenów Spotify ani nie wysyła biblioteki na własny serwer.','Z czego korzysta strona','Podczas logowania do Spotify przeglądarka otrzymuje tymczasowy access token. Skrypt przechowuje go tylko w pamięci karty i używa do zapytań Spotify Web API. Token nie jest zapisywany w local storage, cookies ani na serwerze projektu.','Podczas przełączania ze starego konta na nowe ograniczony zrzut biblioteki jest przechowywany w session storage przeglądarki. Zawiera Spotify URI utworów, albumów i artystów oraz nazwy i zawartość własnych playlist. Zostaje usunięty po transferze, wyczyszczeniu danych lub zamknięciu karty.','Strona nie korzysta z własnej analityki, reklam ani trackerów. Czcionki znajdują się w tym repozytorium i są udostępniane przez GitHub Pages. Logowanie i operacje na bibliotece odbywają się bezpośrednio przez Spotify.','Usuwanie danych i cofanie dostępu','Wybierz na stronie głównej „Wyczyść dane i zacznij od nowa” albo zamknij kartę, aby usunąć tymczasowy zrzut. Dostęp aplikacji możesz cofnąć w ustawieniach bezpieczeństwa konta Spotify.','Projekt nie prosi o hasło Spotify ani Client Secret. Client ID jest przechowywane wyłącznie w session storage, aby dokończyć OAuth po powrocie na stronę.','Ostatnia aktualizacja: 9 grudnia 2026'];
    rows.forEach((element, index) => { element.textContent = texts[lang][index] || texts.en[index]; });
  }
  window.spotifleeSetLanguage = setLanguage;
  document.addEventListener('DOMContentLoaded', () => {
    setLanguage(detected);
    const select = document.querySelector('#language-select');
    if (select) select.addEventListener('change', () => setLanguage(select.value));
  });
  window.addEventListener('storage', event => {
    if (event.key === 'spotiflee-language' && event.newValue && languages.includes(event.newValue)) setLanguage(event.newValue, false);
  });
})();
