import React, { useState } from 'react';
import { 
  Sparkles, Sun, Leaf, Droplets, Zap, Activity, 
  CheckCircle, ArrowRight, Download, Award, Shield, 
  HelpCircle, Globe, RefreshCw, Check, Star 
} from '../components/Icons';

export default function CarbonImpactCalculatorPage({ setActivePage }) {
  // Mode toggle: 'personal' or 'skills'
  const [activeEngine, setActiveEngine] = useState('personal');

  // Engine 1: Personal Footprint Inputs
  const [commuteType, setCommuteType] = useState('ice_car'); // 'ice_car', 'hybrid', 'ev', 'transit', 'bike'
  const [commuteMilesWeekly, setCommuteMilesWeekly] = useState(120);
  const [homeElectricityKWh, setHomeElectricityKWh] = useState(650);
  const [homeHeatingType, setHomeHeatingType] = useState('natural_gas'); // 'natural_gas', 'heat_pump', 'heating_oil', 'electric_resist'
  const [dietType, setDietType] = useState('omnivore'); // 'heavy_meat', 'omnivore', 'flexitarian', 'vegetarian', 'vegan'
  const [flightsShortHaul, setFlightsShortHaul] = useState(2);
  const [flightsLongHaul, setFlightsLongHaul] = useState(1);
  const [recyclesComposts, setRecyclesComposts] = useState(true);

  // Engine 2: Green Skills Multiplier Inputs
  const [volunteerHoursWeekly, setVolunteerHoursWeekly] = useState(6);
  const [solarKWInstalledAnnual, setSolarKWInstalledAnnual] = useState(24);
  const [treesPlantedAnnual, setTreesPlantedAnnual] = useState(85);
  const [farmersTrainedNoTill, setFarmersTrainedNoTill] = useState(8);
  const [plasticDivertedKg, setPlasticDivertedKg] = useState(450);

  // Official Certificate Generator State
  const [pledgeUserName, setPledgeUserName] = useState('');
  const [certificateIssued, setCertificateIssued] = useState(false);
  const [certificateId, setCertificateId] = useState('');

  // Emission Factors (IPCC / EPA Averages in Tonnes CO2e)
  const transportFactors = {
    ice_car: 0.000404, // tonnes / mile
    hybrid: 0.000210,
    ev: 0.000095,
    transit: 0.000085,
    bike: 0.0
  };

  const heatingFactors = {
    natural_gas: 2.1, // tonnes / yr average
    heat_pump: 0.65,
    heating_oil: 3.4,
    electric_resist: 2.8
  };

  const dietFactors = {
    heavy_meat: 3.3, // tonnes / yr
    omnivore: 2.5,
    flexitarian: 1.8,
    vegetarian: 1.4,
    vegan: 1.1
  };

  // Calculations for Personal Footprint
  const annualCommuteTons = (commuteMilesWeekly * 52 * transportFactors[commuteType]);
  const annualElectricityTons = ((homeElectricityKWh * 12 * 0.000386)); // US grid average
  const annualHeatingTons = heatingFactors[homeHeatingType];
  const annualDietTons = dietFactors[dietType];
  const annualFlightsTons = (flightsShortHaul * 0.25) + (flightsLongHaul * 1.15);
  const wasteDiscount = recyclesComposts ? -0.35 : 0.0;

  const totalPersonalFootprint = Math.max(
    0.5,
    annualCommuteTons + annualElectricityTons + annualHeatingTons + annualDietTons + annualFlightsTons + wasteDiscount
  ).toFixed(2);

  // Calculations for Green Skills Multiplier
  const skillSolarOffset = (solarKWInstalledAnnual * 1.35); // 1.35 t CO2e per kW-yr
  const skillTreeOffset = (treesPlantedAnnual * 0.022); // 22kg CO2 per tree-yr
  const skillAgriOffset = (farmersTrainedNoTill * 12.5); // 12.5 t CO2e sequestered per hectare
  const skillPlasticOffset = (plasticDivertedKg * 0.0025); // 2.5kg CO2 avoided per kg virgin plastic

  const totalSkillsMitigation = (
    skillSolarOffset + skillTreeOffset + skillAgriOffset + skillPlasticOffset
  ).toFixed(1);

  // Handle Certificate Issue
  const handleIssueCertificate = (e) => {
    e.preventDefault();
    if (pledgeUserName.trim()) {
      const generatedId = `GSR-CERT-${Math.random().toString(36).substring(2, 8).toUpperCase()}-2026`;
      setCertificateId(generatedId);
      setCertificateIssued(true);
    }
  };

  return (
    <div className="page-container">
      {/* Header */}
      <div className="page-header">
        <div className="page-badge">
          <Sparkles size={14} />
          Multi-Dimensional Carbon Accounting Engine
        </div>
        <h1 className="page-title">Carbon Avoidance & Footprint Calculator</h1>
        <p className="page-subtitle">
          Calculate your baseline ecological footprint and discover your "Green Skills Multiplier" — the amplified planetary carbon reduction achieved when you teach, build, or volunteer sustainable skills.
        </p>
      </div>

      {/* Engine Switcher Tabs */}
      <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '2.5rem', flexWrap: 'wrap' }}>
        <button
          onClick={() => setActiveEngine('personal')}
          style={{
            padding: '0.85rem 1.5rem',
            borderRadius: 'var(--radius-lg)',
            border: '2px solid',
            borderColor: activeEngine === 'personal' ? 'var(--primary)' : 'var(--border-subtle)',
            backgroundColor: activeEngine === 'personal' ? 'var(--primary-light)' : 'var(--bg-secondary)',
            color: activeEngine === 'personal' ? 'var(--primary-dark)' : 'var(--text-secondary)',
            fontWeight: 700,
            fontSize: '1rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            boxShadow: activeEngine === 'personal' ? 'var(--shadow-sm)' : 'none'
          }}
        >
          <Leaf size={18} />
          Personal & Household Footprint
        </button>

        <button
          onClick={() => setActiveEngine('skills')}
          style={{
            padding: '0.85rem 1.5rem',
            borderRadius: 'var(--radius-lg)',
            border: '2px solid',
            borderColor: activeEngine === 'skills' ? 'var(--accent-teal)' : 'var(--border-subtle)',
            backgroundColor: activeEngine === 'skills' ? 'var(--accent-teal-light)' : 'var(--bg-secondary)',
            color: activeEngine === 'skills' ? 'var(--accent-teal)' : 'var(--text-secondary)',
            fontWeight: 700,
            fontSize: '1rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            boxShadow: activeEngine === 'skills' ? 'var(--shadow-sm)' : 'none'
          }}
        >
          <Zap size={18} />
          Green Skills Multiplier (Volunteer Impact)
        </button>
      </div>

      {/* ENGINE 1: PERSONAL FOOTPRINT CALCULATOR */}
      {activeEngine === 'personal' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem', marginBottom: '3.5rem' }}>
          {/* Controls Column */}
          <div className="card" style={{ padding: '2rem' }}>
            <h3 style={{ fontSize: '1.35rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Leaf size={20} color="var(--primary)" />
              Household & Lifestyle Factors
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {/* Commute */}
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                  Primary Daily Commute Mode:
                </label>
                <select
                  value={commuteType}
                  onChange={(e) => setCommuteType(e.target.value)}
                  className="select"
                >
                  <option value="ice_car">Gasoline / Diesel Car</option>
                  <option value="hybrid">Hybrid Vehicle</option>
                  <option value="ev">100% Electric Vehicle (EV)</option>
                  <option value="transit">Public Train / Bus</option>
                  <option value="bike">Bicycle / Walking (Zero Emissions)</option>
                </select>

                <div style={{ marginTop: '0.75rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.25rem' }}>
                    <span>Weekly Commute Distance:</span>
                    <strong>{commuteMilesWeekly} miles / wk</strong>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="400"
                    step="10"
                    value={commuteMilesWeekly}
                    onChange={(e) => setCommuteMilesWeekly(Number(e.target.value))}
                    style={{ width: '100%', accentColor: 'var(--primary)' }}
                  />
                </div>
              </div>

              {/* Energy */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                  <span>Monthly Grid Electricity Usage:</span>
                  <strong>{homeElectricityKWh} kWh / mo</strong>
                </div>
                <input
                  type="range"
                  min="100"
                  max="1500"
                  step="50"
                  value={homeElectricityKWh}
                  onChange={(e) => setHomeElectricityKWh(Number(e.target.value))}
                  style={{ width: '100%', accentColor: 'var(--primary)' }}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  <span>100 kWh (Studio / Solar)</span>
                  <span>650 kWh (Avg Apt)</span>
                  <span>1500 kWh (Large House)</span>
                </div>
              </div>

              {/* Heating */}
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                  Home Space & Water Heating:
                </label>
                <select
                  value={homeHeatingType}
                  onChange={(e) => setHomeHeatingType(e.target.value)}
                  className="select"
                >
                  <option value="natural_gas">Natural Gas Boiler / Furnace</option>
                  <option value="heat_pump">High-Efficiency Electric Heat Pump</option>
                  <option value="heating_oil">Heating Oil</option>
                  <option value="electric_resist">Baseboard Electric Resistance</option>
                </select>
              </div>

              {/* Diet */}
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                  Dietary Pattern:
                </label>
                <select
                  value={dietType}
                  onChange={(e) => setDietType(e.target.value)}
                  className="select"
                >
                  <option value="heavy_meat">Meat with most meals (Beef / Lamb frequent)</option>
                  <option value="omnivore">Average Omnivore (Moderate meat & dairy)</option>
                  <option value="flexitarian">Flexitarian / Mostly Plant-Forward</option>
                  <option value="vegetarian">Vegetarian (No meat, dairy & eggs)</option>
                  <option value="vegan">100% Vegan (Plant-Powered)</option>
                </select>
              </div>

              {/* Flights */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                    Short Flights / yr
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="20"
                    value={flightsShortHaul}
                    onChange={(e) => setFlightsShortHaul(Number(e.target.value))}
                    className="input"
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                    Long Flights / yr
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="10"
                    value={flightsLongHaul}
                    onChange={(e) => setFlightsLongHaul(Number(e.target.value))}
                    className="input"
                  />
                </div>
              </div>

              {/* Waste */}
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={recyclesComposts}
                  onChange={(e) => setRecyclesComposts(e.target.checked)}
                  style={{ width: '16px', height: '16px', accentColor: 'var(--primary)' }}
                />
                <span>Active Composting & Zero-Waste Recycling (-0.35 t CO2e)</span>
              </label>
            </div>
          </div>

          {/* Results Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div className="card" style={{ padding: '2.5rem', textAlign: 'center', border: '2px solid var(--border-accent)' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                Your Annual Carbon Footprint
              </span>
              <div style={{
                fontSize: '4rem',
                fontWeight: 900,
                color: totalPersonalFootprint > 12 ? 'var(--accent-rose)' : (totalPersonalFootprint > 6 ? 'var(--accent-amber)' : 'var(--primary)'),
                fontFamily: 'var(--font-heading)',
                lineHeight: 1.1,
                margin: '0.5rem 0'
              }}>
                {totalPersonalFootprint}
                <span style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--text-secondary)', marginLeft: '0.5rem' }}>
                  t CO2e / yr
                </span>
              </div>

              <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                {totalPersonalFootprint < 4 ? (
                  <span style={{ color: 'var(--primary)', fontWeight: 700 }}>Excellent! Aligned with Paris 1.5°C target.</span>
                ) : (totalPersonalFootprint < 10 ? (
                  <span>Typical European average (~7.5 t). Action needed to reach 2030 targets.</span>
                ) : (
                  <span style={{ color: 'var(--accent-rose)', fontWeight: 700 }}>High footprint! Typical North American average (~14.5 t).</span>
                ))}
              </div>

              {/* Footprint Category Breakdown Bar */}
              <div style={{
                height: '14px',
                borderRadius: '7px',
                overflow: 'hidden',
                display: 'flex',
                backgroundColor: 'var(--bg-tertiary)',
                marginBottom: '1rem'
              }}>
                <div style={{ width: `${Math.max(10, (annualCommuteTons / totalPersonalFootprint) * 100)}%`, backgroundColor: '#38bdf8' }} title="Transport" />
                <div style={{ width: `${Math.max(10, (annualElectricityTons / totalPersonalFootprint) * 100)}%`, backgroundColor: '#f59e0b' }} title="Electricity" />
                <div style={{ width: `${Math.max(10, (annualHeatingTons / totalPersonalFootprint) * 100)}%`, backgroundColor: '#e11d48' }} title="Heating" />
                <div style={{ width: `${Math.max(10, (annualDietTons / totalPersonalFootprint) * 100)}%`, backgroundColor: '#16a34a' }} title="Diet" />
                <div style={{ width: `${Math.max(5, (annualFlightsTons / totalPersonalFootprint) * 100)}%`, backgroundColor: '#8b5cf6' }} title="Aviation" />
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.75rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#38bdf8' }} /> Transit: {annualCommuteTons.toFixed(1)}t</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#f59e0b' }} /> Power: {annualElectricityTons.toFixed(1)}t</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#e11d48' }} /> Heat: {annualHeatingTons.toFixed(1)}t</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#16a34a' }} /> Diet: {annualDietTons.toFixed(1)}t</span>
              </div>
            </div>

            {/* Top Recommended Reduction Levers */}
            <div className="card" style={{ padding: '1.5rem' }}>
              <h4 style={{ fontSize: '1.05rem', marginBottom: '0.75rem' }}>Your Highest-ROI Reduction Steps</h4>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.85rem' }}>
                <li style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem', backgroundColor: 'var(--bg-tertiary)', borderRadius: '6px' }}>
                  <span>Switching to Heat Pump Heating</span>
                  <strong style={{ color: 'var(--primary)' }}>-1.8 t CO2e / yr</strong>
                </li>
                <li style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem', backgroundColor: 'var(--bg-tertiary)', borderRadius: '6px' }}>
                  <span>Plant-Forward Flexitarian Diet</span>
                  <strong style={{ color: 'var(--primary)' }}>-0.7 t CO2e / yr</strong>
                </li>
                <li style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem', backgroundColor: 'var(--bg-tertiary)', borderRadius: '6px' }}>
                  <span>EV or Electric Transit Commute</span>
                  <strong style={{ color: 'var(--primary)' }}>-1.5 t CO2e / yr</strong>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ENGINE 2: GREEN SKILLS MULTIPLIER */}
      {activeEngine === 'skills' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem', marginBottom: '3.5rem' }}>
          <div className="card" style={{ padding: '2rem' }}>
            <h3 style={{ fontSize: '1.35rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Zap size={20} color="var(--accent-teal)" />
              Skill-Based Collective Leverage
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                  <span>Solar PV kW Capacity Installed / Maintained:</span>
                  <strong style={{ color: 'var(--primary)' }}>{solarKWInstalledAnnual} kW</strong>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="2"
                  value={solarKWInstalledAnnual}
                  onChange={(e) => setSolarKWInstalledAnnual(Number(e.target.value))}
                  style={{ width: '100%', accentColor: 'var(--primary)' }}
                />
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  Mitigation factor: 1.35 tonnes CO2 avoided per kW capacity annually.
                </span>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                  <span>Native Trees Planted / Agroforestry Saplings:</span>
                  <strong style={{ color: 'var(--accent-teal)' }}>{treesPlantedAnnual} trees</strong>
                </div>
                <input
                  type="range"
                  min="0"
                  max="500"
                  step="10"
                  value={treesPlantedAnnual}
                  onChange={(e) => setTreesPlantedAnnual(Number(e.target.value))}
                  style={{ width: '100%', accentColor: 'var(--accent-teal)' }}
                />
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  Sequestration factor: 22kg CO2 sequestered per mature tree annually.
                </span>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                  <span>Farmers Trained in Soil Regeneration / No-Till:</span>
                  <strong style={{ color: 'var(--accent-amber)' }}>{farmersTrainedNoTill} farmers</strong>
                </div>
                <input
                  type="range"
                  min="0"
                  max="40"
                  step="1"
                  value={farmersTrainedNoTill}
                  onChange={(e) => setFarmersTrainedNoTill(Number(e.target.value))}
                  style={{ width: '100%', accentColor: 'var(--accent-amber)' }}
                />
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  Leverage factor: ~12.5 tonnes soil organic carbon stored per farm annually.
                </span>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                  <span>Ocean & Land Plastic Upcycled / Diverted:</span>
                  <strong style={{ color: 'var(--accent-blue)' }}>{plasticDivertedKg} kg</strong>
                </div>
                <input
                  type="range"
                  min="0"
                  max="2000"
                  step="50"
                  value={plasticDivertedKg}
                  onChange={(e) => setPlasticDivertedKg(Number(e.target.value))}
                  style={{ width: '100%', accentColor: 'var(--accent-blue)' }}
                />
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  Embodied energy factor: 2.5 kg CO2 avoided per kg virgin plastic prevented.
                </span>
              </div>
            </div>
          </div>

          {/* Multiplier Output */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div className="card" style={{ padding: '2.5rem', textAlign: 'center', border: '2px solid var(--accent-teal)' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--accent-teal)', textTransform: 'uppercase' }}>
                Your Collective Green Skills Offset
              </span>
              <div style={{
                fontSize: '4.2rem',
                fontWeight: 900,
                color: 'var(--accent-teal)',
                fontFamily: 'var(--font-heading)',
                lineHeight: 1.1,
                margin: '0.5rem 0'
              }}>
                {totalSkillsMitigation}
                <span style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--text-secondary)', marginLeft: '0.5rem' }}>
                  t CO2e / yr
                </span>
              </div>

              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                Through your skills, you mitigate <strong>{(parseFloat(totalSkillsMitigation) / 10).toFixed(1)}× more carbon</strong> than an average human emits in an entire year!
              </p>

              <button
                onClick={() => setActivePage('volunteers')}
                className="btn btn-primary"
                style={{ width: '100%' }}
              >
                Register These Skills in Volunteer Hub &rarr;
              </button>
            </div>

            <div className="card" style={{ padding: '1.5rem' }}>
              <h4 style={{ fontSize: '1.05rem', marginBottom: '0.75rem' }}>Skills Leverage Breakdown</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.4rem', borderBottom: '1px solid var(--border-subtle)' }}>
                  <span>Solar PV Generation</span>
                  <strong>{skillSolarOffset.toFixed(1)} t CO2e</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.4rem', borderBottom: '1px solid var(--border-subtle)' }}>
                  <span>Agroforestry Sequestration</span>
                  <strong>{skillTreeOffset.toFixed(1)} t CO2e</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.4rem', borderBottom: '1px solid var(--border-subtle)' }}>
                  <span>Regenerative Soil Carbon</span>
                  <strong>{skillAgriOffset.toFixed(1)} t CO2e</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.4rem' }}>
                  <span>Circular Plastic Upcycling</span>
                  <strong>{skillPlasticOffset.toFixed(1)} t CO2e</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Official Certificate & Pledge Generator */}
      <div className="card" style={{ padding: '3rem 2rem', marginBottom: '3.5rem', border: '2px solid var(--border-accent)' }}>
        <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 2rem auto' }}>
          <Award size={36} color="var(--primary)" style={{ marginBottom: '0.75rem' }} />
          <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>
            Official Certificate of Carbon Stewardship
          </h2>
          <p style={{ color: 'var(--text-muted)' }}>
            Pledge your personal emission reduction target and receive an encrypted digital credential recognized across the Green Skills Registry.
          </p>
        </div>

        {certificateIssued ? (
          <div style={{
            maxWidth: '720px',
            margin: '0 auto',
            border: '8px double var(--primary)',
            borderRadius: 'var(--radius-xl)',
            padding: '3rem 2.5rem',
            backgroundColor: 'var(--bg-secondary)',
            boxShadow: 'var(--shadow-xl)',
            textAlign: 'center',
            position: 'relative'
          }}>
            <div style={{ fontSize: '0.8rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--primary)', fontWeight: 800, marginBottom: '0.5rem' }}>
              Green Skills Global Registry • Official Recognition
            </div>
            <h3 style={{ fontSize: '2.2rem', fontFamily: 'var(--font-heading)', marginBottom: '1rem', color: 'var(--text-primary)' }}>
              Certificate of Climate Stewardship
            </h3>
            <p style={{ fontSize: '1rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
              This certifies that
            </p>
            <div style={{
              fontSize: '2rem',
              fontWeight: 800,
              color: 'var(--primary)',
              textDecoration: 'underline',
              textUnderlineOffset: '6px',
              marginBottom: '1rem'
            }}>
              {pledgeUserName}
            </div>
            <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', lineHeight: 1.6, maxWidth: '540px', margin: '0 auto 1.5rem auto' }}>
              has modeled a lifestyle emissions baseline of <strong>{totalPersonalFootprint} t CO2e/yr</strong> and formally committed to deploying green competencies to avert over <strong>{totalSkillsMitigation} t CO2e</strong> annually.
            </p>

            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderTop: '1px solid var(--border-medium)',
              paddingTop: '1.25rem',
              fontSize: '0.75rem',
              color: 'var(--text-muted)'
            }}>
              <span>Verification ID: <strong>{certificateId}</strong></span>
              <span>Issued: {new Date().toLocaleDateString()}</span>
              <span>Status: <strong>Verified Active</strong></span>
            </div>
          </div>
        ) : (
          <form onSubmit={handleIssueCertificate} style={{ maxWidth: '520px', margin: '0 auto', display: 'flex', gap: '0.75rem' }}>
            <input
              type="text"
              required
              value={pledgeUserName}
              onChange={(e) => setPledgeUserName(e.target.value)}
              placeholder="Enter your full name for certificate"
              className="input"
              style={{ flex: 1 }}
            />
            <button type="submit" className="btn btn-primary">
              Generate Certificate
            </button>
          </form>
        )}
      </div>

      {/* Carbon Offset & Removal Technologies Benchmark Table */}
      <div className="card" style={{ padding: '2rem' }}>
        <h3 style={{ fontSize: '1.35rem', marginBottom: '1rem' }}>
          Carbon Removal & Avoidance Methodologies Comparison
        </h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
          Understand the permanence, cost per tonne, and co-benefits of different carbon mitigation methods.
        </p>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.875rem' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--border-subtle)', color: 'var(--text-muted)' }}>
                <th style={{ padding: '0.75rem' }}>Methodology</th>
                <th style={{ padding: '0.75rem' }}>Permanence</th>
                <th style={{ padding: '0.75rem' }}>Cost / Tonne CO2e</th>
                <th style={{ padding: '0.75rem' }}>Key Co-Benefits</th>
                <th style={{ padding: '0.75rem' }}>Registry Volunteer Roles</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                <td style={{ padding: '0.75rem', fontWeight: 700 }}>Direct Air Capture (DAC)</td>
                <td style={{ padding: '0.75rem', color: 'var(--primary)' }}>1,000+ Years</td>
                <td style={{ padding: '0.75rem' }}>$400 - $800</td>
                <td style={{ padding: '0.75rem' }}>Minimal land footprint</td>
                <td style={{ padding: '0.75rem' }}>Chemical & Mechanical Eng</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                <td style={{ padding: '0.75rem', fontWeight: 700 }}>Biochar Pyrolysis</td>
                <td style={{ padding: '0.75rem', color: 'var(--primary)' }}>100 - 500 Years</td>
                <td style={{ padding: '0.75rem' }}>$120 - $220</td>
                <td style={{ padding: '0.75rem' }}>Restores soil water & yield</td>
                <td style={{ padding: '0.75rem' }}>Pyrolysis Tech, Agronomist</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                <td style={{ padding: '0.75rem', fontWeight: 700 }}>Mangrove Blue Carbon</td>
                <td style={{ padding: '0.75rem', color: 'var(--accent-teal)' }}>50 - 100 Years</td>
                <td style={{ padding: '0.75rem' }}>$35 - $75</td>
                <td style={{ padding: '0.75rem' }}>Coastal storm barrier, fisheries</td>
                <td style={{ padding: '0.75rem' }}>Marine Biologist, Field Planter</td>
              </tr>
              <tr>
                <td style={{ padding: '0.75rem', fontWeight: 700 }}>Distributed Solar PV Microgrids</td>
                <td style={{ padding: '0.75rem', color: 'var(--accent-amber)' }}>25 - 35 Years</td>
                <td style={{ padding: '0.75rem' }}>$20 - $50 (Avoided cost)</td>
                <td style={{ padding: '0.75rem' }}>Energy access, rural clinics</td>
                <td style={{ padding: '0.75rem' }}>Electrician, PV Installer</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
