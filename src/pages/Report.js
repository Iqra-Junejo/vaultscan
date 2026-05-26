import React, { useEffect, useState, useRef } from 'react';
import Logo from '../components/Logo';
import { calculateScore, DOMAINS, QUESTIONS, RISK_APPETITE } from '../utils/questions';

// ─── Score ring (SVG) ───────────────────────────────────────
function ScoreRing({ score, color, size = 140 }) {
  const [displayed, setDisplayed] = useState(0);
  const r = size / 2 - 10;
  const circ = 2 * Math.PI * r;
  const offset = circ - (displayed / 100) * circ;

  useEffect(() => {
    let start = null;
    const duration = 1200;
    function step(ts) {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      setDisplayed(Math.round(ease * score));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }, [score]);

  return (
    <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--cream-dark)" strokeWidth="7" />
      <circle
        cx={size / 2} cy={size / 2} r={r} fill="none"
        stroke={color} strokeWidth="7"
        strokeDasharray={circ} strokeDashoffset={offset}
        strokeLinecap="round"
        style={{ transition: 'stroke-dashoffset 0.05s linear' }}
      />
      <text
        x={size / 2} y={size / 2 + 2}
        textAnchor="middle" dominantBaseline="middle"
        style={{ transform: `rotate(90deg)`, transformOrigin: `${size / 2}px ${size / 2}px`, fill: color, fontFamily: 'DM Serif Display, serif', fontSize: size * 0.23, fontWeight: 400 }}
      >
        {displayed}
      </text>
    </svg>
  );
}

// ─── CVSS Risk Matrix ───────────────────────────────────────
function RiskMatrix({ matrixData }) {
  function cellColor(l, i) {
    const score = l * i;
    if (score >= 20) return { bg: 'rgba(196,42,42,0.12)', text: '#c42a2a', label: 'Critical' };
    if (score >= 12) return { bg: 'rgba(196,124,26,0.12)', text: '#c47c1a', label: 'High' };
    if (score >= 6)  return { bg: 'rgba(196,196,26,0.12)', text: '#8a8a1a', label: 'Medium' };
    return { bg: 'rgba(45,122,79,0.1)', text: '#2d7a4f', label: 'Low' };
  }

  // Which cells have findings?
  const dotMap = {};
  matrixData.forEach(d => {
    const key = `${d.likelihood}-${d.impact}`;
    if (!dotMap[key]) dotMap[key] = [];
    dotMap[key].push(d);
  });

  return (
    <div>
      <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end', marginBottom: 8 }}>
        <div style={{ width: 60, fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--ink-faint)', textAlign: 'right', paddingBottom: 4 }}>
          LIKELIHOOD →
        </div>
        <div>
          {/* Column headers */}
          <div style={{ display: 'flex', gap: 4, marginBottom: 4, marginLeft: 52 }}>
            {[1, 2, 3, 4, 5].map(l => (
              <div key={l} style={{ width: 52, textAlign: 'center', fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--ink-faint)' }}>
                {l}
              </div>
            ))}
          </div>
          {/* Grid */}
          {[5, 4, 3, 2, 1].map(impact => (
            <div key={impact} style={{ display: 'flex', gap: 4, marginBottom: 4, alignItems: 'center' }}>
              <div style={{ width: 48, textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--ink-faint)', paddingRight: 6 }}>
                {impact}
              </div>
              {[1, 2, 3, 4, 5].map(likelihood => {
                const c = cellColor(likelihood, impact);
                const dots = dotMap[`${likelihood}-${impact}`] || [];
                return (
                  <div
                    key={likelihood}
                    title={dots.map(d => DOMAINS[d.domain]?.abbr).join(', ')}
                    style={{
                      width: 52, height: 38,
                      background: c.bg,
                      borderRadius: 'var(--radius-sm)',
                      border: `1px solid ${c.text}22`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      position: 'relative',
                      cursor: dots.length ? 'pointer' : 'default',
                    }}
                  >
                    {dots.length > 0 && (
                      <div style={{
                        width: 18, height: 18,
                        borderRadius: '50%',
                        background: c.text,
                        color: '#fff',
                        fontFamily: 'var(--font-mono)',
                        fontSize: 9,
                        fontWeight: 500,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}>
                        {dots.length}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
      {/* Impact label */}
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--ink-faint)', textAlign: 'left', paddingLeft: 108, marginTop: 4 }}>
        ↑ IMPACT
      </div>
      {/* Legend */}
      <div style={{ display: 'flex', gap: 16, marginTop: 10 }}>
        {[['Critical', '#c42a2a'], ['High', '#c47c1a'], ['Medium', '#8a8a1a'], ['Low', '#2d7a4f']].map(([l, c]) => (
          <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <div style={{ width: 10, height: 10, borderRadius: 2, background: `${c}22`, border: `1px solid ${c}44` }} />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--ink-faint)' }}>{l}</span>
          </div>
        ))}
        <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <div style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--ink)' }} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--ink-faint)' }}>Finding</span>
        </div>
      </div>
    </div>
  );
}

// ─── Threat Heatmap ─────────────────────────────────────────
function ThreatHeatmap({ domainAvgs }) {
  const [revealed, setRevealed] = useState(false);
  useEffect(() => { setTimeout(() => setRevealed(true), 300); }, []);

  const entries = Object.entries(DOMAINS).map(([key, d]) => ({
    ...d, score: domainAvgs[d.name] || 0,
    threat: 100 - (domainAvgs[d.name] || 0),
  })).sort((a, b) => b.threat - a.threat);

  function threatColor(threat) {
    if (threat >= 70) return '#c42a2a';
    if (threat >= 45) return '#c47c1a';
    if (threat >= 25) return '#c4c41a';
    return '#2d7a4f';
  }

  return (
    <div>
      {entries.map((d, i) => (
        <div key={d.name} style={{ marginBottom: 14, animationDelay: `${i * 0.08}s` }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
            <span style={{ fontSize: 13, color: 'var(--ink)', fontWeight: 500 }}>{d.name}</span>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-faint)' }}>Score: {d.score}</span>
              <span style={{
                fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500,
                color: threatColor(d.threat),
                background: `${threatColor(d.threat)}18`,
                padding: '2px 7px', borderRadius: 3,
              }}>
                {d.threat >= 70 ? 'HIGH THREAT' : d.threat >= 45 ? 'MOD. THREAT' : d.threat >= 25 ? 'LOW-MOD' : 'LOW THREAT'}
              </span>
            </div>
          </div>
          <div style={{ height: 10, background: 'var(--cream-dark)', borderRadius: 4, overflow: 'hidden' }}>
            <div
              className="heatmap-bar"
              style={{
                width: revealed ? `${d.threat}%` : '0%',
                background: `linear-gradient(90deg, ${threatColor(d.threat)}88, ${threatColor(d.threat)})`,
                transitionDelay: `${i * 0.08}s`,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Remediation Timeline ───────────────────────────────────
function RemediationTimeline({ timeline }) {
  const phases = [
    { key: 'immediate', data: timeline.immediate },
    { key: 'shortTerm', data: timeline.shortTerm },
    { key: 'mediumTerm', data: timeline.mediumTerm },
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 0, border: '1px solid var(--parchment)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
      {phases.map(({ key, data }, pi) => (
        <div key={key} style={{ padding: '18px 16px', borderRight: pi < 2 ? '1px solid var(--parchment)' : 'none' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: data.color, flexShrink: 0 }} />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: data.color, fontWeight: 500 }}>
              {data.label}
            </span>
          </div>
          {data.items.length === 0 ? (
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-faint)' }}>No items in this phase.</p>
          ) : (
            data.items.map((item, i) => (
              <div key={i} style={{ marginBottom: 10, paddingBottom: 10, borderBottom: i < data.items.length - 1 ? '1px solid var(--cream-dark)' : 'none' }}>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--ink-faint)', marginBottom: 3 }}>
                  {item.domain}
                </p>
                <p style={{ fontSize: 12, color: 'var(--ink)', lineHeight: 1.5 }}>
                  {item.action?.substring(0, 100)}{item.action?.length > 100 ? '…' : ''}
                </p>
              </div>
            ))
          )}
        </div>
      ))}
    </div>
  );
}

// ─── Main Report ────────────────────────────────────────────
export default function Report({ orgData, answers, appetite, onRestart }) {
  const result = calculateScore(answers, appetite);
  const [ready, setReady] = useState(false);

  useEffect(() => { setTimeout(() => setReady(true), 200); }, []);

  async function downloadPDF() {
    const { jsPDF } = await import('jspdf');
    await import('jspdf-autotable');
    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const W = 210, M = 18;

    const cream = [245, 240, 232];
    const ink   = [26, 26, 46];
    const orange = [232, 82, 26];
    const muted  = [90, 90, 114];

    // ── Cover ──
    doc.setFillColor(...cream);
    doc.rect(0, 0, W, 297, 'F');
    doc.setFillColor(...ink);
    doc.rect(0, 0, W, 68, 'F');

    // Logo text on cover
    doc.setTextColor(...cream);
    doc.setFontSize(28);
    doc.setFont('helvetica', 'bold');
    doc.text('VaultScan', M, 28);
    doc.setTextColor(...orange);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text('VENDOR RISK INTELLIGENCE', M, 36);

    doc.setDrawColor(...orange);
    doc.setLineWidth(0.4);
    doc.line(M, 42, W - M, 42);

    doc.setTextColor(...cream);
    doc.setFontSize(10);
    doc.text('VENDOR RISK ASSESSMENT REPORT', M, 50);
    doc.text(`CONFIDENTIAL  ·  ${orgData?.assessmentDate || ''}`, M, 58);

    // Vendor name
    doc.setTextColor(...ink);
    doc.setFontSize(22);
    doc.setFont('helvetica', 'bold');
    doc.text(orgData?.vendorName || 'Vendor', M, 90);
    doc.setFontSize(13);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...muted);
    doc.text(`${orgData?.industry || ''} · ${orgData?.companySize || ''}`, M, 100);

    // Score box
    doc.setFillColor(255, 255, 255);
    doc.roundedRect(M, 115, W - M * 2, 52, 4, 4, 'F');
    doc.setDrawColor(...orange);
    doc.setLineWidth(0.5);
    doc.line(M, 115, M, 167);

    doc.setTextColor(...orange);
    doc.setFontSize(42);
    doc.setFont('helvetica', 'bold');
    doc.text(result.grade, M + 10, 148);

    doc.setTextColor(...ink);
    doc.setFontSize(18);
    doc.text(`${result.overall}/100`, M + 34, 135);
    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...muted);
    doc.text(result.gradeLabel, M + 34, 145);
    doc.setFontSize(10);
    doc.text(`Risk Appetite: ${RISK_APPETITE[appetite]?.label || 'Balanced'}`, M + 34, 155);
    doc.text(`Assessor: ${orgData?.assessorName || ''}`, M + 34, 163);

    // Meta table
    doc.autoTable({
      startY: 180,
      head: [['Field', 'Value']],
      body: [
        ['Vendor', orgData?.vendorName || '—'],
        ['Industry', orgData?.industry || '—'],
        ['Company Size', orgData?.companySize || '—'],
        ['Data Access', orgData?.dataAccess || '—'],
        ['Contract Type', orgData?.contractType || '—'],
        ['Contact', `${orgData?.contactName || '—'} · ${orgData?.contactEmail || '—'}`],
        ['Assessor', orgData?.assessorName || '—'],
        ['Assessment Date', orgData?.assessmentDate || '—'],
        ['Framework Alignment', 'NIST CSF v1.1 · ISO 27001:2022 · SOC 2 · CIS Controls v8'],
      ],
      theme: 'plain',
      headStyles: { fillColor: ink, textColor: cream, fontStyle: 'bold', fontSize: 9 },
      bodyStyles: { fillColor: cream, textColor: ink, fontSize: 9 },
      alternateRowStyles: { fillColor: [237, 231, 217] },
      margin: { left: M, right: M },
    });

    // ── Domain Scores page ──
    doc.addPage();
    doc.setFillColor(...cream);
    doc.rect(0, 0, W, 297, 'F');
    doc.setFillColor(...ink);
    doc.rect(0, 0, W, 18, 'F');
    doc.setTextColor(...cream);
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.text('VAULTSCAN · DOMAIN RISK SCORES', M, 12);

    doc.setTextColor(...ink);
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.text('Domain Risk Scores', M, 34);

    doc.autoTable({
      startY: 42,
      head: [['Domain', 'Score', 'Grade', 'Risk Level', 'Weight']],
      body: Object.values(DOMAINS).map(d => [
        d.name,
        `${result.domainAvgs[d.name] || 0}/100`,
        gradeFromScore(result.domainAvgs[d.name] || 0),
        riskLevel(result.domainAvgs[d.name] || 0),
        `${Math.round(d.weight * 100)}%`,
      ]),
      theme: 'plain',
      headStyles: { fillColor: ink, textColor: cream, fontStyle: 'bold', fontSize: 9 },
      bodyStyles: { fillColor: [255, 255, 255], textColor: ink, fontSize: 9 },
      alternateRowStyles: { fillColor: cream },
      margin: { left: M, right: M },
    });

    // ── Findings page ──
    if (result.findings.length > 0) {
      doc.addPage();
      doc.setFillColor(...cream);
      doc.rect(0, 0, W, 297, 'F');
      doc.setFillColor(...ink);
      doc.rect(0, 0, W, 18, 'F');
      doc.setTextColor(...cream);
      doc.setFontSize(9);
      doc.text('VAULTSCAN · RISK FINDINGS & RECOMMENDATIONS', M, 12);

      doc.setTextColor(...ink);
      doc.setFontSize(18);
      doc.setFont('helvetica', 'bold');
      doc.text(`Risk Findings (${result.findings.length})`, M, 34);

      doc.autoTable({
        startY: 42,
        head: [['#', 'Domain', 'Finding', 'Score', 'Severity', 'Recommendation']],
        body: result.findings.map((f, i) => [
          `#${i + 1}`,
          f.domain,
          f.question.length > 55 ? f.question.substring(0, 52) + '…' : f.question,
          `${f.score}/100`,
          f.risk === 'high' ? 'HIGH' : 'MEDIUM',
          f.recommendation?.substring(0, 80) + '…',
        ]),
        theme: 'plain',
        headStyles: { fillColor: ink, textColor: cream, fontStyle: 'bold', fontSize: 8 },
        bodyStyles: { fillColor: [255, 255, 255], textColor: ink, fontSize: 7.5 },
        alternateRowStyles: { fillColor: cream },
        columnStyles: { 0: { cellWidth: 8 }, 1: { cellWidth: 30 }, 2: { cellWidth: 42 }, 3: { cellWidth: 14 }, 4: { cellWidth: 16 }, 5: { cellWidth: 54 } },
        margin: { left: M, right: M },
      });
    }

    // ── Remediation Timeline ──
    doc.addPage();
    doc.setFillColor(...cream);
    doc.rect(0, 0, W, 297, 'F');
    doc.setFillColor(...ink);
    doc.rect(0, 0, W, 18, 'F');
    doc.setTextColor(...cream);
    doc.setFontSize(9);
    doc.text('VAULTSCAN · REMEDIATION ROADMAP', M, 12);

    doc.setTextColor(...ink);
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.text('30/60/90-Day Remediation Roadmap', M, 34);

    const { immediate, shortTerm, mediumTerm } = result.timeline;
    let ty = 45;
    [immediate, shortTerm, mediumTerm].forEach(phase => {
      if (phase.items.length === 0) return;
      doc.setFontSize(11);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(...orange);
      doc.text(phase.label, M, ty);
      ty += 6;
      phase.items.forEach(item => {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8);
        doc.setTextColor(...muted);
        doc.text(`${item.domain}:`, M + 4, ty);
        doc.setTextColor(...ink);
        const wrapped = doc.splitTextToSize(item.action || '', W - M * 2 - 30);
        doc.text(wrapped, M + 28, ty);
        ty += wrapped.length * 5 + 3;
        if (ty > 270) { doc.addPage(); ty = 25; }
      });
      ty += 6;
    });

    // ── Executive Summary ──
    doc.addPage();
    doc.setFillColor(...cream);
    doc.rect(0, 0, W, 297, 'F');
    doc.setFillColor(...ink);
    doc.rect(0, 0, W, 18, 'F');
    doc.setTextColor(...cream);
    doc.setFontSize(9);
    doc.text('VAULTSCAN · EXECUTIVE SUMMARY', M, 12);

    doc.setTextColor(...ink);
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.text('Executive Summary', M, 34);

    const summary = buildSummary(orgData, result, appetite);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(...muted);
    const lines = doc.splitTextToSize(summary, W - M * 2);
    doc.text(lines, M, 45);

    // Footer on all pages
    const total = doc.internal.getNumberOfPages();
    for (let i = 1; i <= total; i++) {
      doc.setPage(i);
      doc.setTextColor(...muted);
      doc.setFontSize(7.5);
      doc.text('VaultScan · Vendor Risk Intelligence · CONFIDENTIAL', M, 291);
      doc.text(`Page ${i} of ${total}`, W - M - 18, 291);
    }

    const safe = (orgData?.vendorName || 'vendor').replace(/[^a-z0-9]/gi, '_');
    doc.save(`VaultScan_Report_${safe}_${new Date().toISOString().slice(0, 10)}.pdf`);
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--cream)' }}>
      {/* Nav */}
      <nav className="nav">
        <Logo size={26} />
        <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 26, height: 26, borderRadius: '50%', background: 'var(--ink)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: 10, color: 'var(--orange)', fontWeight: 700 }}>IJ</span>
            </div>
            <span style={{ fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 500, color: 'var(--ink)' }}>Iqra Junejo</span>
          </div>
          <div style={{ width: 1, height: 16, background: 'var(--parchment)' }} />
          <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn btn-ghost" onClick={downloadPDF} style={{ fontSize: 12, padding: '8px 16px' }}>
            ↓ Download PDF
          </button>
          <button className="btn btn-primary" onClick={onRestart} style={{ fontSize: 12, padding: '8px 16px' }}>
            New Assessment
          </button>
        </div>
        </div>
      </nav>

      <main style={{ maxWidth: 900, margin: '0 auto', padding: '48px 24px 72px' }}>
        {/* Header */}
        <div style={{ marginBottom: 6 }}>
          <span className="label">Vendor Risk Assessment Report · {orgData?.assessmentDate}</span>
        </div>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 36, marginBottom: 4, lineHeight: 1.1 }}>
          {orgData?.vendorName}
        </h1>
        <p style={{ fontSize: 14, color: 'var(--ink-muted)', marginBottom: 40 }}>
          {orgData?.industry} · {orgData?.companySize} · Assessed by {orgData?.assessorName}
        </p>

        {/* Score hero */}
        <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 20, marginBottom: 24 }}>
          <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '32px 20px' }}>
            {ready && <ScoreRing score={result.overall} color={result.gradeColor} size={130} />}
            <div style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 48,
              color: result.gradeColor,
              marginTop: 8,
              lineHeight: 1,
            }}>
              {result.grade}
            </div>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: 500, color: 'var(--ink)', marginTop: 6 }}>
              {result.gradeLabel}
            </div>
            <div className="label" style={{ marginTop: 4 }}>NIST CSF Weighted</div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {/* Risk appetite banner */}
            <div style={{ padding: '14px 16px', background: '#fff', border: '1px solid var(--parchment)', borderLeft: `3px solid var(--orange)`, borderRadius: 'var(--radius-md)' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--orange)', marginBottom: 2 }}>RISK APPETITE: {(RISK_APPETITE[appetite]?.label || 'Balanced').toUpperCase()}</div>
              <div style={{ fontSize: 13, color: 'var(--ink-muted)', lineHeight: 1.5 }}>{RISK_APPETITE[appetite]?.desc || RISK_APPETITE.balanced.desc}</div>
            </div>
            {/* Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
              {[
                { l: 'Overall Score', v: `${result.overall}/100`, c: result.gradeColor },
                { l: 'Total Findings', v: result.findings.length, c: result.findings.length > 3 ? 'var(--red)' : 'var(--amber)' },
                { l: 'High Risk Items', v: result.findings.filter(f => f.risk === 'high').length, c: 'var(--red)' },
                { l: 'Domains Passing', v: `${Object.values(result.domainAvgs).filter(s => s >= 55).length}/6`, c: 'var(--green)' },
                { l: 'Data Access', v: orgData?.dataAccess?.split(' ')[0], c: 'var(--ink-muted)' },
                { l: 'Contract Type', v: orgData?.contractType?.split('/')[0], c: 'var(--ink-muted)' },
              ].map((st, i) => (
                <div key={i} style={{ padding: '12px 14px', background: '#fff', border: '1px solid var(--parchment)', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: 22, color: st.c, marginBottom: 2 }}>{st.v}</div>
                  <div className="label">{st.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Domain breakdown */}
        <div className="card" style={{ marginBottom: 20 }}>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 22, marginBottom: 20, fontWeight: 400 }}>Domain Breakdown</h2>
          {Object.entries(DOMAINS).map(([key, d], i) => {
            const score = result.domainAvgs[d.name] || 0;
            return (
              <div key={key} style={{ marginBottom: 16, animationDelay: `${i * 0.07}s` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: d.color }} />
                    <span style={{ fontSize: 13, fontWeight: 500 }}>{d.name}</span>
                    <span className="label">({Math.round(d.weight * 100)}% weight)</span>
                  </div>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 500, color: d.color }}>{score}/100</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, padding: '2px 8px', borderRadius: 3, background: `${d.color}18`, color: d.color }}>
                      {gradeFromScore(score)}
                    </span>
                  </div>
                </div>
                <div style={{ height: 8, background: 'var(--cream-dark)', borderRadius: 4, overflow: 'hidden' }}>
                  {ready && (
                    <div style={{
                      height: '100%',
                      width: `${score}%`,
                      background: `linear-gradient(90deg, ${d.color}88, ${d.color})`,
                      borderRadius: 4,
                      transition: `width 0.8s cubic-bezier(0.4,0,0.2,1) ${i * 0.07}s`,
                    }} />
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* CVSS Risk Matrix */}
        <div className="card" style={{ marginBottom: 20 }}>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 22, marginBottom: 6, fontWeight: 400 }}>CVSS-Style Risk Matrix</h2>
          <p style={{ fontSize: 13, color: 'var(--ink-muted)', marginBottom: 20, lineHeight: 1.5 }}>
            Each finding is plotted by likelihood of exploitation × business impact.
            Numbers in cells indicate how many findings fall at that risk coordinate.
          </p>
          <RiskMatrix matrixData={result.matrixData} />
        </div>

        {/* Threat Heatmap */}
        <div className="card" style={{ marginBottom: 20 }}>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 22, marginBottom: 6, fontWeight: 400 }}>Threat Exposure Heatmap</h2>
          <p style={{ fontSize: 13, color: 'var(--ink-muted)', marginBottom: 20, lineHeight: 1.5 }}>
            Threat intensity per domain — calculated as the inverse of the domain score.
            Higher bars indicate greater exposure.
          </p>
          <ThreatHeatmap domainAvgs={result.domainAvgs} />
        </div>

        {/* Findings */}
        {result.findings.length > 0 && (
          <div className="card" style={{ marginBottom: 20, borderTop: '2px solid var(--red)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 22, fontWeight: 400 }}>Risk Findings</h2>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, padding: '4px 12px', background: 'var(--red-bg)', color: 'var(--red)', borderRadius: 3 }}>
                {result.findings.length} {result.findings.length === 1 ? 'finding' : 'findings'}
              </span>
            </div>
            {result.findings.map((f, i) => (
              <div key={i} className="finding-card">
                <div style={{ display: 'flex', gap: 8, marginBottom: 8, flexWrap: 'wrap' }}>
                  <span className={`option-risk-tag risk-${f.risk}`}>
                    {f.risk === 'high' ? '⚠ High Risk' : '◉ Moderate'}
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--ink-faint)', padding: '2px 8px', background: 'var(--cream)', borderRadius: 3 }}>
                    {f.domain}
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--ink-faint)', padding: '2px 8px', background: 'var(--cream)', borderRadius: 3 }}>
                    L×I: {f.likelihood}×{f.impact} = {f.cvssRisk}
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--ink-faint)', marginLeft: 'auto' }}>
                    {f.score}/100
                  </span>
                </div>
                <p style={{ fontSize: 13, fontWeight: 500, color: 'var(--ink)', marginBottom: 8 }}>{f.question}</p>
                <div style={{ display: 'flex', gap: 8 }}>
                  <span style={{ color: 'var(--green)', fontSize: 13, flexShrink: 0 }}>→</span>
                  <p style={{ fontSize: 13, color: 'var(--ink-muted)', lineHeight: 1.6 }}>{f.recommendation}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Remediation Timeline */}
        <div className="card" style={{ marginBottom: 20 }}>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 22, marginBottom: 6, fontWeight: 400 }}>30/60/90-Day Remediation Roadmap</h2>
          <p style={{ fontSize: 13, color: 'var(--ink-muted)', marginBottom: 20, lineHeight: 1.5 }}>
            Findings are automatically prioritised by CVSS severity into a phased remediation timeline.
          </p>
          <RemediationTimeline timeline={result.timeline} />
        </div>

        {/* Framework coverage */}
        <div className="card" style={{ marginBottom: 36 }}>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 22, marginBottom: 20, fontWeight: 400 }}>Framework Alignment</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 10 }}>
            {[
              { n: 'NIST CSF v1.1',   pass: result.overall >= 55 },
              { n: 'ISO 27001:2022',  pass: result.overall >= 65 },
              { n: 'SOC 2 Type II',  pass: result.overall >= 70 },
              { n: 'CIS Controls v8',pass: result.overall >= 55 },
              { n: 'GDPR Art. 32',   pass: (result.domainAvgs['Data Protection & Privacy'] || 0) >= 60 },
              { n: 'HIPAA Sec. Rule',pass: (result.domainAvgs['Data Protection & Privacy'] || 0) >= 70 },
            ].map((fw, i) => (
              <div key={i} style={{ padding: '12px 14px', borderRadius: 'var(--radius-md)', border: `1px solid ${fw.pass ? 'rgba(45,122,79,0.2)' : 'rgba(196,42,42,0.2)'}`, background: fw.pass ? 'var(--green-bg)' : 'var(--red-bg)' }}>
                <div style={{ fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 600, color: fw.pass ? 'var(--green)' : 'var(--red)', marginBottom: 4 }}>{fw.n}</div>
                <div className="label" style={{ color: fw.pass ? 'var(--green)' : 'var(--red)' }}>
                  {fw.pass ? '✓ Meets threshold' : '✗ Below threshold'}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer CTA */}
        <div style={{ textAlign: 'center' }}>
          <div className="label" style={{ marginBottom: 16 }}>
            VaultScan · {orgData?.assessmentDate} · Assessor: {orgData?.assessorName}
          </div>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
            <button className="btn btn-orange" onClick={downloadPDF}>↓ Download Full PDF Report</button>
            <button className="btn btn-ghost" onClick={onRestart}>Start New Assessment</button>
          </div>
        </div>
      </main>
    </div>
  );
}

function gradeFromScore(s) {
  if (s >= 85) return 'A';
  if (s >= 70) return 'B';
  if (s >= 55) return 'C';
  if (s >= 40) return 'D';
  return 'F';
}

function riskLevel(s) {
  if (s >= 70) return 'Low';
  if (s >= 55) return 'Moderate';
  if (s >= 40) return 'High';
  return 'Critical';
}

function buildSummary(orgData, result, appetite) {
  return `This report presents the findings of a third-party vendor risk assessment conducted on ${orgData?.assessmentDate} for ${orgData?.vendorName}, operating in the ${orgData?.industry} sector. The assessment was completed by ${orgData?.assessorName} using the VaultScan Vendor Risk Intelligence Platform, aligned with NIST Cybersecurity Framework (CSF) v1.1, ISO/IEC 27001:2022, SOC 2 Trust Services Criteria, and CIS Controls v8.\n\nRisk Appetite Setting: ${RISK_APPETITE[appetite]?.label} — ${RISK_APPETITE[appetite]?.desc}\n\nOverall Risk Posture: ${orgData?.vendorName} received a weighted composite score of ${result.overall}/100, corresponding to a grade of ${result.grade} (${result.gradeLabel}). This assessment evaluated ${QUESTIONS.length} controls across 6 security domains.\n\nKey Findings: ${result.findings.length} risk finding(s) were identified. Of these, ${result.findings.filter(f => f.risk === 'high').length} are classified as High Risk and ${result.findings.filter(f => f.risk === 'med').length} as Moderate Risk.\n\nRemediation: A 30/60/90-day remediation roadmap has been generated prioritising findings by CVSS likelihood × impact score. Critical items require immediate action within 30 days.\n\nDisclaimer: This assessment is based on self-reported vendor responses and should be supplemented by independent verification for high-risk or critical vendors. VaultScan reports are for internal GRC/compliance use only.`;
}
