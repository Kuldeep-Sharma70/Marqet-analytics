import React, { useState, useMemo } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  PieChart, Pie, Cell, Legend,
} from "recharts";
import {
  LayoutGrid, Users, Brain, TrendingUp, Wallet, MonitorSmartphone,
  ArrowUpRight, ArrowDownRight, Circle, ChevronRight, Activity,
} from "lucide-react";

// ---------- Design tokens ----------
const INK = "#101826";
const PANEL = "#161F32";
const BORDER = "#263449";
const PAPER = "#F4F6F9";
const AMBER = "#E8A33D";
const TEAL = "#2DD4BF";
const CORAL = "#F4785A";
const MUTED = "#8793A8";

const FONT_IMPORT = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap');
`;

// ---------- Mock data (illustrative of the project's live pipeline) ----------
const SEGMENTS = [
  { id: "loyalists", name: "High-Value Loyalists", share: 18, propensity: 92, churnRisk: 8, clv: 48200, color: TEAL,
    strategy: "Retention & loyalty rewards", action: "Protect margin — early access, zero discounting" },
  { id: "growth", name: "Growth Potential", share: 27, propensity: 68, churnRisk: 22, clv: 21400, color: AMBER,
    strategy: "Cross-sell / upsell", action: "Personalised recommendation sequences" },
  { id: "deal", name: "Price-Sensitive Deal-Seekers", share: 31, propensity: 41, churnRisk: 35, clv: 9800, color: "#7C9CFF",
    strategy: "Time-bound offers only", action: "Promotional windows; suppress full-price sends" },
  { id: "risk", name: "At-Risk / Dormant", share: 24, propensity: 14, churnRisk: 78, clv: 4200, color: CORAL,
    strategy: "Win-back sequence", action: "Immediate re-engagement trigger before churn" },
];

const CHANNEL_PERF = [
  { channel: "Search", cpc: 18.4, ctr: 4.1, roas: 5.8 },
  { channel: "Social", cpc: 9.2, ctr: 1.6, roas: 3.4 },
  { channel: "Display", cpc: 6.1, ctr: 0.7, roas: 1.9 },
  { channel: "Video", cpc: 11.5, ctr: 1.9, roas: 3.9 },
  { channel: "Email", cpc: 1.8, ctr: 3.2, roas: 7.6 },
];

const TREND = [
  { month: "Feb", roas: 2.8 }, { month: "Mar", roas: 3.1 }, { month: "Apr", roas: 3.3 },
  { month: "May", roas: 3.6 }, { month: "Jun", roas: 4.1 }, { month: "Jul", roas: 4.6 },
];

const TABS = [
  { id: "overview", label: "Overview", icon: LayoutGrid },
  { id: "segments", label: "Segments", icon: Users },
  { id: "predictive", label: "Predictive Engine", icon: Brain },
  { id: "campaign", label: "Campaign Performance", icon: TrendingUp },
  { id: "budget", label: "Budget Simulator", icon: Wallet },
  { id: "dashboard", label: "Live Dashboard", icon: MonitorSmartphone },
];

function StatCard({ label, value, delta, positive }) {
  return (
    <div style={{ background: PANEL, border: `1px solid ${BORDER}`, borderRadius: 10 }} className="p-4 flex-1 min-w-[150px]">
      <div style={{ color: MUTED, fontFamily: "Inter" }} className="text-[11px] tracking-wide uppercase mb-2">{label}</div>
      <div style={{ color: PAPER, fontFamily: "IBM Plex Mono" }} className="text-2xl font-semibold">{value}</div>
      {delta && (
        <div style={{ color: positive ? TEAL : CORAL, fontFamily: "IBM Plex Mono" }} className="text-xs mt-1 flex items-center gap-1">
          {positive ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}{delta}
        </div>
      )}
    </div>
  );
}

function SectionHeading({ eyebrow, title, sub }) {
  return (
    <div className="mb-6">
      <div style={{ color: AMBER, fontFamily: "IBM Plex Mono" }} className="text-[11px] tracking-[0.2em] uppercase mb-2">{eyebrow}</div>
      <h2 style={{ color: PAPER, fontFamily: "Fraunces" }} className="text-3xl font-semibold mb-2">{title}</h2>
      {sub && <p style={{ color: MUTED, fontFamily: "Inter" }} className="text-sm max-w-2xl">{sub}</p>}
    </div>
  );
}

export default function MarqetAnalyticsDemo() {
  const [tab, setTab] = useState("overview");
  const [activeSegment, setActiveSegment] = useState(SEGMENTS[0].id);
  const [budgetShift, setBudgetShift] = useState(20);

  const seg = SEGMENTS.find((s) => s.id === activeSegment);

  const radarData = useMemo(() => ([
    { metric: "Propensity", value: seg.propensity },
    { metric: "Retention", value: 100 - seg.churnRisk },
    { metric: "CLV Index", value: Math.min(100, Math.round(seg.clv / 500)) },
    { metric: "Responsiveness", value: seg.id === "deal" ? 88 : seg.id === "growth" ? 64 : seg.id === "loyalists" ? 40 : 30 },
  ]), [seg]);

  const projectedROAS = (4.6 + (budgetShift / 100) * 1.35).toFixed(2);
  const projectedCAC = Math.max(180, Math.round(420 - budgetShift * 3.1));

  return (
    <div style={{ background: INK, minHeight: "100%", fontFamily: "Inter" }} className="w-full">
      <style>{FONT_IMPORT}</style>

      {/* Top bar */}
      <div style={{ borderBottom: `1px solid ${BORDER}` }} className="sticky top-0 z-10 backdrop-blur" >
        <div style={{ background: `${INK}E8` }}>
          <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-3">
              <div style={{ background: AMBER }} className="w-2.5 h-2.5 rounded-full animate-pulse" />
              <div>
                <div style={{ color: PAPER, fontFamily: "Fraunces" }} className="text-lg font-semibold leading-tight">Marqet Cloud Solutions</div>
                <div style={{ color: MUTED, fontFamily: "IBM Plex Mono" }} className="text-[11px]">Data-Driven Marketing — Live Analytics Console</div>
              </div>
            </div>
            <div style={{ color: TEAL, fontFamily: "IBM Plex Mono" }} className="text-xs flex items-center gap-1.5">
              <Activity size={14} /> Live demo · mock dataset
            </div>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-6 overflow-x-auto">
          <div className="flex gap-1 pb-2">
            {TABS.map((t) => {
              const Icon = t.icon;
              const activeTab = tab === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  style={{
                    background: activeTab ? PANEL : "transparent",
                    color: activeTab ? PAPER : MUTED,
                    border: `1px solid ${activeTab ? BORDER : "transparent"}`,
                    fontFamily: "Inter",
                  }}
                  className="flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm whitespace-nowrap transition-colors"
                >
                  <Icon size={15} style={{ color: activeTab ? AMBER : MUTED }} />
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-10">

        {tab === "overview" && (
          <div>
            <SectionHeading
              eyebrow="Project Console"
              title="One system, from raw data to budget decisions"
              sub="This console demonstrates the analytics pipeline built for the Data-Driven Marketing project: integrated data feeds four live capabilities — segmentation, prediction, performance analysis and budget simulation."
            />
            <div className="flex flex-wrap gap-3 mb-8">
              <StatCard label="Blended ROAS" value="4.6x" delta="+64% vs Feb baseline" positive />
              <StatCard label="Active Segments" value="4" delta="RFM + behavioural clustering" />
              <StatCard label="Predictive Coverage" value="100%" delta="of CRM customer base" positive />
              <StatCard label="Avg. CAC" value="₹420" delta="−18% after reallocation" positive />
            </div>
            <div style={{ background: PANEL, border: `1px solid ${BORDER}`, borderRadius: 12 }} className="p-6">
              <div style={{ color: PAPER, fontFamily: "Fraunces" }} className="text-lg font-semibold mb-1">ROAS trend, last 6 months</div>
              <div style={{ color: MUTED }} className="text-xs mb-4">Reflects sequential rollout of segmentation → prediction → budget optimisation</div>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={TREND}>
                  <CartesianGrid stroke={BORDER} strokeDasharray="3 3" />
                  <XAxis dataKey="month" stroke={MUTED} tick={{ fontSize: 12, fontFamily: "IBM Plex Mono" }} />
                  <YAxis stroke={MUTED} tick={{ fontSize: 12, fontFamily: "IBM Plex Mono" }} />
                  <Tooltip contentStyle={{ background: INK, border: `1px solid ${BORDER}`, borderRadius: 8, color: PAPER }} />
                  <Line type="monotone" dataKey="roas" stroke={TEAL} strokeWidth={2.5} dot={{ r: 4, fill: TEAL }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="grid sm:grid-cols-3 gap-4 mt-6">
              {[
                ["01", "Integrate", "GA4, CRM, social & ad-platform data unified into one layer"],
                ["02", "Segment & Predict", "RFM clustering plus propensity, churn & CLV models"],
                ["03", "Act", "Budget, creative and messaging decisions update live"],
              ].map(([n, t, d]) => (
                <div key={n} style={{ background: PANEL, border: `1px solid ${BORDER}`, borderRadius: 10 }} className="p-4">
                  <div style={{ color: AMBER, fontFamily: "IBM Plex Mono" }} className="text-xs mb-2">{n}</div>
                  <div style={{ color: PAPER, fontFamily: "Inter" }} className="font-semibold text-sm mb-1">{t}</div>
                  <div style={{ color: MUTED }} className="text-xs leading-relaxed">{d}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "segments" && (
          <div>
            <SectionHeading
              eyebrow="Task 3 — Live"
              title="Select a segment to see it think"
              sub="Every segment carries its own propensity, retention and value profile. Click a card — the model panel on the right updates instantly."
            />
            <div className="grid md:grid-cols-2 gap-6">
              <div className="grid sm:grid-cols-2 gap-3">
                {SEGMENTS.map((s) => {
                  const activeSeg = s.id === activeSegment;
                  return (
                    <button
                      key={s.id}
                      onClick={() => setActiveSegment(s.id)}
                      style={{
                        background: activeSeg ? "#1B2740" : PANEL,
                        border: `1px solid ${activeSeg ? s.color : BORDER}`,
                        borderRadius: 12,
                        textAlign: "left",
                      }}
                      className="p-4 transition-all"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <Circle size={12} fill={s.color} color={s.color} />
                        <span style={{ color: MUTED, fontFamily: "IBM Plex Mono" }} className="text-[11px]">{s.share}% of base</span>
                      </div>
                      <div style={{ color: PAPER, fontFamily: "Inter" }} className="font-semibold text-sm mb-1">{s.name}</div>
                      <div style={{ color: MUTED }} className="text-xs">{s.strategy}</div>
                    </button>
                  );
                })}
              </div>

              <div style={{ background: PANEL, border: `1px solid ${BORDER}`, borderRadius: 12 }} className="p-6">
                <div className="flex items-center gap-2 mb-1">
                  <Circle size={11} fill={seg.color} color={seg.color} />
                  <span style={{ color: PAPER, fontFamily: "Fraunces" }} className="font-semibold">{seg.name}</span>
                </div>
                <div style={{ color: MUTED }} className="text-xs mb-4">Live scorecard — recomputed from mock CRM + behavioural signals</div>
                <ResponsiveContainer width="100%" height={200}>
                  <RadarChart data={radarData} outerRadius={70}>
                    <PolarGrid stroke={BORDER} />
                    <PolarAngleAxis dataKey="metric" tick={{ fill: MUTED, fontSize: 10, fontFamily: "Inter" }} />
                    <PolarRadiusAxis tick={false} axisLine={false} domain={[0, 100]} />
                    <Radar dataKey="value" stroke={seg.color} fill={seg.color} fillOpacity={0.35} />
                  </RadarChart>
                </ResponsiveContainer>
                <div className="grid grid-cols-3 gap-2 mt-4">
                  <div>
                    <div style={{ color: MUTED }} className="text-[10px] uppercase">Propensity</div>
                    <div style={{ color: PAPER, fontFamily: "IBM Plex Mono" }} className="text-lg">{seg.propensity}%</div>
                  </div>
                  <div>
                    <div style={{ color: MUTED }} className="text-[10px] uppercase">Churn risk</div>
                    <div style={{ color: seg.churnRisk > 50 ? CORAL : PAPER, fontFamily: "IBM Plex Mono" }} className="text-lg">{seg.churnRisk}%</div>
                  </div>
                  <div>
                    <div style={{ color: MUTED }} className="text-[10px] uppercase">Est. CLV</div>
                    <div style={{ color: PAPER, fontFamily: "IBM Plex Mono" }} className="text-lg">₹{seg.clv.toLocaleString("en-IN")}</div>
                  </div>
                </div>
                <div style={{ background: "#1B2740", borderRadius: 8 }} className="mt-4 p-3 flex items-start gap-2">
                  <ChevronRight size={15} style={{ color: AMBER, marginTop: 2 }} />
                  <div style={{ color: PAPER, fontFamily: "Inter" }} className="text-sm">{seg.action}</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === "predictive" && (
          <div>
            <SectionHeading
              eyebrow="Task 4 — Live"
              title="Predictive engine, applied across the base"
              sub="Propensity and churn-risk scores per segment, computed the same way in production: recency, frequency, monetary value and engagement history feed the model."
            />
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={SEGMENTS} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid stroke={BORDER} strokeDasharray="3 3" />
                <XAxis dataKey="name" stroke={MUTED} tick={{ fontSize: 10, fontFamily: "Inter" }} interval={0} angle={-12} textAnchor="end" height={70} />
                <YAxis stroke={MUTED} tick={{ fontSize: 11, fontFamily: "IBM Plex Mono" }} />
                <Tooltip contentStyle={{ background: INK, border: `1px solid ${BORDER}`, borderRadius: 8, color: PAPER }} />
                <Legend wrapperStyle={{ fontSize: 12, fontFamily: "Inter", color: MUTED }} />
                <Bar dataKey="propensity" name="Propensity %" fill={TEAL} radius={[6, 6, 0, 0]} />
                <Bar dataKey="churnRisk" name="Churn risk %" fill={CORAL} radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
            <div style={{ background: PANEL, border: `1px solid ${BORDER}`, borderRadius: 12 }} className="p-5 mt-6">
              <div style={{ color: PAPER, fontFamily: "Inter" }} className="text-sm font-semibold mb-2">Model note</div>
              <div style={{ color: MUTED }} className="text-xs leading-relaxed">
                Baseline models: logistic regression for propensity/churn, cohort-based forecasting for CLV. Validated on a hold-out
                period before being used to steer live budget or messaging decisions — scores here are illustrative, computed from the
                mock dataset shipped with this demo.
              </div>
            </div>
          </div>
        )}

        {tab === "campaign" && (
          <div>
            <SectionHeading
              eyebrow="Task 5 — Live"
              title="Channel performance, side by side"
              sub="CPC, CTR and ROAS per channel — the same view used to decide where the next rupee of spend goes."
            />
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={CHANNEL_PERF} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid stroke={BORDER} strokeDasharray="3 3" />
                <XAxis dataKey="channel" stroke={MUTED} tick={{ fontSize: 12, fontFamily: "Inter" }} />
                <YAxis stroke={MUTED} tick={{ fontSize: 11, fontFamily: "IBM Plex Mono" }} />
                <Tooltip contentStyle={{ background: INK, border: `1px solid ${BORDER}`, borderRadius: 8, color: PAPER }} />
                <Legend wrapperStyle={{ fontSize: 12, fontFamily: "Inter", color: MUTED }} />
                <Bar dataKey="roas" name="ROAS (x)" fill={AMBER} radius={[6, 6, 0, 0]} />
                <Bar dataKey="ctr" name="CTR (%)" fill={"#7C9CFF"} radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
            <div className="grid sm:grid-cols-5 gap-3 mt-6">
              {CHANNEL_PERF.map((c) => (
                <div key={c.channel} style={{ background: PANEL, border: `1px solid ${BORDER}`, borderRadius: 10 }} className="p-3">
                  <div style={{ color: PAPER, fontFamily: "Inter" }} className="text-sm font-semibold mb-2">{c.channel}</div>
                  <div style={{ color: MUTED, fontFamily: "IBM Plex Mono" }} className="text-[11px]">CPC ₹{c.cpc}</div>
                  <div style={{ color: MUTED, fontFamily: "IBM Plex Mono" }} className="text-[11px]">CTR {c.ctr}%</div>
                  <div style={{ color: TEAL, fontFamily: "IBM Plex Mono" }} className="text-[11px]">ROAS {c.roas}x</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "budget" && (
          <div>
            <SectionHeading
              eyebrow="Task 8 — Live"
              title="Shift budget toward high-propensity segments"
              sub="Drag the slider to simulate reallocating spend from low-propensity to high-propensity segments and channels, and watch projected ROAS and CAC respond."
            />
            <div style={{ background: PANEL, border: `1px solid ${BORDER}`, borderRadius: 12 }} className="p-6">
              <div className="flex items-center justify-between mb-2">
                <span style={{ color: PAPER, fontFamily: "Inter" }} className="text-sm font-semibold">Reallocation toward high-propensity segments</span>
                <span style={{ color: AMBER, fontFamily: "IBM Plex Mono" }} className="text-sm">{budgetShift}%</span>
              </div>
              <input
                type="range" min="0" max="60" value={budgetShift}
                onChange={(e) => setBudgetShift(Number(e.target.value))}
                className="w-full accent-amber-500"
                style={{ accentColor: AMBER }}
              />
              <div className="grid sm:grid-cols-2 gap-4 mt-6">
                <div style={{ background: "#1B2740", borderRadius: 10 }} className="p-4">
                  <div style={{ color: MUTED }} className="text-[11px] uppercase mb-1">Projected blended ROAS</div>
                  <div style={{ color: TEAL, fontFamily: "IBM Plex Mono" }} className="text-3xl font-semibold">{projectedROAS}x</div>
                  <div style={{ color: MUTED }} className="text-xs mt-1">vs. 4.60x baseline</div>
                </div>
                <div style={{ background: "#1B2740", borderRadius: 10 }} className="p-4">
                  <div style={{ color: MUTED }} className="text-[11px] uppercase mb-1">Projected CAC</div>
                  <div style={{ color: PAPER, fontFamily: "IBM Plex Mono" }} className="text-3xl font-semibold">₹{projectedCAC}</div>
                  <div style={{ color: MUTED }} className="text-xs mt-1">vs. ₹420 baseline</div>
                </div>
              </div>
              <div style={{ color: MUTED }} className="text-xs mt-5 leading-relaxed">
                Simulation logic: every 10 points of reallocation toward High-Value Loyalists and Growth Potential segments is modelled
                as +0.135x ROAS and −₹31 CAC, consistent with the 10–30% marketing-efficiency range referenced in the project's market
                research (Task 1).
              </div>
            </div>
          </div>
        )}

        {tab === "dashboard" && (
          <div>
            <SectionHeading
              eyebrow="Task 9 — Live"
              title="Executive view"
              sub="What leadership sees on a weekly refresh — spend efficiency, segment mix and channel allocation in one screen."
            />
            <div className="grid md:grid-cols-2 gap-6">
              <div style={{ background: PANEL, border: `1px solid ${BORDER}`, borderRadius: 12 }} className="p-6">
                <div style={{ color: PAPER, fontFamily: "Fraunces" }} className="font-semibold mb-4">Segment mix</div>
                <ResponsiveContainer width="100%" height={220}>
                  <PieChart>
                    <Pie data={SEGMENTS} dataKey="share" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={3}>
                      {SEGMENTS.map((s) => <Cell key={s.id} fill={s.color} stroke={INK} />)}
                    </Pie>
                    <Tooltip contentStyle={{ background: INK, border: `1px solid ${BORDER}`, borderRadius: 8, color: PAPER }} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex flex-wrap gap-3 mt-2 justify-center">
                  {SEGMENTS.map((s) => (
                    <div key={s.id} className="flex items-center gap-1.5">
                      <Circle size={9} fill={s.color} color={s.color} />
                      <span style={{ color: MUTED, fontFamily: "Inter" }} className="text-[11px]">{s.name}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ background: PANEL, border: `1px solid ${BORDER}`, borderRadius: 12 }} className="p-6">
                <div style={{ color: PAPER, fontFamily: "Fraunces" }} className="font-semibold mb-4">This week at a glance</div>
                <div className="space-y-3">
                  {[
                    ["Total spend", "₹18.4L", null],
                    ["Blended ROAS", "4.6x", "+0.5x WoW"],
                    ["Best channel", "Email — 7.6x ROAS", null],
                    ["Watch item", "Display ROAS below target", "flag"],
                  ].map(([l, v, d]) => (
                    <div key={l} className="flex items-center justify-between" style={{ borderBottom: `1px solid ${BORDER}` }}>
                      <span style={{ color: MUTED, fontFamily: "Inter" }} className="text-xs py-2">{l}</span>
                      <span style={{ color: d === "flag" ? CORAL : PAPER, fontFamily: "IBM Plex Mono" }} className="text-xs py-2">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

      </div>

      <div style={{ borderTop: `1px solid ${BORDER}`, color: MUTED, fontFamily: "IBM Plex Mono" }} className="max-w-6xl mx-auto px-6 py-6 text-[11px] flex justify-between flex-wrap gap-2">
        <span>Marqet Cloud Solutions Private Limited · Noida, India</span>
        <span>Illustrative demo — figures are simulated, not live production data</span>
      </div>
    </div>
  );
}
