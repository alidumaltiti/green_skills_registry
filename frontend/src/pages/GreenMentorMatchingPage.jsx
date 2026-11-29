import React, { useState, useMemo } from 'react';
import { 
  Heart, Users, Search, Filter, Plus, ArrowRight, 
  CheckCircle, Star, Calendar, Clock, MapPin, 
  Sparkles, Award, Shield, Check, X, MessageSquare, 
  Send, ExternalLink, HelpCircle 
} from '../components/Icons';
import { initialMentors } from '../data/mockData';

export default function GreenMentorMatchingPage({ setActivePage }) {
  const [mentorsList, setMentorsList] = useState(initialMentors);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedExpertise, setSelectedExpertise] = useState('All');

  // Modals
  const [selectedMentorModal, setSelectedMentorModal] = useState(null);
  const [bookingMentor, setBookingMentor] = useState(null);
  const [showApplyModal, setShowApplyModal] = useState(false);

  // Booking Form State
  const [selectedSlot, setSelectedSlot] = useState('');
  const [sessionDuration, setSessionDuration] = useState('30 min');
  const [sessionGoal, setSessionGoal] = useState('');
  const [sessionTopic, setSessionTopic] = useState('Career Transition Strategy');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  // AI Matchmaker Wizard State
  const [showMatchmaker, setShowMatchmaker] = useState(false);
  const [userBackground, setUserBackground] = useState('');
  const [userTargetSkill, setUserTargetSkill] = useState('Renewable Energy');
  const [matchedMentor, setMatchedMentor] = useState(null);

  // Mentor Application Form State
  const [applicantName, setApplicantName] = useState('');
  const [applicantRole, setApplicantRole] = useState('');
  const [applicantExpertise, setApplicantExpertise] = useState('');
  const [applicantTenure, setApplicantTenure] = useState('10+ Years');
  const [applicantBio, setApplicantBio] = useState('');
  const [applicantSuccess, setApplicantSuccess] = useState(false);

  // Filtered Mentors
  const filteredMentors = useMemo(() => {
    return mentorsList.filter(m => {
      const q = searchQuery.toLowerCase();
      const matchesSearch = 
        m.name.toLowerCase().includes(q) ||
        m.role.toLowerCase().includes(q) ||
        m.location.toLowerCase().includes(q) ||
        (m.expertise && m.expertise.some(e => e.toLowerCase().includes(q)));

      const matchesExpertise = selectedExpertise === 'All' || 
        (m.expertise && m.expertise.some(e => e.toLowerCase().includes(selectedExpertise.toLowerCase())));

      return matchesSearch && matchesExpertise;
    });
  }, [mentorsList, searchQuery, selectedExpertise]);

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (!selectedSlot || !sessionGoal.trim()) return;

    setBookingSuccess(true);
    setTimeout(() => {
      setBookingSuccess(false);
      setBookingMentor(null);
      setSelectedSlot('');
      setSessionGoal('');
    }, 2000);
  };

  const handleRunMatchmaker = (e) => {
    e.preventDefault();
    // Deterministic match based on selected skill
    let match = mentorsList[0];
    if (userTargetSkill.includes('Battery') || userTargetSkill.includes('Solar')) {
      match = mentorsList.find(m => m.name.includes('Sunita')) || mentorsList[1];
    } else if (userTargetSkill.includes('Soil') || userTargetSkill.includes('Agriculture')) {
      match = mentorsList.find(m => m.name.includes('Mateo')) || mentorsList[2];
    }
    setMatchedMentor(match);
  };

  const handleApplyMentor = (e) => {
    e.preventDefault();
    if (!applicantName.trim() || !applicantRole.trim()) return;

    const expertiseArr = applicantExpertise.split(',').map(s => s.trim()).filter(Boolean);

    const newMentor = {
      id: `men-${Date.now()}`,
      name: applicantName,
      role: applicantRole,
      expertise: expertiseArr.length ? expertiseArr : ['General Clean Economy Guidance'],
      experience: applicantTenure,
      location: 'Global Remote',
      rating: 5.0,
      sessionsConducted: 0,
      bio: applicantBio || 'Experienced sustainability practitioner offering guidance to emerging green professionals.',
      slotsAvailable: ['Mondays 15:00 UTC', 'Thursdays 18:00 UTC']
    };

    setMentorsList([...mentorsList, newMentor]);
    setApplicantSuccess(true);
    setTimeout(() => {
      setApplicantSuccess(false);
      setShowApplyModal(false);
      setApplicantName('');
      setApplicantRole('');
      setApplicantBio('');
      setApplicantExpertise('');
    }, 1600);
  };

  return (
    <div className="page-container">
      {/* Header */}
      <div className="page-header">
        <div className="page-badge">
          <Heart size={14} />
          Planetary Mentorship & Advisory Exchange
        </div>
        <h1 className="page-title">1-on-1 Green Skills Mentorship</h1>
        <p className="page-subtitle">
          Book dedicated advisory sessions with senior climate tech engineers, chief sustainability officers, regenerative agronomists, and clean energy founders.
        </p>
      </div>

      {/* Fast Action Banners: AI Matchmaker & Become a Mentor */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '1.5rem',
        marginBottom: '2.5rem'
      }}>
        <div className="card" style={{ padding: '1.75rem', borderLeft: '5px solid var(--primary)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <Sparkles size={20} color="var(--primary)" />
            <h3 style={{ fontSize: '1.2rem' }}>AI Mentor Matchmaker</h3>
          </div>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
            Answer 2 quick questions about your career goals to get algorithmically matched with the ideal verified advisor.
          </p>
          <button
            onClick={() => setShowMatchmaker(true)}
            className="btn btn-primary btn-sm"
          >
            Find My Ideal Mentor &rarr;
          </button>
        </div>

        <div className="card" style={{ padding: '1.75rem', borderLeft: '5px solid var(--accent-teal)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <Award size={20} color="var(--accent-teal)" />
            <h3 style={{ fontSize: '1.2rem' }}>Share Your Expertise</h3>
          </div>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
            Are you an experienced clean economy practitioner? Volunteer 2 hours a month to guide the next generation.
          </p>
          <button
            onClick={() => setShowApplyModal(true)}
            className="btn btn-secondary btn-sm"
          >
            Apply to Become a Mentor
          </button>
        </div>
      </div>

      {/* Control Bar: Search & Expertise Filter */}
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
            placeholder="Search mentors by name, company, or domain (e.g. Battery, Carbon, ESG)..."
            className="input"
            style={{ paddingLeft: '2.8rem', fontSize: '0.95rem' }}
          />
          <div style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>
            <Search size={18} />
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <select
            value={selectedExpertise}
            onChange={(e) => setSelectedExpertise(e.target.value)}
            className="select"
            style={{ padding: '0.55rem 0.85rem', width: 'auto' }}
          >
            <option value="All">All Expertise Domains</option>
            <option value="Carbon">Carbon Markets & Auditing</option>
            <option value="Battery">Battery Storage & Microgrids</option>
            <option value="Soil">Soil & Regenerative Ag</option>
            <option value="ESG">ESG Governance</option>
          </select>
        </div>
      </div>

      {/* Mentors Grid */}
      <div className="grid-3" style={{ marginBottom: '3.5rem' }}>
        {filteredMentors.map((mentor) => (
          <div
            key={mentor.id}
            className="card card-interactive"
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              padding: '1.75rem'
            }}
          >
            <div>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', marginBottom: '1rem' }}>
                <div style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: '14px',
                  background: 'linear-gradient(135deg, #16a34a, #0d9488)',
                  color: 'white',
                  fontWeight: 800,
                  fontSize: '1.2rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  {mentor.name.slice(0, 2).toUpperCase()}
                </div>

                <div>
                  <h3 
                    onClick={() => setSelectedMentorModal(mentor)}
                    style={{ fontSize: '1.2rem', cursor: 'pointer' }}
                    onMouseEnter={(e) => e.target.style.color = 'var(--primary)'}
                    onMouseLeave={(e) => e.target.style.color = 'var(--text-primary)'}
                  >
                    {mentor.name}
                  </h3>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {mentor.location} • {mentor.experience} Exp
                  </div>
                </div>
              </div>

              <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--primary)', marginBottom: '0.75rem' }}>
                {mentor.role}
              </div>

              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '1.25rem' }}>
                {mentor.bio}
              </p>

              {/* Expertise Badges */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '1.25rem' }}>
                {mentor.expertise && mentor.expertise.map((exp, idx) => (
                  <span
                    key={idx}
                    style={{
                      fontSize: '0.725rem',
                      padding: '0.2rem 0.5rem',
                      borderRadius: '4px',
                      backgroundColor: 'var(--bg-tertiary)',
                      color: 'var(--text-muted)'
                    }}
                  >
                    {exp}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Row */}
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
                <span style={{ color: 'var(--accent-amber)', fontWeight: 700 }}>
                  ★ {mentor.rating} Rating
                </span>
                <span style={{ color: 'var(--text-muted)' }}>
                  {mentor.sessionsConducted} Sessions Conducted
                </span>
              </div>

              <button
                onClick={() => {
                  setBookingMentor(mentor);
                  setSelectedSlot(mentor.slotsAvailable?.[0] || 'Tuesday 16:00 UTC');
                }}
                className="btn btn-primary btn-sm"
                style={{ width: '100%' }}
              >
                Book 1-on-1 Session
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* AI Matchmaker Modal Wizard */}
      {showMatchmaker && (
        <div className="modal-overlay" onClick={() => setShowMatchmaker(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '640px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Sparkles size={22} color="var(--primary)" />
                <h2 style={{ fontSize: '1.4rem' }}>Algorithm Mentor Matchmaker</h2>
              </div>
              <button
                onClick={() => setShowMatchmaker(false)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
              >
                <X size={20} />
              </button>
            </div>

            {!matchedMentor ? (
              <form onSubmit={handleRunMatchmaker} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    What is your current profession or training background? *
                  </label>
                  <input
                    type="text"
                    required
                    value={userBackground}
                    onChange={(e) => setUserBackground(e.target.value)}
                    placeholder="e.g. Electrical Engineer with 4 years in industrial wiring"
                    className="input"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    What primary sustainability domain are you targeting?
                  </label>
                  <select
                    value={userTargetSkill}
                    onChange={(e) => setUserTargetSkill(e.target.value)}
                    className="select"
                  >
                    <option value="Renewable Energy & Battery Storage">Renewable Energy & Battery Storage</option>
                    <option value="Carbon Accounting & Corporate ESG">Carbon Accounting & Corporate ESG</option>
                    <option value="Regenerative Agriculture & Soil Carbon">Regenerative Agriculture & Soil Carbon</option>
                    <option value="Circular Product Design">Circular Product Design</option>
                  </select>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
                  <button type="submit" className="btn btn-primary">
                    Compute Ideal Match &rarr;
                  </button>
                </div>
              </form>
            ) : (
              <div style={{ textAlign: 'center', padding: '1rem' }}>
                <span className="badge badge-green" style={{ marginBottom: '0.75rem' }}>
                  98% Compatibility Match Found!
                </span>
                <h3 style={{ fontSize: '1.6rem', marginBottom: '0.25rem' }}>
                  {matchedMentor.name}
                </h3>
                <div style={{ fontSize: '0.9rem', color: 'var(--primary)', fontWeight: 600, marginBottom: '1rem' }}>
                  {matchedMentor.role}
                </div>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', maxWidth: '480px', margin: '0 auto 1.5rem auto' }}>
                  {matchedMentor.bio}
                </p>

                <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem' }}>
                  <button
                    onClick={() => {
                      setShowMatchmaker(false);
                      setBookingMentor(matchedMentor);
                      setSelectedSlot(matchedMentor.slotsAvailable?.[0] || 'Tuesday 16:00 UTC');
                      setMatchedMentor(null);
                    }}
                    className="btn btn-primary"
                  >
                    Book Session with {matchedMentor.name.split(' ')[0]}
                  </button>
                  <button
                    onClick={() => setMatchedMentor(null)}
                    className="btn btn-secondary"
                  >
                    Recalculate Match
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Booking Session Modal */}
      {bookingMentor && (
        <div className="modal-overlay" onClick={() => setBookingMentor(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '640px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <div>
                <span className="badge badge-green" style={{ marginBottom: '0.2rem' }}>1-on-1 Mentorship</span>
                <h2 style={{ fontSize: '1.4rem' }}>Book Session with {bookingMentor.name}</h2>
              </div>
              <button
                onClick={() => setBookingMentor(null)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
              >
                <X size={20} />
              </button>
            </div>

            {bookingSuccess ? (
              <div style={{
                padding: '2rem',
                backgroundColor: 'var(--primary-light)',
                borderRadius: 'var(--radius-lg)',
                color: 'var(--primary-dark)',
                textAlign: 'center'
              }}>
                <CheckCircle size={36} style={{ marginBottom: '0.5rem' }} />
                <h3>Session Confirmed!</h3>
                <p style={{ fontSize: '0.9rem' }}>
                  A calendar invite and encrypted meeting link have been generated.
                </p>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Available Mentor Time Slot *
                  </label>
                  <select
                    value={selectedSlot}
                    onChange={(e) => setSelectedSlot(e.target.value)}
                    className="select"
                  >
                    {bookingMentor.slotsAvailable && bookingMentor.slotsAvailable.map((s, idx) => (
                      <option key={idx} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                      Session Duration
                    </label>
                    <select
                      value={sessionDuration}
                      onChange={(e) => setSessionDuration(e.target.value)}
                      className="select"
                    >
                      <option value="30 min">30 Minutes (Sprint Advice)</option>
                      <option value="45 min">45 Minutes (Deep Dive Portfolio Review)</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                      Primary Discussion Topic
                    </label>
                    <select
                      value={sessionTopic}
                      onChange={(e) => setSessionTopic(e.target.value)}
                      className="select"
                    >
                      <option value="Career Transition Strategy">Career Transition Strategy</option>
                      <option value="Technical Project Code Review">Technical Project Review</option>
                      <option value="CleanTech Startup Advisory">CleanTech Startup Advisory</option>
                      <option value="Accreditation & Exam Guidance">Accreditation Guidance</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    What specific goal do you want to accomplish in this session? *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={sessionGoal}
                    onChange={(e) => setSessionGoal(e.target.value)}
                    placeholder="Provide 2-3 specific questions, links to your GitHub/CV, or the project challenges you want to review..."
                    className="textarea"
                  />
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '0.5rem' }}>
                  <button
                    type="button"
                    onClick={() => setBookingMentor(null)}
                    className="btn btn-secondary"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Confirm Free Advisory Session
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Apply to Become a Mentor Modal */}
      {showApplyModal && (
        <div className="modal-overlay" onClick={() => setShowApplyModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '640px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Award size={20} color="var(--primary)" />
                <h2 style={{ fontSize: '1.4rem' }}>Apply as a Green Mentor</h2>
              </div>
              <button
                onClick={() => setShowApplyModal(false)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
              >
                <X size={20} />
              </button>
            </div>

            {applicantSuccess ? (
              <div style={{
                padding: '2rem',
                backgroundColor: 'var(--primary-light)',
                borderRadius: 'var(--radius-lg)',
                color: 'var(--primary-dark)',
                textAlign: 'center'
              }}>
                <CheckCircle size={36} style={{ marginBottom: '0.5rem' }} />
                <h3>Welcome to the Mentor Roster!</h3>
                <p style={{ fontSize: '0.9rem' }}>Your profile has been approved and listed for mentee bookings.</p>
              </div>
            ) : (
              <form onSubmit={handleApplyMentor} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    placeholder="e.g. Dr. Thomas Lee, PE"
                    className="input"
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                      Current Professional Title *
                    </label>
                    <input
                      type="text"
                      required
                      value={applicantRole}
                      onChange={(e) => setApplicantRole(e.target.value)}
                      placeholder="e.g. Senior Solar Microgrid Architect"
                      className="input"
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                      Industry Experience
                    </label>
                    <select
                      value={applicantTenure}
                      onChange={(e) => setApplicantTenure(e.target.value)}
                      className="select"
                    >
                      <option value="5-8 Years">5 - 8 Years</option>
                      <option value="8-12 Years">8 - 12 Years</option>
                      <option value="15+ Years">15+ Years (Executive / Principal)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Key Mentorship Focus Areas (comma separated)
                  </label>
                  <input
                    type="text"
                    value={applicantExpertise}
                    onChange={(e) => setApplicantExpertise(e.target.value)}
                    placeholder="e.g. BESS Storage, Utility Interconnection, Career Switch"
                    className="input"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Brief Bio & Mentoring Philosophy *
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={applicantBio}
                    onChange={(e) => setApplicantBio(e.target.value)}
                    placeholder="Describe your background and how you guide aspiring climate specialists..."
                    className="textarea"
                  />
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '0.5rem' }}>
                  <button
                    type="button"
                    onClick={() => setShowApplyModal(false)}
                    className="btn btn-secondary"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Submit Mentor Application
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
