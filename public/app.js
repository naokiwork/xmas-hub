(() => {
  'use strict';

  const $ = (s) => document.querySelector(s);
  const BASE = 'naokiondawork.workers.dev';

  // まとめるアプリ一覧
  const APPS = [
    {
      id: 'tree', e: '🌟', name: 'わたしのクリスマスツリー', url: `https://xmas-tree.${BASE}/`, img: '/img/tree.jpg',
      desc: 'オーナメントをドラッグして自分だけのツリーを飾りつけ。星と電飾を灯して、プレゼントを開けるとクリスマス占い。URLでツリーをシェアできます。',
      tags: ['solo'],
    },
    {
      id: 'card', e: '💌', name: '動くクリスマスカードメーカー', url: `https://xmas-card.${BASE}/`, img: '/img/card.jpg',
      desc: '4つの動くシーンからえらんでメッセージを書くだけ。受け取った人が封筒をタップすると、音楽といっしょにカードが開きます。LINEで送れます。',
      tags: ['solo', 'group'],
    },
    {
      id: 'santa', e: '🎁', name: 'プレゼント交換くじ', url: `https://xmas-secret-santa.${BASE}/`, img: '/img/santa.jpg',
      desc: '参加者の名前を入れると、ひとりずつ専用リンクができます。開くと演出つきで「自分が渡す相手」だけが出る、シークレットサンタのくじ。',
      tags: ['group'],
    },
    {
      id: 'snowman', e: '⛄', name: '雪だるまころがし', url: `https://xmas-snowman.${BASE}/`, img: '/img/snowman.jpg',
      desc: '雪原で雪玉をころがすと、雪がくっついて大きくなる。体と頭を重ねて、帽子やマフラーで飾ったら画像で保存。',
      tags: ['solo'],
    },
    {
      id: 'route', e: '🛷', name: '今夜のサンタ便', url: `https://xmas-santa-route.${BASE}/`, img: '/img/route.jpg',
      desc: '夜明けまでに、すべての家をひと筆でまわる一筆書きパズル。毎日みんな同じ盤面なので、タイムを友だちと競えます。',
      tags: ['solo', 'daily'],
    },
    {
      id: 'shared', e: '🎄', name: 'みんなで飾る合同ツリー', url: `https://xmas-shared-tree.${BASE}/`, img: '/img/shared.jpg',
      desc: '今ページを開いている人みんなで、ひとつのツリーを飾ります。あなたの飾りはすぐに全員の画面へ。星をタップするとキラキラが届きます。',
      tags: ['group'],
    },
    {
      id: 'advent', e: '🗓️', name: 'アドベントカレンダー', url: `https://xmas-advent.${BASE}/`, img: '/img/advent.jpg',
      desc: '12月1日から25日まで、毎日ひとつ扉があけられます。中にはクリスマスの豆知識と、今日のちいさなミッション。',
      tags: ['solo', 'daily'],
    },
    {
      id: 'drop', e: '🎯', name: 'プレゼント・ドロップ', url: `https://xmas-present-drop.${BASE}/`, img: '/img/present-drop.jpg',
      desc: '空飛ぶそりから、タイミングよくタップしてプレゼントをえんとつへ。まん中に入ればパーフェクト、続けて入ればコンボ。',
      tags: ['solo'],
    },
    {
      id: 'bell', e: '🔔', name: 'ハンドベル合奏', url: `https://xmas-handbell.${BASE}/`, img: '/img/handbell.jpg',
      desc: '9つのベルをタップして演奏。曲をえらぶと次のベルが光るので、ジングルベルやきよしこの夜がすぐにひけます。',
      tags: ['solo', 'group'],
    },
    {
      id: 'flake', e: '❄️', name: '雪の結晶メーカー', url: `https://xmas-snowflake.${BASE}/`, img: '/img/snowflake.jpg',
      desc: '折った紙を指でなぞって切ると、ひらいた雪の結晶がすぐに見られます。できた結晶は画像で保存。',
      tags: ['solo'],
    },
  ];
  const TAG = { solo: ['🧑 ひとりで', ''], group: ['👨‍👩‍👧 みんなで', 'group'], daily: ['📅 毎日', 'daily'] };

  // ---------------- 一覧 ----------------
  const grid = $('#grid');
  function render(filter) {
    grid.textContent = '';
    APPS.forEach((a, i) => {
      if (filter !== 'all' && !a.tags.includes(filter)) return;
      const li = document.createElement('li');
      const link = document.createElement('a');
      link.className = 'app';
      link.href = a.url;
      link.style.animationDelay = `${grid.children.length * 0.06}s`;
      link.innerHTML = `
        <div class="thumb">
          <img loading="lazy" width="800" height="420" alt="">
          <span class="ribbon-v"></span><span class="ribbon-h"></span>
          <span class="num">${i + 1}</span>
        </div>
        <div class="body">
          <div class="title"><span class="e"></span><span class="n"></span></div>
          <p class="desc"></p>
          <div class="tags"></div>
          <span class="play">あそぶ →</span>
        </div>`;
      link.querySelector('img').src = a.img;
      link.querySelector('img').alt = `${a.name}の画面`;
      link.querySelector('.e').textContent = a.e;
      link.querySelector('.n').textContent = a.name;
      link.querySelector('.desc').textContent = a.desc;
      const tags = link.querySelector('.tags');
      a.tags.forEach((t) => {
        const s = document.createElement('span');
        s.className = `tag ${TAG[t][1]}`;
        s.textContent = TAG[t][0];
        tags.appendChild(s);
      });
      li.appendChild(link);
      grid.appendChild(li);
    });
  }
  document.querySelectorAll('.filter').forEach((b) => b.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    render(b.dataset.f);
  }));
  render('all');

  // ---------------- 日本時間の日付 ----------------
  const jst = new Date(Date.now() + 9 * 3600e3);
  const y = jst.getUTCFullYear(), m = jst.getUTCMonth() + 1, d = jst.getUTCDate();

  // 今日のおすすめ（日付ごとに入れかわる）
  const pick = APPS[(y * 372 + m * 31 + d) % APPS.length];
  $('#pickCard').href = pick.url;
  $('#pickImg').src = pick.img;
  $('#pickImg').alt = `${pick.name}の画面`;
  $('#pickName').textContent = `${pick.e} ${pick.name}`;
  $('#pickText').textContent = pick.desc;

  // クリスマスまでのカウントダウン
  const cd = $('#countdown');
  const today = Date.UTC(y, m - 1, d);
  let xmasYear = y;
  if (m === 12 && d > 25) xmasYear = y + 1;
  const days = Math.round((Date.UTC(xmasYear, 11, 25) - today) / 86400e3);
  if (m === 12 && d === 25) cd.textContent = '🎄 メリークリスマス！ 🎄';
  else if (m === 12 && d === 24) cd.textContent = '🌙 今夜はクリスマス・イブ！';
  else {
    cd.textContent = '';
    cd.append('クリスマスまで あと');
    const b = document.createElement('b');
    b.textContent = days;
    cd.append(b, '日');
  }

  // ---------------- 雪 ----------------
  const cv = $('#snow'), ctx = cv.getContext('2d');
  let flakes = [];
  function resize() {
    const r = Math.min(devicePixelRatio || 1, 2);
    cv.width = innerWidth * r;
    cv.height = innerHeight * r;
    ctx.setTransform(r, 0, 0, r, 0, 0);
    flakes = Array.from({ length: Math.round(innerWidth / 10) }, () => ({
      x: Math.random() * innerWidth, y: Math.random() * innerHeight, r: 0.8 + Math.random() * 2.4, v: 0.3 + Math.random() * 0.9, s: Math.random() * 6,
    }));
  }
  function snow() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    ctx.fillStyle = 'rgba(255,255,255,.75)';
    for (const f of flakes) {
      f.y += f.v;
      f.s += 0.01;
      f.x += Math.sin(f.s) * 0.3;
      if (f.y > innerHeight + 4) { f.y = -4; f.x = Math.random() * innerWidth; }
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(snow);
  }
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    addEventListener('resize', resize);
    resize();
    snow();
  }
})();
