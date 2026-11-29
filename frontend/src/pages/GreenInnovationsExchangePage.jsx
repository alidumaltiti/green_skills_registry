import React, { useState, useMemo } from 'react';
import { 
  Cpu, Search, Filter, Plus, ArrowRight, CheckCircle, 
  Sparkles, Star, ThumbsUp, DollarSign, Download, 
  ExternalLink, Layers, Shield, HelpCircle, Check, 
  X, MessageSquare, Send, FileText 
} from '../components/Icons';
import { initialInnovations } from '../data/mockData';

export default function GreenInnovationsExchangePage({ setActivePage }) {
  // State for innovations
  const [innovationsList, setInnovationsList] = useState(initialInnovations);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedTRL, setSelectedTRL] = useState('All');

  // Modal State
  const [selectedInnoModal, setSelectedInnoModal] = useState(null);
  const [showSubmitModal, setShowSubmitModal] = useState(false);

  // Community Micro-Grant Allocation Tracker
  const [allocatedGrants, setAllocatedGrants] = useState({});
  const [userGrantBudget, setUserGrantBudget] = useState(1000); // $1000 community allocation tokens

  // Upvotes tracker
  const [upvotedIds, setUpvotedIds] = useState({});

  // Active Code Snippet Tab for DIY Hardware
  const [activeSnippetTab, setActiveSnippetTab] = useState('arduino');
  const [codeCopied, setCodeCopied] = useState(false);

  // Submit Innovation Form State
  const [newInnoTitle, setNewInnoTitle] = useState('');
  const [newInnoCreator, setNewInnoCreator] = useState('');
  const [newInnoCategory, setNewInnoCategory] = useState('Clean Energy');
  const [newInnoTRL, setNewInnoTRL] = useState('TRL 4 - Lab Validation');
  const [newInnoDesc, setNewInnoDesc] = useState('');
  const [newInnoOpenSource, setNewInnoOpenSource] = useState(true);
  const [newInnoCollabs, setNewInnoCollabs] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [grantFeedback, setGrantFeedback] = useState(null);

  // Embedded Arduino / ESP32 C++ Code for Air Quality & PM2.5 IoT Sensor
  const esp32CodeSnippet = `// OpenAir CleanTech - ESP32 LoRa Air Quality & PM2.5 Telemetry Node
#include <Wire.h>
#include <SPI.h>
#include <LoRa.h>
#include <sps30.h> // Sensirion PM1.0, PM2.5, PM10 sensor

#define LORA_SCK 5
#define LORA_MISO 19
#define LORA_MOSI 27
#define LORA_SS 18
#define LORA_RST 14
#define LORA_DIO0 26

SPS30 sps30;

void setup() {
  Serial.begin(115200);
  Wire.begin();
  
  // Initialize Sensirion Particulate Matter Sensor
  if (!sps30.begin(SP30_COMMS_I2C)) {
    Serial.println("SPS30 sensor error!");
    while(1);
  }
  
  // Initialize LoRaWAN 915MHz Radio
  SPI.begin(LORA_SCK, LORA_MISO, LORA_MOSI, LORA_SS);
  LoRa.setPins(LORA_SS, LORA_RST, LORA_DIO0);
  
  if (!LoRa.begin(915E6)) {
    Serial.println("LoRa initialization failed!");
    while(1);
  }
  LoRa.setTxPower(20);
  Serial.println("Green Registry IoT Node Online.");
}

void loop() {
  struct sps_values val;
  if (sps30.GetValues(&val) == SPS30_ERR_OK) {
    float pm25 = val.MassPM2;
    float pm10 = val.MassPM10;
    
    // Broadcast packet via long-range LoRaWAN packet
    LoRa.beginPacket();
    LoRa.print("NODE_ID:GREEN_042;PM25:");
    LoRa.print(pm25);
    LoRa.print(";PM10:");
    LoRa.print(pm10);
    LoRa.endPacket();
    
    Serial.printf("PM2.5: %.2f ug/m3 | Packet Transmitted\\n", pm25);
  }
  // Deep sleep for 15 minutes to preserve solar battery
  esp_sleep_enable_timer_wakeup(15 * 60 * 1000000ULL);
  esp_deep_sleep_start();
}`;

  // Interactive BOM Calculator State
  const [bomUnits, setBomUnits] = useState(10);
  const baseBomCostPerUnit = 28.50; // ESP32 + SPS30 + Solar Cell + 3D printed case
  const totalBomCost = (bomUnits * baseBomCostPerUnit).toFixed(2);

  // Filter innovations
  const filteredInnovations = useMemo(() => {
    return innovationsList.filter(item => {
      const q = searchQuery.toLowerCase();
      const matchesSearch = 
        item.title.toLowerCase().includes(q) ||
        item.creator.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);

      const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesTRL = selectedTRL === 'All' || item.trl.includes(selectedTRL);

      return matchesSearch && matchesCat && matchesTRL;
    });
  }, [innovationsList, searchQuery, selectedCategory, selectedTRL]);

  const handleUpvote = (id) => {
    setUpvotedIds(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleAllocateGrant = (id, amount) => {
    if (userGrantBudget >= amount) {
      setUserGrantBudget(prev => prev - amount);
      setAllocatedGrants(prev => ({
        ...prev,
        [id]: (prev[id] || 0) + amount
      }));
      setGrantFeedback(`Granted $${amount} seed support to ${id.toUpperCase()}! Remaining balance: $${userGrantBudget - amount}`);
      setTimeout(() => setGrantFeedback(null), 3500);
    } else {
      setGrantFeedback("You have reached your $500 community micro-grant token limit for this session.");
      setTimeout(() => setGrantFeedback(null), 3500);
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(esp32CodeSnippet);
    setCodeCopied(true);
    setTimeout(() => setCodeCopied(false), 2000);
  };

  const handleSubmitInno = (e) => {
    e.preventDefault();
    if (!newInnoTitle.trim() || !newInnoDesc.trim()) return;

    const collabsArr = newInnoCollabs.split(',').map(s => s.trim()).filter(Boolean);

    const newInno = {
      id: `inno-${Date.now()}`,
      title: newInnoTitle,
      creator: newInnoCreator || 'Community Inventor',
      trl: newInnoTRL,
      category: newInnoCategory,
      openSource: newInnoOpenSource,
      upvotes: 1,
      fundingRaised: '$0',
      description: newInnoDesc,
      specifications: {
        efficiency: 'Custom',
        lifespan: '20+ Years',
        estimatedCost: 'Affordable Open Hardware'
      },
      collaboratorsNeeded: collabsArr.length ? collabsArr : ['Hardware Lead', 'Field Tester']
    };

    setInnovationsList([newInno, ...innovationsList]);
    setSubmitSuccess(true);
    setTimeout(() => {
      setSubmitSuccess(false);
      setShowSubmitModal(false);
      setNewInnoTitle('');
      setNewInnoDesc('');
      setNewInnoCreator('');
      setNewInnoCollabs('');
    }, 1500);
  };

  return (
    <div className="page-container">
      {/* Header */}
      <div className="page-header">
        <div className="page-badge">
          <Cpu size={14} />
          CleanTech Open Hardware & Innovation Lab
        </div>
        <h1 className="page-title">Green Innovations Exchange</h1>
        <p className="page-subtitle">
          Discover open-source environmental blueprints, prototype schematics, IoT telemetry hardware, and direct-air-capture breakthroughs seeking collaborative developers and pilot partners.
        </p>
      </div>

      {/* Grant Allocator Token Bar */}
      <div className="card" style={{
        padding: '1.5rem',
        marginBottom: '2.5rem',
        backgroundColor: 'var(--bg-secondary)',
        border: '1px solid var(--border-accent)',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1.5rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '12px',
            backgroundColor: 'var(--primary-light)',
            color: 'var(--primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Sparkles size={24} />
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: '1.15rem' }}>
              Community Micro-Grant Voting Pool
            </div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Allocate simulated community seed grants ($100 per vote) to fund open prototypes!
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Your Remaining Grant Budget:</span>
            <strong style={{ fontSize: '1.5rem', color: 'var(--primary)', fontFamily: 'var(--font-heading)' }}>
              ${userGrantBudget}
            </strong>
          </div>
          <button
            onClick={() => setShowSubmitModal(true)}
            className="btn btn-primary"
          >
            <Plus size={18} />
            Submit Your Invention
          </button>
        </div>
      </div>

      {grantFeedback && (
        <div style={{
          backgroundColor: 'var(--primary-light)',
          color: 'var(--primary-dark)',
          border: '1px solid var(--primary)',
          borderRadius: 'var(--radius-md)',
          padding: '0.75rem 1.25rem',
          marginBottom: '1.5rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          fontWeight: 600,
          fontSize: '0.9rem',
          animation: 'pageRevealFadeUp 0.25s ease-out'
        }}>
          <CheckCircle size={18} color="var(--primary)" />
          <span>{grantFeedback}</span>
        </div>
      )}

      {/* Control Bar: Search & TRL Selector */}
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
            placeholder="Search innovations e.g. Perovskite, LoRa, Mycelium, Skimmer..."
            className="input"
            style={{ paddingLeft: '2.8rem', fontSize: '0.95rem' }}
          />
          <div style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>
            <Search size={18} />
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <select
            value={selectedTRL}
            onChange={(e) => setSelectedTRL(e.target.value)}
            className="select"
            style={{ padding: '0.55rem 0.85rem', width: 'auto' }}
          >
            <option value="All">All TRL Readiness Levels</option>
            <option value="TRL 4">TRL 4 - Lab Prototype</option>
            <option value="TRL 6">TRL 6 - Field Demo</option>
            <option value="TRL 7">TRL 7 - Operational Demo</option>
            <option value="TRL 8">TRL 8 - Complete & Qualified</option>
          </select>
        </div>
      </div>

      {/* Innovations Grid */}
      <div className="grid-3" style={{ marginBottom: '3.5rem' }}>
        {filteredInnovations.map((inno) => {
          const isUpvoted = !!upvotedIds[inno.id];
          const totalUpvotes = inno.upvotes + (isUpvoted ? 1 : 0);
          const extraGrant = allocatedGrants[inno.id] || 0;

          return (
            <div
              key={inno.id}
              className="card card-interactive"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: '1.75rem'
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                  <span className="badge badge-teal">{inno.category}</span>
                  {inno.openSource && (
                    <span className="badge badge-green" style={{ fontSize: '0.65rem' }}>
                      Open Source HW
                    </span>
                  )}
                </div>

                <h3 
                  onClick={() => setSelectedInnoModal(inno)}
                  style={{ fontSize: '1.25rem', lineHeight: 1.3, marginBottom: '0.35rem', cursor: 'pointer' }}
                  onMouseEnter={(e) => e.target.style.color = 'var(--primary)'}
                  onMouseLeave={(e) => e.target.style.color = 'var(--text-primary)'}
                >
                  {inno.title}
                </h3>

                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
                  By <strong>{inno.creator}</strong> • <span style={{ color: 'var(--primary)', fontWeight: 600 }}>{inno.trl.split('-')[0]}</span>
                </div>

                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '1.25rem' }}>
                  {inno.description}
                </p>

                {/* Specs Box */}
                {inno.specifications && (
                  <div style={{
                    padding: '0.75rem',
                    backgroundColor: 'var(--bg-tertiary)',
                    borderRadius: 'var(--radius-md)',
                    marginBottom: '1.25rem',
                    fontSize: '0.775rem'
                  }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.35rem' }}>
                      {Object.entries(inno.specifications).slice(0, 4).map(([k, v], idx) => (
                        <div key={idx}>
                          <span style={{ color: 'var(--text-muted)', textTransform: 'capitalize' }}>{k}:</span>{' '}
                          <strong>{v}</strong>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Actions */}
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
                  <button
                    onClick={() => handleUpvote(inno.id)}
                    style={{
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      color: isUpvoted ? 'var(--primary)' : 'var(--text-muted)',
                      fontWeight: isUpvoted ? 700 : 500
                    }}
                  >
                    <ThumbsUp size={15} color={isUpvoted ? 'var(--primary)' : 'currentColor'} />
                    <span>{totalUpvotes} Upvotes</span>
                  </button>

                  <div style={{ color: 'var(--accent-teal)', fontWeight: 700 }}>
                    +${extraGrant} Granted
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button
                    onClick={() => handleAllocateGrant(inno.id, 100)}
                    className="btn btn-secondary btn-sm"
                    style={{ flex: 1 }}
                    title="Allocate $100 community seed grant token"
                  >
                    Grant +$100
                  </button>
                  <button
                    onClick={() => setSelectedInnoModal(inno)}
                    className="btn btn-primary btn-sm"
                    style={{ flex: 1 }}
                  >
                    View Specs
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Open Source Hardware Blueprint & Code Sandbox */}
      <div className="card" style={{ padding: '2.5rem', marginBottom: '3.5rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
          <div>
            <span className="badge badge-green" style={{ marginBottom: '0.25rem' }}>Open CleanTech Blueprints</span>
            <h2 style={{ fontSize: '1.75rem' }}>
              DIY Solar LoRa Environmental Telemetry Node
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              Fully open-source ESP32 firmware and circuit schematics for decentralized community air quality and climate monitoring.
            </p>
          </div>

          <button
            onClick={handleCopyCode}
            className="btn btn-outline"
          >
            {codeCopied ? <CheckCircle size={16} /> : <FileText size={16} />}
            {codeCopied ? 'Code Copied!' : 'Copy Arduino Firmware'}
          </button>
        </div>

        {/* Code Snippet Box */}
        <div style={{
          backgroundColor: '#0f172a',
          color: '#e2e8f0',
          borderRadius: 'var(--radius-lg)',
          padding: '1.5rem',
          fontFamily: 'Consolas, Monaco, monospace',
          fontSize: '0.85rem',
          lineHeight: 1.5,
          overflowX: 'auto',
          maxHeight: '360px',
          border: '1px solid #334155',
          marginBottom: '2rem'
        }}>
          <pre style={{ margin: 0 }}>{esp32CodeSnippet}</pre>
        </div>

        {/* Interactive Bill of Materials (BOM) Calculator */}
        <div style={{
          backgroundColor: 'var(--bg-tertiary)',
          padding: '1.5rem',
          borderRadius: 'var(--radius-md)',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1.5rem'
        }}>
          <div>
            <h4 style={{ fontSize: '1.05rem', marginBottom: '0.25rem' }}>
              Batch Production BOM Cost Estimator
            </h4>
            <p style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>
              Calculates hardware component costs (ESP32 MCU, Sensirion SPS30, LiFePO4 battery, LoRa antenna, 3D PETG enclosure).
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '0.85rem' }}>Fleet Units:</span>
              <input
                type="number"
                min="1"
                max="500"
                value={bomUnits}
                onChange={(e) => setBomUnits(Number(e.target.value))}
                className="input"
                style={{ width: '80px', padding: '0.4rem 0.6rem' }}
              />
            </div>

            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Estimated Total Cost:</span>
              <strong style={{ fontSize: '1.4rem', color: 'var(--primary)' }}>
                ${totalBomCost}
              </strong>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginLeft: '0.25rem' }}>
                (${(totalBomCost / (bomUnits || 1)).toFixed(2)}/unit)
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Innovation Detail Modal */}
      {selectedInnoModal && (
        <div className="modal-overlay" onClick={() => setSelectedInnoModal(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '680px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem' }}>
              <div>
                <span className="badge badge-teal" style={{ marginBottom: '0.25rem' }}>
                  {selectedInnoModal.category}
                </span>
                <h2 style={{ fontSize: '1.6rem', lineHeight: 1.25 }}>
                  {selectedInnoModal.title}
                </h2>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                  Creator: <strong>{selectedInnoModal.creator}</strong> • {selectedInnoModal.trl}
                </div>
              </div>
              <button
                onClick={() => setSelectedInnoModal(null)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
              >
                <X size={20} />
              </button>
            </div>

            <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
              {selectedInnoModal.description}
            </p>

            <div style={{ marginBottom: '1.5rem' }}>
              <h4 style={{ fontSize: '0.95rem', marginBottom: '0.5rem' }}>Collaborators & Skills Needed</h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {selectedInnoModal.collaboratorsNeeded && selectedInnoModal.collaboratorsNeeded.map((collab, idx) => (
                  <span
                    key={idx}
                    style={{
                      padding: '0.35rem 0.75rem',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'var(--primary-light)',
                      color: 'var(--primary-dark)',
                      fontSize: '0.825rem',
                      fontWeight: 600
                    }}
                  >
                    {collab}
                  </span>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', borderTop: '1px solid var(--border-subtle)', paddingTop: '1.25rem' }}>
              <button
                onClick={() => {
                  setSelectedInnoModal(null);
                  setActivePage('volunteers');
                }}
                className="btn btn-primary"
                style={{ flex: 1 }}
              >
                Find Matching Engineers
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Submit Innovation Modal */}
      {showSubmitModal && (
        <div className="modal-overlay" onClick={() => setShowSubmitModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '640px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Plus size={20} color="var(--primary)" />
                <h2 style={{ fontSize: '1.4rem' }}>Submit CleanTech Innovation</h2>
              </div>
              <button
                onClick={() => setShowSubmitModal(false)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
              >
                <X size={20} />
              </button>
            </div>

            {submitSuccess ? (
              <div style={{
                padding: '2rem',
                backgroundColor: 'var(--primary-light)',
                borderRadius: 'var(--radius-lg)',
                color: 'var(--primary-dark)',
                textAlign: 'center'
              }}>
                <CheckCircle size={36} style={{ marginBottom: '0.5rem' }} />
                <h3>Innovation Published!</h3>
                <p style={{ fontSize: '0.9rem' }}>Your technology has been listed for peer review and micro-grants.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmitInno} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Technology / Invention Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={newInnoTitle}
                    onChange={(e) => setNewInnoTitle(e.target.value)}
                    placeholder="e.g. Mycelium Acoustic Bio-Insulation Panel"
                    className="input"
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                      Inventor / Lab Name
                    </label>
                    <input
                      type="text"
                      value={newInnoCreator}
                      onChange={(e) => setNewInnoCreator(e.target.value)}
                      placeholder="e.g. BioForm Labs"
                      className="input"
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                      Category
                    </label>
                    <select
                      value={newInnoCategory}
                      onChange={(e) => setNewInnoCategory(e.target.value)}
                      className="select"
                    >
                      <option value="Clean Energy">Clean Energy</option>
                      <option value="IoT & Monitoring">IoT & Monitoring</option>
                      <option value="Circular Building">Circular Building</option>
                      <option value="Carbon Removal">Carbon Removal</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Technology Readiness Level (TRL)
                  </label>
                  <select
                    value={newInnoTRL}
                    onChange={(e) => setNewInnoTRL(e.target.value)}
                    className="select"
                  >
                    <option value="TRL 3 - Proof of Concept">TRL 3 - Proof of Concept</option>
                    <option value="TRL 4 - Lab Validation">TRL 4 - Lab Validation</option>
                    <option value="TRL 6 - Field Prototype Demonstration">TRL 6 - Field Prototype Demonstration</option>
                    <option value="TRL 8 - Complete & Qualified">TRL 8 - Complete & Qualified</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Description & Environmental Specifications *
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={newInnoDesc}
                    onChange={(e) => setNewInnoDesc(e.target.value)}
                    placeholder="Describe how your hardware/software works and the emissions or material footprint averted..."
                    className="textarea"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Collaborators Needed (comma separated)
                  </label>
                  <input
                    type="text"
                    value={newInnoCollabs}
                    onChange={(e) => setNewInnoCollabs(e.target.value)}
                    placeholder="e.g. PCB Designer, Mycology Tech, Pilot Roofer"
                    className="input"
                  />
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '0.5rem' }}>
                  <button
                    type="button"
                    onClick={() => setShowSubmitModal(false)}
                    className="btn btn-secondary"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Publish Invention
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
