import React, { useState, useEffect } from 'react';
import { 
  Leaf, Sun, Wind, Droplets, Zap, Users, Compass, 
  Activity, ArrowRight, CheckCircle, Sparkles, Star, 
  Globe, Calendar, Shield, Heart, Award, Check, Clock, 
  MapPin, ChevronRight, MessageSquare, ThumbsUp, Search 
} from '../components/Icons';

export default function HomePage({ 
  skills = [], 
  volunteers = [], 
  projects = [], 
  setActivePage,
  onOpenRegisterVolunteer 
}) {
  // Live ticker animation simulation
  const [tickerOffset, setTickerOffset] = useState(14820);
  const [pledgeCount, setPledgeCount] = useState(1243);
  const [pledgeSubmitted, setPledgeSubmitted] = useState(false);
  const [pledgeName, setPledgeName] = useState('');
  const [selectedSDG, setSelectedSDG] = useState(13); // Default SDG 13 Climate Action

  // Skill of the day quiz state
  const [quizAnswered, setQuizAnswered] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [quizScore, setQuizScore] = useState(null);

  // Quick calculator state
  const [calcSolarKW, setCalcSolarKW] = useState(5);
  const [calcDietDays, setCalcDietDays] = useState(4);
  const [calcTransitMiles, setCalcTransitMiles] = useState(30);

  // Fast search query
  const [homeSearch, setHomeSearch] = useState('');

  // Auto-increment live impact ticker
  useEffect(() => {
    const timer = setInterval(() => {
      setTickerOffset(prev => prev + Math.floor(Math.random() * 3) + 1);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  // Quick calculations for the mini-calculator
  const estimatedAnnualCO2Tons = (
    (calcSolarKW * 1.3) + 
    (calcDietDays * 52 * 0.0035) + 
    (calcTransitMiles * 52 * 0.00041)
  ).toFixed(2);

  const treesEquivalent = Math.round(parseFloat(estimatedAnnualCO2Tons) * 45);

  const sdgData = [
    {
      num: 7,
      title: 'Affordable & Clean Energy',
      color: '#eab308',
      skillsCount: 68,
      desc: 'Decentralized solar PV, wind turbine repair, BESS microgrids, and off-grid rural power systems.'
    },
    {
      num: 11,
      title: 'Sustainable Cities & Communities',
      color: '#f97316',
      skillsCount: 42,
      desc: 'Urban tree canopy expansion, permeable stormwater bioswales, and net-zero Passive House retrofits.'
    },
    {
      num: 12,
      title: 'Responsible Consumption & Production',
      color: '#ca8a04',
      skillsCount: 51,
      desc: 'Circular product life-cycle analysis (LCA), precious plastic recycling, and commercial composting.'
    },
    {
      num: 13,
      title: 'Climate Action & Carbon Accounting',
      color: '#15803d',
      skillsCount: 94,
      desc: 'Corporate Scope 1-3 GHG auditing, carbon offset verification, and Science Based Targets modeling.'
    },
    {
      num: 14,
      title: 'Life Below Water',
      color: '#0284c7',
      skillsCount: 29,
      desc: 'Ocean microplastic skimmers, mangrove restoration, coral reef 3D seeding, and coastal water tests.'
    },
    {
      num: 15,
      title: 'Life on Land & Agroecology',
      color: '#16a34a',
      skillsCount: 76,
      desc: 'Regenerative permaculture, biochar pyrolysis, soil microbiology inoculation, and rewilding.'
    }
  ];

  const quizOptions = [
    { id: 'A', text: 'Scope 1 emissions (Direct company vehicle exhaust & onsite natural gas boilers)' },
    { id: 'B', text: 'Scope 2 emissions (Purchased electricity, steam, heating, and cooling consumed)' },
    { id: 'C', text: 'Scope 3 emissions (Purchased goods, supply chain logistics, and customer product use)' },
    { id: 'D', text: 'Scope 4 emissions (Avoided emissions outside the corporate inventory boundary)' }
  ];

  const handleQuizSubmit = (optionId) => {
    setSelectedOption(optionId);
    setQuizAnswered(true);
    if (optionId === 'C') {
      setQuizScore('correct');
    } else {
      setQuizScore('incorrect');
    }
  };

  const handlePledgeSubmit = (e) => {
    e.preventDefault();
    if (pledgeName.trim()) {
      setPledgeCount(prev => prev + 1);
      setPledgeSubmitted(true);
    }
  };

  // Filter skills for quick search preview
  const filteredSkills = skills.filter(s => 
    s.name.toLowerCase().includes(homeSearch.toLowerCase()) ||
    s.category.toLowerCase().includes(homeSearch.toLowerCase())
  ).slice(0, 4);

  return (
    <div className="homepage-wrapper" style={{ paddingBottom: '4rem' }}>
      {/* Top Banner Notice */}
      <div style={{
        backgroundColor: 'var(--primary-light)',
        borderBottom: '1px solid var(--border-accent)',
        padding: '0.65rem 1.5rem',
        textAlign: 'center',
        fontSize: '0.875rem',
        fontWeight: 600,
        color: 'var(--primary-hover)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.5rem'
      }}>
        <Sparkles size={16} />
        <span>2026 Global Clean Economy Initiative: Over <strong>{volunteers.length * 12 + 180}+</strong> volunteer opportunities now open!</span>
        <button
          onClick={() => setActivePage('volunteers')}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--primary-dark)',
            textDecoration: 'underline',
            fontWeight: 700,
            cursor: 'pointer',
            marginLeft: '0.25rem'
          }}
        >
          Explore Directory &rarr;
        </button>
      </div>

      {/* Hero Section */}
      <section style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '4rem 1.5rem 3rem 1.5rem',
        textAlign: 'center',
        position: 'relative'
      }}>
        <div className="page-badge">
          <Leaf size={14} />
          The Open Standard for Planetary Talent & Action
        </div>

        <h1 style={{
          fontSize: 'clamp(2.4rem, 5vw, 3.8rem)',
          fontWeight: 800,
          lineHeight: 1.15,
          maxWidth: '920px',
          margin: '0 auto 1.5rem auto',
          letterSpacing: '-0.03em'
        }}>
          Mobilizing Humankind's <br />
          <span style={{
            background: 'linear-gradient(135deg, #16a34a 20%, #0d9488 60%, #0284c7 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            Green Skills & Eco-Inventors
          </span>
        </h1>

        <p style={{
          fontSize: '1.2rem',
          color: 'var(--text-secondary)',
          maxWidth: '740px',
          margin: '0 auto 2.5rem auto',
          lineHeight: 1.6
        }}>
          A decentralized talent registry and action exchange connecting certified solar technicians, carbon accountants, regenerative farmers, and circular designers with urgent community climate initiatives.
        </p>

        {/* Action Buttons */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '1rem',
          marginBottom: '3.5rem'
        }}>
          <button 
            onClick={() => setActivePage('volunteers')}
            className="btn btn-primary btn-lg"
          >
            <Users size={20} />
            Find Green Volunteers
          </button>

          <button 
            onClick={() => setActivePage('skills')}
            className="btn btn-secondary btn-lg"
          >
            <Compass size={20} />
            Explore 50+ Green Skills
          </button>

          <button 
            onClick={() => setActivePage('calculator')}
            className="btn btn-outline btn-lg"
          >
            <Sparkles size={20} />
            Carbon Multiplier Tool
          </button>
        </div>

        {/* Global Live Impact Metrics Bar */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
          gap: '1.25rem',
          maxWidth: '1100px',
          margin: '0 auto'
        }}>
          {[
            { label: 'CO2e Tonnes Averted', value: `${tickerOffset.toLocaleString()} t`, icon: Globe, color: 'var(--primary)' },
            { label: 'Active Green Volunteers', value: '3,842 Specialists', icon: Users, color: 'var(--accent-teal)' },
            { label: 'Certified Competencies', value: '48 Verified Areas', icon: Award, color: 'var(--accent-amber)' },
            { label: 'Active Eco Projects', value: '185 Global Hubs', icon: Activity, color: 'var(--accent-blue)' }
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div 
                key={i} 
                className="card"
                style={{ 
                  textAlign: 'left', 
                  padding: '1.5rem', 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '1rem',
                  borderTop: `4px solid ${stat.color}`
                }}
              >
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  backgroundColor: 'var(--bg-tertiary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: stat.color
                }}>
                  <Icon size={24} />
                </div>
                <div>
                  <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>
                    {stat.value}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                    {stat.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Quick Skill Finder & Domain Navigator */}
      <section style={{
        backgroundColor: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border-subtle)',
        borderBottom: '1px solid var(--border-subtle)',
        padding: '4rem 1.5rem'
      }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>
              Quick Skill Finder & Competency Matrix
            </h2>
            <p style={{ color: 'var(--text-muted)' }}>
              Search across renewable energy, sustainable agriculture, and climate engineering
            </p>

            {/* Live Search Input */}
            <div style={{ maxWidth: '560px', margin: '1.5rem auto 0 auto', position: 'relative' }}>
              <input
                type="text"
                value={homeSearch}
                onChange={(e) => setHomeSearch(e.target.value)}
                placeholder="Search skills e.g., Solar, Carbon, Agroforestry, BESS..."
                className="input"
                style={{
                  paddingLeft: '3rem',
                  fontSize: '1.05rem',
                  borderRadius: 'var(--radius-full)',
                  boxShadow: 'var(--shadow-md)'
                }}
              />
              <div style={{ position: 'absolute', left: '1.1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>
                <Search size={20} />
              </div>
            </div>
          </div>

          {/* Quick Skill Cards Grid */}
          <div className="grid-4">
            {filteredSkills.map((sk) => (
              <div 
                key={sk.id} 
                className="card card-interactive"
                onClick={() => setActivePage('skills')}
                style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                    <span className="badge badge-green">{sk.category}</span>
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent-amber)' }}>
                      Demand: {sk.demandScore}/100
                    </span>
                  </div>
                  <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', lineHeight: 1.3 }}>
                    {sk.name}
                  </h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem', lineClamp: 3 }}>
                    {sk.description}
                  </p>
                </div>
                <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '0.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 600 }}>
                    {sk.volunteersCount} Active Volunteers
                  </span>
                  <ArrowRight size={16} color="var(--primary)" />
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <button 
              onClick={() => setActivePage('skills')}
              className="btn btn-secondary"
            >
              View Full 50+ Skill Taxonomy &rarr;
            </button>
          </div>
        </div>
      </section>

      {/* Interactive Micro-Challenge: Green Skill of the Day */}
      <section style={{ maxWidth: '1280px', margin: '4rem auto', padding: '0 1.5rem' }}>
        <div style={{
          backgroundColor: 'var(--bg-card)',
          border: '2px solid var(--border-accent)',
          borderRadius: 'var(--radius-xl)',
          padding: '2.5rem',
          boxShadow: 'var(--shadow-lg)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2.5rem',
          alignItems: 'center'
        }}>
          <div>
            <div className="badge badge-amber" style={{ marginBottom: '1rem' }}>
              <Star size={14} />
              Daily Green Knowledge Check
            </div>
            <h2 style={{ fontSize: '1.85rem', marginBottom: '1rem' }}>
              Green Skill of the Day: GHG Protocol & Carbon Scopes
            </h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem', lineHeight: 1.6 }}>
              Under the international Greenhouse Gas (GHG) Protocol, corporate reporting divides greenhouse gas emissions into three distinct accounting scopes.
            </p>
            <div style={{
              padding: '1rem',
              backgroundColor: 'var(--bg-tertiary)',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.95rem',
              fontWeight: 600,
              color: 'var(--text-primary)',
              marginBottom: '1.5rem'
            }}>
              Question: Which Scope typically represents 70% to 90% of a company's total environmental carbon footprint?
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {quizOptions.map((opt) => (
                <button
                  key={opt.id}
                  disabled={quizAnswered}
                  onClick={() => handleQuizSubmit(opt.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '0.75rem 1rem',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid',
                    borderColor: selectedOption === opt.id 
                      ? (opt.id === 'C' ? 'var(--primary)' : 'var(--accent-rose)') 
                      : 'var(--border-subtle)',
                    backgroundColor: selectedOption === opt.id 
                      ? (opt.id === 'C' ? 'var(--primary-light)' : 'var(--accent-rose-light)') 
                      : 'var(--bg-secondary)',
                    color: 'var(--text-primary)',
                    cursor: quizAnswered ? 'default' : 'pointer',
                    textAlign: 'left',
                    fontSize: '0.875rem',
                    fontWeight: 500,
                    transition: 'all var(--transition-fast)'
                  }}
                >
                  <strong style={{ minWidth: '22px' }}>{opt.id}.</strong>
                  <span>{opt.text}</span>
                </button>
              ))}
            </div>

            {quizAnswered && (
              <div style={{
                marginTop: '1.25rem',
                padding: '1rem',
                borderRadius: 'var(--radius-md)',
                backgroundColor: quizScore === 'correct' ? 'var(--primary-light)' : 'var(--accent-amber-light)',
                color: quizScore === 'correct' ? 'var(--primary-dark)' : 'var(--accent-amber)',
                fontSize: '0.9rem',
                fontWeight: 600
              }}>
                {quizScore === 'correct' ? (
                  <div>
                    <CheckCircle size={18} style={{ marginRight: '0.4rem', verticalAlign: 'sub' }} />
                    <strong>Brilliant! Scope 3 (Value Chain)</strong> usually accounts for up to 90% of emissions. Green auditors who can quantify Scope 3 are in massive demand.
                  </div>
                ) : (
                  <div>
                    <strong>Not quite! The correct answer is C (Scope 3).</strong> While Scope 1 & 2 cover onsite combustion and electricity, Scope 3 spans raw material extraction, purchased components, and customer usage.
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Quick Action Preview Card */}
          <div style={{
            backgroundColor: 'var(--bg-tertiary)',
            padding: '2rem',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border-subtle)'
          }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>
              Want to Master Carbon Auditing?
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Check size={16} color="var(--primary)" />
                Learn GHG Protocol & ISO 14064 calculation formulas
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Check size={16} color="var(--primary)" />
                Work with open source emission factor databases
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Check size={16} color="var(--primary)" />
                Audit real volunteer projects & build your climate CV
              </li>
            </ul>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <button 
                onClick={() => setActivePage('courses')}
                className="btn btn-primary"
              >
                Enroll in Free Micro-Course & Cert &rarr;
              </button>
              <button 
                onClick={() => setActivePage('volunteers')}
                className="btn btn-secondary"
              >
                Connect with Certified Carbon Auditors
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* UN Sustainable Development Goals (SDG) Interactive Matrix */}
      <section style={{
        backgroundColor: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border-subtle)',
        borderBottom: '1px solid var(--border-subtle)',
        padding: '4rem 1.5rem'
      }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <span className="badge badge-teal">Global Framework Alignment</span>
            <h2 style={{ fontSize: '2.2rem', margin: '0.75rem 0 0.5rem 0' }}>
              UN Sustainable Development Goals (SDGs)
            </h2>
            <p style={{ color: 'var(--text-muted)', maxWidth: '680px', margin: '0 auto' }}>
              Every skill, volunteer profile, and grassroots mission on Green Skills Registry is codified against United Nations 2030 Agenda targets.
            </p>
          </div>

          {/* SDG Tab Selector */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '0.75rem',
            marginBottom: '2rem'
          }}>
            {sdgData.map((sdg) => (
              <button
                key={sdg.num}
                onClick={() => setSelectedSDG(sdg.num)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.85rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  border: '2px solid',
                  borderColor: selectedSDG === sdg.num ? sdg.color : 'var(--border-subtle)',
                  backgroundColor: selectedSDG === sdg.num ? 'var(--bg-card)' : 'var(--bg-tertiary)',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all var(--transition-fast)'
                }}
              >
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '6px',
                  backgroundColor: sdg.color,
                  color: 'white',
                  fontWeight: 800,
                  fontSize: '0.95rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  {sdg.num}
                </div>
                <div style={{ overflow: 'hidden' }}>
                  <div style={{ fontSize: '0.825rem', fontWeight: 700, color: 'var(--text-primary)', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>
                    SDG #{sdg.num}
                  </div>
                  <div style={{ fontSize: '0.725rem', color: 'var(--text-muted)' }}>
                    {sdg.skillsCount} registry skills
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Selected SDG Detail Card */}
          {(() => {
            const current = sdgData.find(s => s.num === selectedSDG) || sdgData[0];
            return (
              <div className="card" style={{ borderLeft: `6px solid ${current.color}`, padding: '2rem' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{
                      backgroundColor: current.color,
                      color: 'white',
                      padding: '0.4rem 0.8rem',
                      borderRadius: '8px',
                      fontWeight: 800,
                      fontSize: '1.1rem'
                    }}>
                      Goal {current.num}
                    </div>
                    <h3 style={{ fontSize: '1.4rem' }}>{current.title}</h3>
                  </div>
                  <span className="badge badge-green">{current.skillsCount} Registered Competencies</span>
                </div>
                <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: 1.6 }}>
                  {current.desc}
                </p>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                  <button 
                    onClick={() => setActivePage('projects')}
                    className="btn btn-primary btn-sm"
                  >
                    View Projects Aligned with SDG #{current.num}
                  </button>
                  <button 
                    onClick={() => setActivePage('skills')}
                    className="btn btn-secondary btn-sm"
                  >
                    Browse SDG #{current.num} Skills
                  </button>
                </div>
              </div>
            );
          })()}
        </div>
      </section>

      {/* Rapid Carbon Footprint Reduction Estimator */}
      <section style={{ maxWidth: '1280px', margin: '4rem auto', padding: '0 1.5rem' }}>
        <div className="card" style={{ padding: '3rem 2rem', background: 'linear-gradient(145deg, var(--bg-card), var(--bg-tertiary))' }}>
          <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 2.5rem auto' }}>
            <span className="badge badge-green">Instant Impact Modeling</span>
            <h2 style={{ fontSize: '2.2rem', margin: '0.75rem 0' }}>
              Your Green Skills Impact Calculator
            </h2>
            <p style={{ color: 'var(--text-muted)' }}>
              See how adopting, teaching, or volunteering clean skills mitigates annual carbon emissions.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', alignItems: 'center' }}>
            {/* Input Sliders */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontWeight: 600, fontSize: '0.9rem' }}>
                  <span>Solar PV Capacity Installed / Maintained:</span>
                  <span style={{ color: 'var(--primary)', fontWeight: 800 }}>{calcSolarKW} kW</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="30" 
                  step="1"
                  value={calcSolarKW}
                  onChange={(e) => setCalcSolarKW(Number(e.target.value))}
                  style={{ width: '100%', accentColor: 'var(--primary)' }}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  <span>0 kW (None)</span>
                  <span>15 kW (Neighborhood Co-op)</span>
                  <span>30 kW (Commercial Array)</span>
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontWeight: 600, fontSize: '0.9rem' }}>
                  <span>Days per Week Plant-Rich / Regenerative Diet:</span>
                  <span style={{ color: 'var(--accent-teal)', fontWeight: 800 }}>{calcDietDays} days / wk</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="7" 
                  step="1"
                  value={calcDietDays}
                  onChange={(e) => setCalcDietDays(Number(e.target.value))}
                  style={{ width: '100%', accentColor: 'var(--accent-teal)' }}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  <span>0 days</span>
                  <span>3-4 flexitarian</span>
                  <span>7 days 100% plant-powered</span>
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontWeight: 600, fontSize: '0.9rem' }}>
                  <span>Public Transit or EV Miles replacing Gas Driving:</span>
                  <span style={{ color: 'var(--accent-blue)', fontWeight: 800 }}>{calcTransitMiles} miles / wk</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="200" 
                  step="5"
                  value={calcTransitMiles}
                  onChange={(e) => setCalcTransitMiles(Number(e.target.value))}
                  style={{ width: '100%', accentColor: 'var(--accent-blue)' }}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  <span>0 miles</span>
                  <span>100 miles</span>
                  <span>200 miles / wk</span>
                </div>
              </div>
            </div>

            {/* Calculated Output Card */}
            <div style={{
              backgroundColor: 'var(--bg-secondary)',
              border: '2px solid var(--border-accent)',
              borderRadius: 'var(--radius-xl)',
              padding: '2.5rem',
              textAlign: 'center',
              boxShadow: 'var(--shadow-md)'
            }}>
              <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Estimated Avoided Emissions
              </div>
              <div style={{
                fontSize: '3.5rem',
                fontWeight: 900,
                color: 'var(--primary)',
                fontFamily: 'var(--font-heading)',
                lineHeight: 1.1,
                margin: '0.5rem 0'
              }}>
                {estimatedAnnualCO2Tons}
                <span style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--text-secondary)', marginLeft: '0.5rem' }}>
                  t CO2e / yr
                </span>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
                Equivalent to the annual carbon sequestered by <strong>{treesEquivalent} mature pine trees</strong> or taking <strong>{(parseFloat(estimatedAnnualCO2Tons) / 4.6).toFixed(1)} passenger cars</strong> off the road permanently!
              </p>

              <button 
                onClick={() => setActivePage('calculator')}
                className="btn btn-primary"
                style={{ width: '100%' }}
              >
                Launch Advanced Full Multiplier Tool &rarr;
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Community Climate Action Pledge Widget */}
      <section style={{
        backgroundColor: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border-subtle)',
        padding: '4rem 1.5rem'
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <Heart size={36} color="var(--primary)" style={{ marginBottom: '1rem' }} />
          <h2 style={{ fontSize: '2.2rem', marginBottom: '0.75rem' }}>
            The Global Green Citizen Pledge
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '1.05rem', lineHeight: 1.6 }}>
            Join <strong>{pledgeCount.toLocaleString()}</strong> environmental advocates who have pledged to dedicate at least 2 hours per month of skill-based volunteering toward local climate resilience.
          </p>

          {pledgeSubmitted ? (
            <div style={{
              padding: '2rem',
              backgroundColor: 'var(--primary-light)',
              borderRadius: 'var(--radius-lg)',
              border: '2px solid var(--border-accent)',
              color: 'var(--primary-dark)'
            }}>
              <CheckCircle size={32} style={{ marginBottom: '0.5rem' }} />
              <h3 style={{ fontSize: '1.35rem', marginBottom: '0.5rem' }}>
                Thank You, {pledgeName}!
              </h3>
              <p style={{ fontSize: '0.95rem', marginBottom: '1.25rem' }}>
                You are officially registered as Climate Citizen #{pledgeCount}. An official digital badge has been issued to your browser session.
              </p>
              <button 
                onClick={() => setActivePage('volunteers')}
                className="btn btn-primary btn-sm"
              >
                Complete Volunteer Profile in Registry &rarr;
              </button>
            </div>
          ) : (
            <form onSubmit={handlePledgeSubmit} style={{ display: 'flex', gap: '0.75rem', maxWidth: '520px', margin: '0 auto' }}>
              <input
                type="text"
                value={pledgeName}
                onChange={(e) => setPledgeName(e.target.value)}
                placeholder="Enter your name or handle"
                required
                className="input"
                style={{ flex: 1 }}
              />
              <button type="submit" className="btn btn-primary">
                Sign the Pledge
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
