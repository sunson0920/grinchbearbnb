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
      nav_oath: "Arctic Oath",
      nav_buy: "Expedition",
      btn_buy: "Buy $Grinch",
      btn_copy: "Copy",
      btn_copy_ca: "Copy CA",
      btn_explorer: "Explorer ↗",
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
      oath_kicker: "04 · INTERACTIVE STUDIO",
      oath_title: 'Forge Your <span class="text-gold">Arctic Oath Poster</span>',
      oath_sub: "Enter your handle, choose your Nietzschean motto, and mint a high-resolution $Grinch poster card to download or share on X.",
      oath_label_name: "YOUR CALLSIGN / X HANDLE",
      oath_label_motto: "CHOOSE YOUR MOTTO",
      oath_label_theme: "POSTER EDITION",
      oath_download: "Download PNG Poster ↓",
      oath_share: "Share on 𝕏 (@grinchbearbnb)",
      buy_kicker: "05 · JOIN THE EXPEDITION",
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
      nav_oath: "极地誓言",
      nav_buy: "购买指南",
      btn_buy: "购买 $Grinch",
      btn_copy: "复制",
      btn_copy_ca: "复制合约",
      btn_explorer: "区块链浏览器 ↗",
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
      oath_kicker: "04 · 互动海报工坊",
      oath_title: '铸造你的 <span class="text-gold">极地誓言海报</span>',
      oath_sub: "输入你的昵称或 X 账号，选择尼采格言，即时生成高分辨率 $Grinch 专属海报下载或分享至 X。",
      oath_label_name: "你的代号 / X 账号",
      oath_label_motto: "选择极地格言",
      oath_label_theme: "海报典藏配色",
      oath_download: "下载高清 PNG 海报 ↓",
      oath_share: "分享到 𝕏 (@grinchbearbnb)",
      buy_kicker: "05 · 加入北极远征",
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

  // ==================== ARCTIC OATH POSTER MAKER ====================
  const oathCanvas = document.getElementById("oath-canvas");
  const oathNameInput = document.getElementById("oath-name");
  const oathMottoSelect = document.getElementById("oath-motto");
  const oathShareBtn = document.getElementById("oath-share");
  let oathTheme = "gold";

  const oathBgImg = new Image();
  oathBgImg.src = "./01_nietzsche_walk.jpg";
  const oathBearImg = new Image();
  oathBearImg.src = "./grinch_cutout.png?v=6";

  function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
    const words = text.split(" ");
    let line = "";
    let curY = y;
    for (let i = 0; i < words.length; i++) {
      const test = line ? line + " " + words[i] : words[i];
      if (ctx.measureText(test).width > maxWidth && line) {
        ctx.fillText(line, x, curY);
        line = words[i];
        curY += lineHeight;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, x, curY);
  }

  function drawOathPoster() {
    if (!oathCanvas) return;
    const ctx = oathCanvas.getContext("2d");
    const W = oathCanvas.width;
    const H = oathCanvas.height;

    const palettes = {
      gold: { bg1: "#070A10", bg2: "#131926", accent: "#FCD535", sub: "#E2E8F0" },
      glacial: { bg1: "#060B14", bg2: "#0F1E33", accent: "#E2EEFF", sub: "#CBD5E1" },
      aurora: { bg1: "#080C12", bg2: "#14242E", accent: "#FCD535", sub: "#E2E8F0" }
    };
    const pal = palettes[oathTheme] || palettes.gold;

    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, pal.bg1);
    grad.addColorStop(1, pal.bg2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    if (oathBgImg.complete && oathBgImg.naturalWidth) {
      ctx.save();
      ctx.globalAlpha = 0.24;
      const scale = Math.max(W / oathBgImg.naturalWidth, H / oathBgImg.naturalHeight);
      const dw = oathBgImg.naturalWidth * scale;
      const dh = oathBgImg.naturalHeight * scale;
      ctx.drawImage(oathBgImg, (W - dw) / 2, (H - dh) / 2, dw, dh);
      ctx.restore();
    }

    const vig = ctx.createRadialGradient(W / 2, H * 0.44, 80, W / 2, H * 0.5, H * 0.65);
    vig.addColorStop(0, "rgba(252,213,53,0.10)");
    vig.addColorStop(1, "rgba(7,10,16,0.92)");
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = pal.accent;
    ctx.lineWidth = 4;
    ctx.strokeRect(32, 32, W - 64, H - 64);

    ctx.fillStyle = pal.accent;
    ctx.font = '700 22px "JetBrains Mono", monospace';
    ctx.textAlign = "center";
    ctx.fillText("SVALBARD ARCTIC OATH · $GRINCH", W / 2, 92);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = '800 54px "Cinzel", Georgia, serif';
    ctx.fillText("THE LAST POLAR BEAR", W / 2, 160);

    if (oathBearImg.complete && oathBearImg.naturalWidth) {
      const bw = 540;
      const bh = 540;
      ctx.drawImage(oathBearImg, (W - bw) / 2, 190, bw, bh);
    }

    const motto = ((oathMottoSelect && oathMottoSelect.value) || "WALK INTO THE BLIZZARD. EYES PEACEFULLY CLOSED.").toUpperCase();
    ctx.fillStyle = pal.accent;
    ctx.font = '700 32px "Space Grotesk", sans-serif';
    wrapCanvasText(ctx, "“" + motto + "”", W / 2, 795, W - 150, 44);

    const handle = ((oathNameInput && oathNameInput.value) || "@grinchbearbnb").trim() || "@grinchbearbnb";
    ctx.fillStyle = "#FFFFFF";
    ctx.font = '700 28px "JetBrains Mono", monospace';
    ctx.fillText("SIGNED BY  " + handle, W / 2, 955);

    ctx.fillStyle = pal.sub;
    ctx.font = '500 18px "JetBrains Mono", monospace';
    ctx.fillText("GRINCHBEAR.LOL  ·  @grinchbearbnb", W / 2, 1030);

    if (oathShareBtn) {
      const tweet = encodeURIComponent(motto + " — Signed " + handle + " | $Grinch @grinchbearbnb https://www.grinchbear.lol");
      oathShareBtn.href = "https://x.com/intent/tweet?text=" + tweet;
    }
  }

  oathBgImg.onload = drawOathPoster;
  oathBearImg.onload = drawOathPoster;
  if (oathNameInput) oathNameInput.addEventListener("input", drawOathPoster);
  if (oathMottoSelect) oathMottoSelect.addEventListener("change", drawOathPoster);
  document.querySelectorAll("#oath-themes .theme-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#oath-themes .theme-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      oathTheme = btn.dataset.theme;
      drawOathPoster();
    });
  });
  const oathDlBtn = document.getElementById("oath-download");
  if (oathDlBtn) {
    oathDlBtn.addEventListener("click", () => {
      drawOathPoster();
      const a = document.createElement("a");
      a.download = "grinch-arctic-oath.png";
      a.href = oathCanvas.toDataURL("image/png");
      a.click();
      showToast("Poster PNG Downloaded ↓");
    });
  }
  drawOathPoster();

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

  // ==================== REAL-CHARACTER 3D DEPTH-DISPLACED POLAR BEAR (#hero-3d-canvas) ====================
  function initBear3D() {
    const THREE = window.THREE;
    const heroCanvas = document.getElementById("hero-3d-canvas");
    const heroStage = document.getElementById("hero-3d-stage");
    const heroFallback = document.getElementById("emblem-fallback");
    const btnSurge = document.getElementById("btn-bear-surge");
    const btnReset = document.getElementById("btn-bear-reset");

    if (!THREE || !heroCanvas || !heroStage) return;

    try {
      const renderer = new THREE.WebGLRenderer({
        canvas: heroCanvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance"
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.08;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 40);
      camera.position.set(0, 0.04, 4.15);

      function resizeBear() {
        const rect = heroStage.getBoundingClientRect();
        const w = Math.max(260, Math.round(rect.width || 420));
        const h = Math.max(260, Math.round(rect.height || 420));
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      }
      resizeBear();
      window.addEventListener("resize", resizeBear, { passive: true });

      const stageRoot = new THREE.Group();
      scene.add(stageRoot);

      const loader = new THREE.TextureLoader();
      const colorTex = loader.load("./grinch_cutout.png?v=6", () => {
        if (heroFallback) heroFallback.style.opacity = "0";
      });
      colorTex.colorSpace = THREE.SRGBColorSpace || undefined;
      colorTex.minFilter = THREE.LinearFilter;
      colorTex.magFilter = THREE.LinearFilter;

      const depthTex = loader.load("./grinch_depth.png?v=6");
      depthTex.minFilter = THREE.LinearFilter;
      depthTex.magFilter = THREE.LinearFilter;

      const uniforms = {
        uColorMap: { value: colorTex },
        uDepthMap: { value: depthTex },
        uTime: { value: 0 },
        uDepthScale: { value: 0.68 },
        uSurge: { value: 0 },
        uSurgeWave: { value: -0.5 },
        uLightDir: { value: new THREE.Vector3(0.6, 0.35, 0.82).normalize() },
        uRimGold: { value: new THREE.Color(0xfcd535) },
        uRimFrost: { value: new THREE.Color(0xe2eeff) }
      };

      const bearMat = new THREE.ShaderMaterial({
        uniforms: uniforms,
        transparent: true,
        depthWrite: true,
        side: THREE.DoubleSide,
        vertexShader: [
          "uniform sampler2D uDepthMap;",
          "uniform float uTime;",
          "uniform float uDepthScale;",
          "uniform float uSurge;",
          "varying vec2 vUv;",
          "varying float vDepth;",
          "varying vec3 vViewPos;",
          "void main() {",
          "  vUv = uv;",
          "  float d = texture2D(uDepthMap, uv).r;",
          "  vDepth = d;",
          "  vec3 pos = position;",
          "  float chestMask = exp(-((uv.x - 0.50)*(uv.x - 0.50)/0.065 + (uv.y - 0.56)*(uv.y - 0.56)/0.055));",
          "  float breath = sin(uTime * 1.35) * 0.038 * chestMask * d;",
          "  float pawMask = exp(-((uv.x - 0.45)*(uv.x - 0.45)/0.03 + (uv.y - 0.24)*(uv.y - 0.24)/0.03));",
          "  float pawLift = sin(uTime * 1.35 - 0.75) * 0.022 * pawMask;",
          "  float edgeMask = smoothstep(0.06, 0.40, d) * (1.0 - smoothstep(0.40, 0.82, d));",
          "  float windFreq = 14.0 + uSurge * 10.0;",
          "  float windAmp = (0.006 + uSurge * 0.022) * edgeMask;",
          "  float windWave = sin(uv.y * windFreq - uTime * (3.2 + uSurge * 4.5) + uv.x * 7.0) * windAmp;",
          "  pos.z += d * uDepthScale + breath + pawLift + windWave * 0.5;",
          "  pos.x += windWave * 0.35;",
          "  pos.y += breath * 0.16;",
          "  vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);",
          "  vViewPos = -mvPos.xyz;",
          "  gl_Position = projectionMatrix * mvPos;",
          "}"
        ].join("\n"),
        fragmentShader: [
          "uniform sampler2D uColorMap;",
          "uniform sampler2D uDepthMap;",
          "uniform float uTime;",
          "uniform float uSurge;",
          "uniform float uSurgeWave;",
          "uniform vec3 uLightDir;",
          "uniform vec3 uRimGold;",
          "uniform vec3 uRimFrost;",
          "varying vec2 vUv;",
          "varying float vDepth;",
          "varying vec3 vViewPos;",
          "void main() {",
          "  vec4 tex = texture2D(uColorMap, vUv);",
          "  if (tex.a < 0.04) discard;",
          "  float eps = 0.0045;",
          "  float dL = texture2D(uDepthMap, vUv + vec2(-eps, 0.0)).r;",
          "  float dR = texture2D(uDepthMap, vUv + vec2( eps, 0.0)).r;",
          "  float dD = texture2D(uDepthMap, vUv + vec2(0.0, -eps)).r;",
          "  float dU = texture2D(uDepthMap, vUv + vec2(0.0,  eps)).r;",
          "  vec3 N = normalize(vec3((dL - dR) * 2.3, (dD - dU) * 2.3, 0.45));",
          "  vec3 V = normalize(vViewPos);",
          "  vec3 L1 = normalize(uLightDir);",
          "  vec3 L2 = normalize(vec3(-uLightDir.x * 0.85, 0.35, 0.6));",
          "  float diff1 = max(dot(N, L1), 0.0);",
          "  float diff2 = max(dot(N, L2), 0.0);",
          "  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.6);",
          "  vec3 goldRim = uRimGold * (fresnel * 0.46 + diff1 * 0.12);",
          "  vec3 frostRim = uRimFrost * (fresnel * 0.26 + diff2 * 0.08);",
          "  float waveBand = exp(-pow((vUv.y - uSurgeWave) * 5.2, 2.0)) * uSurge;",
          "  vec3 surgeGlow = uRimGold * waveBand * (0.25 + fresnel * 0.55);",
          "  float glint = sin(vUv.x * 95.0 + uTime * 2.0) * cos(vUv.y * 95.0 - uTime * 1.5);",
          "  float frostSparkle = smoothstep(0.88, 1.0, glint) * vDepth * (0.09 + uSurge * 0.18);",
          "  vec3 finalCol = tex.rgb * (0.88 + diff1 * 0.14) + goldRim * (0.45 + uSurge * 0.35) + frostRim * 0.35 + surgeGlow + vec3(frostSparkle * 0.55);",
          "  finalCol = finalCol / (vec3(1.0) + max(finalCol - vec3(0.82), vec3(0.0)) * 0.42);",
          "  gl_FragColor = vec4(finalCol, tex.a);",
          "}"
        ].join("\n")
      });

      const bearMesh = new THREE.Mesh(new THREE.PlaneGeometry(2.95, 2.95, 160, 160), bearMat);
      bearMesh.position.set(0, 0.02, -0.15);
      stageRoot.add(bearMesh);

      const SNOW_COUNT = 150;
      const snowPos = new Float32Array(SNOW_COUNT * 3);
      const snowCols = new Float32Array(SNOW_COUNT * 3);
      const snowMeta = [];
      const cWhite = new THREE.Color(0xf4f8ff);
      const cGold = new THREE.Color(0xfcd535);

      for (let i = 0; i < SNOW_COUNT; i++) {
        snowPos[i * 3] = (Math.random() - 0.5) * 4.6;
        snowPos[i * 3 + 1] = (Math.random() - 0.5) * 3.8;
        snowPos[i * 3 + 2] = -1.4 + Math.random() * 2.9;
        const col = Math.random() < 0.16 ? cGold : cWhite;
        snowCols[i * 3] = col.r;
        snowCols[i * 3 + 1] = col.g;
        snowCols[i * 3 + 2] = col.b;
        snowMeta.push({
          vx: -0.008 - Math.random() * 0.012,
          vy: -0.008 - Math.random() * 0.012,
          phase: Math.random() * Math.PI * 2
        });
      }

      const snowGeo = new THREE.BufferGeometry();
      snowGeo.setAttribute("position", new THREE.BufferAttribute(snowPos, 3));
      snowGeo.setAttribute("color", new THREE.BufferAttribute(snowCols, 3));
      const snowMat = new THREE.PointsMaterial({
        size: 0.042,
        vertexColors: true,
        transparent: true,
        opacity: 0.72,
        depthWrite: false
      });
      const snowPoints = new THREE.Points(snowGeo, snowMat);
      stageRoot.add(snowPoints);

      let targetRotY = 0, targetRotX = 0;
      let rotY = 0, rotX = 0;
      let isDragging = false, dragMoved = false, startX = 0, startY = 0;
      let surgeVal = 0, surgeWave = -0.5;

      function triggerSurge() {
        surgeVal = 1.0;
        surgeWave = -0.25;
      }

      heroStage.addEventListener("pointerdown", (e) => {
        isDragging = true;
        dragMoved = false;
        startX = e.clientX;
        startY = e.clientY;
        if (heroStage.setPointerCapture) heroStage.setPointerCapture(e.pointerId);
      });

      heroStage.addEventListener("pointermove", (e) => {
        const rect = heroStage.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        if (isDragging) {
          const dx = e.clientX - startX;
          const dy = e.clientY - startY;
          if (Math.abs(dx) > 4 || Math.abs(dy) > 4) dragMoved = true;
          targetRotY = Math.max(-0.48, Math.min(0.48, targetRotY + dx * 0.0045));
          targetRotX = Math.max(-0.26, Math.min(0.26, targetRotX + dy * 0.0035));
          startX = e.clientX;
          startY = e.clientY;
        } else {
          targetRotY = nx * 0.22;
          targetRotX = ny * 0.12;
        }
        uniforms.uLightDir.value.set(0.45 + nx * 0.45, 0.35 - ny * 0.3, 0.85).normalize();
      });

      heroStage.addEventListener("pointerup", () => {
        if (isDragging && !dragMoved) triggerSurge();
        isDragging = false;
      });

      heroStage.addEventListener("pointerleave", () => {
        if (!isDragging) { targetRotY = 0; targetRotX = 0; }
      });

      if (btnSurge) btnSurge.addEventListener("click", triggerSurge);
      if (btnReset) btnReset.addEventListener("click", () => {
        targetRotY = 0;
        targetRotX = 0;
      });

      const clock = new THREE.Clock();
      function tick() {
        const dt = Math.min(clock.getDelta(), 0.05);
        const elapsed = clock.elapsedTime;

        uniforms.uTime.value = elapsed;
        if (surgeVal > 0.001) {
          surgeVal = Math.max(0, surgeVal - dt * 0.85);
          surgeWave += dt * 1.15;
        }
        uniforms.uSurge.value = surgeVal;
        uniforms.uSurgeWave.value = surgeWave;

        rotY += (targetRotY - rotY) * 0.08;
        rotX += (targetRotX - rotX) * 0.08;
        stageRoot.rotation.y = rotY + Math.sin(elapsed * 0.55) * 0.04;
        stageRoot.rotation.x = rotX + Math.cos(elapsed * 0.45) * 0.02;

        const posArr = snowGeo.attributes.position.array;
        const windBoost = 1 + surgeVal * 2.8;
        for (let i = 0; i < SNOW_COUNT; i++) {
          const m = snowMeta[i];
          posArr[i * 3] += m.vx * windBoost;
          posArr[i * 3 + 1] += m.vy * (1 + surgeVal * 0.8);
          if (posArr[i * 3] < -2.3) posArr[i * 3] = 2.3;
          if (posArr[i * 3 + 1] < -1.9) posArr[i * 3 + 1] = 1.9;
        }
        snowGeo.attributes.position.needsUpdate = true;

        renderer.render(scene, camera);
        requestAnimationFrame(tick);
      }
      tick();
    } catch (err) {
      console.warn("Hero 3D fallback:", err);
    }
  }

  if (window.THREE) initBear3D();
  else window.addEventListener("three-ready", initBear3D, { once: true });
})();
