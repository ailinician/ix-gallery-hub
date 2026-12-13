(() => {
  "use strict";

  // Release artifact metadata (populated from verified signed APK build)
  const RELEASE_ARTIFACTS = {
    version: "1.0.0",
    minAndroid: "Android 7.0+",
    arm64: {
      size: "30.1 MB",
      sha256: "c2094c13ba3bf8fa2d53ff6cb5f59ae185d8775158d2aa2a46cf28f61cd73e16",
    },
    arm32: {
      size: "26.3 MB",
      sha256: "c950047f87cef49ef2f140a7f3e80d73635eb6d8e8b39238a0ac38e095349c0a",
    },
    x64: {
      size: "32.4 MB",
      sha256: "21f5f9dc991fed37d4a7bc336099ef438d4179c308ee1d7f1fca858166bddd92",
    },
  };

  // Optional real Android screenshot drop-in slots.
  // Replace null with e.g. "assets/screenshots/cloud.webp" once real screenshots are captured.
  const SCREENSHOT_OVERRIDES = {
    cloud: null,
    pc: null,
    profile: null,
    onedrive: null,
  };

  // Curated 6-color subset from media_vault_core/lib/src/theme/vault_color_palette.dart
  // Localized names match media_vault_app/lib/l10n/app_zh.arb & app_en.arb
  const CURATED_ACCENTS = [
    {
      id: "forest_green",
      hex: "#107C10",
      readableDark: "#3FB950",
      nameZh: "原野征途",
      nameEn: "Wilderness Trail",
    },
    {
      id: "ice_storm_blue",
      hex: "#00B4FF",
      readableDark: "#38C6FF",
      nameZh: "冰蓝风暴",
      nameEn: "Ice Storm",
    },
    {
      id: "neon_magenta",
      hex: "#FF2D95",
      readableDark: "#FF5CA8",
      nameZh: "霓虹嘉年华",
      nameEn: "Neon Carnival",
    },
    {
      id: "iron_scarlet",
      hex: "#C8102E",
      readableDark: "#F0566B",
      nameZh: "铸铁军械",
      nameEn: "Iron Arsenal",
    },
    {
      id: "vault_gold",
      hex: "#F7D154",
      readableDark: "#F7D154",
      nameZh: "避难日光",
      nameEn: "Vault Daylight",
    },
    {
      id: "spirit_cyan",
      hex: "#00E5FF",
      readableDark: "#2EEBFF",
      nameZh: "灵光潮汐",
      nameEn: "Spirit Tide",
    },
  ];

  const TRANSLATIONS = {
    "zh-CN": {
      pageTitle: "ix Gallery Hub — 专为 Xbox 玩家打造的 Android 游戏画廊与游玩画像",
      pageDesc:
        "专为 Xbox 玩家打造的 Android 游戏截图与录像管理应用。随时浏览并收藏云端高光、加密直连 Windows 电脑画廊、按游戏整理 OneDrive，并生成专属深度游玩画像。",
      navPreview: "界面预览",
      navFeatures: "核心体验",
      navWindows: "Windows 桌面端",
      navDownload: "下载与校验",
      navDownloadCta: "下载 APK",
      heroEyebrow: "v1.0.0 正式版 · Fluent 2 深色设计 · 支持 8 种语言",
      heroTitleLine1: "把你的 Xbox 高光时刻，",
      heroTitleLine2: "随时装进口袋",
      heroLead:
        "专为 Xbox 玩家打造的 Android 游戏画廊与伴侣应用。随时浏览并保存云端截图与精彩录像、扫码直连你的 Windows 电脑画廊、一键整理杂乱的 OneDrive，还能解锁专属深度游玩画像。",
      heroDownloadPrimary: "下载 Android 版（推荐）",
      heroDownloadSecondary: "其他架构与 SHA-256 校验",
      heroMetaRecommended: "arm64-v8a · 适用于绝大多数现代安卓手机",
      trustSignIn: "微软页面直登，密码不经过本应用",
      trustPrivacy: "无广告 · 无行为追踪",
      trustSigned: "正式签名 APK，提供完整校验值",
      tierCloud: "Xbox 云端",
      tierRemote: "Windows 电脑",
      tierPhone: "手机相册",
      versionChip: "正式签名 APK · v1.0.0",
      previewTitle: "为 Xbox 玩家打磨的掌上画廊",
      previewSubtitle:
        "切换下方功能视图，体验 Fluent 2 深色质感，也可随时试切精选主题色（应用内含 21 款游戏配色，并支持同步你的 Xbox 主机主色调）。",
      accentLabel: "主题色预览",
      tabCloudTitle: "Xbox 云端画廊",
      tabCloudTag: "随时保存防过期",
      tabCloudDesc:
        "按游戏归类浏览主机上传的截图与录像，本地智能缓存秒开翻阅，一键保存到手机相册并分享给好友。",
      tabPcTitle: "直连电脑画廊",
      tabPcTag: "扫码配对 · 4K 流畅播",
      tabPcDesc:
        "配合 Windows 桌面端扫码配对，在家用 Wi-Fi 或自定义远程地址下加密直连电脑媒体库，大体积 4K 录像无需占用手机空间即可随时回看。",
      tabProfileTitle: "深度游玩画像",
      tabProfileTag: "离线分析 · 一键导出",
      tabProfileDesc:
        "梳理游玩时长天梯、全成就通关名单、24 小时游玩节奏、类型分布，以及「弃坑」与「回坑」足迹，支持导出 Markdown / JSON 报告。",
      tabOneDriveTitle: "OneDrive 按游戏整理",
      tabOneDriveTag: "两步预览 · 一键还原",
      tabOneDriveDesc:
        "把全堆在同一个文件夹的 Xbox 截图录像自动归类到各游戏子目录；先预览再执行，后台稳健运行，随时可按回执一键还原。",
      phoneCaption: "交互式 Fluent 2 界面示意 · 随上方主题色实时变化",
      featuresTitle: "每个细节，都围绕真实游玩场景",
      featuresSubtitle:
        "不堆砌花哨噱头，专注把截图备份、影音回看、云盘整理与游玩统计做到顺手、安心。",
      f1Title: "三端画廊清晰分层",
      f1Desc:
        "Xbox 云端、Windows 电脑与本机相册各司其职，用清晰色标区分来源，已备份与待保存状态一目了然。",
      f2Title: "高清缩放与流畅录像播放",
      f2Desc:
        "沉浸式全屏左右滑动浏览，支持双指放大细看游戏画面细节，以及顺滑的高清游戏录像拖动播放。",
      f3Title: "原生系统回收站保护",
      f3Desc:
        "整理手机相册时支持移入 Android 系统回收站，误删也能随时找回或彻底清理，告别手滑遗憾。",
      f4Title: "21 款游戏配色 + 主机色同步",
      f4Desc:
        "内置 21 款灵感源自经典游戏世界的强调色，还能自动跟随你在 Xbox 主机上设置的个人主题色。",
      f5Title: "隐私优先，零自建媒体服务器",
      f5Desc:
        "账号凭据仅加密保存在你的设备本地，应用不设任何中转服务器存储你的截图或录像；错误报告可随时在设置中关闭。",
      f6Title: "全量 8 种语言与独立账号切换",
      f6Desc:
        "完整支持简中、英、日、韩、德、法、西、葡 8 种语言；Xbox 与 OneDrive 账号完全独立管理，切换账号互不干扰。",
      winEyebrow: "Windows 10 / 11 桌面搭档",
      winTitle: "搭配 Windows 桌面端，解锁完整跨端体验",
      winDesc:
        "在电脑上用 ix Gallery Hub 一键批量备份即将过期的 Xbox 云端截图与 4K 录像到硬盘，再打开手机扫码加密直连——海量游戏素材安全归档于 PC，随手翻看于掌间。",
      winCta: "前往 Microsoft Store 获取",
      winTrialNote: "支持 7 天免费试用 · Microsoft Store 安全分发",
      dlTitle: "下载 Android 安装包与校验",
      dlSubtitle:
        "所有安装包均由发布密钥正式签名，直链托管于 GitHub Releases。绝大多数现代安卓手机直接下载 arm64-v8a 即可。",
      dlRecommendedBadge: "推荐 · 99% 手机",
      dlLegacyBadge: "旧款 32 位",
      dlX64Badge: "模拟器 / x64",
      dlArm64Desc: "适用于 2018 年以来的绝大多数 64 位 Android 手机与平板。",
      dlArm32Desc: "适用于较老的 32 位 ARM 架构 Android 设备。",
      dlX64Desc: "适用于 Android 模拟器、WSA 或 x86_64 架构平板。",
      dlBtnArm64: "下载 arm64-v8a APK",
      dlBtnArm32: "下载 armeabi-v7a APK",
      dlBtnX64: "下载 x86_64 APK",
      copyHash: "复制 SHA-256",
      copiedHash: "已复制",
      dlVerifyTip: "下载后可对照校验清单核验文件完整性，确保安装包未经篡改。",
      dlAllReleases: "查看 GitHub Releases 发布说明",
      faq1Q: "如何安装下载好的 APK 文件？",
      faq1A:
        "点击下载完成后，在手机通知栏或文件管理器中打开 APK 文件。若系统提示「禁止安装未知来源应用」，在弹窗中允许浏览器或文件管理器安装一次即可，安装后可随时关闭该权限。",
      faq2Q: "不确定手机是什么架构，选哪一个？",
      faq2A:
        "直接选择推荐的 arm64-v8a 版本即可。市面上几乎所有近年的 64 位安卓手机都使用这一架构；只有在极少数老旧 32 位机型无法安装时，才需要改用 armeabi-v7a。",
      faq3Q: "没有 Windows 电脑端，可以单独使用 Android 版吗？",
      faq3A:
        "完全可以！浏览并保存 Xbox 云端截图与录像、生成深度游玩画像、整理 OneDrive 媒体文件夹以及管理本机游戏相册都可以独立在手机上完成。搭配 Windows 桌面端还能额外解锁扫码直连电脑画廊。",
      faq4Q: "登录 Xbox 和 OneDrive 账号安全吗？",
      faq4A:
        "登录过程直接跳转到微软登录页面完成，你的账号密码不会经过本应用。授权凭据仅加密保存在你自己的设备本地，我们没有任何后台服务器保存你的账号或媒体文件。",
      footerPrivacy: "隐私政策",
      footerContact: "联系反馈",
      footerDisclaimer:
        "注：ix Gallery Hub 是一款独立第三方应用，与 Microsoft 或 Xbox 无官方隶属或背书关系。Xbox、OneDrive 及 Microsoft Store 均为 Microsoft Corporation 的注册商标。",
    },
    en: {
      pageTitle: "ix Gallery Hub — Xbox Game Gallery & Play Profile for Android",
      pageDesc:
        "A Fluent 2 media gallery and companion app for Xbox players on Android. Browse and save cloud captures, connect securely to your Windows PC library, organize OneDrive by game, and explore your Play Profile.",
      navPreview: "Preview",
      navFeatures: "Highlights",
      navWindows: "Windows PC",
      navDownload: "Download",
      navDownloadCta: "Get APK",
      heroEyebrow: "v1.0.0 Release · Fluent 2 Dark · 8 Languages Built-In",
      heroTitleLine1: "Your Xbox Highlights, ",
      heroTitleLine2: "Always in Your Pocket",
      heroLead:
        "An Android gallery and companion built for Xbox players. Save cloud screenshots and game clips before they expire, stream your Windows PC library over an encrypted link, organize cluttered OneDrive folders, and explore your Play Profile.",
      heroDownloadPrimary: "Download for Android (Recommended)",
      heroDownloadSecondary: "Other ABIs & SHA-256",
      heroMetaRecommended: "arm64-v8a · Fits almost all modern Android phones",
      trustSignIn: "Direct Microsoft sign-in — password never touches this app",
      trustPrivacy: "No ads · No tracking",
      trustSigned: "Signed release APK with SHA-256 checksums",
      tierCloud: "Xbox Cloud",
      tierRemote: "Windows PC",
      tierPhone: "Phone Gallery",
      versionChip: "Signed APK · v1.0.0",
      previewTitle: "A Pocket Gallery Crafted for Xbox Players",
      previewSubtitle:
        "Switch views below to preview the Fluent 2 interface, or try a curated accent preset (the app includes 21 game palettes plus live Xbox console color sync).",
      accentLabel: "Accent preview",
      tabCloudTitle: "Xbox Cloud Gallery",
      tabCloudTag: "Save before expiry",
      tabCloudDesc:
        "Browse console screenshots and clips grouped cleanly by game with fast local caching, expiry reminders, and one-tap save or share.",
      tabPcTitle: "Encrypted PC Gallery Link",
      tabPcTag: "QR pairing · 4K streaming",
      tabPcDesc:
        "Pair with ix Gallery Hub on Windows via QR code to browse and stream 4K captures straight from your PC over home Wi-Fi or your own remote endpoint.",
      tabProfileTitle: "Deep Play Profile",
      tabProfileTag: "Offline insights · Export",
      tabProfileDesc:
        "Go beyond total hours with playtime rankings, 100% completions, 24-hour play rhythm, genre breakdown, and dropped or comeback titles — exportable as Markdown or JSON.",
      tabOneDriveTitle: "OneDrive Per-Game Organizer",
      tabOneDriveTag: "Preview & one-tap undo",
      tabOneDriveDesc:
        "Sort mixed Xbox captures in OneDrive into tidy per-game folders with a safe two-step preview, background execution, and a one-tap restore receipt.",
      phoneCaption: "Interactive Fluent 2 UI preview · Updates live with the accent above",
      featuresTitle: "Thoughtful Details for Real Gaming Moments",
      featuresSubtitle:
        "Focused on what actually matters: preserving captures, smooth playback, clean cloud folders, and meaningful gaming insights.",
      f1Title: "Clear Three-Tier Gallery",
      f1Desc:
        "Xbox Cloud, Windows PC, and Phone Storage are clearly color-coded so you always know where every capture lives.",
      f2Title: "Crisp Zoom & Smooth Clip Playback",
      f2Desc:
        "Swipe effortlessly across full-screen captures, pinch-zoom into fine visual details, and scrub through HD/4K game clips smoothly.",
      f3Title: "Native Android Trash Protection",
      f3Desc:
        "Move unwanted local captures to Android's native recycle bin first so you can recover accidental deletions or clear them later.",
      f4Title: "21 Game Palettes + Console Sync",
      f4Desc:
        "Pick from 21 palettes inspired by iconic game worlds, or automatically mirror your personal Xbox console accent color.",
      f5Title: "Privacy-First, Zero Media Servers",
      f5Desc:
        "Sign-in tokens stay encrypted on your device and we never host your captures on any relay server. Optional crash diagnostics can be toggled off anytime.",
      f6Title: "8 Languages & Independent Accounts",
      f6Desc:
        "Full localization across 8 languages, with separate Xbox and OneDrive sign-in so switching one account never disturbs the other.",
      winEyebrow: "Windows 10 / 11 Companion",
      winTitle: "Pair with Windows Desktop for the Complete Workflow",
      winDesc:
        "Batch-backup expiring Xbox cloud screenshots and 4K clips straight to your PC drive with ix Gallery Hub for Windows, then scan a QR code on Android to browse and stream your entire archive anytime.",
      winCta: "Get it on Microsoft Store",
      winTrialNote: "Includes a 7-day free trial · Distributed via Microsoft Store",
      dlTitle: "Download Android APK & Verify Integrity",
      dlSubtitle:
        "Every APK is signed with our release key and hosted directly on GitHub Releases. Almost all modern Android phones should pick arm64-v8a.",
      dlRecommendedBadge: "Recommended · 99% phones",
      dlLegacyBadge: "Legacy 32-bit",
      dlX64Badge: "Emulators / x64",
      dlArm64Desc: "For virtually all modern 64-bit Android phones and tablets (2018+).",
      dlArm32Desc: "For older 32-bit ARM Android devices only.",
      dlX64Desc: "For Android emulators, WSA, and x86_64 tablets.",
      dlBtnArm64: "Download arm64-v8a APK",
      dlBtnArm32: "Download armeabi-v7a APK",
      dlBtnX64: "Download x86_64 APK",
      copyHash: "Copy SHA-256",
      copiedHash: "Copied",
      dlVerifyTip: "Verify your download against the SHA-256 checksum manifest below to ensure integrity.",
      dlAllReleases: "View GitHub Releases & Changelog",
      faq1Q: "How do I install the downloaded APK?",
      faq1A:
        "Open the downloaded APK from your notification shade or file manager. If Android prompts about unknown apps, allow installation once for your browser or file manager — you can turn that toggle right back off afterward.",
      faq2Q: "Not sure which architecture to pick?",
      faq2A:
        "Choose the recommended arm64-v8a build. Almost every Android phone made in recent years uses 64-bit ARM; only try armeabi-v7a if an older 32-bit device rejects arm64-v8a.",
      faq3Q: "Can I use the Android app without the Windows desktop app?",
      faq3A:
        "Yes! Xbox Cloud browsing and saving, Play Profile analytics, OneDrive per-game organizing, and local phone gallery management all work completely standalone on Android. Pairing with Windows simply adds PC gallery streaming.",
      faq4Q: "Is signing in with Xbox and OneDrive safe?",
      faq4A:
        "Sign-in opens Microsoft's own login flow in your system browser so your password never passes through this app. Tokens stay encrypted locally on your device, and we run zero backend media servers.",
      footerPrivacy: "Privacy Policy",
      footerContact: "Contact",
      footerDisclaimer:
        "Note: ix Gallery Hub is an independent third-party app and is not affiliated with, endorsed by, or sponsored by Microsoft Corporation or Xbox. Xbox, OneDrive, and Microsoft Store are trademarks of Microsoft Corporation.",
    },
  };

  let currentLang = detectInitialLang();
  let currentTab = "cloud";
  let currentAccent = loadInitialAccent();

  function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get("lang");
    if (paramLang === "en") return "en";
    if (paramLang === "zh" || paramLang === "zh-CN") return "zh-CN";

    try {
      const saved = localStorage.getItem("ixgh_lang");
      if (saved === "en" || saved === "zh-CN") return saved;
    } catch (_) {}

    const langs = navigator.languages && navigator.languages.length
      ? navigator.languages
      : [navigator.language || "en"];
    const first = String(langs[0] || "en").toLowerCase();
    return first.startsWith("zh") ? "zh-CN" : "en";
  }

  function loadInitialAccent() {
    try {
      const savedId = localStorage.getItem("ixgh_accent");
      const found = CURATED_ACCENTS.find((a) => a.id === savedId);
      if (found) return found;
    } catch (_) {}
    return CURATED_ACCENTS[0];
  }

  function hexToRgb(hex) {
    const clean = hex.replace("#", "");
    const num = parseInt(clean, 16);
    return {
      r: (num >> 16) & 255,
      g: (num >> 8) & 255,
      b: num & 255,
    };
  }

  function computeLuminance(hex) {
    const { r, g, b } = hexToRgb(hex);
    const lin = (c) => {
      const s = c / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  }

  function applyAccent(accent) {
    currentAccent = accent;
    const root = document.documentElement;
    const { r, g, b } = hexToRgb(accent.hex);
    const readableRgb = hexToRgb(accent.readableDark);
    // Exact 0.45 luminance threshold from CoreXboxColorResolver.getContrastOnAccentArgb
    const onAccent = computeLuminance(accent.hex) > 0.45 ? "#0D0F12" : "#FFFFFF";

    root.style.setProperty("--accent", accent.hex);
    root.style.setProperty("--accent-readable", accent.readableDark);
    root.style.setProperty("--on-accent", onAccent);
    root.style.setProperty("--accent-glow", `rgba(${r}, ${g}, ${b}, 0.25)`);
    root.style.setProperty("--accent-soft", `rgba(${r}, ${g}, ${b}, 0.16)`);
    root.style.setProperty(
      "--accent-border",
      `rgba(${readableRgb.r}, ${readableRgb.g}, ${readableRgb.b}, 0.44)`
    );

    try {
      localStorage.setItem("ixgh_accent", accent.id);
    } catch (_) {}

    updateAccentUI();
  }

  function updateAccentUI() {
    const nameEl = document.getElementById("accentActiveName");
    if (nameEl) {
      nameEl.textContent = currentLang === "zh-CN" ? currentAccent.nameZh : currentAccent.nameEn;
    }
    document.querySelectorAll(".accent-dot-btn").forEach((btn) => {
      const active = btn.dataset.accentId === currentAccent.id;
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  function initAccentDots() {
    const container = document.getElementById("accentDots");
    if (!container) return;
    container.innerHTML = "";
    CURATED_ACCENTS.forEach((accent) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "accent-dot-btn";
      btn.dataset.accentId = accent.id;
      btn.style.setProperty("--dot-color", accent.hex);
      btn.setAttribute("aria-label", `${accent.nameEn} (${accent.nameZh})`);
      btn.setAttribute("aria-pressed", String(accent.id === currentAccent.id));
      btn.title = currentLang === "zh-CN" ? accent.nameZh : accent.nameEn;
      btn.addEventListener("click", () => applyAccent(accent));
      container.appendChild(btn);
    });
  }

  function renderPhoneScreen() {
    const body = document.getElementById("phoneBody");
    const navbar = document.getElementById("phoneNavbar");
    const mobileSummary = document.getElementById("mobileTabSummary");
    if (!body || !navbar) return;

    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS["zh-CN"];
    const summaryKeys = {
      cloud: "tabCloudDesc",
      pc: "tabPcDesc",
      profile: "tabProfileDesc",
      onedrive: "tabOneDriveDesc",
    };
    if (mobileSummary && summaryKeys[currentTab]) {
      mobileSummary.textContent = dict[summaryKeys[currentTab]] || "";
    }

    const isZh = currentLang === "zh-CN";
    const navItems = [
      { id: "cloud", label: isZh ? "云端" : "Cloud" },
      { id: "pc", label: isZh ? "电脑" : "PC" },
      { id: "profile", label: isZh ? "画像" : "Profile" },
      { id: "onedrive", label: isZh ? "整理" : "OneDrive" },
    ];

    navbar.innerHTML = navItems
      .map(
        (item) =>
          `<button type="button" class="phone-nav-item ${item.id === currentTab ? "active" : ""}" data-phone-nav="${item.id}">
            <span class="phone-nav-dot"></span>
            <span>${item.label}</span>
          </button>`
      )
      .join("");

    navbar.querySelectorAll("[data-phone-nav]").forEach((navBtn) => {
      navBtn.addEventListener("click", () => {
        const nextTab = navBtn.getAttribute("data-phone-nav");
        if (!nextTab) return;
        selectTab(nextTab);
      });
    });

    // Drop-in real screenshot support
    const overrideSrc = SCREENSHOT_OVERRIDES[currentTab];
    body.classList.toggle("has-screenshot", Boolean(overrideSrc));
    if (overrideSrc) {
      body.innerHTML = `<img class="phone-screenshot-img" src="${overrideSrc}" alt="${currentTab} screenshot" />`;
      return;
    }

    const playSvg = `<span class="mock-play-badge" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><polygon points="8 5 19 12 8 19 8 5"/></svg></span>`;
    const folderSvg = `<svg class="mock-folder-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/></svg>`;

    if (currentTab === "cloud") {
      body.innerHTML = `
        <div class="mock-topbar">
          <span class="mock-title">${isZh ? "Xbox 云端画廊" : "Xbox Cloud"}</span>
          <span class="mock-pill">${isZh ? "已同步 128 项" : "128 synced"}</span>
        </div>
        <div class="mock-card">
          <div class="mock-row">
            <strong>Halo Infinite</strong>
            <span class="mock-muted">${isZh ? "还有 14 天到期" : "Expires in 14d"}</span>
          </div>
          <div class="mock-bar-track"><div class="mock-bar-fill" style="width: 78%"></div></div>
        </div>
        <div class="mock-grid">
          <div class="mock-shot mock-shot-1">
            <span class="mock-shot-badge">4K HDR</span>
            <span class="mock-shot-label">Halo Infinite</span>
          </div>
          <div class="mock-shot mock-shot-2">
            <span class="mock-shot-badge">0:30</span>
            ${playSvg}
            <span class="mock-shot-label">Forza Horizon 5</span>
          </div>
          <div class="mock-shot mock-shot-3">
            <span class="mock-shot-badge">4K</span>
            <span class="mock-shot-label">Starfield</span>
          </div>
          <div class="mock-shot mock-shot-4">
            <span class="mock-shot-badge">0:45</span>
            ${playSvg}
            <span class="mock-shot-label">Ori</span>
          </div>
        </div>
        <div class="mock-action-btn">${isZh ? "一键保存到手机相册" : "Save Selected to Phone"}</div>
      `;
    } else if (currentTab === "pc") {
      body.innerHTML = `
        <div class="mock-topbar">
          <span class="mock-title">${isZh ? "Windows 电脑画廊" : "PC Gallery"}</span>
          <span class="mock-pill">${isZh ? "已加密直连" : "Encrypted Link"}</span>
        </div>
        <div class="mock-card">
          <div class="mock-row">
            <strong>DESKTOP-XBOX-HUB</strong>
            <span style="color: var(--tier-remote); font-weight: 600;">● ${isZh ? "在线" : "Online"}</span>
          </div>
          <div class="mock-muted" style="margin-top: 4px;">
            ${isZh ? "家庭 Wi-Fi 直连 · 2,418 个高光文件" : "Home Wi-Fi Direct · 2,418 captures"}
          </div>
        </div>
        <div class="mock-folder-list">
          <div class="mock-folder">
            <span class="mock-folder-name">${folderSvg}Forza Horizon 5</span>
            <span class="mock-muted">642 ${isZh ? "项" : "items"} · 4K</span>
          </div>
          <div class="mock-folder">
            <span class="mock-folder-name">${folderSvg}Cyberpunk 2077</span>
            <span class="mock-muted">419 ${isZh ? "项" : "items"} · HDR</span>
          </div>
          <div class="mock-folder">
            <span class="mock-folder-name">${folderSvg}Halo Infinite</span>
            <span class="mock-muted">312 ${isZh ? "项" : "items"}</span>
          </div>
        </div>
        <div class="mock-action-btn">${isZh ? "流畅播放电脑 4K 录像" : "Stream 4K Clips from PC"}</div>
      `;
    } else if (currentTab === "profile") {
      const bars = [18, 12, 8, 6, 10, 22, 34, 48, 62, 92, 100, 74];
      body.innerHTML = `
        <div class="mock-topbar">
          <span class="mock-title">${isZh ? "深度游玩画像" : "Play Profile"}</span>
          <span class="mock-pill">Markdown / JSON</span>
        </div>
        <div class="mock-stat-grid">
          <div class="mock-stat"><strong>1,428h</strong><span>${isZh ? "总游玩时长" : "Total Hours"}</span></div>
          <div class="mock-stat"><strong>18</strong><span>${isZh ? "全成就游戏" : "100% Clear"}</span></div>
          <div class="mock-stat"><strong>22:00</strong><span>${isZh ? "最活跃时段" : "Peak Hour"}</span></div>
        </div>
        <div class="mock-card">
          <div class="mock-row">
            <strong>${isZh ? "24 小时游玩节奏" : "24h Play Rhythm"}</strong>
            <span class="mock-muted">${isZh ? "夜猫专精型" : "Night Owl"}</span>
          </div>
          <div class="mock-bars-24h">
            ${bars.map((h) => `<span style="height:${h}%"></span>`).join("")}
          </div>
          <div class="mock-bars-axis">
            <span>00:00</span>
            <span>12:00</span>
            <span>22:00</span>
          </div>
        </div>
        <div class="mock-card">
          <div class="mock-row">
            <span>${isZh ? "回坑名作 · 间隔 186 天" : "Comeback · 186d gap"}</span>
            <strong style="color: var(--accent-readable);">Starfield</strong>
          </div>
        </div>
        <div class="mock-action-btn">${isZh ? "导出完整游玩画像报告" : "Export Play Profile Report"}</div>
      `;
    } else {
      body.innerHTML = `
        <div class="mock-topbar">
          <span class="mock-title">${isZh ? "OneDrive 整理" : "OneDrive Organize"}</span>
          <span class="mock-pill">${isZh ? "可一键还原" : "Undo Ready"}</span>
        </div>
        <div class="mock-card">
          <div class="mock-row">
            <strong>${isZh ? "预览归类结果" : "Preview Plan"}</strong>
            <span style="color: var(--accent-readable); font-weight: 650;">386 ${isZh ? "个文件" : "files"}</span>
          </div>
          <div class="mock-bar-track"><div class="mock-bar-fill" style="width: 100%"></div></div>
        </div>
        <div class="mock-folder-list">
          <div class="mock-folder">
            <span class="mock-folder-name">${folderSvg}Forza Horizon 5</span>
            <span class="mock-muted">142 →</span>
          </div>
          <div class="mock-folder">
            <span class="mock-folder-name">${folderSvg}Halo Infinite</span>
            <span class="mock-muted">118 →</span>
          </div>
          <div class="mock-folder">
            <span class="mock-folder-name">${folderSvg}Elden Ring</span>
            <span class="mock-muted">126 →</span>
          </div>
        </div>
        <div class="mock-action-btn">${isZh ? "开始后台按游戏归类" : "Organize in Background"}</div>
      `;
    }
  }

  function applyLanguage(lang) {
    currentLang = lang;
    const dict = TRANSLATIONS[lang] || TRANSLATIONS["zh-CN"];
    document.documentElement.lang = lang;
    document.title = dict.pageTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", dict.pageDesc);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-lang-indicator]").forEach((el) => {
      el.classList.toggle("active", el.getAttribute("data-lang-indicator") === lang);
    });

    document.querySelectorAll(".accent-dot-btn").forEach((btn) => {
      const found = CURATED_ACCENTS.find((a) => a.id === btn.dataset.accentId);
      if (found) btn.title = lang === "zh-CN" ? found.nameZh : found.nameEn;
    });

    document.querySelectorAll(".copy-hash-btn").forEach((btn) => {
      if (btn._copyTimer) {
        clearTimeout(btn._copyTimer);
        btn._copyTimer = null;
      }
    });

    try {
      localStorage.setItem("ixgh_lang", lang);
    } catch (_) {}

    updateAccentUI();
    renderPhoneScreen();
  }

  function populateReleaseMetadata() {
    const heroSize = document.getElementById("heroArm64Size");
    if (heroSize) heroSize.textContent = RELEASE_ARTIFACTS.arm64.size;

    const map = [
      ["arm64", RELEASE_ARTIFACTS.arm64],
      ["arm32", RELEASE_ARTIFACTS.arm32],
      ["x64", RELEASE_ARTIFACTS.x64],
    ];
    map.forEach(([key, info]) => {
      const sizeEl = document.getElementById(`size-${key}`);
      const hashEl = document.getElementById(`hash-${key}`);
      if (sizeEl) sizeEl.textContent = info.size;
      if (hashEl) {
        hashEl.textContent = info.sha256;
        hashEl.title = info.sha256;
      }
    });
  }

  function selectTab(tabId, { focusTab = false } = {}) {
    currentTab = tabId || "cloud";
    const panel = document.getElementById("phonePreviewPanel");
    document.querySelectorAll(".feature-tab").forEach((t) => {
      const isSelected = t.dataset.tab === currentTab;
      t.setAttribute("aria-selected", String(isSelected));
      t.setAttribute("tabindex", isSelected ? "0" : "-1");
      if (isSelected) {
        if (panel && t.id) panel.setAttribute("aria-labelledby", t.id);
        if (focusTab) t.focus();
      }
    });
    renderPhoneScreen();
  }

  function initTabs() {
    const tabs = Array.from(document.querySelectorAll(".feature-tab"));
    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => {
        selectTab(tab.dataset.tab || "cloud");
      });
      tab.addEventListener("keydown", (e) => {
        let nextIndex = null;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") {
          nextIndex = (index + 1) % tabs.length;
        } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
          nextIndex = (index - 1 + tabs.length) % tabs.length;
        } else if (e.key === "Home") {
          nextIndex = 0;
        } else if (e.key === "End") {
          nextIndex = tabs.length - 1;
        }
        if (nextIndex !== null) {
          e.preventDefault();
          selectTab(tabs[nextIndex].dataset.tab || "cloud", { focusTab: true });
        }
      });
    });
  }

  async function copyTextWithFallback(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) {}
    }

    try {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      textarea.style.pointerEvents = "none";
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      const copied = document.execCommand("copy");
      document.body.removeChild(textarea);
      if (copied) return true;
    } catch (_) {}

    return false;
  }

  function initCopyButtons() {
    document.querySelectorAll(".copy-hash-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const targetId = btn.getAttribute("data-copy-target");
        const target = targetId ? document.getElementById(targetId) : null;
        if (!target) return;
        const text = target.textContent.trim();
        const copied = await copyTextWithFallback(text);
        if (copied) {
          if (btn._copyTimer) clearTimeout(btn._copyTimer);
          const dict = TRANSLATIONS[currentLang] || TRANSLATIONS["zh-CN"];
          btn.textContent = dict.copiedHash;
          btn._copyTimer = setTimeout(() => {
            btn._copyTimer = null;
            btn.textContent = (TRANSLATIONS[currentLang] || TRANSLATIONS["zh-CN"]).copyHash;
          }, 1600);
        } else {
          window.prompt("SHA-256:", text);
        }
      });
    });
  }

  function initLangToggle() {
    const toggle = document.getElementById("langToggle");
    if (!toggle) return;
    toggle.addEventListener("click", () => {
      applyLanguage(currentLang === "zh-CN" ? "en" : "zh-CN");
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    populateReleaseMetadata();
    initAccentDots();
    initTabs();
    initCopyButtons();
    initLangToggle();
    applyAccent(currentAccent);
    applyLanguage(currentLang);
  });
})();
