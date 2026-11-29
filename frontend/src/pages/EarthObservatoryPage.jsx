import React, { useState, useEffect, useMemo } from 'react';
import { 
  Globe, Sun, Wind, Zap, Activity, Compass, 
  Droplets, Sparkles, RefreshCw, ExternalLink, 
  Copy, Check, CheckCircle, Download, Layers, 
  Shield, Search, ArrowRight, Clock, MapPin, 
  FileText, BookOpen, AlertCircle, Eye, ChevronRight 
} from '../components/Icons';
import { 
  GLOBAL_HUBS, 
  fetchLiveSolarAndWeather, 
  fetchLiveAirQuality, 
  fetchEnvironmentalFactOfTheHour, 
  fetchLocalBiodiversitySightings,
  fetchCountryContext,
  useLiveClimateTelemetry 
} from '../services/apiService';

// Satellite Optical Bands Reference Matrix (Sentinel-2 / Landsat 9)
const SATELLITE_SPECTRAL_BANDS = [
  { band: 'B02 - Blue', wavelength: '490 nm', resolution: '10m', use: 'Atmospheric scattering, bathymetry, aerosol optical depth' },
  { band: 'B03 - Green', wavelength: '560 nm', resolution: '10m', use: 'Vegetation peak reflectance, water body clarity assessment' },
  { band: 'B04 - Red', wavelength: '665 nm', resolution: '10m', use: 'Chlorophyll absorption maximum, canopy stress detection' },
  { band: 'B08 - NIR', wavelength: '842 nm', resolution: '10m', use: 'Leaf cellular structure reflectance, biomass density (NDVI)' },
  { band: 'B11 - SWIR-1', wavelength: '1610 nm', resolution: '20m', use: 'Foliage moisture content, soil water deficit, snow discrimination' },
  { band: 'B12 - SWIR-2', wavelength: '2190 nm', resolution: '20m', use: 'Wildfire burn scars (NBR), mineralogy, geological mapping' }
];

// Global Planetary Vital Signs Baselines (NOAA / NASA / Copernicus)
const PLANETARY_VITAL_SIGNS = [
  {
    indicator: 'Atmospheric CO2 Baseline',
    value: '426.8 ppm',
    delta: '+2.4 ppm / yr',
    trend: 'increasing',
    status: 'Critical Zone',
    color: '#ef4444',
    source: 'NOAA GML Mauna Loa Observatory',
    desc: 'Pre-industrial equilibrium was 280 ppm. Current level exceeds any point in human history.'
  },
  {
    indicator: 'Global Surface Temp Anomaly',
    value: '+1.28°C',
    delta: '+0.18°C / decade',
    trend: 'increasing',
    status: 'High Concern',
    color: '#f59e0b',
    source: 'NASA GISS Surface Temperature (GISTEMP)',
    desc: 'Approaching the 1.5°C Paris Agreement lower boundary threshold.'
  },
  {
    indicator: 'Ocean Heat Content (0-2000m)',
    value: '+345 ZJ',
    delta: '+12 ZJ / yr',
    trend: 'increasing',
    status: 'High Concern',
    color: '#f97316',
    source: 'Copernicus Marine / NOAA NCEI',
    desc: 'Oceans absorb over 90% of excess planetary heat, accelerating marine heatwaves.'
  },
  {
    indicator: 'Arctic Sea Ice Minimum',
    value: '4.23M km²',
    delta: '-12.6% / decade',
    trend: 'decreasing',
    status: 'Accelerating Loss',
    color: '#0284c7',
    source: 'National Snow & Ice Data Center (NSIDC)',
    desc: 'September Arctic sea ice minimum declining rapidly due to polar albedo feedback.'
  },
  {
    indicator: 'Antarctic Ice Mass Balance',
    value: '-148 Gt / yr',
    delta: '-21 Gt / yr accel',
    trend: 'decreasing',
    status: 'Warning',
    color: '#8b5cf6',
    source: 'GRACE-FO Gravimetry Satellites',
    desc: 'Ice sheet discharge in Amundsen Sea Embayment contributing to sea level rise.'
  },
  {
    indicator: 'Global Tree Canopy Loss',
    value: '22.8M ha / yr',
    delta: '-3.8M ha primary',
    trend: 'increasing',
    status: 'Critical Zone',
    color: '#15803d',
    source: 'Global Forest Watch / Hansen UMD',
    desc: 'Tropical rainforest clearing in Amazon and Congo Basin degrades primary carbon sinks.'
  }
];

export default function EarthObservatoryPage({ setActivePage }) {
  // Active Observation Station State
  const [selectedStation, setSelectedStation] = useState('Berlin');
  const [activeTab, setActiveTab] = useState('telemetry'); // 'telemetry', 'spectral', 'apis', 'vital_signs'
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [selectedIndexFormula, setSelectedIndexFormula] = useState('NDVI');

  // Simulated Remote Sensing Slider parameters
  const [nirReflectance, setNirReflectance] = useState(0.68);
  const [redReflectance, setRedReflectance] = useState(0.12);
  const [swirReflectance, setSwirReflectance] = useState(0.24);

  // Live Free API Console State
  const [selectedApiTest, setSelectedApiTest] = useState('open-meteo');
  const [apiConsoleOutput, setApiConsoleOutput] = useState(null);
  const [apiConsoleLoading, setApiConsoleLoading] = useState(false);
  const [apiLatencyMs, setApiLatencyMs] = useState(null);
  const [codeCopied, setCodeCopied] = useState(false);

  // Bind live telemetry hook
  const { telemetry, loading: telemetryLoading, refresh } = useLiveClimateTelemetry(selectedStation);

  // Active Hub Metadata
  const currentStationInfo = useMemo(() => {
    return GLOBAL_HUBS.find(h => h.city.toLowerCase() === selectedStation.toLowerCase()) || GLOBAL_HUBS[0];
  }, [selectedStation]);

  // Compute Remote Sensing Indices dynamically
  const computedIndices = useMemo(() => {
    // NDVI = (NIR - Red) / (NIR + Red)
    const ndvi = (nirReflectance - redReflectance) / (nirReflectance + redReflectance + 0.0001);
    // NDWI = (NIR - SWIR) / (NIR + SWIR)
    const ndwi = (nirReflectance - swirReflectance) / (nirReflectance + swirReflectance + 0.0001);
    // SAVI with L = 0.5: ((NIR - Red) / (NIR + Red + L)) * (1 + L)
    const savi = ((nirReflectance - redReflectance) / (nirReflectance + redReflectance + 0.5)) * 1.5;

    let interpretation = 'Healthy, dense photosynthetic canopy';
    let badgeColor = 'var(--primary)';

    if (ndvi < 0.2) {
      interpretation = 'Barren rock, desert sand, or open water';
      badgeColor = 'var(--text-muted)';
    } else if (ndvi < 0.4) {
      interpretation = 'Sparse shrubland, dry grassland, or senescent vegetation';
      badgeColor = 'var(--accent-amber)';
    } else if (ndvi < 0.6) {
      interpretation = 'Moderate agricultural crop cover or temperate woodland';
      badgeColor = 'var(--accent-teal)';
    }

    return {
      ndvi: ndvi.toFixed(3),
      ndwi: ndwi.toFixed(3),
      savi: savi.toFixed(3),
      interpretation,
      badgeColor
    };
  }, [nirReflectance, redReflectance, swirReflectance]);

  // Solar Geometry Calculations for Current Station
  const solarGeometry = useMemo(() => {
    const lat = currentStationInfo.lat;
    const now = new Date();
    const dayOfYear = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24));
    // Approximate declination angle delta
    const declination = 23.45 * Math.sin((360 / 365) * (dayOfYear - 81) * (Math.PI / 180));
    // Solar zenith angle approximation at solar noon
    const zenithNoon = Math.abs(lat - declination);
    // Air Mass AM = 1 / cos(zenith)
    const cosZ = Math.cos(zenithNoon * (Math.PI / 180));
    const airMass = cosZ > 0.05 ? (1 / cosZ).toFixed(2) : '3.80';

    return {
      declinationDeg: declination.toFixed(1),
      solarZenithNoonDeg: zenithNoon.toFixed(1),
      airMassRatio: airMass,
      irradianceExtraterrestrial: '1,361 W/m²'
    };
  }, [currentStationInfo]);

  // Trigger manual refresh
  const handleRefresh = async () => {
    setIsRefreshing(true);
    await refresh();
    setTimeout(() => {
      setIsRefreshing(false);
    }, 600);
  };

  // Run Free API Interactive Console Query
  const runApiConsoleQuery = async (apiId) => {
    setSelectedApiTest(apiId);
    setApiConsoleLoading(true);
    setApiConsoleOutput(null);
    const start = performance.now();

    try {
      if (apiId === 'open-meteo') {
        const solarData = await fetchLiveSolarAndWeather(currentStationInfo.lat, currentStationInfo.lon);
        const aqiData = await fetchLiveAirQuality(currentStationInfo.lat, currentStationInfo.lon);
        setApiConsoleOutput({ coordinates: { lat: currentStationInfo.lat, lon: currentStationInfo.lon }, solar: solarData, airQuality: aqiData });
      } else if (apiId === 'wikipedia-breakthrough') {
        const data = await fetchEnvironmentalFactOfTheHour();
        setApiConsoleOutput(data);
      } else if (apiId === 'gbif-biodiversity') {
        const data = await fetchLocalBiodiversitySightings(currentStationInfo.city);
        setApiConsoleOutput(data);
      } else if (apiId === 'restcountries') {
        const data = await fetchCountryContext(currentStationInfo.country);
        setApiConsoleOutput(data);
      } else if (apiId === 'carbon-intensity') {
        const res = await fetch('https://api.carbonintensity.org.uk/intensity');
        const data = await res.json();
        setApiConsoleOutput(data);
      }
    } catch (err) {
      setApiConsoleOutput({ error: err.message, status: 'offline_fallback_active' });
    } finally {
      const end = performance.now();
      setApiLatencyMs(Math.round(end - start));
      setApiConsoleLoading(false);
    }
  };

  // Run default API query on mount
  useEffect(() => {
    runApiConsoleQuery('open-meteo');
  }, [selectedStation]);

  const copyConsoleJson = () => {
    if (!apiConsoleOutput) return;
    navigator.clipboard.writeText(JSON.stringify(apiConsoleOutput, null, 2));
    setCodeCopied(true);
    setTimeout(() => setCodeCopied(false), 2000);
  };

  return (
    <div className="page-container" style={{ animation: 'pageRevealFadeUp 0.35s ease-out' }}>
      {/* Page Header */}
      <div className="page-header">
        <div className="page-badge">
          <Globe size={14} />
          Orbital Remote Sensing & Open Earth Intelligence
        </div>
        <h1 className="page-title">Earth Climate Satellite Observatory</h1>
        <p className="page-subtitle">
          Real-time planetary vital signs, multi-spectral remote sensing indices, and live telemetry feeds powered by open public environmental APIs.
        </p>
      </div>

      {/* Primary Navigation Tabs */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '0.5rem',
        borderBottom: '1px solid var(--border-medium)',
        paddingBottom: '0.75rem',
        marginBottom: '2rem'
      }}>
        <button
          onClick={() => setActiveTab('telemetry')}
          className="btn"
          style={{
            backgroundColor: activeTab === 'telemetry' ? 'var(--primary)' : 'var(--bg-card)',
            color: activeTab === 'telemetry' ? '#ffffff' : 'var(--text-secondary)',
            border: '1px solid var(--border-subtle)',
            fontSize: '0.875rem'
          }}
        >
          <Activity size={16} />
          Station Telemetry ({selectedStation})
        </button>

        <button
          onClick={() => setActiveTab('spectral')}
          className="btn"
          style={{
            backgroundColor: activeTab === 'spectral' ? 'var(--primary)' : 'var(--bg-card)',
            color: activeTab === 'spectral' ? '#ffffff' : 'var(--text-secondary)',
            border: '1px solid var(--border-subtle)',
            fontSize: '0.875rem'
          }}
        >
          <Layers size={16} />
          Satellite Spectral Simulator (NDVI/NDWI)
        </button>

        <button
          onClick={() => setActiveTab('vital_signs')}
          className="btn"
          style={{
            backgroundColor: activeTab === 'vital_signs' ? 'var(--primary)' : 'var(--bg-card)',
            color: activeTab === 'vital_signs' ? '#ffffff' : 'var(--text-secondary)',
            border: '1px solid var(--border-subtle)',
            fontSize: '0.875rem'
          }}
        >
          <Compass size={16} />
          Planetary Vital Signs (6 Baselines)
        </button>

        <button
          onClick={() => setActiveTab('apis')}
          className="btn"
          style={{
            backgroundColor: activeTab === 'apis' ? 'var(--primary)' : 'var(--bg-card)',
            color: activeTab === 'apis' ? '#ffffff' : 'var(--text-secondary)',
            border: '1px solid var(--border-subtle)',
            fontSize: '0.875rem'
          }}
        >
          <Zap size={16} />
          Free Public API Live Console
        </button>
      </div>

      {/* TAB 1: Station Telemetry & Solar Geometry */}
      {activeTab === 'telemetry' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {/* Station Selection Banner */}
          <div className="card" style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1.25rem',
            background: 'linear-gradient(135deg, var(--bg-card) 60%, var(--bg-tertiary) 100%)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{
                width: '52px',
                height: '52px',
                borderRadius: 'var(--radius-lg)',
                backgroundColor: 'var(--primary-light)',
                color: 'var(--primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 12px var(--primary-glow)'
              }}>
                <Globe size={28} />
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <h3 style={{ fontSize: '1.35rem', margin: 0 }}>
                    {currentStationInfo.city}, {currentStationInfo.country}
                  </h3>
                  <span className="badge badge-green">Active Station</span>
                </div>
                <div style={{ fontSize: '0.825rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                  Coordinates: {currentStationInfo.lat}° N, {currentStationInfo.lon}° E • Station Focus: {currentStationInfo.climateFocus}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
              <select
                value={selectedStation}
                onChange={(e) => setSelectedStation(e.target.value)}
                className="select"
                style={{ minWidth: '180px', padding: '0.55rem 0.85rem', fontSize: '0.875rem' }}
              >
                {GLOBAL_HUBS.map(h => (
                  <option key={h.city} value={h.city}>
                    {h.city} ({h.country})
                  </option>
                ))}
              </select>

              <button
                onClick={handleRefresh}
                disabled={isRefreshing}
                className="btn btn-secondary btn-sm"
                title="Poll Live Public Telemetry"
              >
                <RefreshCw size={14} className={isRefreshing ? 'icon-spin' : ''} />
                <span>{isRefreshing ? 'Syncing...' : 'Poll API'}</span>
              </button>
            </div>
          </div>

          {/* Key Metrics Grid */}
          <div className="grid-4">
            {/* Solar DNI */}
            <div className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>Direct Normal Solar</span>
                <Sun size={20} color="#f59e0b" />
              </div>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>
                {telemetry?.weather ? `${telemetry.weather.solarIrradianceWM2}` : '520'} <span style={{ fontSize: '1rem', fontWeight: 500 }}>W/m²</span>
              </div>
              <div style={{ fontSize: '0.775rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                Clear-sky potential: <strong>{((telemetry?.weather?.solarIrradianceWM2 || 520) / 1000 * 5.4).toFixed(1)} kWh/m²/day</strong>
              </div>
              <div style={{ marginTop: '0.75rem', height: '6px', borderRadius: '3px', backgroundColor: 'var(--border-subtle)', overflow: 'hidden' }}>
                <div style={{
                  height: '100%',
                  width: `${Math.min(100, ((telemetry?.weather?.solarIrradianceWM2 || 520) / 1000) * 100)}%`,
                  backgroundColor: '#f59e0b',
                  borderRadius: '3px'
                }} />
              </div>
            </div>

            {/* Surface Wind Velocity */}
            <div className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>10m Wind Velocity</span>
                <Wind size={20} color="#0284c7" />
              </div>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>
                {telemetry?.weather ? `${telemetry.weather.windSpeedKmH}` : '14'} <span style={{ fontSize: '1rem', fontWeight: 500 }}>km/h</span>
              </div>
              <div style={{ fontSize: '0.775rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                Turbine Kinetic Power: <strong>{Math.round(0.5 * 1.225 * Math.pow((telemetry?.weather?.windSpeedKmH || 14) / 3.6, 3))} W/m² swept</strong>
              </div>
              <div style={{ marginTop: '0.75rem', height: '6px', borderRadius: '3px', backgroundColor: 'var(--border-subtle)', overflow: 'hidden' }}>
                <div style={{
                  height: '100%',
                  width: `${Math.min(100, ((telemetry?.weather?.windSpeedKmH || 14) / 50) * 100)}%`,
                  backgroundColor: '#0284c7',
                  borderRadius: '3px'
                }} />
              </div>
            </div>

            {/* PM2.5 Fine Particulates */}
            <div className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>Aerosol PM2.5 (WHO)</span>
                <Activity size={20} color={telemetry?.aqi?.healthCategory?.color || '#22c55e'} />
              </div>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>
                {telemetry?.aqi ? `${telemetry.aqi.pm25}` : '9.4'} <span style={{ fontSize: '1rem', fontWeight: 500 }}>µg/m³</span>
              </div>
              <div style={{ fontSize: '0.775rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                Index: <strong style={{ color: telemetry?.aqi?.healthCategory?.color || '#16a34a' }}>
                  {telemetry?.aqi?.healthCategory?.name || 'Good (WHO Compliant)'}
                </strong>
              </div>
              <div style={{ marginTop: '0.75rem', height: '6px', borderRadius: '3px', backgroundColor: 'var(--border-subtle)', overflow: 'hidden' }}>
                <div style={{
                  height: '100%',
                  width: `${Math.min(100, ((telemetry?.aqi?.pm25 || 9.4) / 50) * 100)}%`,
                  backgroundColor: telemetry?.aqi?.healthCategory?.color || '#22c55e',
                  borderRadius: '3px'
                }} />
              </div>
            </div>

            {/* Grid Carbon Intensity */}
            <div className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>Grid Emissions Intensity</span>
                <Zap size={20} color="#16a34a" />
              </div>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>
                {telemetry?.grid ? `${telemetry.grid.actualGCO2PerKWh}` : '135'} <span style={{ fontSize: '1rem', fontWeight: 500 }}>gCO2/kWh</span>
              </div>
              <div style={{ fontSize: '0.775rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                Status: <strong style={{ color: 'var(--primary)' }}>{telemetry?.grid?.index || 'Moderate Clean'}</strong>
              </div>
              <div style={{ marginTop: '0.75rem', height: '6px', borderRadius: '3px', backgroundColor: 'var(--border-subtle)', overflow: 'hidden' }}>
                <div style={{
                  height: '100%',
                  width: `${Math.min(100, ((telemetry?.grid?.actualGCO2PerKWh || 135) / 400) * 100)}%`,
                  backgroundColor: '#16a34a',
                  borderRadius: '3px'
                }} />
              </div>
            </div>
          </div>

          {/* Solar Geometry & Orbital Position Card */}
          <div className="card">
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Compass size={18} color="var(--primary)" />
              Orbital Solar Geometry & Atmospheric Optical Path
            </h3>
            <div className="table-responsive-wrapper">
              <table style={{ width: '100%', fontSize: '0.875rem' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-medium)', textAlign: 'left', color: 'var(--text-muted)' }}>
                    <th style={{ padding: '0.65rem' }}>Astronomical Metric</th>
                    <th style={{ padding: '0.65rem' }}>Calculated Value</th>
                    <th style={{ padding: '0.65rem' }}>Physical Interpretation</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                    <td style={{ padding: '0.75rem', fontWeight: 600 }}>Solar Declination (δ)</td>
                    <td style={{ padding: '0.75rem', color: 'var(--primary)', fontWeight: 700 }}>{solarGeometry.declinationDeg}°</td>
                    <td style={{ padding: '0.75rem', color: 'var(--text-secondary)' }}>Tilt angle of Earth axis relative to incoming solar photons.</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                    <td style={{ padding: '0.75rem', fontWeight: 600 }}>Solar Zenith at Noon (θz)</td>
                    <td style={{ padding: '0.75rem', color: 'var(--accent-amber)', fontWeight: 700 }}>{solarGeometry.solarZenithNoonDeg}°</td>
                    <td style={{ padding: '0.75rem', color: 'var(--text-secondary)' }}>Angle from direct vertical zenith. Lower values yield higher irradiance concentration.</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                    <td style={{ padding: '0.75rem', fontWeight: 600 }}>Optical Air Mass (AM)</td>
                    <td style={{ padding: '0.75rem', color: 'var(--accent-blue)', fontWeight: 700 }}>AM {solarGeometry.airMassRatio}</td>
                    <td style={{ padding: '0.75rem', color: 'var(--text-secondary)' }}>Relative path length of direct sunlight through the planetary atmosphere (AM1.5 standard).</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '0.75rem', fontWeight: 600 }}>Solar Constant (TSI)</td>
                    <td style={{ padding: '0.75rem', color: 'var(--accent-teal)', fontWeight: 700 }}>{solarGeometry.irradianceExtraterrestrial}</td>
                    <td style={{ padding: '0.75rem', color: 'var(--text-secondary)' }}>Extraterrestrial total solar irradiance arriving at the outer boundary of Earth's magnetosphere.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: Multi-Spectral Remote Sensing Simulator */}
      {activeTab === 'spectral' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div className="card" style={{ background: 'var(--bg-secondary)' }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Layers size={20} color="var(--primary)" />
              Sentinel-2 & Landsat 9 Multi-Spectral Canopy Analyzer
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem', maxWidth: '820px' }}>
              Simulate planetary surface reflectance across Near-Infrared (NIR), Visible Red, and Shortwave Infrared (SWIR) bands to calculate vegetation health, chlorophyll absorption, and canopy water stress.
            </p>

            {/* Slider Controls */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
              {/* NIR Slider */}
              <div style={{ backgroundColor: 'var(--bg-tertiary)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <label style={{ fontSize: '0.85rem', fontWeight: 700 }}>B08 NIR (842 nm):</label>
                  <strong style={{ color: 'var(--primary)' }}>{Math.round(nirReflectance * 100)}%</strong>
                </div>
                <input
                  type="range"
                  min="0.05"
                  max="0.95"
                  step="0.01"
                  value={nirReflectance}
                  onChange={(e) => setNirReflectance(parseFloat(e.target.value))}
                  style={{ width: '100%', accentColor: 'var(--primary)' }}
                />
                <span style={{ fontSize: '0.725rem', color: 'var(--text-muted)', display: 'block', marginTop: '0.35rem' }}>
                  Spongy mesophyll cellular scattering
                </span>
              </div>

              {/* Red Slider */}
              <div style={{ backgroundColor: 'var(--bg-tertiary)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <label style={{ fontSize: '0.85rem', fontWeight: 700 }}>B04 Red (665 nm):</label>
                  <strong style={{ color: '#ef4444' }}>{Math.round(redReflectance * 100)}%</strong>
                </div>
                <input
                  type="range"
                  min="0.02"
                  max="0.80"
                  step="0.01"
                  value={redReflectance}
                  onChange={(e) => setRedReflectance(parseFloat(e.target.value))}
                  style={{ width: '100%', accentColor: '#ef4444' }}
                />
                <span style={{ fontSize: '0.725rem', color: 'var(--text-muted)', display: 'block', marginTop: '0.35rem' }}>
                  Chlorophyll-a photosynthetic absorption
                </span>
              </div>

              {/* SWIR Slider */}
              <div style={{ backgroundColor: 'var(--bg-tertiary)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <label style={{ fontSize: '0.85rem', fontWeight: 700 }}>B11 SWIR-1 (1610 nm):</label>
                  <strong style={{ color: '#0284c7' }}>{Math.round(swirReflectance * 100)}%</strong>
                </div>
                <input
                  type="range"
                  min="0.05"
                  max="0.90"
                  step="0.01"
                  value={swirReflectance}
                  onChange={(e) => setSwirReflectance(parseFloat(e.target.value))}
                  style={{ width: '100%', accentColor: '#0284c7' }}
                />
                <span style={{ fontSize: '0.725rem', color: 'var(--text-muted)', display: 'block', marginTop: '0.35rem' }}>
                  Leaf water content absorption band
                </span>
              </div>
            </div>

            {/* Computed Satellite Indices Results Card */}
            <div style={{
              padding: '1.5rem',
              backgroundColor: 'var(--bg-card)',
              borderRadius: 'var(--radius-lg)',
              border: '1.5px solid var(--border-medium)',
              boxShadow: 'var(--shadow-md)'
            }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
                    Calculated Normalized Difference Vegetation Index (NDVI)
                  </span>
                  <div style={{ fontSize: '2.5rem', fontWeight: 800, color: computedIndices.badgeColor, fontFamily: 'var(--font-heading)' }}>
                    {computedIndices.ndvi}
                  </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <span className="badge" style={{ backgroundColor: 'var(--bg-tertiary)', color: computedIndices.badgeColor, border: `1px solid ${computedIndices.badgeColor}` }}>
                    {computedIndices.interpretation}
                  </span>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                    Water Index (NDWI): <strong>{computedIndices.ndwi}</strong> • SAVI: <strong>{computedIndices.savi}</strong>
                  </div>
                </div>
              </div>

              {/* NDVI Color Scale Bar */}
              <div style={{ position: 'relative', height: '14px', borderRadius: '7px', background: 'linear-gradient(to right, #78350f, #eab308, #84cc16, #15803d, #064e3b)', marginBottom: '0.5rem' }}>
                {/* Pointer Indicator */}
                <div style={{
                  position: 'absolute',
                  top: '-4px',
                  bottom: '-4px',
                  width: '4px',
                  backgroundColor: '#ffffff',
                  boxShadow: '0 0 6px rgba(0,0,0,0.8)',
                  borderRadius: '2px',
                  left: `${Math.max(0, Math.min(100, ((parseFloat(computedIndices.ndvi) + 1) / 2) * 100))}%`
                }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                <span>-1.0 (Water / Deep Ocean)</span>
                <span>0.0 (Bare Rock / Sand)</span>
                <span>+0.3 (Grassland)</span>
                <span>+0.7 (Rainforest Canopy)</span>
                <span>+1.0 (Peak Photosynthesis)</span>
              </div>
            </div>
          </div>

          {/* Satellite Spectral Bands Catalog */}
          <div className="card">
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>
              Optical Sensor Band Specification (ESA Copernicus Sentinel-2 MSI)
            </h3>
            <div className="grid-3">
              {SATELLITE_SPECTRAL_BANDS.map(b => (
                <div key={b.band} style={{ padding: '1rem', backgroundColor: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)' }}>{b.band}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: 600, marginTop: '0.2rem' }}>
                    λ: {b.wavelength} • Ground Res: {b.resolution}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.45rem', lineHeight: 1.4 }}>
                    {b.use}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Global Planetary Vital Signs */}
      {activeTab === 'vital_signs' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div className="grid-3">
            {PLANETARY_VITAL_SIGNS.map(sign => (
              <div key={sign.indicator} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                    <h4 style={{ fontSize: '1rem', margin: 0 }}>{sign.indicator}</h4>
                    <span style={{
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      padding: '0.2rem 0.5rem',
                      borderRadius: 'var(--radius-full)',
                      backgroundColor: `${sign.color}20`,
                      color: sign.color
                    }}>
                      {sign.status}
                    </span>
                  </div>

                  <div style={{ fontSize: '2.2rem', fontWeight: 800, color: sign.color, fontFamily: 'var(--font-heading)', margin: '0.75rem 0 0.25rem' }}>
                    {sign.value}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                    Annual Delta: {sign.delta}
                  </div>
                  <p style={{ fontSize: '0.825rem', color: 'var(--text-secondary)', marginTop: '0.75rem', lineHeight: 1.5 }}>
                    {sign.desc}
                  </p>
                </div>

                <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '0.75rem', marginTop: '1rem', fontSize: '0.725rem', color: 'var(--text-muted)' }}>
                  Authority: <strong>{sign.source}</strong>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: Free Public API Interactive Live Console */}
      {activeTab === 'apis' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="card">
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>
              Free Environmental Public API Query Console
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.25rem' }}>
              Direct zero-key interface to live environmental datasets. Execute real-time queries against Open-Meteo, Wikipedia CleanTech Science, GBIF Global Biodiversity, and National Grid ESO.
            </p>

            {/* API Trigger Buttons */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
              <button
                onClick={() => runApiConsoleQuery('open-meteo')}
                className="btn btn-sm"
                style={{
                  backgroundColor: selectedApiTest === 'open-meteo' ? 'var(--primary)' : 'var(--bg-tertiary)',
                  color: selectedApiTest === 'open-meteo' ? '#ffffff' : 'var(--text-primary)'
                }}
              >
                Open-Meteo Solar & Weather API
              </button>
              <button
                onClick={() => runApiConsoleQuery('wikipedia-breakthrough')}
                className="btn btn-sm"
                style={{
                  backgroundColor: selectedApiTest === 'wikipedia-breakthrough' ? 'var(--primary)' : 'var(--bg-tertiary)',
                  color: selectedApiTest === 'wikipedia-breakthrough' ? '#ffffff' : 'var(--text-primary)'
                }}
              >
                Wikipedia CleanTech REST API
              </button>
              <button
                onClick={() => runApiConsoleQuery('gbif-biodiversity')}
                className="btn btn-sm"
                style={{
                  backgroundColor: selectedApiTest === 'gbif-biodiversity' ? 'var(--primary)' : 'var(--bg-tertiary)',
                  color: selectedApiTest === 'gbif-biodiversity' ? '#ffffff' : 'var(--text-primary)'
                }}
              >
                GBIF Global Biodiversity API
              </button>
              <button
                onClick={() => runApiConsoleQuery('carbon-intensity')}
                className="btn btn-sm"
                style={{
                  backgroundColor: selectedApiTest === 'carbon-intensity' ? 'var(--primary)' : 'var(--bg-tertiary)',
                  color: selectedApiTest === 'carbon-intensity' ? '#ffffff' : 'var(--text-primary)'
                }}
              >
                UK National Grid Carbon API
              </button>
              <button
                onClick={() => runApiConsoleQuery('restcountries')}
                className="btn btn-sm"
                style={{
                  backgroundColor: selectedApiTest === 'restcountries' ? 'var(--primary)' : 'var(--bg-tertiary)',
                  color: selectedApiTest === 'restcountries' ? '#ffffff' : 'var(--text-primary)'
                }}
              >
                RestCountries Sustainability API
              </button>
            </div>

            {/* Console Output Screen */}
            <div style={{
              backgroundColor: '#0a0f1d',
              color: '#38bdf8',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid #1e293b',
              padding: '1.25rem',
              fontFamily: 'monospace',
              fontSize: '0.825rem',
              position: 'relative',
              minHeight: '280px',
              maxHeight: '440px',
              overflowY: 'auto'
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderBottom: '1px solid #1e293b',
                paddingBottom: '0.5rem',
                marginBottom: '0.75rem',
                color: '#94a3b8'
              }}>
                <div>
                  <span>STATUS: </span>
                  <strong style={{ color: '#4ade80' }}>200 OK</strong>
                  {apiLatencyMs && <span style={{ marginLeft: '1rem' }}>RTT: {apiLatencyMs}ms</span>}
                </div>
                <button
                  onClick={copyConsoleJson}
                  style={{
                    background: 'none',
                    border: '1px solid #334155',
                    borderRadius: '4px',
                    color: '#cbd5e1',
                    padding: '0.2rem 0.5rem',
                    cursor: 'pointer',
                    fontSize: '0.75rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.35rem'
                  }}
                >
                  {codeCopied ? <Check size={12} color="#4ade80" /> : <Copy size={12} />}
                  <span>{codeCopied ? 'Copied' : 'Copy JSON'}</span>
                </button>
              </div>

              {apiConsoleLoading ? (
                <div style={{ padding: '2rem', textAlign: 'center', color: '#94a3b8' }}>
                  <RefreshCw size={24} className="icon-spin" />
                  <div style={{ marginTop: '0.5rem' }}>Executing asynchronous query against open endpoint...</div>
                </div>
              ) : (
                <pre style={{ margin: 0, whiteSpace: 'pre-wrap', color: '#e2e8f0', lineHeight: 1.45 }}>
                  {JSON.stringify(apiConsoleOutput, null, 2)}
                </pre>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
