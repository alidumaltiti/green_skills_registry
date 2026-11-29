import React, { useState, useMemo } from 'react';
import { 
  BookOpen, Search, Filter, Plus, ArrowRight, CheckCircle, 
  Award, Star, Clock, DollarSign, Check, X, Shield, 
  Sparkles, Download, ExternalLink, HelpCircle, ChevronRight, 
  Users, Layers, Bookmark 
} from '../components/Icons';
import { initialCourses } from '../data/mockData';

export default function GreenCoursesCertificationsPage({ setActivePage }) {
  // Search & Category Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedTier, setSelectedTier] = useState('All'); // 'All', 'Free', 'Paid'

  // Modal State for Course Syllabus
  const [selectedCourseModal, setSelectedCourseModal] = useState(null);

  // User's Bookmarked Study Queue
  const [studyQueue, setStudyQueue] = useState([]);

  // Interactive Certification Micro-Exam State
  const [examActive, setExamActive] = useState(false);
  const [examCurrentQ, setExamCurrentQ] = useState(0);
  const [examAnswers, setExamAnswers] = useState({});
  const [examCompleted, setExamCompleted] = useState(false);
  const [examPassed, setExamPassed] = useState(false);
  const [examScore, setExamScore] = useState(0);
  const [examineeName, setExamineeName] = useState('');
  const [credentialClaimed, setCredentialClaimed] = useState(false);

  // 5 Exam Questions on Carbon Accounting & Green Skills
  const examQuestions = [
    {
      id: 1,
      question: 'Which international standard defines the global guidelines for quantifying corporate greenhouse gas inventories into Scopes 1, 2, and 3?',
      options: [
        'ISO 9001 Quality Management Standard',
        'GHG Protocol Corporate Accounting and Reporting Standard',
        'LEED v4.1 Operations and Maintenance',
        'OSHA 30 Environmental Protocol'
      ],
      correct: 1,
      explanation: 'The GHG Protocol Corporate Standard, developed by WRI and WBCSD, is the foundational standard for quantifying Scopes 1, 2, and 3.'
    },
    {
      id: 2,
      question: 'Under Scope 2 reporting, what is the key distinction between the "location-based" and "market-based" methods?',
      options: [
        'Location-based applies only to ships; market-based applies to buildings.',
        'Location-based uses average regional grid emission factors; market-based uses contractual instruments like RECs and PPAs.',
        'Market-based accounts for Scope 3 emissions; location-based does not.',
        'Location-based is mandatory in Europe; market-based is strictly banned.'
      ],
      correct: 1,
      explanation: 'Location-based reflects average local grid emissions; market-based reflects specific contractual renewable energy purchases (RECs/PPAs).'
    },
    {
      id: 3,
      question: 'In solar photovoltaic installations, what is the primary role of a Maximum Power Point Tracker (MPPT)?',
      options: [
        'To physically rotate panels toward the wind',
        'To continuously optimize electrical impedance so modules deliver maximum available wattage under varying irradiance and temperature',
        'To convert alternating current into direct current for the utility grid',
        'To cool down rooftop racking during peak afternoon sun'
      ],
      correct: 1,
      explanation: 'An MPPT dynamically adjusts electrical operating points on the PV curve to extract peak wattage under changing ambient sun and heat.'
    },
    {
      id: 4,
      question: 'How does high-temperature biochar pyrolysis achieve carbon permanence compared to traditional composting?',
      options: [
        'Biochar converts labile organic carbon into highly aromatic, recalcitrant carbon rings resistant to microbial decay for centuries.',
        'Composting produces nuclear-grade isotopes that dissolve carbon.',
        'Biochar releases 100% of carbon as nitrous oxide.',
        'There is no difference; biochar decomposes within 6 months.'
      ],
      correct: 0,
      explanation: 'Pyrolysis converts easily degradable plant carbon into stable aromatic polycyclic carbon that persists in soils for 100 to 1,000+ years.'
    },
    {
      id: 5,
      question: 'Under the EU Corporate Sustainability Due Diligence Directive (CSDDD) and CSRD, what does "Double Materiality" mandate?',
      options: [
        'Companies must report financial figures in both Euros and US Dollars.',
        'Companies must assess both Impact Materiality (effect on people/planet) and Financial Materiality (sustainability risks affecting company cash flows).',
        'Auditors must double the estimated carbon footprint as a safety buffer.',
        'Companies must report quarterly instead of annually.'
      ],
      correct: 1,
      explanation: 'Double Materiality requires assessing both outside-in financial impacts and inside-out environmental and human rights impacts.'
    }
  ];

  // Filtered courses
  const filteredCourses = useMemo(() => {
    return initialCourses.filter(c => {
      const q = searchQuery.toLowerCase();
      const matchesSearch = 
        c.title.toLowerCase().includes(q) ||
        c.provider.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q);

      const matchesCat = selectedCategory === 'All' || c.category === selectedCategory;
      const matchesTier = selectedTier === 'All' || 
        (selectedTier === 'Free' ? c.cost.toLowerCase().includes('free') : !c.cost.toLowerCase().includes('free'));

      return matchesSearch && matchesCat && matchesTier;
    });
  }, [searchQuery, selectedCategory, selectedTier]);

  const toggleBookmark = (course) => {
    if (studyQueue.some(c => c.id === course.id)) {
      setStudyQueue(studyQueue.filter(c => c.id !== course.id));
    } else {
      setStudyQueue([...studyQueue, course]);
    }
  };

  const handleSelectExamOption = (optIdx) => {
    setExamAnswers(prev => ({
      ...prev,
      [examCurrentQ]: optIdx
    }));
  };

  const handleNextExamQ = () => {
    if (examCurrentQ < examQuestions.length - 1) {
      setExamCurrentQ(prev => prev + 1);
    } else {
      // Evaluate Exam
      let score = 0;
      examQuestions.forEach((q, idx) => {
        if (examAnswers[idx] === q.correct) {
          score += 1;
        }
      });
      const pct = (score / examQuestions.length) * 100;
      setExamScore(pct);
      setExamPassed(pct >= 80);
      setExamCompleted(true);
    }
  };

  const handleResetExam = () => {
    setExamAnswers({});
    setExamCurrentQ(0);
    setExamCompleted(false);
    setExamPassed(false);
    setCredentialClaimed(false);
    setExamActive(true);
  };

  return (
    <div className="page-container">
      {/* Header */}
      <div className="page-header">
        <div className="page-badge">
          <BookOpen size={14} />
          Certified Climate Academy
        </div>
        <h1 className="page-title">Green Courses & Professional Certifications</h1>
        <p className="page-subtitle">
          Master accredited clean economy skills: from NABCEP solar associate prep and GHG Protocol corporate carbon auditing to Permaculture Design and EU CSRD compliance.
        </p>
      </div>

      {/* Academy Stats Bar */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1rem',
        marginBottom: '2rem'
      }}>
        <div className="card" style={{ padding: '1.25rem' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
            Curated Programs
          </span>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--primary)', fontFamily: 'var(--font-heading)' }}>
            {initialCourses.length} Curricula
          </div>
        </div>

        <div className="card" style={{ padding: '1.25rem' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
            Global Learners
          </span>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--accent-teal)', fontFamily: 'var(--font-heading)' }}>
            {initialCourses.reduce((acc, c) => acc + (c.enrolledCount || 0), 0).toLocaleString()} Enrolled
          </div>
        </div>

        <div className="card" style={{ padding: '1.25rem' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
            Open Access / Free
          </span>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--accent-amber)', fontFamily: 'var(--font-heading)' }}>
            100% Free Tier Open
          </div>
        </div>

        <div className="card" style={{ padding: '1.25rem' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
            Your Study Queue
          </span>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--accent-blue)', fontFamily: 'var(--font-heading)' }}>
            {studyQueue.length} Courses
          </div>
        </div>
      </div>

      {/* Control Bar: Search & Category Filters */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '1rem',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '2rem'
      }}>
        <div style={{ position: 'relative', flex: '1 1 360px', maxWidth: '540px' }}>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search courses by title, provider, or topic (e.g. Solar, Carbon, CSRD)..."
            className="input"
            style={{ paddingLeft: '2.8rem', fontSize: '0.95rem' }}
          />
          <div style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>
            <Search size={18} />
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <select
            value={selectedTier}
            onChange={(e) => setSelectedTier(e.target.value)}
            className="select"
            style={{ padding: '0.55rem 0.85rem', width: 'auto' }}
          >
            <option value="All">All Pricing Tiers</option>
            <option value="Free">Free / Open Access Only</option>
            <option value="Paid">Pro / Accredited</option>
          </select>

          <button
            onClick={() => setExamActive(true)}
            className="btn btn-primary"
          >
            <Award size={18} />
            Take Live Micro-Cert Exam
          </button>
        </div>
      </div>

      {/* Interactive Micro-Cert Exam Sandbox Banner */}
      {examActive && (
        <div className="card" style={{
          padding: '2.5rem',
          marginBottom: '3rem',
          border: '2px solid var(--primary)',
          backgroundColor: 'var(--bg-secondary)',
          position: 'relative'
        }}>
          <button
            onClick={() => setExamActive(false)}
            style={{
              position: 'absolute',
              right: '1.5rem',
              top: '1.5rem',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--text-muted)'
            }}
          >
            <X size={22} />
          </button>

          {!examCompleted ? (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <span className="badge badge-green">
                  Interactive Evaluation: Question {examCurrentQ + 1} of {examQuestions.length}
                </span>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Passing Score: 80% (4 of 5 correct)
                </span>
              </div>

              <h3 style={{ fontSize: '1.35rem', lineHeight: 1.4, marginBottom: '1.5rem' }}>
                {examQuestions[examCurrentQ].question}
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
                {examQuestions[examCurrentQ].options.map((opt, idx) => {
                  const isSelected = examAnswers[examCurrentQ] === idx;
                  return (
                    <div
                      key={idx}
                      onClick={() => handleSelectExamOption(idx)}
                      style={{
                        padding: '1rem 1.25rem',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid',
                        borderColor: isSelected ? 'var(--primary)' : 'var(--border-subtle)',
                        backgroundColor: isSelected ? 'var(--primary-light)' : 'var(--bg-tertiary)',
                        color: isSelected ? 'var(--primary-dark)' : 'var(--text-primary)',
                        cursor: 'pointer',
                        fontSize: '0.95rem',
                        fontWeight: isSelected ? 600 : 400,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        transition: 'all var(--transition-fast)'
                      }}
                    >
                      <div style={{
                        width: '24px',
                        height: '24px',
                        borderRadius: '50%',
                        border: '2px solid',
                        borderColor: isSelected ? 'var(--primary)' : 'var(--border-medium)',
                        backgroundColor: isSelected ? 'var(--primary)' : 'transparent',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontSize: '0.75rem',
                        fontWeight: 700
                      }}>
                        {String.fromCharCode(65 + idx)}
                      </div>
                      <span>{opt}</span>
                    </div>
                  );
                })}
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button
                  disabled={examAnswers[examCurrentQ] === undefined}
                  onClick={handleNextExamQ}
                  className="btn btn-primary"
                  style={{ opacity: examAnswers[examCurrentQ] === undefined ? 0.5 : 1 }}
                >
                  {examCurrentQ === examQuestions.length - 1 ? 'Submit & Grade Exam' : 'Next Question &rarr;'}
                </button>
              </div>
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '1rem' }}>
              {examPassed ? (
                <div>
                  <Award size={48} color="var(--primary)" style={{ marginBottom: '1rem' }} />
                  <h3 style={{ fontSize: '2rem', marginBottom: '0.5rem', color: 'var(--primary)' }}>
                    Congratulations! Exam Passed ({examScore}%)
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', maxWidth: '580px', margin: '0 auto 1.5rem auto' }}>
                    You have demonstrated verified competency in GHG Scopes, MPPT Solar Physics, Biochar Sequestration, and Double Materiality.
                  </p>

                  <div style={{ maxWidth: '420px', margin: '0 auto 1.5rem auto' }}>
                    <input
                      type="text"
                      value={examineeName}
                      onChange={(e) => setExamineeName(e.target.value)}
                      placeholder="Enter your name to claim certificate"
                      className="input"
                    />
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}>
                    {credentialClaimed ? (
                      <div style={{
                        padding: '1rem 1.5rem',
                        backgroundColor: 'var(--primary-light)',
                        border: '1.5px solid var(--primary)',
                        borderRadius: 'var(--radius-lg)',
                        textAlign: 'center',
                        maxWidth: '480px',
                        width: '100%',
                        animation: 'pageRevealFadeUp 0.3s ease-out'
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', color: 'var(--primary-dark)', fontWeight: 800 }}>
                          <CheckCircle size={18} color="var(--primary)" />
                          Credential Issued to {examineeName.trim() || 'Verified Climate Scholar'}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
                          Credential ID: GSR-ACAD-2026-{(Math.random() * 90000 + 10000).toFixed(0)} • Verification: Valid Global
                        </div>
                        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', marginTop: '0.75rem' }}>
                          <button 
                            onClick={() => window.print()}
                            className="btn btn-primary btn-sm"
                          >
                            <Download size={14} />
                            Print / Save Certificate
                          </button>
                          <button
                            onClick={handleResetExam}
                            className="btn btn-secondary btn-sm"
                          >
                            Take Another Exam
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                        <button
                          onClick={() => setCredentialClaimed(true)}
                          className="btn btn-primary"
                        >
                          <Download size={16} />
                          Issue Official Digital Credential
                        </button>
                        <button
                          onClick={handleResetExam}
                          className="btn btn-secondary"
                        >
                          Retake Exam
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div>
                  <HelpCircle size={48} color="var(--accent-rose)" style={{ marginBottom: '1rem' }} />
                  <h3 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>
                    Score: {examScore}% (Passing threshold: 80%)
                  </h3>
                  <p style={{ color: 'var(--text-muted)', maxWidth: '520px', margin: '0 auto 1.5rem auto' }}>
                    Review the course materials and try again. All explanations are available in the course modules below.
                  </p>
                  <button
                    onClick={handleResetExam}
                    className="btn btn-primary"
                  >
                    Try Again
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Courses Catalog Grid */}
      <div className="grid-2" style={{ marginBottom: '3.5rem' }}>
        {filteredCourses.map((course) => {
          const isBookmarked = studyQueue.some(c => c.id === course.id);
          return (
            <div
              key={course.id}
              className="card card-interactive"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: '2rem'
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                  <span className="badge badge-green">{course.category}</span>
                  <button
                    onClick={() => toggleBookmark(course)}
                    style={{
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      color: isBookmarked ? 'var(--primary)' : 'var(--text-muted)'
                    }}
                    title={isBookmarked ? 'Remove from Study Queue' : 'Save to Study Queue'}
                  >
                    <Bookmark size={18} />
                  </button>
                </div>

                <h3 
                  onClick={() => setSelectedCourseModal(course)}
                  style={{ fontSize: '1.35rem', lineHeight: 1.3, marginBottom: '0.4rem', cursor: 'pointer' }}
                  onMouseEnter={(e) => e.target.style.color = 'var(--primary)'}
                  onMouseLeave={(e) => e.target.style.color = 'var(--text-primary)'}
                >
                  {course.title}
                </h3>

                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                  Provider: <strong>{course.provider}</strong>
                </div>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: '0.5rem',
                  padding: '0.75rem',
                  backgroundColor: 'var(--bg-tertiary)',
                  borderRadius: 'var(--radius-md)',
                  marginBottom: '1.25rem',
                  fontSize: '0.8rem',
                  textAlign: 'center'
                }}>
                  <div>
                    <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.7rem' }}>Duration</span>
                    <strong>{course.duration}</strong>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.7rem' }}>Format</span>
                    <strong style={{ fontSize: '0.75rem' }}>{course.format.split(' ')[0]}</strong>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.7rem' }}>Enrolled</span>
                    <strong style={{ color: 'var(--primary)' }}>{course.enrolledCount}</strong>
                  </div>
                </div>

                {/* Badge Unlocked Box */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.5rem 0.85rem',
                  backgroundColor: 'var(--accent-amber-light)',
                  color: 'var(--accent-amber)',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  marginBottom: '1.25rem'
                }}>
                  <Award size={16} />
                  <span>Unlocks Badge: {course.badgeUnlocked}</span>
                </div>
              </div>

              {/* Bottom Actions */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-subtle)', paddingTop: '0.75rem', marginBottom: '1rem' }}>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Tuition / Access:</span>
                  <strong style={{ color: 'var(--text-primary)', fontSize: '0.95rem' }}>{course.cost}</strong>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button
                    onClick={() => setSelectedCourseModal(course)}
                    className="btn btn-secondary btn-sm"
                    style={{ flex: 1 }}
                  >
                    View Syllabus
                  </button>
                  <button
                    onClick={() => setExamActive(true)}
                    className="btn btn-primary btn-sm"
                    style={{ flex: 1 }}
                  >
                    Enroll / Take Cert
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Course Syllabus Modal */}
      {selectedCourseModal && (
        <div className="modal-overlay" onClick={() => setSelectedCourseModal(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '680px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem' }}>
              <div>
                <span className="badge badge-green" style={{ marginBottom: '0.35rem' }}>
                  {selectedCourseModal.category}
                </span>
                <h2 style={{ fontSize: '1.6rem', lineHeight: 1.25 }}>
                  {selectedCourseModal.title}
                </h2>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                  Accredited by: {selectedCourseModal.provider}
                </div>
              </div>
              <button
                onClick={() => setSelectedCourseModal(null)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
              >
                <X size={20} />
              </button>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <h4 style={{ fontSize: '1rem', marginBottom: '0.75rem' }}>Course Modules & Syllabus Breakdown</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                {selectedCourseModal.syllabus && selectedCourseModal.syllabus.map((mod, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: '0.75rem 1rem',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'var(--bg-tertiary)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem',
                      fontSize: '0.9rem'
                    }}
                  >
                    <span style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--primary)',
                      color: 'white',
                      fontWeight: 700,
                      fontSize: '0.75rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      {idx + 1}
                    </span>
                    <span>{mod}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', borderTop: '1px solid var(--border-subtle)', paddingTop: '1.25rem' }}>
              <button
                onClick={() => {
                  setSelectedCourseModal(null);
                  setExamActive(true);
                }}
                className="btn btn-primary"
                style={{ flex: 1 }}
              >
                Start Course & Cert Exam
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
