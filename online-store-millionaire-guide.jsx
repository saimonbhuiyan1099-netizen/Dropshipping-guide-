import { useState } from "react";

const data = {
  phases: [
    {
      id: 1,
      month: "Month 1–2",
      title: "Foundation & Setup",
      color: "#00FF87",
      icon: "🏗️",
      steps: [
        {
          title: "Niche Select করো (সবচেয়ে গুরুত্বপূর্ণ)",
          details: [
            "Trending + Evergreen niche বেছে নাও",
            "Best niches 2025: AI Tools, Pet Products, Home Fitness, Beauty/Skincare, Baby Products, Phone Accessories",
            "Competitor research: TikTok, Amazon Best Sellers, Google Trends দেখো",
            "Target: USA/UK/Canada market (বড় spending power)",
          ],
        },
        {
          title: "Store Setup (Shopify recommended)",
          details: [
            "Shopify Basic: $39/month — সবচেয়ে বেশি use হয়",
            "Domain কেনো: $10–15/year (Namecheap/GoDaddy)",
            "Free theme দিয়ে শুরু করো — Dawn বা Refresh",
            "Payment: Shopify Payments বা Stripe connect করো",
          ],
        },
        {
          title: "Product Sourcing",
          details: [
            "DSers + AliExpress: Dropshipping এর জন্য সবচেয়ে popular",
            "AutoDS: AI-powered product research + auto fulfillment",
            "Zendrop: USA-based supplier, faster shipping",
            "CJDropshipping: Good quality + branding option",
          ],
        },
      ],
    },
    {
      id: 2,
      month: "Month 2–3",
      title: "AI Tools দিয়ে Scale করো",
      color: "#FF6B6B",
      icon: "🤖",
      steps: [
        {
          title: "AI Product Research",
          details: [
            "Minea / AdSpy: Winning ads খুঁজে বের করো",
            "Sell The Trend: AI দিয়ে trending products detect করে",
            "Exploding Topics: আগে থেকে trending জানা যায়",
            "ChatGPT: Product description, ad copy, email সব লেখায়",
          ],
        },
        {
          title: "AI Marketing Setup",
          details: [
            "AdCreative.ai: AI দিয়ে high-converting ads বানাও",
            "Canva AI: Product graphics, social posts",
            "Jasper / Copy.ai: Email marketing copy",
            "ElevenLabs: AI voiceover for video ads",
          ],
        },
        {
          title: "Traffic Strategy",
          details: [
            "TikTok Organic: FREE — phone দিয়ে product video বানাও",
            "TikTok Ads: $20–50/day দিয়ে শুরু করা যায়",
            "Meta (Facebook/Instagram) Ads: Retargeting এ best",
            "Pinterest: বিশেষত home, beauty niche এ powerful",
          ],
        },
      ],
    },
    {
      id: 3,
      month: "Month 3–5",
      title: "Revenue Scaling",
      color: "#FFD93D",
      icon: "📈",
      steps: [
        {
          title: "Winning Product পেলে Scale করো",
          details: [
            "ROAS 3x+ হলে ad spend বাড়াও (double করো)",
            "একটি winning product = $50K–$500K possible",
            "Look-alike audience তৈরি করো",
            "Retargeting campaign চালু রাখো সবসময়",
          ],
        },
        {
          title: "Store Optimize করো",
          details: [
            "Upsell / Cross-sell apps: Zipify, ReConvert",
            "Email marketing: Klaviyo দিয়ে abandoned cart recover",
            "SMS marketing: Postscript — open rate ৯০%+",
            "Review apps: Judge.me দিয়ে social proof বাড়াও",
          ],
        },
        {
          title: "Brand Building",
          details: [
            "Private label: AliExpress supplier কে custom packaging দিতে বলো",
            "নিজের brand name + logo তৈরি করো",
            "Brand = বেশি trust = বেশি conversion",
            "Amazon এও list করো একই product",
          ],
        },
      ],
    },
    {
      id: 4,
      month: "Month 5–6",
      title: "Million Dollar Path",
      color: "#C77DFF",
      icon: "💰",
      steps: [
        {
          title: "Real Numbers (Realistic Example)",
          details: [
            "Day 1–30: Setup + testing, $0–$500 revenue",
            "Day 31–60: First sales, $500–$5,000/month",
            "Day 61–90: Winning product, $5K–$30K/month",
            "Month 4–6: Scaling, $50K–$200K/month possible",
          ],
        },
        {
          title: "Smart Money Move",
          details: [
            "Revenue ≠ Profit — ad spend ৩০–৪০% যাবে",
            "Net profit margin লক্ষ্য: ২০–৩০%",
            "$1M revenue = $200K–$300K actual profit",
            "Profit reinvest করো ads + inventory তে",
          ],
        },
        {
          title: "Exit Strategy (Bonus)",
          details: [
            "Store বেচে দিতে পারো: 2–4x annual profit এ",
            "Platform: Acquire.com, Flippa",
            "$300K/year profit store = $600K–$1.2M sale",
            "এটাই asli 'million dollar' shortcut",
          ],
        },
      ],
    },
  ],
  tools: [
    { name: "Shopify", use: "Store platform", cost: "$39/mo", tag: "MUST" },
    { name: "DSers/AutoDS", use: "Product sourcing", cost: "Free–$30/mo", tag: "MUST" },
    { name: "TikTok Ads", use: "Traffic", cost: "$20+/day", tag: "MUST" },
    { name: "Klaviyo", use: "Email marketing", cost: "Free start", tag: "MUST" },
    { name: "Minea", use: "Product research", cost: "$49/mo", tag: "Smart" },
    { name: "AdCreative.ai", use: "AI ad creatives", cost: "$29/mo", tag: "Smart" },
    { name: "ChatGPT Plus", use: "Copy + strategy", cost: "$20/mo", tag: "Smart" },
    { name: "Canva Pro", use: "Design", cost: "$13/mo", tag: "Smart" },
  ],
  mistakes: [
    "Product research ছাড়াই store বানানো — most common mistake",
    "Ads এ $500 ঢালা কিন্তু offer test না করা",
    "একটা product fail করলে quit করা — ১০–২০টা test করতে হয়",
    "Profit calculate না করে revenue দেখে excited হওয়া",
    "Niche too broad রাখা — specific হলে conversion বেশি",
    "Store slow রাখা — speed score ৭০+ রাখো সবসময়",
  ],
};

export default function Guide() {
  const [activePhase, setActivePhase] = useState(0);
  const [activeStep, setActiveStep] = useState(null);

  const phase = data.phases[activePhase];

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0A0A0F",
      fontFamily: "'Outfit', 'Segoe UI', sans-serif",
      color: "#E8E8F0",
      padding: "0",
    }}>
      {/* Import font */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;700;900&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #111; }
        ::-webkit-scrollbar-thumb { background: #333; border-radius: 4px; }
        .phase-btn:hover { transform: translateY(-2px); }
        .step-card:hover { border-color: rgba(255,255,255,0.15) !important; }
        .tool-row:hover { background: rgba(255,255,255,0.04) !important; }
        .mistake-item:hover { background: rgba(255,100,100,0.08) !important; }
      `}</style>

      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #0D0D1A 0%, #1A0A2E 50%, #0A1A1A 100%)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        padding: "40px 24px 32px",
        textAlign: "center",
      }}>
        <div style={{
          display: "inline-block",
          background: "linear-gradient(90deg, #00FF87, #60EFFF)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          fontSize: "13px",
          fontWeight: 700,
          letterSpacing: "3px",
          textTransform: "uppercase",
          marginBottom: "12px",
        }}>
          Complete Blueprint 2025
        </div>
        <h1 style={{
          fontSize: "clamp(28px, 6vw, 52px)",
          fontWeight: 900,
          lineHeight: 1.1,
          marginBottom: "12px",
          background: "linear-gradient(135deg, #fff 0%, #aaa 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}>
          Online Store থেকে<br />
          <span style={{
            background: "linear-gradient(90deg, #FFD93D, #FF6B6B)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}>Million Dollar</span> Income
        </h1>
        <p style={{ color: "#888", fontSize: "15px", maxWidth: "480px", margin: "0 auto" }}>
          Dropshipping + AI Strategy — 3 থেকে 6 মাসে realistic roadmap
        </p>

        {/* Stats bar */}
        <div style={{
          display: "flex",
          justifyContent: "center",
          gap: "32px",
          marginTop: "32px",
          flexWrap: "wrap",
        }}>
          {[
            { label: "Starting Budget", value: "$500–$1K" },
            { label: "Timeline", value: "3–6 Months" },
            { label: "Success Rate", value: "Top 5–10%" },
            { label: "Potential Revenue", value: "$50K–$1M+" },
          ].map((s) => (
            <div key={s.label} style={{ textAlign: "center" }}>
              <div style={{ fontSize: "20px", fontWeight: 800, color: "#fff" }}>{s.value}</div>
              <div style={{ fontSize: "11px", color: "#666", marginTop: "2px" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: "860px", margin: "0 auto", padding: "32px 16px" }}>

        {/* Phase Selector */}
        <div style={{
          display: "flex",
          gap: "10px",
          marginBottom: "28px",
          overflowX: "auto",
          paddingBottom: "4px",
        }}>
          {data.phases.map((p, i) => (
            <button
              key={p.id}
              className="phase-btn"
              onClick={() => { setActivePhase(i); setActiveStep(null); }}
              style={{
                flex: "0 0 auto",
                padding: "10px 18px",
                borderRadius: "100px",
                border: `2px solid ${activePhase === i ? p.color : "rgba(255,255,255,0.08)"}`,
                background: activePhase === i ? `${p.color}18` : "transparent",
                color: activePhase === i ? p.color : "#888",
                fontSize: "13px",
                fontWeight: 700,
                cursor: "pointer",
                transition: "all 0.2s ease",
                whiteSpace: "nowrap",
              }}
            >
              {p.icon} {p.month}
            </button>
          ))}
        </div>

        {/* Phase Title */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          marginBottom: "20px",
        }}>
          <div style={{
            width: "4px",
            height: "40px",
            borderRadius: "4px",
            background: phase.color,
          }} />
          <div>
            <div style={{ fontSize: "11px", color: "#666", fontWeight: 600, textTransform: "uppercase", letterSpacing: "2px" }}>
              Phase {phase.id}
            </div>
            <div style={{ fontSize: "22px", fontWeight: 800, color: "#fff" }}>
              {phase.title}
            </div>
          </div>
        </div>

        {/* Step Cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "40px" }}>
          {phase.steps.map((step, i) => (
            <div
              key={i}
              className="step-card"
              onClick={() => setActiveStep(activeStep === i ? null : i)}
              style={{
                border: `1px solid ${activeStep === i ? phase.color + "50" : "rgba(255,255,255,0.07)"}`,
                borderRadius: "16px",
                background: activeStep === i ? `${phase.color}08` : "rgba(255,255,255,0.02)",
                padding: "20px 24px",
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
            >
              <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    background: `${phase.color}20`,
                    border: `1px solid ${phase.color}40`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "13px",
                    fontWeight: 800,
                    color: phase.color,
                    flexShrink: 0,
                  }}>
                    {i + 1}
                  </div>
                  <span style={{ fontSize: "16px", fontWeight: 700, color: "#E0E0F0" }}>
                    {step.title}
                  </span>
                </div>
                <span style={{ color: "#555", fontSize: "18px", transition: "transform 0.2s", transform: activeStep === i ? "rotate(90deg)" : "none" }}>›</span>
              </div>

              {activeStep === i && (
                <div style={{
                  marginTop: "16px",
                  paddingTop: "16px",
                  borderTop: `1px solid rgba(255,255,255,0.05)`,
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}>
                  {step.details.map((d, j) => (
                    <div key={j} style={{
                      display: "flex",
                      gap: "10px",
                      alignItems: "flex-start",
                    }}>
                      <span style={{
                        width: "6px",
                        height: "6px",
                        borderRadius: "50%",
                        background: phase.color,
                        marginTop: "7px",
                        flexShrink: 0,
                      }} />
                      <span style={{ fontSize: "14px", color: "#B0B0C8", lineHeight: 1.6 }}>{d}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Tools Section */}
        <div style={{ marginBottom: "40px" }}>
          <h2 style={{
            fontSize: "18px",
            fontWeight: 800,
            color: "#fff",
            marginBottom: "16px",
            paddingBottom: "12px",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
          }}>
            🛠 Essential Tools & Monthly Cost
          </h2>
          <div style={{
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: "16px",
            overflow: "hidden",
          }}>
            {data.tools.map((t, i) => (
              <div
                key={i}
                className="tool-row"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "14px 20px",
                  borderBottom: i < data.tools.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none",
                  transition: "background 0.15s",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <span style={{
                    fontSize: "10px",
                    fontWeight: 700,
                    padding: "3px 8px",
                    borderRadius: "4px",
                    background: t.tag === "MUST" ? "#00FF8720" : "#FFD93D20",
                    color: t.tag === "MUST" ? "#00FF87" : "#FFD93D",
                    border: `1px solid ${t.tag === "MUST" ? "#00FF8730" : "#FFD93D30"}`,
                  }}>
                    {t.tag}
                  </span>
                  <div>
                    <div style={{ fontSize: "14px", fontWeight: 700, color: "#E0E0F0" }}>{t.name}</div>
                    <div style={{ fontSize: "12px", color: "#666" }}>{t.use}</div>
                  </div>
                </div>
                <div style={{ fontSize: "13px", fontWeight: 700, color: "#888" }}>{t.cost}</div>
              </div>
            ))}
          </div>
          <div style={{
            marginTop: "12px",
            padding: "14px 20px",
            background: "rgba(0,255,135,0.06)",
            border: "1px solid rgba(0,255,135,0.15)",
            borderRadius: "12px",
            fontSize: "13px",
            color: "#99EEC4",
          }}>
            💡 মোট starting cost: ~$150–250/month (tools) + $20–50/day (ads) — মোট ~$800–1500 দিয়ে শুরু সম্ভব
          </div>
        </div>

        {/* Mistakes to Avoid */}
        <div style={{ marginBottom: "40px" }}>
          <h2 style={{
            fontSize: "18px",
            fontWeight: 800,
            color: "#fff",
            marginBottom: "16px",
            paddingBottom: "12px",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
          }}>
            ⚠️ এই Mistakes করলে Fail করবে
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {data.mistakes.map((m, i) => (
              <div
                key={i}
                className="mistake-item"
                style={{
                  display: "flex",
                  gap: "12px",
                  alignItems: "flex-start",
                  padding: "12px 16px",
                  borderRadius: "10px",
                  border: "1px solid rgba(255,100,100,0.1)",
                  transition: "background 0.15s",
                }}
              >
                <span style={{ color: "#FF6B6B", fontSize: "16px", flexShrink: 0 }}>✕</span>
                <span style={{ fontSize: "14px", color: "#B0B0C8", lineHeight: 1.5 }}>{m}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Reality Check */}
        <div style={{
          padding: "24px",
          borderRadius: "20px",
          background: "linear-gradient(135deg, rgba(200,120,255,0.08), rgba(96,239,255,0.06))",
          border: "1px solid rgba(200,120,255,0.2)",
          marginBottom: "32px",
        }}>
          <div style={{ fontSize: "20px", marginBottom: "12px" }}>🎯 Reality Check — সত্যি কথা</div>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {[
              "✅ 3-6 মাসে $10K–$50K/month সম্ভব — অনেকেই করেছে",
              "✅ $1M+ revenue 6-12 মাসে possible — কিন্তু rare (top 1-2%)",
              "⚡ সফলতার key: সঠিক product + testing + scale করার সাহস",
              "⚡ ৯৫% মানুষ fail করে কারণ তারা ৩০ দিনেই quit করে",
              "🔥 তোমার ভাই যদি ৬ মাস consistently কাজ করে — result আসবেই",
            ].map((r, i) => (
              <div key={i} style={{ fontSize: "14px", color: "#C0C0D8", lineHeight: 1.6 }}>{r}</div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div style={{ textAlign: "center", color: "#444", fontSize: "12px", paddingBottom: "16px" }}>
          Made with ❤️ for Saimon's brother — Start করো, fail করো, শেখো, জিতে যাও 🚀
        </div>
      </div>
    </div>
  );
}
