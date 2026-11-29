import React, { useState, useMemo } from 'react';
import { 
  Compass, Search, Filter, Plus, ArrowRight, CheckCircle, 
  Sparkles, Star, Award, Layers, DollarSign, Activity, 
  TrendingUp, Check, X, BookOpen, Users, ExternalLink, 
  Shield, Cpu, Leaf, HelpCircle, ChevronRight, ChevronDown 
} from '../components/Icons';

export default function SkillsDirectoryPage({ 
  skills = [], 
  onAddSkill, 
  setActivePage 
}) {
  // Search & Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState('All');
  const [selectedSDG, setSelectedSDG] = useState('All');
  const [sortBy, setSortBy] = useState('demandScore'); // 'demandScore', 'name', 'growth'

  // Modal States
  const [selectedSkillModal, setSelectedSkillModal] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);

  // Comparison Tray State (up to 3 skills)
  const [compareList, setCompareList] = useState([]);
  const [showCompareDrawer, setShowCompareDrawer] = useState(false);

  // New Skill Form State
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillCategory, setNewSkillCategory] = useState('Renewable Energy');
  const [newSkillLevel, setNewSkillLevel] = useState('Intermediate');
  const [newSkillDesc, setNewSkillDesc] = useState('');
  const [newSkillSalary, setNewSkillSalary] = useState('$65,000 - $110,000');
  const [newSkillTools, setNewSkillTools] = useState('');
  const [newSkillCerts, setNewSkillCerts] = useState('');
  const [newSkillCarbonRating, setNewSkillCarbonRating] = useState('High');
  const [formSuccessMessage, setFormSuccessMessage] = useState(false);
  const [toastNotice, setToastNotice] = useState(null);

  const showToast = (msg) => {
    setToastNotice(msg);
    setTimeout(() => setToastNotice(null), 3500);
  };

  // Categories list derived from skills
  const categories = useMemo(() => {
    const cats = ['All', ...new Set(skills.map(s => s.category))];
    return cats;
  }, [skills]);

  // Filtered & Sorted Skills
  const filteredSkills = useMemo(() => {
    return skills.filter(skill => {
      const matchesSearch = 
        skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        skill.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (skill.keyTools && skill.keyTools.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())));

      const matchesCat = selectedCategory === 'All' || skill.category === selectedCategory;
      const matchesLevel = selectedLevel === 'All' || skill.level === selectedLevel;
      const matchesSDG = selectedSDG === 'All' || (skill.sdg && skill.sdg.includes(Number(selectedSDG)));

      return matchesSearch && matchesCat && matchesLevel && matchesSDG;
    }).sort((a, b) => {
      if (sortBy === 'demandScore') return b.demandScore - a.demandScore;
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'volunteers') return (b.volunteersCount || 0) - (a.volunteersCount || 0);
      return 0;
    });
  }, [skills, searchQuery, selectedCategory, selectedLevel, selectedSDG, sortBy]);

  // Comparison toggle handler
  const toggleCompare = (skill) => {
    if (compareList.some(s => s.id === skill.id)) {
      setCompareList(compareList.filter(s => s.id !== skill.id));
    } else {
      if (compareList.length >= 3) {
        showToast('Comparison limit reached: you can compare up to 3 skills at once.');
        return;
      }
      setCompareList([...compareList, skill]);
      setShowCompareDrawer(true);
    }
  };

  // Submission handler for new green skill
  const handleCreateSkill = (e) => {
    e.preventDefault();
    if (!newSkillName.trim() || !newSkillDesc.trim()) return;

    const toolsArr = newSkillTools.split(',').map(s => s.trim()).filter(Boolean);
    const certsArr = newSkillCerts.split(',').map(s => s.trim()).filter(Boolean);

    const createdSkill = {
      id: `skill-${Date.now()}`,
      name: newSkillName,
      category: newSkillCategory,
      level: newSkillLevel,
      description: newSkillDesc,
      avgSalary: newSkillSalary,
      demandScore: Math.floor(Math.random() * 15) + 85,
      growthRate2030: '+35% / yr',
      carbonImpactRating: newSkillCarbonRating,
      keyTools: toolsArr.length ? toolsArr : ['Standard Industry Suite'],
      certifications: certsArr.length ? certsArr : ['Community Verified Skill'],
      sdg: [13],
      volunteersCount: 1,
      projectsCount: 1
    };

    if (onAddSkill) {
      onAddSkill(createdSkill);
    }

    setFormSuccessMessage(true);
    setTimeout(() => {
      setFormSuccessMessage(false);
      setShowAddModal(false);
      setNewSkillName('');
      setNewSkillDesc('');
      setNewSkillTools('');
      setNewSkillCerts('');
    }, 1500);
  };

  return (
    <div className="page-container">
      {/* Header */}
      <div className="page-header">
        <div className="page-badge">
          <Compass size={14} />
          International Green Competency Taxonomy
        </div>
        <h1 className="page-title">Green Skills Directory</h1>
        <p className="page-subtitle">
          Explore codified clean economy competencies, demand projections, required tooling, and accredited certifications across renewable energy, circular economy, and ecological restoration.
        </p>
      </div>

      {/* In-app Toast Banner */}
      {toastNotice && (
        <div style={{
          backgroundColor: 'var(--accent-amber-light)',
          color: 'var(--accent-amber)',
          border: '1px solid var(--accent-amber)',
          borderRadius: 'var(--radius-md)',
          padding: '0.75rem 1.25rem',
          marginBottom: '1.5rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          fontSize: '0.9rem',
          fontWeight: 600,
          animation: 'pageRevealFadeUp 0.25s ease-out'
        }}>
          <CheckCircle size={18} />
          <span>{toastNotice}</span>
        </div>
      )}

      {/* Control Bar: Search & Action */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '1rem',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '2rem'
      }}>
        {/* Search Bar */}
        <div style={{ position: 'relative', flex: '1 1 340px', maxWidth: '540px' }}>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by skill name, tools (e.g. PVsyst, SimaPro), or keywords..."
            className="input"
            style={{ paddingLeft: '2.8rem', fontSize: '0.95rem' }}
          />
          <div style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>
            <Search size={18} />
          </div>
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              style={{
                position: 'absolute',
                right: '0.8rem',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: 'var(--text-muted)'
              }}
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          {compareList.length > 0 && (
            <button
              onClick={() => setShowCompareDrawer(true)}
              className="btn btn-outline"
            >
              <Layers size={16} />
              Compare Tray ({compareList.length}/3)
            </button>
          )}

          <button
            onClick={() => setShowAddModal(true)}
            className="btn btn-primary"
          >
            <Plus size={18} />
            Propose New Skill
          </button>
        </div>
      </div>

      {/* Multi-Dimensional Filter Controls */}
      <div className="card" style={{ padding: '1.25rem', marginBottom: '2.5rem' }}>
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '1rem',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid var(--border-subtle)',
          paddingBottom: '1rem',
          marginBottom: '1rem'
        }}>
          {/* Category Tabs */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  padding: '0.35rem 0.8rem',
                  borderRadius: 'var(--radius-full)',
                  border: '1px solid',
                  borderColor: selectedCategory === cat ? 'var(--primary)' : 'var(--border-subtle)',
                  backgroundColor: selectedCategory === cat ? 'var(--primary-light)' : 'transparent',
                  color: selectedCategory === cat ? 'var(--primary-hover)' : 'var(--text-secondary)',
                  fontWeight: selectedCategory === cat ? 700 : 500,
                  fontSize: '0.825rem',
                  cursor: 'pointer',
                  transition: 'all var(--transition-fast)'
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Quick Result Counter */}
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>
            Showing <strong>{filteredSkills.length}</strong> of {skills.length} skills
          </div>
        </div>

        {/* Secondary Filters: Level, SDG, Sort */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.825rem', color: 'var(--text-muted)', fontWeight: 600 }}>Proficiency:</span>
            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="select"
              style={{ padding: '0.35rem 0.75rem', fontSize: '0.825rem', width: 'auto' }}
            >
              <option value="All">All Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
              <option value="Master">Master</option>
            </select>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.825rem', color: 'var(--text-muted)', fontWeight: 600 }}>SDG Target:</span>
            <select
              value={selectedSDG}
              onChange={(e) => setSelectedSDG(e.target.value)}
              className="select"
              style={{ padding: '0.35rem 0.75rem', fontSize: '0.825rem', width: 'auto' }}
            >
              <option value="All">All SDGs</option>
              <option value="7">SDG 7 - Clean Energy</option>
              <option value="11">SDG 11 - Sustainable Cities</option>
              <option value="12">SDG 12 - Responsible Consumption</option>
              <option value="13">SDG 13 - Climate Action</option>
              <option value="14">SDG 14 - Life Below Water</option>
              <option value="15">SDG 15 - Life on Land</option>
            </select>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginLeft: 'auto' }}>
            <span style={{ fontSize: '0.825rem', color: 'var(--text-muted)', fontWeight: 600 }}>Sort By:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="select"
              style={{ padding: '0.35rem 0.75rem', fontSize: '0.825rem', width: 'auto' }}
            >
              <option value="demandScore">Demand Index (Highest)</option>
              <option value="name">Alphabetical (A - Z)</option>
              <option value="volunteers">Most Volunteers</option>
            </select>
          </div>
        </div>
      </div>

      {/* Skills Grid */}
      {filteredSkills.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
          <HelpCircle size={48} color="var(--text-muted)" style={{ marginBottom: '1rem' }} />
          <h3>No matching green skills found</h3>
          <p style={{ color: 'var(--text-muted)', maxWidth: '480px', margin: '0.5rem auto 1.5rem auto' }}>
            Try clearing your search query or reset filters to view all taxonomy items.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
              setSelectedLevel('All');
              setSelectedSDG('All');
            }}
            className="btn btn-secondary btn-sm"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid-3">
          {filteredSkills.map((skill) => {
            const isCompared = compareList.some(s => s.id === skill.id);
            return (
              <div
                key={skill.id}
                className="card card-interactive"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  position: 'relative',
                  borderTop: isCompared ? '4px solid var(--primary)' : '1px solid var(--border-subtle)'
                }}
              >
                <div>
                  {/* Top Meta Header */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                    <span className="badge badge-green" style={{ fontSize: '0.7rem' }}>
                      {skill.category}
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <span style={{
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        padding: '0.15rem 0.45rem',
                        borderRadius: '4px',
                        backgroundColor: 'var(--bg-tertiary)',
                        color: 'var(--text-secondary)'
                      }}>
                        {skill.level}
                      </span>
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 
                    onClick={() => setSelectedSkillModal(skill)}
                    style={{
                      fontSize: '1.25rem',
                      lineHeight: 1.3,
                      marginBottom: '0.75rem',
                      cursor: 'pointer'
                    }}
                    onMouseEnter={(e) => e.target.style.color = 'var(--primary)'}
                    onMouseLeave={(e) => e.target.style.color = 'var(--text-primary)'}
                  >
                    {skill.name}
                  </h3>

                  <p style={{
                    fontSize: '0.875rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.5,
                    marginBottom: '1.25rem'
                  }}>
                    {skill.description}
                  </p>

                  {/* Key Tools Badges */}
                  <div style={{ marginBottom: '1.25rem' }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '0.35rem', textTransform: 'uppercase' }}>
                      Core Software / Tools:
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                      {skill.keyTools && skill.keyTools.slice(0, 3).map((tool, idx) => (
                        <span
                          key={idx}
                          style={{
                            fontSize: '0.725rem',
                            padding: '0.2rem 0.5rem',
                            backgroundColor: 'var(--bg-tertiary)',
                            borderRadius: '4px',
                            color: 'var(--text-secondary)'
                          }}
                        >
                          {tool}
                        </span>
                      ))}
                      {skill.keyTools && skill.keyTools.length > 3 && (
                        <span style={{ fontSize: '0.725rem', color: 'var(--text-muted)', alignSelf: 'center' }}>
                          +{skill.keyTools.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Bottom Card Controls & Metrics */}
                <div>
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, 1fr)',
                    gap: '0.5rem',
                    borderTop: '1px solid var(--border-subtle)',
                    paddingTop: '0.75rem',
                    marginBottom: '1rem',
                    fontSize: '0.8rem'
                  }}>
                    <div>
                      <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.7rem' }}>Avg Comp Range:</span>
                      <strong style={{ color: 'var(--text-primary)' }}>{skill.avgSalary}</strong>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.7rem' }}>Demand Score:</span>
                      <strong style={{ color: 'var(--accent-amber)' }}>{skill.demandScore}/100</strong>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                      onClick={() => setSelectedSkillModal(skill)}
                      className="btn btn-secondary btn-sm"
                      style={{ flex: 1 }}
                    >
                      Deep Dive
                    </button>
                    <button
                      onClick={() => toggleCompare(skill)}
                      className="btn btn-outline btn-sm"
                      style={{
                        backgroundColor: isCompared ? 'var(--primary-light)' : 'transparent',
                        borderColor: isCompared ? 'var(--primary)' : 'var(--border-medium)',
                        color: isCompared ? 'var(--primary-hover)' : 'var(--text-secondary)'
                      }}
                      title="Add to comparison tray"
                    >
                      {isCompared ? <Check size={14} /> : <Layers size={14} />}
                      {isCompared ? 'Added' : 'Compare'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Skill Detail Deep Dive Modal */}
      {selectedSkillModal && (
        <div className="modal-overlay" onClick={() => setSelectedSkillModal(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '720px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem' }}>
              <div>
                <span className="badge badge-green" style={{ marginBottom: '0.5rem' }}>
                  {selectedSkillModal.category}
                </span>
                <h2 style={{ fontSize: '1.75rem', lineHeight: 1.25 }}>
                  {selectedSkillModal.name}
                </h2>
              </div>
              <button
                onClick={() => setSelectedSkillModal(null)}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'var(--text-muted)'
                }}
              >
                <X size={22} />
              </button>
            </div>

            <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1.75rem' }}>
              {selectedSkillModal.description}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1.75rem' }}>
              <div style={{ padding: '1rem', backgroundColor: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', display: 'block', fontWeight: 700 }}>
                  Carbon Impact Rating
                </span>
                <strong style={{ fontSize: '1.1rem', color: 'var(--primary)' }}>
                  {selectedSkillModal.carbonImpactRating || 'Direct Emissions Reduction'}
                </strong>
              </div>

              <div style={{ padding: '1rem', backgroundColor: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', display: 'block', fontWeight: 700 }}>
                  2030 Growth Outlook
                </span>
                <strong style={{ fontSize: '1.1rem', color: 'var(--accent-teal)' }}>
                  {selectedSkillModal.growthRate2030 || '+30% CAGR'}
                </strong>
              </div>

              <div style={{ padding: '1rem', backgroundColor: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', display: 'block', fontWeight: 700 }}>
                  Compensation Benchmark
                </span>
                <strong style={{ fontSize: '1.1rem', color: 'var(--accent-amber)' }}>
                  {selectedSkillModal.avgSalary}
                </strong>
              </div>
            </div>

            {/* Core Tools Section */}
            <div style={{ marginBottom: '1.5rem' }}>
              <h4 style={{ fontSize: '1rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Cpu size={16} color="var(--primary)" />
                Core Software, Hardware & Code Standards
              </h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {selectedSkillModal.keyTools && selectedSkillModal.keyTools.map((tool, idx) => (
                  <span
                    key={idx}
                    style={{
                      padding: '0.35rem 0.75rem',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'var(--bg-tertiary)',
                      border: '1px solid var(--border-subtle)',
                      fontSize: '0.85rem',
                      fontWeight: 500
                    }}
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Accreditations Section */}
            <div style={{ marginBottom: '2rem' }}>
              <h4 style={{ fontSize: '1rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Award size={16} color="var(--accent-amber)" />
                Recommended Industry Certifications
              </h4>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {selectedSkillModal.certifications && selectedSkillModal.certifications.map((cert, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
                    <CheckCircle size={16} color="var(--primary)" />
                    <span>{cert}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', borderTop: '1px solid var(--border-subtle)', paddingTop: '1.25rem' }}>
              <button
                onClick={() => {
                  setSelectedSkillModal(null);
                  setActivePage('volunteers');
                }}
                className="btn btn-primary"
                style={{ flex: 1 }}
              >
                <Users size={16} />
                Find Volunteers with This Skill
              </button>
              <button
                onClick={() => {
                  setSelectedSkillModal(null);
                  setActivePage('careers');
                }}
                className="btn btn-secondary"
                style={{ flex: 1 }}
              >
                <TrendingUp size={16} />
                View Career Transition Roadmap
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Comparison Drawer Modal */}
      {showCompareDrawer && compareList.length > 0 && (
        <div className="modal-overlay" onClick={() => setShowCompareDrawer(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '960px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Layers size={22} color="var(--primary)" />
                <h2 style={{ fontSize: '1.5rem' }}>Side-by-Side Skill Comparison</h2>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button
                  onClick={() => setCompareList([])}
                  className="btn btn-outline btn-sm"
                >
                  Clear All
                </button>
                <button
                  onClick={() => setShowCompareDrawer(false)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: `repeat(${compareList.length}, 1fr)`,
              gap: '1.25rem',
              overflowX: 'auto'
            }}>
              {compareList.map((item) => (
                <div key={item.id} className="card" style={{ padding: '1.25rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span className="badge badge-green" style={{ fontSize: '0.65rem' }}>{item.category}</span>
                    <button
                      onClick={() => toggleCompare(item)}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
                      title="Remove from comparison"
                    >
                      <X size={14} />
                    </button>
                  </div>
                  <h4 style={{ fontSize: '1.1rem', marginBottom: '0.75rem', lineHeight: 1.3 }}>
                    {item.name}
                  </h4>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.825rem' }}>
                    <div>
                      <span style={{ color: 'var(--text-muted)', display: 'block' }}>Salary Range:</span>
                      <strong>{item.avgSalary}</strong>
                    </div>
                    <div>
                      <span style={{ color: 'var(--text-muted)', display: 'block' }}>Demand Index:</span>
                      <strong style={{ color: 'var(--accent-amber)' }}>{item.demandScore} / 100</strong>
                    </div>
                    <div>
                      <span style={{ color: 'var(--text-muted)', display: 'block' }}>Proficiency Tier:</span>
                      <span>{item.level}</span>
                    </div>
                    <div>
                      <span style={{ color: 'var(--text-muted)', display: 'block' }}>Carbon Impact:</span>
                      <span style={{ color: 'var(--primary)', fontWeight: 600 }}>{item.carbonImpactRating}</span>
                    </div>
                    <div>
                      <span style={{ color: 'var(--text-muted)', display: 'block' }}>Tools:</span>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem', marginTop: '0.2rem' }}>
                        {item.keyTools && item.keyTools.slice(0, 3).map((t, i) => (
                          <span key={i} style={{ padding: '0.15rem 0.4rem', backgroundColor: 'var(--bg-tertiary)', borderRadius: '3px', fontSize: '0.7rem' }}>
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Propose New Skill Community Modal */}
      {showAddModal && (
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Plus size={22} color="var(--primary)" />
                <h2 style={{ fontSize: '1.5rem' }}>Propose Emerging Green Skill</h2>
              </div>
              <button
                onClick={() => setShowAddModal(false)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
              >
                <X size={20} />
              </button>
            </div>

            {formSuccessMessage ? (
              <div style={{
                padding: '2rem',
                backgroundColor: 'var(--primary-light)',
                borderRadius: 'var(--radius-lg)',
                color: 'var(--primary-dark)',
                textAlign: 'center'
              }}>
                <CheckCircle size={36} style={{ marginBottom: '0.5rem' }} />
                <h3>Skill Successfully Added to Registry!</h3>
                <p style={{ fontSize: '0.9rem' }}>It is now searchable and open for volunteer registration.</p>
              </div>
            ) : (
              <form onSubmit={handleCreateSkill} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Skill Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={newSkillName}
                    onChange={(e) => setNewSkillName(e.target.value)}
                    placeholder="e.g. Green Hydrogen Electrolyzer Commissioning"
                    className="input"
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                      Category
                    </label>
                    <select
                      value={newSkillCategory}
                      onChange={(e) => setNewSkillCategory(e.target.value)}
                      className="select"
                    >
                      <option value="Renewable Energy">Renewable Energy</option>
                      <option value="Carbon Tech & ESG">Carbon Tech & ESG</option>
                      <option value="Sustainable Agriculture">Sustainable Agriculture</option>
                      <option value="Circular Economy">Circular Economy</option>
                      <option value="Green Architecture">Green Architecture</option>
                      <option value="Water Conservation">Water Conservation</option>
                      <option value="Clean Transportation">Clean Transportation</option>
                      <option value="Policy & Governance">Policy & Governance</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                      Difficulty Level
                    </label>
                    <select
                      value={newSkillLevel}
                      onChange={(e) => setNewSkillLevel(e.target.value)}
                      className="select"
                    >
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Advanced">Advanced</option>
                      <option value="Master">Master</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Description & Competency Scope *
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={newSkillDesc}
                    onChange={(e) => setNewSkillDesc(e.target.value)}
                    placeholder="Describe what a specialist in this skill does and how it impacts emissions or ecosystems..."
                    className="textarea"
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                      Key Tools (comma separated)
                    </label>
                    <input
                      type="text"
                      value={newSkillTools}
                      onChange={(e) => setNewSkillTools(e.target.value)}
                      placeholder="e.g. Aspen Plus, SolidWorks, SCADA"
                      className="input"
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                      Key Certifications (comma separated)
                    </label>
                    <input
                      type="text"
                      value={newSkillCerts}
                      onChange={(e) => setNewSkillCerts(e.target.value)}
                      placeholder="e.g. Certified Hydrogen Safety Tech"
                      className="input"
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '0.5rem' }}>
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="btn btn-secondary"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Publish Skill to Registry
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
