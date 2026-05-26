// VaultScan — Risk Assessment Engine
// Aligned: NIST CSF v1.1 · ISO 27001:2022 · CIS Controls v8

export const RISK_APPETITE = {
  conservative: {
    label: 'Conservative',
    desc: 'Zero tolerance. Even moderate gaps trigger escalation.',
    thresholds: { A: 90, B: 78, C: 65, D: 50 },
  },
  balanced: {
    label: 'Balanced',
    desc: 'Standard enterprise posture. Focus on critical gaps.',
    thresholds: { A: 85, B: 70, C: 55, D: 40 },
  },
  open: {
    label: 'Open',
    desc: 'Higher risk tolerance. Only critical failures escalate.',
    thresholds: { A: 78, B: 62, C: 48, D: 35 },
  },
};

export const DOMAINS = {
  IAM:        { name: 'Identity & Access Management', weight: 0.20, color: '#2a5fc4', abbr: 'IAM' },
  DATA:       { name: 'Data Protection & Privacy',    weight: 0.18, color: '#2d7a4f', abbr: 'DPP' },
  VULN:       { name: 'Vulnerability Management',     weight: 0.17, color: '#c42a2a', abbr: 'VM'  },
  INCIDENT:   { name: 'Incident Response',            weight: 0.16, color: '#c47c1a', abbr: 'IR'  },
  NETWORK:    { name: 'Network & Endpoint Security',  weight: 0.15, color: '#7a2ac4', abbr: 'NES' },
  COMPLIANCE: { name: 'Compliance & Governance',      weight: 0.14, color: '#2a9ac4', abbr: 'C&G' },
};

export const QUESTIONS = [
  {
    id: 'q1', domain: 'IAM',
    question: 'How is Multi-Factor Authentication enforced across your organisation?',
    context: 'Credential attacks account for 80%+ of breaches. MFA is the single highest-ROI control.',
    likelihood: 5, impact: 5, // CVSS-style axes
    options: [
      { text: 'MFA mandatory for all users, all systems including privileged accounts', score: 100, risk: 'low' },
      { text: 'MFA enforced for admin and remote access only', score: 62, risk: 'med' },
      { text: 'MFA available but opt-in — not enforced', score: 28, risk: 'high' },
      { text: 'Password-only authentication throughout', score: 0, risk: 'high' },
    ],
  },
  {
    id: 'q2', domain: 'IAM',
    question: 'How is privileged access managed for admin and root accounts?',
    context: 'Uncontrolled privileged access is the primary vector in lateral movement attacks.',
    likelihood: 4, impact: 5,
    options: [
      { text: 'Dedicated PAM tool: just-in-time access, session recording, vault', score: 100, risk: 'low' },
      { text: 'Separate admin accounts with quarterly review and approval workflows', score: 68, risk: 'low' },
      { text: 'Shared admin credentials, access not regularly reviewed', score: 18, risk: 'high' },
      { text: 'No distinction between admin and standard user access', score: 0, risk: 'high' },
    ],
  },
  {
    id: 'q3', domain: 'DATA',
    question: 'What encryption standards are applied to sensitive data at rest and in transit?',
    context: 'GDPR Art. 32, HIPAA, and PCI-DSS all mandate appropriate encryption. Unencrypted data is an automatic finding.',
    likelihood: 3, impact: 5,
    options: [
      { text: 'AES-256 at rest, TLS 1.2/1.3 in transit, keys managed via HSM or KMS', score: 100, risk: 'low' },
      { text: 'Encryption enforced for sensitive data with standard key management', score: 72, risk: 'low' },
      { text: 'Partial encryption — some sensitive data stored or transmitted in plaintext', score: 30, risk: 'high' },
      { text: 'No systematic encryption policy', score: 0, risk: 'high' },
    ],
  },
  {
    id: 'q4', domain: 'DATA',
    question: 'Is there a documented and tested Data Breach Notification process?',
    context: 'GDPR requires 72-hour notification. HIPAA requires 60 days. Failure carries fines up to 4% of global revenue.',
    likelihood: 2, impact: 4,
    options: [
      { text: 'Documented process, tested annually, designated DPO appointed', score: 100, risk: 'low' },
      { text: 'Process documented but testing is infrequent', score: 58, risk: 'med' },
      { text: 'Informal process, not documented', score: 22, risk: 'high' },
      { text: 'No breach notification process exists', score: 0, risk: 'high' },
    ],
  },
  {
    id: 'q5', domain: 'DATA',
    question: 'What is your data backup and disaster recovery posture?',
    context: 'Without tested immutable backups, a single ransomware event can permanently destroy operations.',
    likelihood: 3, impact: 5,
    options: [
      { text: '3-2-1 strategy with immutable backups; RTO/RPO defined and tested', score: 100, risk: 'low' },
      { text: 'Regular backups with offsite copy; BCP documented but untested', score: 62, risk: 'med' },
      { text: 'Backups exist but are neither tested nor stored offsite', score: 25, risk: 'high' },
      { text: 'No formal backup or business continuity strategy', score: 0, risk: 'high' },
    ],
  },
  {
    id: 'q6', domain: 'INCIDENT',
    question: 'How mature is your Security Operations and Incident Response capability?',
    context: 'Industry average MTTD is 207 days. Every day of undetected compromise compounds breach severity.',
    likelihood: 3, impact: 4,
    options: [
      { text: 'Dedicated SOC (in-house or managed), documented IRP, annual tabletop exercises', score: 100, risk: 'low' },
      { text: 'Incident response plan exists; team defined, exercises irregular', score: 62, risk: 'med' },
      { text: 'Ad-hoc response only; no formal IRP documentation', score: 20, risk: 'high' },
      { text: 'No incident response plan or capability', score: 0, risk: 'high' },
    ],
  },
  {
    id: 'q7', domain: 'INCIDENT',
    question: 'What logging and monitoring is implemented on critical systems?',
    context: 'Without centralised logs, breach investigation and forensics are impossible.',
    likelihood: 3, impact: 4,
    options: [
      { text: 'SIEM with real-time alerting, 12+ month retention, anomaly detection', score: 100, risk: 'low' },
      { text: 'Centralised logs with manual review and basic alerting', score: 62, risk: 'med' },
      { text: 'Local logging only; no aggregation or alerting', score: 22, risk: 'high' },
      { text: 'Minimal or no logging on critical systems', score: 0, risk: 'high' },
    ],
  },
  {
    id: 'q8', domain: 'VULN',
    question: 'How frequently are vulnerability assessments and penetration tests performed?',
    context: 'CVEs are exploited within an average of 15 days of public disclosure.',
    likelihood: 4, impact: 4,
    options: [
      { text: 'Continuous scanning + annual third-party pentest + bug bounty programme', score: 100, risk: 'low' },
      { text: 'Quarterly automated scans + annual pentest', score: 72, risk: 'low' },
      { text: 'Ad-hoc scanning; no scheduled assessments', score: 24, risk: 'high' },
      { text: 'No vulnerability scanning or penetration testing performed', score: 0, risk: 'high' },
    ],
  },
  {
    id: 'q9', domain: 'VULN',
    question: 'What is your patch management SLA for critical vulnerabilities (CVSS 9.0+)?',
    context: 'CISA KEV mandates critical patches within 14 days for federal entities. Industry best practice: 72 hours.',
    likelihood: 4, impact: 5,
    options: [
      { text: 'Critical patches applied within 24–72 hours via automated deployment', score: 100, risk: 'low' },
      { text: 'Critical patches within 7–14 days; tracked in vulnerability management tool', score: 70, risk: 'low' },
      { text: 'Monthly patch cycle regardless of severity', score: 22, risk: 'high' },
      { text: 'No formal patch management process', score: 0, risk: 'high' },
    ],
  },
  {
    id: 'q10', domain: 'VULN',
    question: 'How is software supply chain security managed (third-party libraries, CI/CD)?',
    context: 'SolarWinds and Log4Shell demonstrated that supply chain attacks bypass perimeter defences entirely.',
    likelihood: 3, impact: 5,
    options: [
      { text: 'SCA tools in CI/CD pipeline; SBOM maintained; vendor security reviews enforced', score: 100, risk: 'low' },
      { text: 'Dependency scanning in place; security reviews for critical components', score: 65, risk: 'med' },
      { text: 'Manual review only; no automated SCA tooling', score: 20, risk: 'high' },
      { text: 'No supply chain security controls', score: 0, risk: 'high' },
    ],
  },
  {
    id: 'q11', domain: 'NETWORK',
    question: 'How is your network segmented and what perimeter controls are deployed?',
    context: 'Network segmentation limits lateral movement — a core tactic in 70%+ of ransomware attacks.',
    likelihood: 3, impact: 4,
    options: [
      { text: 'Zero Trust architecture; microsegmentation; NGFW with IDS/IPS', score: 100, risk: 'low' },
      { text: 'Segmented critical systems; NGFW deployed; DMZ in place', score: 70, risk: 'low' },
      { text: 'Basic firewall; flat network with minimal segmentation', score: 22, risk: 'high' },
      { text: 'No meaningful network segmentation or perimeter controls', score: 0, risk: 'high' },
    ],
  },
  {
    id: 'q12', domain: 'NETWORK',
    question: 'How is endpoint security managed across all employee devices?',
    context: 'Endpoints are the most common initial access vector. MDM and EDR are foundational controls.',
    likelihood: 4, impact: 4,
    options: [
      { text: 'EDR on all devices; MDM enforced; full disk encryption; BYOD controls', score: 100, risk: 'low' },
      { text: 'AV/EPP on all devices; MDM for corporate assets; disk encryption enforced', score: 65, risk: 'med' },
      { text: 'Basic antivirus only; no MDM; inconsistent endpoint visibility', score: 20, risk: 'high' },
      { text: 'No endpoint security controls; unmanaged devices', score: 0, risk: 'high' },
    ],
  },
  {
    id: 'q13', domain: 'COMPLIANCE',
    question: 'Does the organisation hold relevant security certifications or undergo third-party audits?',
    context: 'SOC 2 Type II and ISO 27001 provide independent validation of controls. Self-attestation carries no weight.',
    likelihood: 2, impact: 3,
    options: [
      { text: 'SOC 2 Type II and/or ISO 27001 certified; annual third-party audit', score: 100, risk: 'low' },
      { text: 'SOC 2 Type I or self-assessed against NIST/CIS framework', score: 60, risk: 'med' },
      { text: 'No certification but internal security policy exists', score: 25, risk: 'high' },
      { text: 'No certifications or framework alignment', score: 0, risk: 'high' },
    ],
  },
  {
    id: 'q14', domain: 'COMPLIANCE',
    question: 'How is employee security awareness training delivered and measured?',
    context: '95% of successful attacks involve human error. Training is the cheapest control with the highest ROI.',
    likelihood: 4, impact: 3,
    options: [
      { text: 'Mandatory annual training + quarterly phishing simulations + role-based modules', score: 100, risk: 'low' },
      { text: 'Annual mandatory security awareness training for all staff', score: 62, risk: 'med' },
      { text: 'Security topics covered at onboarding only; no ongoing training', score: 22, risk: 'high' },
      { text: 'No formal security awareness programme', score: 0, risk: 'high' },
    ],
  },
];

// ─── Scoring Engine ─────────────────────────────────────────────
export function calculateScore(answers, appetite) {
  const thresholds = RISK_APPETITE[appetite]?.thresholds || RISK_APPETITE.balanced.thresholds;

  // Domain averages
  const domainTotals = {};
  const domainCounts = {};
  Object.values(DOMAINS).forEach(d => { domainTotals[d.name] = 0; domainCounts[d.name] = 0; });

  QUESTIONS.forEach(q => {
    const ans = answers[q.id];
    if (ans != null) {
      const name = DOMAINS[q.domain].name;
      domainTotals[name] += ans.score;
      domainCounts[name] += 1;
    }
  });

  const domainAvgs = {};
  Object.values(DOMAINS).forEach(d => {
    domainAvgs[d.name] = domainCounts[d.name] > 0
      ? Math.round(domainTotals[d.name] / domainCounts[d.name])
      : 0;
  });

  // Weighted composite
  let overall = 0;
  Object.entries(DOMAINS).forEach(([, d]) => {
    overall += (domainAvgs[d.name] || 0) * d.weight;
  });
  overall = Math.round(overall);

  // Grade based on appetite thresholds
  let grade, gradeColor, gradeLabel;
  if (overall >= thresholds.A) { grade = 'A'; gradeColor = '#2d7a4f'; gradeLabel = 'Low Risk'; }
  else if (overall >= thresholds.B) { grade = 'B'; gradeColor = '#5a8a2a'; gradeLabel = 'Moderate-Low Risk'; }
  else if (overall >= thresholds.C) { grade = 'C'; gradeColor = '#c47c1a'; gradeLabel = 'Moderate Risk'; }
  else if (overall >= thresholds.D) { grade = 'D'; gradeColor = '#c45a1a'; gradeLabel = 'High Risk'; }
  else { grade = 'F'; gradeColor = '#c42a2a'; gradeLabel = 'Critical Risk'; }

  // CVSS-style risk matrix data
  const matrixData = QUESTIONS.map(q => ({
    id: q.id,
    domain: q.domain,
    likelihood: q.likelihood,
    impact: q.impact,
    score: answers[q.id]?.score ?? 0,
    question: q.question,
  }));

  // Findings (any score below threshold)
  const findings = QUESTIONS
    .filter(q => answers[q.id] && answers[q.id].score < 70)
    .map(q => ({
      domain: DOMAINS[q.domain].name,
      domainKey: q.domain,
      question: q.question,
      score: answers[q.id].score,
      risk: answers[q.id].risk,
      recommendation: RECS[q.id],
      likelihood: q.likelihood,
      impact: q.impact,
      cvssRisk: q.likelihood * q.impact,
    }))
    .sort((a, b) => b.cvssRisk - a.cvssRisk);

  // Remediation timeline
  const timeline = buildTimeline(findings);

  return { overall, grade, gradeColor, gradeLabel, domainAvgs, matrixData, findings, timeline, thresholds };
}

function buildTimeline(findings) {
  const critical = findings.filter(f => f.cvssRisk >= 20);
  const high     = findings.filter(f => f.cvssRisk >= 12 && f.cvssRisk < 20);
  const medium   = findings.filter(f => f.cvssRisk < 12);

  return {
    immediate: {
      label: 'Immediate (0–30 days)',
      color: '#c42a2a',
      items: critical.map(f => ({ domain: f.domain, action: f.recommendation, risk: 'critical' })),
    },
    shortTerm: {
      label: 'Short-Term (31–60 days)',
      color: '#c47c1a',
      items: high.map(f => ({ domain: f.domain, action: f.recommendation, risk: 'high' })),
    },
    mediumTerm: {
      label: 'Medium-Term (61–90 days)',
      color: '#2a5fc4',
      items: medium.map(f => ({ domain: f.domain, action: f.recommendation, risk: 'medium' })),
    },
  };
}

const RECS = {
  q1:  'Deploy hardware security keys or TOTP-based MFA across all user accounts. Enforce via identity provider policy — no exceptions.',
  q2:  'Implement a PAM solution (CyberArk, BeyondTrust, or Teleport). Eliminate shared credentials immediately and enforce JIT access.',
  q3:  'Enforce AES-256 at rest and TLS 1.3 in transit. Migrate key management to a dedicated KMS. Audit for plaintext data stores.',
  q4:  'Draft and test a breach notification runbook. Appoint a Data Protection Officer if processing personal data at scale.',
  q5:  'Implement 3-2-1 backup strategy with immutable cloud backups. Define RTO/RPO targets and run a full DR test this quarter.',
  q6:  'Develop a formal IRP aligned to NIST SP 800-61. Assign an incident commander and conduct a tabletop exercise within 90 days.',
  q7:  'Deploy a SIEM (Splunk, Microsoft Sentinel, or Elastic). Onboard all critical systems and configure real-time alerting for key events.',
  q8:  'Implement continuous vulnerability scanning (Tenable or Qualys). Schedule an annual third-party penetration test immediately.',
  q9:  'Create a tiered patch SLA: critical (CVSS 9+) within 72 hours. Automate deployment via SCCM, Intune, or Ansible.',
  q10: 'Integrate Snyk or Dependabot into CI/CD pipelines. Generate and maintain a Software Bill of Materials (SBOM) for all products.',
  q11: 'Implement microsegmentation starting with the most sensitive systems. Evaluate SASE/Zero Trust Network Access (ZTNA) solutions.',
  q12: 'Deploy EDR (CrowdStrike Falcon or SentinelOne) on all endpoints. Enforce MDM enrolment as a prerequisite for network access.',
  q13: 'Begin SOC 2 Type II readiness. Engage an accredited certification body. Timeline: 6–12 months for first certification.',
  q14: 'Launch a quarterly phishing simulation programme. Make annual security awareness training mandatory with completion tracking.',
};
