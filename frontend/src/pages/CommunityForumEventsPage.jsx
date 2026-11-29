import React, { useState, useMemo } from 'react';
import { 
  Calendar, MessageSquare, Plus, Search, Filter, 
  ArrowRight, CheckCircle, MapPin, Clock, Users, 
  ThumbsUp, Share2, Download, ExternalLink, X, 
  Sparkles, Heart, Globe, Tag, Check, Award 
} from '../components/Icons';
import { initialEvents } from '../data/mockData';

export default function CommunityForumEventsPage({ setActivePage }) {
  // Navigation sub-tab: 'events' or 'forum' or 'chapters'
  const [activeTab, setActiveTab] = useState('events');

  // Events State
  const [eventsList, setEventsList] = useState(initialEvents);
  const [eventSearch, setEventSearch] = useState('');
  const [eventFilterType, setEventFilterType] = useState('All');
  const [rsvpEvents, setRsvpEvents] = useState({});
  const [showCreateEventModal, setShowCreateEventModal] = useState(false);

  // New Event Form
  const [newEventTitle, setNewEventTitle] = useState('');
  const [newEventDate, setNewEventDate] = useState('');
  const [newEventTime, setNewEventTime] = useState('');
  const [newEventType, setNewEventType] = useState('Virtual / Online');
  const [newEventCapacity, setNewEventCapacity] = useState('100');
  const [newEventTags, setNewEventTags] = useState('');
  const [newEventDesc, setNewEventDesc] = useState('');
  const [createEventSuccess, setCreateEventSuccess] = useState(false);

  // Community Forum State
  const [threads, setThreads] = useState([
    {
      id: 'thread-1',
      title: 'Best low-cost optical particulate matter (PM2.5) sensor for community DIY nodes?',
      author: 'Kaito Tanaka',
      authorRole: 'Hardware Specialist',
      category: 'CleanTech Lab',
      upvotes: 42,
      repliesCount: 8,
      tags: ['IoT', 'ESP32', 'AirQuality', 'OpenHardware'],
      createdAt: '2 hours ago',
      content: 'We are prototyping 30 air quality monitoring boxes for our neighborhood school district. Deciding between Sensirion SPS30 ($24) vs Plantower PMS5003 ($14). Has anyone calibrated both against government EPA BAM-1020 monitors for humidity interference?'
    },
    {
      id: 'thread-2',
      title: 'Guide: How I passed the NABCEP PV Associate Exam in 45 days while working full-time',
      author: 'Marcus Vance',
      authorRole: 'Master Solar Installer',
      category: 'Career & Certs',
      upvotes: 89,
      repliesCount: 19,
      tags: ['NABCEP', 'SolarPV', 'StudyGuide', 'CareerSwitch'],
      createdAt: 'Yesterday',
      content: 'Here is the exact 6-week study schedule, key NEC 690 calculation formulas, and free practice question banks I used to pass with an 88% score. Feel free to ask questions about inverter sizing and rapid shutdown codes!'
    },
    {
      id: 'thread-3',
      title: 'Composting in a tiny studio apartment: Bokashi vs Vermiculture comparison notes',
      author: 'Chloe Tremblay',
      authorRole: 'Green Architect',
      category: 'Urban Ecology',
      upvotes: 64,
      repliesCount: 14,
      tags: ['ZeroWaste', 'Composting', 'ApartmentLife', 'Soil'],
      createdAt: '3 days ago',
      content: 'After 18 months of testing both anaerobic Bokashi fermenting and Red Wiggler worm bins in a 400 sq ft apartment, here are my measurements on odor, fruit fly prevention, and leachate nutrient profiles.'
    }
  ]);

  const [forumSearch, setForumSearch] = useState('');
  const [selectedThreadModal, setSelectedThreadModal] = useState(null);
  const [showNewThreadModal, setShowNewThreadModal] = useState(false);
  const [threadUpvotes, setThreadUpvotes] = useState({});
  const [newThreadReply, setNewThreadReply] = useState('');
  const [threadReplies, setThreadReplies] = useState({
    'thread-1': [
      { author: 'Elena Rostova', text: 'Sensirion SPS30 is vastly superior in high humidity because it has active laser optical cleaning and fan compensation. Worth the extra $10 for reliable data.' }
    ]
  });

  // New Thread Form
  const [newThreadTitle, setNewThreadTitle] = useState('');
  const [newThreadCategory, setNewThreadCategory] = useState('CleanTech Lab');
  const [newThreadContent, setNewThreadContent] = useState('');
  const [newThreadTags, setNewThreadTags] = useState('');
  const [joinedChapters, setJoinedChapters] = useState(['Berlin, Germany']);

  // Local Chapters Data
  const localChapters = [
    { city: 'Berlin, Germany', members: 480, lead: 'Dr. Elena Rostova', projects: 12, nextMeetup: 'Nov 26 • Community Solar Co-op' },
    { city: 'Denver, Colorado, USA', members: 620, lead: 'Marcus Vance', projects: 19, nextMeetup: 'Dec 02 • Rooftop Wiring Clinic' },
    { city: 'Nairobi, Kenya', members: 390, lead: 'Amina Al-Mansoor', projects: 15, nextMeetup: 'Dec 10 • Dryland Food Forest Planting' },
    { city: 'Lisbon, Portugal', members: 270, lead: 'Lucas Silva', projects: 8, nextMeetup: 'Dec 14 • Harbor Plastic Drone Trials' },
    { city: 'Tokyo / Kyoto, Japan', members: 310, lead: 'Kaito Tanaka', projects: 11, nextMeetup: 'Dec 18 • Battery Dispatch Hackathon' }
  ];

  // Filtered Events
  const filteredEvents = useMemo(() => {
    return eventsList.filter(e => {
      const q = eventSearch.toLowerCase();
      const matchesSearch = 
        e.title.toLowerCase().includes(q) ||
        e.description.toLowerCase().includes(q) ||
        (e.tags && e.tags.some(t => t.toLowerCase().includes(q)));

      const matchesType = eventFilterType === 'All' || e.type.toLowerCase().includes(eventFilterType.toLowerCase());

      return matchesSearch && matchesType;
    });
  }, [eventsList, eventSearch, eventFilterType]);

  // Filtered Forum Threads
  const filteredThreads = useMemo(() => {
    return threads.filter(t => {
      const q = forumSearch.toLowerCase();
      return t.title.toLowerCase().includes(q) ||
        t.content.toLowerCase().includes(q) ||
        (t.tags && t.tags.some(tag => tag.toLowerCase().includes(q)));
    });
  }, [threads, forumSearch]);

  const handleRSVP = (evtId) => {
    setRsvpEvents(prev => ({
      ...prev,
      [evtId]: !prev[evtId]
    }));
  };

  const handleUpvoteThread = (threadId) => {
    setThreadUpvotes(prev => ({
      ...prev,
      [threadId]: !prev[threadId]
    }));
  };

  const handleAddReply = (threadId) => {
    if (!newThreadReply.trim()) return;
    const existing = threadReplies[threadId] || [];
    setThreadReplies({
      ...threadReplies,
      [threadId]: [...existing, { author: 'You (Current User)', text: newThreadReply.trim() }]
    });
    setNewThreadReply('');
  };

  const handleCreateEvent = (e) => {
    e.preventDefault();
    if (!newEventTitle.trim() || !newEventDate.trim()) return;

    const tagsArr = newEventTags.split(',').map(s => s.trim()).filter(Boolean);

    const createdEvent = {
      id: `evt-${Date.now()}`,
      title: newEventTitle,
      date: newEventDate,
      time: newEventTime || '18:00 UTC',
      type: newEventType,
      attendees: 1,
      capacity: Number(newEventCapacity) || 100,
      tags: tagsArr.length ? tagsArr : ['Community', 'GreenSkills'],
      description: newEventDesc
    };

    setEventsList([createdEvent, ...eventsList]);
    setCreateEventSuccess(true);
    setTimeout(() => {
      setCreateEventSuccess(false);
      setShowCreateEventModal(false);
      setNewEventTitle('');
      setNewEventDate('');
      setNewEventDesc('');
      setNewEventTags('');
    }, 1500);
  };

  const handleCreateThread = (e) => {
    e.preventDefault();
    if (!newThreadTitle.trim() || !newThreadContent.trim()) return;

    const tagsArr = newThreadTags.split(',').map(s => s.trim()).filter(Boolean);

    const newThread = {
      id: `thread-${Date.now()}`,
      title: newThreadTitle,
      author: 'You (Climate Advocate)',
      authorRole: 'Active Volunteer',
      category: newThreadCategory,
      upvotes: 1,
      repliesCount: 0,
      tags: tagsArr.length ? tagsArr : ['Discussion'],
      createdAt: 'Just now',
      content: newThreadContent
    };

    setThreads([newThread, ...threads]);
    setShowNewThreadModal(false);
    setNewThreadTitle('');
    setNewThreadContent('');
    setNewThreadTags('');
  };

  return (
    <div className="page-container">
      {/* Header */}
      <div className="page-header">
        <div className="page-badge">
          <Calendar size={14} />
          Grassroots Mobilization & Knowledge Exchange
        </div>
        <h1 className="page-title">Community Hub, Events & Discussions</h1>
        <p className="page-subtitle">
          Connect with climate champions worldwide: attend hands-on clean tech workshops, join global hackathons, ask technical field questions, and organize local city chapters.
        </p>
      </div>

      {/* Sub-Tab Navigation Bar */}
      <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '2.5rem', flexWrap: 'wrap' }}>
        <button
          onClick={() => setActiveTab('events')}
          style={{
            padding: '0.75rem 1.35rem',
            borderRadius: 'var(--radius-lg)',
            border: '2px solid',
            borderColor: activeTab === 'events' ? 'var(--primary)' : 'var(--border-subtle)',
            backgroundColor: activeTab === 'events' ? 'var(--primary-light)' : 'var(--bg-secondary)',
            color: activeTab === 'events' ? 'var(--primary-dark)' : 'var(--text-secondary)',
            fontWeight: 700,
            fontSize: '0.95rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.45rem'
          }}
        >
          <Calendar size={17} />
          Global Events Calendar ({eventsList.length})
        </button>

        <button
          onClick={() => setActiveTab('forum')}
          style={{
            padding: '0.75rem 1.35rem',
            borderRadius: 'var(--radius-lg)',
            border: '2px solid',
            borderColor: activeTab === 'forum' ? 'var(--accent-teal)' : 'var(--border-subtle)',
            backgroundColor: activeTab === 'forum' ? 'var(--accent-teal-light)' : 'var(--bg-secondary)',
            color: activeTab === 'forum' ? 'var(--accent-teal)' : 'var(--text-secondary)',
            fontWeight: 700,
            fontSize: '0.95rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.45rem'
          }}
        >
          <MessageSquare size={17} />
          Technical Discussion Forum ({threads.length})
        </button>

        <button
          onClick={() => setActiveTab('chapters')}
          style={{
            padding: '0.75rem 1.35rem',
            borderRadius: 'var(--radius-lg)',
            border: '2px solid',
            borderColor: activeTab === 'chapters' ? 'var(--accent-amber)' : 'var(--border-subtle)',
            backgroundColor: activeTab === 'chapters' ? 'var(--accent-amber-light)' : 'var(--bg-secondary)',
            color: activeTab === 'chapters' ? 'var(--accent-amber)' : 'var(--text-secondary)',
            fontWeight: 700,
            fontSize: '0.95rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.45rem'
          }}
        >
          <Globe size={17} />
          City Chapters Directory ({localChapters.length})
        </button>
      </div>

      {/* TAB 1: GLOBAL EVENTS CALENDAR */}
      {activeTab === 'events' && (
        <div>
          {/* Controls */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '1rem',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '2rem'
          }}>
            <div style={{ position: 'relative', flex: '1 1 340px', maxWidth: '520px' }}>
              <input
                type="text"
                value={eventSearch}
                onChange={(e) => setEventSearch(e.target.value)}
                placeholder="Search events by title, topics (e.g. Hackathon, Solar, Webinar)..."
                className="input"
                style={{ paddingLeft: '2.8rem', fontSize: '0.95rem' }}
              />
              <div style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>
                <Search size={18} />
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
              <select
                value={eventFilterType}
                onChange={(e) => setEventFilterType(e.target.value)}
                className="select"
                style={{ padding: '0.55rem 0.85rem', width: 'auto' }}
              >
                <option value="All">All Formats</option>
                <option value="Virtual">Virtual / Online</option>
                <option value="In-Person">In-Person Fieldwork</option>
                <option value="Webinar">Webinars & Panels</option>
              </select>

              <button
                onClick={() => setShowCreateEventModal(true)}
                className="btn btn-primary"
              >
                <Plus size={18} />
                Host an Event
              </button>
            </div>
          </div>

          {/* Events Grid */}
          <div className="grid-2">
            {filteredEvents.map((evt) => {
              const isRsvpd = !!rsvpEvents[evt.id];
              const attendeeCount = evt.attendees + (isRsvpd ? 1 : 0);

              return (
                <div
                  key={evt.id}
                  className="card card-interactive"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    padding: '2rem',
                    borderLeft: `5px solid ${isRsvpd ? 'var(--primary)' : 'var(--border-accent)'}`
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                      <span className="badge badge-green">{evt.type}</span>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                        <Clock size={13} />
                        {evt.time}
                      </span>
                    </div>

                    <h3 style={{ fontSize: '1.35rem', lineHeight: 1.3, marginBottom: '0.5rem' }}>
                      {evt.title}
                    </h3>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', color: 'var(--primary)', fontWeight: 600, marginBottom: '0.75rem' }}>
                      <Calendar size={14} />
                      <span>{evt.date}</span>
                    </div>

                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.55, marginBottom: '1.25rem' }}>
                      {evt.description}
                    </p>

                    {/* Tags */}
                    {evt.tags && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '1.25rem' }}>
                        {evt.tags.map((tag, idx) => (
                          <span
                            key={idx}
                            style={{
                              fontSize: '0.725rem',
                              padding: '0.15rem 0.45rem',
                              backgroundColor: 'var(--bg-tertiary)',
                              borderRadius: '4px',
                              color: 'var(--text-muted)'
                            }}
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Bottom Action */}
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-subtle)', paddingTop: '0.75rem', marginBottom: '1rem', fontSize: '0.8rem' }}>
                      <span style={{ color: 'var(--text-muted)' }}>
                        Capacity: <strong>{attendeeCount} / {evt.capacity}</strong> Registered
                      </span>
                      {isRsvpd && (
                        <span style={{ color: 'var(--primary)', fontWeight: 700 }}>
                          ✓ Your Seat is Confirmed
                        </span>
                      )}
                    </div>

                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button
                        onClick={() => handleRSVP(evt.id)}
                        className={`btn btn-sm ${isRsvpd ? 'btn-secondary' : 'btn-primary'}`}
                        style={{ flex: 1 }}
                      >
                        {isRsvpd ? 'Cancel Reservation' : 'RSVP / Reserve Seat'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: TECHNICAL DISCUSSION FORUM */}
      {activeTab === 'forum' && (
        <div>
          {/* Controls */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '1rem',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '2rem'
          }}>
            <div style={{ position: 'relative', flex: '1 1 340px', maxWidth: '520px' }}>
              <input
                type="text"
                value={forumSearch}
                onChange={(e) => setForumSearch(e.target.value)}
                placeholder="Search forum topics e.g. LoRa, NABCEP, Bokashi..."
                className="input"
                style={{ paddingLeft: '2.8rem', fontSize: '0.95rem' }}
              />
              <div style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>
                <Search size={18} />
              </div>
            </div>

            <button
              onClick={() => setShowNewThreadModal(true)}
              className="btn btn-primary"
            >
              <Plus size={18} />
              Start New Thread
            </button>
          </div>

          {/* Threads List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {filteredThreads.map((thread) => {
              const isUpvoted = !!threadUpvotes[thread.id];
              const totalVotes = thread.upvotes + (isUpvoted ? 1 : 0);
              const replies = (threadReplies[thread.id]?.length || 0) + thread.repliesCount;

              return (
                <div
                  key={thread.id}
                  className="card card-interactive"
                  onClick={() => setSelectedThreadModal(thread)}
                  style={{ padding: '1.5rem', display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}
                >
                  {/* Upvote button */}
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      handleUpvoteThread(thread.id);
                    }}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '0.5rem 0.75rem',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: isUpvoted ? 'var(--primary-light)' : 'var(--bg-tertiary)',
                      color: isUpvoted ? 'var(--primary)' : 'var(--text-muted)',
                      border: '1px solid',
                      borderColor: isUpvoted ? 'var(--primary)' : 'var(--border-subtle)',
                      cursor: 'pointer',
                      flexShrink: 0
                    }}
                  >
                    <ThumbsUp size={16} />
                    <span style={{ fontSize: '0.85rem', fontWeight: 800, marginTop: '0.2rem' }}>{totalVotes}</span>
                  </div>

                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center', marginBottom: '0.35rem' }}>
                      <span className="badge badge-teal" style={{ fontSize: '0.65rem' }}>{thread.category}</span>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        Posted by <strong>{thread.author}</strong> ({thread.authorRole}) • {thread.createdAt}
                      </span>
                    </div>

                    <h3 style={{ fontSize: '1.2rem', lineHeight: 1.35, marginBottom: '0.5rem' }}>
                      {thread.title}
                    </h3>

                    <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '0.75rem' }}>
                      {thread.content}
                    </p>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                        {thread.tags && thread.tags.map((t, i) => (
                          <span key={i} style={{ fontSize: '0.725rem', padding: '0.15rem 0.45rem', backgroundColor: 'var(--bg-tertiary)', borderRadius: '4px', color: 'var(--text-muted)' }}>
                            #{t}
                          </span>
                        ))}
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.825rem', color: 'var(--primary)', fontWeight: 600 }}>
                        <MessageSquare size={14} />
                        <span>{replies} replies</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: CITY CHAPTERS DIRECTORY */}
      {activeTab === 'chapters' && (
        <div>
          <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 2.5rem auto' }}>
            <Globe size={36} color="var(--primary)" style={{ marginBottom: '0.5rem' }} />
            <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>
              Local Green Skills City Chapters
            </h2>
            <p style={{ color: 'var(--text-muted)' }}>
              Join regular in-person field meetups, tree planting drives, and solar co-op working groups in your home metro area.
            </p>
          </div>

          <div className="grid-3">
            {localChapters.map((ch, idx) => (
              <div key={idx} className="card" style={{ padding: '1.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <MapPin size={18} color="var(--primary)" />
                  <h3 style={{ fontSize: '1.25rem' }}>{ch.city}</h3>
                </div>

                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
                  Chapter Lead: <strong>{ch.lead}</strong>
                </div>

                <div style={{
                  padding: '0.75rem',
                  backgroundColor: 'var(--bg-tertiary)',
                  borderRadius: 'var(--radius-md)',
                  marginBottom: '1.25rem',
                  fontSize: '0.825rem'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                    <span>Active Volunteers:</span>
                    <strong>{ch.members} Specialists</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Local Projects:</span>
                    <strong style={{ color: 'var(--primary)' }}>{ch.projects} Hubs</strong>
                  </div>
                </div>

                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
                  <strong>Next Field Session:</strong>
                  <div style={{ color: 'var(--accent-amber)', fontWeight: 600, marginTop: '0.2rem' }}>
                    {ch.nextMeetup}
                  </div>
                </div>

                <button
                  onClick={() => {
                    if (joinedChapters.includes(ch.city)) {
                      setJoinedChapters(joinedChapters.filter(c => c !== ch.city));
                    } else {
                      setJoinedChapters([...joinedChapters, ch.city]);
                    }
                  }}
                  className={joinedChapters.includes(ch.city) ? "btn btn-primary btn-sm" : "btn btn-secondary btn-sm"}
                  style={{ width: '100%' }}
                >
                  {joinedChapters.includes(ch.city) ? (
                    <>
                      <Check size={14} />
                      Member of {ch.city.split(',')[0]} Chapter
                    </>
                  ) : (
                    `Join ${ch.city.split(',')[0]} Chapter`
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Thread Detail Modal */}
      {selectedThreadModal && (
        <div className="modal-overlay" onClick={() => setSelectedThreadModal(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '720px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem' }}>
              <div>
                <span className="badge badge-teal" style={{ marginBottom: '0.35rem' }}>
                  {selectedThreadModal.category}
                </span>
                <h2 style={{ fontSize: '1.45rem', lineHeight: 1.3 }}>
                  {selectedThreadModal.title}
                </h2>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                  By <strong>{selectedThreadModal.author}</strong> • {selectedThreadModal.createdAt}
                </div>
              </div>
              <button
                onClick={() => setSelectedThreadModal(null)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
              >
                <X size={20} />
              </button>
            </div>

            <p style={{ fontSize: '0.95rem', color: 'var(--text-primary)', lineHeight: 1.6, marginBottom: '1.5rem', whiteSpace: 'pre-wrap' }}>
              {selectedThreadModal.content}
            </p>

            {/* Replies section */}
            <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '1.25rem', marginBottom: '1.5rem' }}>
              <h4 style={{ fontSize: '1rem', marginBottom: '0.75rem' }}>
                Community Responses ({(threadReplies[selectedThreadModal.id]?.length || 0)})
              </h4>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.25rem' }}>
                {(threadReplies[selectedThreadModal.id] || []).map((rep, idx) => (
                  <div key={idx} style={{ padding: '0.75rem 1rem', backgroundColor: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.8rem', color: 'var(--primary)', marginBottom: '0.2rem' }}>
                      {rep.author}
                    </div>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', margin: 0 }}>
                      {rep.text}
                    </p>
                  </div>
                ))}
              </div>

              {/* Reply box */}
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <input
                  type="text"
                  value={newThreadReply}
                  onChange={(e) => setNewThreadReply(e.target.value)}
                  placeholder="Share your perspective or answer..."
                  className="input"
                  style={{ flex: 1 }}
                />
                <button
                  type="button"
                  onClick={() => handleAddReply(selectedThreadModal.id)}
                  className="btn btn-primary btn-sm"
                >
                  Post Reply
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Host Event Modal */}
      {showCreateEventModal && (
        <div className="modal-overlay" onClick={() => setShowCreateEventModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '640px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Calendar size={20} color="var(--primary)" />
                <h2 style={{ fontSize: '1.4rem' }}>Host a Green Skills Event</h2>
              </div>
              <button
                onClick={() => setShowCreateEventModal(false)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
              >
                <X size={20} />
              </button>
            </div>

            {createEventSuccess ? (
              <div style={{
                padding: '2rem',
                backgroundColor: 'var(--primary-light)',
                borderRadius: 'var(--radius-lg)',
                color: 'var(--primary-dark)',
                textAlign: 'center'
              }}>
                <CheckCircle size={36} style={{ marginBottom: '0.5rem' }} />
                <h3>Event Published to Global Calendar!</h3>
              </div>
            ) : (
              <form onSubmit={handleCreateEvent} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Event Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={newEventTitle}
                    onChange={(e) => setNewEventTitle(e.target.value)}
                    placeholder="e.g. Hands-on Rooftop Inverter Commissioning Clinic"
                    className="input"
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                      Date *
                    </label>
                    <input
                      type="text"
                      required
                      value={newEventDate}
                      onChange={(e) => setNewEventDate(e.target.value)}
                      placeholder="e.g. Dec 12, 2026"
                      className="input"
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                      Format / Type
                    </label>
                    <select
                      value={newEventType}
                      onChange={(e) => setNewEventType(e.target.value)}
                      className="select"
                    >
                      <option value="Virtual / Online">Virtual / Online</option>
                      <option value="In-Person Fieldwork">In-Person Fieldwork</option>
                      <option value="Webinar / Masterclass">Webinar / Masterclass</option>
                      <option value="Hackathon">CleanTech Hackathon</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Event Description & Agenda *
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={newEventDesc}
                    onChange={(e) => setNewEventDesc(e.target.value)}
                    placeholder="Describe the topics covered, who should attend, and any prerequisites..."
                    className="textarea"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Tags (comma separated)
                  </label>
                  <input
                    type="text"
                    value={newEventTags}
                    onChange={(e) => setNewEventTags(e.target.value)}
                    placeholder="e.g. Solar, NABCEP, Hands-on"
                    className="input"
                  />
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '0.5rem' }}>
                  <button
                    type="button"
                    onClick={() => setShowCreateEventModal(false)}
                    className="btn btn-secondary"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Publish Event
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Start New Thread Modal */}
      {showNewThreadModal && (
        <div className="modal-overlay" onClick={() => setShowNewThreadModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '640px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <MessageSquare size={20} color="var(--primary)" />
                <h2 style={{ fontSize: '1.4rem' }}>Start Community Discussion</h2>
              </div>
              <button
                onClick={() => setShowNewThreadModal(false)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleCreateThread} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                  Discussion Title *
                </label>
                <input
                  type="text"
                  required
                  value={newThreadTitle}
                  onChange={(e) => setNewThreadTitle(e.target.value)}
                  placeholder="e.g. How to size battery storage for off-grid medical clinics?"
                  className="input"
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                  Category
                </label>
                <select
                  value={newThreadCategory}
                  onChange={(e) => setNewThreadCategory(e.target.value)}
                  className="select"
                >
                  <option value="CleanTech Lab">CleanTech Lab</option>
                  <option value="Career & Certs">Career & Certs</option>
                  <option value="Urban Ecology">Urban Ecology</option>
                  <option value="Policy & ESG">Policy & ESG</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                  Discussion Content & Context *
                </label>
                <textarea
                  required
                  rows={4}
                  value={newThreadContent}
                  onChange={(e) => setNewThreadContent(e.target.value)}
                  placeholder="Provide background, technical details, or specific question for the community..."
                  className="textarea"
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                  Tags (comma separated)
                </label>
                <input
                  type="text"
                  value={newThreadTags}
                  onChange={(e) => setNewThreadTags(e.target.value)}
                  placeholder="e.g. BESS, OffGrid, Medical"
                  className="input"
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '0.5rem' }}>
                <button
                  type="button"
                  onClick={() => setShowNewThreadModal(false)}
                  className="btn btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Post Discussion
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
