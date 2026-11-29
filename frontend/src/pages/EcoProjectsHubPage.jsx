import React, { useState, useMemo } from 'react';
import { 
  Activity, Search, Filter, Plus, ArrowRight, CheckCircle, 
  MapPin, Clock, Users, DollarSign, Target, Globe, 
  Check, X, Sparkles, MessageSquare, Send, ChevronRight, 
  Shield, ThumbsUp, Heart, Award, FileText 
} from '../components/Icons';

export default function EcoProjectsHubPage({ 
  projects = [], 
  onAddProject, 
  skills = [],
  setActivePage 
}) {
  // Filters & Search
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStage, setSelectedStage] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Modal States
  const [selectedProjectModal, setSelectedProjectModal] = useState(null);
  const [showLaunchModal, setShowLaunchModal] = useState(false);
  const [joinModalProject, setJoinModalProject] = useState(null);

  // Join Project Form
  const [joinRole, setJoinRole] = useState('');
  const [joinHours, setJoinHours] = useState('5');
  const [joinNote, setJoinNote] = useState('');
  const [joinSuccess, setJoinSuccess] = useState(false);

  // Launch Project Form
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('Clean Energy');
  const [newLocation, setNewLocation] = useState('');
  const [newFundingGoal, setNewFundingGoal] = useState('35000');
  const [newVolunteersNeeded, setNewVolunteersNeeded] = useState('15');
  const [newEstimatedCO2, setNewEstimatedCO2] = useState('250');
  const [newDesc, setNewDesc] = useState('');
  const [newRoles, setNewRoles] = useState('');
  const [milestonesList, setMilestonesList] = useState([
    { name: 'Feasibility Study & Site Audit', completed: true },
    { name: 'Equipment Procurement', completed: false }
  ]);
  const [newMilestoneInput, setNewMilestoneInput] = useState('');
  const [launchSuccess, setLaunchSuccess] = useState(false);

  // Local upvotes/cheers tracker
  const [projectCheers, setProjectCheers] = useState({});

  // Filter projects
  const filteredProjects = useMemo(() => {
    return projects.filter(p => {
      const q = searchQuery.toLowerCase();
      const matchesSearch = 
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        (p.rolesNeeded && p.rolesNeeded.some(r => r.toLowerCase().includes(q)));

      const matchesStage = selectedStage === 'All' || p.stage === selectedStage;
      const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;

      return matchesSearch && matchesStage && matchesCategory;
    });
  }, [projects, searchQuery, selectedStage, selectedCategory]);

  const handleCheer = (projId) => {
    setProjectCheers(prev => ({
      ...prev,
      [projId]: (prev[projId] || 0) + 1
    }));
  };

  const handleAddMilestone = () => {
    if (newMilestoneInput.trim()) {
      setMilestonesList([...milestonesList, { name: newMilestoneInput.trim(), completed: false }]);
      setNewMilestoneInput('');
    }
  };

  const handleRemoveMilestone = (idx) => {
    setMilestonesList(milestonesList.filter((_, i) => i !== idx));
  };

  const handleJoinSubmit = (e) => {
    e.preventDefault();
    if (!joinRole.trim()) return;
    setJoinSuccess(true);
    setTimeout(() => {
      setJoinSuccess(false);
      setJoinModalProject(null);
      setJoinRole('');
      setJoinNote('');
    }, 1800);
  };

  const handleLaunchSubmit = (e) => {
    e.preventDefault();
    if (!newTitle.trim() || !newDesc.trim()) return;

    const rolesArr = newRoles.split(',').map(r => r.trim()).filter(Boolean);

    const createdProject = {
      id: `proj-${Date.now()}`,
      title: newTitle,
      category: newCategory,
      stage: 'Seeking Volunteers',
      location: newLocation || 'Global Remote',
      sdg: [7, 13],
      fundingProgress: 15,
      fundingGoal: Number(newFundingGoal) || 25000,
      volunteersRegistered: 1,
      volunteersNeeded: Number(newVolunteersNeeded) || 10,
      estimatedCO2MitigationTons: Number(newEstimatedCO2) || 150,
      description: newDesc,
      rolesNeeded: rolesArr.length ? rolesArr : ['General Volunteer', 'Field Coordinator'],
      milestones: milestonesList.length ? milestonesList : [{ name: 'Project Launch', completed: true }]
    };

    if (onAddProject) {
      onAddProject(createdProject);
    }

    setLaunchSuccess(true);
    setTimeout(() => {
      setLaunchSuccess(false);
      setShowLaunchModal(false);
      setNewTitle('');
      setNewDesc('');
      setNewLocation('');
      setNewRoles('');
    }, 1600);
  };

  return (
    <div className="page-container">
      {/* Header */}
      <div className="page-header">
        <div className="page-badge">
          <Activity size={14} />
          Collaborative Climate Action Hub
        </div>
        <h1 className="page-title">Community Eco Projects</h1>
        <p className="page-subtitle">
          Join high-leverage environmental missions: from urban tree canopies and off-grid microgrids to open-source marine cleanup drones and regenerative biochar kilns.
        </p>
      </div>

      {/* Aggregate Projects Dashboard Bar */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '1rem',
        marginBottom: '2rem'
      }}>
        <div className="card" style={{ padding: '1.25rem' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
            Total Initiatives
          </span>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--primary)', fontFamily: 'var(--font-heading)' }}>
            {projects.length} Active Hubs
          </div>
        </div>

        <div className="card" style={{ padding: '1.25rem' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
            Volunteers Mobilized
          </span>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--accent-teal)', fontFamily: 'var(--font-heading)' }}>
            {projects.reduce((acc, p) => acc + (p.volunteersRegistered || 0), 0)} Enrolled
          </div>
        </div>

        <div className="card" style={{ padding: '1.25rem' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
            Forecasted CO2e Averted
          </span>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--accent-amber)', fontFamily: 'var(--font-heading)' }}>
            {projects.reduce((acc, p) => acc + (p.estimatedCO2MitigationTons || 0), 0).toLocaleString()} Tonnes / yr
          </div>
        </div>

        <div className="card" style={{ padding: '1.25rem' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
            Grassroots Funding
          </span>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--accent-blue)', fontFamily: 'var(--font-heading)' }}>
            ${projects.reduce((acc, p) => acc + (p.fundingGoal || 0), 0).toLocaleString()} Pool
          </div>
        </div>
      </div>

      {/* Control Bar: Search & Launch Trigger */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '1rem',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '2rem'
      }}>
        {/* Search Input */}
        <div style={{ position: 'relative', flex: '1 1 360px', maxWidth: '540px' }}>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects by title, location, or roles (e.g. Solar, Oaxaca, GIS)..."
            className="input"
            style={{ paddingLeft: '2.8rem', fontSize: '0.95rem' }}
          />
          <div style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>
            <Search size={18} />
          </div>
        </div>

        <button
          onClick={() => setShowLaunchModal(true)}
          className="btn btn-primary"
        >
          <Plus size={18} />
          Propose / Launch Eco Project
        </button>
      </div>

      {/* Filter Tabs: Stage & Category */}
      <div className="card" style={{ padding: '1.25rem', marginBottom: '2.5rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>Project Stage:</span>
            <select
              value={selectedStage}
              onChange={(e) => setSelectedStage(e.target.value)}
              className="select"
              style={{ padding: '0.35rem 0.75rem', fontSize: '0.85rem', width: 'auto' }}
            >
              <option value="All">All Stages</option>
              <option value="Seeking Volunteers">Seeking Volunteers</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed & Audited">Completed & Audited</option>
            </select>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>Domain:</span>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="select"
              style={{ padding: '0.35rem 0.75rem', fontSize: '0.85rem', width: 'auto' }}
            >
              <option value="All">All Domains</option>
              <option value="Clean Energy">Clean Energy</option>
              <option value="Urban Ecology">Urban Ecology</option>
              <option value="Ocean Protection">Ocean Protection</option>
              <option value="Sustainable Agriculture">Sustainable Agriculture</option>
              <option value="Circular Economy">Circular Economy</option>
            </select>
          </div>

          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginLeft: 'auto' }}>
            Showing <strong>{filteredProjects.length}</strong> project hubs
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      {filteredProjects.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
          <Activity size={48} color="var(--text-muted)" style={{ marginBottom: '1rem' }} />
          <h3>No matching eco-projects found</h3>
          <p style={{ color: 'var(--text-muted)', maxWidth: '460px', margin: '0.5rem auto 1.5rem auto' }}>
            Try adjusting your search criteria or explore other project stages.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedStage('All');
              setSelectedCategory('All');
            }}
            className="btn btn-secondary btn-sm"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid-2">
          {filteredProjects.map((proj) => {
            const cheersCount = (projectCheers[proj.id] || 0) + 18;
            const progressPct = proj.fundingProgress || 50;

            return (
              <div
                key={proj.id}
                className="card card-interactive"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  padding: '1.75rem'
                }}
              >
                <div>
                  {/* Top Category & Stage Row */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                    <span className="badge badge-green">{proj.category}</span>
                    <span style={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      padding: '0.2rem 0.6rem',
                      borderRadius: 'var(--radius-full)',
                      backgroundColor: proj.stage === 'Seeking Volunteers' ? 'var(--primary-light)' : 'var(--bg-tertiary)',
                      color: proj.stage === 'Seeking Volunteers' ? 'var(--primary-hover)' : 'var(--text-secondary)'
                    }}>
                      {proj.stage}
                    </span>
                  </div>

                  {/* Title & Location */}
                  <h3 
                    onClick={() => setSelectedProjectModal(proj)}
                    style={{ fontSize: '1.35rem', lineHeight: 1.3, marginBottom: '0.4rem', cursor: 'pointer' }}
                    onMouseEnter={(e) => e.target.style.color = 'var(--primary)'}
                    onMouseLeave={(e) => e.target.style.color = 'var(--text-primary)'}
                  >
                    {proj.title}
                  </h3>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.825rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                    <MapPin size={14} />
                    <span>{proj.location}</span>
                  </div>

                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.55, marginBottom: '1.25rem' }}>
                    {proj.description}
                  </p>

                  {/* Funding & Volunteer Progress Bar */}
                  <div style={{ marginBottom: '1.25rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.35rem' }}>
                      <span style={{ color: 'var(--text-muted)' }}>
                        Crowd Funding: <strong>{progressPct}%</strong> of ${proj.fundingGoal?.toLocaleString()}
                      </span>
                      <span style={{ color: 'var(--primary)', fontWeight: 700 }}>
                        {proj.volunteersRegistered}/{proj.volunteersNeeded} Volunteers
                      </span>
                    </div>
                    <div style={{ height: '7px', backgroundColor: 'var(--bg-tertiary)', borderRadius: '4px', overflow: 'hidden' }}>
                      <div style={{
                        height: '100%',
                        width: `${Math.min(progressPct, 100)}%`,
                        backgroundColor: 'var(--primary)',
                        borderRadius: '4px',
                        transition: 'width 0.5s ease'
                      }} />
                    </div>
                  </div>

                  {/* Roles Needed Badges */}
                  {proj.rolesNeeded && proj.rolesNeeded.length > 0 && (
                    <div style={{ marginBottom: '1.25rem' }}>
                      <div style={{ fontSize: '0.725rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                        Volunteer Roles Needed:
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                        {proj.rolesNeeded.map((role, idx) => (
                          <span
                            key={idx}
                            style={{
                              fontSize: '0.75rem',
                              padding: '0.2rem 0.5rem',
                              backgroundColor: 'var(--bg-secondary)',
                              border: '1px solid var(--border-subtle)',
                              borderRadius: '4px',
                              color: 'var(--text-secondary)'
                            }}
                          >
                            {role}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Bottom Row: Actions */}
                <div>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    borderTop: '1px solid var(--border-subtle)',
                    paddingTop: '0.75rem',
                    marginBottom: '1rem',
                    fontSize: '0.8rem'
                  }}>
                    <span style={{ color: 'var(--primary)', fontWeight: 700 }}>
                      ⚡ Est. {proj.estimatedCO2MitigationTons} t CO2e / yr avoided
                    </span>
                    <button
                      onClick={() => handleCheer(proj.id)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--text-muted)',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.3rem',
                        fontSize: '0.8rem'
                      }}
                      title="Cheer on this project"
                    >
                      <Heart size={14} color="#e11d48" />
                      <span>{cheersCount}</span>
                    </button>
                  </div>

                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                      onClick={() => setSelectedProjectModal(proj)}
                      className="btn btn-secondary btn-sm"
                      style={{ flex: 1 }}
                    >
                      View Details
                    </button>
                    <button
                      onClick={() => {
                        setJoinModalProject(proj);
                        setJoinRole(proj.rolesNeeded?.[0] || 'General Contributor');
                      }}
                      className="btn btn-primary btn-sm"
                      style={{ flex: 1 }}
                    >
                      Join Project
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Project Detail Modal */}
      {selectedProjectModal && (
        <div className="modal-overlay" onClick={() => setSelectedProjectModal(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '720px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem' }}>
              <div>
                <span className="badge badge-green" style={{ marginBottom: '0.4rem' }}>
                  {selectedProjectModal.category}
                </span>
                <h2 style={{ fontSize: '1.75rem', lineHeight: 1.25 }}>
                  {selectedProjectModal.title}
                </h2>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
                  <MapPin size={14} />
                  <span>{selectedProjectModal.location}</span>
                </div>
              </div>
              <button
                onClick={() => setSelectedProjectModal(null)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
              >
                <X size={20} />
              </button>
            </div>

            <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
              {selectedProjectModal.description}
            </p>

            {/* Milestones Timeline */}
            <div style={{ marginBottom: '1.75rem' }}>
              <h4 style={{ fontSize: '1rem', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <CheckCircle size={16} color="var(--primary)" />
                Project Execution Milestones
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {selectedProjectModal.milestones && selectedProjectModal.milestones.map((m, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem',
                      padding: '0.65rem 0.85rem',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: m.completed ? 'var(--primary-light)' : 'var(--bg-tertiary)',
                      color: m.completed ? 'var(--primary-dark)' : 'var(--text-primary)',
                      fontSize: '0.875rem'
                    }}
                  >
                    {m.completed ? (
                      <CheckCircle size={16} color="var(--primary)" />
                    ) : (
                      <Clock size={16} color="var(--text-muted)" />
                    )}
                    <span style={{ fontWeight: m.completed ? 600 : 400 }}>{m.name}</span>
                    <span style={{ marginLeft: 'auto', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {m.completed ? 'Completed' : 'Pending Milestone'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Bar */}
            <div style={{ display: 'flex', gap: '0.75rem', borderTop: '1px solid var(--border-subtle)', paddingTop: '1.25rem' }}>
              <button
                onClick={() => {
                  const p = selectedProjectModal;
                  setSelectedProjectModal(null);
                  setJoinModalProject(p);
                  setJoinRole(p.rolesNeeded?.[0] || 'General Volunteer');
                }}
                className="btn btn-primary"
                style={{ flex: 1 }}
              >
                Apply for Volunteer Role
              </button>
              <button
                onClick={() => {
                  setSelectedProjectModal(null);
                  setActivePage('volunteers');
                }}
                className="btn btn-secondary"
                style={{ flex: 1 }}
              >
                Browse Matching Specialists
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Join Project Application Modal */}
      {joinModalProject && (
        <div className="modal-overlay" onClick={() => setJoinModalProject(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <div>
                <span className="badge badge-green" style={{ marginBottom: '0.2rem' }}>Volunteer Application</span>
                <h2 style={{ fontSize: '1.35rem' }}>Join "{joinModalProject.title}"</h2>
              </div>
              <button
                onClick={() => setJoinModalProject(null)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
              >
                <X size={20} />
              </button>
            </div>

            {joinSuccess ? (
              <div style={{
                padding: '2rem',
                backgroundColor: 'var(--primary-light)',
                borderRadius: 'var(--radius-lg)',
                color: 'var(--primary-dark)',
                textAlign: 'center'
              }}>
                <CheckCircle size={36} style={{ marginBottom: '0.5rem' }} />
                <h3>Application Submitted!</h3>
                <p style={{ fontSize: '0.9rem' }}>The project leads have received your volunteer request.</p>
              </div>
            ) : (
              <form onSubmit={handleJoinSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Target Volunteer Role *
                  </label>
                  <input
                    type="text"
                    required
                    value={joinRole}
                    onChange={(e) => setJoinRole(e.target.value)}
                    placeholder="e.g. Solar Field Hand or Data Analyst"
                    className="input"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Available Hours per Week
                  </label>
                  <select
                    value={joinHours}
                    onChange={(e) => setJoinHours(e.target.value)}
                    className="select"
                  >
                    <option value="2">2 - 4 hours / week</option>
                    <option value="5">5 - 8 hours / week</option>
                    <option value="10">10 - 15 hours / week</option>
                    <option value="20">20+ hours (Substantial Commitment)</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Why do you want to contribute to this mission? *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={joinNote}
                    onChange={(e) => setJoinNote(e.target.value)}
                    placeholder="Briefly state your relevant experience and what you hope to achieve..."
                    className="textarea"
                  />
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '0.5rem' }}>
                  <button
                    type="button"
                    onClick={() => setJoinModalProject(null)}
                    className="btn btn-secondary"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Submit Volunteer Application
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Launch New Eco Project Modal */}
      {showLaunchModal && (
        <div className="modal-overlay" onClick={() => setShowLaunchModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '680px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Plus size={22} color="var(--primary)" />
                <h2 style={{ fontSize: '1.5rem' }}>Launch New Eco Project</h2>
              </div>
              <button
                onClick={() => setShowLaunchModal(false)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
              >
                <X size={20} />
              </button>
            </div>

            {launchSuccess ? (
              <div style={{
                padding: '2rem',
                backgroundColor: 'var(--primary-light)',
                borderRadius: 'var(--radius-lg)',
                color: 'var(--primary-dark)',
                textAlign: 'center'
              }}>
                <CheckCircle size={36} style={{ marginBottom: '0.5rem' }} />
                <h3>Project Published Successfully!</h3>
                <p style={{ fontSize: '0.9rem' }}>Your climate initiative is now live on the global action board.</p>
              </div>
            ) : (
              <form onSubmit={handleLaunchSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Project Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="e.g. Mangrove Micro-Forest Nursery & Tidal Restoration"
                    className="input"
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                      Domain Category
                    </label>
                    <select
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value)}
                      className="select"
                    >
                      <option value="Clean Energy">Clean Energy</option>
                      <option value="Urban Ecology">Urban Ecology</option>
                      <option value="Ocean Protection">Ocean Protection</option>
                      <option value="Sustainable Agriculture">Sustainable Agriculture</option>
                      <option value="Circular Economy">Circular Economy</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                      Location (City, Country or Remote)
                    </label>
                    <input
                      type="text"
                      value={newLocation}
                      onChange={(e) => setNewLocation(e.target.value)}
                      placeholder="e.g. Jakarta, Indonesia"
                      className="input"
                    />
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Project Mission & Impact Goals *
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={newDesc}
                    onChange={(e) => setNewDesc(e.target.value)}
                    placeholder="Describe what ecological or community problem you are solving, methodology, and timeline..."
                    className="textarea"
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                      Funding Goal ($)
                    </label>
                    <input
                      type="number"
                      value={newFundingGoal}
                      onChange={(e) => setNewFundingGoal(e.target.value)}
                      className="input"
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                      Volunteers Needed
                    </label>
                    <input
                      type="number"
                      value={newVolunteersNeeded}
                      onChange={(e) => setNewVolunteersNeeded(e.target.value)}
                      className="input"
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                      Est. CO2 Avoided (t/yr)
                    </label>
                    <input
                      type="number"
                      value={newEstimatedCO2}
                      onChange={(e) => setNewEstimatedCO2(e.target.value)}
                      className="input"
                    />
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Roles Needed (comma separated)
                  </label>
                  <input
                    type="text"
                    value={newRoles}
                    onChange={(e) => setNewRoles(e.target.value)}
                    placeholder="e.g. Marine Biologist, Drone Pilot, Community Organizer"
                    className="input"
                  />
                </div>

                {/* Milestones Planner */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Key Milestones
                  </label>
                  <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <input
                      type="text"
                      value={newMilestoneInput}
                      onChange={(e) => setNewMilestoneInput(e.target.value)}
                      placeholder="Add milestone e.g. Soil sampling completed"
                      className="input"
                    />
                    <button
                      type="button"
                      onClick={handleAddMilestone}
                      className="btn btn-secondary btn-sm"
                    >
                      Add
                    </button>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                    {milestonesList.map((m, idx) => (
                      <span
                        key={idx}
                        style={{
                          fontSize: '0.75rem',
                          padding: '0.25rem 0.5rem',
                          backgroundColor: 'var(--bg-tertiary)',
                          borderRadius: '4px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.35rem'
                        }}
                      >
                        {m.name}
                        <button
                          type="button"
                          onClick={() => handleRemoveMilestone(idx)}
                          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '0.75rem' }}>
                  <button
                    type="button"
                    onClick={() => setShowLaunchModal(false)}
                    className="btn btn-secondary"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Publish Initiative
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
