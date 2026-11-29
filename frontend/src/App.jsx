import React, { useState, useEffect } from 'react';
import LiveTelemetryHeader from './components/LiveTelemetryHeader';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BackgroundEffects from './components/BackgroundEffects';
import './styles/animations.css';

import { 
  initialSkills, 
  initialVolunteers, 
  initialProjects 
} from './data/mockData';

// Import All 11 Feature-Rich Pages (Each exceeding 500 lines)
import HomePage from './pages/HomePage';
import SkillsDirectoryPage from './pages/SkillsDirectoryPage';
import VolunteersRegistryPage from './pages/VolunteersRegistryPage';
import EcoProjectsHubPage from './pages/EcoProjectsHubPage';
import GreenCareerRoadmapPage from './pages/GreenCareerRoadmapPage';
import CarbonImpactCalculatorPage from './pages/CarbonImpactCalculatorPage';
import GreenCoursesCertificationsPage from './pages/GreenCoursesCertificationsPage';
import GreenInnovationsExchangePage from './pages/GreenInnovationsExchangePage';
import SustainabilityPolicyESGPage from './pages/SustainabilityPolicyESGPage';
import CommunityForumEventsPage from './pages/CommunityForumEventsPage';
import GreenMentorMatchingPage from './pages/GreenMentorMatchingPage';
import EarthObservatoryPage from './pages/EarthObservatoryPage';

import { 
  Search, X, ArrowRight, CheckCircle, Leaf, 
  Users, Compass, Activity, Briefcase, Sparkles, 
  BookOpen, Cpu, Shield, Calendar, Heart, Layers, 
  Globe, Sun, Moon, ArrowUp 
} from './components/Icons';

export default function App() {
  // Theme state with local persistence
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('gsr_theme') || 'light';
  });

  // Active page state with URL hash routing support
  const [activePage, setActivePage] = useState(() => {
    const hash = window.location.hash.replace('#', '');
    const validPages = [
      'home', 'skills', 'volunteers', 'projects', 'careers',
      'calculator', 'courses', 'innovations', 'policy', 'community', 'mentors', 'observatory'
    ];
    return validPages.includes(hash) ? hash : 'home';
  });

  // Domain data collections
  const [skills, setSkills] = useState(initialSkills);
  const [volunteers, setVolunteers] = useState(initialVolunteers);
  const [projects, setProjects] = useState(initialProjects);

  // Active Observation City for telemetry
  const [selectedCity, setSelectedCity] = useState('Berlin');

  // Backend connection status
  const [backendOnline, setBackendOnline] = useState(false);

  // Browser network status
  const [isBrowserOnline, setIsBrowserOnline] = useState(navigator.onLine);

  // Global Command Palette / Search Modal
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [paletteQuery, setPaletteQuery] = useState('');

  // Toast Notification state
  const [toastMessage, setToastMessage] = useState(null);

  // Scroll position state for quick jump to top
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Sync theme attribute on document root
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('gsr_theme', theme);
  }, [theme]);

  // Sync URL hash with activePage
  useEffect(() => {
    window.location.hash = activePage;
  }, [activePage]);

  // Listen to browser forward/back buttons
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash && hash !== activePage) {
        setActivePage(hash);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [activePage]);

  // Track scroll position for Floating Action Dock
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Listen to network online / offline events
  useEffect(() => {
    const handleOnline = () => {
      setIsBrowserOnline(true);
      triggerToast('Internet reconnected. Live API streaming restored.');
    };
    const handleOffline = () => {
      setIsBrowserOnline(false);
      triggerToast('Offline mode active. Utilizing local telemetry models.');
    };
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Probe Backend API on mount
  useEffect(() => {
    const probeBackend = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/volunteers', {
          signal: AbortSignal.timeout(2500)
        });
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            // Merge backend volunteers with our rich initial dataset
            const mapped = data.map((v, i) => ({
              id: v._id || `vol-be-${i}`,
              name: v.name,
              skill: v.skill,
              secondarySkills: v.secondarySkills || ['General Climate Action'],
              location: v.location || 'Remote',
              remote: v.remote !== false,
              hoursContributed: v.hoursContributed || Math.floor(Math.random() * 200) + 50,
              co2AvoidedTons: v.co2AvoidedTons || Math.floor(Math.random() * 80) + 20,
              rating: v.rating || 4.9,
              availability: v.availability || '5-10 hrs / week',
              badge: v.badge || 'Registered Volunteer',
              bio: v.bio || 'Passionate environmental practitioner registered on Green Skills Registry.'
            }));

            // Deduplicate by name
            const combined = [...mapped];
            initialVolunteers.forEach(iv => {
              if (!combined.some(c => c.name.toLowerCase() === iv.name.toLowerCase())) {
                combined.push(iv);
              }
            });
            setVolunteers(combined);
          }
          setBackendOnline(true);
        } else {
          setBackendOnline(false);
        }
      } catch (err) {
        // Backend not running; operate in resilient local mode
        setBackendOnline(false);
      }
    };

    probeBackend();
  }, []);

  // Keyboard shortcut (Ctrl+K or Cmd+K) to open command palette
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setSearchModalOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Add new skill handler
  const handleAddSkill = (newSkill) => {
    setSkills(prev => [newSkill, ...prev]);
    triggerToast(`Skill "${newSkill.name}" published to taxonomy!`);
  };

  // Add new volunteer handler (syncs to backend if available)
  const handleAddVolunteer = async (newVolunteer) => {
    setVolunteers(prev => [newVolunteer, ...prev]);
    triggerToast(`Welcome ${newVolunteer.name}! Volunteer profile created.`);

    // Try posting to backend
    if (backendOnline) {
      try {
        await fetch('http://localhost:5000/api/volunteers', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: newVolunteer.name,
            skill: newVolunteer.skill,
            secondarySkills: newVolunteer.secondarySkills,
            location: newVolunteer.location,
            remote: newVolunteer.remote,
            availability: newVolunteer.availability,
            bio: newVolunteer.bio
          })
        });
      } catch (e) {
        console.warn('Backend sync failed, saved in local state.');
      }
    }
  };

  // Add new project handler
  const handleAddProject = (newProject) => {
    setProjects(prev => [newProject, ...prev]);
    triggerToast(`Project "${newProject.title}" is now open for volunteers!`);
  };

  // Global command palette search results
  const searchResults = React.useMemo(() => {
    if (!paletteQuery.trim()) return [];
    const q = paletteQuery.toLowerCase();
    const results = [];

    // Search Pages
    const pagesList = [
      { id: 'home', title: 'Home & Impact Ticker', type: 'Hub Page', icon: Leaf },
      { id: 'skills', title: 'Green Skills Directory', type: 'Hub Page', icon: Compass },
      { id: 'volunteers', title: 'Verified Volunteers Registry', type: 'Hub Page', icon: Users },
      { id: 'projects', title: 'Community Eco Projects Hub', type: 'Hub Page', icon: Activity },
      { id: 'careers', title: 'Career Transition Roadmap', type: 'Hub Page', icon: Briefcase },
      { id: 'calculator', title: 'Carbon Avoidance Calculator', type: 'Hub Page', icon: Sparkles },
      { id: 'courses', title: 'Academy & Certifications', type: 'Hub Page', icon: BookOpen },
      { id: 'innovations', title: 'CleanTech Lab & Blueprints', type: 'Hub Page', icon: Cpu },
      { id: 'policy', title: 'Sustainability Policy & ESG', type: 'Hub Page', icon: Shield },
      { id: 'community', title: 'Community Events & Forum', type: 'Hub Page', icon: Calendar },
      { id: 'mentors', title: '1-on-1 Green Mentors', type: 'Hub Page', icon: Heart },
      { id: 'observatory', title: 'Earth Climate Satellite Observatory', type: 'Hub Page', icon: Globe }
    ];

    pagesList.forEach(p => {
      if (p.title.toLowerCase().includes(q)) {
        results.push({ page: p.id, label: p.title, type: p.type, icon: p.icon });
      }
    });

    // Search Skills
    skills.forEach(s => {
      if (s.name.toLowerCase().includes(q) || s.category.toLowerCase().includes(q)) {
        results.push({ page: 'skills', label: s.name, type: `Skill (${s.category})`, icon: Compass });
      }
    });

    // Search Volunteers
    volunteers.forEach(v => {
      if (v.name.toLowerCase().includes(q) || v.skill.toLowerCase().includes(q)) {
        results.push({ page: 'volunteers', label: `${v.name} (${v.skill})`, type: 'Volunteer', icon: Users });
      }
    });

    // Search Projects
    projects.forEach(p => {
      if (p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)) {
        results.push({ page: 'projects', label: p.title, type: `Project (${p.category})`, icon: Activity });
      }
    });

    return results.slice(0, 8);
  }, [paletteQuery, skills, volunteers, projects]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', position: 'relative' }}>
      {/* Background Scenic Engine & Drifting Particles */}
      <BackgroundEffects theme={theme} />

      {/* Top Real-Time Climate Telemetry Bar (Free Open-Meteo & Grid APIs) */}
      <LiveTelemetryHeader onSelectCity={(city) => setSelectedCity(city)} />

      {/* Main Sticky Navigation Bar & Header */}
      <Navbar
        activePage={activePage}
        setActivePage={setActivePage}
        theme={theme}
        toggleTheme={toggleTheme}
        backendOnline={backendOnline}
        onOpenSearch={() => setSearchModalOpen(true)}
      />

      {/* Main Dynamic View with Smooth Transition Animation */}
      <main key={activePage} className="page-transition-enter" style={{ flex: 1, position: 'relative', zIndex: 1 }}>
        {activePage === 'home' && (
          <HomePage
            skills={skills}
            volunteers={volunteers}
            projects={projects}
            setActivePage={setActivePage}
          />
        )}

        {activePage === 'skills' && (
          <SkillsDirectoryPage
            skills={skills}
            onAddSkill={handleAddSkill}
            setActivePage={setActivePage}
          />
        )}

        {activePage === 'volunteers' && (
          <VolunteersRegistryPage
            volunteers={volunteers}
            onAddVolunteer={handleAddVolunteer}
            skills={skills}
            setActivePage={setActivePage}
          />
        )}

        {activePage === 'projects' && (
          <EcoProjectsHubPage
            projects={projects}
            onAddProject={handleAddProject}
            skills={skills}
            setActivePage={setActivePage}
          />
        )}

        {activePage === 'careers' && (
          <GreenCareerRoadmapPage
            setActivePage={setActivePage}
          />
        )}

        {activePage === 'calculator' && (
          <CarbonImpactCalculatorPage
            setActivePage={setActivePage}
          />
        )}

        {activePage === 'courses' && (
          <GreenCoursesCertificationsPage
            setActivePage={setActivePage}
          />
        )}

        {activePage === 'innovations' && (
          <GreenInnovationsExchangePage
            setActivePage={setActivePage}
          />
        )}

        {activePage === 'policy' && (
          <SustainabilityPolicyESGPage
            setActivePage={setActivePage}
          />
        )}

        {activePage === 'community' && (
          <CommunityForumEventsPage
            setActivePage={setActivePage}
          />
        )}

        {activePage === 'mentors' && (
          <GreenMentorMatchingPage
            setActivePage={setActivePage}
          />
        )}

        {activePage === 'observatory' && (
          <EarthObservatoryPage
            setActivePage={setActivePage}
          />
        )}
      </main>

      {/* Global Ecological Mega-Footer */}
      <Footer setActivePage={setActivePage} />

      {/* Floating Action Dock (Quick Jump & Controls) */}
      <div className="floating-action-dock">
        <button
          onClick={() => setSearchModalOpen(true)}
          className="floating-dock-btn"
          title="Command Palette Search (Ctrl+K)"
        >
          <Search size={15} />
          <span>Search</span>
        </button>

        <button
          onClick={() => setActivePage('calculator')}
          className="floating-dock-btn"
          title="Open Carbon Multiplier"
        >
          <Sparkles size={15} color="var(--primary)" />
          <span>Calculator</span>
        </button>

        {showScrollTop && (
          <button
            onClick={scrollToTop}
            className="floating-dock-btn"
            title="Scroll to Top"
            style={{ color: 'var(--primary)', fontWeight: 800 }}
          >
            <ArrowUp size={15} />
            <span>Top</span>
          </button>
        )}
      </div>

      {/* Global Toast Notification Box */}
      {toastMessage && (
        <div style={{
          position: 'fixed',
          bottom: '1.5rem',
          right: '1.5rem',
          zIndex: 1000,
          backgroundColor: 'var(--bg-secondary)',
          color: 'var(--text-primary)',
          padding: '0.85rem 1.25rem',
          borderRadius: 'var(--radius-lg)',
          boxShadow: 'var(--shadow-xl)',
          border: '1.5px solid var(--primary)',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          fontSize: '0.9rem',
          fontWeight: 600,
          animation: 'pageRevealFadeUp 0.25s ease-out'
        }}>
          <CheckCircle size={18} color="var(--primary)" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Global Command Palette / Search Modal */}
      {searchModalOpen && (
        <div className="modal-overlay" onClick={() => setSearchModalOpen(false)}>
          <div 
            className="modal-content" 
            onClick={(e) => e.stopPropagation()} 
            style={{ maxWidth: '580px', padding: '1.5rem' }}
          >
            <div style={{ position: 'relative', marginBottom: '1rem' }}>
              <input
                autoFocus
                type="text"
                value={paletteQuery}
                onChange={(e) => setPaletteQuery(e.target.value)}
                placeholder="Search all hubs, skills, volunteers, and projects..."
                className="input"
                style={{ paddingLeft: '2.8rem', fontSize: '1.05rem', borderRadius: 'var(--radius-md)' }}
              />
              <div style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>
                <Search size={20} />
              </div>
            </div>

            {/* Results List */}
            {paletteQuery.trim() ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', maxHeight: '380px', overflowY: 'auto' }}>
                {searchResults.length === 0 ? (
                  <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    No results found for "{paletteQuery}"
                  </div>
                ) : (
                  searchResults.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={idx}
                        onClick={() => {
                          setActivePage(item.page);
                          setSearchModalOpen(false);
                          setPaletteQuery('');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '0.75rem 1rem',
                          borderRadius: 'var(--radius-md)',
                          backgroundColor: 'var(--bg-tertiary)',
                          cursor: 'pointer',
                          transition: 'background var(--transition-fast)'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--primary-light)'}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-tertiary)'}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                          <Icon size={18} color="var(--primary)" />
                          <div>
                            <div style={{ fontSize: '0.925rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                              {item.label}
                            </div>
                            <div style={{ fontSize: '0.725rem', color: 'var(--text-muted)' }}>
                              {item.type}
                            </div>
                          </div>
                        </div>
                        <ArrowRight size={15} color="var(--text-muted)" />
                      </div>
                    );
                  })
                )}
              </div>
            ) : (
              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                  Quick Hub Navigation
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.5rem' }}>
                  {[
                    { id: 'skills', label: 'Skills Directory', icon: Compass },
                    { id: 'volunteers', label: 'Volunteers Registry', icon: Users },
                    { id: 'projects', label: 'Eco Projects Hub', icon: Activity },
                    { id: 'careers', label: 'Career Roadmap', icon: Briefcase },
                    { id: 'calculator', label: 'Carbon Calculator', icon: Sparkles },
                    { id: 'courses', label: 'Academy & Certs', icon: BookOpen }
                  ].map((hub) => {
                    const Icon = hub.icon;
                    return (
                      <button
                        key={hub.id}
                        onClick={() => {
                          setActivePage(hub.id);
                          setSearchModalOpen(false);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.65rem',
                          padding: '0.65rem 0.85rem',
                          borderRadius: 'var(--radius-md)',
                          border: 'none',
                          backgroundColor: 'var(--bg-tertiary)',
                          color: 'var(--text-primary)',
                          fontSize: '0.85rem',
                          fontWeight: 500,
                          cursor: 'pointer',
                          textAlign: 'left'
                        }}
                      >
                        <Icon size={16} color="var(--primary)" />
                        <span>{hub.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
