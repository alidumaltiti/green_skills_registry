import React, { useState } from 'react';
import { 
  Shield, Globe, FileText, CheckCircle, AlertCircle, 
  Sparkles, Download, Copy, Check, X, HelpCircle, 
  ChevronRight, ArrowRight, BookOpen, ExternalLink, Star 
} from '../components/Icons';

export default function SustainabilityPolicyESGPage({ setActivePage }) {
  // Region Tracker Filter
  const [selectedRegion, setSelectedRegion] = useState('All');

  // Policy Template Viewer State
  const [selectedTemplateId, setSelectedTemplateId] = useState('netzero');
  const [copiedTemplate, setCopiedTemplate] = useState(false);
  const [customOrgName, setCustomOrgName] = useState('Our Organization');

  // Interactive ESG Maturity Diagnostic Audit State
  const [diagnosticAnswers, setDiagnosticAnswers] = useState({
    e1: false, e2: false, e3: false, e4: false,
    s1: false, s2: false, s3: false,
    g1: false, g2: false, g3: false
  });

  // Greenwashing Radar Scenario Selector
  const [activeScenarioIdx, setActiveScenarioIdx] = useState(0);
  const [scenarioAnswered, setScenarioAnswered] = useState(false);
  const [userSelectedVerdict, setUserSelectedVerdict] = useState(null);

  // Global Regulations Data
  const regulations = [
    {
      id: 'reg-csrd',
      title: 'EU Corporate Sustainability Reporting Directive (CSRD)',
      region: 'Europe',
      effectiveDate: 'Phased 2024 - 2026',
      scope3Mandatory: 'Yes (Strict Audit)',
      appliesTo: 'Over 50,000 EU companies & non-EU companies with >€150M EU turnover',
      summary: 'Mandates standardized disclosure under European Sustainability Reporting Standards (ESRS). Requires double materiality assessment, climate transition plans, and third-party limited assurance.'
    },
    {
      id: 'reg-sec',
      title: 'US SEC Climate-Related Disclosure Rules',
      region: 'North America',
      effectiveDate: '2026 Filings Onward',
      scope3Mandatory: 'Subject to Materiality Test',
      appliesTo: 'US Publicly Traded Companies (Large Accelerated Filers)',
      summary: 'Requires disclosure of climate-related risks that have material impact on business strategy, Scope 1 and Scope 2 emissions audited by independent verifiers, and severe weather financial impact footnotes.'
    },
    {
      id: 'reg-california',
      title: 'California Climate Corporate Data Accountability Act (SB 253 / SB 261)',
      region: 'North America',
      effectiveDate: '2026 (Scope 1/2) & 2027 (Scope 3)',
      scope3Mandatory: 'Yes (All Scope 3 emissions)',
      appliesTo: 'US businesses doing business in California with revenue >$1 Billion',
      summary: 'Pioneering law requiring full value chain Scope 1, 2, and 3 emissions disclosure audited by certified independent auditors, plus biennial TCFD climate financial risk reporting (SB 261).'
    },
    {
      id: 'reg-issb',
      title: 'IFRS S1 & S2 Global Baseline Standards',
      region: 'Global / Multi-Jurisdiction',
      effectiveDate: 'Adopted 2024 - 2027',
      scope3Mandatory: 'Yes (Phased 1-year relief)',
      appliesTo: 'Adopted across UK, Australia, Japan, Singapore, Canada, Brazil',
      summary: 'International Sustainability Standards Board (ISSB) global baseline for capital markets, establishing consistent reporting for climate risks, opportunities, and metric governance.'
    }
  ];

  // Diagnostic questions
  const diagnosticQuestions = [
    { id: 'e1', pillar: 'Environmental', label: 'Have you quantified and audited 100% of Scope 1 & 2 GHG emissions using GHG Protocol factors?' },
    { id: 'e2', pillar: 'Environmental', label: 'Have you screened at least Tier-1 suppliers for Scope 3 emissions (Purchased Goods, Capital Goods, Freight)?' },
    { id: 'e3', pillar: 'Environmental', label: 'Do you have a science-based emissions reduction target aligned with the 1.5°C Paris Agreement (e.g. SBTi)?' },
    { id: 'e4', pillar: 'Environmental', label: 'Have you conducted a climate scenario physical risk assessment (flooding, wildfire, heat stress on assets)?' },
    { id: 's1', pillar: 'Social', label: 'Does your organization guarantee fair living green wages and safety certifications across field workers?' },
    { id: 's2', pillar: 'Social', label: 'Is there a formal community stakeholder engagement and environmental justice consultation protocol?' },
    { id: 's3', pillar: 'Social', label: 'Do you provide paid leave or incentives for employee green skills volunteering (e.g. Green Skills Registry)?' },
    { id: 'g1', pillar: 'Governance', label: 'Does the Board of Directors or an executive committee have explicit oversight of climate risks and ESG KPIs?' },
    { id: 'g2', pillar: 'Governance', label: 'Are executive compensation bonuses tied to meeting verified emissions reduction milestones?' },
    { id: 'g3', pillar: 'Governance', label: 'Do you maintain an anti-greenwashing audit review before publishing environmental marketing claims?' }
  ];

  // Greenwashing Scenarios
  const greenwashingScenarios = [
    {
      company: 'EcoAero International Airlines',
      claim: '"Fly 100% Carbon-Neutral: We purchase certified forestry carbon credits for every flight to completely erase aviation emissions."',
      isGreenwash: true,
      verdictReason: 'Greenwashing Red Flag! Tree planting credits do not permanently offset fossil jet fuel emissions (lack of permanence and risk of forest fires). Furthermore, non-CO2 radiative forcing (contrails, NOx) is excluded from the claim, and no actual reduction in fuel burn is achieved.'
    },
    {
      company: 'TerraMass Mass Timber Construction',
      claim: '"Our buildings achieve a 62% reduction in upfront embodied carbon by replacing Portland cement with cross-laminated timber, verified by third-party ISO 14044 EPDs."',
      isGreenwash: false,
      verdictReason: 'Genuine Climate Action! The claim is specific, cites life-cycle assessment (LCA) standards (ISO 14044), relies on audited Environmental Product Declarations (EPDs), and focuses on absolute embodied carbon reductions rather than speculative offsets.'
    },
    {
      company: 'GlobalFast Fashion Co.',
      claim: '"Our new Conscious Collection is made from 100% sustainable materials and we will be Net-Zero by 2050."',
      isGreenwash: true,
      verdictReason: 'Greenwashing Red Flag! The collection accounts for less than 2% of the company\'s total volume, hides unmitigated supply chain Scope 3 emissions, and sets a vague 2050 goal with zero interim 2030 science-based milestones.'
    }
  ];

  // Templates
  const templates = {
    netzero: {
      title: 'Corporate Net-Zero Science-Based Transition Policy',
      content: `CLIMATE ACTION & NET-ZERO TRANSITION CHARTER
Organization: [ORG_NAME]
Effective Date: 2026 - 2030

1. PURPOSE & COMMITMENT
[ORG_NAME] commits to achieving Net-Zero greenhouse gas emissions across Scopes 1, 2, and 3 no later than 2040, with an interim target of 50% absolute emissions reduction by 2030, aligned with the Science Based Targets initiative (SBTi) 1.5°C pathway.

2. EMISSIONS SCOPE & ACCOUNTING STANDARDS
- Scope 1 (Direct): 100% phase-out of onsite fossil fuel combustion; transition fleet to zero-emission battery electric vehicles by 2028.
- Scope 2 (Indirect Electricity): Procure 100% certified renewable electricity via verified bundled EACs/RECs and long-term Power Purchase Agreements (PPAs).
- Scope 3 (Value Chain): Require all Tier-1 suppliers representing 75% of spend to measure and disclose GHG emissions under ISO 14064 standards by 2027.

3. RESIDUAL EMISSIONS & PERMANENT CARBON REMOVAL
[ORG_NAME] prohibits the use of unverified avoided-deforestation offsets. Only certified high-permanence carbon dioxide removal (CDR) methodologies—such as biochar pyrolysis, enhanced rock weathering, or direct air capture (DAC)—with durability exceeding 100 years shall be utilized for residual emissions (<10%).

4. GOVERNANCE & REPORTING AUDIT
Climate performance metrics shall be reviewed quarterly by the Sustainability Committee and audited annually by an accredited independent third party under ISAE 3000 assurance standards.`
    },
    supplier: {
      title: 'Sustainable Supplier Code of Conduct (Scope 3)',
      content: `SUSTAINABLE PROCUREMENT & SCOPE 3 VALUE CHAIN CODE
Organization: [ORG_NAME]
Compliance Requirement: Mandatory for all Tier-1 & Tier-2 Suppliers

1. GREENHOUSE GAS ACCOUNTING & DATA TRANSPARENCY
Suppliers must annually calculate and report greenhouse gas emissions data associated with goods and services provided to [ORG_NAME]. Reporting must follow the GHG Protocol Corporate Value Chain (Scope 3) Standard.

2. ENERGY EFFICIENCY & RENEWABLES
Suppliers must establish a time-bound plan to transition production facilities to at least 50% renewable energy by 2028 and participate in regular energy efficiency audits.

3. CIRCULARITY & ZERO HAZARDOUS WASTE
Suppliers must eliminate single-use non-recyclable plastic packaging in shipments to [ORG_NAME]. Secondary packaging must contain at least 60% post-consumer recycled (PCR) content and be 100% recyclable.

4. REMEDIATION & VERIFICATION
[ORG_NAME] reserves the right to conduct independent on-site and remote environmental audits. Failure to meet remediation milestones within 12 months may result in termination of vendor procurement contracts.`
    }
  };

  // Calculate Diagnostic Score
  const totalChecked = Object.values(diagnosticAnswers).filter(Boolean).length;
  const esgScorePct = (totalChecked / 10) * 100;
  const esgTier = esgScorePct >= 90 ? 'Platinum Leader' : (esgScorePct >= 70 ? 'Gold Compliant' : (esgScorePct >= 40 ? 'Silver Emerging' : 'Bronze Starter'));

  const toggleDiagnostic = (id) => {
    setDiagnosticAnswers(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleCopyTemplate = () => {
    const raw = templates[selectedTemplateId].content;
    const customized = raw.replace(/\[ORG_NAME\]/g, customOrgName.trim() || 'Our Organization');
    navigator.clipboard.writeText(customized);
    setCopiedTemplate(true);
    setTimeout(() => setCopiedTemplate(false), 2000);
  };

  const handleVerdictSubmit = (verdict) => {
    setUserSelectedVerdict(verdict);
    setScenarioAnswered(true);
  };

  const filteredRegulations = selectedRegion === 'All' 
    ? regulations 
    : regulations.filter(r => r.region.toLowerCase().includes(selectedRegion.toLowerCase()));

  return (
    <div className="page-container">
      {/* Header */}
      <div className="page-header">
        <div className="page-badge">
          <Shield size={14} />
          Climate Governance & Compliance Compass
        </div>
        <h1 className="page-title">Sustainability Policy & ESG Standards</h1>
        <p className="page-subtitle">
          Navigate global climate disclosure mandates (EU CSRD, SEC Rules, California SB 253), assess corporate ESG audit readiness, deploy open policy templates, and spot greenwashing risks.
        </p>
      </div>

      {/* Global Regulatory Tracker Section */}
      <div style={{ marginBottom: '3.5rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
          <div>
            <h2 style={{ fontSize: '1.85rem' }}>Global Climate Regulatory Tracker</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              Mandatory disclosure deadlines, Scope 3 requirements, and legal audit implications across key jurisdictions.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '0.4rem' }}>
            {['All', 'Europe', 'North America', 'Global'].map((r) => (
              <button
                key={r}
                onClick={() => setSelectedRegion(r)}
                style={{
                  padding: '0.35rem 0.85rem',
                  borderRadius: 'var(--radius-full)',
                  border: '1px solid',
                  borderColor: selectedRegion === r ? 'var(--primary)' : 'var(--border-subtle)',
                  backgroundColor: selectedRegion === r ? 'var(--primary-light)' : 'transparent',
                  color: selectedRegion === r ? 'var(--primary-hover)' : 'var(--text-secondary)',
                  fontWeight: selectedRegion === r ? 700 : 500,
                  fontSize: '0.8rem',
                  cursor: 'pointer'
                }}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        {/* Regulations Grid */}
        <div className="grid-2">
          {filteredRegulations.map((reg) => (
            <div key={reg.id} className="card" style={{ padding: '1.75rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                <span className="badge badge-teal">{reg.region}</span>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--primary)' }}>
                  Effective: {reg.effectiveDate}
                </span>
              </div>

              <h3 style={{ fontSize: '1.25rem', lineHeight: 1.3, marginBottom: '0.75rem' }}>
                {reg.title}
              </h3>

              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.55, marginBottom: '1.25rem' }}>
                {reg.summary}
              </p>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '0.5rem',
                padding: '0.75rem',
                backgroundColor: 'var(--bg-tertiary)',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.775rem'
              }}>
                <div>
                  <span style={{ color: 'var(--text-muted)', display: 'block' }}>Scope 3 Required:</span>
                  <strong style={{ color: 'var(--accent-amber)' }}>{reg.scope3Mandatory}</strong>
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)', display: 'block' }}>Applicability Scope:</span>
                  <strong>{reg.appliesTo.split(' ')[0]} {reg.appliesTo.split(' ')[1]}...</strong>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive ESG Maturity Diagnostic Audit */}
      <div className="card" style={{ padding: '2.5rem', marginBottom: '3.5rem', border: '2px solid var(--border-accent)' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1.5rem', marginBottom: '1.5rem' }}>
          <div>
            <span className="badge badge-green" style={{ marginBottom: '0.25rem' }}>Self-Assessment Diagnostic</span>
            <h2 style={{ fontSize: '1.85rem' }}>ESG & Climate Disclosure Readiness Audit</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              Evaluate your enterprise or client against 10 critical ESG assurance pillars.
            </p>
          </div>

          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '2.4rem', fontWeight: 900, color: 'var(--primary)', fontFamily: 'var(--font-heading)', lineHeight: 1 }}>
              {esgScorePct}%
            </div>
            <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--accent-teal)' }}>
              Tier: {esgTier}
            </div>
          </div>
        </div>

        {/* Diagnostic Checklist */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
          {diagnosticQuestions.map((q) => {
            const isChecked = !!diagnosticAnswers[q.id];
            return (
              <div
                key={q.id}
                onClick={() => toggleDiagnostic(q.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.85rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid',
                  borderColor: isChecked ? 'var(--primary)' : 'var(--border-subtle)',
                  backgroundColor: isChecked ? 'var(--primary-light)' : 'var(--bg-tertiary)',
                  cursor: 'pointer',
                  userSelect: 'none',
                  transition: 'all var(--transition-fast)'
                }}
              >
                <div style={{
                  width: '20px',
                  height: '20px',
                  borderRadius: '4px',
                  border: '2px solid',
                  borderColor: isChecked ? 'var(--primary)' : 'var(--border-medium)',
                  backgroundColor: isChecked ? 'var(--primary)' : 'transparent',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  flexShrink: 0
                }}>
                  {isChecked && <Check size={14} color="#ffffff" />}
                </div>

                <div style={{ flex: 1, fontSize: '0.875rem', fontWeight: isChecked ? 600 : 400, color: isChecked ? 'var(--primary-dark)' : 'var(--text-primary)' }}>
                  <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', marginRight: '0.5rem', fontWeight: 700 }}>
                    [{q.pillar}]
                  </span>
                  {q.label}
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-subtle)', paddingTop: '1rem', fontSize: '0.85rem' }}>
          <span style={{ color: 'var(--text-muted)' }}>
            Completed: <strong>{totalChecked} of 10</strong> compliance controls verified
          </span>
          <button
            onClick={() => setActivePage('volunteers')}
            className="btn btn-primary btn-sm"
          >
            Hire a Certified Carbon Auditor &rarr;
          </button>
        </div>
      </div>

      {/* Open Source Corporate Policy Template Library */}
      <div className="card" style={{ padding: '2.5rem', marginBottom: '3.5rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
          <div>
            <span className="badge badge-teal" style={{ marginBottom: '0.25rem' }}>Open Standard Templates</span>
            <h2 style={{ fontSize: '1.85rem' }}>Corporate Climate Policy Generator</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              Free, lawyer-reviewed sustainability policies for organizations accelerating net-zero alignment.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button
              onClick={() => setSelectedTemplateId('netzero')}
              className={`btn btn-sm ${selectedTemplateId === 'netzero' ? 'btn-primary' : 'btn-secondary'}`}
            >
              Net-Zero Charter
            </button>
            <button
              onClick={() => setSelectedTemplateId('supplier')}
              className={`btn btn-sm ${selectedTemplateId === 'supplier' ? 'btn-primary' : 'btn-secondary'}`}
            >
              Supplier Code of Conduct
            </button>
          </div>
        </div>

        {/* Customization input */}
        <div style={{ display: 'flex', gap: '0.5rem', maxWidth: '420px', marginBottom: '1rem' }}>
          <input
            type="text"
            value={customOrgName}
            onChange={(e) => setCustomOrgName(e.target.value)}
            placeholder="Enter your organization name"
            className="input"
            style={{ fontSize: '0.85rem' }}
          />
          <button
            onClick={handleCopyTemplate}
            className="btn btn-secondary"
            style={{ whiteSpace: 'nowrap' }}
          >
            {copiedTemplate ? <CheckCircle size={15} /> : <Copy size={15} />}
            {copiedTemplate ? 'Copied!' : 'Copy Policy'}
          </button>
        </div>

        {/* Policy Box */}
        <div style={{
          backgroundColor: 'var(--bg-secondary)',
          border: '1px solid var(--border-medium)',
          borderRadius: 'var(--radius-lg)',
          padding: '1.5rem',
          fontFamily: 'Consolas, Monaco, monospace',
          fontSize: '0.825rem',
          lineHeight: 1.6,
          maxHeight: '340px',
          overflowY: 'auto',
          whiteSpace: 'pre-wrap',
          color: 'var(--text-secondary)'
        }}>
          {templates[selectedTemplateId].content.replace(/\[ORG_NAME\]/g, customOrgName.trim() || 'Our Organization')}
        </div>
      </div>

      {/* Greenwashing vs Genuine Action Radar */}
      <div className="card" style={{ padding: '2.5rem' }}>
        <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 2rem auto' }}>
          <span className="badge badge-amber">Compliance Training</span>
          <h2 style={{ fontSize: '1.85rem', margin: '0.5rem 0' }}>
            The Greenwashing Red-Flag Radar
          </h2>
          <p style={{ color: 'var(--text-muted)' }}>
            Test your ability to differentiate genuine science-based targets from misleading marketing claims.
          </p>
        </div>

        {/* Scenario Switcher */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
          {greenwashingScenarios.map((scen, idx) => (
            <button
              key={idx}
              onClick={() => {
                setActiveScenarioIdx(idx);
                setScenarioAnswered(false);
                setUserSelectedVerdict(null);
              }}
              style={{
                padding: '0.35rem 0.8rem',
                borderRadius: 'var(--radius-full)',
                border: '1px solid',
                borderColor: activeScenarioIdx === idx ? 'var(--primary)' : 'var(--border-subtle)',
                backgroundColor: activeScenarioIdx === idx ? 'var(--primary-light)' : 'transparent',
                color: activeScenarioIdx === idx ? 'var(--primary-hover)' : 'var(--text-secondary)',
                fontWeight: activeScenarioIdx === idx ? 700 : 500,
                fontSize: '0.8rem',
                cursor: 'pointer'
              }}
            >
              Case #{idx + 1}
            </button>
          ))}
        </div>

        {/* Scenario Card */}
        {(() => {
          const s = greenwashingScenarios[activeScenarioIdx];
          return (
            <div style={{
              maxWidth: '720px',
              margin: '0 auto',
              padding: '2rem',
              backgroundColor: 'var(--bg-tertiary)',
              borderRadius: 'var(--radius-xl)',
              border: '1px solid var(--border-subtle)'
            }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.25rem' }}>
                Subject Entity:
              </div>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '0.75rem' }}>
                {s.company}
              </h3>
              <div style={{
                padding: '1.25rem',
                backgroundColor: 'var(--bg-secondary)',
                borderRadius: 'var(--radius-md)',
                fontStyle: 'italic',
                color: 'var(--text-primary)',
                fontSize: '0.95rem',
                lineHeight: 1.55,
                marginBottom: '1.5rem',
                borderLeft: '4px solid var(--accent-amber)'
              }}>
                {s.claim}
              </div>

              {!scenarioAnswered ? (
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                  <button
                    onClick={() => handleVerdictSubmit(true)}
                    className="btn btn-secondary"
                    style={{ flex: 1, borderColor: 'var(--accent-rose)', color: 'var(--accent-rose)' }}
                  >
                    🚨 Greenwashing Trap
                  </button>
                  <button
                    onClick={() => handleVerdictSubmit(false)}
                    className="btn btn-secondary"
                    style={{ flex: 1, borderColor: 'var(--primary)', color: 'var(--primary)' }}
                  >
                    ✅ Genuine Science-Based Action
                  </button>
                </div>
              ) : (
                <div style={{
                  padding: '1.25rem',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: userSelectedVerdict === s.isGreenwash ? 'var(--primary-light)' : 'var(--accent-amber-light)',
                  color: userSelectedVerdict === s.isGreenwash ? 'var(--primary-dark)' : 'var(--accent-amber)',
                  fontSize: '0.9rem',
                  lineHeight: 1.6
                }}>
                  <div style={{ fontWeight: 800, marginBottom: '0.35rem' }}>
                    {userSelectedVerdict === s.isGreenwash ? 'Correct Evaluation!' : 'Cautionary Analysis:'}
                  </div>
                  {s.verdictReason}
                </div>
              )}
            </div>
          );
        })()}
      </div>
    </div>
  );
}
