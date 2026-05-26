import React, { useEffect, useState } from 'react';
import Logo from '../components/Logo';

const STATS = [
  { n: '14', label: 'Assessment controls' },
  { n: '6',  label: 'Risk domains' },
  { n: 'A–F', label: 'Grading scale' },
  { n: '100%', label: 'Browser-local' },
];

const FEATURES = [
  { tag: 'New',      title: 'Risk Appetite Calibration',       desc: 'Set your organisation\'s risk tolerance before scoring begins. Thresholds adapt accordingly — conservative, balanced, or open.' },
  { tag: 'New',      title: 'CVSS-Style Risk Matrix',           desc: 'Every finding is plotted on a likelihood × impact grid — the same methodology used by NIST and real security teams.' },
  { tag: 'New',      title: 'Threat Heatmap',                  desc: 'Per-domain threat intensity visualisation. See exactly where your vendor\'s exposure is concentrated.' },
  { tag: 'New',      title: '30/60/90-Day Remediation Roadmap',desc: 'Findings are automatically prioritised into a phased timeline. Hand it to the vendor and track progress.' },
  { tag: 'Standard', title: 'Weighted Scoring Engine',         desc: 'NIST CSF-aligned domain weights produce a precise composite score — not a simple average.' },
  { tag: 'Standard', title: 'PDF Report Export',               desc: '4-page audit-ready report with executive summary, domain breakdown, findings and recommendations.' },
];

// Keyframe CSS injected once
const SCAN_CSS = `
  @keyframes scanBar {
    0%   { top: 10%; opacity: 0; }
    8%   { opacity: 1; }
    92%  { opacity: 1; }
    100% { top: 88%; opacity: 0; }
  }
  @keyframes scanTrail {
    0%   { top: 10%; opacity: 0; }
    8%   { opacity: 1; }
    92%  { opacity: 1; }
    100% { top: 88%; opacity: 0; }
  }
  @keyframes spinRing {
    from { transform: rotate(0deg); }
    to   { transform: rotate(360deg); }
  }
  @keyframes spinRingRev {
    from { transform: rotate(0deg); }
    to   { transform: rotate(-360deg); }
  }
  @keyframes pulseDot {
    0%, 100% { transform: scale(1);   opacity: 0.65; }
    50%      { transform: scale(1.6); opacity: 1; }
  }
  @keyframes blinkStatus {
    0%, 100% { opacity: 0.35; }
    50%      { opacity: 1; }
  }
`;

function ScanWidget() {
  const domainColors = ['#2a5fc4','#2d7a4f','#c42a2a','#c47c1a','#7a2ac4','#2a9ac4'];
  const SIZE = 300;
  const CX = SIZE / 2;

  return (
    <div style={{ position: 'relative', width: SIZE, height: SIZE, flexShrink: 0 }}>
      <style>{SCAN_CSS}</style>

      {/* Rotating rings */}
      {[
        { scale: 1,    dur: '10s', rev: false },
        { scale: 0.76, dur: '14s', rev: true  },
        { scale: 0.52, dur: '18s', rev: false },
      ].map(({ scale, dur, rev }, i) => {
        const inset = `${((1 - scale) / 2) * 100}%`;
        return (
          <div key={i} style={{
            position: 'absolute',
            top: inset, bottom: inset, left: inset, right: inset,
            borderRadius: '50%',
            border: `1px solid rgba(232,82,26,${0.14 + i * 0.07})`,
            animation: `${rev ? 'spinRingRev' : 'spinRing'} ${dur} linear infinite`,
          }} />
        );
      })}

      {/* Centre lockmark */}
      <div style={{
        position: 'absolute',
        inset: '37%',
        borderRadius: '50%',
        background: 'rgba(232,82,26,0.07)',
        border: '1.5px solid rgba(232,82,26,0.22)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <svg width="40" height="40" viewBox="0 0 48 48" fill="none">
          <rect x="10" y="22" width="28" height="20" rx="4" fill="var(--ink)" />
          <path d="M16 22v-6a8 8 0 0 1 16 0v6" stroke="var(--ink)" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="24" cy="31" r="3" fill="var(--orange)" />
          <rect x="22.5" y="31" width="3" height="5" rx="1" fill="var(--orange)" />
        </svg>
      </div>

      {/* Scanner beam */}
      <div style={{
        position: 'absolute',
        left: '8%', right: '8%',
        height: 2,
        borderRadius: 2,
        background: 'linear-gradient(90deg, transparent 0%, var(--orange) 30%, rgba(232,82,26,0.7) 50%, var(--orange) 70%, transparent 100%)',
        boxShadow: '0 0 18px 8px rgba(232,82,26,0.22)',
        animation: 'scanBar 2.6s ease-in-out infinite',
        zIndex: 10,
      }} />

      {/* Glow trail under beam */}
      <div style={{
        position: 'absolute',
        left: '8%', right: '8%',
        height: 56,
        background: 'linear-gradient(180deg, rgba(232,82,26,0.09) 0%, transparent 100%)',
        animation: 'scanTrail 2.6s ease-in-out infinite',
        zIndex: 9,
      }} />

      {/* Corner brackets */}
      {[
        { top: '8%',  left:  '8%',  borderTop: '2px solid var(--orange)', borderLeft:  '2px solid var(--orange)' },
        { top: '8%',  right: '8%',  borderTop: '2px solid var(--orange)', borderRight: '2px solid var(--orange)' },
        { bottom:'8%',left:  '8%',  borderBottom:'2px solid var(--orange)',borderLeft: '2px solid var(--orange)' },
        { bottom:'8%',right: '8%',  borderBottom:'2px solid var(--orange)',borderRight:'2px solid var(--orange)' },
      ].map((s, i) => (
        <div key={i} style={{ position: 'absolute', width: 16, height: 16, ...s }} />
      ))}

      {/* Domain dots orbiting */}
      {domainColors.map((color, i) => {
        const angle = (i / domainColors.length) * 2 * Math.PI - Math.PI / 2;
        const r = CX - 18;
        return (
          <div key={i} style={{
            position: 'absolute',
            width: 9, height: 9,
            borderRadius: '50%',
            background: color,
            boxShadow: `0 0 7px ${color}`,
            left: CX + r * Math.cos(angle) - 4.5,
            top:  CX + r * Math.sin(angle) - 4.5,
            animation: `pulseDot 2.2s ease-in-out ${i * 0.35}s infinite`,
          }} />
        );
      })}

      {/* Status label */}
      <div style={{
        position: 'absolute',
        bottom: '2%',
        left: 0, right: 0,
        textAlign: 'center',
        fontFamily: 'var(--font-mono)',
        fontSize: 9,
        letterSpacing: '0.18em',
        color: 'var(--orange)',
        textTransform: 'uppercase',
        animation: 'blinkStatus 2.6s ease-in-out infinite',
      }}>
        Scanning vendor…
      </div>
    </div>
  );
}

export default function Landing({ onStart }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 60);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="page-shell">
      {/* Navbar — with name */}
      <nav className="nav">
        <Logo size={30} />
        <div style={{ display: 'flex', gap: 18, alignItems: 'center' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-faint)' }}>
            NIST CSF · ISO 27001 · SOC 2
          </span>

          <button className="btn btn-primary" onClick={onStart} style={{ fontSize: 13, padding: '9px 18px' }}>
            Start Assessment →
          </button>
        </div>
      </nav>

      {/* Hero — two-column with scan widget right */}
      <section style={{
        padding: '72px 24px 64px',
        borderBottom: '1px solid var(--parchment)',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(18px)',
        transition: 'all 0.6s ease',
        overflow: 'hidden',
      }}>
        <div className="container">
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 48,
            justifyContent: 'space-between',
            flexWrap: 'wrap',
          }}>
            {/* Left text */}
            <div style={{ flex: '1 1 340px', minWidth: 0 }}>
              <div style={{ marginBottom: 26 }}>
                <span style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 10,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: 'var(--orange)',
                  background: 'var(--orange-dim)',
                  border: '1px solid var(--orange-border)',
                  padding: '4px 12px',
                  borderRadius: 3,
                }}>
                  Vendor Risk Intelligence Platform
                </span>
              </div>

              <h1 style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(36px, 5vw, 60px)',
                fontWeight: 400,
                lineHeight: 1.08,
                letterSpacing: '-0.02em',
                color: 'var(--ink)',
                marginBottom: 22,
              }}>
                Know exactly who<br />
                <em style={{ color: 'var(--orange)', fontStyle: 'italic' }}>you're trusting</em><br />
                with your data.
              </h1>

              <p style={{
                fontSize: 16,
                color: 'var(--ink-muted)',
                lineHeight: 1.7,
                maxWidth: 440,
                marginBottom: 36,
                fontWeight: 300,
              }}>
                VaultScan runs structured security assessments on your vendors —
                scoring them across six NIST-aligned risk domains and generating
                an audit-ready report in minutes.
              </p>

              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
                <button className="btn btn-orange" onClick={onStart} style={{ fontSize: 15, padding: '13px 28px' }}>
                  Begin Vendor Assessment
                </button>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-faint)' }}>
                  No signup · 100% browser-local · ~8 min
                </span>
              </div>
            </div>

            {/* Right — scan animation */}
            <div style={{ flexShrink: 0 }}>
              <ScanWidget />
            </div>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section style={{
        borderBottom: '1px solid var(--parchment)',
        background: '#fff',
        opacity: visible ? 1 : 0,
        transition: 'opacity 0.6s ease 0.2s',
      }}>
        <div className="container" style={{ display: 'flex', padding: '0 24px' }}>
          {STATS.map((s, i) => (
            <div key={i} style={{
              flex: 1,
              padding: '24px 20px',
              borderRight: i < STATS.length - 1 ? '1px solid var(--parchment)' : 'none',
              textAlign: 'center',
            }}>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 32, color: 'var(--ink)', marginBottom: 4 }}>{s.n}</div>
              <div className="label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section style={{
        padding: '72px 24px 80px',
        opacity: visible ? 1 : 0,
        transition: 'opacity 0.6s ease 0.35s',
      }}>
        <div className="container">
          <p className="label" style={{ marginBottom: 12 }}>What's included</p>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 32, marginBottom: 40, lineHeight: 1.2 }}>
            Built differently from other<br />vendor risk tools.
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
            {FEATURES.map((f, i) => (
              <div
                key={i}
                className="card"
                style={{
                  borderTop: f.tag === 'New' ? '2px solid var(--orange)' : '2px solid var(--parchment)',
                  transition: 'box-shadow 0.2s, transform 0.2s',
                }}
                onMouseEnter={e => { e.currentTarget.style.boxShadow = 'var(--shadow-md)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                onMouseLeave={e => { e.currentTarget.style.boxShadow = 'var(--shadow-sm)'; e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                <span style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 9,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: f.tag === 'New' ? 'var(--orange)' : 'var(--ink-faint)',
                  background: f.tag === 'New' ? 'var(--orange-dim)' : 'var(--cream)',
                  padding: '2px 8px',
                  borderRadius: 2,
                  display: 'inline-block',
                  marginBottom: 10,
                }}>
                  {f.tag}
                </span>
                <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: 15, fontWeight: 600, marginBottom: 8, color: 'var(--ink)' }}>
                  {f.title}
                </h3>
                <p style={{ fontSize: 13, color: 'var(--ink-muted)', lineHeight: 1.6 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer style={{ borderTop: '1px solid var(--parchment)', padding: '22px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#fff' }}>
        <Logo size={22} />
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-faint)' }}>
          Developed by{' '}
          <span style={{ color: 'var(--orange)', fontWeight: 600 }}>Iqra Junejo</span>
          {' '}· Information Security Project
        </span>
        <span className="label">NIST CSF · ISO 27001 · SOC 2 · GDPR</span>
      </footer>
    </div>
  );
}
