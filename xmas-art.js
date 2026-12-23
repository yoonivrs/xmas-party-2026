/* 🎄 낙서 스타일 일러스트 + 크리스마스 네컷 프레임 (초대장과 같은 그림체) */
const XA = (() => {
  const FONT = '"Apple SD Gothic Neo","Pretendard","Noto Sans KR",sans-serif';
  const HAND = `"Gaegu", ${FONT}`, TITLE = `"Jua", ${FONT}`, PEN = `"Nanum Pen Script", ${FONT}`, INK = "#222";

  /* --- 손그림 일러스트 (SVG + 삐뚤빼뚤 필터) --- */
  const WOBBLE = `<filter id="w" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="6" xChannelSelector="R" yChannelSelector="G"/></filter>`;
  const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w * 2}" height="${h * 2}" viewBox="0 0 ${w} ${h}"><defs>${WOBBLE}</defs><g filter="url(#w)" stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`;
  const starPts = (cx, cy, R, r) => Array.from({ length: 10 }, (_, i) => { const a = Math.PI / 5 * i - Math.PI / 2, rr = i % 2 ? r : R; return `${(cx + Math.cos(a) * rr).toFixed(1)},${(cy + Math.sin(a) * rr).toFixed(1)}`; }).join(" ");
  const HEART = c => svg(100, 90, `<path d="M50 84 C22 62 7 47 7 29 C7 14 19 6 31 6 C40 6 47 12 50 20 C53 12 60 6 69 6 C81 6 93 14 93 29 C93 47 78 62 50 84 Z" fill="${c}"/><ellipse cx="28" cy="26" rx="7" ry="4" fill="#fff" stroke="none" opacity=".7" transform="rotate(-30 28 26)"/>`);
  const ART_SRC = {
    santa: svg(200, 200, `
      <path d="M45 92 C52 42 92 14 132 22 C160 28 175 52 172 78 L152 76 C148 60 136 54 124 58 C140 70 150 82 154 92 Z" fill="#e53935"/>
      <circle cx="100" cy="118" r="46" fill="#ffd9b8"/>
      <path d="M52 120 C50 168 80 192 100 192 C120 192 150 168 148 120 C136 142 120 134 100 142 C80 134 64 142 52 120 Z" fill="#fff"/>
      <ellipse cx="100" cy="155" rx="8" ry="6" fill="#c62828"/>
      <path d="M100 141 C88 128 70 130 68 144 C82 149 92 148 100 141 C108 148 118 149 132 144 C130 130 112 128 100 141 Z" fill="#fff"/>
      <circle cx="100" cy="128" r="10" fill="#ff8a80"/>
      <circle cx="82" cy="113" r="5.5" fill="${INK}" stroke="none"/><circle cx="118" cy="113" r="5.5" fill="${INK}" stroke="none"/>
      <circle cx="70" cy="128" r="9" fill="#ff8f8f" stroke="none" opacity=".75"/><circle cx="130" cy="128" r="9" fill="#ff8f8f" stroke="none" opacity=".75"/>
      <path d="M72 100 Q82 94 92 100 M108 100 Q118 94 128 100" fill="none" stroke-width="4"/>
      <path d="M73 122 Q82 128 91 122 M109 122 Q118 128 127 122" fill="none" stroke="#8e7cc3" stroke-width="3.5"/>
      <path d="M156 104 C151 116 148 122 152 128 C156 133 164 131 165 125 C166 118 161 111 156 104 Z" fill="#81d4fa" stroke-width="3.5"/>
      <rect x="38" y="78" width="124" height="26" rx="13" fill="#fff"/>
      <circle cx="170" cy="82" r="15" fill="#fff"/>`),
    tree: svg(200, 240, `
      <rect x="86" y="200" width="28" height="32" rx="4" fill="#8d5a2b"/>
      <path d="M100 112 L172 204 Q136 216 100 207 Q64 216 28 204 Z" fill="#43a047"/>
      <path d="M100 72 L156 152 Q128 162 100 154 Q72 162 44 152 Z" fill="#4caf50"/>
      <path d="M100 34 L140 104 Q120 112 100 106 Q80 112 60 104 Z" fill="#66bb6a"/>
      <path d="M58 140 Q100 162 146 136 M46 188 Q100 206 158 182" fill="none" stroke="#e53935" stroke-width="6"/>
      <circle cx="86" cy="84" r="4.5" fill="${INK}" stroke="none"/><circle cx="114" cy="84" r="4.5" fill="${INK}" stroke="none"/>
      <path d="M90 94 Q100 102 110 94" fill="none" stroke-width="4"/>
      <circle cx="76" cy="126" r="8" fill="#ffd54f"/><circle cx="128" cy="122" r="8" fill="#42a5f5"/>
      <circle cx="70" cy="172" r="8" fill="#f48fb1"/><circle cx="104" cy="178" r="8" fill="#e53935"/><circle cx="140" cy="168" r="8" fill="#ffd54f"/>
      <polygon points="${starPts(100, 30, 24, 11)}" fill="#ffd54f"/>`),
    gift: svg(200, 200, `
      <rect x="36" y="88" width="128" height="98" rx="6" fill="#42a5f5"/>
      <circle cx="60" cy="120" r="7" fill="#fff" stroke="none"/><circle cx="140" cy="150" r="7" fill="#fff" stroke="none"/><circle cx="62" cy="166" r="6" fill="#fff" stroke="none"/><circle cx="136" cy="112" r="6" fill="#fff" stroke="none"/>
      <rect x="26" y="66" width="148" height="30" rx="6" fill="#64b5f6"/>
      <rect x="88" y="66" width="24" height="120" fill="#e53935"/>
      <path d="M100 66 C70 26 42 46 66 66 Z" fill="#e53935"/><path d="M100 66 C130 26 158 46 134 66 Z" fill="#e53935"/>
      <circle cx="100" cy="63" r="9" fill="#ff7043"/>
      <circle cx="78" cy="136" r="4.5" fill="${INK}" stroke="none"/><circle cx="122" cy="136" r="4.5" fill="${INK}" stroke="none"/>
      <path d="M90 148 Q100 158 110 148" fill="none" stroke-width="4"/>`),
    ornament: svg(100, 150, `
      <path d="M50 4 L50 42" stroke-width="3"/>
      <rect x="39" y="40" width="22" height="15" rx="3" fill="#ffd54f"/>
      <circle cx="50" cy="96" r="42" fill="#ce93d8"/>
      <path d="M12 88 L25 99 L38 88 L50 99 L62 88 L75 99 L88 88" fill="none" stroke="#fff" stroke-width="6"/>
      <ellipse cx="34" cy="74" rx="9" ry="5" fill="#fff" stroke="none" opacity=".8" transform="rotate(-35 34 74)"/>`),
    star: svg(100, 100, `<polygon points="${starPts(50, 52, 44, 20)}" fill="#ffd54f"/>`),
    heartPink: HEART("#f7a8c8"),
    heartRed: HEART("#e53935")
  };
  const ART = {};
  const loadImg = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; });
  const artReady = Promise.all(Object.entries(ART_SRC).map(async ([k, s]) => { ART[k] = await loadImg("data:image/svg+xml;charset=utf-8," + encodeURIComponent(s)); }));
  const fontsReady = Promise.all([document.fonts.load(`60px "Jua"`), document.fonts.load(`700 40px "Gaegu"`), document.fonts.load(`40px "Nanum Pen Script"`), document.fonts.load(`500 60px "Mulish"`)]).catch(() => {});
  const TXT = "크리스마스 네컷 하루 지난 윤서네 선물교환 파티 2026. 12. 26 ♥ 1234 merry christmas yoonseo'26";
  const glyphsReady = Promise.all(['60px "Jua"', '700 40px "Gaegu"', '40px "Nanum Pen Script"', '500 60px "Mulish"'].map(f => document.fonts.load(f, TXT))).catch(() => {});
  const ready = Promise.all([artReady, fontsReady, glyphsReady]);

  /* --- 낙서 도구 --- */
  function seeded(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function wobblyPath(x, pts) {
    const n = pts.length, mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    x.beginPath(); const s = mid(pts[n - 1], pts[0]); x.moveTo(s[0], s[1]);
    for (let i = 0; i < n; i++) { const p = pts[i], m = mid(p, pts[(i + 1) % n]); x.quadraticCurveTo(p[0], p[1], m[0], m[1]); }
    x.closePath();
  }
  function rectPts(X, Y, w, h, rnd, j = 8, step = 70) {
    const pts = [];
    const edge = (x1, y1, x2, y2) => { const n = Math.max(2, Math.round(Math.hypot(x2 - x1, y2 - y1) / step));
      for (let i = 0; i < n; i++) { const t = i / n; pts.push([x1 + (x2 - x1) * t + (rnd() - .5) * j, y1 + (y2 - y1) * t + (rnd() - .5) * j]); } };
    edge(X, Y, X + w, Y); edge(X + w, Y, X + w, Y + h); edge(X + w, Y + h, X, Y + h); edge(X, Y + h, X, Y);
    return pts;
  }
  function sketch(x, pts, fill, lw = 7) {
    x.lineJoin = x.lineCap = "round";
    wobblyPath(x, pts); if (fill) { x.fillStyle = fill; x.fill(); }
    x.strokeStyle = INK; x.lineWidth = lw; x.stroke();
    x.save(); x.translate(2.5, -2); x.lineWidth = lw * .35; wobblyPath(x, pts.map(([a, b], i) => [a + (i % 3 - 1) * 2, b + ((i + 1) % 3 - 1) * 2])); x.stroke(); x.restore();
  }
  function art(x, key, X, Y, w, h, rot = 0) {
    if (!ART[key]) return; x.save(); x.translate(X + w / 2, Y + h / 2); x.rotate(rot); x.drawImage(ART[key], -w / 2, -h / 2, w, h); x.restore();
  }
  function swirl(x, cx, cy, len, r, rot, color = "#5c9e3a") {
    x.save(); x.translate(cx, cy); x.rotate(rot); x.beginPath();
    for (let t = 0; t <= 1.001; t += .01) { const a = t * Math.PI * 6, px = t * len + Math.cos(a) * r, py = Math.sin(a) * r; t ? x.lineTo(px, py) : x.moveTo(px, py); }
    x.strokeStyle = color; x.lineWidth = 4; x.lineCap = "round"; x.stroke(); x.restore();
  }
  function flake(x, cx, cy, r) {
    for (const [col, lw] of [[INK, 8], ["#fff", 4]]) { x.strokeStyle = col; x.lineWidth = lw; x.lineCap = "round"; x.beginPath();
      for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3; x.moveTo(cx - Math.cos(a) * r, cy - Math.sin(a) * r); x.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); }
      x.stroke(); }
  }
  const graphemes = t => (window.Intl && Intl.Segmenter ? [...new Intl.Segmenter("ko", { granularity: "grapheme" }).segment(t)].map(g => g.segment) : [...t]);
  function scrawl(x, text, X, Y, o = {}) {
    const { size = 40, font = HAND, weight = 700, color = INK, maxW = Infinity, align = "center", j = 1, rnd = Math.random } = o;
    const items = []; let total = 0;
    for (const ch of graphemes(String(text))) {
      const s = size * (1 + (rnd() - .5) * .24 * j); x.font = `${weight} ${s}px ${font}`;
      const w = ch === " " ? Math.max(x.measureText(ch).width, s * .32) : x.measureText(ch).width, gap = ch === " " ? 0 : (rnd() - .5) * 5 * j;
      items.push({ ch, s, w, gap, r: (rnd() - .5) * .3 * j, dy: (rnd() - .5) * 12 * j }); total += w + gap;
    }
    const k = Math.min(1, maxW / total), slope = (rnd() - .5) * .05 * j;
    const start = align === "center" ? X - total * k / 2 : X; let cx = start;
    for (const it of items) {
      if (it.ch !== " ") { x.save(); x.translate(cx + it.w * k / 2, Y + it.dy * k + (cx - start) * slope); x.rotate(it.r);
        x.font = `${weight} ${it.s * k}px ${font}`; x.textAlign = "center"; x.textBaseline = "alphabetic"; x.fillStyle = color; x.fillText(it.ch, 0, 0); x.restore(); }
      cx += (it.w + it.gap) * k;
    }
    return { start, end: cx };
  }
  function cover(x, img, X, Y, w, h) {
    const iw0 = img.videoWidth || img.naturalWidth || img.width, ih0 = img.videoHeight || img.naturalHeight || img.height;
    const r = Math.max(w / iw0, h / ih0), iw = iw0 * r, ih = ih0 * r;
    x.drawImage(img, X + (w - iw) / 2, Y + (h - ih) / 2, iw, ih);
  }

  /* --- 📸 크리스마스 네컷 프레임 (600 x 1800) --- */
  const SLOT = { x: 46, w: 508, h: 312, gap: 40, y0: 184 };
  const SLOT_RATIO = SLOT.w / SLOT.h;
  function drawStrip(c, shots = [], o = {}) {
    const W = 600, H = 1800; c.width = W; c.height = H;
    const x = c.getContext("2d"), rnd = seeded(o.seed || 1226);
    x.save();
    x.fillStyle = "#d9f3a0"; x.fillRect(0, 0, W, H);
    // 배경 낙서
    flake(x, 300, 22, 12); flake(x, 24, 160, 12); flake(x, 578, 860, 13); flake(x, 22, 1230, 12); flake(x, 580, 1770, 11);
    swirl(x, 528, 150, 40, 8, -.4); swirl(x, 8, 905, 34, 7, 1.2); swirl(x, 545, 1590, 40, 8, 2.4);

    // 헤더: 하트 + "크리스마스 네컷" + 파란펜 낙서
    art(x, "heartPink", 8, 16, 78, 70, -.2); art(x, "heartRed", 516, 22, 76, 68, .22);
    x.textAlign = "center"; x.textBaseline = "middle"; x.lineJoin = "round";
    const title = [...(o.title || "크리스마스 네컷")];
    const fs = 64; x.font = `${fs}px ${TITLE}`;
    const widths = title.map(ch => ch === " " ? fs * .35 : x.measureText(ch).width + 2);
    let tx = W / 2 - widths.reduce((a, b) => a + b, 0) / 2;
    title.forEach((ch, i) => {
      if (ch !== " ") { x.save(); x.translate(tx + widths[i] / 2, 112 + (rnd() - .5) * 12); x.rotate((rnd() - .5) * .28); x.font = `${fs * (1 + (rnd() - .5) * .15)}px ${TITLE}`;
        x.lineWidth = 10; x.strokeStyle = INK; x.strokeText(ch, 0, 0); x.fillStyle = "#fde6ae"; x.fillText(ch, 0, 0); x.restore(); }
      tx += widths[i];
    });
    x.save(); x.translate(168, 52); x.rotate(-.14);
    scrawl(x, o.scribble || "하루 지난", 0, 0, { size: 40, font: PEN, weight: 400, color: "#1e63d6", rnd }); x.restore();

    // 사진 4칸 (분홍 삐뚤 테두리)
    for (let i = 0; i < 4; i++) {
      const y = SLOT.y0 + i * (SLOT.h + SLOT.gap), sw = SLOT.w, sh = SLOT.h;
      x.save(); x.translate(W / 2, y + sh / 2); x.rotate(i % 2 ? .012 : -.012);
      sketch(x, rectPts(-sw / 2 - 13, -sh / 2 - 13, sw + 26, sh + 26, rnd, 9, 60), "#f6a9c6", 6);
      x.save(); x.beginPath(); x.rect(-sw / 2, -sh / 2, sw, sh); x.clip();
      if (shots[i]) cover(x, shots[i], -sw / 2, -sh / 2, sw, sh);
      else { x.fillStyle = "#fbd6e4"; x.fillRect(-sw / 2, -sh / 2, sw, sh);
        scrawl(x, `${i + 1}`, 0, 22, { size: 70, color: "rgba(34,34,34,.25)", rnd }); }
      x.restore();
      x.strokeStyle = INK; x.lineWidth = 4; x.strokeRect(-sw / 2, -sh / 2, sw, sh);
      x.restore();
    }

    // 스티커 데코
    art(x, "star", 506, 150, 62, 62, .25);
    art(x, "ornament", 10, 490, 54, 82, .12);
    art(x, "tree", 500, 1100, 86, 103, .08);
    art(x, "star", 16, 1205, 46, 46, -.3);
    art(x, "gift", 494, 1470, 92, 92, .12);

    // 하단: 산타 + 문구
    art(x, "santa", 4, 1578, 205, 205, -.1);
    scrawl(x, o.line1 || "윤서네 선물교환 파티", 395, 1668, { size: 44, maxW: 360, rnd });
    scrawl(x, o.line2 || "2026. 12. 26 ♥", 395, 1735, { size: 46, font: PEN, weight: 400, color: "#e53935", maxW: 360, rnd });
    x.restore();
  }

  /* --- 🌲 트리 네컷 프레임 (1080 x 1080) : 1·2·3단 + 기둥이 촬영칸 --- */
  const EN = '"Mulish","Avenir Next","Helvetica Neue",Arial,sans-serif';
  const TREE = [
    { poly: [[330, 275], [530, 150], [680, 272]], box: [330, 150, 680, 275] },          // 1 꼭대기
    { poly: [[530, 200], [820, 495], [240, 485]], box: [240, 265, 820, 495] },          // 2 가운데
    { poly: [[530, 370], [880, 700], [140, 690]], box: [140, 480, 880, 700] },          // 3 아래
    { poly: [[445, 682], [565, 682], [574, 884], [436, 892]], box: [436, 682, 574, 892] } // 4 기둥
  ];
  const TREE_RATIOS = TREE.map(t => (t.box[2] - t.box[0]) / (t.box[3] - t.box[1]));
  function polyPath(x, pts) { x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath(); }
  function drawTree(c, shots = [], o = {}) {
    c.width = 1080; c.height = 1080;
    const x = c.getContext("2d"), rnd = seeded(o.seed || 77);
    x.save(); x.scale(1.08, 1.08);
    x.fillStyle = "#fff"; x.fillRect(0, 0, 1000, 1000);
    // 위·아래 빨간 글씨 (가장자리에서 잘리게)
    x.fillStyle = "#d9443a"; x.textBaseline = "alphabetic"; x.textAlign = "left"; x.font = `500 68px ${EN}`;
    x.fillText("merry merry", -26, 92); x.fillText("merry merry", 850, 92);
    x.fillText("stmas", -6, 968); x.fillText("christmas christmas", 590, 968);
    // 사인 (타원 + 손글씨)
    x.save(); x.translate(318, 945); x.rotate(-.04);
    x.beginPath(); x.ellipse(0, 0, 70, 24, 0, 0, Math.PI * 2); x.strokeStyle = "#c0392b"; x.lineWidth = 2.2; x.stroke();
    x.fillStyle = "#555"; x.font = `400 32px ${PEN}`; x.textAlign = "center"; x.fillText(o.sign || "yoonseo'26", 0, 9); x.restore();
    // 촬영칸: 기둥 → 3단 → 2단 → 1단 순서로 겹쳐 그림
    [3, 2, 1, 0].forEach(i => {
      const t = TREE[i], [bx, by, bx2, by2] = t.box, bw = bx2 - bx, bh = by2 - by;
      x.save(); polyPath(x, t.poly); x.clip();
      if (shots[i]) { x.fillStyle = "#fff"; x.fill(); cover(x, shots[i], bx, by, bw, bh); }
      else if (i === 3) {
        x.fillStyle = "#9c4a32"; x.fillRect(bx - 10, by - 10, bw + 20, bh + 30);
        x.strokeStyle = "#d9b8a8"; x.lineWidth = 2;
        for (let r = 0, y = by; y < by2 + 20; r++, y += 16) { x.beginPath(); x.moveTo(bx - 10, y); x.lineTo(bx2 + 10, y); x.stroke();
          for (let xx = bx - 10 + (r % 2) * 22; xx < bx2 + 10; xx += 44) { x.beginPath(); x.moveTo(xx, y); x.lineTo(xx, y + 16); x.stroke(); } }
      } else {
        const g = x.createLinearGradient(0, by - 40, 0, by2); g.addColorStop(0, "#8bbf5a"); g.addColorStop(1, "#5d9a37");
        x.fillStyle = g; x.fillRect(bx - 200, by - 200, bw + 400, bh + 400);
        x.strokeStyle = "rgba(40,80,20,.28)"; x.lineWidth = 1.4;
        for (let k = 0; k < 900; k++) { const px = bx - 100 + rnd() * (bw + 200), py = by - 120 + rnd() * (bh + 140);
          x.beginPath(); x.moveTo(px, py); x.lineTo(px + (rnd() - .5) * 4, py - 4 - rnd() * 6); x.stroke(); }
      }
      if (!shots[i]) { x.fillStyle = "rgba(255,255,255,.55)"; x.font = `800 ${i === 0 ? 70 : 90}px ${EN}`; x.textAlign = "center";
        x.fillText(String(i + 1), (bx + bx2) / 2 + (i === 3 ? 4 : 0), i === 0 ? 255 : (by + by2) / 2 + 32); }
      x.restore();
    });
    // 꼭대기 빨간 방울
    x.fillStyle = "#e03a2f"; x.beginPath(); x.ellipse(530, 122, 33, 31, .2, 0, Math.PI * 2); x.fill();
    // 오른쪽 초록 문구
    x.fillStyle = "#3f8a3a"; x.textAlign = "left"; x.font = `500 32px ${EN}`;
    x.fillText(o.side1 || "merry", 668, 300); x.fillText(o.side2 || "christmas", 702, 336);
    x.restore();
  }

  return { ready, ART, drawStrip, drawTree, TREE_RATIOS, SLOT_RATIO, seeded, scrawl, sketch, rectPts, art, flake, swirl, HAND, TITLE, PEN, INK };
})();
