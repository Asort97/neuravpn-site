(function () {
    const mediaBase = "../../assets/instructions/";
    const isMiniApp = detectMiniApp();
    if (isMiniApp) document.body.classList.add("is-mini-app");

    // Official download sources only. Happ left Google Play (the listing there under its name is
    // not from the developer), so Android uses the APK from Happ's own GitHub releases.
    const LINKS = {
        neuravpnAndroid: "https://play.google.com/store/apps/details?id=com.neuravpn.app",
        neuravpnWindows: "https://github.com/Asort97/neuravpn-client/releases/download/v.1.0.7/neuravpn-setup-v1.0.7.exe",
        happIOS: "https://apps.apple.com/app/id6504287215",
        happAndroid: "https://github.com/Happ-proxy/happ-android/releases/latest/download/Happ.apk",
        happWindows: "https://github.com/Happ-proxy/happ-desktop/releases/latest/download/setup-Happ.x64.exe",
        happMac: "https://github.com/Happ-proxy/happ-desktop/releases/latest/download/Happ.macOS.universal.dmg",
        happLinuxDeb: "https://github.com/Happ-proxy/happ-desktop/releases/latest/download/Happ.linux.x64.deb",
        happLinuxRpm: "https://github.com/Happ-proxy/happ-desktop/releases/latest/download/Happ.linux.x64.rpm",
        incyIOS: "https://apps.apple.com/app/id6756943388",
        incyAndroid: "https://play.google.com/store/apps/details?id=llc.itdev.incy",
        incyDesktop: "https://github.com/INCY-DEV/incy-platforms/releases"
    };

    const clip = (device, app, step) => ({ src: "clips/" + device + "-" + app + "-" + step + ".mp4", w: device === "ios" || device === "android" ? 560 : 940, h: device === "ios" || device === "android" ? 760 : 600 });
    const KEY = { title: "Скопируйте ключ", text: "ключ подключения хранится в личном кабинете и в боте. Скопируйте его — приложение возьмёт ключ из буфера обмена.", key: true };
    const REGION = { title: "Смените регион App Store", text: "в российском App Store этого приложения нет. Переключите регион на Казахстан — это займёт пару минут, покупки и подписки сохранятся.", actions: [{ text: "Как сменить регион", href: "../ios-region/", primary: true }] };

    function mobileApp(device, app) {
        const happ = app === "happ";
        const name = happ ? "Happ" : "INCY";
        const steps = [];
        if (device === "ios") steps.push(REGION);
        if (device === "ios") {
            steps.push({ title: "Установите " + name, text: "скачайте " + name + " из App Store.", actions: [{ text: "Открыть App Store", href: happ ? LINKS.happIOS : LINKS.incyIOS, primary: true }] });
        } else if (happ) {
            steps.push({ title: "Установите Happ", text: "Happ удалили из Google Play, поэтому ставим официальный файл с GitHub разработчика. Скачайте <b>Happ.apk</b>, откройте его и разрешите установку из этого источника.<br><br><b>Важно:</b> приложения «Happ» в Google Play сейчас выпускают другие разработчики — их не ставьте.", actions: [{ text: "Скачать Happ.apk", href: LINKS.happAndroid, primary: true, download: true }] });
        } else {
            steps.push({ title: "Установите INCY", text: "скачайте INCY из Google Play. Разработчик — LLC ITDEV.", actions: [{ text: "Открыть Google Play", href: LINKS.incyAndroid, primary: true }] });
        }
        steps.push(KEY);
        steps.push({ media: clip(device, app, "add"), title: "Добавьте ключ", text: happ
            ? "откройте Happ и нажмите <b>«Буфер обмена»</b>. Подписка <b>neuravpn</b> появится в списке серверов."
            : "откройте INCY и нажмите <b>«Вставить»</b>. Подписка <b>neuravpn</b> появится в разделе «Текущий провайдер»." });
        steps.push({ media: clip(device, app, "connect"), title: "Подключитесь", text: "нажмите на большую кнопку и " + (device === "ios" ? "разрешите добавить конфигурацию VPN" : "подтвердите запрос на подключение") + ". Готово — сайты открываются." });
        return steps;
    }

    function desktopApp(device, app) {
        const happ = app === "happ";
        const steps = [];
        if (happ) {
            if (device === "windows") steps.push({ title: "Установите Happ", text: "скачайте установщик <b>setup-Happ.x64.exe</b> с GitHub разработчика и установите приложение.", actions: [{ text: "Скачать для Windows", href: LINKS.happWindows, primary: true, download: true }] });
            if (device === "macos") steps.push({ title: "Установите Happ", text: "скачайте <b>Happ.macOS.universal.dmg</b>, откройте его и перетащите Happ в «Программы».", actions: [{ text: "Скачать для macOS", href: LINKS.happMac, primary: true, download: true }] });
            if (device === "linux") steps.push({ title: "Установите Happ", text: "скачайте пакет для своего дистрибутива: <b>.deb</b> для Ubuntu и Debian, <b>.rpm</b> для Fedora и openSUSE. Для Arch есть пакет <b>happ-desktop</b> в AUR.", actions: [{ text: "Скачать .deb", href: LINKS.happLinuxDeb, primary: true, download: true }, { text: "Скачать .rpm", href: LINKS.happLinuxRpm, download: true }] });
        } else {
            const file = device === "windows" ? "<b>incy-windows-setup.exe</b>" : device === "macos" ? "<b>incy-macos-arm64.dmg</b> (Mac на M1 и новее) или <b>incy-macos-intel.dmg</b>" : "<b>incy-linux-x64.deb</b>, <b>.rpm</b> или <b>.pkg.tar.zst</b> для своего дистрибутива";
            steps.push({ title: "Установите INCY", text: "откройте страницу релизов INCY, найдите последний релиз <b>Desktop</b> и скачайте " + file + ".", actions: [{ text: "Открыть релизы INCY", href: LINKS.incyDesktop, primary: true }] });
        }
        steps.push(KEY);
        steps.push({ media: clip(device, app, "add"), title: "Добавьте ключ", text: happ
            ? "в Happ нажмите <b>«+»</b> и выберите <b>«Буфер обмена»</b>. Подписка <b>neuravpn</b> появится в списке серверов."
            : "в INCY нажмите <b>«Вставить»</b>. Подписка <b>neuravpn</b> появится в разделе «Текущий провайдер»." });
        steps.push({ media: clip(device, app, "connect"), title: "Подключитесь", text: "нажмите на большую кнопку. Когда появится «Подключено», VPN работает." });
        return steps;
    }

    const neuravpnAndroid = [
        { title: "Установите neuravpn", text: "скачайте приложение neuravpn из Google Play.", actions: [{ text: "Открыть Google Play", href: LINKS.neuravpnAndroid, primary: true }] },
        KEY,
        { media: clip("android", "neuravpn", "add"), title: "Добавьте ключ", text: "откройте neuravpn и нажмите <b>«Вставить из буфера обмена»</b>. Подключение появится на главном экране." },
        { media: clip("android", "neuravpn", "connect"), title: "Подключитесь", text: "нажмите на большую кнопку с логотипом и подтвердите запрос на подключение. Когда кнопка станет красной, VPN работает." }
    ];
    const neuravpnWindows = [
        { media: { src: "Windows/neuravpn_app/0.png", w: 993, h: 568 }, title: "Скачайте neuravpn", text: "скачайте установщик neuravpn для Windows.", actions: [{ text: "Скачать для Windows", href: LINKS.neuravpnWindows, primary: true, download: true }] },
        { title: "Установите и откройте", text: "запустите файл <b>neuravpn-setup</b>, установите приложение и откройте его. Если Windows попросит разрешение, подтвердите запуск." },
        Object.assign({}, KEY, { media: { src: "Windows/0.MP4", w: 1920, h: 1718 }, title: "Вставьте ключ", text: "скопируйте ключ подключения и в программе нажмите <b>«вставить из буфера»</b>." }),
        { media: { src: "Windows/1.MP4", w: 1920, h: 1748 }, title: "Подключитесь", text: "нажмите на большую кнопку в центре." }
    ];

    const guides = {
        android: { label: "Android", title: "Инструкция для Android", apps: [
            { id: "neuravpn", name: "neuravpn", badge: "рекомендуем", intro: "Наше приложение из Google Play: вставили ключ и включили.", steps: neuravpnAndroid },
            { id: "happ", name: "Happ", intro: "Happ ставится файлом с GitHub разработчика.", steps: mobileApp("android", "happ") },
            { id: "incy", name: "INCY", intro: "INCY из Google Play.", steps: mobileApp("android", "incy") }] },
        ios: { label: "iOS", title: "Инструкция для iPhone и iPad", apps: [
            { id: "happ", name: "Happ", intro: "Happ из App Store. Понадобится регион App Store Казахстан.", steps: mobileApp("ios", "happ") },
            { id: "incy", name: "INCY", intro: "INCY из App Store. Понадобится регион App Store Казахстан.", steps: mobileApp("ios", "incy") }] },
        windows: { label: "Windows", title: "Инструкция для Windows", apps: [
            { id: "neuravpn", name: "neuravpn", badge: "рекомендуем", intro: "Наш клиент для Windows.", steps: neuravpnWindows },
            { id: "happ", name: "Happ", intro: "Happ для Windows с GitHub разработчика.", steps: desktopApp("windows", "happ") },
            { id: "incy", name: "INCY", intro: "INCY для Windows с GitHub разработчика.", steps: desktopApp("windows", "incy") }] },
        macos: { label: "macOS", title: "Инструкция для macOS", apps: [
            { id: "happ", name: "Happ", intro: "Happ для Mac с GitHub разработчика, без смены региона.", steps: desktopApp("macos", "happ") },
            { id: "incy", name: "INCY", intro: "INCY для Mac с GitHub разработчика, без смены региона.", steps: desktopApp("macos", "incy") }] },
        linux: { label: "Linux", title: "Инструкция для Linux", apps: [
            { id: "happ", name: "Happ", intro: "Happ для Linux: пакеты .deb, .rpm и AUR.", steps: desktopApp("linux", "happ") },
            { id: "incy", name: "INCY", intro: "INCY для Linux: пакеты .deb, .rpm и .pkg.tar.zst.", steps: desktopApp("linux", "incy") }] },
        "ios-region": { label: "Регион App Store", title: "Смена региона App Store", back: "../ios/", apps: [
            { id: "region", name: "", intro: "Happ и INCY нет в российском App Store. Переключите регион на Казахстан.", steps: [
                { media: { src: "ChangeRegion/0.png", w: 1500, h: 1125 }, title: "Откройте профиль", text: "зайдите в <b>App Store</b> и нажмите на иконку профиля." },
                { media: { src: "ChangeRegion/1.png", w: 1500, h: 1125 }, title: "Откройте аккаунт", text: "перейдите в настройки аккаунта, нажав на ваше имя и почту." },
                { media: { src: "ChangeRegion/2.png", w: 1500, h: 1125 }, title: "Страна или регион", text: "нажмите «Страна/регион»." },
                { media: { src: "ChangeRegion/3.png", w: 1500, h: 1125 }, title: "Выберите Казахстан", text: "в списке стран выберите Казахстан." },
                { media: { src: "ChangeRegion/4.png", w: 1500, h: 1125 }, title: "Заполните данные", text: "заполните данные, как на картинке, и нажмите «Готово».<br><br>Street — <b>Абая</b><br>City/Town — <b>Кокшетау</b><br>Region — <b>Aqmola</b><br>Postcode — <b>020000</b><br>Phone — <b>77011234567</b>" }] }] }
    };

    const guideID = document.body.dataset.guide;
    const guide = guides[guideID];
    if (!guide) return;
    let subscriptionKeyPromise = null;
    let videoController = null;

    document.title = "neuravpn — " + guide.label;
    document.getElementById("guideTitle").textContent = guide.title;
    if (guide.back) {
        const back = document.querySelector(".guide-back");
        if (back) { back.href = guide.back; back.textContent = "← к инструкции для iOS"; }
    }

    const params = new URLSearchParams(window.location.search);
    const stored = readStored();
    let current = guide.apps.find((a) => a.id === params.get("app")) || guide.apps.find((a) => a.id === stored) || guide.apps[0];

    const switcher = document.getElementById("appSwitch");
    if (switcher && guide.apps.length > 1) {
        switcher.hidden = false;
        guide.apps.forEach(function (a) {
            const b = document.createElement("button");
            b.type = "button";
            b.className = "app-tab";
            b.dataset.app = a.id;
            b.setAttribute("aria-pressed", String(a.id === current.id));
            b.innerHTML = a.name + (a.badge ? ' <small>' + a.badge + "</small>" : "");
            b.addEventListener("click", function () { if (a.id !== current.id) select(a); });
            switcher.appendChild(b);
        });
    }

    render();

    function select(a) {
        current = a;
        writeStored(a.id);
        const url = new URL(window.location.href);
        url.searchParams.set("app", a.id);
        window.history.replaceState(null, "", url);
        switcher.querySelectorAll(".app-tab").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.app === a.id)));
        render();
    }

    function render() {
        document.getElementById("guideIntro").textContent = current.intro;
        const steps = document.getElementById("guideSteps");
        if (videoController) videoController.stop();
        steps.replaceChildren();
        current.steps.forEach(function (step, index) {
            const article = document.createElement("article");
            article.className = "guide-step" + (step.media ? "" : " no-media");
            if (step.media) {
                const media = document.createElement("div");
                media.className = "step-media" + (step.media.w < step.media.h ? " is-portrait" : "");
                media.appendChild(renderMedia(step.media));
                article.appendChild(media);
            }
            const content = document.createElement("div");
            content.className = "step-content";
            content.innerHTML = '<div class="step-index">Шаг ' + (index + 1) + " из " + current.steps.length + "</div><h2>" + step.title + "</h2><p>" + step.text + "</p>";
            if (step.actions && step.actions.length) {
                const stepActions = document.createElement("div");
                stepActions.className = "step-actions";
                step.actions.forEach(function (action) {
                    const a = document.createElement("a");
                    a.className = action.primary ? "btn btn-primary" : "btn btn-secondary";
                    a.textContent = action.text;
                    setupActionLink(a, action);
                    stepActions.appendChild(a);
                });
                content.appendChild(stepActions);
            }
            if (step.key) content.appendChild(renderKeyCopyBlock());
            article.appendChild(content);
            steps.appendChild(article);
        });
        videoController = startInstructionVideos();
    }

    function renderMedia(m) {
        const src = mediaBase + m.src;
        if (/\.mp4$/i.test(m.src)) {
            const video = document.createElement("video");
            const source = document.createElement("source");
            video.width = m.w;
            video.height = m.h;
            video.className = "instruction-video";
            video.loop = true;
            video.muted = true;
            video.defaultMuted = true;
            video.playsInline = true;
            video.controls = false;
            video.disablePictureInPicture = true;
            video.preload = "none";
            video.setAttribute("muted", "muted");
            video.setAttribute("playsinline", "playsinline");
            video.setAttribute("disablepictureinpicture", "disablepictureinpicture");
            video.setAttribute("controlslist", "nodownload nofullscreen noremoteplayback");
            if (m.src.indexOf("clips/") === 0) video.poster = src.replace(/\.mp4$/, ".webp") + "?v=20261121";
            source.dataset.src = src + "?v=20261121";
            source.type = "video/mp4";
            video.appendChild(source);
            return video;
        }
        const img = document.createElement("img");
        img.src = src;
        img.alt = "";
        img.width = m.w;
        img.height = m.h;
        img.decoding = "async";
        try { img.loading = "lazy"; } catch (error) {}
        return img;
    }

    function setupActionLink(a, action) {
        a.href = action.href;
        if (isMiniApp && /^https?:\/\//.test(action.href)) {
            a.addEventListener("click", function (event) { event.preventDefault(); openExternal(action.href); });
            return;
        }
        if (action.download) { a.removeAttribute("target"); return; }
        if (/^https?:\/\//.test(action.href)) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
    }

    function openExternal(href) {
        const url = new URL(href, window.location.href).href;
        if (window.Telegram && window.Telegram.WebApp && typeof window.Telegram.WebApp.openLink === "function") {
            window.Telegram.WebApp.openLink(url, { try_instant_view: false });
            return;
        }
        window.open(url, "_blank", "noopener,noreferrer");
    }

    function readStored() { try { return window.localStorage.getItem("neuravpn.guide." + guideID) || ""; } catch (error) { return ""; } }
    function writeStored(id) { try { window.localStorage.setItem("neuravpn.guide." + guideID, id); } catch (error) {} }

    function renderKeyCopyBlock() {
        const box = document.createElement("div");
        box.className = "step-key-box";
        const input = document.createElement("input");
        input.className = "step-key-input";
        input.type = "text";
        input.readOnly = true;
        input.value = "загружаем ключ…";
        input.setAttribute("aria-label", "Ключ подключения");
        const button = document.createElement("button");
        button.className = "btn btn-primary step-key-copy";
        button.type = "button";
        button.textContent = "Скопировать ключ";
        button.disabled = true;
        box.appendChild(input);
        box.appendChild(button);
        getSubscriptionKey().then(function (key) {
            if (!key) {
                input.value = "ключ доступен после входа в кабинет";
                button.textContent = "Войти в кабинет";
                button.disabled = false;
                button.addEventListener("click", function () { window.location.href = isMiniApp ? "../../cabinet/?mini_app=1" : "../../cabinet/"; }, { once: true });
                return;
            }
            input.value = key;
            button.disabled = false;
            button.addEventListener("click", function () {
                copyValue(key, input).then(function () {
                    button.textContent = "Скопировано";
                    window.setTimeout(function () { button.textContent = "Скопировать ключ"; }, 1400);
                }).catch(function () {
                    button.textContent = "Не скопировано";
                    window.setTimeout(function () { button.textContent = "Скопировать ключ"; }, 1400);
                });
            });
        });
        return box;
    }

    function getSubscriptionKey() {
        if (!subscriptionKeyPromise) {
            subscriptionKeyPromise = fetch(apiBase() + "/api/me", { credentials: "include", headers: { "Accept": "application/json" } })
                .then(function (response) { return response.ok ? response.json() : ""; })
                .then(function (me) { return me && me.subscription_url ? String(me.subscription_url) : ""; })
                .catch(function () { return ""; });
        }
        return subscriptionKeyPromise;
    }

    function apiBase() {
        if (window.NEURAVPN_API_BASE) return window.NEURAVPN_API_BASE;
        if (window.location.port === "8085") return window.location.protocol + "//" + window.location.hostname + ":8090";
        return "";
    }

    function detectMiniApp() {
        const p = new URLSearchParams(window.location.search);
        return p.get("mini_app") === "1" || Boolean(window.Telegram && window.Telegram.WebApp && window.Telegram.WebApp.initData);
    }

    async function copyValue(value, input) {
        if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(value); return; }
        input.focus();
        input.select();
        if (!document.execCommand("copy")) throw new Error("copy failed");
        window.getSelection().removeAllRanges();
    }

    // Videos load only when visible, pause offscreen or in a hidden tab, and fall back to
    // manual controls for reduced motion, data saving or blocked autoplay.
    function startInstructionVideos() {
        const videos = document.querySelectorAll(".step-media video");
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
        const visible = new Set();
        const manual = () => reduced.matches || (navigator.connection && navigator.connection.saveData) || !("IntersectionObserver" in window);
        function update(video) {
            video.controls = !!manual();
            if (document.hidden || !visible.has(video)) { video.pause(); return; }
            const source = video.querySelector("source");
            if (!source.hasAttribute("src")) {
                source.src = source.dataset.src;
                video.preload = manual() ? "metadata" : "auto";
                video.load();
            }
            if (manual()) return;
            const playing = video.play();
            if (playing && playing.catch) playing.catch(function () { video.controls = true; });
        }
        const observer = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting && entry.intersectionRatio >= 0.15) visible.add(entry.target);
                else visible.delete(entry.target);
                update(entry.target);
            });
        }, { threshold: [0, 0.15] }) : null;
        videos.forEach(function (video) { if (observer) observer.observe(video); else { visible.add(video); update(video); } });
        const all = () => videos.forEach(update);
        const pauseAll = () => videos.forEach((v) => v.pause());
        const onReduced = () => videos.forEach((v) => { v.pause(); update(v); });
        document.addEventListener("visibilitychange", all);
        reduced.addEventListener && reduced.addEventListener("change", onReduced);
        window.addEventListener("pagehide", pauseAll);
        window.addEventListener("pageshow", all);
        return {
            stop() {
                if (observer) observer.disconnect();
                pauseAll();
                document.removeEventListener("visibilitychange", all);
                reduced.removeEventListener && reduced.removeEventListener("change", onReduced);
                window.removeEventListener("pagehide", pauseAll);
                window.removeEventListener("pageshow", all);
            }
        };
    }
})();
