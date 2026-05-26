import React, { useState } from 'react';
import Logo from '../components/Logo';
import { RISK_APPETITE } from '../utils/questions';

export default function AppetitePage({ onNext, onBack }) {
  const [selected, setSelected] = useState(null);

  const options = [
    {
      key: 'conservative',
      icon: '⬛',
      title: 'Conservative',
      subtitle: 'Zero-tolerance posture',
      desc: 'Any gap in controls — even minor ones — is flagged and escalated. Suited for financial services, healthcare, or government vendors.',
      thresholdNote: 'Grade A requires 90+ · Grade F below 50',
    },
    {
      key: 'balanced',
      icon: '◆',
      title: 'Balanced',
      subtitle: 'Standard enterprise',
      desc: 'Focus on critical and high-risk gaps. Moderate gaps are tracked but don\'t trigger immediate escalation. Most organisations use this.',
      thresholdNote: 'Grade A requires 85+ · Grade F below 40',
    },
    {
      key: 'open',
      icon: '◇',
      title: 'Open',
      subtitle: 'Higher risk tolerance',
      desc: 'Only critical control failures escalate. Suited for low-data-access vendors or early-stage startup partners.',
      thresholdNote: 'Grade A requires 78+ · Grade F below 35',
    },
  ];

  return (
    <div className="page-shell">
      <nav className="nav">
        <Logo size={28} />
        <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 26, height: 26, borderRadius: '50%', background: 'var(--ink)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: 10, color: 'var(--orange)', fontWeight: 700 }}>IJ</span>
            </div>
            <span style={{ fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 500, color: 'var(--ink)' }}>Iqra Junejo</span>
          </div>
          <div style={{ width: 1, height: 16, background: 'var(--parchment)' }} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-faint)' }}>Step 1 of 3 — Risk Appetite</span>
        </div>
      </nav>

      <main style={{ flex: 1, padding: '56px 24px', maxWidth: 640, margin: '0 auto', width: '100%' }}>
        <div className="anim-fadeUp">
          {/* Header */}
          <p className="label" style={{ marginBottom: 10 }}>Step 01 / 03</p>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 34, marginBottom: 12, lineHeight: 1.2 }}>
            Set your risk appetite
          </h1>
          <p style={{ fontSize: 15, color: 'var(--ink-muted)', lineHeight: 1.65, marginBottom: 36 }}>
            Your organisation's risk tolerance determines the scoring thresholds.
            A vendor with the same score may pass under one appetite and fail under another.
          </p>

          {/* Progress */}
          <div style={{ marginBottom: 36 }}>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: '33%' }} />
            </div>
          </div>

          {/* Options */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 36 }}>
            {options.map(opt => (
              <div
                key={opt.key}
                className={`appetite-option ${selected === opt.key ? 'selected' : ''}`}
                onClick={() => setSelected(opt.key)}
                style={{ animationDelay: '0.1s' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
                  <div>
                    <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: 15, color: 'var(--ink)' }}>
                      {opt.title}
                    </span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--ink-faint)', marginLeft: 10, letterSpacing: '0.08em' }}>
                      {opt.subtitle}
                    </span>
                  </div>
                  {selected === opt.key && (
                    <span style={{ color: 'var(--orange)', fontSize: 13 }}>✓</span>
                  )}
                </div>
                <p style={{ fontSize: 13, color: 'var(--ink-muted)', lineHeight: 1.55, marginBottom: 8 }}>
                  {opt.desc}
                </p>
                <span style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 10,
                  color: selected === opt.key ? 'var(--orange)' : 'var(--ink-faint)',
                  letterSpacing: '0.08em',
                }}>
                  {opt.thresholdNote}
                </span>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <button className="btn btn-ghost" onClick={onBack}>← Back</button>
            <button
              className="btn btn-primary"
              onClick={() => selected && onNext(selected)}
              disabled={!selected}
            >
              Continue →
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
