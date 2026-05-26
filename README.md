# 🔐 VaultScan — Vendor Risk Intelligence Platform

> Assess. Score. Trust.

A third-party vendor risk assessment portal built for GRC and InfoSec teams.
Aligned with NIST CSF v1.1 · ISO 27001:2022 · SOC 2 · CIS Controls v8 · GDPR · HIPAA.

---

## What makes this different

| Feature | Description |
|---|---|
| **Risk Appetite Calibration** | Set Conservative / Balanced / Open tolerance before scoring — thresholds adjust accordingly |
| **CVSS-Style Risk Matrix** | Findings plotted on likelihood × impact grid — same methodology as NIST NVD |
| **Threat Exposure Heatmap** | Per-domain threat intensity visualised as inverse of domain score |
| **30/60/90-Day Roadmap** | Findings automatically prioritised into phased remediation timeline |
| **Weighted Scoring Engine** | NIST CSF domain weights produce precise 0–100 composite score |
| **PDF Report Export** | 5-page audit-ready report generated entirely in-browser |

---

## Setup

```bash
npm install
npm start
```

Opens at **http://localhost:3000**

---

## File Structure

```
vaultscan/
├── public/
│   ├── index.html          # App shell + DM Serif/Sans/Mono fonts
│   └── favicon.svg         # Padlock + scan line logo (shows in browser tab)
├── src/
│   ├── components/
│   │   └── Logo.js         # SVG VaultScan padlock logo
│   ├── pages/
│   │   ├── Landing.js      # Editorial hero, feature grid, stats
│   │   ├── AppetitePage.js # Risk appetite selector (new)
│   │   ├── OrgForm.js      # 8-field vendor profile form
│   │   ├── Assessment.js   # 14-question multi-step wizard
│   │   └── Report.js       # Full report: matrix, heatmap, timeline, PDF
│   ├── utils/
│   │   └── questions.js    # Questions, domains, scoring engine, CVSS logic
│   ├── App.js              # Page router + global state
│   ├── index.js            # Entry point
│   └── index.css           # Warm editorial theme (cream + ink + orange)
├── package.json
└── README.md
```

---

## Security Notes

- ✅ No `dangerouslySetInnerHTML` anywhere
- ✅ No `eval()` or `new Function()`
- ✅ No external API calls — 100% browser-local
- ✅ No `localStorage` or `sessionStorage`
- ✅ No hardcoded secrets or API keys
- ✅ Email input validated with RFC-compliant regex
- ✅ All user input rendered as React text nodes (auto-escaped)
- ✅ PDF generated client-side via jsPDF — no data leaves the browser

---

## Design

Theme: warm off-white + deep ink + blood orange accent.
Fonts: DM Serif Display (headings) · DM Sans (body) · DM Mono (labels/code).
Nothing like the dark/neon aesthetic — editorial, professional, distinctive.

---

*VaultScan is for internal GRC/compliance use. All processing is local.*
