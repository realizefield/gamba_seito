/* =========================================================
   流れで覚える世界史（共通テスト対策） ― データ部分
   単元は units/swNN.js に1ファイルずつ。node build.js で index.html ができます。
   書き方：
     [[語句]]         … 赤シートで隠れる重要語句（タップで説明）
     [[表示=見出し語]] … 表示と、説明の見出し語がちがうとき
     ((語句))         … 隠さないが、タップで説明が出る語句
     {漢字:よみ}       … ふりがな
     **太字**
   各カード：h 見出し / p 説明文 / sim さわれる図解の名前（SIMS） / point ここが大事 / exam 入試ポイント
            talk2 会話（["T",めたん] ["S",ソラ]） / fig 図
   4択：c の最初が正解（表示時にシャッフル）。t:"k" は共通テスト形式。正誤問題は fixed:1 と a=正解の番号。
   用語は各単元ファイルの Object.assign(TERMS,{...}) に書く（r 読み / c 種類 / d 説明 / y 年 / ev できごと / tip 入試 / rel 関連 / more）。
   音声：VOICEVOX:四国めたん（tools/gen-audio.js）
   ========================================================= */

const UNITS = [];
const SIMS = {};
const TERMS = {};
const GROUPS = [
  ["1章 オリエント", u => u.no <= 7],
  ["2章 古代アジア", u => u.no >= 8 && u.no <= 11],
  ["3章 東アジア", u => u.no >= 12 && u.no <= 22],
  ["4章 イスラーム", u => u.no >= 23 && u.no <= 28],
  ["5章 中世ヨーロッパ", u => u.no >= 29 && u.no <= 35],
  ["6章 近世ヨーロッパ", u => u.no >= 36 && u.no <= 41],
  ["7章 近代欧米", u => u.no >= 42 && u.no <= 49],
  ["8章 国民国家", u => u.no >= 50 && u.no <= 55],
  ["9章 アジアの動揺", u => u.no >= 56 && u.no <= 59],
  ["10章 帝国主義", u => u.no >= 60 && u.no <= 63],
  ["11章 世界大戦", u => u.no >= 64 && u.no <= 74],
  ["12章 冷戦と現代", u => u.no >= 75 && u.no <= 82],
  ["13章 テーマ史", u => u.no >= 83]
];
/* さわれる図解の小道具 */
const SV = {
  q: (el, s) => el.querySelector(s),
  qa: (el, s) => [...el.querySelectorAll(s)],
  msg: (el, t) => { const m = el.querySelector(".simmsg"); if (m) m.innerHTML = t; },
  /* 「◀ もどる」「次へ ▶」で段階を進める図解。draw(i) で図を変え、M[i] を下に出す */
  steps: (el, M, draw) => { let i = 0; const go = () => { draw(i); SV.msg(el, M[i]); };
    el.addEventListener("click", ev => { const b = ev.target.closest("[data-st]"); if (!b) return;
      if (b.dataset.st === "next" || b.dataset.st === "prev") { i = Math.max(0, Math.min(M.length - 1, i + (b.dataset.st === "next" ? 1 : -1))); go(); } });
    go(); },
  stepBtns: `<div class="simctl"><button data-st="prev">◀ もどる</button><button data-st="next" class="on">次へ ▶</button></div><p class="simmsg"></p>`
};
/* 読み上げ用の文（アプリと tools/gen-audio.js で共通） */
const VOICE = {
  say(x) {
    const st = s => s.replace(/\{([^:{}]+):[^{}]+\}/g, "$1").replace(/\*\*/g, "");
    const rd = (t, k) => { const key = k || st(t); return TERMS[key] && !k && st(t) === key ? TERMS[key].r.replace(/（.*?）/g, "") : t; };
    return x.replace(/\[\[(.+?)\]\]/g, (m, a) => { const [t, k] = a.split("="); return rd(t, k); })
      .replace(/\(\((.+?)\)\)/g, (m, a) => { const [t, k] = a.split("="); return rd(t, k); })
      .replace(/\{([^:{}]+):([^{}]+)\}/g, "$2").replace(/\*\*/g, "").replace(VOICE.nre(), m => m.replace(/[＝=]/g, "")).replace(/→/g, "、").replace(/[＝=]/g, "は、")
      .replace(/[「」『』（）()【】]/g, " ").replace(/[〜～]/g, "から").replace(/(\d)歩/g, "$1ぶ").replace(/(\d)束/g, "$1そく").replace(/(\d)把/g, "$1わ")
      .replace(/(^|[^\u4e00-\u9fff])前(\d)/g, "$1きげんぜん$2").replace(/X/g, "エックス").replace(/Y/g, "ワイ").replace(/Z/g, "ゼット")
      .replace(VOICE.re(), (m, o, all) => { const K = /[\u4e00-\u9fff々]/; return K.test(all[o - 1] || "") || K.test(all[o + m.length] || "") ? m : VOICE.yomi[m]; });
  },
  /* ＝でつないだカタカナの人名・地名（用語集の見出し＋names）は＝を読まない */
  names: ["マルクス＝アウレリウス", "ホモ＝サピエンス", "シルク＝ロード"],
  nre() {
    if (!VOICE._nre) { const a = VOICE.names.concat(Object.keys(TERMS).filter(k => /＝/.test(k)));
      VOICE._nre = new RegExp(a.sort((x, y) => y.length - x.length).map(k => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"), "g"); }
    VOICE._nre.lastIndex = 0; return VOICE._nre;
  },
  /* 印のない語も、用語集の読みで読む（前後が漢字のときは熟語の一部なので読み替えない） */
  extra: { "ハンムラビ法典": "はんむらびほうてん" },
  re() {
    if (!VOICE._re) { VOICE.yomi = Object.assign({}, VOICE.extra);
      for (const k in TERMS) if (/[\u4e00-\u9fff]/.test(k) && !/[（(]/.test(k)) VOICE.yomi[k] = TERMS[k].r.replace(/（.*?）/g, "");
      VOICE._re = new RegExp(Object.keys(VOICE.yomi).sort((a, b) => b.length - a.length).map(k => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"), "g"); }
    VOICE._re.lastIndex = 0; return VOICE._re;
  },
  sentences(s) {
    const out = [];
    const push = (txt, label) => { (txt.match(/[^。！？]+[。！？]?/g) || []).forEach((x, i) => { if (x.trim()) out.push({ t: x.trim(), label: i === 0 ? label : "" }); }); };
    s.p.forEach(p => push(p, "")); if (s.point) push(s.point, "ここが大事"); if (s.exam) push(s.exam, "入試ポイント"); return out;
  }
};


