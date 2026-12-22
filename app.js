(() => {
  const cfg = window.GRINCH_CONFIG;
  let currentLang = "en";
  let currentChainKey = cfg.activeChain || "bsc";
  let mosaicLocked = false;

  const I18N = {
    en: {
      nav_mosaic: "Aura Mosaic",
      nav_story: "Chronicle",
      nav_gallery: "Archive",
      nav_oath: "Arctic Oath",
      nav_buy: "Expedition",
      btn_buy: "Buy $Grinch",
      btn_copy: "Copy",
      btn_copy_ca: "Copy CA",
      btn_explorer: "Explorer ↗",
      hero_eyebrow: "LITERALLY NEW NIETZSCHEAN · 新尼采主义者",
      hero_title: 'Walk Into The Blizzard.<br /><span class="text-cyan-glow">Eyes Peacefully Closed.</span>',
      hero_desc: 'Orphaned on the melting ice of Svalbard. Filmed by BBC One <em>Mammals</em> hunting reindeer on land and immortalized in Florian\'s <em>Between Breaths</em>. The lone polar bear <strong>Grinch</strong> walks forward into the storm—unshaken, radiant, and literally the new Nietzschean.',
      label_chain: "CHAIN",
      cta_buy: "Acquire $Grinch",
      cta_chart: "Live Chart",
      cta_x: "Origin X Post",
      emblem_status: "ORPHANED · UNBROKEN · RADIANT",
      stat_price: "PRICE (USD)",
      stat_mcap: "MARKET CAP",
      stat_vol: "24H VOLUME",
      stat_liq: "LIQUIDITY",
      stat_feed: "DEXSCREENER FEED",
      stat_awaiting: "Awaiting Launch",
      mosaic_kicker: "01 · GLACIAL RECONSTRUCTION",
      mosaic_title: 'Out of Shattered Ice,<br /><span class="text-cyan-glow">The Aura Assembles.</span>',
      mosaic_lead: "Scroll to gather 36 fractured Arctic shards into the serene, glowing silhouette of Grinch. When the ice breaks beneath you, become the light.",
      mosaic_sync: "AURA COHESION",
      mosaic_btn_lock: "Snap Assemble",
      mosaic_btn_scatter: "Scatter Ice",
      story_kicker: "02 · DOCUMENTARY CHRONICLE",
      story_title: 'Not Just A Meme. <span class="text-gold">A Real Survivor.</span>',
      story_sub: "Every chapter of $Grinch is rooted in documented Arctic footage—verified by BBC One, wildlife filmmaker Florian, and the X origin thread.",
      ch1_tag: "SVALBARD · BBC ONE MAMMALS",
      ch1_title: "The Orphan Who Refused To Vanish",
      ch1_p1: 'In the remote high-Arctic archipelago of Svalbard, a young orphaned polar bear nicknamed <strong>"The Grinch"</strong> faced an impossible winter. With sea ice retreating and no mother left to teach him, survival meant rewriting instinct itself.',
      ch1_p2: "Captured by BBC One's landmark series <em>Mammals</em>, Grinch stunned biologists by doing what polar bears almost never do—sprinting across rocky land to hunt reindeer. Adapt, endure, overcome.",
      ch2_tag: "SHORT FILM · BETWEEN BREATHS",
      ch2_title: "Between Breaths: A Solitary Odyssey",
      ch2_p1: "Acclaimed Disney, Netflix, and BBC wildlife creator <strong>Florian</strong> released a limited-time short film titled <em>Between Breaths</em>—a quiet, haunting portrait of Grinch navigating the frozen edge of the world alone.",
      ch2_p2: "In the silence between blizzards, Grinch closes his eyes, exhales frost into the midnight air, and keeps striding forward. No panic. No crowd. Pure stillness in the storm.",
      ch3_tag: "THE VIRAL CATALYST · X ORIGIN",
      ch3_title: '"Literally New Nietzschean"',
      ch3_p1: 'Remember the viral Nietzschean penguin marching away from the colony toward the distant mountains? When Grinch\'s story hit X, the verdict was instant: <strong>"Literally new nietzschean."</strong>',
      ch3_p2: "Wrapped in an electric-cyan aura, The Last Polar Bear became the ultimate symbol of sovereign conviction—walking alone into the blizzard with eyes peacefully closed, while the rest of the market panics.",
      gal_kicker: "03 · VISUAL ARCHIVE",
      gal_title: 'The Grinch <span class="text-cyan-glow">Bento Gallery</span>',
      gal_sub: "Six original Arctic frames forged from the logo and narrative. Click any frame to inspect in full resolution or download.",
      gal_1: 'Into The Blizzard — "But Why?"',
      gal_2: "Between Breaths",
      gal_3: "Diamond Paws & Aurora Candles",
      gal_4: "The Aurora Throne",
      gal_5: "Svalbard Tundra Sprint",
      gal_6: "Golden Moon Expedition",
      x_kicker: "04 · ORIGIN SIGNAL",
      x_title: 'The Spark That <span class="text-gold">Lit The Aurora.</span>',
      x_desc: "No noise, no bloated feed—just the essential origin post on X that crowned Grinch the new Nietzschean icon.",
      x_open: "View Original Post on X ↗",
      oath_kicker: "05 · PERSONAL ARTIFACT",
      oath_title: 'Forge Your <span class="text-cyan-glow">Arctic Oath Poster</span>',
      oath_sub: "Enter your handle, choose a Nietzschean Arctic motto and aura palette, and export a crisp 1080×1350 collector card to share on X.",
      oath_label_name: "YOUR HANDLE OR NAME",
      oath_label_motto: "NIETZSCHEAN MOTTO",
      oath_label_theme: "AURA PALETTE",
      theme_cyan: "Cyan Blizzard",
      theme_gold: "Aurora Gold",
      theme_moon: "Midnight Moon",
      oath_download: "Download PNG Card",
      oath_share: "Share on X ↗",
      buy_kicker: "06 · JOIN THE EXPEDITION",
      buy_title: 'How To Acquire <span class="text-gold">$Grinch</span>',
      step1_title: "Prepare Your Wallet",
      step2_title: "Load Expedition Gas",
      step3_title: "Paste Contract Address",
      step4_title: "Walk Into The Blizzard",
      step4_desc: "Confirm your swap, close your eyes peacefully, and stride into the aurora.",
      buy_official_ca: "OFFICIAL CONTRACT ADDRESS",
      disclaimer: "Disclaimer: $Grinch (The Last Polar Bear) is a community meme coin with no intrinsic value, no expectation of financial return, and no official affiliation with BBC, Disney, Netflix, or Florian. Always verify the official contract address before transacting."
    },
    zh: {
      nav_mosaic: "极光拼图",
      nav_story: "真实叙事",
      nav_gallery: "极地画廊",
      nav_oath: "极地誓言卡",
      nav_buy: "如何加入",
      btn_buy: "购买 $Grinch",
      btn_copy: "复制",
      btn_copy_ca: "复制合约",
      btn_explorer: "区块浏览器 ↗",
      hero_eyebrow: "LITERALLY NEW NIETZSCHEAN · 新一代尼采主义者",
      hero_title: '闭上双眼，<br /><span class="text-cyan-glow">独自走入暴风雪。</span>',
      hero_desc: '斯瓦尔巴群岛上的孤儿北极熊 <strong>Grinch</strong>，曾登上 BBC One《哺乳动物》在陆地追捕驯鹿，并被迪士尼/Netflix 野生动物创作者 Florian 拍成限时短片《Between Breaths》。身披电光青色光环，平静步入极夜风暴——名副其实的新尼采主义象征。',
      label_chain: "公链",
      cta_buy: "立即购买 $Grinch",
      cta_chart: "实时行情",
      cta_x: "X 起源贴",
      emblem_status: "孤身极地 · 绝不低头 · 光环觉醒",
      stat_price: "实时价格 (USD)",
      stat_mcap: "总市值",
      stat_vol: "24小时成交额",
      stat_liq: "流动池深度",
      stat_feed: "DEXSCREENER 实时数据",
      stat_awaiting: "等待发射",
      mosaic_kicker: "01 · 冰晶重聚",
      mosaic_title: '碎冰重聚，<br /><span class="text-cyan-glow">电光青环觉醒。</span>',
      mosaic_lead: "向下滚动，36 块散落的极地冰晶碎片将自动汇聚成 Grinch 平静前行的完整徽章。当脚下冰层碎裂，便成为自己的光。",
      mosaic_sync: "光环聚合度",
      mosaic_btn_lock: "一键聚合成型",
      mosaic_btn_scatter: "重新散开",
      story_kicker: "02 · 纪录片真实档案",
      story_title: '不只是 Meme，<span class="text-gold">而是真实幸存者。</span>',
      story_sub: "$Grinch 的每一章叙事皆源自真实极地影像——由 BBC One、野生动物影像师 Florian 与 X 社区起源帖共同见证。",
      ch1_tag: "斯瓦尔巴 · BBC ONE《哺乳动物》",
      ch1_title: "拒绝消失的极地孤儿",
      ch1_p1: '在遥远的北极高纬群岛斯瓦尔巴，一只被称为 <strong>"The Grinch"</strong> 的年轻孤儿北极熊面对海冰消融与失去母亲的绝境，被迫改写生存本能。',
      ch1_p2: "在 BBC One 史诗纪录片《Mammals》的镜头下，Grinch 做出了北极熊几乎从未有过的壮举——在岩石苔原上全速奔跑捕猎驯鹿。适应、忍耐、超越。",
      ch2_tag: "限时短片 · BETWEEN BREATHS",
      ch2_title: "呼吸之间：孤独的极地史诗",
      ch2_p1: "曾与迪士尼、Netflix 及 BBC 合作的知名野生动物创作者 <strong>Florian</strong> 发布了限时短片《Between Breaths》，记录 Grinch 独自穿行世界尽头的寂静身影。",
      ch2_p2: "在暴风雪的呼吸间隙，Grinch 轻轻闭上双眼，向午夜寒空呼出冰雾，依然坚定迈步。没有恐慌，没有盲从，风暴中心唯有绝对平静。",
      ch3_tag: "爆火引爆点 · X 起源贴",
      ch3_title: "“新一代尼采主义者”",
      ch3_p1: '还记得独自离开族群、走向遥远雪山的尼采企鹅吗？当 Grinch 的影像登上 X，社区瞬间给出定义：<strong>"Literally new nietzschean."</strong>',
      ch3_p2: "周身环绕电光青色光环，最后的北极熊成为独立信念的终极图腾——当市场陷入恐慌，真正的行者闭眼微笑，独自步入风雪。",
      gal_kicker: "03 · 极地视觉档案",
      gal_title: 'Grinch <span class="text-cyan-glow">原创艺术画廊</span>',
      gal_sub: "基于官方 Logo 与真实叙事创作的六幅极地电影级画作。点击任意作品可高清预览与下载。",
      gal_1: "步入暴风雪 — “为何前行？”",
      gal_2: "呼吸之间",
      gal_3: "钻石之爪与极光大阳线",
      gal_4: "极光王座",
      gal_5: "斯瓦尔巴苔原冲刺",
      gal_6: "黄金满月远征",
      x_kicker: "04 · 起源信号",
      x_title: '点亮极光的 <span class="text-gold">最初火种。</span>',
      x_desc: "摒弃多余噪音，仅保留引爆全网叙事的核心 X 起源贴。",
      x_open: "前往 X 查看原贴 ↗",
      oath_kicker: "05 · 专属纪念海报",
      oath_title: '铸造你的 <span class="text-cyan-glow">极地誓言海报</span>',
      oath_sub: "输入你的昵称或 X 账号，选择尼采极地格言与极光配色，一键生成 1080×1350 高清海报并分享至 X。",
      oath_label_name: "你的昵称或 X 账号",
      oath_label_motto: "尼采极地格言",
      oath_label_theme: "光环主题配色",
      theme_cyan: "电光暴雪青",
      theme_gold: "极光耀金",
      theme_moon: "午夜满月",
      oath_download: "下载 PNG 海报",
      oath_share: "分享至 X ↗",
      buy_kicker: "06 · 加入极地远征",
      buy_title: '如何获取 <span class="text-gold">$Grinch</span>',
      step1_title: "准备加密钱包",
      step2_title: "准备链上 Gas",
      step3_title: "输入官方合约地址",
      step4_title: "平静步入暴风雪",
      step4_desc: "确认兑换，闭上双眼，在电光青环的守护下迈向极光。",
      buy_official_ca: "官方合约地址 (CA)",
      disclaimer: "免责声明：$Grinch (The Last Polar Bear) 为社区驱动的 Meme 代币，不具备内在价值或投资回报承诺，与 BBC、迪士尼、Netflix 或 Florian 无任何官方关联。交易前请务必核对官方合约地址。"
    }
  };

  // ==================== TOAST & COPY CA ====================
  const toastEl = document.getElementById("toast");
  let toastTimer;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2400);
  }

  document.querySelectorAll("[data-copy-ca]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(cfg.ca);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = cfg.ca;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      showToast(currentLang === "zh" ? `已复制合约地址: ${cfg.ca}` : `Copied CA: ${cfg.ca}`);
    });
  });

  // ==================== CHAIN SWITCHING ====================
  function applyChain(chainKey) {
    const chain = cfg.chains[chainKey] || cfg.chains.bsc;
    currentChainKey = chain.id;

    document.querySelectorAll(".chain-pill").forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.chain === chain.id);
    });

    const badge = document.getElementById("hero-chain-badge");
    if (badge) badge.textContent = `NETWORK: ${chain.label}`;

    document.querySelectorAll(".js-ca-text").forEach((el) => (el.textContent = cfg.ca));
    document.querySelectorAll(".ca-short").forEach((el) => {
      el.textContent = cfg.ca.length > 14 ? `${cfg.ca.slice(0, 6)}...${cfg.ca.slice(-4)}` : cfg.ca;
    });

    document.querySelectorAll(".js-buy-link").forEach((el) => (el.href = chain.buyUrl(cfg.ca)));
    document.querySelectorAll(".js-chart-link").forEach((el) => (el.href = chain.chartUrl(cfg.ca)));
    document.querySelectorAll(".js-explorer-link").forEach((el) => (el.href = chain.explorerUrl(cfg.ca)));

    const dexBtn = document.getElementById("buy-dex-btn");
    if (dexBtn) {
      dexBtn.textContent = currentLang === "zh" ? `前往 ${chain.dexName} ↗` : `Open ${chain.dexName} ↗`;
    }

    const s1 = document.getElementById("step1-desc");
    const s2 = document.getElementById("step2-desc");
    const s3 = document.getElementById("step3-desc");
    if (currentLang === "zh") {
      if (s1) s1.textContent = `安装 ${chain.walletName} 并切换至 ${chain.fullName} 网络。`;
      if (s2) s2.textContent = `向钱包充入适量 ${chain.nativeSymbol} 用于兑换与链上手续费。`;
      if (s3) s3.textContent = `打开 ${chain.dexName}，输入官方公布的 $Grinch 合约地址（当前占位：${cfg.ca}）。`;
    } else {
      if (s1) s1.textContent = `Install ${chain.walletName} and switch to ${chain.fullName}.`;
      if (s2) s2.textContent = `Fund your wallet with ${chain.nativeSymbol} to cover swaps and network fees.`;
      if (s3) s3.textContent = `Open ${chain.dexName} and paste the official $Grinch CA once announced (currently ${cfg.ca}).`;
    }
  }

  document.querySelectorAll(".chain-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      applyChain(pill.dataset.chain);
      showToast(currentLang === "zh"
        ? `已切换网络至 ${cfg.chains[pill.dataset.chain].label}`
        : `Switched network to ${cfg.chains[pill.dataset.chain].label}`);
    });
  });

  // ==================== BILINGUAL TOGGLE ====================
  function applyLanguage(lang) {
    currentLang = lang;
    const dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) el.innerHTML = dict[key];
    });
    document.querySelector(".lang-en").classList.toggle("active", lang === "en");
    document.querySelector(".lang-zh").classList.toggle("active", lang === "zh");
    applyChain(currentChainKey);
  }

  document.getElementById("lang-toggle").addEventListener("click", () => {
    applyLanguage(currentLang === "en" ? "zh" : "en");
  });

  // ==================== LIVE DEXSCREENER STATS ====================
  function fmtUsd(n) {
    if (!n || isNaN(n)) return "--";
    const num = Number(n);
    if (num >= 1e6) return `$${(num / 1e6).toFixed(2)}M`;
    if (num >= 1e3) return `$${(num / 1e3).toFixed(1)}K`;
    return `$${num.toFixed(2)}`;
  }

  async function loadDexScreener() {
    if (!cfg.ca || cfg.ca.toLowerCase() === "0xcomingsoon") return;
    try {
      const res = await fetch(`https://api.dexscreener.com/latest/dex/tokens/${cfg.ca}`);
      const data = await res.json();
      const pair = data?.pairs?.[0];
      if (!pair) return;
      document.getElementById("stat-price").textContent = pair.priceUsd ? `$${Number(pair.priceUsd).toPrecision(4)}` : "--";
      document.getElementById("stat-mcap").textContent = fmtUsd(pair.marketCap || pair.fdv);
      document.getElementById("stat-vol").textContent = fmtUsd(pair.volume?.h24);
      document.getElementById("stat-liq").textContent = fmtUsd(pair.liquidity?.usd);
      const badge = document.getElementById("stat-feed-badge");
      if (badge) {
        badge.textContent = "LIVE";
        badge.style.borderColor = "#29e3ff";
        badge.style.color = "#8beeff";
      }
    } catch {
      // Keep clean "--" fallback
    }
  }

  // ==================== SCROLL-ASSEMBLED 36-TILE LOGO MOSAIC ====================
  const mosaicStage = document.getElementById("mosaic-stage");
  const mosaicSection = document.getElementById("mosaic");
  const mosaicPct = document.getElementById("mosaic-pct");
  const mosaicFill = document.getElementById("mosaic-progress-fill");
  const mosaicToggleBtn = document.getElementById("mosaic-toggle-btn");

  const tiles = [];
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 6; c++) {
      const tile = document.createElement("div");
      tile.className = "mosaic-tile";
      tile.style.backgroundPosition = `${(c / 5) * 100}% ${(r / 5) * 100}%`;
      // Deterministic artistic scatter vector
      const angle = ((r * 6 + c) * 137.5 * Math.PI) / 180;
      const radius = 90 + ((r * 7 + c * 11) % 130);
      const dx = Math.cos(angle) * radius;
      const dy = Math.sin(angle) * radius;
      const rot = ((r * 13 + c * 29) % 120) - 60;
      const scale = 0.65 + (((r + c) % 4) * 0.08);
      mosaicStage.appendChild(tile);
      tiles.push({ el: tile, dx, dy, rot, scale });
    }
  }

  function renderMosaic(progress) {
    const p = Math.max(0, Math.min(1, progress));
    const ease = 1 - Math.pow(1 - p, 3);
    const inv = 1 - ease;

    tiles.forEach((t) => {
      t.el.style.transform = `translate3d(${(t.dx * inv).toFixed(1)}px, ${(t.dy * inv).toFixed(1)}px, 0) rotate(${(t.rot * inv).toFixed(1)}deg) scale(${(1 - (1 - t.scale) * inv).toFixed(3)})`;
      t.el.style.opacity = (0.35 + 0.65 * ease).toFixed(2);
    });

    const pct = Math.round(ease * 100);
    if (mosaicPct) mosaicPct.textContent = `${pct}%`;
    if (mosaicFill) mosaicFill.style.width = `${pct}%`;
    mosaicStage.classList.toggle("assembled", pct >= 96);
  }

  function updateMosaicOnScroll() {
    if (mosaicLocked) {
      renderMosaic(1);
      return;
    }
    const rect = mosaicSection.getBoundingClientRect();
    const vh = window.innerHeight;
    const total = Math.max(1, rect.height - vh * 0.55);
    const progressed = (vh * 0.55 - rect.top) / total;
    renderMosaic(progressed);
  }

  window.addEventListener("scroll", updateMosaicOnScroll, { passive: true });
  mosaicToggleBtn.addEventListener("click", () => {
    mosaicLocked = !mosaicLocked;
    if (mosaicLocked) {
      renderMosaic(1);
      mosaicToggleBtn.textContent = I18N[currentLang].mosaic_btn_scatter;
    } else {
      updateMosaicOnScroll();
      mosaicToggleBtn.textContent = I18N[currentLang].mosaic_btn_lock;
    }
  });

  // ==================== BENTO LIGHTBOX ====================
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  const lbCap = document.getElementById("lb-caption");
  const lbDl = document.getElementById("lb-download");
  const galleryItems = Array.from(document.querySelectorAll("[data-lightbox]"));
  let lbIdx = 0;

  function openLightbox(idx) {
    lbIdx = (idx + galleryItems.length) % galleryItems.length;
    const item = galleryItems[lbIdx];
    lbImg.src = item.dataset.lightbox;
    lbCap.textContent = item.dataset.title || "";
    lbDl.href = item.dataset.lightbox;
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    lb.classList.remove("open");
    lb.setAttribute("aria-hidden", "true");
  }

  galleryItems.forEach((item, idx) => {
    item.addEventListener("click", () => openLightbox(idx));
  });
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

  // ==================== X EMBED FALLBACK WATCHER ====================
  const xHost = document.getElementById("x-widget-host");
  const xFallback = document.getElementById("x-fallback-card");
  const xObserver = new MutationObserver(() => {
    if (xHost.querySelector("iframe")) {
      xFallback.style.display = "none";
      xObserver.disconnect();
    }
  });
  xObserver.observe(xHost, { childList: true, subtree: true });

  // ==================== ARCTIC OATH CANVAS GENERATOR ====================
  const oathCanvas = document.getElementById("oath-canvas");
  const octx = oathCanvas.getContext("2d");
  const oathNameInput = document.getElementById("oath-name");
  const oathMottoSelect = document.getElementById("oath-motto");
  let oathTheme = "cyan";

  const THEMES = {
    cyan: { bg1: "#040d1d", bg2: "#0a2240", accent: "#29e3ff", secondary: "#8beeff", glow: "rgba(41,227,255,0.45)" },
    gold: { bg1: "#0a0e1a", bg2: "#1d1a10", accent: "#f5c451", secondary: "#ffe08a", glow: "rgba(245,196,81,0.45)" },
    moon: { bg1: "#050918", bg2: "#131b3a", accent: "#a8c7ff", secondary: "#f5c451", glow: "rgba(168,199,255,0.45)" }
  };

  const logoImg = new Image();
  logoImg.crossOrigin = "anonymous";
  logoImg.src = "./logo.png";
  logoImg.onload = drawOathCard;

  function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
    const words = text.split(" ");
    let line = "";
    let cy = y;
    for (let i = 0; i < words.length; i++) {
      const test = line + words[i] + " ";
      if (ctx.measureText(test).width > maxWidth && i > 0) {
        ctx.fillText(line.trim(), x, cy);
        line = words[i] + " ";
        cy += lineHeight;
      } else {
        line = test;
      }
    }
    ctx.fillText(line.trim(), x, cy);
  }

  function drawOathCard() {
    const W = oathCanvas.width;
    const H = oathCanvas.height;
    const t = THEMES[oathTheme];

    // Background gradient
    const grad = octx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, t.bg1);
    grad.addColorStop(0.55, t.bg2);
    grad.addColorStop(1, "#030710");
    octx.fillStyle = grad;
    octx.fillRect(0, 0, W, H);

    // Subtle stars
    for (let i = 0; i < 65; i++) {
      const sx = ((i * 197) % W);
      const sy = ((i * 313) % (H * 0.65));
      octx.fillStyle = `rgba(255,255,255,${0.15 + (i % 5) * 0.12})`;
      octx.beginPath();
      octx.arc(sx, sy, 1 + (i % 3), 0, Math.PI * 2);
      octx.fill();
    }

    // Outer double frame
    octx.strokeStyle = t.accent;
    octx.lineWidth = 4;
    octx.strokeRect(42, 42, W - 84, H - 84);
    octx.strokeStyle = "rgba(255,255,255,0.16)";
    octx.lineWidth = 1.5;
    octx.strokeRect(58, 58, W - 116, H - 116);

    // Top telemetry
    octx.fillStyle = t.secondary;
    octx.font = '600 22px "Space Mono", monospace';
    octx.textAlign = "center";
    octx.fillText("78°13'N · SVALBARD EXPEDITION OATH", W / 2, 118);

    // Title
    octx.fillStyle = "#eef7ff";
    octx.font = '800 54px "Cinzel", serif';
    octx.fillText("THE LAST POLAR BEAR", W / 2, 192);

    // Glowing emblem
    const cx = W / 2;
    const cy = 505;
    const rad = 230;
    const halo = octx.createRadialGradient(cx, cy, rad * 0.5, cx, cy, rad * 1.45);
    halo.addColorStop(0, t.glow);
    halo.addColorStop(1, "transparent");
    octx.fillStyle = halo;
    octx.beginPath();
    octx.arc(cx, cy, rad * 1.45, 0, Math.PI * 2);
    octx.fill();

    if (logoImg.complete && logoImg.naturalWidth > 0) {
      octx.save();
      octx.beginPath();
      octx.arc(cx, cy, rad, 0, Math.PI * 2);
      octx.closePath();
      octx.clip();
      octx.drawImage(logoImg, cx - rad, cy - rad, rad * 2, rad * 2);
      octx.restore();
    }

    octx.strokeStyle = t.accent;
    octx.lineWidth = 6;
    octx.beginPath();
    octx.arc(cx, cy, rad + 2, 0, Math.PI * 2);
    octx.stroke();

    // Handle
    const handle = (oathNameInput.value || "@arctic_walker").trim();
    octx.fillStyle = t.accent;
    octx.font = '700 42px "Space Mono", monospace';
    octx.fillText(handle, W / 2, 835);

    // Divider
    octx.strokeStyle = "rgba(255,255,255,0.22)";
    octx.lineWidth = 2;
    octx.beginPath();
    octx.moveTo(W / 2 - 180, 875);
    octx.lineTo(W / 2 + 180, 875);
    octx.stroke();

    // Motto
    const motto = oathMottoSelect.options[oathMottoSelect.selectedIndex].text;
    octx.fillStyle = "#eef7ff";
    octx.font = '600 38px "Cinzel", serif';
    wrapCanvasText(octx, `"${motto}"`, W / 2, 955, W - 200, 56);

    // Footer seal
    octx.fillStyle = t.secondary;
    octx.font = '700 26px "Space Mono", monospace';
    octx.fillText("$Grinch · LITERALLY NEW NIETZSCHEAN", W / 2, H - 105);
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
    a.download = `grinch-arctic-oath-${(oathNameInput.value || "walker").replace(/[^a-z0-9]/gi, "")}.png`;
    a.href = oathCanvas.toDataURL("image/png");
    a.click();
    showToast(currentLang === "zh" ? "极地誓言海报已下载！" : "Arctic Oath PNG downloaded!");
  });

  document.getElementById("oath-share-x").addEventListener("click", () => {
    const motto = oathMottoSelect.options[oathMottoSelect.selectedIndex].text;
    const text = encodeURIComponent(`"${motto}"\n\nWalking into the blizzard with eyes peacefully closed. Literally new Nietzschean. ❄️🐻‍❄️\n\n$Grinch — The Last Polar Bear`);
    window.open(`https://x.com/intent/tweet?text=${text}`, "_blank", "noopener,noreferrer");
  });

  // ==================== AMBIENT ARCTIC SNOW + AURORA CANVAS ====================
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

  for (let i = 0; i < 85; i++) {
    flakes.push({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 2.1 + 0.5,
      vx: (Math.random() - 0.5) * 0.45,
      vy: Math.random() * 0.7 + 0.25,
      gold: i % 9 === 0,
      alpha: Math.random() * 0.55 + 0.2
    });
  }

  let tTick = 0;
  function animateArctic() {
    tTick += 0.008;
    ctx.clearRect(0, 0, w, h);

    // Subtle drifting aurora ribbon at top
    const aur = ctx.createLinearGradient(0, 0, w, h * 0.45);
    aur.addColorStop(0, "rgba(41, 227, 255, 0)");
    aur.addColorStop(0.35 + Math.sin(tTick) * 0.08, "rgba(41, 227, 255, 0.055)");
    aur.addColorStop(0.7, "rgba(245, 196, 81, 0.035)");
    aur.addColorStop(1, "rgba(41, 227, 255, 0)");
    ctx.fillStyle = aur;
    ctx.fillRect(0, 0, w, h * 0.5);

    for (const f of flakes) {
      f.x += f.vx + Math.sin(tTick + f.y * 0.01) * 0.25;
      f.y += f.vy;
      if (f.y > h) { f.y = -4; f.x = Math.random() * w; }
      if (f.x > w) f.x = 0;
      if (f.x < 0) f.x = w;

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = f.gold
        ? `rgba(245, 196, 81, ${f.alpha})`
        : `rgba(190, 240, 255, ${f.alpha})`;
      ctx.fill();
    }
    requestAnimationFrame(animateArctic);
  }
  animateArctic();

  // ==================== INIT ====================
  applyLanguage("en");
  updateMosaicOnScroll();
  drawOathCard();
  loadDexScreener();
})();
