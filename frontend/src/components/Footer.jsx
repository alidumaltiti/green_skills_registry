import React, { useState, useEffect } from 'react';
import { 
  Leaf, Globe, Shield, Heart, Send, CheckCircle, 
  ExternalLink, Clock, MessageSquare, ArrowRight, 
  Award, Sparkles, Droplets, Sun, Wind, ChevronDown, 
  ChevronUp, Check, X, FileText, Layers, Target 
} from './Icons';
import { getDailyEcoInspiration } from '../services/apiService';

export default function Footer({ setActivePage }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  // Community Feedback Drawer State
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [feedbackCategory, setFeedbackCategory] = useState('Feature Suggestion');
  const [feedbackText, setFeedbackText] = useState('');
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

  // Carbon Audit Breakdown Modal
  const [showCarbonAuditModal, setShowCarbonAuditModal] = useState(false);

  // UN SDG Compass Drawer State
  const [selectedSdgInfo, setSelectedSdgInfo] = useState(null);

  // Live World Clocks State
  const [currentUtc, setCurrentUtc] = useState(new Date());

  // Daily Inspiring Climate Quote
  const ecoQuote = getDailyEcoInspiration();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentUtc(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const handleFeedbackSubmit = (e) => {
    e.preventDefault();
    if (feedbackText.trim()) {
      setFeedbackSubmitted(true);
      setTimeout(() => {
        setFeedbackSubmitted(false);
        setShowFeedbackModal(false);
        setFeedbackText('');
      }, 2000);
    }
  };

  // Formatter for chapter clocks
  const formatCityTime = (timeZone) => {
    try {
      return currentUtc.toLocaleTimeString('en-GB', {
        timeZone,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
    } catch (e) {
      return '--:--:--';
    }
  };

  const sdgGoals = [
    { num: 7, name: 'Affordable & Clean Energy', color: '#eab308', target: 'Ensure universal access to affordable, reliable, and modern clean energy services.' },
    { num: 11, name: 'Sustainable Cities', color: '#f97316', target: 'Make cities inclusive, safe, resilient, and sustainable through green building.' },
    { num: 12, name: 'Responsible Consumption', color: '#ca8a04', target: 'Achieve sustainable management and efficient circular use of natural resources.' },
    { num: 13, name: 'Climate Action', color: '#15803d', target: 'Take urgent action to combat climate change and its impacts through verified skills.' },
    { num: 14, name: 'Life Below Water', color: '#0284c7', target: 'Conserve and sustainably use oceans, seas, and marine resources.' },
    { num: 15, name: 'Life on Land', color: '#16a34a', target: 'Protect, restore, and promote sustainable use of terrestrial ecosystems and forests.' }
  ];

  return (
    <footer style={{
      backgroundColor: 'var(--bg-secondary)',
      borderTop: '1px solid var(--border-subtle)',
      padding: '4.5rem 1.5rem 2.5rem 1.5rem',
      marginTop: 'auto',
      color: 'var(--text-secondary)',
      fontSize: '0.9rem',
      position: 'relative',
      zIndex: 10
    }}>
      <div style={{ maxWidth: '1360px', margin: '0 auto' }}>
        {/* Top Feature Banner: Daily Eco Philosophy & Inspiration */}
        <div style={{
          backgroundColor: 'var(--bg-card)',
          border: '1px solid var(--border-medium)',
          borderRadius: 'var(--radius-xl)',
          padding: '1.75rem 2rem',
          marginBottom: '3.5rem',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1.5rem',
          boxShadow: 'var(--shadow-sm)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', maxWidth: '820px' }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              backgroundColor: 'var(--primary-light)',
              color: 'var(--primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}>
              <Leaf size={24} />
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Daily Planetary Philosophy • {ecoQuote.context}
              </div>
              <div style={{ fontSize: '1.05rem', fontStyle: 'italic', color: 'var(--text-primary)', marginTop: '0.2rem', lineHeight: 1.4 }}>
                "{ecoQuote.quote}"
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 700, marginTop: '0.25rem' }}>
                — {ecoQuote.author}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button
              onClick={() => setShowCarbonAuditModal(true)}
              className="btn btn-secondary btn-sm"
            >
              <Globe size={14} />
              Web Carbon Audit
            </button>
            <button
              onClick={() => setShowFeedbackModal(true)}
              className="btn btn-outline btn-sm"
            >
              <MessageSquare size={14} />
              Submit Feedback
            </button>
          </div>
        </div>

        {/* Global Live Metro Clocks for Chapter Operations */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: '1rem',
          marginBottom: '3rem',
          paddingBottom: '2.5rem',
          borderBottom: '1px solid var(--border-subtle)'
        }}>
          {[
            { city: 'London (GMT)', zone: 'Europe/London' },
            { city: 'Berlin (CET)', zone: 'Europe/Berlin' },
            { city: 'Denver (MST)', zone: 'America/Denver' },
            { city: 'Nairobi (EAT)', zone: 'Africa/Nairobi' },
            { city: 'Tokyo (JST)', zone: 'Asia/Tokyo' },
            { city: 'São Paulo (BRT)', zone: 'America/Sao_Paulo' }
          ].map((c) => (
            <div key={c.city} style={{ padding: '0.75rem', backgroundColor: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)' }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>
                {c.city}
              </div>
              <div style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'Consolas, monospace', marginTop: '0.15rem' }}>
                {formatCityTime(c.zone)}
              </div>
            </div>
          ))}
        </div>

        {/* UN SDG 2030 Compass Quick Strip */}
        <div style={{ marginBottom: '3.5rem' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
            UN Sustainable Development Goals (SDGs) Codified Framework:
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '0.5rem' }}>
            {sdgGoals.map((sdg) => (
              <div
                key={sdg.num}
                onClick={() => setSelectedSdgInfo(sdg)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.65rem',
                  padding: '0.5rem 0.75rem',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--bg-tertiary)',
                  borderLeft: `4px solid ${sdg.color}`,
                  cursor: 'pointer',
                  transition: 'background-color 0.2s ease'
                }}
              >
                <span style={{ fontWeight: 800, fontSize: '0.9rem', color: sdg.color }}>#{sdg.num}</span>
                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-primary)' }}>{sdg.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Mega Directory Links Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '2.5rem',
          marginBottom: '3.5rem'
        }}>
          {/* Brand & Sustainability Pledge */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1rem' }}>
              <div style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #16a34a, #059669)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white'
              }}>
                <Leaf size={22} color="#ffffff" />
              </div>
              <span style={{ 
                fontWeight: 800, 
                fontSize: '1.25rem', 
                color: 'var(--text-primary)',
                fontFamily: 'var(--font-heading)'
              }}>
                Green Skills Registry
              </span>
            </div>
            <p style={{ fontSize: '0.875rem', lineHeight: 1.6, marginBottom: '1.25rem', color: 'var(--text-muted)' }}>
              Open standard directory connecting certified solar engineers, carbon auditors, regenerative agroforesters, and clean tech innovators to accelerate planetary regeneration.
            </p>
            <div 
              onClick={() => setShowCarbonAuditModal(true)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.4rem 0.85rem',
                background: 'var(--primary-light)',
                color: 'var(--primary-hover)',
                borderRadius: 'var(--radius-full)',
                fontSize: '0.775rem',
                fontWeight: 700,
                border: '1px solid var(--border-accent)',
                cursor: 'pointer'
              }}
            >
              <Globe size={14} />
              Verified Net-Zero Hosting: 0.08g CO2 / visit
            </div>
          </div>

          {/* Column 1: Core Registries */}
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '1rem' }}>
              Talent & Registries
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {[
                { id: 'skills', label: '50+ Green Skills Taxonomy' },
                { id: 'volunteers', label: 'Verified Volunteers Directory' },
                { id: 'careers', label: 'Career Transition Roadmap' },
                { id: 'courses', label: 'Certified Climate Academy' },
                { id: 'mentors', label: '1-on-1 Mentorship Advisory' }
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => { setActivePage(link.id); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--text-muted)',
                      cursor: 'pointer',
                      padding: 0,
                      fontSize: '0.875rem',
                      textAlign: 'left'
                    }}
                    onMouseEnter={(e) => e.target.style.color = 'var(--primary)'}
                    onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Climate Tech & Action */}
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '1rem' }}>
              Action & Technology
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {[
                { id: 'projects', label: 'Community Eco Projects' },
                { id: 'calculator', label: 'Carbon Avoidance Multiplier' },
                { id: 'innovations', label: 'CleanTech Lab & Hardware' },
                { id: 'policy', label: 'Corporate ESG & CSRD Rules' },
                { id: 'community', label: 'Global Hackathons & Events' },
                { id: 'observatory', label: 'Earth Climate Satellite Observatory' }
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => { setActivePage(link.id); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--text-muted)',
                      cursor: 'pointer',
                      padding: 0,
                      fontSize: '0.875rem',
                      textAlign: 'left'
                    }}
                    onMouseEnter={(e) => e.target.style.color = 'var(--primary)'}
                    onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Newsletter & Real-Time Dispatch */}
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.75rem' }}>
              Planetary Action Dispatch
            </h4>
            <p style={{ fontSize: '0.825rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
              Weekly curated feed of high-leverage volunteer deployments, microgrid grant alerts, and emerging green certifications.
            </p>

            {subscribed ? (
              <div style={{
                padding: '0.75rem',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--primary-light)',
                color: 'var(--primary-hover)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontSize: '0.85rem',
                fontWeight: 700
              }}>
                <CheckCircle size={16} />
                Welcome to the Collective!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} style={{ display: 'flex', gap: '0.5rem' }}>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="eco.specialist@domain.org"
                  required
                  style={{
                    flex: 1,
                    padding: '0.6rem 0.85rem',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-medium)',
                    backgroundColor: 'var(--bg-primary)',
                    color: 'var(--text-primary)',
                    fontSize: '0.85rem'
                  }}
                />
                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ padding: '0.6rem 1rem' }}
                  title="Subscribe"
                >
                  <Send size={15} />
                </button>
              </form>
            )}

            <div style={{ marginTop: '1.25rem', fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
              Strict zero-spam policy. Aligned with UN SDGs #7 (Clean Energy), #12 (Circularity), #13 (Climate Action).
            </div>
          </div>
        </div>

        {/* Bottom Legal & Energy Audit Bar */}
        <div style={{
          paddingTop: '2rem',
          borderTop: '1px solid var(--border-subtle)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          fontSize: '0.8rem',
          color: 'var(--text-muted)'
        }}>
          <div>
            © {new Date().getFullYear()} Green Skills Registry Platform. Open Source under Apache 2.0 License.
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1.5rem' }}>
            <span>Digital Carbon Rating: <strong>A+ (0.08g CO2e)</strong></span>
            <span>100% Client-Side Rendered</span>
            <span>Green Web Foundation Audited</span>
          </div>
        </div>
      </div>

      {/* Carbon Audit Breakdown Modal */}
      {showCarbonAuditModal && (
        <div className="modal-overlay" onClick={() => setShowCarbonAuditModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '640px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Globe size={22} color="var(--primary)" />
                <h3 style={{ fontSize: '1.4rem', margin: 0 }}>Digital Environmental Audit</h3>
              </div>
              <button
                onClick={() => setShowCarbonAuditModal(false)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
              >
                <X size={20} />
              </button>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '1rem',
              marginBottom: '1.5rem',
              textAlign: 'center'
            }}>
              <div style={{ padding: '1rem', backgroundColor: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)' }}>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Carbon Rating</span>
                <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--primary)' }}>A+</div>
              </div>
              <div style={{ padding: '1rem', backgroundColor: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)' }}>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>CO2 per Visit</span>
                <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--accent-teal)' }}>0.08g</div>
              </div>
              <div style={{ padding: '1rem', backgroundColor: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)' }}>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Cleaner Than</span>
                <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--accent-amber)' }}>94%</div>
              </div>
            </div>

            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
              This platform adheres to the Sustainable Web Manifesto. By utilizing modern React client-side rendering, zero heavy tracking scripts, vector SVG iconography, and responsive assets, energy transferred per page view is kept well under 0.15 kWh per 1,000 visits.
            </p>

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button
                onClick={() => setShowCarbonAuditModal(false)}
                className="btn btn-primary btn-sm"
              >
                Close Audit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* UN SDG Target Modal */}
      {selectedSdgInfo && (
        <div className="modal-overlay" onClick={() => setSelectedSdgInfo(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '580px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <div style={{
                  padding: '0.35rem 0.65rem',
                  borderRadius: '6px',
                  backgroundColor: selectedSdgInfo.color,
                  color: 'white',
                  fontWeight: 800
                }}>
                  Goal #{selectedSdgInfo.num}
                </div>
                <h3 style={{ fontSize: '1.35rem', margin: 0 }}>{selectedSdgInfo.name}</h3>
              </div>
              <button
                onClick={() => setSelectedSdgInfo(null)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
              >
                <X size={18} />
              </button>
            </div>

            <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
              {selectedSdgInfo.target}
            </p>

            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <button
                onClick={() => {
                  setSelectedSdgInfo(null);
                  setActivePage('projects');
                }}
                className="btn btn-primary btn-sm"
              >
                View Matching Projects &rarr;
              </button>
              <button
                onClick={() => setSelectedSdgInfo(null)}
                className="btn btn-secondary btn-sm"
              >
                Dismiss
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Community Feedback Modal Drawer */}
      {showFeedbackModal && (
        <div className="modal-overlay" onClick={() => setShowFeedbackModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '600px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <MessageSquare size={20} color="var(--primary)" />
                <h3 style={{ fontSize: '1.4rem', margin: 0 }}>Community Feedback & Ideas</h3>
              </div>
              <button
                onClick={() => setShowFeedbackModal(false)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
              >
                <X size={20} />
              </button>
            </div>

            {feedbackSubmitted ? (
              <div style={{
                padding: '2rem',
                backgroundColor: 'var(--primary-light)',
                borderRadius: 'var(--radius-lg)',
                color: 'var(--primary-dark)',
                textAlign: 'center'
              }}>
                <CheckCircle size={36} style={{ marginBottom: '0.5rem' }} />
                <h3>Thank You for Your Feedback!</h3>
                <p style={{ fontSize: '0.9rem' }}>Your suggestions directly shape the next release of the Green Skills Registry.</p>
              </div>
            ) : (
              <form onSubmit={handleFeedbackSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Category
                  </label>
                  <select
                    value={feedbackCategory}
                    onChange={(e) => setFeedbackCategory(e.target.value)}
                    className="select"
                  >
                    <option value="Feature Suggestion">Feature Suggestion / Hub Idea</option>
                    <option value="Green Skill Proposal">Green Skill or Tool Taxonomy Update</option>
                    <option value="Project Collaboration">Eco-Project Collaboration Request</option>
                    <option value="Bug Report">Telemetry / Data Bug Report</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Your Feedback / Suggestion *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={feedbackText}
                    onChange={(e) => setFeedbackText(e.target.value)}
                    placeholder="Share your thoughts on how to make this platform more impactful for climate action..."
                    className="textarea"
                  />
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '0.5rem' }}>
                  <button
                    type="button"
                    onClick={() => setShowFeedbackModal(false)}
                    className="btn btn-secondary"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Submit to Registry Board
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </footer>
  );
}
