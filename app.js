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
      emblem_sub: "Move Cursor to Tilt · Click to Spin 3D",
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
      emblem_sub: "移动鼠标倾斜 · 点击加速 3D 旋转",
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

    // --- B) Interactive 3D Hero Medallion / Coin Totem (#hero-3d-canvas) ---
    const heroCanvas = document.getElementById("hero-3d-canvas");
    const heroStage = document.getElementById("hero-3d-stage");
    const heroCard = document.getElementById("hero-3d-card");
    if (heroCanvas && heroStage) {
      try {
        const w = heroStage.clientWidth || 360;
        const h = heroStage.clientHeight || 290;
        const hRenderer = new THREE.WebGLRenderer({ canvas: heroCanvas, alpha: true, antialias: true });
        hRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        hRenderer.setSize(w, h, false);
        if ("outputColorSpace" in hRenderer && THREE.SRGBColorSpace) {
          hRenderer.outputColorSpace = THREE.SRGBColorSpace;
        }

        const hScene = new THREE.Scene();
        const hCam = new THREE.PerspectiveCamera(40, w / h, 0.1, 100);
        hCam.position.set(0, 0, 8.2);

        hScene.add(new THREE.AmbientLight(0xffffff, 1.05));
        const keyLight = new THREE.DirectionalLight(0xffe27a, 2.4);
        keyLight.position.set(5, 6, 8);
        hScene.add(keyLight);
        const rimCyan = new THREE.PointLight(0x29e3ff, 2.8, 25);
        rimCyan.position.set(-5, -2, 4);
        hScene.add(rimCyan);
        const rimGold = new THREE.PointLight(0xf0b90b, 2.4, 25);
        rimGold.position.set(5, 2, -4);
        hScene.add(rimGold);

        const totemGroup = new THREE.Group();
        hScene.add(totemGroup);

        // Metallic BNB-Gold Beveled Coin Body
        const coinGeo = new THREE.CylinderGeometry(1.98, 1.98, 0.34, 64);
        coinGeo.rotateX(Math.PI / 2);
        const coinMat = new THREE.MeshStandardMaterial({
          color: 0xf0b90b,
          emissive: 0x3b2600,
          metalness: 0.92,
          roughness: 0.16
        });
        const coinMesh = new THREE.Mesh(coinGeo, coinMat);
        totemGroup.add(coinMesh);

        // Outer beveled gold rim ring
        const bezelGeo = new THREE.TorusGeometry(1.98, 0.11, 20, 64);
        const bezelMat = new THREE.MeshStandardMaterial({
          color: 0xfcd535,
          emissive: 0x4d3300,
          metalness: 0.95,
          roughness: 0.14
        });
        totemGroup.add(new THREE.Mesh(bezelGeo, bezelMat));

        // Textured Front & Back Grinch Faces (./logo.png)
        const texLoader = new THREE.TextureLoader();
        const bearTex = texLoader.load("./logo.png", () => {
          heroStage.classList.add("webgl-active");
        });
        if (THREE.SRGBColorSpace) bearTex.colorSpace = THREE.SRGBColorSpace;

        const faceMat = new THREE.MeshStandardMaterial({
          map: bearTex,
          metalness: 0.12,
          roughness: 0.32
        });
        const frontFace = new THREE.Mesh(new THREE.CircleGeometry(1.86, 64), faceMat);
        frontFace.position.z = 0.18;
        totemGroup.add(frontFace);

        const backFace = new THREE.Mesh(new THREE.CircleGeometry(1.86, 64), faceMat);
        backFace.position.z = -0.18;
        backFace.rotation.y = Math.PI;
        totemGroup.add(backFace);

        // Two Counter-Rotating Glowing 3D Torus Orbital Rings
        const ringGold = new THREE.Mesh(
          new THREE.TorusGeometry(2.58, 0.048, 16, 96),
          new THREE.MeshStandardMaterial({
            color: 0xfcd535,
            emissive: 0xf0b90b,
            emissiveIntensity: 0.75,
            metalness: 0.9,
            roughness: 0.15
          })
        );
        ringGold.rotation.x = 0.55;
        ringGold.rotation.y = 0.3;
        hScene.add(ringGold);

        const ringCyan = new THREE.Mesh(
          new THREE.TorusGeometry(2.34, 0.036, 16, 96),
          new THREE.MeshStandardMaterial({
            color: 0x29e3ff,
            emissive: 0x29e3ff,
            emissiveIntensity: 0.9,
            metalness: 0.4,
            roughness: 0.2
          })
        );
        ringCyan.rotation.x = -0.65;
        ringCyan.rotation.y = -0.4;
        hScene.add(ringCyan);

        // 24 Orbiting 3D Golden & Cyan Sparks
        const sparkGroup = new THREE.Group();
        hScene.add(sparkGroup);
        const sGeo = new THREE.OctahedronGeometry(0.065, 0);
        const sGoldMat = new THREE.MeshBasicMaterial({ color: 0xffe678 });
        const sCyanMat = new THREE.MeshBasicMaterial({ color: 0x29e3ff });
        for (let i = 0; i < 24; i++) {
          const sp = new THREE.Mesh(sGeo, i % 3 === 0 ? sCyanMat : sGoldMat);
          const ang = (i / 24) * Math.PI * 2;
          const rad = 2.65 + (i % 3) * 0.28;
          sp.position.set(Math.cos(ang) * rad, (Math.random() - 0.5) * 2.2, Math.sin(ang) * rad);
          sparkGroup.add(sp);
        }

        // Interactive hover tilt + click spin boost
        let hoverX = 0, hoverY = 0;
        let spinBoost = 0;
        if (heroCard) {
          heroCard.addEventListener("mousemove", (e) => {
            const r = heroCard.getBoundingClientRect();
            hoverX = ((e.clientX - r.left) / r.width - 0.5) * 1.1;
            hoverY = ((e.clientY - r.top) / r.height - 0.5) * 0.9;
          });
          heroCard.addEventListener("mouseleave", () => { hoverX = 0; hoverY = 0; });
          heroCard.addEventListener("click", () => { spinBoost = Math.min(0.28, spinBoost + 0.14); });
        }

        window.addEventListener("resize", () => {
          const nw = heroStage.clientWidth || 360;
          const nh = heroStage.clientHeight || 290;
          hCam.aspect = nw / nh;
          hCam.updateProjectionMatrix();
          hRenderer.setSize(nw, nh, false);
        });

        let ht = 0;
        function animateHero3D() {
          ht += 0.015;
          spinBoost *= 0.96;

          totemGroup.rotation.y += 0.012 + spinBoost;
          totemGroup.rotation.x += (hoverY * 0.45 + Math.sin(ht * 0.8) * 0.08 - totemGroup.rotation.x) * 0.08;
          totemGroup.rotation.z += (-hoverX * 0.25 - totemGroup.rotation.z) * 0.08;
          totemGroup.position.y = Math.sin(ht * 1.3) * 0.14;

          ringGold.rotation.z += 0.014 + spinBoost * 0.5;
          ringGold.rotation.y += 0.008;
          ringCyan.rotation.z -= 0.018 + spinBoost * 0.6;
          ringCyan.rotation.x -= 0.006;

          sparkGroup.rotation.y -= 0.01 + spinBoost * 0.4;
          sparkGroup.rotation.x = Math.sin(ht * 0.6) * 0.18;

          hRenderer.render(hScene, hCam);
          requestAnimationFrame(animateHero3D);
        }
        animateHero3D();
      } catch (e) {
        console.warn("Hero 3D fallback:", e);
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
