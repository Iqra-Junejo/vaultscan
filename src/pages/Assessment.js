import React, { useState, useEffect } from 'react';
import Logo from '../components/Logo';
import { QUESTIONS, DOMAINS } from '../utils/questions';

export default function Assessment({ orgData, appetite, onComplete, onBack }) {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [selected, setSelected] = useState(null);
  const [animKey, setAnimKey] = useState(0);
  const [direction, setDirection] = useState(1);

  const q = QUESTIONS[current];
  const domain = DOMAINS[q.domain];
  const progress = ((current + 1) / QUESTIONS.length) * 100;
  const answered = Object.keys(answers).length;

  useEffect(() => {
    setSelected(answers[q.id] || null);
  }, [current, answers, q.id]);

  function goNext() {
    if (!selected) return;
    const updated = { ...answers, [q.id]: selected };
    setAnswers(updated);
    if (current < QUESTIONS.length - 1) {
      setDirection(1);
      setAnimKey(k => k + 1);
      setCurrent(c => c + 1);
    } else {
      onComplete(updated);
    }
  }

  function goPrev() {
    if (current === 0) { onBack(); return; }
    setDirection(-1);
    setAnimKey(k => k + 1);
    setCurrent(c => c - 1);
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--cream)' }}>

      {/* ── Navbar ── */}
      <nav className="nav">
        <Logo size={26} />
        <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{
              width: 26, height: 26, borderRadius: '50%',
              background: 'var(--ink)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: 10, color: 'var(--orange)', fontWeight: 700 }}>IJ</span>
            </div>
            <span style={{ fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 500, color: 'var(--ink)' }}>
              Iqra Junejo
            </span>
          </div>
          <div style={{ width: 1, height: 16, background: 'var(--parchment)' }} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-faint)' }}>
            {current + 1} / {QUESTIONS.length} questions
          </span>
        </div>
      </nav>

      {/* ── Top progress bar (full width) ── */}
      <div style={{ height: 3, background: 'var(--parchment)' }}>
        <div style={{
          height: '100%',
          width: `${progress}%`,
          background: 'var(--orange)',
          transition: 'width 0.5s cubic-bezier(0.4,0,0.2,1)',
        }} />
      </div>

      {/* ── Domain strip (top, thin) ── */}
      <div style={{
        background: '#fff',
        borderBottom: '1px solid var(--parchment)',
        padding: '10px 24px',
        display: 'flex',
        gap: 6,
        justifyContent: 'center',
        flexWrap: 'wrap',
      }}>
        {Object.entries(DOMAINS).map(([key, d]) => {
          const dqs = QUESTIONS.filter(qq => qq.domain === key);
          const done = dqs.filter(qq => answers[qq.id]).length;
          const isActive = q.domain === key;
          return (
            <div key={key} style={{
              display: 'flex',
              alignItems: 'center',
              gap: 5,
              padding: '4px 10px',
              borderRadius: 20,
              background: isActive ? 'var(--orange-dim)' : 'transparent',
              border: `1px solid ${isActive ? 'var(--orange-border)' : 'var(--parchment)'}`,
              transition: 'all 0.2s',
            }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: d.color, flexShrink: 0 }} />
              <span style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 9,
                letterSpacing: '0.08em',
                color: isActive ? 'var(--orange)' : 'var(--ink-faint)',
                fontWeight: isActive ? 600 : 400,
              }}>
                {d.abbr}
              </span>
              <span style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 9,
                color: done === dqs.length ? 'var(--green)' : 'var(--ink-faint)',
              }}>
                {done}/{dqs.length}
              </span>
            </div>
          );
        })}
      </div>

      {/* ── Centered main content ── */}
      <main style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '48px 24px 32px',
      }}>
        {/* Question card — max width, centered */}
        <div
          key={animKey}
          className="anim-fadeUp"
          style={{
            width: '100%',
            maxWidth: 680,
            display: 'flex',
            flexDirection: 'column',
            flex: 1,
          }}
        >
          {/* Progress label */}
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 28 }}>
            <span className="label">{answered} of {QUESTIONS.length} answered</span>
            <span className="label" style={{ color: 'var(--orange)' }}>{Math.round(progress)}%</span>
          </div>

          {/* Domain tag */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            marginBottom: 14,
            alignSelf: 'flex-start',
          }}>
            <div style={{ width: 9, height: 9, borderRadius: '50%', background: domain.color }} />
            <span style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 10,
              color: domain.color,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
            }}>
              {domain.name}
            </span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--ink-faint)' }}>
              · {Math.round(domain.weight * 100)}% weight
            </span>
          </div>

          {/* Q number */}
          <p style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 10,
            color: 'var(--ink-faint)',
            letterSpacing: '0.08em',
            marginBottom: 10,
          }}>
            Q{current + 1} of {QUESTIONS.length}
          </p>

          {/* The question — large, serif, centrepiece */}
          <h2 style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(20px, 3vw, 26px)',
            lineHeight: 1.3,
            fontWeight: 400,
            color: 'var(--ink)',
            marginBottom: 18,
          }}>
            {q.question}
          </h2>

          {/* Context note */}
          <div style={{
            display: 'flex',
            gap: 10,
            padding: '11px 16px',
            background: '#fff',
            border: '1px solid var(--cream-dark)',
            borderLeft: '3px solid var(--orange)',
            borderRadius: 'var(--radius-sm)',
            marginBottom: 28,
          }}>
            <p style={{
              fontSize: 12,
              color: 'var(--ink-muted)',
              lineHeight: 1.65,
              margin: 0,
              fontFamily: 'var(--font-mono)',
            }}>
              {q.context}
            </p>
          </div>

          {/* Options */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {q.options.map((opt, i) => (
              <div
                key={i}
                className={`option-row${selected === opt ? ' selected' : ''}`}
                onClick={() => setSelected(opt)}
              >
                <div className="option-radio">
                  <div className="option-radio-dot" />
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 14, color: 'var(--ink)', marginBottom: 5, lineHeight: 1.45 }}>
                    {opt.text}
                  </p>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <span className={`option-risk-tag risk-${opt.risk}`}>
                      {opt.risk === 'high' ? '⚠ High Risk' : opt.risk === 'med' ? '◉ Moderate' : '✓ Low Risk'}
                    </span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--ink-faint)' }}>
                      Score: {opt.score}/100
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Navigation row ── */}
        <div style={{
          width: '100%',
          maxWidth: 680,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: 36,
          paddingTop: 24,
          borderTop: '1px solid var(--cream-dark)',
        }}>
          <button className="btn btn-ghost" onClick={goPrev}>
            ← {current === 0 ? 'Back' : 'Previous'}
          </button>

          {/* Step dots — centered */}
          <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
            {QUESTIONS.map((_, i) => (
              <div key={i} style={{
                width: i === current ? 18 : 5,
                height: 5,
                borderRadius: 3,
                background: answers[QUESTIONS[i].id]
                  ? 'var(--orange)'
                  : i === current
                  ? 'var(--ink)'
                  : 'var(--parchment)',
                transition: 'all 0.28s ease',
              }} />
            ))}
          </div>

          <button
            className="btn btn-primary"
            onClick={goNext}
            disabled={!selected}
          >
            {current === QUESTIONS.length - 1 ? 'Generate Report →' : 'Next →'}
          </button>
        </div>
      </main>
    </div>
  );
}
