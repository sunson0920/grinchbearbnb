// ============================================================
// THE LAST POLAR BEAR ($Grinch) — v2 INTERACTIVE ENGINE (BSC)
// ============================================================
(function () {
  const CFG = window.GRINCH_CONFIG;
  let activeChain = CFG.activeChain || "bsc";
  let currentLang = "en";

  const GALLERY_ITEMS = [
    { src: "./01_nietzsche_walk.jpg", num: "01", en: "Into The Blizzard — Literally New Nietzschean", zh: "独行暴雪 — 新尼采主义者" },
    { src: "./02_aurora_throne.jpg", num: "02", en: "Aurora Throne — Sovereign of The North", zh: "极光王座 — 北境之主" },
    { src: "./03_between_breaths.jpg", num: "03", en: "Between Breaths — Peace In The Storm", zh: "呼吸之间 — 风暴中的宁静" },
    { src: "./07_blizzard_king.jpg", num: "04", en: "Blizzard King — Golden Aurora Halo", zh: "暴雪之王 — 金色极光光环" },
    { src: "./09_candle_mountain.jpg", num: "05", en: "Candle Mountain — Climbing The Green Ridge", zh: "K线冰峰 — 步步攀登" },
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
      btn_explorer: "Explorer",
      hero_eyebrow: "✦ LITERALLY NEW NIETZSCHEAN · 新尼采主义者",
      hero_title: 'Walk Into The Blizzard.<br /><span class="text-gold-shimmer">Eyes Peacefully Closed.</span>',
      hero_desc: 'Orphaned on the melting ice of Svalbard. Filmed by BBC One <em>Mammals</em> hunting reindeer on land and immortalized in Florian’s <em>Between Breaths</em>. The lone polar bear <strong>Grinch</strong> walks forward into the storm—unshaken, radiant, and literally the new Nietzschean.',
      label_chain: "CHAIN",
      cta_buy: "Acquire $Grinch",
      cta_chart: "Live Chart",
      cta_x: "𝕏 @grinchbearbnb",
      emblem_sub: "Drag 360° · Click Bear to Roar",
      bear_walk: "Walk",
      bear_idle: "Idle",
      bear_roar: "Roar",
      bear_reset: "Reset 360°",
      c3d_hint: "DRAG TO ORBIT · CLICK FRAME TO INSPECT",
      stat_price: "PRICE (USD)",
      stat_mcap: "MARKET CAP",
      stat_vol: "24H VOLUME",
      stat_liq: "LIQUIDITY",
      stat_feed: "DEXSCREENER FEED",
      stat_syncing: "Syncing Live...",
      story_kicker: "01 · DOCUMENTARY CHRONICLE",
      story_title: 'Not Just A Meme. <span class="text-gold-shimmer">A Real Survivor.</span>',
      story_sub: "Every chapter of $Grinch is rooted in documented Arctic footage—verified by BBC One, wildlife filmmaker Florian, and the X origin thread.",
      ch1_tag: "SVALBARD · BBC ONE MAMMALS",
      ch1_title: "The Orphan Who Refused Extinction",
      ch1_p1: "Born in the harsh archipelago of Svalbard, young polar bear <strong>Grinch</strong> lost his mother early as sea ice vanished beneath him. Where others waited for frozen hunting grounds that never returned, Grinch adapted.",
      ch1_p2: "BBC One's <em>Mammals</em> documented him pulling off one of the rarest feats ever filmed: sprinting across rocky tundra to hunt Svalbard reindeer on land—rewriting the rules of survival by sheer will.",
      ch2_tag: "DISNEY · NETFLIX · BBC FILMMAKER",
      ch2_title: "Between Breaths: A Solitary Odyssey",
      ch2_p1: "Acclaimed Disney, Netflix, and BBC wildlife creator <strong>Florian</strong> released a limited-time short film titled <em>Between Breaths</em>—a quiet, haunting portrait of Grinch navigating the frozen edge of the world alone.",
      ch2_p2: "In the silence between blizzards, Grinch closes his eyes, exhales frost into the midnight air, and keeps striding forward. No panic. No crowd. Pure stillness in the storm.",
      ch3_tag: "THE VIRAL CATALYST · X ORIGIN",
      ch3_title: '"Literally New Nietzschean"',
      ch3_p1: 'Remember the viral Nietzschean penguin marching away from the colony toward the distant mountains? When Grinch’s story hit X, the verdict was instant: <strong>"Literally new nietzschean."</strong>',
      ch3_p2: "Wrapped in an electric-cyan aura, The Last Polar Bear became the ultimate symbol of sovereign conviction—walking alone into the blizzard with eyes peacefully closed, while the rest of the market panics.",
      gal_kicker: "02 · 10-FRAME VISUAL ARCHIVE",
      gal_title: 'The Grinch <span class="text-gold-shimmer">Kinetic Gallery</span>',
      gal_sub: "Ten original Arctic frames forged from the logo and narrative. Hover to pause the marquee, or click any frame to inspect in full resolution and download.",
      x_kicker: "03 · ARCTIC TRANSMISSION",
      x_title: 'The Spark That <span class="text-gold-shimmer">Lit The Aurora.</span>',
      official_x_desc: "Join the Arctic pack on X for live updates, community memes, and launch dispatches.",
      btn_follow_x: "Follow @grinchbearbnb ↗",
      x_verified_title: "Verified Narrative Sources",
      x_verified_desc: "Every detail of The Last Polar Bear narrative can be verified directly from its primary documentary sources.",
      ref_x_sub: '"Literally new nietzschean" viral Grinch thread',
      ref_ig_sub: "Limited-time short film by Disney / Netflix / BBC creator",
      ref_bbc_sub: "Official BBC article on the reindeer-hunting polar bear",
      oath_kicker: "04 · INTERACTIVE STUDIO",
      oath_title: 'Forge Your <span class="text-gold-shimmer">Arctic Oath Poster</span>',
      oath_sub: "Enter your handle, choose your Nietzschean motto, and mint a high-resolution $Grinch poster card to download or share on X.",
      oath_label_name: "YOUR CALLSIGN / X HANDLE",
      oath_label_motto: "CHOOSE YOUR MOTTO",
      oath_label_theme: "AURA PALETTE",
      oath_download: "Download PNG Poster ↓",
      oath_share: "Share on 𝕏 (@grinchbearbnb)",
      buy_kicker: "05 · JOIN THE EXPEDITION",
      buy_title: 'How To Acquire <span class="text-gold-shimmer">$Grinch</span>',
      buy_sub: "Switch networks anytime—all wallet, DEX, and explorer instructions update automatically.",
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
      btn_explorer: "区块浏览器",
      hero_eyebrow: "✦ 新尼采主义者 · LITERALLY NEW NIETZSCHEAN",
      hero_title: '独步走入暴风雪。<br /><span class="text-gold-shimmer">双眼平静轻阖。</span>',
      hero_desc: "在斯瓦尔巴群岛失去母亲的孤儿北极熊 <strong>Grinch</strong>，被 BBC One《哺乳动物》记录在陆地追捕驯鹿，并登上 Florian 的限时短片《呼吸之间》。它身披电光青色灵气，独自走向暴雪深处——无惧喧嚣，成为真正的新尼采主义者。",
      label_chain: "网络",
      cta_buy: "立即购买 $Grinch",
      cta_chart: "实时K线",
      cta_x: "𝕏 @grinchbearbnb",
      emblem_sub: "拖动 360° 旋转 · 点击北极熊咆哮",
      bear_walk: "行走",
      bear_idle: "待机",
      bear_roar: "咆哮",
      bear_reset: "重置视角",
      c3d_hint: "拖动旋转 3D 轨道 · 点击画作高清预览",
      stat_price: "实时价格 (USD)",
      stat_mcap: "总市值",
      stat_vol: "24小时成交量",
      stat_liq: "流动性",
      stat_feed: "DEXSCREENER 数据",
      stat_syncing: "实时同步中...",
      story_kicker: "01 · 纪实档案",
      story_title: '不止是 Meme。<span class="text-gold-shimmer">更是真实传奇。</span>',
      story_sub: "$Grinch 的每一章都源自真实极地影像——由 BBC One、野生动物导演 Florian 及 X 起源帖共同见证。",
      ch1_tag: "斯瓦尔巴 · BBC ONE 哺乳动物",
      ch1_title: "拒绝灭绝的极地孤儿",
      ch1_p1: "出生于斯瓦尔巴严酷冰原的幼熊 <strong>Grinch</strong> 在海冰消融中早早失去了母亲。当同类仍在等待永不复返的冰原时，Grinch 选择了进化。",
      ch1_p2: "BBC One《哺乳动物》拍下了自然界最罕见的画面之一：它在岩石苔原上全速奔跑，在陆地上猎捕驯鹿——以纯粹意志改写生存法则。",
      ch2_tag: "迪士尼 · 奈飞 · BBC 制作人",
      ch2_title: "《呼吸之间》：孤独的北极史诗",
      ch2_p1: "曾为迪士尼、Netflix 与 BBC 创作的知名野生动物影像师 <strong>Florian</strong> 推出了限时短片《<em>Between Breaths</em>》，安静而震撼地记录了 Grinch 独自穿行世界尽头的身影。",
      ch2_p2: "在两场暴风雪的间隙里，Grinch 轻轻闭上双眼，在午夜寒风中吐出白霜，继续迈步向前。没有恐慌，没有喧嚣，唯余风暴中的绝对宁静。",
      ch3_tag: "全网引爆 · X 起源帖",
      ch3_title: "“真正的新尼采主义者”",
      ch3_p1: "还记得那只独自离开群体、走向远方雪山的尼采企鹅吗？当 Grinch 的故事登上 X，社区立刻给出了最精准的评价：<strong>“Literally new nietzschean.”</strong>",
      ch3_p2: "身披电光青色光环的最后一只北极熊，成为了独立信念的终极象征——当整个市场陷入恐慌，它闭目微笑，独自走向暴雪与巅峰。",
      gal_kicker: "02 · 十帧视觉画廊",
      gal_title: 'Grinch <span class="text-gold-shimmer">双行动态画廊</span>',
      gal_sub: "基于标志与真实叙事打造的十幅原创极地艺术。悬停可暂停滚动，点击任意画作查看高清大图或下载。",
      x_kicker: "03 · 极地电波",
      x_title: '点燃极光的 <span class="text-gold-shimmer">起源火花</span>',
      official_x_desc: "关注官方 X 社区 @grinchbearbnb，获取实时动态、社区 Meme 与极地公告。",
      btn_follow_x: "关注 @grinchbearbnb ↗",
      x_verified_title: "权威纪实来源",
      x_verified_desc: "关于 The Last Polar Bear 的每一个细节，均可从原始纪录片与媒体报道直接查证。",
      ref_x_sub: "引爆社区的“新尼采主义者”起源推文",
      ref_ig_sub: "迪士尼 / Netflix / BBC 导演 Florian 限时短片",
      ref_bbc_sub: "BBC One《哺乳动物》官方专题报道",
      oath_kicker: "04 · 互动海报工坊",
      oath_title: '铸造你的 <span class="text-gold-shimmer">极地誓言海报</span>',
      oath_sub: "输入你的 X 用户名，挑选尼采格言，一键生成高清 $Grinch 专属海报并分享至 X。",
      oath_label_name: "你的呼号 / X 用户名",
      oath_label_motto: "选择极地格言",
      oath_label_theme: "光环配色",
      oath_download: "下载高清 PNG 海报 ↓",
      oath_share: "分享到 𝕏 (@grinchbearbnb)",
      buy_kicker: "05 · 加入远征",
      buy_title: '如何获取 <span class="text-gold-shimmer">$Grinch</span>',
      buy_sub: "随时切换链网络——钱包、DEX 与区块浏览器链接将自动同步。",
      step1_title: "准备钱包",
      step1_desc: "安装",
      step1_desc2: "并离线妥善保管助记词。",
      step2_title: "充值主网 Gas",
      step2_desc: "向钱包转入",
      step2_desc2: "（位于",
      step2_desc3: "网络）。",
      step3_title: "前往 DEX 兑换",
      step3_desc: "打开",
      step3_desc2: "粘贴下方官方合约地址并兑换",
      step4_title: "独步走入暴风雪",
      step4_desc: "闭上双眼，屏蔽噪音，以尼采式的冷静坚定持有。",
      official_ca: "官方合约地址",
      footer_tag: "新尼采主义者 · 双眼平静轻阖",
      disclaimer: "免责声明：$Grinch (The Last Polar Bear) 是社区 Meme 代币，无内在价值，不承诺任何财务回报，且与 BBC、迪士尼、Netflix 或 Florian 无官方关联。交易前请务必核对官方合约地址。"
    }
  };

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function shortCa(ca) {
    if (!ca || ca.length < 14) return ca;
    return ca.slice(0, 6) + "..." + ca.slice(-4);
  }

  // ==================== CHAIN SWITCHING ====================
  function applyChain(chainKey) {
    const ch = CFG.chains[chainKey] || CFG.chains.bsc;
    activeChain = ch.id;
    const ca = CFG.ca;

    document.querySelectorAll(".chain-pill").forEach((b) => {
      b.classList.toggle("active", b.dataset.chain === activeChain);
    });
    const badge = document.getElementById("hero-chain-badge");
    if (badge) badge.textContent = `NETWORK: ${ch.label}`;

    document.querySelectorAll(".js-ca-text").forEach((el) => (el.textContent = ca));
    document.querySelectorAll(".ca-short").forEach((el) => (el.textContent = shortCa(ca)));
    document.querySelectorAll(".js-buy-link").forEach((a) => (a.href = ch.buyUrl(ca)));
    document.querySelectorAll(".js-chart-link").forEach((a) => (a.href = ch.chartUrl(ca)));
    document.querySelectorAll(".js-explorer-link").forEach((a) => (a.href = ch.explorerUrl(ca)));
    document.querySelectorAll(".js-gmgn-link").forEach((a) => (a.href = ch.gmgnUrl(ca)));
    document.querySelectorAll(".js-wallet-name").forEach((el) => (el.textContent = ch.walletName));
    document.querySelectorAll(".js-native-symbol").forEach((el) => (el.textContent = ch.nativeSymbol));
    document.querySelectorAll(".js-chain-full").forEach((el) => (el.textContent = ch.fullName));
    document.querySelectorAll(".js-dex-name").forEach((el) => (el.textContent = ch.dexName));
  }

  document.querySelectorAll(".chain-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyChain(btn.dataset.chain);
      showToast(`Switched to ${CFG.chains[btn.dataset.chain].label}`);
    });
  });

  // Copy CA
  document.querySelectorAll("[data-copy-ca]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(CFG.ca);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = CFG.ca;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      showToast(currentLang === "zh" ? "合约地址已复制！" : "Contract Address copied!");
    });
  });

  // ==================== BILINGUAL EN / 中文 ====================
  function applyLanguage(lang) {
    currentLang = lang;
    const dict = I18N[lang] || I18N.en;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.innerHTML = dict[key];
    });
    document.querySelector(".lang-en").classList.toggle("active", lang === "en");
    document.querySelector(".lang-zh").classList.toggle("active", lang === "zh");
    buildMarquee();
    if (typeof build3DCarousel === 'function') build3DCarousel();
    if (window.__GRINCH_BEAR_3D && window.__GRINCH_BEAR_3D.syncLabels) window.__GRINCH_BEAR_3D.syncLabels();
  }

  document.getElementById("lang-toggle").addEventListener("click", () => {
    applyLanguage(currentLang === "en" ? "zh" : "en");
  });

  // ==================== DEXSCREENER LIVE FEED ====================
  function fmtUsd(n) {
    if (!n || isNaN(n)) return "--";
    if (n >= 1e9) return "$" + (n / 1e9).toFixed(2) + "B";
    if (n >= 1e6) return "$" + (n / 1e6).toFixed(2) + "M";
    if (n >= 1e3) return "$" + (n / 1e3).toFixed(1) + "K";
    if (n < 0.01) return "$" + Number(n).toPrecision(4);
    return "$" + Number(n).toFixed(4);
  }

  async function loadDexScreener() {
    const badge = document.getElementById("stat-feed-badge");
    if (!CFG.ca || CFG.ca === "0xcomingsoon") return;
    try {
      const res = await fetch(`https://api.dexscreener.com/latest/dex/tokens/${CFG.ca}`);
      const data = await res.json();
      const pair = data?.pairs?.[0];
      if (!pair) {
        badge.textContent = "Indexing...";
        return;
      }
      document.getElementById("stat-price").textContent = fmtUsd(Number(pair.priceUsd));
      document.getElementById("stat-mcap").textContent = fmtUsd(Number(pair.marketCap || pair.fdv));
      document.getElementById("stat-vol").textContent = fmtUsd(Number(pair.volume?.h24));
      document.getElementById("stat-liq").textContent = fmtUsd(Number(pair.liquidity?.usd));
      badge.textContent = "LIVE · BSC";
      badge.classList.add("live");
    } catch {
      badge.textContent = "DEX Ready";
    }
  }

  // ==================== 2-ROW AUTO-SCROLLING MARQUEE + LIGHTBOX ====================
  const row1El = document.getElementById("marquee-row-1");
  const row2El = document.getElementById("marquee-row-2");

  function createCard(item, idx) {
    const fig = document.createElement("figure");
    fig.className = "marquee-card";
    fig.innerHTML = `
      <img src="${item.src}" alt="${item.en}" loading="lazy" />
      <figcaption>
        <span class="marquee-num">${item.num}</span>
        <span>${currentLang === "zh" ? item.zh : item.en}</span>
      </figcaption>
    `;
    fig.addEventListener("click", () => openLightbox(idx));
    return fig;
  }

  function buildMarquee() {
    if (!row1El || !row2El) return;
    row1El.innerHTML = "";
    row2El.innerHTML = "";
    const r1 = GALLERY_ITEMS.slice(0, 5);
    const r2 = GALLERY_ITEMS.slice(5, 10);

    // Duplicate each row twice for seamless infinite loop
    [...r1, ...r1].forEach((item, i) => row1El.appendChild(createCard(item, i % 5)));
    [...r2, ...r2].forEach((item, i) => row2El.appendChild(createCard(item, 5 + (i % 5))));
  }

  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  const lbCap = document.getElementById("lb-caption");
  const lbDl = document.getElementById("lb-download");
  let lbIdx = 0;

  function openLightbox(idx) {
    lbIdx = (idx + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    const item = GALLERY_ITEMS[lbIdx];
    lbImg.src = item.src;
    lbImg.alt = item.en;
    lbCap.textContent = `${item.num} · ${currentLang === "zh" ? item.zh : item.en}`;
    lbDl.href = item.src;
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
  }
  function closeLightbox() {
    lb.classList.remove("open");
    lb.setAttribute("aria-hidden", "true");
  }
  document.getElementById("lb-close").addEventListener("click", closeLightbox);
  document.getElementById("lb-prev").addEventListener("click", () => openLightbox(lbIdx - 1));
  document.getElementById("lb-next").addEventListener("click", () => openLightbox(lbIdx + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLightbox(); });
  window.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") openLightbox(lbIdx - 1);
    if (e.key === "ArrowRight") openLightbox(lbIdx + 1);
  });

  // ==================== ARCTIC OATH POSTER STUDIO ====================
  const oathCanvas = document.getElementById("oath-canvas");
  const octx = oathCanvas.getContext("2d");
  const oathNameInput = document.getElementById("oath-name");
  const oathMottoSelect = document.getElementById("oath-motto");
  let oathTheme = "gold";

  const logoImg = new Image();
  logoImg.src = "./logo.png";
  logoImg.onload = () => drawOathCard();

  const THEMES = {
    gold: { bg1: "#181304", bg2: "#06070a", primary: "#F0B90B", secondary: "#FCD535", halo: "rgba(41,227,255,0.45)" },
    cyan: { bg1: "#061b2a", bg2: "#05070c", primary: "#29E3FF", secondary: "#FCD535", halo: "rgba(41,227,255,0.55)" },
    aurora: { bg1: "#150e26", bg2: "#07080d", primary: "#FCD535", secondary: "#29E3FF", halo: "rgba(240,185,11,0.45)" }
  };

  function wrapCanvasText(c, text, x, y, maxWidth, lineHeight) {
    const words = text.split(" ");
    let line = "";
    let cy = y;
    for (let i = 0; i < words.length; i++) {
      const test = line + words[i] + " ";
      if (c.measureText(test).width > maxWidth && i > 0) {
        c.fillText(line.trim(), x, cy);
        line = words[i] + " ";
        cy += lineHeight;
      } else {
        line = test;
      }
    }
    c.fillText(line.trim(), x, cy);
  }

  function drawOathCard() {
    const W = oathCanvas.width;
    const H = oathCanvas.height;
    const t = THEMES[oathTheme] || THEMES.gold;

    // Obsidian + Gold radial background
    const bg = octx.createRadialGradient(W / 2, H * 0.34, 40, W / 2, H / 2, H * 0.78);
    bg.addColorStop(0, t.bg1);
    bg.addColorStop(1, t.bg2);
    octx.fillStyle = bg;
    octx.fillRect(0, 0, W, H);

    // Subtle diagonal gold rays
    octx.save();
    octx.fillStyle = "rgba(240, 185, 11, 0.045)";
    octx.beginPath();
    octx.moveTo(0, 0); octx.lineTo(W * 0.45, 0); octx.lineTo(W * 0.15, H); octx.lineTo(0, H);
    octx.closePath();
    octx.fill();
    octx.restore();

    // Outer & inner metallic gold frames
    octx.strokeStyle = t.primary;
    octx.lineWidth = 4;
    octx.strokeRect(32, 32, W - 64, H - 64);
    octx.strokeStyle = "rgba(252, 213, 53, 0.35)";
    octx.lineWidth = 1.5;
    octx.strokeRect(46, 46, W - 92, H - 92);

    // Top Header
    octx.textAlign = "center";
    octx.fillStyle = t.secondary;
    octx.font = '700 22px "Space Mono", monospace';
    octx.fillText("78°13'N · SVALBARD ARCTIC OATH", W / 2, 108);

    octx.fillStyle = "#ffffff";
    octx.font = '800 46px "Cinzel", serif';
    octx.fillText("THE LAST POLAR BEAR", W / 2, 168);

    // Cyan aura + Gold ring behind Grinch
    const cx = W / 2, cy = 440, r = 190;
    const aura = octx.createRadialGradient(cx, cy, r * 0.5, cx, cy, r * 1.45);
    aura.addColorStop(0, t.halo);
    aura.addColorStop(1, "rgba(0,0,0,0)");
    octx.fillStyle = aura;
    octx.beginPath();
    octx.arc(cx, cy, r * 1.45, 0, Math.PI * 2);
    octx.fill();

    // Bear portrait
    if (logoImg.complete && logoImg.naturalWidth > 0) {
      octx.save();
      octx.beginPath();
      octx.arc(cx, cy, r, 0, Math.PI * 2);
      octx.clip();
      octx.drawImage(logoImg, cx - r, cy - r, r * 2, r * 2);
      octx.restore();
    }
    octx.strokeStyle = t.primary;
    octx.lineWidth = 6;
    octx.beginPath();
    octx.arc(cx, cy, r + 3, 0, Math.PI * 2);
    octx.stroke();

    // Callsign
    const handle = (oathNameInput.value || "@ArcticWalker").trim();
    octx.fillStyle = t.secondary;
    octx.font = '700 40px "Space Mono", monospace';
    octx.fillText(handle, W / 2, 725);

    // Gold divider
    octx.strokeStyle = t.primary;
    octx.lineWidth = 2;
    octx.beginPath();
    octx.moveTo(W / 2 - 180, 765);
    octx.lineTo(W / 2 + 180, 765);
    octx.stroke();

    // Motto
    const motto = oathMottoSelect.options[oathMottoSelect.selectedIndex].text;
    octx.fillStyle = "#f9f6ec";
    octx.font = '700 36px "Cinzel", serif';
    wrapCanvasText(octx, `"${motto}"`, W / 2, 835, W - 170, 52);

    // Footer seal
    octx.fillStyle = t.primary;
    octx.font = '700 24px "Space Mono", monospace';
    octx.fillText("$Grinch · @grinchbearbnb", W / 2, H - 108);
    octx.fillStyle = "rgba(255,255,255,0.6)";
    octx.font = '400 18px "Space Mono", monospace';
    octx.fillText("LITERALLY NEW NIETZSCHEAN", W / 2, H - 72);
  }

  oathNameInput.addEventListener("input", drawOathCard);
  oathMottoSelect.addEventListener("change", drawOathCard);
  document.querySelectorAll(".theme-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".theme-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      oathTheme = btn.dataset.theme;
      drawOathCard();
    });
  });

  document.getElementById("oath-download").addEventListener("click", () => {
    const a = document.createElement("a");
    a.download = `grinch-oath-${(oathNameInput.value || "walker").replace(/[^a-z0-9]/gi, "")}.png`;
    a.href = oathCanvas.toDataURL("image/png");
    a.click();
    showToast(currentLang === "zh" ? "极地誓言海报已下载！" : "Arctic Oath PNG downloaded!");
  });

  document.getElementById("oath-share-x").addEventListener("click", () => {
    const motto = oathMottoSelect.options[oathMottoSelect.selectedIndex].text;
    const text = encodeURIComponent(
      `"${motto}"\n\nWalking into the blizzard with eyes peacefully closed. Literally new Nietzschean. ❄️🐻‍❄️\n\n$Grinch — @grinchbearbnb\nhttps://x.com/grinchbearbnb`
    );
    window.open(`https://x.com/intent/tweet?text=${text}`, "_blank", "noopener,noreferrer");
  });

  // ==================== AMBIENT GOLD AURORA + SPARKS CANVAS ====================
  const bgCanvas = document.getElementById("arctic-canvas");
  const ctx = bgCanvas.getContext("2d");
  let w, h;
  const flakes = [];

  function resizeBg() {
    w = bgCanvas.width = window.innerWidth;
    h = bgCanvas.height = window.innerHeight;
  }
  resizeBg();
  window.addEventListener("resize", resizeBg);

  for (let i = 0; i < 80; i++) {
    flakes.push({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 2.1 + 0.6,
      vx: (Math.random() - 0.5) * 0.4,
      vy: Math.random() * 0.65 + 0.2,
      cyan: i % 5 === 0,
      alpha: Math.random() * 0.55 + 0.2
    });
  }

  let tTick = 0;
  function animateArctic() {
    tTick += 0.008;
    ctx.clearRect(0, 0, w, h);

    const aur = ctx.createLinearGradient(0, 0, w, h * 0.45);
    aur.addColorStop(0, "rgba(240, 185, 11, 0)");
    aur.addColorStop(0.35 + Math.sin(tTick) * 0.08, "rgba(240, 185, 11, 0.075)");
    aur.addColorStop(0.68, "rgba(252, 213, 53, 0.05)");
    aur.addColorStop(1, "rgba(41, 227, 255, 0)");
    ctx.fillStyle = aur;
    ctx.fillRect(0, 0, w, h * 0.52);

    for (const f of flakes) {
      f.x += f.vx + Math.sin(tTick + f.y * 0.01) * 0.25;
      f.y += f.vy;
      if (f.y > h) { f.y = -4; f.x = Math.random() * w; }
      if (f.x > w) f.x = 0;
      if (f.x < 0) f.x = w;

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = f.cyan
        ? `rgba(41, 227, 255, ${f.alpha * 0.75})`
        : `rgba(252, 213, 53, ${f.alpha})`;
      ctx.fill();
    }
    requestAnimationFrame(animateArctic);
  }
  animateArctic();

  // ==================== INTERACTIVE ADDITIVE GOLD/CYAN CURSOR CANVAS ====================
  const isTouch = window.matchMedia("(pointer: coarse)").matches;
  const cursorCanvas = document.getElementById("cursor-canvas");
  if (!isTouch && cursorCanvas) {
    const cctx = cursorCanvas.getContext("2d");
    let cw, ch;
    const resizeCursor = () => {
      cw = cursorCanvas.width = window.innerWidth;
      ch = cursorCanvas.height = window.innerHeight;
    };
    resizeCursor();
    window.addEventListener("resize", resizeCursor);

    const mouse = { x: -200, y: -200, tx: -200, ty: -200, active: false };
    const sparks = [];
    const ripples = [];

    window.addEventListener("mousemove", (e) => {
      mouse.tx = e.clientX;
      mouse.ty = e.clientY;
      mouse.active = true;
      if (Math.random() < 0.55) {
        sparks.push({
          x: e.clientX + (Math.random() - 0.5) * 10,
          y: e.clientY + (Math.random() - 0.5) * 10,
          vx: (Math.random() - 0.5) * 1.1,
          vy: (Math.random() - 0.5) * 1.1 - 0.35,
          life: 1,
          r: Math.random() * 2.2 + 0.8,
          cyan: Math.random() < 0.25
        });
      }
    });

    window.addEventListener("click", (e) => {
      ripples.push({ x: e.clientX, y: e.clientY, r: 8, life: 1 });
    });

    function animateCursor() {
      cctx.clearRect(0, 0, cw, ch);
      if (mouse.active) {
        mouse.x += (mouse.tx - mouse.x) * 0.22;
        mouse.y += (mouse.ty - mouse.y) * 0.22;

        // Soft golden ambient halo
        const glow = cctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 54);
        glow.addColorStop(0, "rgba(252, 213, 53, 0.22)");
        glow.addColorStop(0.5, "rgba(240, 185, 11, 0.08)");
        glow.addColorStop(1, "rgba(0, 0, 0, 0)");
        cctx.fillStyle = glow;
        cctx.beginPath();
        cctx.arc(mouse.x, mouse.y, 54, 0, Math.PI * 2);
        cctx.fill();

        // Crisp thin gold ring
        cctx.strokeStyle = "rgba(252, 213, 53, 0.45)";
        cctx.lineWidth = 1.2;
        cctx.beginPath();
        cctx.arc(mouse.x, mouse.y, 16, 0, Math.PI * 2);
        cctx.stroke();
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.life -= 0.03;
        if (s.life <= 0) { sparks.splice(i, 1); continue; }
        cctx.beginPath();
        cctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        cctx.fillStyle = s.cyan
          ? `rgba(41, 227, 255, ${s.life * 0.8})`
          : `rgba(252, 213, 53, ${s.life * 0.85})`;
        cctx.fill();
      }

      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 3.2;
        rp.life -= 0.035;
        if (rp.life <= 0) { ripples.splice(i, 1); continue; }
        cctx.strokeStyle = `rgba(252, 213, 53, ${rp.life * 0.65})`;
        cctx.lineWidth = 1.6;
        cctx.beginPath();
        cctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        cctx.stroke();
      }
      requestAnimationFrame(animateCursor);
    }
    animateCursor();
  }


  // ==================== v3: 3D ORBITAL RING GALLERY CAROUSEL ====================
  const c3dStage = document.getElementById("carousel-3d-stage");
  const c3dRing = document.getElementById("carousel-3d-ring");
  let c3dAngle = 0;
  let c3dTargetAngle = 0;
  let c3dAutoSpeed = 0.22;
  let c3dPaused = false;
  let c3dDragging = false;
  let c3dDragMoved = false;
  let c3dStartX = 0;
  let c3dStartAngle = 0;

  function getCarouselRadius() {
    return window.innerWidth <= 640 ? 255 : (window.innerWidth <= 1024 ? 360 : 455);
  }

  function build3DCarousel() {
    if (!c3dRing) return;
    c3dRing.innerHTML = "";
    const count = GALLERY_ITEMS.length;
    const step = 360 / count;
    const radius = getCarouselRadius();

    GALLERY_ITEMS.forEach((item, idx) => {
      const panel = document.createElement("div");
      panel.className = "c3d-panel";
      panel.style.transform = `rotateY(${idx * step}deg) translateZ(${radius}px)`;
      panel.innerHTML = `
        <img src="${item.src}" alt="${item.en}" loading="eager" />
        <div class="c3d-cap">
          <span class="c3d-num">${item.num}</span>
          <span>${currentLang === "zh" ? item.zh : item.en}</span>
        </div>
      `;
      panel.addEventListener("click", () => {
        if (!c3dDragMoved) openLightbox(idx);
      });
      c3dRing.appendChild(panel);
    });
  }

  if (c3dStage && c3dRing) {
    build3DCarousel();
    window.addEventListener("resize", build3DCarousel);

    c3dStage.addEventListener("mouseenter", () => { c3dPaused = true; });
    c3dStage.addEventListener("mouseleave", () => { c3dPaused = false; c3dDragging = false; });

    const onDown = (clientX) => {
      c3dDragging = true;
      c3dDragMoved = false;
      c3dStartX = clientX;
      c3dStartAngle = c3dTargetAngle;
    };
    const onMove = (clientX) => {
      if (!c3dDragging) return;
      const dx = clientX - c3dStartX;
      if (Math.abs(dx) > 6) c3dDragMoved = true;
      c3dTargetAngle = c3dStartAngle + dx * 0.35;
    };
    const onUp = () => { c3dDragging = false; };

    c3dStage.addEventListener("mousedown", (e) => onDown(e.clientX));
    window.addEventListener("mousemove", (e) => onMove(e.clientX));
    window.addEventListener("mouseup", onUp);

    c3dStage.addEventListener("touchstart", (e) => onDown(e.touches[0].clientX), { passive: true });
    c3dStage.addEventListener("touchmove", (e) => onMove(e.touches[0].clientX), { passive: true });
    c3dStage.addEventListener("touchend", onUp);

    const prevBtn = document.getElementById("c3d-prev");
    const nextBtn = document.getElementById("c3d-next");
    if (prevBtn) prevBtn.addEventListener("click", () => { c3dTargetAngle += 36; });
    if (nextBtn) nextBtn.addEventListener("click", () => { c3dTargetAngle -= 36; });

    function animate3DCarousel() {
      if (!c3dPaused && !c3dDragging) {
        c3dTargetAngle -= c3dAutoSpeed;
      }
      c3dAngle += (c3dTargetAngle - c3dAngle) * 0.1;
      c3dRing.style.transform = `rotateX(-4deg) rotateY(${c3dAngle}deg)`;
      requestAnimationFrame(animate3DCarousel);
    }
    animate3DCarousel();
  }

  // ==================== v3: 3D PERSPECTIVE TILT + GOLD GLARE CARDS ====================
  if (!window.matchMedia("(pointer: coarse)").matches) {
    document.querySelectorAll(".tilt-3d").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rotY = (px - 0.5) * 9;
        const rotX = (0.5 - py) * 7;
        card.style.transform = `perspective(1100px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateZ(4px)`;
        card.style.setProperty("--glare-x", `${(px * 100).toFixed(1)}%`);
        card.style.setProperty("--glare-y", `${(py * 100).toFixed(1)}%`);
        card.style.setProperty("--glare-o", "1");
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
        card.style.setProperty("--glare-o", "0");
      });
    });
  }

  // ==================== v3: REAL-TIME THREE.JS WEBGL 3D STAGE ====================
  let threeInited = false;
  function initThreeJS() {
    if (threeInited || !window.THREE) return;
    threeInited = true;
    const THREE = window.THREE;

    // --- A) Full-Viewport Ambient 3D Space (#webgl-bg) ---
    const bgEl = document.getElementById("webgl-bg");
    if (bgEl) {
      try {
        const renderer = new THREE.WebGLRenderer({ canvas: bgEl, alpha: true, antialias: true, powerPreference: "high-performance" });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(window.innerWidth, window.innerHeight);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(54, window.innerWidth / window.innerHeight, 0.1, 200);
        camera.position.set(0, 0, 28);

        // Lighting: warm gold key + electric cyan rim
        scene.add(new THREE.AmbientLight(0xfff1cc, 0.65));
        const goldLight = new THREE.DirectionalLight(0xfcd535, 2.4);
        goldLight.position.set(12, 16, 18);
        scene.add(goldLight);
        const cyanLight = new THREE.PointLight(0x29e3ff, 2.2, 65);
        cyanLight.position.set(-14, -8, 12);
        scene.add(cyanLight);
        const goldPoint = new THREE.PointLight(0xf0b90b, 2.0, 65);
        goldPoint.position.set(14, 6, 10);
        scene.add(goldPoint);

        // 560 3D floating gold & cyan star particles
        const pCount = 560;
        const pPos = new Float32Array(pCount * 3);
        const pCol = new Float32Array(pCount * 3);
        const cGold1 = new THREE.Color(0xfcd535);
        const cGold2 = new THREE.Color(0xf0b90b);
        const cCyan = new THREE.Color(0x29e3ff);

        for (let i = 0; i < pCount; i++) {
          pPos[i * 3] = (Math.random() - 0.5) * 68;
          pPos[i * 3 + 1] = (Math.random() - 0.5) * 52;
          pPos[i * 3 + 2] = (Math.random() - 0.5) * 44 - 4;
          const col = i % 4 === 0 ? cCyan : (i % 2 === 0 ? cGold1 : cGold2);
          pCol[i * 3] = col.r;
          pCol[i * 3 + 1] = col.g;
          pCol[i * 3 + 2] = col.b;
        }
        const pGeo = new THREE.BufferGeometry();
        pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
        pGeo.setAttribute("color", new THREE.BufferAttribute(pCol, 3));
        const pMat = new THREE.PointsMaterial({ size: 0.22, vertexColors: true, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending });
        const points = new THREE.Points(pGeo, pMat);
        scene.add(points);

        // 14 Faceted 3D Metallic Gold & Glowing Cyan Crystals
        const crystals = [];
        const goldMat = new THREE.MeshStandardMaterial({
          color: 0xf0b90b,
          emissive: 0x3b2700,
          metalness: 0.9,
          roughness: 0.18,
          flatShading: true
        });
        const cyanMat = new THREE.MeshStandardMaterial({
          color: 0x29e3ff,
          emissive: 0x093b4a,
          metalness: 0.45,
          roughness: 0.15,
          transparent: true,
          opacity: 0.78,
          flatShading: true
        });
        const wireGold = new THREE.MeshBasicMaterial({ color: 0xffe680, wireframe: true, transparent: true, opacity: 0.35 });
        const wireCyan = new THREE.MeshBasicMaterial({ color: 0x9bf3ff, wireframe: true, transparent: true, opacity: 0.4 });

        for (let i = 0; i < 14; i++) {
          const isCyan = i % 3 === 0;
          const size = 0.75 + Math.random() * 1.15;
          const geo = i % 2 === 0 ? new THREE.OctahedronGeometry(size, 0) : new THREE.IcosahedronGeometry(size, 0);
          const mesh = new THREE.Mesh(geo, isCyan ? cyanMat : goldMat);
          const wire = new THREE.Mesh(geo, isCyan ? wireCyan : wireGold);
          wire.scale.setScalar(1.06);
          mesh.add(wire);

          // Distribute toward left/right framing corridors so center copy stays crisp
          const side = i % 2 === 0 ? -1 : 1;
          mesh.position.set(
            side * (9 + Math.random() * 15),
            (Math.random() - 0.5) * 28,
            (Math.random() - 0.5) * 26 - 6
          );
          mesh.rotation.set(Math.random() * 3, Math.random() * 3, 0);
          scene.add(mesh);
          crystals.push({
            mesh,
            rx: (Math.random() - 0.5) * 0.012,
            ry: (Math.random() - 0.5) * 0.015,
            baseY: mesh.position.y,
            phase: Math.random() * Math.PI * 2
          });
        }

        let targetMouseX = 0, targetMouseY = 0;
        window.addEventListener("mousemove", (e) => {
          targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
          targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
        });

        window.addEventListener("resize", () => {
          camera.aspect = window.innerWidth / window.innerHeight;
          camera.updateProjectionMatrix();
          renderer.setSize(window.innerWidth, window.innerHeight);
        });

        let tick = 0;
        function animateBg3D() {
          tick += 0.008;
          const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
          const scrollPct = Math.min(1, window.scrollY / maxScroll);

          // Scroll-driven 3D camera glide + mouse parallax
          const targetZ = 28 - scrollPct * 16;
          const targetX = targetMouseX * 2.2;
          const targetY = -targetMouseY * 1.4 - scrollPct * 2.5;
          camera.position.z += (targetZ - camera.position.z) * 0.06;
          camera.position.x += (targetX - camera.position.x) * 0.05;
          camera.position.y += (targetY - camera.position.y) * 0.05;
          camera.lookAt(0, -scrollPct * 2.0, -6);

          points.rotation.y = tick * 0.14;
          points.rotation.x = Math.sin(tick * 0.3) * 0.06;

          for (const c of crystals) {
            c.mesh.rotation.x += c.rx;
            c.mesh.rotation.y += c.ry;
            c.mesh.position.y = c.baseY + Math.sin(tick * 1.4 + c.phase) * 0.9;
          }

          renderer.render(scene, camera);
          requestAnimationFrame(animateBg3D);
        }
        animateBg3D();
      } catch (e) {
        console.warn("WebGL BG fallback:", e);
      }
    }

    // --- B) Interactive Sculpted 3D Polar Bear ("Grinch") Character (#hero-3d-canvas) ---
    const heroCanvas = document.getElementById("hero-3d-canvas");
    const heroStage = document.getElementById("hero-3d-stage");
    const heroSection = document.getElementById("hero");
    if (heroCanvas && heroStage) {
      try {
        const w = heroStage.clientWidth || 440;
        const h = heroStage.clientHeight || 450;
        const hRenderer = new THREE.WebGLRenderer({ canvas: heroCanvas, alpha: true, antialias: true, powerPreference: "high-performance" });
        hRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        hRenderer.setSize(w, h, false);
        if ("outputColorSpace" in hRenderer && THREE.SRGBColorSpace) {
          hRenderer.outputColorSpace = THREE.SRGBColorSpace;
        }
        if ("toneMapping" in hRenderer && THREE.ACESFilmicToneMapping) {
          hRenderer.toneMapping = THREE.ACESFilmicToneMapping;
          hRenderer.toneMappingExposure = 1.08;
        }

        const hScene = new THREE.Scene();
        const hCam = new THREE.PerspectiveCamera(35, w / h, 0.1, 100);

        // Studio Arctic + BNB-Gold Lighting (rich 3D volume, never flat white)
        const hemiLight = new THREE.HemisphereLight(0xdcf2ff, 0x16263d, 0.92);
        hScene.add(hemiLight);

        const keyGoldLight = new THREE.DirectionalLight(0xffe184, 2.35);
        keyGoldLight.position.set(5.5, 7.2, 6.2);
        hScene.add(keyGoldLight);

        const rimCyanLight = new THREE.DirectionalLight(0x29e3ff, 3.1);
        rimCyanLight.position.set(-6.2, 4.2, -3.5);
        hScene.add(rimCyanLight);
        const glacierGlow = new THREE.PointLight(0x29e3ff, 2.6, 12);
        glacierGlow.position.set(0, -1.2, 1.4);
        hScene.add(glacierGlow);

        const fillSoft = new THREE.DirectionalLight(0xbcdfff, 0.65);
        fillSoft.position.set(-3.5, 2.0, 5.5);
        hScene.add(fillSoft);

        const bounceGold = new THREE.PointLight(0xf0b90b, 2.1, 16);
        bounceGold.position.set(2.4, -0.35, 3.2);
        hScene.add(bounceGold);

        const roarFlashLight = new THREE.PointLight(0xfcd535, 0, 14);
        roarFlashLight.position.set(0, 1.8, 1.6);
        hScene.add(roarFlashLight);

        // Shared Premium Materials
        const furMat = new THREE.MeshPhysicalMaterial({
          color: 0xf4f7fb,
          roughness: 0.72,
          metalness: 0.02,
          sheen: 0.68,
          sheenColor: new THREE.Color(0xcceeff),
          sheenRoughness: 0.56
        });
        const furRuffMat = new THREE.MeshPhysicalMaterial({
          color: 0xf8fbff,
          roughness: 0.76,
          metalness: 0.01,
          sheen: 0.75,
          sheenColor: new THREE.Color(0xdcf4ff),
          sheenRoughness: 0.52
        });
        const innerEarMat = new THREE.MeshStandardMaterial({
          color: 0xdcc5b4,
          roughness: 0.82,
          metalness: 0.02
        });
        const obsidianMat = new THREE.MeshPhysicalMaterial({
          color: 0x0b0e15,
          roughness: 0.14,
          metalness: 0.15,
          clearcoat: 1.0,
          clearcoatRoughness: 0.1
        });
        const pawPadMat = new THREE.MeshStandardMaterial({
          color: 0x1a1f2b,
          roughness: 0.65,
          metalness: 0.08
        });
        const clawMat = new THREE.MeshStandardMaterial({
          color: 0x2a2620,
          emissive: 0x2b1d00,
          metalness: 0.65,
          roughness: 0.25
        });
        const bnbGoldMat = new THREE.MeshStandardMaterial({
          color: 0xf0b90b,
          emissive: 0x4a2f00,
          emissiveIntensity: 0.55,
          metalness: 0.94,
          roughness: 0.16
        });
        const bnbGoldBrightMat = new THREE.MeshStandardMaterial({
          color: 0xfcd535,
          emissive: 0xf0b90b,
          emissiveIntensity: 0.65,
          metalness: 0.92,
          roughness: 0.14
        });
        const cyanGemMat = new THREE.MeshPhysicalMaterial({
          color: 0x5ff0ff,
          emissive: 0x29e3ff,
          emissiveIntensity: 1.15,
          roughness: 0.1,
          metalness: 0.1,
          clearcoat: 1.0
        });
        const eyeBaseMat = new THREE.MeshPhysicalMaterial({
          color: 0x090b10,
          emissive: 0xf0b90b,
          emissiveIntensity: 0.08,
          roughness: 0.06,
          metalness: 0.1,
          clearcoat: 1.0
        });
        const eyeGlowRingMat = new THREE.MeshBasicMaterial({
          color: 0xfcd535,
          transparent: true,
          opacity: 0.25
        });
        const mouthInnerMat = new THREE.MeshStandardMaterial({
          color: 0x3a1019,
          roughness: 0.65
        });
        const tongueMat = new THREE.MeshStandardMaterial({
          color: 0xb84a5e,
          roughness: 0.45
        });
        const fangMat = new THREE.MeshStandardMaterial({
          color: 0xfffdf5,
          roughness: 0.18,
          metalness: 0.05
        });

        // Master Floating Pedestal + Character Root
        const pedestalGroup = new THREE.Group();
        hScene.add(pedestalGroup);

        // ==================== 1. SVALBARD ICE-FLOE & BNB-GOLD RUNE PEDESTAL ====================
        const floeGroup = new THREE.Group();
        pedestalGroup.add(floeGroup);

        // Top sculpted snowy ice floe surface (y = 0 is the standing ground!)
        const snowCapGeo = new THREE.CylinderGeometry(1.78, 1.96, 0.26, 48, 2);
        const sPos = snowCapGeo.attributes.position;
        for (let i = 0; i < sPos.count; i++) {
          const x = sPos.getX(i);
          const y = sPos.getY(i);
          const z = sPos.getZ(i);
          const r = Math.hypot(x, z);
          if (r > 0.35) {
            const ang = Math.atan2(z, x);
            const wave = 1 + 0.065 * Math.sin(ang * 5 + 0.6) + 0.04 * Math.cos(ang * 3 - 0.8);
            sPos.setX(i, x * wave);
            sPos.setZ(i, z * wave);
            if (y < 0) sPos.setY(i, y - 0.04 * Math.abs(Math.sin(ang * 4)));
          }
        }
        snowCapGeo.computeVertexNormals();
        const snowCapMat = new THREE.MeshPhysicalMaterial({
          color: 0xeaf4ff,
          roughness: 0.78,
          metalness: 0.02,
          sheen: 0.55,
          sheenColor: new THREE.Color(0x9beeff)
        });
        const snowCap = new THREE.Mesh(snowCapGeo, snowCapMat);
        snowCap.position.y = -0.13;
        floeGroup.add(snowCap);

        // Subtle snowy mound rim detail
        const snowTrimGeo = new THREE.TorusGeometry(1.74, 0.085, 12, 48);
        snowTrimGeo.rotateX(Math.PI / 2);
        const snowTrim = new THREE.Mesh(snowTrimGeo, snowCapMat);
        snowTrim.position.y = -0.05;
        snowTrim.scale.set(1.02, 0.65, 1.02);
        floeGroup.add(snowTrim);

        // Faceted under-glacier crystal iceberg prism
        const glacierGeo = new THREE.ConeGeometry(1.86, 1.38, 12, 3);
        glacierGeo.rotateX(Math.PI);
        const gPos = glacierGeo.attributes.position;
        for (let i = 0; i < gPos.count; i++) {
          const x = gPos.getX(i);
          const y = gPos.getY(i);
          const z = gPos.getZ(i);
          const ang = Math.atan2(z, x);
          const jag = 1 + 0.11 * Math.sin(ang * 5 + y * 2.2) + 0.07 * Math.cos(ang * 7);
          gPos.setX(i, x * jag);
          gPos.setZ(i, z * jag);
        }
        glacierGeo.computeVertexNormals();
        const glacierMat = new THREE.MeshPhysicalMaterial({
          color: 0x16557a,
          emissive: 0x0a2e47,
          emissiveIntensity: 0.65,
          roughness: 0.2,
          metalness: 0.15,
          clearcoat: 0.9,
          flatShading: true
        });
        const glacierBase = new THREE.Mesh(glacierGeo, glacierMat);
        glacierBase.position.y = -0.92;
        floeGroup.add(glacierBase);

        // Floating small glacier crystal shards around floe
        const shardMeshes = [];
        const shardGeo = new THREE.OctahedronGeometry(0.16, 0);
        for (let i = 0; i < 5; i++) {
          const sh = new THREE.Mesh(shardGeo, i % 2 === 0 ? glacierMat : cyanGemMat);
          const a = (i / 5) * Math.PI * 2 + 0.4;
          const rad = 2.02 + (i % 2) * 0.22;
          sh.position.set(Math.cos(a) * rad, -0.45 - (i % 3) * 0.18, Math.sin(a) * rad);
          sh.scale.set(0.75, 1.35, 0.75);
          floeGroup.add(sh);
          shardMeshes.push({ mesh: sh, baseY: sh.position.y, phase: i * 1.3 });
        }

        // Glowing BNB-Gold Rune Ring encircling the pedestal
        const runeRingGroup = new THREE.Group();
        runeRingGroup.position.y = -0.14;
        floeGroup.add(runeRingGroup);

        const mainGoldRing = new THREE.Mesh(
          new THREE.TorusGeometry(2.18, 0.044, 16, 84),
          bnbGoldBrightMat
        );
        mainGoldRing.rotation.x = Math.PI / 2;
        runeRingGroup.add(mainGoldRing);

        const innerGoldRing = new THREE.Mesh(
          new THREE.TorusGeometry(2.04, 0.016, 12, 84),
          bnbGoldMat
        );
        innerGoldRing.rotation.x = Math.PI / 2;
        runeRingGroup.add(innerGoldRing);

        const runeGemGeo = new THREE.OctahedronGeometry(0.072, 0);
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2;
          const gem = new THREE.Mesh(runeGemGeo, i % 2 === 0 ? bnbGoldBrightMat : cyanGemMat);
          gem.position.set(Math.cos(a) * 2.18, 0, Math.sin(a) * 2.18);
          gem.scale.set(0.9, 1.35, 0.9);
          runeRingGroup.add(gem);
        }

        // Expanding Golden Shockwave Ring (for Roar!)
        const shockwaveMat = new THREE.MeshBasicMaterial({
          color: 0xfcd535,
          transparent: true,
          opacity: 0,
          side: THREE.DoubleSide
        });
        const shockwaveRing = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.06, 14, 64), shockwaveMat);
        shockwaveRing.rotation.x = Math.PI / 2;
        shockwaveRing.position.y = 0.06;
        pedestalGroup.add(shockwaveRing);

        const shockwaveCyanMat = new THREE.MeshBasicMaterial({
          color: 0x29e3ff,
          transparent: true,
          opacity: 0,
          side: THREE.DoubleSide
        });
        const shockwaveRing2 = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.035, 12, 64), shockwaveCyanMat);
        shockwaveRing2.rotation.x = Math.PI / 2;
        shockwaveRing2.position.y = 0.14;
        pedestalGroup.add(shockwaveRing2);

        // ==================== 2. SCULPTED 3D POLAR BEAR ("GRINCH") ====================
        const bearRoot = new THREE.Group();
        pedestalGroup.add(bearRoot);

        function addSculpt(parent, geo, mat, pos, scale, rot) {
          const m = new THREE.Mesh(geo, mat);
          if (pos) m.position.set(pos[0], pos[1], pos[2]);
          if (scale) m.scale.set(scale[0], scale[1], scale[2]);
          if (rot) m.rotation.set(rot[0], rot[1], rot[2]);
          parent.add(m);
          return m;
        }

        // --- Torso Group (pivoted near center-back so bear can rear up on Roar) ---
        const torsoGroup = new THREE.Group();
        torsoGroup.position.set(0, 1.02, -0.08);
        bearRoot.add(torsoGroup);

        // Deep muscular chest / ribcage
        const chestMesh = addSculpt(torsoGroup, new THREE.SphereGeometry(0.66, 36, 28), furMat, [0, 0.04, 0.30], [0.96, 0.94, 1.24]);
        // Classic Polar Bear high shoulder hump
        addSculpt(torsoGroup, new THREE.SphereGeometry(0.55, 32, 24), furRuffMat, [0, 0.21, 0.54], [1.02, 0.86, 0.94]);
        // Fluffy chest / front shoulder ruff
        addSculpt(torsoGroup, new THREE.SphereGeometry(0.46, 28, 22), furRuffMat, [0, -0.04, 0.74], [1.06, 0.92, 0.78]);
        // Lumbar / mid-back bridge
        addSculpt(torsoGroup, new THREE.SphereGeometry(0.60, 32, 24), furMat, [0, 0.06, -0.20], [0.94, 0.90, 1.16]);
        // Powerful rounded hindquarters / haunches
        addSculpt(torsoGroup, new THREE.SphereGeometry(0.64, 36, 28), furMat, [0, 0.10, -0.60], [0.98, 0.97, 1.08]);
        // Smooth underbelly
        addSculpt(torsoGroup, new THREE.SphereGeometry(0.54, 28, 20), furMat, [0, -0.18, 0.02], [0.88, 0.66, 1.48]);

        // Short fluffy polar bear tail
        const tailPivot = new THREE.Group();
        tailPivot.position.set(0, 0.16, -1.20);
        torsoGroup.add(tailPivot);
        addSculpt(tailPivot, new THREE.SphereGeometry(0.16, 20, 16), furRuffMat, [0, -0.02, -0.06], [0.88, 0.86, 1.18], [-0.35, 0, 0]);

        // --- Neck & Heroic BNB-Gold Collar ---
        const neckPivot = new THREE.Group();
        neckPivot.position.set(0, 0.26, 0.82);
        torsoGroup.add(neckPivot);

        // Thick graceful polar bear neck tapering forward
        addSculpt(neckPivot, new THREE.CylinderGeometry(0.33, 0.48, 0.74, 32), furMat, [0, 0.16, 0.22], [1.0, 1.0, 1.0], [0.68, 0, 0]);
        addSculpt(neckPivot, new THREE.SphereGeometry(0.45, 28, 22), furRuffMat, [0, 0.02, 0.05], [1.02, 0.92, 0.95]);
        addSculpt(neckPivot, new THREE.SphereGeometry(0.36, 28, 22), furMat, [0, 0.28, 0.38], [0.98, 0.92, 0.98]);

        // BNB-Gold Collar Torc + Diamond Medallion
        const collarGroup = new THREE.Group();
        collarGroup.position.set(0, 0.12, 0.25);
        collarGroup.rotation.x = 0.68;
        neckPivot.add(collarGroup);

        addSculpt(collarGroup, new THREE.TorusGeometry(0.425, 0.044, 16, 48), bnbGoldMat, [0, 0, 0], [1, 1, 1], [Math.PI / 2, 0, 0]);
        // Gold clasp & hanging BNB Diamond Medallion at front throat
        const medallionGroup = new THREE.Group();
        medallionGroup.position.set(0, -0.08, 0.44);
        medallionGroup.rotation.x = -0.58;
        collarGroup.add(medallionGroup);
        addSculpt(medallionGroup, new THREE.OctahedronGeometry(0.145, 0), bnbGoldBrightMat, [0, -0.10, 0], [0.95, 1.25, 0.42]);
        addSculpt(medallionGroup, new THREE.OctahedronGeometry(0.082, 0), cyanGemMat, [0, -0.10, 0.04], [0.85, 1.1, 0.45]);

        // --- Sculpted Head (Cursor-Tracking Pivot!) ---
        const headPivot = new THREE.Group();
        headPivot.position.set(0, 0.36, 0.48);
        neckPivot.add(headPivot);

        // Cranium / skull
        addSculpt(headPivot, new THREE.SphereGeometry(0.43, 36, 28), furMat, [0, 0.03, 0.04], [0.96, 0.90, 1.14]);
        // Soft seamlessly blended cheek fluff / jowls
        addSculpt(headPivot, new THREE.SphereGeometry(0.26, 24, 20), furMat, [-0.18, -0.06, 0.11], [0.88, 0.76, 0.98]);
        addSculpt(headPivot, new THREE.SphereGeometry(0.26, 24, 20), furMat, [0.18, -0.06, 0.11], [0.88, 0.76, 0.98]);
        // Subtle noble brow arches
        addSculpt(headPivot, new THREE.SphereGeometry(0.12, 20, 16), furMat, [-0.16, 0.19, 0.29], [1.05, 0.52, 0.78], [0.08, 0.18, -0.12]);
        addSculpt(headPivot, new THREE.SphereGeometry(0.12, 20, 16), furMat, [0.16, 0.19, 0.29], [1.05, 0.52, 0.78], [0.08, -0.18, 0.12]);

        // Elongated polar-bear upper snout & muzzle
        addSculpt(headPivot, new THREE.SphereGeometry(0.27, 32, 24), furMat, [0, -0.02, 0.42], [0.86, 0.74, 1.44], [0.13, 0, 0]);
        addSculpt(headPivot, new THREE.SphereGeometry(0.20, 28, 20), furRuffMat, [0, -0.07, 0.63], [0.96, 0.72, 1.06], [0.06, 0, 0]);
        // Dark upper lip line
        addSculpt(headPivot, new THREE.SphereGeometry(0.17, 20, 16), obsidianMat, [0, -0.14, 0.59], [0.92, 0.26, 0.95]);
        // Upper canine fangs (visible when roaring!)
        addSculpt(headPivot, new THREE.ConeGeometry(0.024, 0.085, 10), fangMat, [-0.095, -0.18, 0.66], [1, 1, 1], [Math.PI, 0, 0]);
        addSculpt(headPivot, new THREE.ConeGeometry(0.024, 0.085, 10), fangMat, [0.095, -0.18, 0.66], [1, 1, 1], [Math.PI, 0, 0]);

        // Glossy dark obsidian polar bear nose
        addSculpt(headPivot, new THREE.SphereGeometry(0.096, 24, 20), obsidianMat, [0, -0.01, 0.81], [1.15, 0.80, 0.88]);
        addSculpt(headPivot, new THREE.SphereGeometry(0.026, 12, 10), new THREE.MeshBasicMaterial({ color: 0x020305 }), [-0.045, -0.015, 0.905], [0.85, 1.15, 0.6]);
        addSculpt(headPivot, new THREE.SphereGeometry(0.026, 12, 10), new THREE.MeshBasicMaterial({ color: 0x020305 }), [0.045, -0.015, 0.905], [0.85, 1.15, 0.6]);

        // Articulated Lower Jaw (opens wide during Roar!)
        const jawPivot = new THREE.Group();
        jawPivot.position.set(0, -0.15, 0.26);
        headPivot.add(jawPivot);
        addSculpt(jawPivot, new THREE.SphereGeometry(0.18, 24, 18), furMat, [0, -0.05, 0.26], [0.92, 0.56, 1.44]);
        addSculpt(jawPivot, new THREE.SphereGeometry(0.15, 20, 14), mouthInnerMat, [0, 0.01, 0.25], [0.84, 0.34, 1.3]);
        addSculpt(jawPivot, new THREE.SphereGeometry(0.10, 18, 14), tongueMat, [0, 0.025, 0.30], [0.82, 0.24, 1.18]);
        // Lower canine fangs
        addSculpt(jawPivot, new THREE.ConeGeometry(0.021, 0.072, 10), fangMat, [-0.082, 0.04, 0.42]);
        addSculpt(jawPivot, new THREE.ConeGeometry(0.021, 0.072, 10), fangMat, [0.082, 0.04, 0.42]);

        // Expressive Eyes with Specular Catchlights + Blinking Eyelids + Gold Roar Flare
        const eyelids = [];
        const catchlightMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
        [-1, 1].forEach((side) => {
          const eyeGroup = new THREE.Group();
          eyeGroup.position.set(side * 0.21, 0.115, 0.36);
          headPivot.add(eyeGroup);

          addSculpt(eyeGroup, new THREE.SphereGeometry(0.082, 24, 20), eyeBaseMat, [0, 0, 0]);
          const glowRing = addSculpt(eyeGroup, new THREE.TorusGeometry(0.058, 0.014, 10, 24), eyeGlowRingMat, [0, 0, 0.058]);
          glowRing.lookAt(side * 0.21, 0.115, 1.5);
          // Crisp dual specular catchlights
          addSculpt(eyeGroup, new THREE.SphereGeometry(0.025, 12, 10), catchlightMat, [side * -0.014 + 0.022, 0.028, 0.068]);
          addSculpt(eyeGroup, new THREE.SphereGeometry(0.011, 10, 8), catchlightMat, [-0.018, -0.020, 0.072]);

          // Upper eyelid cap for periodic blinking (open high so full eye shines!)
          const lid = new THREE.Mesh(
            new THREE.SphereGeometry(0.088, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.52),
            furMat
          );
          lid.rotation.x = -1.32; // wide open resting position
          eyeGroup.add(lid);
          eyelids.push(lid);
        });

        // Rounded Fuzzy Ears with Independent Twitch Pivots
        const earPivots = [];
        [-1, 1].forEach((side) => {
          const ep = new THREE.Group();
          ep.position.set(side * 0.29, 0.32, -0.04);
          ep.rotation.set(0.05, side * 0.22, -side * 0.28);
          headPivot.add(ep);
          addSculpt(ep, new THREE.SphereGeometry(0.135, 24, 20), furRuffMat, [0, 0.02, 0], [0.92, 1.02, 0.50]);
          addSculpt(ep, new THREE.SphereGeometry(0.086, 20, 16), innerEarMat, [0, 0.01, 0.036], [0.82, 0.90, 0.34]);
          earPivots.push({ pivot: ep, side, baseZ: -side * 0.28 });
        });

        // BNB-Gold Faceted Arctic Crown
        const crownGroup = new THREE.Group();
        crownGroup.position.set(0, 0.43, 0.05);
        crownGroup.rotation.x = -0.10;
        headPivot.add(crownGroup);

        addSculpt(crownGroup, new THREE.TorusGeometry(0.20, 0.025, 12, 36), bnbGoldBrightMat, [0, 0, 0], [1, 1, 1], [Math.PI / 2, 0, 0]);
        const spikeAngles = [-1.15, -0.58, 0, 0.58, 1.15];
        spikeAngles.forEach((ang, idx) => {
          const isCenter = idx === 2;
          const hSpike = isCenter ? 0.24 : (idx === 1 || idx === 3 ? 0.17 : 0.13);
          const rSpike = isCenter ? 0.052 : 0.040;
          const x = Math.sin(ang) * 0.19;
          const z = Math.cos(ang) * 0.19;
          addSculpt(crownGroup, new THREE.ConeGeometry(rSpike, hSpike, 4), bnbGoldBrightMat, [x, hSpike * 0.48, z], [1, 1, 1], [0.12 * Math.cos(ang), 0, -0.12 * Math.sin(ang)]);
        });
        addSculpt(crownGroup, new THREE.OctahedronGeometry(0.048, 0), cyanGemMat, [0, 0.13, 0.21], [0.85, 1.2, 0.65]);

        // --- 4 Articulated Legs & Broad Polar Bear Paws ---
        function buildLeg(x, y, z, isFront) {
          const hipPivot = new THREE.Group();
          hipPivot.position.set(x, y, z);
          bearRoot.add(hipPivot);

          // Smoothly blended muscular upper shoulder/thigh
          addSculpt(hipPivot, new THREE.SphereGeometry(isFront ? 0.25 : 0.28, 24, 20), furMat, [0, 0.01, isFront ? 0.01 : -0.03], [0.88, 1.10, 1.02]);
          addSculpt(hipPivot, new THREE.CapsuleGeometry(isFront ? 0.195 : 0.21, 0.30, 12, 24), furMat, [0, -0.23, 0]);

          // Articulated Knee Pivot
          const kneePivot = new THREE.Group();
          kneePivot.position.set(0, -0.46, 0);
          hipPivot.add(kneePivot);

          // Lower leg + fluffy ankle cuff
          addSculpt(kneePivot, new THREE.CapsuleGeometry(0.155, 0.26, 12, 22), furMat, [0, -0.18, 0.02]);
          addSculpt(kneePivot, new THREE.SphereGeometry(0.17, 20, 16), furRuffMat, [0, -0.34, 0.04], [1.05, 0.72, 1.08]);

          // Broad rounded snowshoe polar bear paw (bottom cleanly at y = 0.0!)
          const pawGroup = new THREE.Group();
          pawGroup.position.set(0, -0.42, 0.11);
          kneePivot.add(pawGroup);

          addSculpt(pawGroup, new THREE.SphereGeometry(0.205, 24, 18), furRuffMat, [0, 0.01, 0], [1.06, 0.46, 1.32]);
          // Subtle dark paw pad underneath
          addSculpt(pawGroup, new THREE.CylinderGeometry(0.15, 0.16, 0.03, 18), pawPadMat, [0, -0.075, 0.02]);

          // 4 sculpted toes + sleek claws
          [-0.11, -0.038, 0.038, 0.11].forEach((tx, idx) => {
            const tz = 0.20 - Math.abs(idx - 1.5) * 0.022;
            addSculpt(pawGroup, new THREE.SphereGeometry(0.056, 14, 12), furMat, [tx, -0.02, tz], [0.95, 0.72, 1.15]);
            addSculpt(pawGroup, new THREE.ConeGeometry(0.018, 0.085, 8), clawMat, [tx, -0.038, tz + 0.058], [1, 1, 1], [1.28, 0, 0]);
          });

          return { hipPivot, kneePivot, pawGroup, baseY: y };
        }

        const legFL = buildLeg(-0.38, 0.96, 0.60, true);
        const legFR = buildLeg(0.38, 0.96, 0.60, true);
        const legBL = buildLeg(-0.40, 0.98, -0.62, false);
        const legBR = buildLeg(0.40, 0.98, -0.62, false);

        // ==================== 3. AURORA MIST + ROAR SPARK PARTICLES ====================
        const MIST_COUNT = 54;
        const mistPos = new Float32Array(MIST_COUNT * 3);
        const mistCol = new Float32Array(MIST_COUNT * 3);
        const mistData = [];
        const cCyanP = new THREE.Color(0x29e3ff);
        const cGoldP = new THREE.Color(0xfcd535);
        for (let i = 0; i < MIST_COUNT; i++) {
          const ang = Math.random() * Math.PI * 2;
          const rad = 0.8 + Math.random() * 1.45;
          const py = Math.random() * 2.2 - 0.1;
          mistPos[i * 3] = Math.cos(ang) * rad;
          mistPos[i * 3 + 1] = py;
          mistPos[i * 3 + 2] = Math.sin(ang) * rad;
          const col = i % 3 === 0 ? cGoldP : cCyanP;
          mistCol[i * 3] = col.r;
          mistCol[i * 3 + 1] = col.g;
          mistCol[i * 3 + 2] = col.b;
          mistData.push({ ang, rad, speed: 0.004 + Math.random() * 0.008, vy: 0.006 + Math.random() * 0.009 });
        }
        const mistGeo = new THREE.BufferGeometry();
        mistGeo.setAttribute("position", new THREE.BufferAttribute(mistPos, 3));
        mistGeo.setAttribute("color", new THREE.BufferAttribute(mistCol, 3));
        function makeSoftDotTexture() {
          const c = document.createElement("canvas");
          c.width = c.height = 64;
          const g = c.getContext("2d");
          const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
          grad.addColorStop(0, "rgba(255,255,255,1)");
          grad.addColorStop(0.35, "rgba(255,255,255,0.7)");
          grad.addColorStop(1, "rgba(255,255,255,0)");
          g.fillStyle = grad;
          g.fillRect(0, 0, 64, 64);
          return new THREE.CanvasTexture(c);
        }
        const softDotTex = makeSoftDotTexture();
        const mistMat = new THREE.PointsMaterial({
          map: softDotTex,
          size: 0.16,
          vertexColors: true,
          transparent: true,
          opacity: 0.72,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        });
        const mistPoints = new THREE.Points(mistGeo, mistMat);
        pedestalGroup.add(mistPoints);

        // Roar Burst Sparks
        const BURST_COUNT = 44;
        const burstPos = new Float32Array(BURST_COUNT * 3);
        const burstCol = new Float32Array(BURST_COUNT * 3);
        const burstVel = [];
        for (let i = 0; i < BURST_COUNT; i++) {
          const col = i % 3 === 0 ? cCyanP : cGoldP;
          burstCol[i * 3] = col.r;
          burstCol[i * 3 + 1] = col.g;
          burstCol[i * 3 + 2] = col.b;
          burstVel.push({ vx: 0, vy: 0, vz: 0 });
        }
        const burstGeo = new THREE.BufferGeometry();
        burstGeo.setAttribute("position", new THREE.BufferAttribute(burstPos, 3));
        burstGeo.setAttribute("color", new THREE.BufferAttribute(burstCol, 3));
        const burstMat = new THREE.PointsMaterial({
          map: softDotTex,
          size: 0.24,
          vertexColors: true,
          transparent: true,
          opacity: 0,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        });
        const burstPoints = new THREE.Points(burstGeo, burstMat);
        pedestalGroup.add(burstPoints);

        // ==================== 4. INTERACTIVITY & ANIMATION STATE ====================
        const DEFAULT_THETA = 0.54;
        const DEFAULT_PHI = 1.33;
        const CAM_RADIUS = 7.45;
        const CAM_TARGET = new THREE.Vector3(0, 0.56, 0.06);

        let orbitTheta = DEFAULT_THETA;
        let orbitPhi = DEFAULT_PHI;
        let targetTheta = DEFAULT_THETA;
        let targetPhi = DEFAULT_PHI;
        let velTheta = 0;
        let isDragging = false;
        let dragStartX = 0, dragStartY = 0, lastX = 0, lastY = 0, dragDist = 0;

        let cursorTargetX = 0, cursorTargetY = 0;
        let isWalking = false;
        let walkCycle = 0;
        let walkBlend = 0;

        let roarActive = false;
        let roarElapsed = 0;
        const ROAR_DURATION = 1.45;

        let blinkTimer = 2.6;
        let blinkAmount = 0;

        const btnWalk = document.getElementById("btn-bear-walk");
        const btnRoar = document.getElementById("btn-bear-roar");
        const btnReset = document.getElementById("btn-bear-reset");

        function syncLabels() {
          const dict = I18N[currentLang] || I18N.en;
          if (btnWalk) {
            btnWalk.textContent = isWalking ? (dict.bear_idle || "Idle") : (dict.bear_walk || "Walk");
            btnWalk.classList.toggle("active", isWalking);
          }
          if (btnRoar) btnRoar.textContent = dict.bear_roar || "Roar";
          if (btnReset) btnReset.textContent = dict.bear_reset || "Reset 360°";
        }

        function triggerRoar() {
          roarActive = true;
          roarElapsed = 0;
          if (btnRoar) btnRoar.classList.add("roaring");
          for (let i = 0; i < BURST_COUNT; i++) {
            const a = Math.random() * Math.PI * 2;
            const spd = 0.045 + Math.random() * 0.085;
            burstPos[i * 3] = Math.cos(a) * 0.35;
            burstPos[i * 3 + 1] = 0.35 + Math.random() * 1.1;
            burstPos[i * 3 + 2] = Math.sin(a) * 0.35 + 0.3;
            burstVel[i].vx = Math.cos(a) * spd;
            burstVel[i].vy = 0.02 + Math.random() * 0.055;
            burstVel[i].vz = Math.sin(a) * spd;
          }
          burstGeo.attributes.position.needsUpdate = true;
        }

        function setWalk(val) {
          isWalking = !!val;
          syncLabels();
        }

        function resetOrbit() {
          targetTheta = DEFAULT_THETA;
          targetPhi = DEFAULT_PHI;
          velTheta = 0;
        }

        if (btnWalk) btnWalk.addEventListener("click", () => setWalk(!isWalking));
        if (btnRoar) btnRoar.addEventListener("click", () => triggerRoar());
        if (btnReset) btnReset.addEventListener("click", () => resetOrbit());

        // Pointer 360° Drag-to-Orbit + Click-to-Roar
        heroStage.addEventListener("pointerdown", (e) => {
          isDragging = true;
          dragStartX = lastX = e.clientX;
          dragStartY = lastY = e.clientY;
          dragDist = 0;
          velTheta = 0;
          if (heroStage.setPointerCapture) {
            try { heroStage.setPointerCapture(e.pointerId); } catch (_) {}
          }
        });

        window.addEventListener("pointermove", (e) => {
          // Cursor head tracking over hero section
          if (heroSection) {
            const rect = heroSection.getBoundingClientRect();
            if (e.clientY >= rect.top - 100 && e.clientY <= rect.bottom + 100) {
              cursorTargetX = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width - 0.5) * 2));
              cursorTargetY = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height - 0.5) * 2));
            }
          }
          if (!isDragging) return;
          const dx = e.clientX - lastX;
          const dy = e.clientY - lastY;
          lastX = e.clientX;
          lastY = e.clientY;
          dragDist += Math.hypot(dx, dy);
          targetTheta -= dx * 0.011;
          targetPhi = Math.max(0.72, Math.min(1.58, targetPhi - dy * 0.008));
          velTheta = -dx * 0.0038;
        });

        window.addEventListener("pointerup", () => {
          if (!isDragging) return;
          isDragging = false;
          if (dragDist < 7) {
            triggerRoar();
          }
        });

        heroStage.addEventListener("mouseleave", () => {
          cursorTargetX *= 0.4;
          cursorTargetY *= 0.4;
        });

        window.addEventListener("resize", () => {
          const nw = heroStage.clientWidth || 440;
          const nh = heroStage.clientHeight || 450;
          hCam.aspect = nw / nh;
          hCam.updateProjectionMatrix();
          hRenderer.setSize(nw, nh, false);
        });

        // Mark WebGL stage active immediately
        heroStage.classList.add("webgl-active");
        syncLabels();

        // Expose clean control API
        window.__GRINCH_BEAR_3D = {
          roar: triggerRoar,
          setWalk,
          resetOrbit,
          syncLabels,
          setOrbit: (theta, phi) => {
            targetTheta = orbitTheta = theta;
            if (typeof phi === "number") targetPhi = orbitPhi = phi;
            velTheta = 0;
          }
        };

        let lastTime = performance.now();
        let ht = 0;

        function animateHero3D(now) {
          const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
          lastTime = now;
          ht += dt;

          // Smooth 360° orbit inertia + gentle idle turntable sway
          if (!isDragging) {
            targetTheta += velTheta;
            velTheta *= 0.92;
            if (Math.abs(velTheta) < 0.0004) {
              targetTheta += Math.sin(ht * 0.45) * 0.00075;
            }
          }
          orbitTheta += (targetTheta - orbitTheta) * 0.12;
          orbitPhi += (targetPhi - orbitPhi) * 0.12;

          hCam.position.x = CAM_TARGET.x + Math.sin(orbitTheta) * Math.sin(orbitPhi) * CAM_RADIUS;
          hCam.position.y = CAM_TARGET.y + Math.cos(orbitPhi) * CAM_RADIUS;
          hCam.position.z = CAM_TARGET.z + Math.cos(orbitTheta) * Math.sin(orbitPhi) * CAM_RADIUS;
          hCam.lookAt(CAM_TARGET);

          // Pedestal floating bob & rune ring rotation
          pedestalGroup.position.y = Math.sin(ht * 1.45) * 0.065;
          runeRingGroup.rotation.y += dt * 0.36;
          for (let i = 0; i < shardMeshes.length; i++) {
            const s = shardMeshes[i];
            s.mesh.position.y = s.baseY + Math.sin(ht * 1.9 + s.phase) * 0.055;
            s.mesh.rotation.y += dt * 0.6;
          }

          // Idle breathing & subtle life
          const breath = Math.sin(ht * 2.1);
          chestMesh.scale.set(0.96 + breath * 0.022, 0.94 + breath * 0.028, 1.24 + breath * 0.014);
          tailPivot.rotation.y = Math.sin(ht * 3.1) * 0.12;

          // Subtle ear twitch
          const twitch = Math.sin(ht * 1.7) > 0.92 ? Math.sin(ht * 28) * 0.14 : 0;
          earPivots[0].pivot.rotation.z = earPivots[0].baseZ + twitch;
          earPivots[1].pivot.rotation.z = earPivots[1].baseZ - twitch * 0.6;

          // Periodic eye blink
          blinkTimer -= dt;
          if (blinkTimer <= 0) {
            blinkAmount = Math.min(1, blinkAmount + dt * 11);
            if (blinkAmount >= 1) blinkTimer = -0.09;
            if (blinkTimer < -0.18) {
              blinkAmount = Math.max(0, blinkAmount - dt * 10);
              if (blinkAmount <= 0) blinkTimer = 2.4 + Math.random() * 2.8;
            }
          }
          const lidAngle = -1.32 + blinkAmount * 1.42;
          eyelids[0].rotation.x = lidAngle;
          eyelids[1].rotation.x = lidAngle;

          // Walk animation blend
          walkBlend += ((isWalking ? 1 : 0) - walkBlend) * 0.1;
          if (walkBlend > 0.005) {
            walkCycle += dt * 4.4;
          }

          const strideA = Math.sin(walkCycle) * walkBlend;
          const strideB = Math.sin(walkCycle + Math.PI) * walkBlend;
          const liftA = Math.max(0, Math.cos(walkCycle)) * walkBlend;
          const liftB = Math.max(0, Math.cos(walkCycle + Math.PI)) * walkBlend;

          // Diagonal polar bear gait: FL + BR move together, FR + BL opposite
          legFL.hipPivot.rotation.x = strideA * 0.42;
          legFL.kneePivot.rotation.x = -liftA * 0.48;
          legBR.hipPivot.rotation.x = strideA * 0.38;
          legBR.kneePivot.rotation.x = liftA * 0.38;

          legFR.hipPivot.rotation.x = strideB * 0.42;
          legFR.kneePivot.rotation.x = -liftB * 0.48;
          legBL.hipPivot.rotation.x = strideB * 0.38;
          legBL.kneePivot.rotation.x = liftB * 0.38;

          // Roar animation sequence (1.45s dramatic hero roar!)
          let roarEnv = 0;
          if (roarActive) {
            roarElapsed += dt;
            const p = roarElapsed / ROAR_DURATION;
            if (p >= 1) {
              roarActive = false;
              roarElapsed = 0;
              shockwaveMat.opacity = 0;
              shockwaveCyanMat.opacity = 0;
              burstMat.opacity = 0;
              roarFlashLight.intensity = 0;
              if (btnRoar) btnRoar.classList.remove("roaring");
            } else {
              // Fast attack, dramatic hold, smooth release
              if (p < 0.22) roarEnv = Math.sin((p / 0.22) * (Math.PI / 2));
              else if (p < 0.68) roarEnv = 1.0;
              else roarEnv = Math.cos(((p - 0.68) / 0.32) * (Math.PI / 2));

              // Expanding shockwave rings
              const swScale = 1 + p * 2.85;
              shockwaveRing.scale.set(swScale, swScale, 1);
              shockwaveMat.opacity = (1 - p) * 0.88;

              const sw2Scale = 1 + Math.max(0, p - 0.08) * 3.1;
              shockwaveRing2.scale.set(sw2Scale, sw2Scale, 1);
              shockwaveCyanMat.opacity = Math.max(0, (1 - p) * 0.72);

              roarFlashLight.intensity = roarEnv * 4.5;

              // Update burst sparks
              burstMat.opacity = (1 - p) * 0.95;
              for (let i = 0; i < BURST_COUNT; i++) {
                burstPos[i * 3] += burstVel[i].vx;
                burstPos[i * 3 + 1] += burstVel[i].vy;
                burstPos[i * 3 + 2] += burstVel[i].vz;
                burstVel[i].vy -= 0.0012;
              }
              burstGeo.attributes.position.needsUpdate = true;
            }
          }

          // Apply torso rear-up & sway
          const walkBob = Math.abs(Math.sin(walkCycle)) * 0.045 * walkBlend;
          const walkSway = Math.sin(walkCycle) * 0.055 * walkBlend;
          torsoGroup.position.y = 1.02 + breath * 0.014 + walkBob + roarEnv * 0.14;
          torsoGroup.rotation.x = -roarEnv * 0.24 + Math.sin(walkCycle * 2) * 0.025 * walkBlend;
          torsoGroup.rotation.z = walkSway + Math.sin(ht * 0.9) * 0.018;

          // Front legs lift slightly during roar rear-up
          if (roarEnv > 0.01) {
            legFL.hipPivot.rotation.x -= roarEnv * 0.28;
            legFR.hipPivot.rotation.x -= roarEnv * 0.28;
          }

          // Cursor head tracking + Roar head tilt & jaw open
          const targetHeadY = cursorTargetX * 0.48 * (1 - roarEnv * 0.7);
          const targetHeadX = cursorTargetY * 0.26 * (1 - roarEnv * 0.7) - roarEnv * 0.36 + Math.sin(walkCycle * 2) * 0.04 * walkBlend;
          neckPivot.rotation.y += (targetHeadY * 0.45 - neckPivot.rotation.y) * 0.1;
          neckPivot.rotation.x += (targetHeadX * 0.35 - neckPivot.rotation.x) * 0.1;
          headPivot.rotation.y += (targetHeadY * 0.55 - headPivot.rotation.y) * 0.12;
          headPivot.rotation.x += (targetHeadX * 0.65 - headPivot.rotation.x) * 0.12;

          // Articulated jaw opens wide on Roar!
          jawPivot.rotation.x = 0.04 + roarEnv * 0.56 + Math.sin(ht * 24) * 0.025 * roarEnv;

          // Eyes flare bright BNB-Gold on Roar!
          eyeBaseMat.emissiveIntensity = 0.08 + roarEnv * 2.6;
          eyeGlowRingMat.opacity = 0.25 + roarEnv * 0.75;

          // Rising Aurora Mist & Walk Snow Dust
          const speedBoost = 1 + walkBlend * 1.6 + roarEnv * 2.2;
          for (let i = 0; i < MIST_COUNT; i++) {
            const md = mistData[i];
            md.ang += md.speed * speedBoost;
            let py = mistPos[i * 3 + 1] + md.vy * speedBoost;
            if (py > 2.25) py = -0.15;
            mistPos[i * 3] = Math.cos(md.ang) * md.rad;
            mistPos[i * 3 + 1] = py;
            mistPos[i * 3 + 2] = Math.sin(md.ang) * md.rad;
          }
          mistGeo.attributes.position.needsUpdate = true;

          hRenderer.render(hScene, hCam);
          requestAnimationFrame(animateHero3D);
        }
        requestAnimationFrame(animateHero3D);
      } catch (e) {
        console.warn("Hero 3D Bear fallback:", e);
      }
    }
  }

  if (window.THREE) {
    initThreeJS();
  } else {
    window.addEventListener("three-ready", initThreeJS, { once: true });
  }

  // ==================== INIT ====================
  applyChain(activeChain);
  applyLanguage("en");
  drawOathCard();
  loadDexScreener();
})();
