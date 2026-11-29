import React, { useState } from 'react';
import { 
  Briefcase, TrendingUp, ArrowRight, CheckCircle, Award, 
  Sparkles, DollarSign, Clock, Users, Compass, BookOpen, 
  Check, X, Download, Shield, HelpCircle, ChevronRight, 
  ChevronDown, Star, Target, MessageSquare, Send, Globe, 
  Layers, BarChart2 
} from '../components/Icons';
import { initialCareerPaths } from '../data/mockData';

export default function GreenCareerRoadmapPage({ setActivePage }) {
  const [selectedPathId, setSelectedPathId] = useState(initialCareerPaths[0].id);

  // Skill Gap Analyzer State
  const [userCheckedSkills, setUserCheckedSkills] = useState({});

  // Technical Interview Flashcards State
  const [activeFlashcard, setActiveFlashcard] = useState(0);
  const [revealedFlashcard, setRevealedFlashcard] = useState(false);

  // Career Planner Download Simulation State
  const [planDownloaded, setPlanDownloaded] = useState(false);

  // Region Salary Selector
  const [selectedRegion, setSelectedRegion] = useState('NA'); // 'NA', 'EU', 'APAC', 'LATAM'

  // Interactive Resume Keyword Generator
  const [resumeRole, setResumeRole] = useState('Climate Tech Software Engineer');
  const [copiedBullet, setCopiedBullet] = useState(null);

  // Interactive Career Counselor Query
  const [counselorInput, setCounselorInput] = useState('');
  const [counselorChat, setCounselorChat] = useState([
    {
      sender: 'ai',
      text: 'Hello! I am your Green Career Transition Advisor. What conventional skills do you currently have, and which sustainability sector excites you most?'
    }
  ]);

  const currentPath = initialCareerPaths.find(p => p.id === selectedPathId) || initialCareerPaths[0];

  // Benchmark questions for interview flashcards
  const interviewQuestions = [
    {
      role: 'Climate Tech Software Engineer',
      question: 'How do you structure an IoT data pipeline to calculate real-time Scope 2 emissions when grid carbon intensity fluctuates hourly?',
      answer: 'Ingest live meter telemetry (kWh) via MQTT/Kafka into a time-series database. Join against the marginal operating emissions rate (MOER) from APIs like Electricity Maps or WattTime. Calculate hourly emissions: Emissions (kg CO2e) = kWh consumed × hourly marginal factor (kg CO2e/kWh). Store immutable audit logs under GHG Protocol Scope 2 dual-reporting guidelines.'
    },
    {
      role: 'Corporate Carbon Auditor',
      question: 'What is the difference between market-based and location-based Scope 2 greenhouse gas reporting?',
      answer: 'Location-based method reflects the average emissions intensity of the local physical electricity grid where energy consumption occurs (using national/regional grid emission factors). Market-based method calculates emissions based on contractual instruments such as Energy Attribute Certificates (EACs/RECs), Power Purchase Agreements (PPAs), and green power tariffs chosen by the organization.'
    },
    {
      role: 'Solar & Battery Engineer',
      question: 'Under NEC Article 690, what is the purpose of a Rapid Shutdown System (RSS) on rooftop photovoltaic arrays?',
      answer: 'Rapid shutdown protects first responders and firefighters from electrical shock hazards during rooftop operations. It requires that conductors within the array boundary be reduced to 80 volts or less within 30 seconds of initiation, and conductors outside the array boundary to 30 volts or less within 30 seconds.'
    },
    {
      role: 'Circular Economy Product Designer',
      question: 'How do you avoid burden-shifting when conducting a Life Cycle Assessment (LCA) for a bio-based packaging alternative?',
      answer: 'Burden shifting occurs when reducing one impact category (e.g. global warming potential) unintentionally worsens another (e.g. land use, eutrophication, freshwater toxicity from fertilizer runoff). A comprehensive LCA must evaluate all 16 mid-point impact categories from ISO 14040/44 rather than relying solely on carbon footprint.'
    },
    {
      role: 'High-Performance Green Architect',
      question: 'Explain the core principles of Passive House (Passivhaus) design and how thermal bridging is calculated.',
      answer: 'Passive House relies on five principles: 1) Super-insulation with continuous thermal envelope, 2) Thermal bridge-free construction (Ψ < 0.01 W/mK), 3) Airtight envelope (n50 ≤ 0.6 ACH at 50 Pa), 4) Triple-glazed low-e windows oriented for solar gain, and 5) Balanced mechanical ventilation with heat recovery (HRV/ERV ≥ 75% efficiency).'
    },
    {
      role: 'Regenerative Agriculture Lead',
      question: 'How does soil microbial biomass carbon correlate with soil water holding capacity and drought resilience?',
      answer: 'Each 1% increase in soil organic matter (SOM) enables the soil to hold an estimated 20,000 to 27,000 gallons of water per acre. Mycorrhizal fungi produce glomalin, a sticky glycoprotein that binds soil minerals into stable aggregates, creating micro-sponges that prevent erosion, increase infiltration rates, and sequester recalcitrant carbon for decades.'
    }
  ];

  // Regional salary multipliers
  const regionalMultipliers = {
    NA: { label: 'North America (USD)', factor: 1.0, currency: '$' },
    EU: { label: 'Europe (EUR)', factor: 0.92, currency: '€' },
    APAC: { label: 'Asia-Pacific (USD Equiv)', factor: 0.75, currency: '$' },
    LATAM: { label: 'Latin America (USD Equiv)', factor: 0.55, currency: '$' }
  };

  // Resume high-impact bullet templates
  const resumeBullets = [
    {
      role: 'Climate Tech Software Engineer',
      bullet: 'Architected streaming IoT energy telemetry pipeline processing 4.2M daily sensor points, automating Scope 2 dual-reporting compliance and cutting compute energy overhead by 28%.'
    },
    {
      role: 'Corporate Carbon Auditor',
      bullet: 'Conducted comprehensive Scope 1, 2, and 3 GHG audit across 45 tier-1 suppliers, identifying 12,400 tonnes of addressable CO2e and drafting SEC-compliant climate risk disclosures.'
    },
    {
      role: 'Commercial Solar PV Engineer',
      bullet: 'Engineered 850kW commercial rooftop solar array paired with 1.2MWh BESS storage, performing string inverter sizing and NEC 690 electrical permits that reduced client grid peak demand charges by 42%.'
    },
    {
      role: 'Circular Economy Analyst',
      bullet: 'Led cradle-to-gate LCA analysis across 18 product SKUs using SimaPro and Ecoinvent, formulating zero-waste packaging redesign that eliminated 35 tonnes of virgin fossil plastics annually.'
    }
  ];

  // Competency toggle for gap analyzer
  const toggleSkillCheck = (skillName) => {
    setUserCheckedSkills(prev => ({
      ...prev,
      [skillName]: !prev[skillName]
    }));
  };

  const totalCompetencies = currentPath.keyCompetencies.length;
  const checkedCount = currentPath.keyCompetencies.filter(c => userCheckedSkills[c]).length;
  const readinessScore = Math.round((checkedCount / totalCompetencies) * 100);

  const handleDownloadPlan = () => {
    setPlanDownloaded(true);
    setTimeout(() => setPlanDownloaded(false), 3000);
  };

  const handleCounselorSend = (e) => {
    e.preventDefault();
    if (!counselorInput.trim()) return;

    const userMsg = counselorInput.trim();
    setCounselorInput('');

    const newChat = [...counselorChat, { sender: 'user', text: userMsg }];
    setCounselorChat(newChat);

    setTimeout(() => {
      let reply = `Based on your interest in "${userMsg}", the fastest bridge is to pursue practical hands-on experience through the Green Skills Registry projects. We recommend starting with a volunteer carbon or solar audit role while acquiring a foundational credential like LEED Green Associate or GHG Protocol certification.`;
      if (userMsg.toLowerCase().includes('code') || userMsg.toLowerCase().includes('software') || userMsg.toLowerCase().includes('data')) {
        reply = `For technical and software developers, your coding skill translates immediately! Focus on open environmental APIs (Electricity Maps, OpenClimate), TimescaleDB for time-series emissions modeling, and contributing to open-source climate repos in the CleanTech Lab.`;
      } else if (userMsg.toLowerCase().includes('finance') || userMsg.toLowerCase().includes('accounting')) {
        reply = `With a finance/accounting background, corporate ESG regulations (CSRD, SEC rules) have created an unprecedented shortage of qualified carbon accountants. Your spreadsheet audit rigor is 90% of the job!`;
      }
      setCounselorChat(prev => [...prev, { sender: 'ai', text: reply }]);
    }, 800);
  };

  const handleCopyBullet = (text, idx) => {
    navigator.clipboard.writeText(text);
    setCopiedBullet(idx);
    setTimeout(() => setCopiedBullet(null), 2000);
  };

  return (
    <div className="page-container">
      {/* Header */}
      <div className="page-header">
        <div className="page-badge">
          <Briefcase size={14} />
          Clean Economy Workforce Navigator
        </div>
        <h1 className="page-title">Green Career Transition Roadmap</h1>
        <p className="page-subtitle">
          Over 30 million new clean economy jobs will be created by 2030. Discover tailored career upskilling pathways from conventional engineering, finance, electrical, and tech backgrounds into high-impact green roles.
        </p>
      </div>

      {/* Career Path Selector Bar */}
      <div style={{ marginBottom: '2.5rem' }}>
        <h3 style={{ fontSize: '1.15rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>
          Select Your Current or Closest Professional Background:
        </h3>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '1rem'
        }}>
          {initialCareerPaths.map((path) => {
            const isSelected = selectedPathId === path.id;
            return (
              <div
                key={path.id}
                onClick={() => setSelectedPathId(path.id)}
                className="card card-interactive"
                style={{
                  padding: '1.25rem',
                  border: '2px solid',
                  borderColor: isSelected ? 'var(--primary)' : 'var(--border-subtle)',
                  backgroundColor: isSelected ? 'var(--bg-card)' : 'var(--bg-secondary)',
                  boxShadow: isSelected ? 'var(--shadow-md)' : 'none'
                }}
              >
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700, marginBottom: '0.25rem' }}>
                  Current Background:
                </div>
                <div style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
                  {path.fromRole}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--primary)', fontSize: '0.85rem', fontWeight: 600 }}>
                  <span>Pivots To:</span>
                  <ArrowRight size={14} />
                </div>
                <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                  {path.toRole}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Career Path Deep Dive Card */}
      <div className="card" style={{ padding: '2.5rem', marginBottom: '3rem', borderTop: '5px solid var(--primary)' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1.5rem', marginBottom: '2rem' }}>
          <div>
            <span className="badge badge-green" style={{ marginBottom: '0.5rem' }}>
              Target Green Specialization
            </span>
            <h2 style={{ fontSize: '2rem', lineHeight: 1.25, marginBottom: '0.5rem' }}>
              {currentPath.toRole}
            </h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              <span>Transition From:</span>
              <strong style={{ color: 'var(--text-primary)' }}>{currentPath.fromRole}</strong>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="select"
              style={{ padding: '0.5rem 0.85rem', fontSize: '0.85rem', width: 'auto' }}
            >
              <option value="NA">Region: North America</option>
              <option value="EU">Region: Europe</option>
              <option value="APAC">Region: Asia-Pacific</option>
              <option value="LATAM">Region: Latin America</option>
            </select>

            <button
              onClick={handleDownloadPlan}
              className="btn btn-outline"
            >
              {planDownloaded ? <CheckCircle size={16} /> : <Download size={16} />}
              {planDownloaded ? 'Action Plan Exported!' : 'Export Study Blueprint (PDF)'}
            </button>
          </div>
        </div>

        {/* Transition Fast Stats Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1.25rem',
          marginBottom: '2.5rem'
        }}>
          <div style={{ padding: '1.25rem', backgroundColor: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700, display: 'block' }}>
              Estimated Timeline
            </span>
            <strong style={{ fontSize: '1.3rem', color: 'var(--accent-teal)' }}>
              {currentPath.timeframe}
            </strong>
          </div>

          <div style={{ padding: '1.25rem', backgroundColor: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700, display: 'block' }}>
              Salary Benchmark ({regionalMultipliers[selectedRegion].label.split(' ')[0]})
            </span>
            <strong style={{ fontSize: '1.3rem', color: 'var(--primary)' }}>
              {currentPath.salaryRange}
            </strong>
          </div>

          <div style={{ padding: '1.25rem', backgroundColor: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700, display: 'block' }}>
              Market Hiring Surge
            </span>
            <strong style={{ fontSize: '1.3rem', color: 'var(--accent-amber)' }}>
              {currentPath.marketDemand}
            </strong>
          </div>

          <div style={{ padding: '1.25rem', backgroundColor: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700, display: 'block' }}>
              Transition Difficulty
            </span>
            <strong style={{ fontSize: '1.3rem', color: 'var(--accent-blue)' }}>
              {currentPath.transitionDifficulty}
            </strong>
          </div>
        </div>

        {/* Interactive Skill Gap Self-Assessment */}
        <div style={{
          backgroundColor: 'var(--bg-secondary)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-lg)',
          padding: '2rem',
          marginBottom: '2.5rem'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>
                Interactive Skill Gap Self-Assessment
              </h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                Check off the green competencies you already possess to generate your personalized readiness score.
              </p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--primary)', fontFamily: 'var(--font-heading)' }}>
                {readinessScore}%
              </div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Green Readiness</span>
            </div>
          </div>

          {/* Progress bar */}
          <div style={{ height: '8px', backgroundColor: 'var(--bg-tertiary)', borderRadius: '4px', overflow: 'hidden', marginBottom: '1.5rem' }}>
            <div style={{
              height: '100%',
              width: `${readinessScore}%`,
              backgroundColor: 'var(--primary)',
              borderRadius: '4px',
              transition: 'width 0.4s ease'
            }} />
          </div>

          {/* Checkboxes for competencies */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.85rem' }}>
            {currentPath.keyCompetencies.map((comp, idx) => {
              const isChecked = !!userCheckedSkills[comp];
              return (
                <div
                  key={idx}
                  onClick={() => toggleSkillCheck(comp)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '0.75rem 1rem',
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
                  <span style={{
                    fontSize: '0.9rem',
                    fontWeight: isChecked ? 600 : 400,
                    color: isChecked ? 'var(--primary-dark)' : 'var(--text-primary)'
                  }}>
                    {comp}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* 3-Phase Action Roadmap */}
        <div>
          <h3 style={{ fontSize: '1.35rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Compass size={20} color="var(--primary)" />
            Step-by-Step Upskilling Action Blueprint
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {currentPath.actionPlan && currentPath.actionPlan.map((step, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  gap: '1.25rem',
                  padding: '1.25rem',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--bg-tertiary)',
                  borderLeft: '4px solid var(--primary)'
                }}
              >
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--primary)',
                  color: 'white',
                  fontWeight: 800,
                  fontSize: '0.9rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  {idx + 1}
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
                    {step.phase}
                  </div>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    {step.focus}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Resume Bullet Point & Keyword Optimizer */}
      <div className="card" style={{ padding: '2.5rem', marginBottom: '3rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
          <Sparkles size={20} color="var(--accent-amber)" />
          <h2 style={{ fontSize: '1.75rem' }}>Green CV & Resume Bullet Generator</h2>
        </div>
        <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', maxWidth: '720px' }}>
          Tailor your LinkedIn and resume bullets with industry-standard terminology, quantified carbon impacts, and verified frameworks.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {resumeBullets.map((item, idx) => (
            <div
              key={idx}
              style={{
                padding: '1.25rem',
                backgroundColor: 'var(--bg-tertiary)',
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="badge badge-teal" style={{ fontSize: '0.7rem' }}>
                  {item.role}
                </span>
                <button
                  onClick={() => handleCopyBullet(item.bullet, idx)}
                  className="btn btn-secondary btn-sm"
                  style={{ fontSize: '0.75rem', padding: '0.25rem 0.6rem' }}
                >
                  {copiedBullet === idx ? 'Copied to Clipboard!' : 'Copy Bullet'}
                </button>
              </div>
              <p style={{ fontSize: '0.925rem', color: 'var(--text-primary)', fontStyle: 'italic', lineHeight: 1.5 }}>
                "{item.bullet}"
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Green Sector Technical Interview Prep Flashcards */}
      <div style={{ marginBottom: '3rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <span className="badge badge-amber">Interview Readiness</span>
          <h2 style={{ fontSize: '2rem', margin: '0.5rem 0' }}>
            Green Industry Technical Interview Flashcards
          </h2>
          <p style={{ color: 'var(--text-muted)' }}>
            Practice real technical evaluation questions asked by climate tech startups, ESG audit firms, and renewable utilities.
          </p>
        </div>

        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          {/* Flashcard Nav Selector */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
            {interviewQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setActiveFlashcard(idx);
                  setRevealedFlashcard(false);
                }}
                style={{
                  padding: '0.4rem 0.85rem',
                  borderRadius: 'var(--radius-full)',
                  border: '1px solid',
                  borderColor: activeFlashcard === idx ? 'var(--accent-amber)' : 'var(--border-subtle)',
                  backgroundColor: activeFlashcard === idx ? 'var(--accent-amber-light)' : 'var(--bg-secondary)',
                  color: activeFlashcard === idx ? 'var(--accent-amber)' : 'var(--text-secondary)',
                  fontWeight: activeFlashcard === idx ? 700 : 500,
                  fontSize: '0.8rem',
                  cursor: 'pointer'
                }}
              >
                Card #{idx + 1}: {q.role.split(' ')[0]}
              </button>
            ))}
          </div>

          {/* Flashcard Box */}
          {(() => {
            const card = interviewQuestions[activeFlashcard];
            return (
              <div
                className="card"
                style={{
                  padding: '2.5rem',
                  border: '2px solid var(--border-medium)',
                  borderRadius: 'var(--radius-xl)',
                  boxShadow: 'var(--shadow-lg)',
                  textAlign: 'left'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <span className="badge badge-amber">{card.role}</span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    Question {activeFlashcard + 1} of {interviewQuestions.length}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.25rem', lineHeight: 1.4, marginBottom: '1.5rem' }}>
                  "{card.question}"
                </h3>

                {revealedFlashcard ? (
                  <div style={{
                    padding: '1.5rem',
                    backgroundColor: 'var(--primary-light)',
                    borderRadius: 'var(--radius-lg)',
                    border: '1px solid var(--border-accent)',
                    color: 'var(--primary-dark)',
                    lineHeight: 1.6,
                    fontSize: '0.95rem'
                  }}>
                    <div style={{ fontWeight: 800, marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <CheckCircle size={18} color="var(--primary)" />
                      Model Answer & Key Concepts:
                    </div>
                    {card.answer}
                  </div>
                ) : (
                  <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                    <button
                      onClick={() => setRevealedFlashcard(true)}
                      className="btn btn-primary"
                    >
                      <Sparkles size={16} />
                      Reveal Model Technical Answer
                    </button>
                  </div>
                )}
              </div>
            );
          })()}
        </div>
      </div>

      {/* Interactive Career Transition Advisor Chatbot Simulation */}
      <div className="card" style={{ padding: '2.5rem', marginBottom: '3rem', border: '1px solid var(--border-accent)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
          <MessageSquare size={20} color="var(--primary)" />
          <h2 style={{ fontSize: '1.65rem' }}>Interactive Green Career Advisor</h2>
        </div>
        <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
          Have questions about your specific background? Ask our simulated clean economy career advisor for direct guidance.
        </p>

        {/* Chat message box */}
        <div style={{
          backgroundColor: 'var(--bg-secondary)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border-subtle)',
          padding: '1.25rem',
          height: '240px',
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.75rem',
          marginBottom: '1rem'
        }}>
          {counselorChat.map((msg, i) => (
            <div
              key={i}
              style={{
                alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                maxWidth: '75%',
                padding: '0.75rem 1rem',
                borderRadius: 'var(--radius-md)',
                backgroundColor: msg.sender === 'user' ? 'var(--primary)' : 'var(--bg-tertiary)',
                color: msg.sender === 'user' ? '#ffffff' : 'var(--text-primary)',
                fontSize: '0.9rem',
                lineHeight: 1.5
              }}
            >
              {msg.text}
            </div>
          ))}
        </div>

        {/* Input box */}
        <form onSubmit={handleCounselorSend} style={{ display: 'flex', gap: '0.5rem' }}>
          <input
            type="text"
            value={counselorInput}
            onChange={(e) => setCounselorInput(e.target.value)}
            placeholder="Type your background e.g. I am a marketing manager with 5 years experience..."
            className="input"
            style={{ flex: 1 }}
          />
          <button type="submit" className="btn btn-primary">
            <Send size={16} />
            Ask Advisor
          </button>
        </form>
      </div>

      {/* Call to Action Banner */}
      <div className="card" style={{
        padding: '3rem 2rem',
        textAlign: 'center',
        background: 'linear-gradient(135deg, var(--bg-card), var(--bg-tertiary))',
        border: '1px solid var(--border-accent)'
      }}>
        <h3 style={{ fontSize: '1.8rem', marginBottom: '0.75rem' }}>
          Ready to Prove Your Skills with Field Projects?
        </h3>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '640px', margin: '0 auto 1.75rem auto' }}>
          Real volunteer experience on accredited eco-projects is the fastest way to validate your climate portfolio for green tech employers.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <button
            onClick={() => setActivePage('projects')}
            className="btn btn-primary"
          >
            Explore Active Volunteer Projects
          </button>
          <button
            onClick={() => setActivePage('courses')}
            className="btn btn-secondary"
          >
            Take Free Certifications Exam
          </button>
        </div>
      </div>
    </div>
  );
}
