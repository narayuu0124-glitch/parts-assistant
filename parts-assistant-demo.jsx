import { useState, useRef, useEffect } from "react";

const ORING_IMG = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBAUEBAYFBQUGBgYHCQ4JCQgICRINDQoOFRIWFhUSFBQXGiEcFxgfGRQUHScdHyIjJSUlFhwpLCgkKyEkJST/2wBDAQYGBgkICREJCREkGBQYJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCT/wAARCAEbAZADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD6pooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooqKW7t4BmWeKP/AH3A/nQBLRWVP4s0C2/1us2Cn089c/zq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";

const INITIAL_DB = {
  "ABC-100": {
    name: "汎用コンプレッサーユニット ABC-100",
    parts: [
      { id: "P-001", name: "Oリング（大）", qty: 3, category: "シール類", img: ORING_IMG, note: "圧縮部用" },
      { id: "P-002", name: "Oリング（小）", qty: 5, category: "シール類", img: "", note: "配管接続部用" },
      { id: "P-003", name: "エアフィルター", qty: 1, category: "フィルター類", img: "", note: "吸気口取付" },
      { id: "P-004", name: "潤滑オイル 500ml", qty: 2, category: "消耗品", img: "", note: "純正品を使用" },
      { id: "P-005", name: "ドレンバルブ", qty: 1, category: "バルブ類", img: "", note: "タンク下部" },
    ]
  },
  "ABC-200": {
    name: "高圧コンプレッサーユニット ABC-200",
    parts: [
      { id: "P-010", name: "高圧Oリング", qty: 4, category: "シール類", img: "", note: "高温高圧対応品" },
      { id: "P-011", name: "安全弁", qty: 1, category: "バルブ類", img: "", note: "設定圧確認必須" },
      { id: "P-012", name: "ベルト（Vベルト）", qty: 2, category: "駆動部品", img: "", note: "B型38インチ" },
    ]
  },
  "XYZ-50": {
    name: "小型真空ポンプ XYZ-50",
    parts: [
      { id: "P-020", name: "ダイヤフラム", qty: 2, category: "消耗品", img: "", note: "ゴム製・要定期交換" },
      { id: "P-021", name: "吸気フィルター", qty: 1, category: "フィルター類", img: "", note: "" },
    ]
  },
};

const CATEGORY_COLORS = {
  "シール類":   { bg: "#e8f4f8", text: "#2c7a9e", border: "#a8d4e8" },
  "フィルター類": { bg: "#f0f8e8", text: "#4a8a2c", border: "#b0d890" },
  "バルブ類":   { bg: "#f8eef8", text: "#7a2c8a", border: "#d0a0d8" },
  "消耗品":    { bg: "#fef8e8", text: "#9a7a0a", border: "#e8d080" },
  "駆動部品":   { bg: "#fef0e8", text: "#8a4a0a", border: "#e8b880" },
  "計測器":    { bg: "#e8eef8", text: "#2c4a9e", border: "#a0b8e8" },
};
const CATEGORIES = Object.keys(CATEGORY_COLORS);
const ADMIN_PASS = "1234";

// ─── 小コンポーネント ───────────────────────────────────────
function Badge({ cat }) {
  const c = CATEGORY_COLORS[cat] || { bg: "#f5f5f5", text: "#555", border: "#ddd" };
  return (
    <span style={{ background: c.bg, color: c.text, border: `1px solid ${c.border}`, borderRadius: 12, padding: "3px 10px", fontSize: 11, fontWeight: 600 }}>
      {cat}
    </span>
  );
}

function PartImg({ src, alt, style }) {
  return src
    ? <img src={src} alt={alt} style={{ objectFit: "contain", ...style }} />
    : <div style={{ display: "flex", alignItems: "center", justifyContent: "center", color: "#bbb", fontSize: 13, ...style }}>📷 写真なし</div>;
}

// ─── メインコンポーネント ───────────────────────────────────
export default function App() {
  const [db, setDb] = useState(INITIAL_DB);
  const [storageReady, setStorageReady] = useState(false);

  // ── ストレージからデータ読み込み ──
  useEffect(() => {
    (async () => {
      try {
        const saved = await window.storage.get("partsdb");
        if (saved?.value) setDb(JSON.parse(saved.value));
        const savedPass = await window.storage.get("adminpass");
        if (savedPass?.value) setAdminPass(savedPass.value);
      } catch {}
      setStorageReady(true);
    })();
  }, []);

  // ── dbが変わったら自動保存 ──
  useEffect(() => {
    if (!storageReady) return;
    (async () => {
      try { await window.storage.set("partsdb", JSON.stringify(db)); } catch {}
    })();
  }, [db, storageReady]);
  const [mode, setMode] = useState("search"); // "search" | "admin"
  const [adminStep, setAdminStep] = useState("lock"); // "lock" | "top" | "model" | "part"
  const [passInput, setPassInput] = useState("");
  const [passError, setPassError] = useState(false);

  // 検索モード
  const [query, setQuery] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedPart, setSelectedPart] = useState(null);
  const [checkedParts, setCheckedParts] = useState({});
  const [filterCat, setFilterCat] = useState("すべて");

  // 管理者モード
  const [adminPass, setAdminPass] = useState("1234");
  const [adminView, setAdminView] = useState("modelList"); // "modelList"|"partList"|"editModel"|"editPart"|"newPart"|"changePass"
  const [selectedModel, setSelectedModel] = useState(null);
  const [editingPart, setEditingPart] = useState(null);
  const [modelForm, setModelForm] = useState({ code: "", name: "" });
  const [passForm, setPassForm] = useState({ current: "", next: "", confirm: "" });
  const [passChangeMsg, setPassChangeMsg] = useState("");
  const imgInputRef = useRef();

  const modelCodes = Object.keys(db);

  // ── 検索 ──
  const handleSearch = async () => {
    const input = query.trim().toUpperCase();
    setError(""); setResult(null); setCheckedParts({}); setFilterCat("すべて");
    if (!input) { setError("型式を入力してください"); return; }
    setLoading(true);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514", max_tokens: 200,
          system: `あなたは機械部品管理システムです。ユーザーの入力から以下の型式を特定してください。\n利用可能な型式: ${modelCodes.join(", ")}\nJSON形式のみで返してください: {"matched":"型式コード"} または {"matched":null}`,
          messages: [{ role: "user", content: `型式: ${input}` }]
        })
      });
      const data = await res.json();
      const text = data.content?.map(b => b.text || "").join("") || "";
      const parsed = JSON.parse(text.replace(/```json|```/g, "").trim());
      if (parsed.matched && db[parsed.matched]) {
        setResult({ code: parsed.matched, ...db[parsed.matched] });
      } else { throw new Error(); }
    } catch {
      if (db[input]) { setResult({ code: input, ...db[input] }); }
      else { setError(`「${query}」に対応する型式が見つかりませんでした。\n登録型式: ${modelCodes.join(" / ")}`); }
    }
    setLoading(false);
  };

  const toggleCheck = (id) => setCheckedParts(p => ({ ...p, [id]: !p[id] }));
  const checkedCount = Object.values(checkedParts).filter(Boolean).length;
  const allChecked = result && result.parts.length > 0 && result.parts.every(p => checkedParts[p.id]);
  const categories = result ? ["すべて", ...new Set(result.parts.map(p => p.category))] : [];
  const filteredParts = result?.parts.filter(p => filterCat === "すべて" || p.category === filterCat) || [];

  // ── 管理者認証 ──
  const handleLogin = () => {
    if (passInput === adminPass) { setAdminStep("top"); setPassError(false); setAdminView("modelList"); }
    else { setPassError(true); }
  };

  // ── パスワード変更 ──
  const handleChangePass = async () => {
    if (passForm.current !== adminPass) { setPassChangeMsg("error:現在のパスワードが違います"); return; }
    if (passForm.next.length < 4) { setPassChangeMsg("error:新しいパスワードは4文字以上にしてください"); return; }
    if (passForm.next !== passForm.confirm) { setPassChangeMsg("error:新しいパスワードが一致しません"); return; }
    setAdminPass(passForm.next);
    try { await window.storage.set("adminpass", passForm.next); } catch {}
    setPassChangeMsg("ok:パスワードを変更しました！");
    setPassForm({ current: "", next: "", confirm: "" });
  };
  const handleImgUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setPartForm(f => ({ ...f, img: ev.target.result }));
    reader.readAsDataURL(file);
  };

  // ── 管理者：型式保存 ──
  const saveModel = () => {
    const code = modelForm.code.trim().toUpperCase();
    if (!code || !modelForm.name.trim()) return;
    setDb(d => ({ ...d, [code]: { name: modelForm.name.trim(), parts: d[code]?.parts || [] } }));
    setAdminView("modelList");
  };

  // ── 管理者：部品保存 ──
  const savePart = () => {
    const { id, name, qty, category, note, img } = partForm;
    if (!id.trim() || !name.trim()) return;
    setDb(d => {
      const parts = [...(d[selectedModel].parts || [])];
      const idx = parts.findIndex(p => p.id === editingPart?.id);
      const newPart = { id: id.trim(), name: name.trim(), qty: Number(qty), category, note, img };
      if (idx >= 0) parts[idx] = newPart; else parts.push(newPart);
      return { ...d, [selectedModel]: { ...d[selectedModel], parts } };
    });
    setAdminView("partList");
  };

  // ── 管理者：部品削除 ──
  const deletePart = (partId) => {
    if (!window.confirm("この部品を削除しますか？")) return;
    setDb(d => ({ ...d, [selectedModel]: { ...d[selectedModel], parts: d[selectedModel].parts.filter(p => p.id !== partId) } }));
  };

  // ── 管理者：型式削除 ──
  const deleteModel = (code) => {
    if (!window.confirm(`型式「${code}」を削除しますか？`)) return;
    setDb(d => { const n = { ...d }; delete n[code]; return n; });
  };

  // ═══════════════════════════════════════════════════════════
  const S = {
    wrap: { minHeight: "100vh", background: "#f4f6f9", fontFamily: "'Noto Sans JP','Hiragino Kaku Gothic ProN',sans-serif" },
    header: { background: "linear-gradient(135deg,#1a3a5c,#2d6a9f)", color: "white", padding: "16px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", boxShadow: "0 2px 12px rgba(0,0,0,.2)" },
    card: { background: "white", borderRadius: 12, padding: 20, boxShadow: "0 2px 10px rgba(0,0,0,.07)", marginBottom: 16 },
    btn: (bg, color="#fff") => ({ padding: "9px 20px", background: bg, color, border: "none", borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: "pointer" }),
    input: { padding: "10px 14px", fontSize: 14, border: "1.5px solid #dde3ec", borderRadius: 8, outline: "none", width: "100%", boxSizing: "border-box", fontFamily: "inherit" },
    label: { fontSize: 12, fontWeight: 600, color: "#555", marginBottom: 4, display: "block" },
    row: { display: "flex", gap: 10, alignItems: "center" },
  };

  // ═══════════════════════════════════════════════════════════
  return (
    <div style={S.wrap}>
      {/* ヘッダー */}
      <div style={S.header}>
        <div>
          <div style={{ fontSize: 10, letterSpacing: 2, opacity: .7 }}>MAINTENANCE PARTS ASSISTANT</div>
          <div style={{ fontSize: 18, fontWeight: 700 }}>🔧 点検部品確認システム</div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={() => { setMode("search"); setResult(null); setError(""); }}
            style={{ ...S.btn(mode === "search" ? "white" : "rgba(255,255,255,.2)", mode === "search" ? "#1a3a5c" : "white"), fontSize: 12 }}>
            🔍 部品検索
          </button>
          <button onClick={() => { setMode("admin"); setAdminStep("lock"); setPassInput(""); setPassError(false); }}
            style={{ ...S.btn(mode === "admin" ? "white" : "rgba(255,255,255,.2)", mode === "admin" ? "#1a3a5c" : "white"), fontSize: 12 }}>
            ⚙️ 管理者
          </button>
        </div>
      </div>

      <div style={{ maxWidth: 860, margin: "0 auto", padding: "20px 14px" }}>

        {/* ══ 検索モード ══ */}
        {mode === "search" && <>
          <div style={S.card}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#444", marginBottom: 10 }}>装置の型式を入力してください</div>
            <div style={{ display: "flex", gap: 8 }}>
              <input value={query} onChange={e => setQuery(e.target.value)} onKeyDown={e => e.key === "Enter" && handleSearch()}
                placeholder="例: ABC-100, abc100..."
                style={{ ...S.input, flex: 1 }} />
              <button onClick={handleSearch} disabled={loading}
                style={{ ...S.btn(loading ? "#aaa" : "linear-gradient(135deg,#1a3a5c,#2d6a9f)"), padding: "10px 24px", whiteSpace: "nowrap" }}>
                {loading ? "検索中…" : "検 索"}
              </button>
            </div>
            <div style={{ marginTop: 10, display: "flex", flexWrap: "wrap", gap: 6 }}>
              <span style={{ fontSize: 12, color: "#888", lineHeight: "26px" }}>登録型式：</span>
              {modelCodes.map(c => (
                <button key={c} onClick={() => setQuery(c)}
                  style={{ padding: "4px 12px", background: "#eef2f8", border: "1px solid #c8d4e8", borderRadius: 20, fontSize: 12, cursor: "pointer", color: "#2d6a9f", fontWeight: 600 }}>
                  {c}
                </button>
              ))}
            </div>
          </div>

          {error && <div style={{ background: "#fff5f5", border: "1px solid #ffcccc", borderRadius: 8, padding: "12px 16px", color: "#c0392b", fontSize: 13, marginBottom: 14, whiteSpace: "pre-line" }}>⚠️ {error}</div>}

          {result && <>
            <div style={{ background: "linear-gradient(135deg,#e8f0fb,#d0e4f8)", border: "1px solid #a8c8e8", borderRadius: 10, padding: "12px 18px", marginBottom: 14, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 6 }}>
              <div>
                <div style={{ fontSize: 11, color: "#2d6a9f", fontWeight: 600 }}>型式 {result.code}</div>
                <div style={{ fontSize: 17, fontWeight: 700, color: "#1a3a5c" }}>{result.name}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 13, color: "#555" }}>必要部品 <strong style={{ color: "#1a3a5c", fontSize: 17 }}>{result.parts.length}</strong> 種類</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: allChecked ? "#27ae60" : "#e67e22" }}>
                  {allChecked ? "✅ 準備完了！" : `チェック済: ${checkedCount} / ${result.parts.length}`}
                </div>
              </div>
            </div>

            <div style={{ display: "flex", gap: 6, marginBottom: 14, flexWrap: "wrap" }}>
              {categories.map(c => (
                <button key={c} onClick={() => setFilterCat(c)}
                  style={{ padding: "5px 13px", borderRadius: 20, fontSize: 12, fontWeight: 600, cursor: "pointer", border: filterCat === c ? "2px solid #2d6a9f" : "1px solid #dde", background: filterCat === c ? "#2d6a9f" : "white", color: filterCat === c ? "white" : "#555" }}>
                  {c}
                </button>
              ))}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(250px,1fr))", gap: 12 }}>
              {filteredParts.map(part => {
                const checked = checkedParts[part.id];
                return (
                  <div key={part.id} onClick={() => setSelectedPart(part)}
                    style={{ background: "white", borderRadius: 10, overflow: "hidden", boxShadow: checked ? "0 0 0 2px #27ae60,0 4px 10px rgba(0,0,0,.07)" : "0 2px 8px rgba(0,0,0,.07)", cursor: "pointer" }}>
                    <div style={{ position: "relative", height: 150, background: "#f8f9fc", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <PartImg src={part.img} alt={part.name} style={{ maxHeight: 140, maxWidth: "100%" }} />
                      {checked && <div style={{ position: "absolute", top: 8, right: 8, background: "#27ae60", color: "white", borderRadius: "50%", width: 26, height: 26, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>✓</div>}
                      <div style={{ position: "absolute", top: 8, left: 8 }}><Badge cat={part.category} /></div>
                    </div>
                    <div style={{ padding: "10px 12px" }}>
                      <div style={{ fontSize: 11, color: "#999" }}>{part.id}</div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: "#1a3a5c", margin: "3px 0 6px" }}>{part.name}</div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <div style={{ fontSize: 13, color: "#555" }}>数量：<strong style={{ color: "#e67e22", fontSize: 15 }}>{part.qty}</strong> 個</div>
                        <button onClick={e => { e.stopPropagation(); toggleCheck(part.id); }}
                          style={{ padding: "4px 12px", background: checked ? "#27ae60" : "#f0f4fa", color: checked ? "white" : "#2d6a9f", border: `1px solid ${checked ? "#27ae60" : "#c8d4e8"}`, borderRadius: 6, fontSize: 11, fontWeight: 700, cursor: "pointer" }}>
                          {checked ? "✓ 準備済" : "準備済"}
                        </button>
                      </div>
                      {part.note && <div style={{ marginTop: 6, fontSize: 11, color: "#888", background: "#f8f9fc", padding: "3px 7px", borderRadius: 4 }}>📌 {part.note}</div>}
                    </div>
                  </div>
                );
              })}
            </div>

            {allChecked && (
              <div style={{ marginTop: 16, background: "linear-gradient(135deg,#e8f8ee,#d0f0dc)", border: "2px solid #27ae60", borderRadius: 10, padding: "14px 20px", textAlign: "center" }}>
                <div style={{ fontSize: 18, fontWeight: 700, color: "#1a8a4a" }}>✅ すべての部品の準備が完了しました！</div>
              </div>
            )}
          </>}

          {/* 部品詳細モーダル */}
          {selectedPart && (
            <div onClick={() => setSelectedPart(null)}
              style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100, padding: 16 }}>
              <div onClick={e => e.stopPropagation()}
                style={{ background: "white", borderRadius: 14, maxWidth: 400, width: "100%", overflow: "hidden", boxShadow: "0 20px 60px rgba(0,0,0,.3)" }}>
                <div style={{ height: 220, background: "#f8f9fc", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <PartImg src={selectedPart.img} alt={selectedPart.name} style={{ maxHeight: 210, maxWidth: "100%" }} />
                </div>
                <div style={{ padding: 20 }}>
                  <div style={{ fontSize: 11, color: "#999" }}>{selectedPart.id}</div>
                  <div style={{ fontSize: 18, fontWeight: 700, color: "#1a3a5c", margin: "4px 0 12px" }}>{selectedPart.name}</div>
                  <div style={{ display: "flex", gap: 10, marginBottom: 12 }}>
                    <div style={{ background: "#f0f4fa", borderRadius: 8, padding: "8px 14px", flex: 1, textAlign: "center" }}>
                      <div style={{ fontSize: 11, color: "#888" }}>必要数量</div>
                      <div style={{ fontSize: 22, fontWeight: 700, color: "#e67e22" }}>{selectedPart.qty}<span style={{ fontSize: 13 }}> 個</span></div>
                    </div>
                    <div style={{ background: "#f0f4fa", borderRadius: 8, padding: "8px 14px", flex: 1, textAlign: "center" }}>
                      <div style={{ fontSize: 11, color: "#888" }}>カテゴリ</div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: "#2d6a9f", marginTop: 4 }}>{selectedPart.category}</div>
                    </div>
                  </div>
                  {selectedPart.note && <div style={{ background: "#fffbf0", border: "1px solid #f0d080", borderRadius: 8, padding: "8px 12px", fontSize: 12, color: "#7a5a00", marginBottom: 12 }}>📌 {selectedPart.note}</div>}
                  <button onClick={() => setSelectedPart(null)} style={{ ...S.btn("#1a3a5c"), width: "100%", padding: 12 }}>閉じる</button>
                </div>
              </div>
            </div>
          )}
        </>}

        {/* ══ 管理者モード ══ */}
        {mode === "admin" && <>
          {/* パスワード画面 */}
          {adminStep === "lock" && (
            <div style={{ ...S.card, maxWidth: 340, margin: "40px auto" }}>
              <div style={{ textAlign: "center", marginBottom: 20 }}>
                <div style={{ fontSize: 32 }}>🔒</div>
                <div style={{ fontSize: 16, fontWeight: 700, color: "#1a3a5c" }}>管理者ログイン</div>
                <div style={{ fontSize: 12, color: "#888", marginTop: 4 }}>パスワードを入力してください</div>
              </div>
              <input type="password" value={passInput} onChange={e => setPassInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleLogin()}
                placeholder="パスワード" style={{ ...S.input, marginBottom: 10, textAlign: "center", letterSpacing: 4 }} />
              {passError && <div style={{ color: "#c0392b", fontSize: 12, marginBottom: 8, textAlign: "center" }}>❌ パスワードが違います</div>}
              <button onClick={handleLogin} style={{ ...S.btn("linear-gradient(135deg,#1a3a5c,#2d6a9f)"), width: "100%", padding: 12 }}>ログイン</button>
              <div style={{ textAlign: "center", fontSize: 11, color: "#aaa", marginTop: 10 }}>デモ用パスワード: 1234</div>
            </div>
          )}

          {/* 管理トップ */}
          {adminStep === "top" && <>
            {/* 型式一覧 */}
            {adminView === "modelList" && (
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                  <div style={{ fontSize: 16, fontWeight: 700, color: "#1a3a5c" }}>⚙️ 型式の管理
                    <span style={{ fontSize: 11, color: "#27ae60", marginLeft: 10, fontWeight: 400 }}>
                      {storageReady ? "💾 データ自動保存中" : "⏳ 読み込み中..."}
                    </span>
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button onClick={() => { setPassForm({ current: "", next: "", confirm: "" }); setPassChangeMsg(""); setAdminView("changePass"); }}
                      style={{ ...S.btn("#555"), fontSize: 12 }}>🔑 PW変更</button>
                    <button onClick={() => { if(window.confirm("初期データにリセットしますか？登録した部品データはすべて消えます。")) { setDb(INITIAL_DB); } }}
                      style={{ ...S.btn("#888"), fontSize: 12 }}>🔄 リセット</button>
                    <button onClick={() => { setModelForm({ code: "", name: "" }); setAdminView("editModel"); }}
                      style={S.btn("linear-gradient(135deg,#1a8a4a,#27ae60)")}>＋ 型式を追加</button>
                  </div>
                </div>
                {modelCodes.map(code => (
                  <div key={code} style={{ ...S.card, display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: "#1a3a5c" }}>{code}</div>
                      <div style={{ fontSize: 12, color: "#666" }}>{db[code].name} — 部品 {db[code].parts.length} 種類</div>
                    </div>
                    <div style={{ display: "flex", gap: 6 }}>
                      <button onClick={() => { setSelectedModel(code); setAdminView("partList"); }}
                        style={S.btn("#2d6a9f")}>部品管理</button>
                      <button onClick={() => deleteModel(code)}
                        style={S.btn("#e74c3c")}>削除</button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* 型式追加フォーム */}
            {adminView === "editModel" && (
              <div style={S.card}>
                <div style={{ fontSize: 15, fontWeight: 700, color: "#1a3a5c", marginBottom: 16 }}>型式を追加</div>
                <label style={S.label}>型式コード（例: ABC-300）</label>
                <input value={modelForm.code} onChange={e => setModelForm(f => ({ ...f, code: e.target.value }))}
                  placeholder="ABC-300" style={{ ...S.input, marginBottom: 12 }} />
                <label style={S.label}>装置名</label>
                <input value={modelForm.name} onChange={e => setModelForm(f => ({ ...f, name: e.target.value }))}
                  placeholder="例: 大型コンプレッサー ABC-300" style={{ ...S.input, marginBottom: 16 }} />
                <div style={{ display: "flex", gap: 8 }}>
                  <button onClick={saveModel} style={{ ...S.btn("linear-gradient(135deg,#1a8a4a,#27ae60)"), flex: 1 }}>保存</button>
                  <button onClick={() => setAdminView("modelList")} style={{ ...S.btn("#888"), flex: 1 }}>キャンセル</button>
                </div>
              </div>
            )}

            {/* 部品一覧 */}
            {adminView === "partList" && selectedModel && (
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                  <div>
                    <button onClick={() => setAdminView("modelList")} style={{ background: "none", border: "none", color: "#2d6a9f", cursor: "pointer", fontSize: 13, padding: 0 }}>← 型式一覧</button>
                    <div style={{ fontSize: 15, fontWeight: 700, color: "#1a3a5c" }}>{selectedModel} の部品</div>
                  </div>
                  <button onClick={() => { setEditingPart(null); setPartForm({ id: "", name: "", qty: 1, category: "シール類", note: "", img: "" }); setAdminView("editPart"); }}
                    style={S.btn("linear-gradient(135deg,#1a8a4a,#27ae60)")}>＋ 部品を追加</button>
                </div>
                {db[selectedModel].parts.length === 0 && <div style={{ color: "#999", fontSize: 13, padding: 16 }}>部品が登録されていません</div>}
                {db[selectedModel].parts.map(part => (
                  <div key={part.id} style={{ ...S.card, display: "flex", gap: 12, alignItems: "center", marginBottom: 10 }}>
                    <div style={{ width: 60, height: 60, background: "#f0f4fa", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: 0 }}>
                      <PartImg src={part.img} alt={part.name} style={{ maxWidth: 58, maxHeight: 58 }} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 700, color: "#1a3a5c" }}>{part.name}</div>
                      <div style={{ fontSize: 11, color: "#888" }}>{part.id} | 数量:{part.qty} | <Badge cat={part.category} /></div>
                      {part.note && <div style={{ fontSize: 11, color: "#aaa" }}>📌 {part.note}</div>}
                    </div>
                    <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
                      <button onClick={() => { setEditingPart(part); setPartForm({ ...part }); setAdminView("editPart"); }}
                        style={S.btn("#2d6a9f")}>編集</button>
                      <button onClick={() => deletePart(part.id)} style={S.btn("#e74c3c")}>削除</button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* 部品編集フォーム */}
            {adminView === "editPart" && selectedModel && (
              <div style={S.card}>
                <div style={{ fontSize: 15, fontWeight: 700, color: "#1a3a5c", marginBottom: 16 }}>
                  {editingPart ? "部品を編集" : "部品を追加"} — {selectedModel}
                </div>

                <label style={S.label}>品番（部品ID）</label>
                <input value={partForm.id} onChange={e => setPartForm(f => ({ ...f, id: e.target.value }))}
                  placeholder="例: P-006" style={{ ...S.input, marginBottom: 12 }} />

                <label style={S.label}>部品名</label>
                <input value={partForm.name} onChange={e => setPartForm(f => ({ ...f, name: e.target.value }))}
                  placeholder="例: ガスケット" style={{ ...S.input, marginBottom: 12 }} />

                <div style={{ display: "flex", gap: 12, marginBottom: 12 }}>
                  <div style={{ flex: 1 }}>
                    <label style={S.label}>必要数量</label>
                    <input type="number" min="1" value={partForm.qty} onChange={e => setPartForm(f => ({ ...f, qty: e.target.value }))}
                      style={S.input} />
                  </div>
                  <div style={{ flex: 2 }}>
                    <label style={S.label}>カテゴリ</label>
                    <select value={partForm.category} onChange={e => setPartForm(f => ({ ...f, category: e.target.value }))}
                      style={{ ...S.input, background: "white" }}>
                      {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                </div>

                <label style={S.label}>備考</label>
                <input value={partForm.note} onChange={e => setPartForm(f => ({ ...f, note: e.target.value }))}
                  placeholder="例: 純正品を使用" style={{ ...S.input, marginBottom: 12 }} />

                {/* 写真アップロード */}
                <label style={S.label}>部品写真</label>
                <div style={{ border: "2px dashed #c8d4e8", borderRadius: 10, padding: 16, textAlign: "center", marginBottom: 16, background: "#f8fafc" }}>
                  {partForm.img ? (
                    <div>
                      <img src={partForm.img} alt="preview" style={{ maxHeight: 140, maxWidth: "100%", objectFit: "contain", borderRadius: 8, marginBottom: 8 }} />
                      <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
                        <button onClick={() => imgInputRef.current.click()} style={S.btn("#2d6a9f")}>📷 写真を変更</button>
                        <button onClick={() => setPartForm(f => ({ ...f, img: "" }))} style={S.btn("#e74c3c")}>削除</button>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <div style={{ fontSize: 32, marginBottom: 8 }}>📷</div>
                      <div style={{ fontSize: 13, color: "#888", marginBottom: 10 }}>ここをタップして写真をアップロード</div>
                      <button onClick={() => imgInputRef.current.click()} style={S.btn("#2d6a9f")}>写真を選択</button>
                    </div>
                  )}
                  <input ref={imgInputRef} type="file" accept="image/*" onChange={handleImgUpload} style={{ display: "none" }} />
                </div>

                <div style={{ display: "flex", gap: 8 }}>
                  <button onClick={savePart} style={{ ...S.btn("linear-gradient(135deg,#1a8a4a,#27ae60)"), flex: 1, padding: 12 }}>保存</button>
                  <button onClick={() => setAdminView("partList")} style={{ ...S.btn("#888"), flex: 1, padding: 12 }}>キャンセル</button>
                </div>
              </div>
            )}

            {/* パスワード変更フォーム */}
            {adminView === "changePass" && (
              <div style={{ ...S.card, maxWidth: 380, margin: "0 auto" }}>
                <div style={{ fontSize: 15, fontWeight: 700, color: "#1a3a5c", marginBottom: 18 }}>🔑 パスワードの変更</div>

                <label style={S.label}>現在のパスワード</label>
                <input type="password" value={passForm.current}
                  onChange={e => { setPassForm(f => ({ ...f, current: e.target.value })); setPassChangeMsg(""); }}
                  placeholder="現在のパスワード" style={{ ...S.input, marginBottom: 12, letterSpacing: 3 }} />

                <label style={S.label}>新しいパスワード（4文字以上）</label>
                <input type="password" value={passForm.next}
                  onChange={e => { setPassForm(f => ({ ...f, next: e.target.value })); setPassChangeMsg(""); }}
                  placeholder="新しいパスワード" style={{ ...S.input, marginBottom: 12, letterSpacing: 3 }} />

                <label style={S.label}>新しいパスワード（確認）</label>
                <input type="password" value={passForm.confirm}
                  onChange={e => { setPassForm(f => ({ ...f, confirm: e.target.value })); setPassChangeMsg(""); }}
                  onKeyDown={e => e.key === "Enter" && handleChangePass()}
                  placeholder="もう一度入力" style={{ ...S.input, marginBottom: 14, letterSpacing: 3 }} />

                {passChangeMsg && (
                  <div style={{ marginBottom: 12, padding: "10px 14px", borderRadius: 8, fontSize: 13, fontWeight: 600,
                    background: passChangeMsg.startsWith("ok:") ? "#e8f8ee" : "#fff5f5",
                    color: passChangeMsg.startsWith("ok:") ? "#1a8a4a" : "#c0392b",
                    border: `1px solid ${passChangeMsg.startsWith("ok:") ? "#a0d8b0" : "#ffcccc"}` }}>
                    {passChangeMsg.startsWith("ok:") ? "✅ " : "❌ "}
                    {passChangeMsg.slice(3)}
                  </div>
                )}

                <div style={{ display: "flex", gap: 8 }}>
                  <button onClick={handleChangePass}
                    style={{ ...S.btn("linear-gradient(135deg,#1a3a5c,#2d6a9f)"), flex: 1, padding: 12 }}>変更する</button>
                  <button onClick={() => setAdminView("modelList")}
                    style={{ ...S.btn("#888"), flex: 1, padding: 12 }}>キャンセル</button>
                </div>
              </div>
            )}
          </>}
        </>}
      </div>
    </div>
  );
}
