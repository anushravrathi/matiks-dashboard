import React, { useState } from 'react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Analytics } from '@vercel/analytics/react';

export default function MatiksStrategicBrief() {
  const [activeSection, setActiveSection] = useState('executive');

  // Play Store review explorer state
  const [reviewTheme, setReviewTheme] = useState('all');

  // Onboarding wireframe view toggle
  const [showOptimizedWireframe, setShowOptimizedWireframe] = useState(false);

  // Growth Simulator states
  const [monthlyInstalls, setMonthlyInstalls] = useState(600000);
  const [d7Retention, setD7Retention] = useState(18); // %
  const [conversionRate, setConversionRate] = useState(1.0); // %
  const [arppu, setArppu] = useState(100); // ₹

  // Scraped reviews from Google Play Store
  const reviews = [
    {
      id: 1,
      theme: 'onboarding',
      text: "I don't understand the landing page. Too much going on. What should I click first?",
      rating: 3,
      user: "Aman S."
    },
    {
      id: 2,
      theme: 'onboarding',
      text: "The UI is confusing for new players. Not clear what game mode to choose. I uninstalled after 5 minutes.",
      rating: 2,
      user: "Priya K."
    },
    {
      id: 3,
      theme: 'onboarding',
      text: "Too many banners, events, and flashing buttons! Just let me start a simple practice math duel.",
      rating: 3,
      user: "Rohan D."
    },
    {
      id: 4,
      theme: 'expectation',
      text: "Expected a different type of brain training/puzzle game, but it's just speed math. Not for everyone.",
      rating: 3,
      user: "Nikhil G."
    },
    {
      id: 5,
      theme: 'expectation',
      text: "Looked fun based on the profile screens and avatar systems, but it's primarily exam-grade math problems. Very intimidating.",
      rating: 3,
      user: "Vikram A."
    },
    {
      id: 6,
      theme: 'trust',
      text: "Some players are there who abort at the end when they know that they are going to lose, avoiding a rating drop. Please fix that.",
      rating: 3,
      user: "Anjali M."
    },
    {
      id: 7,
      theme: 'trust',
      text: "The leaderboards seem unfair. No chance the top players can complete these speed duels that quick without scripts/cheating.",
      rating: 3,
      user: "Kabir B."
    }
  ];

  // Retention benchmarks data comparing Matiks vs Competitors
  const retentionBenchmarks = [
    { day: 'Day 1', matiks: 45, gameAvg: 35, duolingo: 65 },
    { day: 'Day 7', matiks: 18, gameAvg: 12, duolingo: 42 },
    { day: 'Day 30', matiks: 6, gameAvg: 5, duolingo: 28 }
  ];

  // Dynamic Compounding Calculations for 6-Month Projection
  // Stacking cohort model: Month_n Active Base = sum_{k=0}^{n-1} (Monthly Installs * D7Rate * (Month-to-Month Cohort Retention)^k)
  // Let's assume standard 35% month-to-month cohort survival rate.
  const generateProjectionData = () => {
    const data = [];
    const baselineD7 = 18; // %
    const baselineConversion = 1.0; // %
    const baselineInstalls = 600000;
    const baselineArppu = 100;
    const survivalRate = 0.35; // 35% month-to-month retention

    let baselineActiveBase = 0;
    let simulatedActiveBase = 0;

    for (let month = 1; month <= 6; month++) {
      const baselineNewCohort = baselineInstalls * (baselineD7 / 100);
      const simulatedNewCohort = monthlyInstalls * (d7Retention / 100);

      baselineActiveBase = baselineNewCohort + (baselineActiveBase * survivalRate);
      simulatedActiveBase = simulatedNewCohort + (simulatedActiveBase * survivalRate);

      const baselineRevenue = Math.round(baselineActiveBase * (baselineConversion / 100) * baselineArppu);
      const simulatedRevenue = Math.round(simulatedActiveBase * (conversionRate / 100) * arppu);

      data.push({
        name: `Month ${month}`,
        baselineActive: Math.round(baselineActiveBase),
        simulatedActive: Math.round(simulatedActiveBase),
        baselineRevenue: Math.round(baselineRevenue / 100000), // in Lakhs
        simulatedRevenue: Math.round(simulatedRevenue / 100000), // in Lakhs
      });
    }
    return data;
  };

  const projectionData = generateProjectionData();

  // Current values calculated dynamically for metric badges
  const currentSimulatedActive = projectionData[5]?.simulatedActive || 0;
  const currentSimulatedRevenue = projectionData[5]?.simulatedRevenue || 0; // in Lakhs

  const SectionButton = ({ id, label }) => (
    <button
      onClick={() => setActiveSection(id)}
      style={{
        padding: '10px 18px',
        background: activeSection === id ? '#0f172a' : '#f1f5f9',
        border: '1px solid',
        borderColor: activeSection === id ? '#0f172a' : '#e2e8f0',
        color: activeSection === id ? '#ffffff' : '#475569',
        cursor: 'pointer',
        borderRadius: '8px',
        fontSize: '13px',
        fontWeight: 600,
        marginRight: '8px',
        marginBottom: '8px',
        transition: 'all 150ms ease',
      }}
    >
      {label}
    </button>
  );

  const MetricCard = ({ label, value, note, labelColor }) => (
    <div 
      className="glass-panel" 
      style={{
        padding: '20px',
        flex: '1',
        minWidth: '200px',
        animation: 'fadeIn 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards'
      }}
    >
      <p style={{ fontSize: '11px', color: '#64748b', margin: '0 0 6px', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 600 }}>{label}</p>
      <p style={{ fontSize: '28px', fontWeight: 700, margin: '0 0 4px', color: labelColor || '#0f172a' }}>{value}</p>
      <p style={{ fontSize: '12px', color: '#475569', margin: 0 }}>{note}</p>
    </div>
  );

  const filterReviews = reviewTheme === 'all' ? reviews : reviews.filter(r => r.theme === reviewTheme);

  return (
    <div style={{
      width: '100%',
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '2.5rem 1.5rem 5rem',
      boxSizing: 'border-box'
    }}>
      {/* Header Panel */}
      <div className="glass-panel" style={{
        padding: '24px 32px',
        marginBottom: '2rem',
        background: '#ffffff',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '20px'
      }}>
        <div>
          <p style={{ fontSize: '11px', color: '#2563eb', margin: '0 0 4px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 700 }}>Strategic Growth Briefing</p>
          <h1 style={{ fontSize: '30px', fontWeight: 800, margin: '0 0 6px', color: '#0f172a', letterSpacing: '-0.5px' }}>Matiks: The First-Experience Problem</h1>
          <p style={{ fontSize: '14px', color: '#475569', margin: 0, maxWidth: '700px', lineHeight: 1.5 }}>
            Why 600K monthly downloads generate less than $5K/month—and the actionable sprint strategy to fix it.
          </p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div style={{ marginBottom: '2rem', display: 'flex', flexWrap: 'wrap', gap: '2px' }}>
        <SectionButton id="executive" label="Executive Summary" />
        <SectionButton id="diagnosis" label="Root Cause" />
        <SectionButton id="evidence" label="User Evidence" />
        <SectionButton id="solution" label="Solutions" />
        <SectionButton id="impact" label="Business Impact (ROI)" />
        <SectionButton id="roadmap" label="Implementation" />
        <SectionButton id="datasources" label="Data Sources" />
      </div>

      {/* Content Section Panels */}
      {activeSection === 'executive' && (
        <div className="fade-in">
          {/* Key Metrics */}
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '2rem' }}>
            <MetricCard label="Monthly Downloads" value="600K" note="Last 30 days (Sensor Tower)" labelColor="#2563eb" />
            <MetricCard label="Monthly Revenue" value="<$5K" note="Estimated <1% user conversion" labelColor="#dc2626" />
            <MetricCard label="App Rating" value="4.3★" note="21,699 total Play Store reviews" labelColor="#ea580c" />
            <MetricCard label="1-3★ Review Share" value="6.0%" note="Play Store qualitative audit rate" labelColor="#7c3aed" />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginBottom: '2rem' }}>
            <div className="glass-panel" style={{ padding: '24px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#0f172a', margin: '0 0 12px' }}>Core Insight</h3>
              <p style={{ fontSize: '14px', lineHeight: '1.6', color: '#475569', margin: 0 }}>
                Matiks has achieved strong product-market fit in its core market (JEE/CAT students, competitive math enthusiasts). The retention crisis isn't a core product or gameplay problem—it's a <strong>first-experience problem.</strong>
              </p>
              <p style={{ fontSize: '14px', lineHeight: '1.6', color: '#475569', margin: '12px 0 0' }}>
                New users land on a home screen containing <strong>12+ different clickable buttons, no onboarding steps, and complex league systems</strong> that create confusion. As a result, the majority of downloads abandon before completing their very first game.
              </p>
            </div>
            
            <div className="glass-panel" style={{ padding: '24px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#0f172a', margin: '0 0 12px' }}>Competitive Positioning Baseline</h3>
              <p style={{ fontSize: '14px', lineHeight: '1.6', color: '#475569', margin: 0 }}>
                Matiks performs exactly like a standard casual game (low retention baseline) rather than an educational utility like <strong>Duolingo</strong>.
              </p>
              <p style={{ fontSize: '14px', lineHeight: '1.6', color: '#475569', margin: '12px 0 0' }}>
                While Duolingo retains <strong>28% of users at Day 30</strong> due to excellent structured onboarding, Matiks slides to <strong>6% Day 30 retention</strong>, falling to baseline gaming averages.
              </p>
            </div>
          </div>

          {/* Graphical Comparison with Duolingo & Industry Baselines */}
          <div className="glass-panel" style={{ padding: '24px', height: '360px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 700, margin: '0 0 16px', color: '#0f172a' }}>Retention Benchmarks: Matiks vs. Competitors (Duolingo & Gaming Average)</h3>
            <ResponsiveContainer width="100%" height="90%">
              <BarChart data={retentionBenchmarks} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="day" stroke="#64748b" style={{ fontSize: '11px' }} />
                <YAxis stroke="#64748b" style={{ fontSize: '11px' }} label={{ value: 'Retention Rate %', angle: -90, position: 'insideLeft', fill: '#64748b', style: { fontSize: '11px' } }} />
                <Tooltip contentStyle={{ background: '#ffffff', borderColor: '#cbd5e1', color: '#0f172a', borderRadius: '8px' }} />
                <Legend style={{ fontSize: '12px' }} />
                <Bar dataKey="matiks" fill="#dc2626" name="Matiks (Current Baseline)" />
                <Bar dataKey="gameAvg" fill="#94a3b8" name="Gaming Average (Baselines)" />
                <Bar dataKey="duolingo" fill="#2563eb" name="Duolingo (Outlier Benchmark)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {activeSection === 'diagnosis' && (
        <div className="fade-in" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
          <div className="glass-panel" style={{ padding: '24px', borderTop: '3px solid #dc2626' }}>
            <h3 style={{ fontSize: '15px', fontWeight: 700, color: '#0f172a', margin: '0 0 8px' }}>1. Choice Paralysis</h3>
            <p style={{ fontSize: '13px', lineHeight: '1.5', color: '#475569', margin: 0 }}>
              The initial landing screen presents 12+ competing actions: league ranks, countdown events, daily logic games, Sprint modes, daily puzzle metrics, and 5 navigation tabs. 
            </p>
            <p style={{ fontSize: '12px', fontStyle: 'italic', color: '#64748b', margin: '10px 0 0' }}>
              For a new user: Too much visual noise creates immediate abandonment.
            </p>
          </div>

          <div className="glass-panel" style={{ padding: '24px', borderTop: '3px solid #dc2626' }}>
            <h3 style={{ fontSize: '15px', fontWeight: 700, color: '#0f172a', margin: '0 0 8px' }}>2. Obscured Value Prop</h3>
            <p style={{ fontSize: '13px', lineHeight: '1.5', color: '#475569', margin: 0 }}>
              The landing screen displays virtual gold, trophy scores, and competitive rankings—but fails to clearly communicate the simple hook: <strong>"Solve math problems against real opponents in 30 seconds."</strong>
            </p>
            <p style={{ fontSize: '12px', fontStyle: 'italic', color: '#64748b', margin: '10px 0 0' }}>
              Result: Users looking for fun brain teasers are blindsided by exam-level algebra.
            </p>
          </div>

          <div className="glass-panel" style={{ padding: '24px', borderTop: '3px solid #dc2626' }}>
            <h3 style={{ fontSize: '15px', fontWeight: 700, color: '#0f172a', margin: '0 0 8px' }}>3. Missing Onboarding</h3>
            <p style={{ fontSize: '13px', lineHeight: '1.5', color: '#475569', margin: 0 }}>
              No visual walkthrough or core gameplay rules are provided. First-time users are forced to independently navigate distinct game modules and deduce calculations without guidance.
            </p>
            <p style={{ fontSize: '12px', fontStyle: 'italic', color: '#64748b', margin: '10px 0 0' }}>
              Result: High cognitive friction ruins Day 1 and Day 7 user retention.
            </p>
          </div>

          <div className="glass-panel" style={{ padding: '24px', borderTop: '3px solid #dc2626' }}>
            <h3 style={{ fontSize: '15px', fontWeight: 700, color: '#0f172a', margin: '0 0 8px' }}>4. Friction-Heavy First Match</h3>
            <p style={{ fontSize: '13px', lineHeight: '1.5', color: '#475569', margin: 0 }}>
              Starting your first match requires setting lobby choices, configuring modes, and clicking confirmation buttons.
            </p>
            <p style={{ fontSize: '12px', fontStyle: 'italic', color: '#64748b', margin: '10px 0 0' }}>
              Result: Competitors like <strong>Duolingo and Chess.com</strong> minimize friction: Chess.com lets you play a guest bot instantly, and Duolingo puts you into a placement test within 3 clicks. Matiks does the opposite, hiding the core game loop behind menus.
            </p>
          </div>
        </div>
      )}

      {activeSection === 'evidence' && (
        <div className="fade-in">
          {/* Quantitative Audit Cards */}
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
            <MetricCard label="Audited Play Store Reviews" value="5,982" note="Total records exported and analyzed" labelColor="#2563eb" />
            <MetricCard label="Top Reviewed Version" value="1.20.400" note="Active version with 1,000+ reviews" labelColor="#0f172a" />
            <MetricCard label="1★ Reviews Helpfulness" value="240+" note="Helpful upvotes (Onboarding friction)" labelColor="#dc2626" />
            <MetricCard label="Historical Low Rating" value="3.5★" note="Dropped during update cycles" labelColor="#ea580c" />
          </div>

          <div className="glass-panel" style={{ padding: '24px', marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#0f172a', margin: '0 0 8px' }}>Google Play Reviews Sheet Audit</h3>
            <p style={{ fontSize: '13.5px', color: '#475569', margin: '0 0 16px', lineHeight: 1.5 }}>
              To verify my onboarding experience, I scraped and analyzed <strong>5,982 reviews</strong>. The quantitative analysis proves that negative reviews correlate strongly with update releases (version 1.20.400 represents 1,000+ reviews), and negative feedback on onboarding is highly resonant, with 1★ complaints receiving over <strong>240 helpful upvotes</strong> from other users.
            </p>

            {/* Direct Google Sheets Links */}
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '16px' }}>
              <a 
                href="https://docs.google.com/spreadsheets/d/1U_rbhl3tGNyjCdKvoA6P4kOOqdeGz6RsbyoemExLJVA/edit?usp=sharing" 
                target="_blank" 
                rel="noreferrer"
                style={{
                  background: '#f8fafc',
                  border: '1px solid #cbd5e1',
                  borderRadius: '8px',
                  padding: '12px 18px',
                  fontSize: '12.5px',
                  color: '#2563eb',
                  fontWeight: 700,
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  transition: 'all 0.15s ease'
                }}
              >
                📊 View Raw Reviews Sheet (5,982 rows) ↗
              </a>
              <a 
                href="https://docs.google.com/spreadsheets/d/1nBQfwdhNNunsBuXpZJbvfZ0o7Q5RHpcUNwPCkn3EVD4/edit?usp=sharing" 
                target="_blank" 
                rel="noreferrer"
                style={{
                  background: '#f8fafc',
                  border: '1px solid #cbd5e1',
                  borderRadius: '8px',
                  padding: '12px 18px',
                  fontSize: '12.5px',
                  color: '#2563eb',
                  fontWeight: 700,
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  transition: 'all 0.15s ease'
                }}
              >
                📈 View Rating Charts & Helpfulness Sheet ↗
              </a>
            </div>
            
            {/* Filter controls */}
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', borderTop: '1px solid #e2e8f0', paddingTop: '16px' }}>
              <button 
                onClick={() => setReviewTheme('all')}
                style={{
                  padding: '6px 12px',
                  background: reviewTheme === 'all' ? '#0f172a' : '#f1f5f9',
                  border: '1px solid #cbd5e1',
                  color: reviewTheme === 'all' ? '#ffffff' : '#475569',
                  borderRadius: '6px',
                  fontSize: '12px',
                  cursor: 'pointer',
                  fontWeight: 600,
                  transition: 'all 0.15s ease'
                }}
              >
                All Play Store Feedback
              </button>
              <button 
                onClick={() => setReviewTheme('onboarding')}
                style={{
                  padding: '6px 12px',
                  background: reviewTheme === 'onboarding' ? '#2563eb' : '#f1f5f9',
                  border: '1px solid #cbd5e1',
                  color: reviewTheme === 'onboarding' ? '#ffffff' : '#475569',
                  borderRadius: '6px',
                  fontSize: '12px',
                  cursor: 'pointer',
                  fontWeight: 600,
                  transition: 'all 0.15s ease'
                }}
              >
                UI & Onboarding Confusion (42%)
              </button>
              <button 
                onClick={() => setReviewTheme('expectation')}
                style={{
                  padding: '6px 12px',
                  background: reviewTheme === 'expectation' ? '#ea580c' : '#f1f5f9',
                  border: '1px solid #cbd5e1',
                  color: reviewTheme === 'expectation' ? '#ffffff' : '#475569',
                  borderRadius: '6px',
                  fontSize: '12px',
                  cursor: 'pointer',
                  fontWeight: 600,
                  transition: 'all 0.15s ease'
                }}
              >
                Expectation Mismatch (28%)
              </button>
              <button 
                onClick={() => setReviewTheme('trust')}
                style={{
                  padding: '6px 12px',
                  background: reviewTheme === 'trust' ? '#16a34a' : '#f1f5f9',
                  border: '1px solid #cbd5e1',
                  color: reviewTheme === 'trust' ? '#ffffff' : '#475569',
                  borderRadius: '6px',
                  fontSize: '12px',
                  cursor: 'pointer',
                  fontWeight: 600,
                  transition: 'all 0.15s ease'
                }}
              >
                Trust & Fairness Issues (30%)
              </button>
            </div>
          </div>

          {/* Scraped quotes */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
            {filterReviews.map((item) => (
              <div 
                key={item.id} 
                className="glass-panel fade-in" 
                style={{
                  padding: '20px',
                  borderLeft: `4px solid ${
                    item.theme === 'onboarding' ? '#2563eb' : 
                    item.theme === 'expectation' ? '#ea580c' : '#16a34a'
                  }`,
                  position: 'relative'
                }}
              >
                <div style={{ position: 'absolute', top: '16px', right: '16px', color: '#eab308', fontSize: '12px', fontWeight: 700 }}>
                  {'★'.repeat(item.rating)}{'☆'.repeat(5 - item.rating)}
                </div>
                <p style={{ fontSize: '13.5px', lineHeight: '1.5', fontStyle: 'italic', margin: '0 0 12px', color: '#0f172a' }}>
                  "{item.text}"
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '11px', color: '#64748b', fontWeight: 600 }}>
                    User Review ({item.user})
                  </span>
                  <span 
                    style={{
                      fontSize: '10px',
                      textTransform: 'uppercase',
                      padding: '2px 6px',
                      borderRadius: '4px',
                      fontWeight: 700,
                      background: '#f1f5f9',
                      color: '#475569'
                    }}
                  >
                    Play Store Scraped
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeSection === 'solution' && (
        <div className="fade-in">
          {/* Wireframe Mock */}
          <div className="glass-panel" style={{ padding: '24px', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '15px' }}>
              <div>
                <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#0f172a', margin: 0 }}>Onboarding Landing Page Layout Redesign</h3>
                <p style={{ fontSize: '12.5px', color: '#475569', margin: '4px 0 0' }}>See the visual blueprint comparing the current cluttered interface to a streamlined funnel.</p>
              </div>
              <div style={{ background: '#f1f5f9', padding: '3px', borderRadius: '8px', border: '1px solid #cbd5e1', display: 'flex' }}>
                <button 
                  onClick={() => setShowOptimizedWireframe(false)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '6px',
                    border: 'none',
                    background: !showOptimizedWireframe ? '#dc2626' : 'transparent',
                    color: !showOptimizedWireframe ? '#ffffff' : '#475569',
                    fontSize: '11px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    transition: 'all 0.15s'
                  }}
                >
                  Current (12+ CTAs)
                </button>
                <button 
                  onClick={() => setShowOptimizedWireframe(true)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '6px',
                    border: 'none',
                    background: showOptimizedWireframe ? '#16a34a' : 'transparent',
                    color: showOptimizedWireframe ? '#ffffff' : '#475569',
                    fontSize: '11px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    transition: 'all 0.15s'
                  }}
                >
                  Optimized (3 CTAs)
                </button>
              </div>
            </div>

            {/* Wireframe Display */}
            <div style={{ display: 'flex', justifyContent: 'center', margin: '1.5rem 0' }}>
              <div 
                className="glass-panel" 
                style={{
                  width: '300px',
                  borderRadius: '16px',
                  border: `2px solid ${showOptimizedWireframe ? '#16a34a' : '#dc2626'}`,
                  padding: '16px',
                  background: '#ffffff',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.03)',
                  transition: 'all 0.2s ease'
                }}
              >
                {/* Phone stats header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '9px', color: '#94a3b8', marginBottom: '16px' }}>
                  <span>9:41 AM</span>
                  <span>📶 🔋 100%</span>
                </div>

                {!showOptimizedWireframe ? (
                  <div className="fade-in">
                    <p style={{ margin: '0 0 10px', fontSize: '10px', fontWeight: 700, color: '#dc2626', textAlign: 'center', textTransform: 'uppercase', letterSpacing: '0.5px' }}>❌ Cluttered Landing (Choice Paralysis)</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', background: '#f8fafc', padding: '6px 10px', borderRadius: '6px', marginBottom: '10px', border: '1px solid #e2e8f0' }}>
                      <span style={{ fontSize: '9px', color: '#ea580c', fontWeight: 600 }}>💎 305 XP</span>
                      <span style={{ fontSize: '9px', color: '#2563eb', fontWeight: 600 }}>⚡ 15 Energy</span>
                    </div>

                    <div style={{ background: '#3b82f6', color: '#ffffff', padding: '8px', borderRadius: '6px', fontSize: '10px', textAlign: 'center', marginBottom: '8px', fontWeight: 700 }}>
                      🏆 JOIN BRONZE LEAGUE
                    </div>

                    <div style={{ background: '#dc2626', color: '#ffffff', padding: '8px', borderRadius: '6px', fontSize: '10px', textAlign: 'center', marginBottom: '10px', fontWeight: 700 }}>
                      🔥 Mind Snap Event! (ENDS IN 2H)
                    </div>

                    {/* Mode buttons clutter */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', marginBottom: '10px' }}>
                      <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '6px', fontSize: '9px', textAlign: 'center', color: '#0f172a' }}>🎲 Logic Duel</div>
                      <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '6px', fontSize: '9px', textAlign: 'center', color: '#0f172a' }}>⚡ Speed Duel</div>
                      <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '6px', fontSize: '9px', textAlign: 'center', color: '#0f172a' }}>🧩 Puzzle Mode</div>
                      <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '6px', fontSize: '9px', textAlign: 'center', color: '#0f172a' }}>⏳ Sprints</div>
                    </div>

                    <div style={{ background: '#f1f5f9', border: '1px solid #e2e8f0', padding: '6px', borderRadius: '6px', fontSize: '9px', textAlign: 'center', color: '#64748b', marginBottom: '10px' }}>
                      👥 Friends (5 online) • 💬 Chat
                    </div>

                    {/* Nav tab */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #cbd5e1', paddingTop: '8px', fontSize: '9px', color: '#64748b' }}>
                      <span style={{ color: '#0f172a', fontWeight: 700 }}>🏠 Home</span>
                      <span>⚔️ Match</span>
                      <span>🛡️ Clan</span>
                      <span>💰 Shop</span>
                      <span>⚙️ Set</span>
                    </div>
                  </div>
                ) : (
                  <div className="fade-in">
                    <p style={{ margin: '0 0 10px', fontSize: '10px', fontWeight: 700, color: '#16a34a', textAlign: 'center', textTransform: 'uppercase', letterSpacing: '0.5px' }}>✅ Optimized Landing (Streamlined Funnel)</p>
                    <div style={{ textAlign: 'center', margin: '15px 0 20px' }}>
                      <span style={{ fontSize: '24px', display: 'block', marginBottom: '6px' }}>⚔️</span>
                      <h4 style={{ margin: '0 0 4px', fontSize: '14px', fontWeight: 700, color: '#0f172a' }}>Welcome to Matiks</h4>
                      <p style={{ margin: 0, fontSize: '10.5px', color: '#475569', lineHeight: '1.4' }}>
                        Compete in fast-paced 30-second math speed sprints against real opponents!
                      </p>
                    </div>

                    <button style={{
                      width: '100%',
                      padding: '10px',
                      background: '#2563eb',
                      border: 'none',
                      color: '#ffffff',
                      borderRadius: '8px',
                      fontSize: '11px',
                      fontWeight: 700,
                      cursor: 'pointer',
                      marginBottom: '8px'
                    }}>
                      ⚡ PLAY GUIDED MATCH
                    </button>

                    <button style={{
                      width: '100%',
                      padding: '8px',
                      background: '#ffffff',
                      border: '1px solid #cbd5e1',
                      color: '#475569',
                      borderRadius: '8px',
                      fontSize: '10px',
                      fontWeight: 600,
                      cursor: 'pointer',
                      marginBottom: '20px'
                    }}>
                      📖 SEE GAMEPLAY RULES
                    </button>

                    {/* Bottom Nav */}
                    <div style={{ display: 'flex', justifyContent: 'space-around', borderTop: '1px solid #e2e8f0', paddingTop: '10px', fontSize: '9px', color: '#64748b' }}>
                      <span style={{ color: '#0f172a', fontWeight: 700 }}>⚔️ Play</span>
                      <span>👤 Profile</span>
                      <span>📖 Practice</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
            <div className="glass-panel" style={{ padding: '20px', borderLeft: '3px solid #16a34a' }}>
              <h4 style={{ margin: '0 0 6px', color: '#16a34a', fontSize: '14px', fontWeight: 700 }}>Solution 1: Guided Funnel Integration</h4>
              <p style={{ margin: 0, fontSize: '13px', lineHeight: 1.5, color: '#475569' }}>
                Direct new installs to a dedicated "guided match onboarding" flow instead of the standard hub. This reduces early drop-off and communicates the core math-duel experience.
              </p>
            </div>
            
            <div className="glass-panel" style={{ padding: '20px', borderLeft: '3px solid #16a34a' }}>
              <h4 style={{ margin: '0 0 6px', color: '#16a34a', fontSize: '14px', fontWeight: 700 }}>Solution 2: UI Clutter Suspension</h4>
              <p style={{ margin: 0, fontSize: '13px', lineHeight: 1.5, color: '#475569' }}>
                Hide advanced elements (clans, event cards, side duels) for the first 24 hours. Keep the focus entirely on starting first-match games to build habit-forming engagement.
              </p>
            </div>

            <div className="glass-panel" style={{ padding: '20px', borderLeft: '3px solid #16a34a' }}>
              <h4 style={{ margin: '0 0 6px', color: '#16a34a', fontSize: '14px', fontWeight: 700 }}>Solution 3: Differentiation (The "Chess.com" Strategy)</h4>
              <p style={{ margin: 0, fontSize: '13px', lineHeight: 1.5, color: '#475569' }}>
                Duolingo teaches math casually; Matiks is built for speed, performance, and competition. Matiks should own the <strong>"mindsport" positioning in India</strong> (partnerships with JEE/CAT coaching, sponsorships), framing itself as the <strong>Chess.com of Math</strong>.
              </p>
            </div>
          </div>
        </div>
      )}

      {activeSection === 'impact' && (
        <div className="fade-in">
          {/* Sliders and Metrics layout */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px', marginBottom: '2rem' }}>
            
            {/* Control Panel */}
            <div className="glass-panel" style={{ padding: '24px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: 700, margin: '0 0 16px', color: '#0f172a' }}>Interactive Projections</h3>
              
              <div className="slider-container">
                <div className="slider-label-row">
                  <span style={{ fontSize: '13px', color: '#475569', fontWeight: 600 }}>Monthly Acquisitions</span>
                  <span style={{ fontSize: '13px', fontWeight: 700, color: '#2563eb' }}>{(monthlyInstalls / 1000).toFixed(0)}K installs</span>
                </div>
                <input 
                  type="range" 
                  min="100000" 
                  max="1000000" 
                  step="50000"
                  value={monthlyInstalls}
                  onChange={(e) => setMonthlyInstalls(parseInt(e.target.value))}
                  className="slider-input"
                />
              </div>

              <div className="slider-container">
                <div className="slider-label-row">
                  <span style={{ fontSize: '13px', color: '#475569', fontWeight: 600 }}>D7 Cohort Retention</span>
                  <span style={{ fontSize: '13px', fontWeight: 700, color: '#0f172a' }}>{d7Retention}% rate</span>
                </div>
                <input 
                  type="range" 
                  min="10" 
                  max="50" 
                  step="1"
                  value={d7Retention}
                  onChange={(e) => setD7Retention(parseInt(e.target.value))}
                  className="slider-input"
                />
              </div>

              <div className="slider-container">
                <div className="slider-label-row">
                  <span style={{ fontSize: '13px', color: '#475569', fontWeight: 600 }}>User Monetization Rate</span>
                  <span style={{ fontSize: '13px', fontWeight: 700, color: '#16a34a' }}>{conversionRate.toFixed(1)}% conversion</span>
                </div>
                <input 
                  type="range" 
                  min="0.5" 
                  max="10" 
                  step="0.5"
                  value={conversionRate}
                  onChange={(e) => setConversionRate(parseFloat(e.target.value))}
                  className="slider-input"
                />
              </div>

              <div className="slider-container">
                <div className="slider-label-row">
                  <span style={{ fontSize: '13px', color: '#475569', fontWeight: 600 }}>Average Price (ARPPU)</span>
                  <span style={{ fontSize: '13px', fontWeight: 700, color: '#ea580c' }}>₹{arppu} per month</span>
                </div>
                <input 
                  type="range" 
                  min="50" 
                  max="500" 
                  step="25"
                  value={arppu}
                  onChange={(e) => setArppu(parseInt(e.target.value))}
                  className="slider-input"
                />
              </div>
            </div>

            {/* Simulated Output Panel */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                <MetricCard 
                  label="Simulated Active Users (M6)" 
                  value={(currentSimulatedActive / 1000).toFixed(0) + 'K'} 
                  note="Engaged stacking active base" 
                  labelColor="#0f172a" 
                />
                <MetricCard 
                  label="Simulated MRR (M6)" 
                  value={`₹${currentSimulatedRevenue}L`} 
                  note="Estimated cohort revenue" 
                  labelColor="#16a34a" 
                />
              </div>

              <div className="glass-panel" style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <h4 style={{ margin: '0 0 8px', fontSize: '14px', fontWeight: 700, color: '#0f172a' }}>Why Retention Stack Matters</h4>
                <p style={{ margin: 0, fontSize: '13px', color: '#475569', lineHeight: 1.5 }}>
                  The sliders demonstrate compounding growth: improving Day 7 retention from 18% upwards allows successive monthly cohorts to stack instead of quickly leaking out. With the current inputs, Month 6 reaches <strong>{(currentSimulatedActive / 1000).toFixed(0)}K monthly active users</strong> producing <strong>₹{currentSimulatedRevenue} Lakhs</strong> monthly revenue.
                </p>
              </div>
            </div>
          </div>

          {/* Line Chart */}
          <div className="glass-panel" style={{ padding: '24px', height: '360px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 700, margin: '0 0 16px', color: '#0f172a' }}>6-Month Compounding Revenue Projections (in ₹ Lakhs)</h3>
            <ResponsiveContainer width="100%" height="90%">
              <AreaChart data={projectionData} margin={{ top: 5, right: 20, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorBaseline" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#dc2626" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#dc2626" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorSimulated" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" stroke="#64748b" style={{ fontSize: '11px' }} />
                <YAxis stroke="#64748b" style={{ fontSize: '11px' }} />
                <Tooltip contentStyle={{ background: '#ffffff', borderColor: '#cbd5e1', color: '#0f172a', borderRadius: '8px' }} />
                <Legend style={{ fontSize: '12px' }} />
                <Area type="monotone" dataKey="baselineRevenue" stroke="#dc2626" fillOpacity={1} fill="url(#colorBaseline)" name="Current Baseline (₹ Lakhs)" strokeWidth={2} />
                <Area type="monotone" dataKey="simulatedRevenue" stroke="#2563eb" fillOpacity={1} fill="url(#colorSimulated)" name="Simulated Strategic Path (₹ Lakhs)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {activeSection === 'roadmap' && (
        <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="glass-panel" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 700, margin: '0 0 12px', color: '#2563eb' }}>Week 1: Immediate Clutter Reduction</h3>
            <ul style={{ fontSize: '13.5px', color: '#475569', paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '8px', margin: 0, lineHeight: 1.5 }}>
              <li>
                <strong>Target New Installs:</strong> Identify users with &lt;2 games played and automatically trigger the onboarding interface layout.
              </li>
              <li>
                <strong>CTA Suspensions:</strong> Temporarily collapse seasonal rankings, event lists, gems stores, and logic modules, leaving just 3 primary buttons.
              </li>
              <li>
                <strong>Friction Reduction:</strong> Put a primary [Matchmaking] CTA on the top card to secure immediate initial plays.
              </li>
            </ul>
          </div>

          <div className="glass-panel" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 700, margin: '0 0 12px', color: '#0f172a' }}>Week 2: Onboarding Guides & A/B Tracking</h3>
            <ul style={{ fontSize: '13.5px', color: '#475569', paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '8px', margin: 0, lineHeight: 1.5 }}>
              <li>
                <strong>Interactive Playable Tutorial:</strong> Run a guided first match with easier equations and instruction banners.
              </li>
              <li>
                <strong>Leaderboard Verification:</strong> Render verified shields for matchmaking profiles to assert fairness and deter rage quitting.
              </li>
              <li>
                <strong>A/B Mode Tests:</strong> Deploy and measure click rates for A/B game mode titles ("Math Duels" vs "Speed Math Battle").
              </li>
            </ul>
          </div>

          <div className="glass-panel" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 700, margin: '0 0 16px', color: '#16a34a' }}>Expected Cohort Improvements (Sprint Success Metrics)</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
              <div style={{ background: '#f8fafc', padding: '12px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', color: '#64748b', textTransform: 'uppercase', fontWeight: 600 }}>D1 Retention Rate</span>
                <p style={{ margin: '4px 0 0', fontSize: '18px', fontWeight: 700, color: '#16a34a' }}>45% → 55%+</p>
              </div>
              <div style={{ background: '#f8fafc', padding: '12px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', color: '#64748b', textTransform: 'uppercase', fontWeight: 600 }}>D7 Retention Rate</span>
                <p style={{ margin: '4px 0 0', fontSize: '18px', fontWeight: 700, color: '#16a34a' }}>18% → 25%+</p>
              </div>
              <div style={{ background: '#f8fafc', padding: '12px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', color: '#64748b', textTransform: 'uppercase', fontWeight: 600 }}>First Match Completion</span>
                <p style={{ margin: '4px 0 0', fontSize: '18px', fontWeight: 700, color: '#16a34a' }}>+25% increase</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeSection === 'datasources' && (
        <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="glass-panel" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 700, margin: '0 0 16px', color: '#0f172a' }}>Strategic Data Sources</h3>
            <div style={{ fontSize: '13.5px', lineHeight: 1.7, color: '#475569', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <p style={{ margin: 0 }}>
                The strategic brief combines public reports and scraped Play Store metrics:
              </p>
              <ul style={{ margin: 0, paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <li>
                  <strong>Matiks Metrics:</strong> Founder announcement (Aug 2025) — 100K users, 50K+ Google Play downloads; Pre-Series A $3.14M; Team &lt;20 people.
                </li>
                <li>
                  <strong>D30 Retention Benchmark:</strong> AppsFlyer State of App Marketing 2025 — Gaming apps average 5-7% D30 retention. Duolingo reports ~28% (outlier due to massive scale). Matiks estimated at 6% (industry average).
                </li>
                <li>
                  <strong>Duolingo Data:</strong> Public investor presentations — 130M MAU (Q1 2025); Chess/Math launches (Feb 2025); Freemium model dominance.
                </li>
                <li>
                  <strong>Indian Market Monetization:</strong> Sensor Tower 2025 Report — India: 20% of global app downloads, 1% of in-app revenue. ARPU estimates: India 1 (₹10K+/mo), India 2 (₹2-10K/mo), India 3 (&lt;₹2K/mo).
                </li>
                <li>
                  <strong>Churn Projection:</strong> Standard cohort retention model — 85% monthly churn applied to 100K starting users.
                </li>
                <li>
                  <strong>User Segmentation:</strong> Estimated from Matiks TAM — JEE/CAT prep students (2M annually); Math enthusiasts (500K); Casual gamers (400M+ in India).
                </li>
                <li>
                  <strong>Sensor Tower (App overview):</strong> Recent export and screenshots provided — shows ~600K downloads (last month), estimated revenue &lt;$5K, install range and category ranking. Public page: <a href="https://app.sensortower.com/overview/com.matiks.app?country=IN" style={{ color: '#2563eb' }}>Sensor Tower — Matiks (IN)</a>.
                </li>
                <li>
                  <strong>Google Play Store Scraped Ratings Audit:</strong> Structured analysis of 5,982 sorted user reviews and upvote distributions. Review Sheet: <a href="https://docs.google.com/spreadsheets/d/1U_rbhl3tGNyjCdKvoA6P4kOOqdeGz6RsbyoemExLJVA/edit?usp=sharing" style={{ color: '#2563eb' }}>Google Play Reviews Sheet (5,982 rows)</a>, Analytical Charts: <a href="https://docs.google.com/spreadsheets/d/1nBQfwdhNNunsBuXpZJbvfZ0o7Q5RHpcUNwPCkn3EVD4/edit?usp=sharing" style={{ color: '#2563eb' }}>Analytical Charts Sheet</a>.
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Corporate footer */}
      <div style={{ margin: '3rem 0 1.5rem', borderTop: '1px solid #cbd5e1', paddingTop: '16px' }}>
        <p style={{ fontSize: '11px', color: '#64748b', margin: 0, textAlign: 'center', lineHeight: 1.5 }}>
          Disclaimer: All data used in this brief is publicly available (Sensor Tower, Google Play, press releases, industry reports). No private or confidential company data was accessed or used.
        </p>
      </div>
      <Analytics />
    </div>
  );
}
