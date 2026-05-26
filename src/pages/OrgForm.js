import React, { useState } from 'react';
import Logo from '../components/Logo';

const FIELDS = [
  { id: 'vendorName',   label: 'Vendor / Company Name',   type: 'text',   placeholder: 'Acme Corp Ltd.', required: true,  span: 2 },
  { id: 'industry',     label: 'Industry Sector',         type: 'select', required: true,
    options: ['Technology / SaaS', 'Financial Services', 'Healthcare / Pharma', 'Manufacturing', 'Retail / E-Commerce', 'Telecommunications', 'Energy / Utilities', 'Government / Public Sector', 'Legal / Professional Services', 'Education', 'Other'] },
  { id: 'companySize',  label: 'Company Size',            type: 'select', required: true,
    options: ['1–50 (Startup)', '51–250 (SMB)', '251–1000 (Mid-Market)', '1001–5000 (Enterprise)', '5000+ (Large Enterprise)'] },
  { id: 'dataAccess',   label: 'Data Access Level',       type: 'select', required: true, span: 2,
    options: ['No access to sensitive data', 'Internal systems only', 'Access to PII / customer data', 'Access to financial data', 'Access to PHI / health records', 'Full system / admin access'] },
  { id: 'contractType', label: 'Contract / Engagement Type', type: 'select', required: true, span: 2,
    options: ['Software / SaaS Provider', 'Managed Service Provider (MSP)', 'IT / Technical Contractor', 'Cloud / Infrastructure Provider', 'Professional / Consulting Services', 'Supply Chain / Logistics'] },
  { id: 'contactName',  label: 'Vendor Primary Contact',  type: 'text',   placeholder: 'Jane Smith', required: true },
  { id: 'contactEmail', label: 'Contact Email',           type: 'email',  placeholder: 'security@vendor.com', required: true },
  { id: 'assessorName', label: 'Assessor Name',           type: 'text',   placeholder: 'Your name & role', required: true, span: 2 },
];

export default function OrgForm({ onNext, onBack }) {
  const [form, setForm] = useState({});
  const [errors, setErrors] = useState({});

  function set(id, val) {
    setForm(f => ({ ...f, [id]: val }));
    setErrors(e => ({ ...e, [id]: '' }));
  }

  function validate() {
    const errs = {};
    FIELDS.forEach(f => { if (f.required && !form[f.id]) errs[f.id] = 'Required'; });
    if (form.contactEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.contactEmail)) {
      errs.contactEmail = 'Invalid email address';
    }
    return errs;
  }

  function handleNext() {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onNext({ ...form, assessmentDate: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) });
  }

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
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-faint)' }}>Step 2 of 3 — Vendor Profile</span>
        </div>
      </nav>

      <main style={{ flex: 1, padding: '48px 24px 64px', maxWidth: 680, margin: '0 auto', width: '100%' }}>
        <div className="anim-fadeUp">
          <p className="label" style={{ marginBottom: 10 }}>Step 02 / 03</p>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 32, marginBottom: 10, lineHeight: 1.2 }}>
            Vendor information
          </h1>
          <p style={{ fontSize: 14, color: 'var(--ink-muted)', marginBottom: 32, lineHeight: 1.6 }}>
            This data contextualises the risk score and populates the compliance report.
          </p>

          {/* Progress */}
          <div style={{ marginBottom: 32 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <span className="label">Organisation Profile</span>
              <span className="label" style={{ color: 'var(--orange)' }}>66% Complete</span>
            </div>
            <div className="progress-bar"><div className="progress-fill" style={{ width: '66%' }} /></div>
          </div>

          {/* Form grid */}
          <div className="card" style={{ padding: 28, marginBottom: 20 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 20px' }}>
              {FIELDS.map(f => (
                <div
                  key={f.id}
                  className="field"
                  style={{ gridColumn: f.span === 2 ? '1 / -1' : 'auto' }}
                >
                  <label className="field-label">
                    {f.label}
                    {f.required && <span style={{ color: 'var(--red)', marginLeft: 3 }}>*</span>}
                  </label>
                  {f.type === 'select' ? (
                    <select
                      className="field-input"
                      value={form[f.id] || ''}
                      onChange={e => set(f.id, e.target.value)}
                    >
                      <option value="">Select…</option>
                      {f.options.map(o => <option key={o} value={o}>{o}</option>)}
                    </select>
                  ) : (
                    <input
                      className="field-input"
                      type={f.type}
                      placeholder={f.placeholder}
                      value={form[f.id] || ''}
                      onChange={e => set(f.id, e.target.value)}
                    />
                  )}
                  {errors[f.id] && <div className="field-error">⚠ {errors[f.id]}</div>}
                </div>
              ))}
            </div>

            <div style={{
              marginTop: 16,
              padding: '12px 16px',
              background: 'var(--cream)',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--cream-dark)',
              fontSize: 12,
              color: 'var(--ink-muted)',
              lineHeight: 1.55,
            }}>
              🔒 All data is processed locally in your browser. Nothing is sent to any server.
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <button className="btn btn-ghost" onClick={onBack}>← Back</button>
            <button className="btn btn-primary" onClick={handleNext}>
              Start Assessment →
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
