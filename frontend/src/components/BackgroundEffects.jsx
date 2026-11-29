import React, { useState, useEffect, useRef } from 'react';
import { 
  Leaf, Sun, Wind, Droplets, Sparkles, Eye, 
  X, Check, ChevronDown, ChevronUp, Layers, Settings, 
  Heart, Globe, Shield 
} from './Icons';

// High-resolution curated environmental nature and clean-tech backgrounds
export const BACKGROUND_SCENES = [
  {
    id: 'forest',
    title: 'Ancient Rainforest Canopy & Biosphere',
    category: 'Regenerative Ecology',
    url: 'https://images.unsplash.com/photo-1511497584788-87676104235f?auto=format&fit=crop&w=2000&q=80',
    primaryColor: '#16a34a',
    particleType: 'leaves',
    caption: 'Temperate forest carbon sink with active micro-biodiversity'
  },
  {
    id: 'solar',
    title: 'Desert Solar Photovoltaic Array at Golden Hour',
    category: 'Clean Energy',
    url: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=2000&q=80',
    primaryColor: '#f59e0b',
    particleType: 'photons',
    caption: 'Utility-scale bifacial solar tracker modules harvesting solar photons'
  },
  {
    id: 'wind',
    title: 'Offshore Wind Turbines over Ocean Horizon',
    category: 'Renewable Power',
    url: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=2000&q=80',
    primaryColor: '#0284c7',
    particleType: 'breeze',
    caption: '15MW offshore direct-drive wind turbines in open ocean wind shear'
  },
  {
    id: 'agriculture',
    title: 'Terraced Regenerative Agroforestry & Valleys',
    category: 'Sustainable Agriculture',
    url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=2000&q=80',
    primaryColor: '#15803d',
    particleType: 'spores',
    caption: 'Multi-strata agroforestry swales retaining rainfall runoff'
  },
  {
    id: 'cleantech',
    title: 'Modern Net-Zero Green Architecture & Living Facades',
    category: 'Circular Building',
    url: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=2000&q=80',
    primaryColor: '#0d9488',
    particleType: 'leaves',
    caption: 'Biophilic vertical urban farm integrated into passive envelope'
  }
];

export default function BackgroundEffects({ theme = 'light' }) {
  const [selectedSceneId, setSelectedSceneId] = useState('forest');
  const [opacityLevel, setOpacityLevel] = useState(0.12);
  const [particleDensity, setParticleDensity] = useState('medium'); // 'off', 'low', 'medium', 'high'
  const [auroraEnabled, setAuroraEnabled] = useState(true);
  const [showControlsDrawer, setShowControlsDrawer] = useState(false);

  // Synthesized Web Audio API nature soundscape
  const [soundscapeActive, setSoundscapeActive] = useState(false);
  const [soundscapeType, setSoundscapeType] = useState('breeze'); // 'breeze', 'rain', 'stream'
  const [volumeLevel, setVolumeLevel] = useState(25);
  const audioContextRef = useRef(null);
  const noiseNodeRef = useRef(null);
  const gainNodeRef = useRef(null);

  const canvasRef = useRef(null);
  const currentScene = BACKGROUND_SCENES.find(s => s.id === selectedSceneId) || BACKGROUND_SCENES[0];

  // Initialize or Toggle Web Audio API Synthesized Nature Soundscape
  useEffect(() => {
    if (!soundscapeActive) {
      if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
        try {
          audioContextRef.current.suspend();
        } catch (e) {
          // ignore
        }
      }
      return;
    }

    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!audioContextRef.current) {
        audioContextRef.current = new AudioCtx();
      }

      const ctx = audioContextRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      // Generate brown/pink noise buffer for wind breeze
      const bufferSize = ctx.sampleRate * 2;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let lastOut = 0.0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        output[i] = (lastOut + 0.02 * white) / 1.02; // Brown noise formula
        lastOut = output[i];
        output[i] *= 3.5;
      }

      const whiteNoise = ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;
      whiteNoise.loop = true;

      // Filter for gentle air flow
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(soundscapeType === 'rain' ? 800 : 420, ctx.currentTime);

      const gainNode = ctx.createGain();
      gainNode.gain.setValueAtTime((volumeLevel / 100) * 0.12, ctx.currentTime);

      whiteNoise.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(ctx.destination);

      whiteNoise.start();
      noiseNodeRef.current = whiteNoise;
      gainNodeRef.current = gainNode;
    } catch (err) {
      console.warn('Web Audio nature soundscape not supported in this browser context.');
    }

    return () => {
      if (noiseNodeRef.current) {
        try { noiseNodeRef.current.stop(); } catch (e) {}
      }
    };
  }, [soundscapeActive, soundscapeType]);

  // Adjust volume dynamically
  useEffect(() => {
    if (gainNodeRef.current && audioContextRef.current) {
      gainNodeRef.current.gain.setValueAtTime((volumeLevel / 100) * 0.12, audioContextRef.current.currentTime);
    }
  }, [volumeLevel]);

  // Particle Animation Loop
  useEffect(() => {
    if (particleDensity === 'off') return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const counts = { low: 20, medium: 42, high: 75 };
    const numParticles = counts[particleDensity] || 42;

    // Generate particle population with varied physics
    const particles = [];
    for (let i = 0; i < numParticles; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 5 + 2.5,
        speedX: (Math.random() - 0.3) * 0.8,
        speedY: Math.random() * 0.7 + 0.3,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 1.5,
        opacity: Math.random() * 0.5 + 0.2,
        color: currentScene.primaryColor,
        waveOffset: Math.random() * Math.PI * 2
      });
    }

    let frame = 0;
    const render = () => {
      frame += 0.02;
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.x += p.speedX + Math.sin(frame + p.waveOffset) * 0.4;
        p.y += p.speedY;
        p.rotation += p.rotationSpeed;

        // Wrap around viewport boundaries
        if (p.y > height + 20) {
          p.y = -20;
          p.x = Math.random() * width;
        }
        if (p.x > width + 20) p.x = -20;
        if (p.x < -20) p.x = width + 20;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.globalAlpha = p.opacity * (theme === 'dark' ? 0.6 : 0.85);

        // Draw organic leaf / photon shape
        if (currentScene.particleType === 'photons') {
          // Solar glow circle with corona
          const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, p.size * 1.8);
          grad.addColorStop(0, 'rgba(251, 191, 36, 0.95)');
          grad.addColorStop(0.5, 'rgba(245, 158, 11, 0.4)');
          grad.addColorStop(1, 'rgba(245, 158, 11, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 1.8, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Curved organic flora leaf
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.bezierCurveTo(p.size, -p.size / 2, p.size, p.size / 2, 0, p.size);
          ctx.bezierCurveTo(-p.size, p.size / 2, -p.size, -p.size / 2, 0, -p.size);
          ctx.fill();

          // Leaf center vein line
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(0, -p.size * 0.7);
          ctx.lineTo(0, p.size * 0.7);
          ctx.stroke();
        }

        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [particleDensity, currentScene, theme]);

  return (
    <div style={{ position: 'relative' }}>
      {/* Scenic Background Image Layer */}
      <div 
        className="bg-scenic-overlay"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          zIndex: -1,
          pointerEvents: 'none'
        }}
      >
        <img
          src={currentScene.url}
          alt={currentScene.title}
          className="bg-scenic-image"
          style={{
            opacity: opacityLevel * (theme === 'dark' ? 0.6 : 1),
            transform: 'scale(1.02)'
          }}
        />

        {/* Dynamic Theme Gradient Vignette */}
        <div className="bg-gradient-vignette" />

        {/* Floating Aurora Atmospheric Orbs */}
        {auroraEnabled && (
          <>
            <div
              className="aurora-orb aurora-orb-green"
              style={{
                top: '-15%',
                left: '-10%',
                width: '650px',
                height: '650px',
                animationDuration: '10s'
              }}
            />
            <div
              className="aurora-orb aurora-orb-teal"
              style={{
                top: '25%',
                right: '-15%',
                width: '750px',
                height: '750px',
                animationDuration: '13s'
              }}
            />
            <div
              className="aurora-orb aurora-orb-amber"
              style={{
                bottom: '-20%',
                left: '25%',
                width: '800px',
                height: '800px',
                animationDuration: '16s'
              }}
            />
          </>
        )}

        {/* Particle Canvas */}
        {particleDensity !== 'off' && (
          <canvas
            ref={canvasRef}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              pointerEvents: 'none'
            }}
          />
        )}
      </div>

      {/* Floating Theme & Background Atmosphere Controls Toggle */}
      <button
        onClick={() => setShowControlsDrawer(prev => !prev)}
        title="Customize Background Scenery & Atmosphere"
        style={{
          position: 'fixed',
          bottom: '1.5rem',
          left: '1.5rem',
          zIndex: 90,
          display: 'flex',
          alignItems: 'center',
          gap: '0.45rem',
          padding: '0.55rem 0.95rem',
          borderRadius: 'var(--radius-full)',
          backgroundColor: 'var(--bg-secondary)',
          color: 'var(--text-secondary)',
          border: '1px solid var(--border-medium)',
          boxShadow: 'var(--shadow-lg)',
          cursor: 'pointer',
          fontSize: '0.825rem',
          fontWeight: 600,
          backdropFilter: 'blur(8px)',
          transition: 'all var(--transition-fast)'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = 'var(--primary)';
          e.currentTarget.style.color = 'var(--primary)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = 'var(--border-medium)';
          e.currentTarget.style.color = 'var(--text-secondary)';
        }}
      >
        <Sparkles size={16} color="var(--primary)" />
        <span>Scene & Effects</span>
      </button>

      {/* Expandable Scenery Customizer Drawer */}
      {showControlsDrawer && (
        <div style={{
          position: 'fixed',
          bottom: '4.8rem',
          left: '1.5rem',
          zIndex: 99,
          width: '350px',
          backgroundColor: 'var(--bg-card)',
          border: '1px solid var(--border-medium)',
          borderRadius: 'var(--radius-xl)',
          padding: '1.5rem',
          boxShadow: 'var(--shadow-xl)',
          animation: 'pageRevealFadeUp 0.25s ease-out',
          backdropFilter: 'blur(16px)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Layers size={18} color="var(--primary)" />
              <h4 style={{ fontSize: '1rem', margin: 0 }}>Atmosphere & Scenery</h4>
            </div>
            <button
              onClick={() => setShowControlsDrawer(false)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
            >
              <X size={18} />
            </button>
          </div>

          {/* Select Scene Gallery */}
          <div style={{ marginBottom: '1.25rem' }}>
            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
              Ecological Theme:
            </label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              {BACKGROUND_SCENES.map((scene) => {
                const isSelected = selectedSceneId === scene.id;
                return (
                  <button
                    key={scene.id}
                    onClick={() => setSelectedSceneId(scene.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.55rem 0.75rem',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid',
                      borderColor: isSelected ? 'var(--primary)' : 'var(--border-subtle)',
                      backgroundColor: isSelected ? 'var(--primary-light)' : 'var(--bg-tertiary)',
                      color: isSelected ? 'var(--primary-dark)' : 'var(--text-primary)',
                      cursor: 'pointer',
                      fontSize: '0.825rem',
                      fontWeight: isSelected ? 700 : 500,
                      textAlign: 'left',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    <div>
                      <div>{scene.title.split('&')[0]}</div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{scene.category}</div>
                    </div>
                    {isSelected && <Check size={14} color="var(--primary)" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Opacity Slider */}
          <div style={{ marginBottom: '1.25rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
              <span>Scenery Opacity:</span>
              <strong style={{ color: 'var(--text-primary)' }}>{Math.round(opacityLevel * 100)}%</strong>
            </div>
            <input
              type="range"
              min="0.04"
              max="0.32"
              step="0.02"
              value={opacityLevel}
              onChange={(e) => setOpacityLevel(Number(e.target.value))}
              style={{ width: '100%', accentColor: 'var(--primary)' }}
            />
          </div>

          {/* Particle Density */}
          <div style={{ marginBottom: '1.25rem' }}>
            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
              Drifting Leaf / Photon Particles:
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.25rem' }}>
              {['off', 'low', 'medium', 'high'].map((dens) => (
                <button
                  key={dens}
                  onClick={() => setParticleDensity(dens)}
                  style={{
                    padding: '0.35rem',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid',
                    borderColor: particleDensity === dens ? 'var(--primary)' : 'var(--border-subtle)',
                    backgroundColor: particleDensity === dens ? 'var(--primary)' : 'var(--bg-tertiary)',
                    color: particleDensity === dens ? 'white' : 'var(--text-secondary)',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    textTransform: 'capitalize',
                    cursor: 'pointer'
                  }}
                >
                  {dens}
                </button>
              ))}
            </div>
          </div>

          {/* Aurora Glow Toggle */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '0.75rem', borderTop: '1px solid var(--border-subtle)' }}>
            <span style={{ fontSize: '0.825rem', color: 'var(--text-secondary)' }}>
              Aurora Light Orbs:
            </span>
            <input
              type="checkbox"
              checked={auroraEnabled}
              onChange={(e) => setAuroraEnabled(e.target.checked)}
              style={{ width: '16px', height: '16px', accentColor: 'var(--primary)', cursor: 'pointer' }}
            />
          </div>

          {/* Synthesized Nature Soundscape Simulator */}
          <div style={{ marginTop: '1rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border-subtle)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <span style={{ fontSize: '0.825rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                Synthesized Nature Soundscape:
              </span>
              <button
                onClick={() => setSoundscapeActive(!soundscapeActive)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: soundscapeActive ? 'var(--primary)' : 'var(--text-muted)',
                  fontWeight: 700,
                  fontSize: '0.75rem',
                  cursor: 'pointer'
                }}
              >
                {soundscapeActive ? 'Active' : 'Muted'}
              </button>
            </div>

            {soundscapeActive && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.4rem' }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.4rem 0.6rem',
                  backgroundColor: 'var(--primary-light)',
                  borderRadius: 'var(--radius-md)'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '2px', height: '16px' }}>
                    <div className="soundwave-bar" />
                    <div className="soundwave-bar" />
                    <div className="soundwave-bar" />
                    <div className="soundwave-bar" />
                    <div className="soundwave-bar" />
                  </div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--primary-dark)', fontWeight: 600 }}>
                    {soundscapeType === 'rain' ? 'Rain On Forest Canopy' : 'Pacific Ocean Breeze'}
                  </span>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Volume:</span>
                  <input
                    type="range"
                    min="5"
                    max="80"
                    value={volumeLevel}
                    onChange={(e) => setVolumeLevel(Number(e.target.value))}
                    style={{ width: '120px', accentColor: 'var(--primary)' }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
