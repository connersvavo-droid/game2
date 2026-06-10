/* ============================================
   摸鱼岛 · 主交互逻辑
   ============================================ */

// ---------- 游戏数据 ----------
const GAMES = [
  { id: 'bubbles', name: '泡泡破破乐', cat: 'relax', icon: '🫧', cover: 'cover--bubbles', duration: '1 min', difficulty: 1, hot: true,
    desc: '戳破一个个圆滚滚的泡泡，听听噗的声音。',
    tags: ['解压', '1 min', '随手玩'] },
  { id: 'milk', name: '奶茶店模拟器', cat: 'sim', icon: '🧋', cover: 'cover--milk', duration: '持续', difficulty: 1, hot: true,
    desc: '开一家小奶茶店，看着钱哗哗进来。',
    tags: ['放置', '治愈', '碎片化'] },
  { id: 'farm', name: '摸鱼小农夫', cat: 'sim', icon: '🌱', cover: 'cover--farm', duration: '持续', difficulty: 1, hot: true,
    desc: '佛系种菜放置，12 种蔬果、9 块地、离线成长。',
    tags: ['放置', '佛系', '治愈', '离线'] },
  { id: 'seaturtle', name: '海龟汤', cat: 'text', icon: '◔', cover: 'cover--seaturtle-classic', duration: '1-3 min', difficulty: 2, hot: true,
    desc: '文字推理游戏，10 问内猜出真相。3 种玩法：脑洞、职场、速推。',
    tags: ['推理', '10 问', '脑洞', '职场'],
    url: 'games/seaturtle.html' },
  { id: 'sticky', name: '戳便签', cat: 'rage', icon: '✎', cover: 'cover--sticky', duration: '任意', difficulty: 1, hot: false,
    desc: '无脑戳便签，发泄就完事了。',
    tags: ['发泄', '任意', '无脑'] },
];

// ---------- 段子数据 ----------
const JOKES = [
  { avatar: '1', emoji: '🐱', name: '产品经理阿伟', role: '产品 · 3年工龄', body: '今天开会被老板的灵魂拷问："你最近有什么亮点？" 我默默打开了 5 个摸鱼网站，回他："我这周对用户停留时长做了 50% 的优化。"' },
  { avatar: '2', emoji: '🦊', name: '运营小哥小李', role: '运营 · 2年工龄', body: '打工人的周一：开机 5 分钟，刷杯子 15 分钟，回邮件 30 分钟，真正工作 0 分钟。但我已经成功把"已读不回"练到了 9 级。' },
  { avatar: '3', emoji: '🐰', name: '行政姐姐阿芳', role: '行政 · 5年工龄', body: '财务报销单填了 3 次被打回 3 次。第 4 次我学聪明了——金额一栏写"详见发票"。通过了。我悟了。' },
  { avatar: '4', emoji: '🐼', name: '程序员老张', role: '研发 · 7年工龄', body: '新人问我："写代码最重要的是什么？" 我说："注释。" 他点头走了。第二天他写了 200 行注释，0 行代码。' },
  { avatar: '5', emoji: '🦁', name: '设计狮阿强', role: '设计 · 4年工龄', body: '甲方说"我也不知道想要什么，你先做几版我看看"。于是我做了 9 稿九宫格，他选了第一稿的标题 + 第四稿的配色 + 第七稿的版式。' },
  { avatar: '6', emoji: '🐧', name: '实习生小杨', role: '实习 · 3个月', body: 'mentor 让我"先熟悉一下环境"。于是我刷了一下午公司内网，包括团建照片墙、食堂菜单、Wi-Fi 密码破解攻略。' },
];

// ---------- DOM 工具 ----------
const $ = (s, p = document) => p.querySelector(s);
const $$ = (s, p = document) => Array.from(p.querySelectorAll(s));

// ---------- 海龟汤专属图标 ----------
function seaturtleIcon() {
  return `<svg class="seaturtle-icon" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-label="海龟汤">
    <defs>
      <linearGradient id="shellGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#3A7050" />
        <stop offset="100%" stop-color="#2D5F3F" />
      </linearGradient>
      <radialGradient id="shellHighlight" cx="35%" cy="30%">
        <stop offset="0%" stop-color="#A8C5A0" stop-opacity="0.5" />
        <stop offset="100%" stop-color="#2D5F3F" stop-opacity="0" />
      </radialGradient>
    </defs>
    <g fill="none" stroke="#FAFAF7" stroke-width="2.5" stroke-linecap="round" opacity="0.5">
      <path class="steam steam--1" d="M 40 20 Q 46 14 42 6" />
      <path class="steam steam--2" d="M 60 16 Q 66 10 60 2" />
      <path class="steam steam--3" d="M 80 20 Q 74 14 78 6" />
    </g>
    <ellipse cx="60" cy="38" rx="11" ry="8" fill="url(#shellGrad)" />
    <circle cx="56" cy="37" r="1.6" fill="#FAFAF7" />
    <circle cx="64" cy="37" r="1.6" fill="#FAFAF7" />
    <circle cx="56.5" cy="37" r="0.7" fill="#1A1A1A" />
    <circle cx="64.5" cy="37" r="0.7" fill="#1A1A1A" />
    <ellipse cx="28" cy="86" rx="5" ry="3.5" fill="url(#shellGrad)" />
    <ellipse cx="92" cy="86" rx="5" ry="3.5" fill="url(#shellGrad)" />
    <ellipse cx="60" cy="72" rx="36" ry="28" fill="url(#shellGrad)" />
    <ellipse cx="60" cy="72" rx="36" ry="28" fill="url(#shellHighlight)" />
    <g fill="none" stroke="#8FB187" stroke-width="1.4" opacity="0.7">
      <polygon points="42,60 50,55 58,60 58,70 50,75 42,70" />
      <polygon points="62,60 70,55 78,60 78,70 70,75 62,70" />
      <polygon points="42,72 50,67 58,72 58,82 50,87 42,82" />
      <polygon points="62,72 70,67 78,72 78,82 70,87 62,82" />
      <polygon points="50,48 58,43 66,48 66,58 58,63 50,58" />
    </g>
    <text class="question" x="60" y="82" font-family="Georgia, 'Noto Serif SC', serif" font-size="40" font-weight="700"
          text-anchor="middle" fill="#FAFAF7">?</text>
  </svg>`;
}

function renderGameIcon(game) {
  if (game.id === 'seaturtle') return seaturtleIcon();
  return `<span class="cover-icon">${game.icon}</span>`;
}

// ---------- 工具：HTML 转义 ----------
const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));

// ---------- 状态 ----------
const STORAGE_KEY = 'moyu_island_v1';
const state = {
  favorites: loadJSON('moyu_favs', []),
  moyuMinutes: loadJSON('moyu_minutes', 0),
  disguiseMode: false,
  bossActive: false,
  sessionStart: Date.now(),
  likedJokes: loadJSON('moyu_liked', []),
};

function loadJSON(key, fallback) {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch { return fallback; }
}
function saveJSON(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
}

// ---------- 时钟 ----------
function updateClock() {
  const d = new Date();
  const pad = n => String(n).padStart(2, '0');
  const y = d.getFullYear();
  const mo = pad(d.getMonth() + 1);
  const da = pad(d.getDate());
  const days = ['周日','周一','周二','周三','周四','周五','周六'];
  const h = pad(d.getHours());
  const m = pad(d.getMinutes());
  const s = pad(d.getSeconds());
  const c = $('#clock');
  if (c) c.textContent = `${y}/${mo}/${da} ${days[d.getDay()]} ${h}:${m}:${s}`;
}
setInterval(updateClock, 1000);
updateClock();

// ---------- 渲染：热门 ----------
function renderHot() {
  const hot = GAMES.filter(g => g.hot).slice(0, 6);
  const html = hot.map(g => `
    <article class="game-card-lg" data-game="${g.id}">
      <div class="game-card-lg__cover ${g.cover}">
        ${renderGameIcon(g)}
      </div>
      <div class="game-card-lg__body">
        <h3 class="game-card-lg__name">${esc(g.name)}</h3>
        <div class="game-card-lg__meta">
          <span>🔥 ${(Math.random() * 10 + 5).toFixed(1)}k 玩过</span>
          <span>·</span>
          <span>${esc(g.duration)}</span>
        </div>
        <p class="game-card-lg__desc">${esc(g.desc)}</p>
        <div class="game-card-lg__tags">
          ${g.tags.map(t => `<span class="tag">${esc(t)}</span>`).join('')}
        </div>
      </div>
    </article>
  `).join('');
  $('#hot-scroll').innerHTML = html;
}

// ---------- 渲染：分类网格 ----------
function renderGrid(cat = 'all', keyword = '') {
  let list = GAMES;
  if (cat !== 'all') list = list.filter(g => g.cat === cat);
  if (keyword) {
    const k = keyword.toLowerCase();
    list = list.filter(g =>
      g.name.toLowerCase().includes(k) ||
      g.desc.toLowerCase().includes(k) ||
      g.tags.some(t => t.toLowerCase().includes(k))
    );
  }
  $('#game-count').textContent = `共 ${list.length} 款`;
  const html = list.map(g => `
    <article class="game-card-sm" data-game="${g.id}">
      <div class="game-card-sm__cover ${g.cover}">
        <span style="font-size:48px">${g.icon}</span>
      </div>
      <h3 class="game-card-sm__title">${esc(g.name)}</h3>
      <div class="game-card-sm__meta">
        <span>${esc(g.duration)}</span>
        <span class="difficulty">
          ${Array.from({length: 3}, (_, i) =>
            `<span class="difficulty__star ${i >= g.difficulty ? 'difficulty__star--empty' : ''}">★</span>`
          ).join('')}
        </span>
      </div>
    </article>
  `).join('');
  $('#game-grid').innerHTML = html || '<p style="color:var(--text-muted);padding:24px">没有找到游戏，试试其他关键字</p>';
}

// ---------- 渲染：新手推荐 ----------
function renderRec() {
  const recs = [
    { ...GAMES.find(g => g.id === 'meeting'), badge: '剧情向', tip: '没有时间压力，点哪算哪，新人友好', cls: '' },
    { ...GAMES.find(g => g.id === 'milk'), badge: '放置党', tip: '放着不看也会自动运行，泡杯茶就行', cls: 'rec-card--apricot' },
    { ...GAMES.find(g => g.id === 'sticky'), badge: '无脑解压', tip: '点就完事，适合被需求改了第 8 版的你', cls: 'rec-card--butter' },
  ];
  const html = recs.map(r => `
    <article class="rec-card ${r.cls}" data-game="${r.id}">
      <span class="rec-card__badge">${esc(r.badge)}</span>
      <h3 class="rec-card__title">${r.icon} ${esc(r.name)}</h3>
      <p class="rec-card__desc">${esc(r.desc)}</p>
      <p class="rec-card__tip">${esc(r.tip)}</p>
    </article>
  `).join('');
  $('#rec-grid').innerHTML = html;
}

// ---------- 渲染：段子 ----------
function renderJokes() {
  const html = JOKES.map((j, i) => {
    const liked = state.likedJokes.includes(i);
    return `
    <article class="joke-card">
      <div class="joke-card__header">
        <div class="avatar avatar--${j.avatar}">${j.emoji}</div>
        <div>
          <div class="joke-card__author">${esc(j.name)}</div>
          <div class="joke-card__role">${esc(j.role)}</div>
        </div>
      </div>
      <p class="joke-card__body">${esc(j.body)}</p>
      <div class="joke-card__actions">
        <button class="action-btn ${liked ? 'action-btn--active' : ''}" data-joke="${i}" data-act="like">${liked ? '❤️' : '🤍'} <span>${liked ? Math.floor(Math.random()*200+50) : Math.floor(Math.random()*200+30)}</span></button>
        <button class="action-btn" data-joke="${i}" data-act="copy">📋 复制</button>
        <button class="action-btn" data-joke="${i}" data-act="hide">🚫 不感兴趣</button>
      </div>
    </article>
  `}).join('');
  $('#joke-grid').innerHTML = html;
}

// ---------- 游戏启动 ----------
function openGame(id) {
  const game = GAMES.find(g => g.id === id);
  if (!game) return;
  const url = game.url || `games/${game.id}.html`;
  $('#game-modal-title').textContent = `${game.icon} ${game.name}`;
  $('#game-modal-frame').src = url;
  $('#game-modal').classList.add('game-modal--show');
  state.sessionStart = Date.now();
}

function closeGame() {
  $('#game-modal').classList.remove('game-modal--show');
  $('#game-modal-frame').src = 'about:blank';
  const elapsed = Math.max(0, Math.floor((Date.now() - state.sessionStart) / 60000));
  if (elapsed > 0) {
    state.moyuMinutes += elapsed;
    saveJSON('moyu_minutes', state.moyuMinutes);
    updateFooterStats();
  }
  state.sessionStart = Date.now();
}

// ---------- 老板键 ----------
function toggleBoss(active) {
  state.bossActive = active ?? !state.bossActive;
  $('#boss-cover').classList.toggle('boss-cover--show', state.bossActive);
  if (state.bossActive) {
    // 切到伪装标题
    document.title = '周报数据 - 团队协作平台';
  } else {
    document.title = '摸鱼岛 · 团队协作看板';
  }
}

// ---------- 标签页伪装 ----------
function toggleDisguise() {
  state.disguiseMode = !state.disguiseMode;
  if (state.disguiseMode) {
    document.title = '周报 - 团队协作平台';
    showToast('已切换伪装模式，老王看不见');
  } else {
    document.title = '摸鱼岛 · 团队协作看板';
    showToast('已恢复原始状态');
  }
}

// ---------- 标签页失焦自动隐藏 ----------
let hiddenTimer = null;
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    hiddenTimer = setTimeout(() => {
      if (!state.bossActive) toggleBoss(true);
    }, 800);
  } else {
    if (hiddenTimer) clearTimeout(hiddenTimer);
  }
});

// ---------- 键盘快捷键 ----------
document.addEventListener('keydown', (e) => {
  // 老板键
  if ((e.key === 'b' || e.key === 'B') && !isInputFocused()) {
    e.preventDefault();
    toggleBoss();
  }
  // ESC 关闭
  if (e.key === 'Escape') {
    if ($('#game-modal').classList.contains('game-modal--show')) closeGame();
    else if (state.bossActive) toggleBoss(false);
  }
});

// 监听 iframe 内的 keydown（焦点在游戏里时父页面收不到）
window.addEventListener('message', (e) => {
  if (e.data && e.data.type === 'escape') {
    if ($('#game-modal').classList.contains('game-modal--show')) closeGame();
    else if (state.bossActive) toggleBoss(false);
  }
});

function isInputFocused() {
  const t = document.activeElement;
  return t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA');
}

// ---------- 搜索 ----------
let searchTimer = null;
$('#search-input').addEventListener('input', (e) => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    renderGrid(currentCat, e.target.value.trim());
  }, 200);
});

// ---------- 快速按钮 ----------
$$('.quick-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const f = btn.dataset.filter;
    const map = { relax: 'relax', brain: 'brain', rage: 'rage', text: 'text' };
    if (map[f]) {
      const catMap = { relax: 'relax', brain: 'brain', rage: 'rage' };
      if (catMap[f]) {
        currentCat = catMap[f];
        $$('#category-tabs .tab').forEach(t => t.classList.toggle('tab--active', t.dataset.cat === currentCat));
        renderGrid(currentCat);
      } else if (f === 'text') {
        $('html,body').animate({ scrollTop: $('#joke-grid').offsetTop - 80 }, 400);
      }
    }
  });
});

// ---------- 分类 Tab ----------
let currentCat = 'all';
$$('#category-tabs .tab').forEach(tab => {
  tab.addEventListener('click', () => {
    currentCat = tab.dataset.cat;
    $$('#category-tabs .tab').forEach(t => t.classList.toggle('tab--active', t === tab));
    renderGrid(currentCat, $('#search-input').value.trim());
  });
});

// ---------- 事件委托 ----------
document.addEventListener('click', (e) => {
  // 游戏卡片
  const gameCard = e.target.closest('[data-game]');
  if (gameCard) {
    openGame(gameCard.dataset.game);
    return;
  }
  // 段子互动
  const actionBtn = e.target.closest('[data-act]');
  if (actionBtn) {
    const i = parseInt(actionBtn.dataset.joke, 10);
    const act = actionBtn.dataset.act;
    if (act === 'like') {
      const idx = state.likedJokes.indexOf(i);
      if (idx > -1) state.likedJokes.splice(idx, 1);
      else state.likedJokes.push(i);
      saveJSON('moyu_liked', state.likedJokes);
      renderJokes();
    } else if (act === 'copy') {
      const text = JOKES[i].body;
      navigator.clipboard?.writeText(text).then(() => showToast('已复制到剪贴板 📋'));
    } else if (act === 'hide') {
      showToast('已隐藏，老王看不见');
    }
    return;
  }
});

// ---------- 顶部按钮 ----------
$('#boss-btn').addEventListener('click', () => toggleBoss());
$('#boss-cover').addEventListener('click', (e) => {
  if (e.target.id === 'boss-cover' || e.target.classList.contains('boss-cover__hint')) {
    toggleBoss(false);
  }
});
$('#fav-btn').addEventListener('click', () => {
  showToast(state.favorites.length + ' 个收藏');
  setTimeout(() => $('html,body').animate({ scrollTop: $('#all').offsetTop - 80 }, 400), 200);
});
$('#search-btn').addEventListener('click', () => $('#search-input').focus());
$('#game-modal-close').addEventListener('click', closeGame);

// ---------- Toast ----------
function showToast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('toast--show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('toast--show'), 2200);
}

// ---------- 底部统计 ----------
function updateFooterStats() {
  $('#footer-stats').textContent =
    `摸鱼岛 v2.6 · 已陪你安全摸鱼 ${state.moyuMinutes} 分钟 · 今日新增 ${Math.max(0, state.moyuMinutes - (state._lastMinutes || 0))} 分钟`;
  state._lastMinutes = state.moyuMinutes;
}

// ---------- 启动 ----------
renderHot();
renderGrid();
renderRec();
renderJokes();
updateFooterStats();

// 摸鱼 5 分钟里程碑彩蛋
setInterval(() => {
  if (!$('#game-modal').classList.contains('game-modal--show')) return;
  const elapsed = Math.floor((Date.now() - state.sessionStart) / 60000);
  if (elapsed > 0 && elapsed !== state._lastElapsed) {
    state._lastElapsed = elapsed;
    if (elapsed % 5 === 0) {
      showToast(`已摸鱼 ${elapsed} 分钟 · 适度休息哦`);
    }
  }
}, 30000);

/* ============================================
   滚动入场动画
   ============================================ */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('reveal--in');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -10% 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ============================================
   数字滚动（moyu 分钟数）
   ============================================ */
function animateNumber(el, from, to, duration = 800) {
  const start = performance.now();
  const step = (now) => {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = Math.floor(from + (to - from) * eased);
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
