import React, { useState, useMemo } from 'react';
import { 
  Users, Search, Filter, Plus, ArrowRight, CheckCircle, 
  Star, Award, Globe, MapPin, Clock, Heart, ThumbsUp, 
  MessageSquare, Send, X, Download, Shield, Sparkles, 
  ExternalLink, Check, ChevronRight, Briefcase 
} from '../components/Icons';

export default function VolunteersRegistryPage({ 
  volunteers = [], 
  onAddVolunteer, 
  skills = [],
  setActivePage 
}) {
  // Search & Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAvailability, setSelectedAvailability] = useState('All');
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [sortBy, setSortBy] = useState('impact'); // 'impact', 'hours', 'rating', 'name'

  // Modals
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [selectedVolunteerModal, setSelectedVolunteerModal] = useState(null);
  const [messageModalVolunteer, setMessageModalVolunteer] = useState(null);

  // Collaboration message state
  const [messageSubject, setMessageSubject] = useState('');
  const [messageBody, setMessageBody] = useState('');
  const [messageSent, setMessageSent] = useState(false);

  // Local endorsements tracker (simulates real-time peer endorsements)
  const [endorsedIds, setEndorsedIds] = useState({});

  // Multi-step Registration Wizard State
  const [regStep, setRegStep] = useState(1);
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regLocation, setRegLocation] = useState('');
  const [regRemote, setRegRemote] = useState(true);
  const [regSkill, setRegSkill] = useState(skills[0]?.name || 'Solar PV System Design & Installation');
  const [regSecondarySkills, setRegSecondarySkills] = useState('');
  const [regAvailability, setRegAvailability] = useState('5-10 hrs / week');
  const [regBio, setRegBio] = useState('');
  const [regSuccess, setRegSuccess] = useState(false);

  // Filtered Volunteers list
  const filteredVolunteers = useMemo(() => {
    return volunteers.filter(v => {
      const q = searchQuery.toLowerCase();
      const matchesSearch = 
        v.name.toLowerCase().includes(q) ||
        v.skill.toLowerCase().includes(q) ||
        (v.location && v.location.toLowerCase().includes(q)) ||
        (v.bio && v.bio.toLowerCase().includes(q)) ||
        (v.secondarySkills && v.secondarySkills.some(s => s.toLowerCase().includes(q)));

      const matchesAvailability = selectedAvailability === 'All' || 
        (v.availability && v.availability.toLowerCase().includes(selectedAvailability.toLowerCase()));

      const matchesRemote = !remoteOnly || v.remote === true;

      return matchesSearch && matchesAvailability && matchesRemote;
    }).sort((a, b) => {
      if (sortBy === 'impact') return (b.co2AvoidedTons || 0) - (a.co2AvoidedTons || 0);
      if (sortBy === 'hours') return (b.hoursContributed || 0) - (a.hoursContributed || 0);
      if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return 0;
    });
  }, [volunteers, searchQuery, selectedAvailability, remoteOnly, sortBy]);

  // Handle peer endorsement
  const handleEndorse = (volId) => {
    setEndorsedIds(prev => ({
      ...prev,
      [volId]: (prev[volId] || 0) + 1
    }));
  };

  // Handle Send Message / Collaboration Request
  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!messageSubject.trim() || !messageBody.trim()) return;
    setMessageSent(true);
    setTimeout(() => {
      setMessageSent(false);
      setMessageModalVolunteer(null);
      setMessageSubject('');
      setMessageBody('');
    }, 1800);
  };

  // Handle Multi-step Volunteer Registration
  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    if (!regName.trim() || !regSkill.trim()) return;

    const secondaryArr = regSecondarySkills.split(',').map(s => s.trim()).filter(Boolean);

    const newVolunteer = {
      id: `vol-${Date.now()}`,
      name: regName,
      skill: regSkill,
      secondarySkills: secondaryArr.length ? secondaryArr : ['General Climate Action'],
      location: regLocation || 'Global Remote',
      remote: regRemote,
      hoursContributed: 0,
      impactScore: 100,
      co2AvoidedTons: 0,
      rating: 5.0,
      endorsements: 1,
      availability: regAvailability,
      badge: 'Registered Talent',
      bio: regBio || 'Passionate environmental professional registered to contribute to green community initiatives.'
    };

    if (onAddVolunteer) {
      onAddVolunteer(newVolunteer);
    }

    setRegSuccess(true);
    setTimeout(() => {
      setRegSuccess(false);
      setShowRegisterModal(false);
      setRegStep(1);
      setRegName('');
      setRegEmail('');
      setRegLocation('');
      setRegSecondarySkills('');
      setRegBio('');
    }, 1600);
  };

  // Export directory to CSV
  const handleExportCSV = () => {
    const headers = ['Name', 'Primary Skill', 'Location', 'Remote', 'Hours Contributed', 'CO2 Avoided (Tons)', 'Rating'];
    const rows = filteredVolunteers.map(v => [
      `"${v.name}"`,
      `"${v.skill}"`,
      `"${v.location || 'Remote'}"`,
      v.remote ? 'Yes' : 'No',
      v.hoursContributed || 0,
      v.co2AvoidedTons || 0,
      v.rating || 5.0
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `green-volunteers-directory-${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="page-container">
      {/* Header */}
      <div className="page-header">
        <div className="page-badge">
          <Users size={14} />
          Planetary Talent Network
        </div>
        <h1 className="page-title">Verified Green Volunteers Registry</h1>
        <p className="page-subtitle">
          Connect with certified solar engineers, carbon auditors, regenerative agroforesters, and circular product designers ready to contribute their skills to climate resilience missions.
        </p>
      </div>

      {/* Directory Summary Metrics */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1rem',
        marginBottom: '2rem'
      }}>
        <div className="card" style={{ padding: '1.25rem' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
            Active Registrants
          </span>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--primary)', fontFamily: 'var(--font-heading)' }}>
            {volunteers.length} Specialists
          </div>
        </div>

        <div className="card" style={{ padding: '1.25rem' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
            Total Volunteer Hours
          </span>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--accent-teal)', fontFamily: 'var(--font-heading)' }}>
            {volunteers.reduce((acc, curr) => acc + (curr.hoursContributed || 0), 0).toLocaleString()} hrs
          </div>
        </div>

        <div className="card" style={{ padding: '1.25rem' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
            Collective CO2e Avoided
          </span>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--accent-amber)', fontFamily: 'var(--font-heading)' }}>
            {volunteers.reduce((acc, curr) => acc + (curr.co2AvoidedTons || 0), 0).toFixed(1)} Tonnes
          </div>
        </div>

        <div className="card" style={{ padding: '1.25rem' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
            Avg Volunteer Rating
          </span>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--accent-blue)', fontFamily: 'var(--font-heading)' }}>
            4.9 / 5.0 ★
          </div>
        </div>
      </div>

      {/* Control Bar: Search, Filters & Registration Trigger */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '1rem',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '2rem'
      }}>
        {/* Search */}
        <div style={{ position: 'relative', flex: '1 1 360px', maxWidth: '540px' }}>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search volunteers by name, skill, location (e.g. Elena, Solar, Berlin)..."
            className="input"
            style={{ paddingLeft: '2.8rem', fontSize: '0.95rem' }}
          />
          <div style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>
            <Search size={18} />
          </div>
        </div>

        {/* Action Controls */}
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <button
            onClick={handleExportCSV}
            className="btn btn-secondary"
            title="Download CSV of filtered directory"
          >
            <Download size={16} />
            Export CSV
          </button>

          <button
            onClick={() => setShowRegisterModal(true)}
            className="btn btn-primary"
          >
            <Plus size={18} />
            Register as Volunteer
          </button>
        </div>
      </div>

      {/* Filter Row: Availability, Remote, Sort */}
      <div className="card" style={{ padding: '1rem 1.25rem', marginBottom: '2.5rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>Availability:</span>
            <select
              value={selectedAvailability}
              onChange={(e) => setSelectedAvailability(e.target.value)}
              className="select"
              style={{ padding: '0.35rem 0.75rem', fontSize: '0.85rem', width: 'auto' }}
            >
              <option value="All">All Capacities</option>
              <option value="5-10">5-10 hrs / week</option>
              <option value="Weekend">Weekend Fieldwork</option>
              <option value="Immediate">Immediate / Full-time</option>
              <option value="Project">Project Based</option>
            </select>
          </div>

          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', cursor: 'pointer', userSelect: 'none' }}>
            <input
              type="checkbox"
              checked={remoteOnly}
              onChange={(e) => setRemoteOnly(e.target.checked)}
              style={{ width: '16px', height: '16px', accentColor: 'var(--primary)' }}
            />
            <span>Open to Remote Global Advisory</span>
          </label>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginLeft: 'auto' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>Sort By:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="select"
              style={{ padding: '0.35rem 0.75rem', fontSize: '0.85rem', width: 'auto' }}
            >
              <option value="impact">CO2 Avoided Impact</option>
              <option value="hours">Hours Contributed</option>
              <option value="rating">Rating (Highest)</option>
              <option value="name">Alphabetical</option>
            </select>
          </div>
        </div>
      </div>

      {/* Volunteers Cards Grid */}
      {filteredVolunteers.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
          <Users size={48} color="var(--text-muted)" style={{ marginBottom: '1rem' }} />
          <h3>No matching volunteers found</h3>
          <p style={{ color: 'var(--text-muted)', maxWidth: '460px', margin: '0.5rem auto 1.5rem auto' }}>
            Try broadening your search term or switch off the remote filter.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedAvailability('All');
              setRemoteOnly(false);
            }}
            className="btn btn-secondary btn-sm"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid-2">
          {filteredVolunteers.map((vol) => {
            const extraEndorsements = endorsedIds[vol.id] || 0;
            const totalEndorsements = (vol.endorsements || 12) + extraEndorsements;

            return (
              <div
                key={vol.id}
                className="card card-interactive"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  padding: '1.75rem'
                }}
              >
                <div>
                  {/* Top Bar: Avatar, Name, Location & Badge */}
                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', marginBottom: '1rem' }}>
                    <div style={{
                      width: '52px',
                      height: '52px',
                      borderRadius: '14px',
                      background: 'linear-gradient(135deg, #0d9488, #16a34a)',
                      color: 'white',
                      fontWeight: 800,
                      fontSize: '1.25rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      boxShadow: 'var(--shadow-sm)'
                    }}>
                      {vol.name.slice(0, 2).toUpperCase()}
                    </div>

                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem', marginBottom: '0.2rem' }}>
                        <h3 
                          onClick={() => setSelectedVolunteerModal(vol)}
                          style={{ fontSize: '1.2rem', cursor: 'pointer' }}
                          onMouseEnter={(e) => e.target.style.color = 'var(--primary)'}
                          onMouseLeave={(e) => e.target.style.color = 'var(--text-primary)'}
                        >
                          {vol.name}
                        </h3>
                        {vol.badge && (
                          <span className="badge badge-green" style={{ fontSize: '0.65rem' }}>
                            <Shield size={11} />
                            {vol.badge}
                          </span>
                        )}
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                          <MapPin size={13} />
                          {vol.location || 'Remote'}
                        </span>
                        {vol.remote && (
                          <span style={{ color: 'var(--accent-teal)', fontWeight: 600 }}>• Remote Open</span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Primary Skill Box */}
                  <div style={{
                    backgroundColor: 'var(--bg-tertiary)',
                    padding: '0.75rem 1rem',
                    borderRadius: 'var(--radius-md)',
                    marginBottom: '1rem'
                  }}>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700, display: 'block' }}>
                      Primary Green Competency
                    </span>
                    <strong style={{ fontSize: '0.95rem', color: 'var(--text-primary)' }}>
                      {vol.skill}
                    </strong>
                  </div>

                  {/* Bio */}
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '1rem' }}>
                    {vol.bio}
                  </p>

                  {/* Secondary Skills Badges */}
                  {vol.secondarySkills && vol.secondarySkills.length > 0 && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '1.25rem' }}>
                      {vol.secondarySkills.map((s, idx) => (
                        <span
                          key={idx}
                          style={{
                            fontSize: '0.725rem',
                            padding: '0.2rem 0.5rem',
                            borderRadius: '4px',
                            backgroundColor: 'var(--bg-secondary)',
                            border: '1px solid var(--border-subtle)',
                            color: 'var(--text-muted)'
                          }}
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Bottom Row: Metrics & Actions */}
                <div>
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: '0.5rem',
                    borderTop: '1px solid var(--border-subtle)',
                    paddingTop: '0.75rem',
                    marginBottom: '1rem',
                    fontSize: '0.8rem',
                    textAlign: 'center'
                  }}>
                    <div>
                      <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.7rem' }}>Hours</span>
                      <strong>{vol.hoursContributed || 0} hrs</strong>
                    </div>
                    <div>
                      <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.7rem' }}>CO2 Avoided</span>
                      <strong style={{ color: 'var(--primary)' }}>{vol.co2AvoidedTons || 0} t</strong>
                    </div>
                    <div>
                      <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.7rem' }}>Capacity</span>
                      <strong style={{ color: 'var(--accent-amber)', fontSize: '0.75rem' }}>{vol.availability || 'Flexible'}</strong>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                      onClick={() => handleEndorse(vol.id)}
                      className="btn btn-secondary btn-sm"
                      title="Endorse this volunteer's skills"
                      style={{ flex: 1 }}
                    >
                      <ThumbsUp size={14} />
                      Endorse ({totalEndorsements})
                    </button>

                    <button
                      onClick={() => setMessageModalVolunteer(vol)}
                      className="btn btn-primary btn-sm"
                      style={{ flex: 1 }}
                    >
                      <Send size={14} />
                      Invite / Message
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Volunteer Detailed CV Modal */}
      {selectedVolunteerModal && (
        <div className="modal-overlay" onClick={() => setSelectedVolunteerModal(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '680px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '16px',
                  background: 'linear-gradient(135deg, #0d9488, #16a34a)',
                  color: 'white',
                  fontWeight: 800,
                  fontSize: '1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {selectedVolunteerModal.name.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <h2 style={{ fontSize: '1.5rem', marginBottom: '0.2rem' }}>
                    {selectedVolunteerModal.name}
                  </h2>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    <span>{selectedVolunteerModal.location}</span>
                    <span>•</span>
                    <span style={{ color: 'var(--primary)', fontWeight: 600 }}>{selectedVolunteerModal.badge}</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setSelectedVolunteerModal(null)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
              >
                <X size={20} />
              </button>
            </div>

            <div style={{ padding: '1.25rem', backgroundColor: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', display: 'block' }}>
                Core Expertise & Technical Focus
              </span>
              <strong style={{ fontSize: '1.1rem', color: 'var(--text-primary)' }}>
                {selectedVolunteerModal.skill}
              </strong>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <h4 style={{ fontSize: '0.95rem', marginBottom: '0.5rem' }}>Volunteer Biography & Mission Statement</h4>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {selectedVolunteerModal.bio}
              </p>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '1rem',
              marginBottom: '1.75rem',
              textAlign: 'center'
            }}>
              <div style={{ padding: '0.85rem', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Contributed Time</span>
                <div style={{ fontSize: '1.2rem', fontWeight: 700 }}>{selectedVolunteerModal.hoursContributed} hrs</div>
              </div>
              <div style={{ padding: '0.85rem', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Carbon Avoidance</span>
                <div style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--primary)' }}>{selectedVolunteerModal.co2AvoidedTons} t CO2</div>
              </div>
              <div style={{ padding: '0.85rem', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Peer Rating</span>
                <div style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--accent-amber)' }}>{selectedVolunteerModal.rating} ★</div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button
                onClick={() => {
                  const vol = selectedVolunteerModal;
                  setSelectedVolunteerModal(null);
                  setMessageModalVolunteer(vol);
                }}
                className="btn btn-primary"
                style={{ flex: 1 }}
              >
                <Send size={16} />
                Send Project Invite
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Message / Project Invite Modal */}
      {messageModalVolunteer && (
        <div className="modal-overlay" onClick={() => setMessageModalVolunteer(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <MessageSquare size={20} color="var(--primary)" />
                <h2 style={{ fontSize: '1.35rem' }}>
                  Invite {messageModalVolunteer.name}
                </h2>
              </div>
              <button
                onClick={() => setMessageModalVolunteer(null)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
              >
                <X size={20} />
              </button>
            </div>

            {messageSent ? (
              <div style={{
                padding: '2rem',
                backgroundColor: 'var(--primary-light)',
                borderRadius: 'var(--radius-lg)',
                color: 'var(--primary-dark)',
                textAlign: 'center'
              }}>
                <CheckCircle size={36} style={{ marginBottom: '0.5rem' }} />
                <h3>Invitation Dispatched!</h3>
                <p style={{ fontSize: '0.9rem' }}>
                  {messageModalVolunteer.name} has been notified via their encrypted climate communication relay.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSendMessage} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Project / Initiative Subject *
                  </label>
                  <input
                    type="text"
                    required
                    value={messageSubject}
                    onChange={(e) => setMessageSubject(e.target.value)}
                    placeholder="e.g. Invitation to lead Microgrid installation in Oaxaca"
                    className="input"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Collaboration Details & Scope *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={messageBody}
                    onChange={(e) => setMessageBody(e.target.value)}
                    placeholder="Describe your initiative, expected hours per week, remote vs field location, and how their specific skill will be leveraged..."
                    className="textarea"
                  />
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '0.5rem' }}>
                  <button
                    type="button"
                    onClick={() => setMessageModalVolunteer(null)}
                    className="btn btn-secondary"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    <Send size={15} />
                    Send Collaboration Request
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Multi-Step Volunteer Registration Modal Wizard */}
      {showRegisterModal && (
        <div className="modal-overlay" onClick={() => setShowRegisterModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '640px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <div>
                <span className="badge badge-green" style={{ marginBottom: '0.25rem' }}>
                  Step {regStep} of 3
                </span>
                <h2 style={{ fontSize: '1.5rem' }}>
                  Register as a Green Volunteer
                </h2>
              </div>
              <button
                onClick={() => setShowRegisterModal(false)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
              >
                <X size={20} />
              </button>
            </div>

            {regSuccess ? (
              <div style={{
                padding: '2.5rem',
                backgroundColor: 'var(--primary-light)',
                borderRadius: 'var(--radius-lg)',
                color: 'var(--primary-dark)',
                textAlign: 'center'
              }}>
                <CheckCircle size={40} style={{ marginBottom: '0.75rem' }} />
                <h3>Welcome to the Green Skills Registry!</h3>
                <p style={{ fontSize: '0.95rem', marginTop: '0.5rem' }}>
                  Your profile has been created and indexed across global eco-project search boards.
                </p>
              </div>
            ) : (
              <form onSubmit={handleRegisterSubmit}>
                {regStep === 1 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                        Full Name or Professional Handle *
                      </label>
                      <input
                        type="text"
                        required
                        value={regName}
                        onChange={(e) => setRegName(e.target.value)}
                        placeholder="e.g. Maria Santos"
                        className="input"
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                        Email Address (Kept Private) *
                      </label>
                      <input
                        type="email"
                        required
                        value={regEmail}
                        onChange={(e) => setRegEmail(e.target.value)}
                        placeholder="maria@climate-action.org"
                        className="input"
                      />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                          Location (City, Country)
                        </label>
                        <input
                          type="text"
                          value={regLocation}
                          onChange={(e) => setRegLocation(e.target.value)}
                          placeholder="e.g. Lisbon, Portugal"
                          className="input"
                        />
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', paddingTop: '1.5rem' }}>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', cursor: 'pointer' }}>
                          <input
                            type="checkbox"
                            checked={regRemote}
                            onChange={(e) => setRegRemote(e.target.checked)}
                            style={{ width: '16px', height: '16px', accentColor: 'var(--primary)' }}
                          />
                          <span>Available for Remote Tasks</span>
                        </label>
                      </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
                      <button
                        type="button"
                        onClick={() => {
                          if (regName.trim()) setRegStep(2);
                        }}
                        className="btn btn-primary"
                      >
                        Next: Skills & Availability &rarr;
                      </button>
                    </div>
                  </div>
                )}

                {regStep === 2 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                        Primary Green Skill *
                      </label>
                      <select
                        value={regSkill}
                        onChange={(e) => setRegSkill(e.target.value)}
                        className="select"
                      >
                        {skills.map((s) => (
                          <option key={s.id} value={s.name}>{s.name} ({s.category})</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                        Secondary Skills / Tools (comma separated)
                      </label>
                      <input
                        type="text"
                        value={regSecondarySkills}
                        onChange={(e) => setRegSecondarySkills(e.target.value)}
                        placeholder="e.g. SimaPro, AutoCAD, Drip Irrigation"
                        className="input"
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                        Time Availability Capacity
                      </label>
                      <select
                        value={regAvailability}
                        onChange={(e) => setRegAvailability(e.target.value)}
                        className="select"
                      >
                        <option value="5-10 hrs / week">5 - 10 hours / week</option>
                        <option value="Weekend Fieldwork">Weekend Fieldwork Only</option>
                        <option value="Flexible / Project Based">Flexible / Project Based</option>
                        <option value="Immediate Full-Time Leave">Immediate (Sabbatical / Leave)</option>
                      </select>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem' }}>
                      <button
                        type="button"
                        onClick={() => setRegStep(1)}
                        className="btn btn-secondary"
                      >
                        &larr; Back
                      </button>
                      <button
                        type="button"
                        onClick={() => setRegStep(3)}
                        className="btn btn-primary"
                      >
                        Next: Bio & Confirmation &rarr;
                      </button>
                    </div>
                  </div>
                )}

                {regStep === 3 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                        Short Bio & Climate Motivation *
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={regBio}
                        onChange={(e) => setRegBio(e.target.value)}
                        placeholder="Share your background, what projects you're excited to support, and your past environmental contributions..."
                        className="textarea"
                      />
                    </div>

                    <div style={{
                      padding: '1rem',
                      backgroundColor: 'var(--bg-tertiary)',
                      borderRadius: 'var(--radius-md)',
                      fontSize: '0.825rem',
                      color: 'var(--text-secondary)'
                    }}>
                      <Shield size={16} color="var(--primary)" style={{ verticalAlign: 'sub', marginRight: '0.35rem' }} />
                      By registering, your skill profile is published to the open registry. Your direct contact details remain secured behind permissioned invitation relays.
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem' }}>
                      <button
                        type="button"
                        onClick={() => setRegStep(2)}
                        className="btn btn-secondary"
                      >
                        &larr; Back
                      </button>
                      <button type="submit" className="btn btn-primary">
                        Complete Volunteer Registration
                      </button>
                    </div>
                  </div>
                )}
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
