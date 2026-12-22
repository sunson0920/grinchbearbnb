// ============================================================
// THE LAST POLAR BEAR ($Grinch) — v6 SVALBARD IMPERIAL ENGINE
// ============================================================
(function () {
  const CFG = window.GRINCH_CONFIG;
  let activeChain = (CFG && CFG.activeChain) || "bsc";
  let currentLang = "en";

  const GALLERY_ITEMS = [
    { src: "./01_nietzsche_walk.jpg", num: "01", en: "Into The Blizzard — Literally New Nietzschean", zh: "独行暴雪 — 新尼采主义者" },
    { src: "./02_aurora_throne.jpg", num: "02", en: "Aurora Throne — Sovereign of The North", zh: "极光王座 — 北境之主" },
    { src: "./03_between_breaths.jpg", num: "03", en: "Between Breaths — Peace In The Storm", zh: "呼吸之间 — 风暴中的宁静" },
    { src: "./07_blizzard_king.jpg", num: "04", en: "Blizzard King — Golden Aurora Halo", zh: "暴雪之王 — 金色极光光环" },
    { src: "./09_candle_mountain.jpg", num: "05", en: "Candle Mountain — Climbing The Ridge", zh: "K线冰峰 — 步步攀登" },
    { src: "./04_diamond_paws.jpg", num: "06", en: "Diamond Paws — Unshaken Conviction", zh: "钻石之爪 — 坚定信仰" },
    { src: "./05_reindeer_hunter.jpg", num: "07", en: "Svalbard Tundra — The Reindeer Hunter", zh: "斯瓦尔巴苔原 — 陆地猎手" },
    { src: "./06_moon_expedition.jpg", num: "08", en: "Lunar Expedition — Beyond The Ice", zh: "登月远征 — 超越冰原" },
    { src: "./08_ice_cave_meditation.jpg", num: "09", en: "Crystal Sanctuary — Zero Panic Meditation", zh: "晶冰圣殿 — 零恐慌冥想" },
    { src: "./10_svalbard_dawn.jpg", num: "10", en: "Svalbard Dawn — Molten Gold Horizon", zh: "斯瓦尔巴黎明 — 熔金地平线" }
  ];

  const I18N = {
    en: {
      nav_story: "Chronicle",
      nav_gallery: "Archive",
      nav_x: "Origin X",
      nav_buy: "Expedition",
      btn_buy: "Buy $Grinch",
      btn_copy: "Copy",
      btn_copy_ca: "Copy CA",
      btn_explorer: "Explorer ↗",
      hero_tag: "Walk Into The Blizzard. Eyes Peacefully Closed.",
      hero_eyebrow: "✦ LITERALLY NEW NIETZSCHEAN · 新尼采主义者",
      hero_title: '<span class="hero-title-top">THE LAST POLAR BEAR</span><span class="hero-title-main">Walk Into The Blizzard. <span class="text-gold">Eyes Peacefully Closed.</span></span>',
      hero_desc: 'Orphaned on the melting ice of Svalbard. Filmed by BBC One <em>Mammals</em> hunting reindeer on land and immortalized in Florian’s <em>Between Breaths</em>. The lone polar bear <strong>Grinch</strong> walks forward into the storm—unshaken, sovereign, and literally the new Nietzschean.',
      cta_buy: "Buy $Grinch",
      cta_chart: "Live Chart",
      cta_x: "𝕏 @grinchbearbnb",
      emblem_sub: "Drag for 3D Depth · Click Bear",
      bear_surge: "✦ Blizzard Surge",
      bear_reset: "Reset",
      stat_price: "PRICE (USD)",
      stat_mcap: "MARKET CAP",
      stat_vol: "24H VOLUME",
      stat_liq: "LIQUIDITY",
      stat_feed: "DEXSCREENER FEED",
      stat_syncing: "Syncing Live...",
      story_kicker: "01 · DOCUMENTARY CHRONICLE",
      story_title: 'Not Just A Meme. <span class="text-gold-deep">A Real Survivor.</span>',
      story_sub: "Every chapter of $Grinch is rooted in documented Arctic footage—verified by BBC One, wildlife filmmaker Florian, and the X origin thread.",
      ch1_tag: "SVALBARD · BBC ONE MAMMALS",
      ch1_title: "The Orphan Who Refused Extinction",
      ch1_p1: "Born in the harsh archipelago of Svalbard, young polar bear <strong>Grinch</strong> lost his mother early as sea ice vanished beneath him. Where others waited for frozen hunting grounds that never returned, Grinch adapted.",
      ch1_p2: "BBC One’s <em>Mammals</em> documented him pulling off one of the rarest feats ever filmed: sprinting across rocky tundra to hunt Svalbard reindeer on land—rewriting the rules of survival by sheer will.",
      ch2_tag: "FLORIAN · BETWEEN BREATHS",
      ch2_title: "Peace In The Eye Of The Blizzard",
      ch2_p1: "Acclaimed Disney, Netflix, and BBC wildlife creator <strong>Florian</strong> released a limited-time short film titled <em>Between Breaths</em>—a quiet, haunting portrait of Grinch navigating the frozen edge of the world alone.",
      ch2_p2: "In the silence between blizzards, Grinch closes his eyes, exhales frost into the midnight air, and keeps striding forward. No panic. No crowd. Pure stillness in the storm.",
      ch3_tag: "THE VIRAL CATALYST · X ORIGIN",
      ch3_title: "“Literally New Nietzschean”",
      ch3_p1: 'Remember the viral Nietzschean penguin marching away from the colony toward the distant mountains? When Grinch’s story hit X, the verdict was instant: <strong>“Literally new nietzschean.”</strong>',
      ch3_p2: "The Last Polar Bear became the ultimate symbol of sovereign conviction—walking alone into the blizzard with eyes peacefully closed, while the rest of the market panics.",
      gal_kicker: "02 · 10-FRAME VISUAL ARCHIVE",
      gal_title: 'The Svalbard <span class="text-gold">Visual Archive</span>',
      gal_sub: "Ten original Arctic artworks forged from the Grinch chronicle. Hover to pause the dual-track marquee, or click any frame to inspect in full resolution and download.",
      x_kicker: "03 · ARCTIC TRANSMISSION",
      x_title: 'The Spark That <span class="text-gold-deep">Lit The North.</span>',
      official_x_desc: "Join the Arctic pack on X for live dispatches, community artworks, and sovereign updates.",
      btn_follow_x: "Follow @grinchbearbnb ↗",
      x_verified_title: "Verified Narrative Sources",
      x_verified_desc: "Every detail of The Last Polar Bear narrative can be verified directly from its primary documentary sources.",
      ref_x_sub: '"Literally new nietzschean" viral Grinch thread',
      ref_ig_sub: "Limited-time short film by Disney / Netflix / BBC creator",
      ref_bbc_sub: "Official BBC article on the reindeer-hunting polar bear",
      buy_kicker: "04 · JOIN THE EXPEDITION",
      buy_title: 'How To Acquire <span class="text-gold-deep">$Grinch</span>',
      buy_sub: "Switch networks anytime—all wallet, DEX, and explorer links update automatically.",
      step1_title: "Prepare Your Wallet",
      step1_desc: "Install",
      step1_desc2: "and secure your recovery phrase offline.",
      step2_title: "Fund With Native Gas",
      step2_desc: "Load your wallet with",
      step2_desc2: "on the",
      step2_desc3: "network.",
      step3_title: "Swap On DEX",
      step3_desc: "Open",
      step3_desc2: "paste the official CA below, and swap for",
      step4_title: "Walk Into The Blizzard",
      step4_desc: "Close your eyes, ignore the noise, and hold with sovereign Nietzschean calm.",
      official_ca: "OFFICIAL CONTRACT ADDRESS",
      footer_tag: "Literally New Nietzschean · Eyes Peacefully Closed",
      disclaimer: "Disclaimer: $Grinch (The Last Polar Bear) is a community meme coin with no intrinsic value, no expectation of financial return, and no official affiliation with BBC, Disney, Netflix, or Florian. Always verify the official contract address before transacting."
    },
    zh: {
      nav_story: "北极纪实",
      nav_gallery: "视觉档案",
      nav_x: "起源推文",
      nav_buy: "购买指南",
      btn_buy: "购买 $Grinch",
      btn_copy: "复制",
      btn_copy_ca: "复制合约",
      btn_explorer: "区块链浏览器 ↗",
      hero_tag: "走入暴风雪。双眼安然闭合。",
      hero_eyebrow: "✦ 新尼采主义者 · LITERALLY NEW NIETZSCHEAN",
      hero_title: '<span class="hero-title-top">最后的北极熊</span><span class="hero-title-main">独行暴雪之中，<span class="text-gold">双目安然轻闭。</span></span>',
      hero_desc: '在斯瓦尔巴群岛消融的冰原上失去母亲，被 BBC One《哺乳动物》记录陆地捕猎驯鹿的壮举，并在野生动物导演 Florian 的短片《呼吸之间》中定格为永恒。孤独的北极熊 <strong>Grinch</strong> 迎着暴雪前行——镇定、独立，真正的新尼采主义者。',
      cta_buy: "购买 $Grinch",
      cta_chart: "实时行情",
      cta_x: "𝕏 @grinchbearbnb",
      emblem_sub: "拖动体验 3D 景深 · 点击北极熊",
      bear_surge: "✦ 暴雪激流",
      bear_reset: "重置视角",
      stat_price: "价格 (USD)",
      stat_mcap: "总市值",
      stat_vol: "24小时成交额",
      stat_liq: "流动性",
      stat_feed: "DEXSCREENER 数据",
      stat_syncing: "实时同步中...",
      story_kicker: "01 · 纪录片纪实",
      story_title: '不止是 Meme，<span class="text-gold-deep">真实的北极传奇。</span>',
      story_sub: "$Grinch 的每一个篇章都源自真实北极影像——由 BBC One、野生动物影像创作者 Florian 与 X 起源原帖共同印证。",
      ch1_tag: "斯瓦尔巴 · BBC ONE 哺乳动物",
      ch1_title: "拒绝灭绝的冰原孤儿",
      ch1_p1: "在严酷的斯瓦尔巴群岛，年幼的北极熊 <strong>Grinch</strong> 在海冰消融之际早早失去了母亲。当其他北极熊等待着不再归来的浮冰猎场时，Grinch 选择了改变命运。",
      ch1_p2: "BBC One《哺乳动物》拍下了罕见的一幕：他在岩石苔原上全速奔跑，在陆地上成功捕猎斯瓦尔巴驯鹿——以纯粹的意志改写生存法则。",
      ch2_tag: "FLORIAN · 呼吸之间",
      ch2_title: "暴风雪眼中的宁静",
      ch2_p1: "曾与迪士尼、Netflix 及 BBC 合作的野生动物创作者 <strong>Florian</strong> 推出了限时短片《呼吸之间》，静谧而震撼地记录了 Grinch 独自穿越世界冰冻边缘的身影。",
      ch2_p2: "在暴雪间隙的寂静中，Grinch 轻闭双眼，在午夜寒风中吐出白雾，步伐坚定不移。没有恐慌，没有随波逐流，唯有风暴中的绝对平静。",
      ch3_tag: "引爆全网 · X 起源",
      ch3_title: "“真正的新尼采主义者”",
      ch3_p1: '还记得那只独自离开群体、走向远方群山的尼采企鹅吗？当 Grinch 的影像在 X 传播开来，社区瞬间给出了定义：<strong>“Literally new nietzschean（真正的新尼采主义者）。”</strong>',
      ch3_p2: "最后的北极熊成为了独立信念的终极图腾——当整个市场陷入恐慌时，他双目安然轻闭，独自迈向暴风雪深处。",
      gal_kicker: "02 · 十帧视觉档案",
      gal_title: '斯瓦尔巴 <span class="text-gold">视觉档案</span>',
      gal_sub: "源自 Grinch 纪实与精神内核的十幅原创北极画作。悬停可暂停双轨画廊，点击任意画作可高清预览与下载。",
      x_kicker: "03 · 北极电波",
      x_title: '点亮北境的 <span class="text-gold-deep">起源火种。</span>',
      official_x_desc: "关注官方 X 账号，获取最新北极电报、社区原创画作与实时动态。",
      btn_follow_x: "关注 @grinchbearbnb ↗",
      x_verified_title: "可查证的一手来源",
      x_verified_desc: "最后的北极熊每一段叙事均可直接追溯至原始纪录片与发源帖子。",
      ref_x_sub: "“Literally new nietzschean” 病毒式传播原帖",
      ref_ig_sub: "迪士尼 / Netflix / BBC 合作创作者限时短片",
      ref_bbc_sub: "BBC 官方关于陆地捕猎驯鹿北极熊的专题报道",
      buy_kicker: "04 · 加入北极远征",
      buy_title: '如何获取 <span class="text-gold-deep">$Grinch</span>',
      buy_sub: "随时切换网络——所有钱包、DEX 与浏览器链接自动同步更新。",
      step1_title: "准备钱包",
      step1_desc: "安装",
      step1_desc2: "并离线妥善保管助记词。",
      step2_title: "转入主网 Gas",
      step2_desc: "向钱包转入适量",
      step2_desc2: "（网络：",
      step2_desc3: "）。",
      step3_title: "在 DEX 兑换",
      step3_desc: "打开",
      step3_desc2: "粘贴下方官方合约地址，即可兑换",
      step4_title: "步入暴风雪",
      step4_desc: "轻闭双眼，远离喧嚣，以新尼采主义者的从容坚定前行。",
      official_ca: "官方合约地址 (CA)",
      footer_tag: "新尼采主义者 · 双目安然轻闭",
      disclaimer: "免责声明：$Grinch（The Last Polar Bear）为社区驱动的 Meme 代币，无内在价值与财务回报承诺，与 BBC、Disney、Netflix 或 Florian 无任何官方关联。交易前请务必核对官方合约地址。"
    }
  };

  // ==================== TOAST & CLIPBOARD ====================
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2400);
  }

  document.querySelectorAll("[data-copy-ca]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const ca = CFG.ca;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(ca).then(() => {
          showToast(currentLang === "zh" ? "合约地址已复制 ✓" : "Contract Address Copied ✓");
        });
      } else {
        const ta = document.createElement("textarea");
        ta.value = ca;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        showToast(currentLang === "zh" ? "合约地址已复制 ✓" : "Contract Address Copied ✓");
      }
    });
  });

  // ==================== CHAIN SWITCHER ====================
  function applyChain(chainKey) {
    const ch = CFG.chains[chainKey] || CFG.chains.bsc;
    activeChain = ch.id;
    const ca = CFG.ca;

    document.querySelectorAll(".chain-pill").forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.chain === activeChain);
    });
    document.querySelectorAll(".js-ca-full").forEach((el) => { el.textContent = ca; });
    document.querySelectorAll(".js-buy-link").forEach((el) => { el.href = ch.buyUrl(ca); });
    document.querySelectorAll(".js-chart-link").forEach((el) => { el.href = ch.chartUrl(ca); });
    document.querySelectorAll(".js-explorer-link").forEach((el) => { el.href = ch.explorerUrl(ca); });
    document.querySelectorAll(".js-gmgn-link").forEach((el) => { el.href = ch.gmgnUrl(ca); });
    document.querySelectorAll(".js-wallet-name").forEach((el) => { el.textContent = ch.walletName; });
    document.querySelectorAll(".js-native-symbol").forEach((el) => { el.textContent = ch.nativeSymbol; });
    document.querySelectorAll(".js-chain-full").forEach((el) => { el.textContent = ch.fullName; });
    document.querySelectorAll(".js-dex-name").forEach((el) => { el.textContent = ch.dexName; });
  }

  document.querySelectorAll(".chain-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      applyChain(pill.dataset.chain);
      showToast(CFG.chains[pill.dataset.chain].label + " selected");
    });
  });
  applyChain(activeChain);

  // ==================== LANGUAGE TOGGLE ====================
  const langBtn = document.getElementById("lang-toggle");
  function applyLanguage(lang) {
    currentLang = lang;
    const dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    if (langBtn) langBtn.textContent = lang === "zh" ? "EN" : "中文";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });
    updateShowcaseCaption();
    buildMarquee();
  }

  if (langBtn) {
    langBtn.addEventListener("click", () => {
      applyLanguage(currentLang === "en" ? "zh" : "en");
    });
  }

  // ==================== STICKY HEADER SCROLL ====================
  const headerEl = document.getElementById("site-header");
  window.addEventListener("scroll", () => {
    if (headerEl) headerEl.classList.toggle("scrolled", window.scrollY > 40);
  }, { passive: true });

  // ==================== LIVE DEXSCREENER STATS ====================
  function fmtUsd(n) {
    if (!Number.isFinite(n) || n <= 0) return "--";
    if (n >= 1e9) return "$" + (n / 1e9).toFixed(2) + "B";
    if (n >= 1e6) return "$" + (n / 1e6).toFixed(2) + "M";
    if (n >= 1e3) return "$" + (n / 1e3).toFixed(1) + "K";
    if (n >= 1) return "$" + n.toFixed(4);
    return "$" + n.toPrecision(4);
  }

  async function fetchDexStats() {
    const pEl = document.getElementById("stat-price");
    const mEl = document.getElementById("stat-mcap");
    const vEl = document.getElementById("stat-vol");
    const lEl = document.getElementById("stat-liq");
    const sEl = document.getElementById("stat-status");
    try {
      const res = await fetch("https://api.dexscreener.com/latest/dex/tokens/" + CFG.ca);
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      const pairs = Array.isArray(data.pairs) ? data.pairs : [];
      if (!pairs.length) {
        if (sEl) sEl.textContent = "Awaiting Pair";
        return;
      }
      pairs.sort((a, b) => ((b.liquidity && b.liquidity.usd) || 0) - ((a.liquidity && a.liquidity.usd) || 0));
      const top = pairs[0];
      if (pEl) pEl.textContent = fmtUsd(parseFloat(top.priceUsd));
      if (mEl) mEl.textContent = fmtUsd(Number(top.marketCap || top.fdv));
      if (vEl) vEl.textContent = fmtUsd(Number(top.volume && top.volume.h24));
      if (lEl) lEl.textContent = fmtUsd(Number(top.liquidity && top.liquidity.usd));
      if (sEl) sEl.textContent = "Live · " + String(top.dexId || "DEX").toUpperCase();
    } catch (_) {
      if (sEl) sEl.textContent = "Live Feed Ready";
    }
  }
  fetchDexStats();
  setInterval(fetchDexStats, 30000);

  // ==================== LIGHTBOX ====================
  const lbEl = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  const lbCap = document.getElementById("lb-caption");
  const lbDl = document.getElementById("lb-download");
  let lbIdx = 0;

  function openLightbox(idx) {
    lbIdx = ((idx % GALLERY_ITEMS.length) + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    const item = GALLERY_ITEMS[lbIdx];
    if (lbImg) { lbImg.src = item.src; lbImg.alt = item[currentLang]; }
    if (lbCap) lbCap.textContent = item.num + " · " + item[currentLang];
    if (lbDl) lbDl.href = item.src;
    if (lbEl) {
      lbEl.classList.add("open");
      lbEl.setAttribute("aria-hidden", "false");
    }
  }

  function closeLightbox() {
    if (lbEl) {
      lbEl.classList.remove("open");
      lbEl.setAttribute("aria-hidden", "true");
    }
  }

  const lbClose = document.getElementById("lb-close");
  const lbPrev = document.getElementById("lb-prev");
  const lbNext = document.getElementById("lb-next");
  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lbPrev) lbPrev.addEventListener("click", () => openLightbox(lbIdx - 1));
  if (lbNext) lbNext.addEventListener("click", () => openLightbox(lbIdx + 1));
  if (lbEl) lbEl.addEventListener("click", (e) => { if (e.target === lbEl) closeLightbox(); });
  document.addEventListener("keydown", (e) => {
    if (!lbEl || !lbEl.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") openLightbox(lbIdx - 1);
    if (e.key === "ArrowRight") openLightbox(lbIdx + 1);
  });

  // ==================== 3D PERSPECTIVE SHOWCASE STRIP ====================
  const showcaseStage = document.getElementById("showcase-stage");
  const showcaseCaption = document.getElementById("showcase-caption");
  let showcaseIdx = 0;
  const showcaseSlides = [];

  function updateShowcaseCaption() {
    const item = GALLERY_ITEMS[showcaseIdx];
    if (showcaseCaption && item) {
      showcaseCaption.textContent = item.num + " · " + item[currentLang];
    }
  }

  function renderShowcase() {
    const n = GALLERY_ITEMS.length;
    showcaseSlides.forEach((slide, i) => {
      let diff = i - showcaseIdx;
      if (diff > n / 2) diff -= n;
      if (diff < -n / 2) diff += n;

      const absD = Math.abs(diff);
      const isCenter = diff === 0;
      slide.classList.toggle("is-center", isCenter);

      if (absD > 2) {
        slide.style.opacity = "0";
        slide.style.pointerEvents = "none";
        slide.style.transform = "translateX(" + (diff * 260) + "px) translateZ(-260px) scale(0.7)";
        slide.style.zIndex = "1";
      } else {
        const tx = diff * 255;
        const tz = -absD * 130;
        const ry = -diff * 22;
        const sc = isCenter ? 1 : Math.max(0.76, 1 - absD * 0.13);
        slide.style.opacity = isCenter ? "1" : absD === 1 ? "0.68" : "0.28";
        slide.style.pointerEvents = "auto";
        slide.style.transform = "translateX(" + tx + "px) translateZ(" + tz + "px) rotateY(" + ry + "deg) scale(" + sc + ")";
        slide.style.zIndex = String(10 - absD);
      }
    });
    updateShowcaseCaption();
  }

  if (showcaseStage) {
    GALLERY_ITEMS.forEach((item, i) => {
      const slide = document.createElement("div");
      slide.className = "showcase-slide";
      slide.innerHTML = '<img src="' + item.src + '" alt="' + item.en + '" loading="lazy" />';
      slide.addEventListener("click", () => {
        if (i === showcaseIdx) openLightbox(i);
        else { showcaseIdx = i; renderShowcase(); }
      });
      showcaseStage.appendChild(slide);
      showcaseSlides.push(slide);
    });
    renderShowcase();
    const sPrev = document.getElementById("showcase-prev");
    const sNext = document.getElementById("showcase-next");
    if (sPrev) sPrev.addEventListener("click", () => {
      showcaseIdx = (showcaseIdx - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
      renderShowcase();
    });
    if (sNext) sNext.addEventListener("click", () => {
      showcaseIdx = (showcaseIdx + 1) % GALLERY_ITEMS.length;
      renderShowcase();
    });
  }

  // ==================== DUAL-ROW AUTO-SCROLLING MARQUEE ====================
  function createGalleryCard(item, idx) {
    const card = document.createElement("div");
    card.className = "gallery-card";
    card.innerHTML =
      '<img src="' + item.src + '" alt="' + item[currentLang] + '" loading="lazy" />' +
      '<div class="gallery-card-meta">' +
        '<span class="gallery-card-num">' + item.num + '</span>' +
        '<span class="gallery-card-title">' + item[currentLang] + '</span>' +
      '</div>';
    card.addEventListener("click", () => openLightbox(idx));
    return card;
  }

  function buildMarquee() {
    const topEl = document.getElementById("marquee-top");
    const botEl = document.getElementById("marquee-bottom");
    if (!topEl || !botEl) return;
    topEl.innerHTML = "";
    botEl.innerHTML = "";

    const firstHalf = GALLERY_ITEMS.slice(0, 5);
    const secondHalf = GALLERY_ITEMS.slice(5, 10);

    firstHalf.concat(firstHalf).forEach((item, i) => {
      topEl.appendChild(createGalleryCard(item, i % 5));
    });
    secondHalf.concat(secondHalf).forEach((item, i) => {
      botEl.appendChild(createGalleryCard(item, 5 + (i % 5)));
    });
  }
  buildMarquee();

  // ==================== HERO LIGHTWEIGHT 2D ARCTIC SNOWFALL (#snow-canvas) ====================
  // Strictly crisp, fine falling snow flakes — ZERO planets, ZERO polyhedra, ZERO sci-fi shapes.
  const snowCanvas = document.getElementById("snow-canvas");
  if (snowCanvas) {
    const sCtx = snowCanvas.getContext("2d");
    let sw = 0, sh = 0;
    const flakes = [];
    const FLAKE_COUNT = 110;

    function resizeSnow() {
      const rect = snowCanvas.parentElement.getBoundingClientRect();
      sw = Math.max(320, Math.round(rect.width));
      sh = Math.max(400, Math.round(rect.height));
      snowCanvas.width = sw;
      snowCanvas.height = sh;
    }

    resizeSnow();
    window.addEventListener("resize", resizeSnow, { passive: true });

    for (let i = 0; i < FLAKE_COUNT; i++) {
      flakes.push({
        x: Math.random() * sw,
        y: Math.random() * sh,
        r: 0.7 + Math.random() * 1.9,
        vx: -0.45 - Math.random() * 0.75,
        vy: 0.55 + Math.random() * 1.15,
        a: 0.22 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2
      });
    }

    function animateSnow(ts) {
      sCtx.clearRect(0, 0, sw, sh);
      const t = ts * 0.001;
      for (const f of flakes) {
        f.x += f.vx + Math.sin(t + f.phase) * 0.22;
        f.y += f.vy;
        if (f.y > sh + 6) { f.y = -6; f.x = Math.random() * (sw + 100); }
        if (f.x < -10) f.x = sw + 10;
        sCtx.beginPath();
        sCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        sCtx.fillStyle = "rgba(244, 248, 255, " + f.a + ")";
        sCtx.fill();
      }
      requestAnimationFrame(animateSnow);
    }
    requestAnimationFrame(animateSnow);
  }


  // ==================== HERO CINEMA VIDEO: 3D PARALLAX + PLAYBACK ====================
  (function initHeroVideo() {
    const vid = document.getElementById("hero-video");
    const layer = document.getElementById("hero-video-layer");
    if (vid) {
      vid.muted = true;
      const p = vid.play();
      if (p && p.catch) p.catch(() => {});
    }
    if (!layer || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let tx = 0, ty = 0, cx = 0, cy = 0;
    window.addEventListener("pointermove", (e) => {
      tx = (e.clientX / window.innerWidth - 0.5);
      ty = (e.clientY / window.innerHeight - 0.5);
    }, { passive: true });
    (function loop() {
      cx += (tx - cx) * 0.06; cy += (ty - cy) * 0.06;
      layer.style.transform = "translate3d(" + (-cx * 18).toFixed(2) + "px," + (-cy * 12).toFixed(2) + "px,0) rotateY(" + (cx * 2.4).toFixed(2) + "deg) rotateX(" + (-cy * 1.8).toFixed(2) + "deg) scale(1.06)";
      requestAnimationFrame(loop);
    })();
  })();
})();
