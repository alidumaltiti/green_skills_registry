import React, { useState, useEffect } from 'react';
import { 
  Leaf, Search, Sun, Moon, Compass, Users, Briefcase, 
  Activity, BookOpen, Cpu, Shield, Calendar, Heart, 
  ChevronDown, X, CheckCircle, Sparkles, Bell, Globe, 
  ArrowRight, Plus, ExternalLink, Award, Check, Layers 
} from './Icons';

export const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Leaf, category: 'Core', desc: 'Global Overview & Live Ticker' },
  { id: 'skills', label: 'Skills Directory', icon: Compass, category: 'Talent', desc: '50+ Clean Economy Competencies' },
  { id: 'volunteers', label: 'Volunteers', icon: Users, category: 'Talent', desc: 'Verified Planetary Specialists' },
  { id: 'projects', label: 'Eco Projects', icon: Activity, category: 'Action', desc: 'Grassroots & Microgrid Missions' },
  { id: 'careers', label: 'Career Roadmap', icon: Briefcase, category: 'Career', desc: 'Upskilling & Transition Blueprint' },
  { id: 'calculator', label: 'Carbon Calculator', icon: Sparkles, category: 'Tools', desc: 'Dual-Engine Avoidance Modeling' },
  { id: 'courses', label: 'Academy & Certs', icon: BookOpen, category: 'Learning', desc: 'NABCEP, GHG Protocol & Exams' },
  { id: 'innovations', label: 'CleanTech Lab', icon: Cpu, category: 'Action', desc: 'Open Hardware & Blueprints' },
  { id: 'observatory', label: 'Earth Observatory', icon: Globe, category: 'Tools', desc: 'Satellite NDVI & Planetary Vitals' },
  { id: 'policy', label: 'Policy & ESG', icon: Shield, category: 'Governance', desc: 'CSRD, SEC & Standard Audits' },
  { id: 'community', label: 'Events & Forum', icon: Calendar, category: 'Community', desc: 'Hackathons, RSVP & Chapters' },
  { id: 'mentors', label: '1-on-1 Mentors', icon: Heart, category: 'Community', desc: 'Executive Climate Advisory' }
];

export const LANGUAGES = [
  { code: 'EN', name: 'English (US)', flag: '🇺🇸' },
  { code: 'ES', name: 'Español', flag: '🇪🇸' },
  { code: 'DE', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'FR', name: 'Français', flag: '🇫🇷' },
  { code: 'JA', name: '日本語', flag: '🇯🇵' },
  { code: 'PT', name: 'Português', flag: '🇧🇷' }
];

export default function Navbar({ 
  activePage, 
  setActivePage, 
  theme, 
  toggleTheme, 
  backendOnline, 
  onOpenSearch 
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [languageMenuOpen, setLanguageMenuOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState('EN');

  // Simulated Live Real-Time Notifications Stream
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      text: 'New Community Project Launched: Oaxaca Solar Microgrid Co-op',
      time: '3m ago',
      type: 'project',
      unread: true
    },
    {
      id: 2,
      text: 'Dr. Elena Rostova endorsed for Scope 3 Supply Chain Auditing',
      time: '12m ago',
      type: 'volunteer',
      unread: true
    },
    {
      id: 3,
      text: 'Grid Carbon Intensity in Berlin dropped below 110 gCO2/kWh!',
      time: '28m ago',
      type: 'climate',
      unread: false
    }
  ]);

  // Primary visible links in desktop top bar
  const primaryLinks = NAV_ITEMS.slice(0, 5);
  // Secondary links in "Explore Hubs" Mega-Menu
  const secondaryLinks = NAV_ITEMS.slice(5);

  const unreadCount = notifications.filter(n => n.unread).length;

  const handleNavClick = (pageId) => {
    setActivePage(pageId);
    setMobileMenuOpen(false);
    setDropdownOpen(false);
    setNotificationsOpen(false);
    setLanguageMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMarkAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, unread: false })));
  };

  const handleLanguageSelect = (langCode) => {
    setCurrentLang(langCode);
    setLanguageMenuOpen(false);
  };

  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      backgroundColor: 'var(--bg-secondary)',
      borderBottom: '1px solid var(--border-subtle)',
      backdropFilter: 'blur(16px)',
      boxShadow: 'var(--shadow-sm)',
      transition: 'background-color 0.25s ease'
    }}>
      <div style={{
        maxWidth: '1360px',
        margin: '0 auto',
        padding: '0.85rem 1.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1rem'
      }}>
        {/* Brand Logo & Tagline */}
        <div 
          onClick={() => handleNavClick('home')}
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.75rem', 
            cursor: 'pointer',
            userSelect: 'none'
          }}
        >
          <div style={{
            width: '44px',
            height: '44px',
            borderRadius: '14px',
            background: 'linear-gradient(135deg, #16a34a, #059669)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            boxShadow: '0 4px 14px rgba(22, 163, 74, 0.35)',
            transition: 'transform 0.25s ease'
          }}
          className="brand-logo-container"
          >
            <Leaf size={24} color="#ffffff" />
          </div>
          <div>
            <div style={{ 
              fontWeight: 800, 
              fontSize: '1.25rem', 
              color: 'var(--text-primary)',
              fontFamily: 'var(--font-heading)',
              letterSpacing: '-0.02em',
              display: 'flex',
              alignItems: 'center',
              gap: '0.45rem',
              lineHeight: 1.1
            }}>
              Green Skills
              <span style={{ 
                background: 'var(--primary-light)', 
                color: 'var(--primary-hover)', 
                padding: '0.15rem 0.5rem', 
                borderRadius: '6px', 
                fontSize: '0.7rem',
                fontWeight: 800,
                border: '1px solid var(--border-accent)'
              }}>
                v2.0
              </span>
            </div>
            <div className="brand-tagline-mobile" style={{ fontSize: '0.725rem', color: 'var(--text-muted)', fontWeight: 500 }}>
              Global Planetary Talent Registry
            </div>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav style={{ 
          display: 'none', 
          alignItems: 'center', 
          gap: '0.25rem',
        }} className="desktop-nav">
          {primaryLinks.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  padding: '0.55rem 0.85rem',
                  borderRadius: 'var(--radius-md)',
                  border: 'none',
                  backgroundColor: isActive ? 'var(--primary-light)' : 'transparent',
                  color: isActive ? 'var(--primary-hover)' : 'var(--text-secondary)',
                  fontWeight: isActive ? 700 : 500,
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  transition: 'all var(--transition-fast)'
                }}
                onMouseEnter={(e) => {
                  if (!isActive) e.currentTarget.style.backgroundColor = 'var(--bg-tertiary)';
                }}
                onMouseLeave={(e) => {
                  if (!isActive) e.currentTarget.style.backgroundColor = 'transparent';
                }}
              >
                <Icon size={16} color={isActive ? 'var(--primary)' : 'currentColor'} />
                <span>{item.label}</span>
              </button>
            );
          })}

          {/* More Hubs Dropdown Mega-Menu */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => {
                setDropdownOpen(!dropdownOpen);
                setNotificationsOpen(false);
                setLanguageMenuOpen(false);
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                padding: '0.55rem 0.85rem',
                borderRadius: 'var(--radius-md)',
                border: 'none',
                backgroundColor: secondaryLinks.some(s => s.id === activePage) ? 'var(--primary-light)' : 'transparent',
                color: secondaryLinks.some(s => s.id === activePage) ? 'var(--primary-hover)' : 'var(--text-secondary)',
                fontWeight: 600,
                fontSize: '0.9rem',
                cursor: 'pointer',
                transition: 'all var(--transition-fast)'
              }}
            >
              <Layers size={16} />
              <span>More Hubs ({secondaryLinks.length})</span>
              <ChevronDown size={14} />
            </button>

            {dropdownOpen && (
              <div style={{
                position: 'absolute',
                top: '120%',
                right: 0,
                width: '320px',
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border-medium)',
                borderRadius: 'var(--radius-xl)',
                boxShadow: 'var(--shadow-xl)',
                padding: '0.75rem',
                zIndex: 150,
                animation: 'pageRevealFadeUp 0.2s ease-out'
              }}>
                <div style={{ padding: '0.4rem 0.75rem', fontSize: '0.7rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Specialized Climate Hubs
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  {secondaryLinks.map((sub) => {
                    const SubIcon = sub.icon;
                    const isSubActive = activePage === sub.id;
                    return (
                      <button
                        key={sub.id}
                        onClick={() => handleNavClick(sub.id)}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '0.75rem',
                          width: '100%',
                          padding: '0.65rem 0.75rem',
                          borderRadius: 'var(--radius-md)',
                          border: 'none',
                          backgroundColor: isSubActive ? 'var(--primary-light)' : 'transparent',
                          color: isSubActive ? 'var(--primary-hover)' : 'var(--text-primary)',
                          textAlign: 'left',
                          cursor: 'pointer',
                          transition: 'background-color 0.15s ease'
                        }}
                        onMouseEnter={(e) => {
                          if (!isSubActive) e.currentTarget.style.backgroundColor = 'var(--bg-tertiary)';
                        }}
                        onMouseLeave={(e) => {
                          if (!isSubActive) e.currentTarget.style.backgroundColor = 'transparent';
                        }}
                      >
                        <div style={{
                          padding: '0.35rem',
                          borderRadius: '6px',
                          backgroundColor: isSubActive ? 'var(--primary)' : 'var(--bg-tertiary)',
                          color: isSubActive ? '#ffffff' : 'var(--primary)',
                          marginTop: '2px'
                        }}>
                          <SubIcon size={16} />
                        </div>
                        <div>
                          <div style={{ fontWeight: isSubActive ? 800 : 600, fontSize: '0.875rem' }}>
                            {sub.label}
                          </div>
                          <div style={{ fontSize: '0.725rem', color: 'var(--text-muted)' }}>
                            {sub.desc}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Right Section Actions: Search, Notifications, Language, Backend, Theme, Mobile toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          {/* Quick Search Button */}
          <button
            onClick={onOpenSearch}
            title="Search registry (Ctrl+K)"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.45rem 0.85rem',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-subtle)',
              backgroundColor: 'var(--bg-tertiary)',
              color: 'var(--text-muted)',
              fontSize: '0.825rem',
              cursor: 'pointer',
              transition: 'all var(--transition-fast)'
            }}
          >
            <Search size={15} />
            <span style={{ display: 'none' }} className="search-label">Search...</span>
            <kbd style={{
              display: 'none',
              padding: '0.1rem 0.35rem',
              borderRadius: '4px',
              backgroundColor: 'var(--bg-secondary)',
              border: '1px solid var(--border-subtle)',
              fontSize: '0.65rem',
              fontWeight: 700
            }} className="search-kbd">⌘K</kbd>
          </button>

          {/* Notifications Tray */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => {
                setNotificationsOpen(!notificationsOpen);
                setDropdownOpen(false);
                setLanguageMenuOpen(false);
              }}
              style={{
                position: 'relative',
                background: 'transparent',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                padding: '0.45rem',
                color: 'var(--text-secondary)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
              title="Real-time Climate Notifications"
            >
              <Bell size={17} />
              {unreadCount > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '-4px',
                  right: '-4px',
                  width: '16px',
                  height: '16px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--accent-rose)',
                  color: 'white',
                  fontSize: '0.65rem',
                  fontWeight: 800,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '2px solid var(--bg-secondary)'
                }}>
                  {unreadCount}
                </span>
              )}
            </button>

            {notificationsOpen && (
              <div style={{
                position: 'absolute',
                top: '125%',
                right: 0,
                width: '320px',
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border-medium)',
                borderRadius: 'var(--radius-xl)',
                boxShadow: 'var(--shadow-xl)',
                padding: '1rem',
                zIndex: 150,
                animation: 'pageRevealFadeUp 0.2s ease-out'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                  <div style={{ fontWeight: 800, fontSize: '0.9rem' }}>Activity Feed</div>
                  {unreadCount > 0 && (
                    <button
                      onClick={handleMarkAllRead}
                      style={{ background: 'none', border: 'none', color: 'var(--primary)', fontSize: '0.75rem', cursor: 'pointer', fontWeight: 600 }}
                    >
                      Mark all read
                    </button>
                  )}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxHeight: '260px', overflowY: 'auto' }}>
                  {notifications.map((notif) => (
                    <div
                      key={notif.id}
                      style={{
                        padding: '0.65rem',
                        borderRadius: 'var(--radius-md)',
                        backgroundColor: notif.unread ? 'var(--primary-light)' : 'var(--bg-tertiary)',
                        fontSize: '0.8rem',
                        lineHeight: 1.4
                      }}
                    >
                      <div style={{ color: notif.unread ? 'var(--primary-dark)' : 'var(--text-primary)', fontWeight: notif.unread ? 600 : 400 }}>
                        {notif.text}
                      </div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                        {notif.time}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Language Selector */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => {
                setLanguageMenuOpen(!languageMenuOpen);
                setDropdownOpen(false);
                setNotificationsOpen(false);
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.25rem',
                background: 'transparent',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                padding: '0.45rem 0.6rem',
                color: 'var(--text-secondary)',
                cursor: 'pointer',
                fontSize: '0.8rem',
                fontWeight: 700
              }}
              title="Internationalization"
            >
              <Globe size={15} />
              <span>{currentLang}</span>
            </button>

            {languageMenuOpen && (
              <div style={{
                position: 'absolute',
                top: '125%',
                right: 0,
                width: '180px',
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border-medium)',
                borderRadius: 'var(--radius-md)',
                boxShadow: 'var(--shadow-xl)',
                padding: '0.4rem',
                zIndex: 150
              }}>
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => handleLanguageSelect(lang.code)}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.45rem 0.65rem',
                      borderRadius: 'var(--radius-sm)',
                      border: 'none',
                      backgroundColor: lang.code === currentLang ? 'var(--primary-light)' : 'transparent',
                      color: lang.code === currentLang ? 'var(--primary-hover)' : 'var(--text-primary)',
                      fontSize: '0.8rem',
                      fontWeight: lang.code === currentLang ? 700 : 500,
                      cursor: 'pointer'
                    }}
                  >
                    <span>{lang.flag} {lang.name}</span>
                    {lang.code === currentLang && <Check size={12} />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Backend Connection Indicator */}
          <div 
            title={backendOnline ? "Connected to Express Backend & MongoDB" : "Operating in Resilient Local Offline Mode with Mock Data"}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
              fontSize: '0.75rem',
              padding: '0.35rem 0.65rem',
              borderRadius: 'var(--radius-full)',
              backgroundColor: backendOnline ? 'rgba(34, 197, 94, 0.1)' : 'rgba(245, 158, 11, 0.1)',
              color: backendOnline ? 'var(--primary)' : 'var(--accent-amber)',
              fontWeight: 700,
              border: `1px solid ${backendOnline ? 'var(--border-accent)' : 'var(--accent-amber)'}`
            }}
          >
            <span style={{
              width: '7px',
              height: '7px',
              borderRadius: '50%',
              backgroundColor: backendOnline ? '#22c55e' : '#f59e0b',
              boxShadow: backendOnline ? '0 0 8px #22c55e' : 'none'
            }} />
            <span style={{ display: 'none' }} className="backend-text">
              {backendOnline ? 'Live API' : 'Local Mode'}
            </span>
          </div>

          {/* Dark / Light Theme Toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle Dark/Light Mode"
            style={{
              background: 'transparent',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-md)',
              padding: '0.45rem',
              color: 'var(--text-secondary)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'transform 0.2s ease'
            }}
          >
            {theme === 'dark' ? <Sun size={17} color="#f59e0b" /> : <Moon size={17} color="#475569" />}
          </button>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              display: 'none',
              background: 'transparent',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-md)',
              padding: '0.45rem',
              cursor: 'pointer'
            }}
            className="mobile-hamburger-btn"
          >
            {mobileMenuOpen ? <X size={20} /> : <Compass size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div style={{
          backgroundColor: 'var(--bg-secondary)',
          borderTop: '1px solid var(--border-subtle)',
          padding: '1rem 1.5rem',
          maxHeight: '80vh',
          overflowY: 'auto',
          animation: 'pageRevealFadeUp 0.2s ease-out'
        }}>
          <div style={{ fontWeight: 800, fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.75rem', textTransform: 'uppercase' }}>
            Registry Hubs & Pages
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '0.5rem' }}>
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isMobileActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.65rem',
                    padding: '0.75rem',
                    borderRadius: 'var(--radius-md)',
                    border: 'none',
                    backgroundColor: isMobileActive ? 'var(--primary-light)' : 'var(--bg-tertiary)',
                    color: isMobileActive ? 'var(--primary)' : 'var(--text-primary)',
                    fontWeight: isMobileActive ? 700 : 500,
                    textAlign: 'left',
                    cursor: 'pointer'
                  }}
                >
                  <Icon size={18} color={isMobileActive ? 'var(--primary)' : 'var(--text-muted)'} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Inline styles for media queries */}
      <style>{`
        @media (min-width: 992px) {
          .desktop-nav { display: flex !important; }
          .search-label { display: inline !important; }
          .search-kbd { display: inline !important; }
          .backend-text { display: inline !important; }
        }
        @media (max-width: 991px) {
          .mobile-hamburger-btn { display: flex !important; }
        }
        .brand-logo-container:hover {
          transform: rotate(6deg) scale(1.05);
        }
      `}</style>
    </header>
  );
}
