import { useState } from "react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const STYLE = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@400;500&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #060608; }
  .dash { min-height: 100vh; background: #060608; font-family: 'Syne', sans-serif; color: #f0ede8; }
  .setup { display: flex; align-items: center; justify-content: center; min-height: 100vh; padding: 24px; }
  .setup-card {
    background: #0e0e12; border: 1px solid #1e1e28;
    border-radius: 16px; padding: 40px; width: 100%; max-width: 480px;
  }
  .setup-logo { font-size: 11px; letter-spacing: 4px; color: #ff6b00; text-transform: uppercase; margin-bottom: 24px; }
  .setup-title { font-size: 28px; font-weight: 800; color: #fff; line-height: 1.2; margin-bottom: 8px; }
  .setup-sub { font-size: 14px; color: #555; margin-bottom: 32px; }
  .field { margin-bottom: 16px; }
  .field label { display: block; font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: #555; margin-bottom: 6px; font-family: 'DM Mono', monospace; }
  .field input {
    width: 100%; background: #060608; border: 1px solid #1e1e28; border-radius: 8px;
    padding: 12px 14px; color: #f0ede8; font-size: 13px; font-family: 'DM Mono', monospace;
    outline: none; transition: border-color 0.2s;
  }
  .field input:focus { border-color: #ff6b0066; }
  .field input::placeholder { color: #333; }
  .btn-primary {
    width: 100%; background: #ff6b00; border: none; border-radius: 8px;
    padding: 14px; color: #fff; font-size: 14px; font-weight: 700;
    font-family: 'Syne', sans-serif; cursor: pointer; margin-top: 8px;
    transition: background 0.2s; letter-spacing: 1px;
  }
  .btn-primary:hover { background: #e05e00; }
  .btn-primary:disabled { background: #2a2a2a; color: #555; cursor: not-allowed; }
  .header {
    display: flex; align-items: center; justify-content: space-between;
    padding: 24px 32px; border-bottom: 1px solid #1e1e28;
  }
  .header-left { display: flex; align-items: center; gap: 16px; }
  .logo-dot { width: 8px; height: 8px; border-radius: 50%; background: #ff6b00; }
  .header-title { font-size: 16px; font-weight: 700; color: #fff; }
  .header-date { font-size: 11px; color: #444; font-family: 'DM Mono', monospace; letter-spacing: 1px; }
  .btn-update {
    display: flex; align-items: center; gap: 8px;
    background: #ff6b0015; border: 1px solid #ff6b0040; border-radius: 8px;
    padding: 10px 18px; color: #ff6b00; font-size: 12px; font-weight: 600;
    font-family: 'Syne', sans-serif; cursor: pointer; transition: all 0.2s;
    letter-spacing: 1px;
  }
  .btn-update:hover { background: #ff6b0025; }
  .btn-update:disabled { opacity: 0.4; cursor: not-allowed; }
  .body { padding: 28px 32px; }
  .kpis { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-bottom: 24px; }
  .kpi {
    background: #0e0e12; border: 1px solid #1e1e28; border-radius: 12px;
    padding: 22px; position: relative; overflow: hidden;
  }
  .kpi::before {
    content: ''; position: absolute; top: 0; left: 0; right: 0; height: 1px;
    background: linear-gradient(90deg, transparent, var(--c), transparent);
  }
  .kpi-label { font-size: 10px; letter-spacing: 3px; text-transform: uppercase; color: #444; margin-bottom: 14px; font-family: 'DM Mono', monospace; }
  .kpi-value { font-size: 30px; font-weight: 800; color: var(--c); line-height: 1; margin-bottom: 8px; }
  .kpi-sub { font-size: 12px; color: #444; }
  .chart-card {
    background: #0e0e12; border: 1px solid #1e1e28; border-radius: 12px;
    padding: 24px; margin-bottom: 24px;
  }
  .chart-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
  .chart-title { font-size: 13px; font-weight: 600; color: #888; letter-spacing: 1px; text-transform: uppercase; }
  .insight-card {
    background: linear-gradient(135deg, #0e0e12, #0e1008);
    border: 1px solid #2a2e1e; border-radius: 12px; padding: 24px;
  }
  .insight-header { display: flex; align-items: center; gap: 10px; margin-bottom: 16px; }
  .insight-dot { width: 6px; height: 6px; border-radius: 50%; background: #a3e635; animation: pulse 2s infinite; }
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
  .insight-label { font-size: 10px; letter-spacing: 3px; text-transform: uppercase; color: #a3e635; font-family: 'DM Mono', monospace; }
  .insight-text { font-size: 15px; color: #c8d8a8; line-height: 1.8; }
  .loading-dot { display: inline-block; animation: blink 1s infinite; }
  @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
  .error-msg { font-size: 12px; color: #ff4444; margin-top: 8px; font-family: 'DM Mono', monospace; }
  .status-bar {
    display: flex; align-items: center; gap: 8px;
    font-size: 11px; color: #444; font-family: 'DM Mono', monospace;
    padding: 8px 0; margin-bottom: 16px;
  }
  .status-ok { color: #a3e635; }
  .status-err { color: #ff4444; }
  .divider { height: 1px; background: #1e1e28; margin: 0 32px 24px; }
`;

const today = new Date().toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" });
const yesterday = new Date(Date.now() - 86400000);
const yStr = yesterday.toISOString().split("T")[0];

const fmtBRL = v => `R$ ${Number(v).toLocaleString("pt-BR", { minimumFractionDigits: 2 })}`;

const MOCK_HISTORY = [
  { day: "26/02", gasto: 380, fat: 2280 },
  { day: "27/02", gasto: 450, fat: 1980 },
  { day: "28/02", gasto: 390, fat: 2600 },
  { day: "01/03", gasto: 520, fat: 3120 },
  { day: "02/03", gasto: 480, fat: 2880 },
  { day: "03/03", gasto: 610, fat: 4270 },
];

export default function App() {
  const [creds, setCreds] = useState({ metaToken: "", adAccountId: "", shopifyStore: "", shopifyToken: "", anthropicKey: "" });
  const [ready, setReady] = useState(false);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const [insight, setInsight] = useState("");
  const [insightLoading, setInsightLoading] = useState(false);
  const [statusMeta, setStatusMeta] = useState(null);
  const [statusShopify, setStatusShopify] = useState(null);
  const [error, setError] = useState("");

  const canStart = creds.metaToken && creds.adAccountId && creds.shopifyStore && creds.shopifyToken && creds.anthropicKey;

  async function fetchMeta() {
    const accountId = creds.adAccountId.startsWith("act_") ? creds.adAccountId : `act_${creds.adAccountId}`;
    const url = `https://graph.facebook.com/v19.0/${accountId}/insights?date_preset=yesterday&fields=spend&access_token=${creds.metaToken}`;
    const res = await fetch(url);
    const json = await res.json();
    if (json.error) throw new Error(json.error.message);
    return parseFloat(json.data?.[0]?.spend || 0);
  }

  async function fetchShopify() {
    const store = creds.shopifyStore.replace("https://", "").replace("http://", "").replace(/\/$/, "");
    const from = `${yStr}T00:00:00-03:00`;
    const to = `${yStr}T23:59:59-03:00`;
    const url = `https://${store}/admin/api/2024-01/orders.json?status=any&created_at_min=${from}&created_at_max=${to}&fields=total_price`;
    const res = await fetch(url, { headers: { "X-Shopify-Access-Token": creds.shopifyToken, "Content-Type": "application/json" } });
    const json = await res.json();
    if (json.errors) throw new Error(JSON.stringify(json.errors));
    const total = (json.orders || []).reduce((s, o) => s + parseFloat(o.total_price || 0), 0);
    return total;
  }

  async function fetchInsight(gasto, faturamento, roas) {
    setInsightLoading(true);
    setInsight("");
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": creds.anthropicKey,
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true"
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 200,
          system: "Você é um analista de marketing digital especialista em e-commerce. Responda sempre em português, de forma direta e objetiva, em no máximo 3 frases.",
          messages: [{
            role: "user",
            content: `Analise os dados de ontem da minha loja Shopify:\n- Gasto Meta Ads: R$ ${gasto.toFixed(2)}\n- Faturamento: R$ ${faturamento.toFixed(2)}\n- ROAS: ${roas.toFixed(2)}x\n\nGere um insight rápido e prático sobre a performance do dia.`
          }]
        })
      });
      const json = await res.json();
      setInsight(json.content?.[0]?.text || "Não foi possível gerar o insight.");
    } catch (e) {
      setInsight("Erro ao conectar com o Claude. Verifique sua chave da API.");
    }
    setInsightLoading(false);
  }

  async function handleUpdate() {
    setLoading(true);
    setError("");
    setData(null);
    setInsight("");
    setStatusMeta(null);
    setStatusShopify(null);

    let gasto = 0, faturamento = 0;

    try {
      gasto = await fetchMeta();
      setStatusMeta("ok");
    } catch (e) {
      setStatusMeta("err");
      setError(`Meta Ads: ${e.message}`);
    }

    try {
      faturamento = await fetchShopify();
      setStatusShopify("ok");
    } catch (e) {
      setStatusShopify("err");
      if (!error) setError(`Shopify: ${e.message}`);
    }

    const roas = gasto > 0 ? faturamento / gasto : 0;
    const history = [...MOCK_HISTORY, { day: "Ontem", gasto: Math.round(gasto), fat: Math.round(faturamento) }];
    setData({ gasto, faturamento, roas, history });
    setLoading(false);

    if (gasto > 0 || faturamento > 0) {
      await fetchInsight(gasto, faturamento, roas);
    }
  }

  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    return (
      <div style={{ background: "#0e0e12", border: "1px solid #2a2a2a", borderRadius: 8, padding: "10px 14px", fontSize: 12, fontFamily: "'DM Mono', monospace" }}>
        <div style={{ color: "#ff6b00", marginBottom: 4 }}>{label}</div>
        {payload.map((p, i) => (
          <div key={i} style={{ color: p.color }}>
            {p.name}: {fmtBRL(p.value)}
          </div>
        ))}
      </div>
    );
  };

  if (!ready) return (
    <div className="dash">
      <style>{STYLE}</style>
      <div className="setup">
        <div className="setup-card">
          <div className="setup-logo">✦ Performance Dashboard</div>
          <div className="setup-title">Configure suas credenciais</div>
          <div className="setup-sub">Conecte o Meta Ads, Shopify e Claude para começar.</div>

          {[
            { key: "metaToken", label: "Meta Ads — Access Token", placeholder: "EAASgVGTG64s..." },
            { key: "adAccountId", label: "Meta Ads — Ad Account ID", placeholder: "act_123456789" },
            { key: "shopifyStore", label: "Shopify — URL da Loja", placeholder: "minhaloja.myshopify.com" },
            { key: "shopifyToken", label: "Shopify — Admin API Token", placeholder: "shpat_..." },
            { key: "anthropicKey", label: "Anthropic — API Key", placeholder: "sk-ant-..." },
          ].map(f => (
            <div className="field" key={f.key}>
              <label>{f.label}</label>
              <input
                type="password"
                placeholder={f.placeholder}
                value={creds[f.key]}
                onChange={e => setCreds(p => ({ ...p, [f.key]: e.target.value }))}
              />
            </div>
          ))}

          <button className="btn-primary" disabled={!canStart} onClick={() => setReady(true)}>
            Abrir Dashboard →
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="dash">
      <style>{STYLE}</style>

      <div className="header">
        <div className="header-left">
          <div className="logo-dot" />
          <div className="header-title">Performance Dashboard</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div className="header-date">{today}</div>
          <button className="btn-update" disabled={loading} onClick={handleUpdate}>
            {loading ? <><span className="loading-dot">◉</span> Buscando...</> : "↻ Atualizar dados"}
          </button>
        </div>
      </div>

      <div className="body">
        {(statusMeta || statusShopify) && (
          <div className="status-bar">
            <span>Meta Ads:</span>
            <span className={statusMeta === "ok" ? "status-ok" : "status-err"}>
              {statusMeta === "ok" ? "✓ conectado" : "✗ erro"}
            </span>
            <span style={{ margin: "0 8px", color: "#222" }}>|</span>
            <span>Shopify:</span>
            <span className={statusShopify === "ok" ? "status-ok" : "status-err"}>
              {statusShopify === "ok" ? "✓ conectado" : "✗ erro"}
            </span>
            {error && <span className="error-err" style={{ marginLeft: 16, color: "#ff4444", fontSize: 11 }}>{error}</span>}
          </div>
        )}

        {!data && !loading && (
          <div style={{ textAlign: "center", padding: "80px 0", color: "#333" }}>
            <div style={{ fontSize: 40, marginBottom: 16 }}>↑</div>
            <div style={{ fontSize: 14, fontFamily: "'DM Mono', monospace" }}>Clique em "Atualizar dados" para buscar suas métricas de ontem</div>
          </div>
        )}

        {loading && (
          <div style={{ textAlign: "center", padding: "80px 0", color: "#555" }}>
            <div style={{ fontSize: 14, fontFamily: "'DM Mono', monospace" }}>
              <span className="loading-dot">◉</span> Buscando dados do Meta Ads e Shopify...
            </div>
          </div>
        )}

        {data && (
          <>
            <div className="kpis">
              {[
                { label: "Faturamento Ontem", value: fmtBRL(data.faturamento), sub: "Shopify · pedidos pagos", c: "#a3e635" },
                { label: "Gasto Meta Ads", value: fmtBRL(data.gasto), sub: "Investimento ontem", c: "#ff6b00" },
                { label: "ROAS", value: `${data.roas.toFixed(2)}x`, sub: "Retorno sobre investimento", c: "#38bdf8" },
              ].map((k, i) => (
                <div className="kpi" key={i} style={{ "--c": k.c }}>
                  <div className="kpi-label">{k.label}</div>
                  <div className="kpi-value">{k.value}</div>
                  <div className="kpi-sub">{k.sub}</div>
                </div>
              ))}
            </div>

            <div className="chart-card">
              <div className="chart-header">
                <div className="chart-title">Histórico — Faturamento vs Gasto</div>
              </div>
              <ResponsiveContainer width="100%" height={180}>
                <AreaChart data={data.history}>
                  <defs>
                    <linearGradient id="gFat" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#a3e635" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#a3e635" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="gGasto" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ff6b00" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#ff6b00" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="#1a1a1a" vertical={false} />
                  <XAxis dataKey="day" tick={{ fill: "#444", fontSize: 10, fontFamily: "'DM Mono'" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#444", fontSize: 10, fontFamily: "'DM Mono'" }} axisLine={false} tickLine={false} tickFormatter={v => `R$${v}`} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="fat" name="Faturamento" stroke="#a3e635" strokeWidth={2} fill="url(#gFat)" dot={false} />
                  <Area type="monotone" dataKey="gasto" name="Gasto" stroke="#ff6b00" strokeWidth={2} fill="url(#gGasto)" dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="insight-card">
              <div className="insight-header">
                <div className="insight-dot" />
                <div className="insight-label">Análise do Claude</div>
              </div>
              {insightLoading && (
                <div className="insight-text" style={{ color: "#555" }}>
                  Analisando seus dados<span className="loading-dot">...</span>
                </div>
              )}
              {insight && <div className="insight-text">{insight}</div>}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
