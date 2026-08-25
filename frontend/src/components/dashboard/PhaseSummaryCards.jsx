import React, { useState } from 'react';
import {
  FiDroplet,
  FiZap,
  FiSun,
  FiMoon,
  FiInfo,
  FiActivity,
  FiHeart,
  FiCoffee,
  FiCalendar,
  FiCheckCircle,
  FiTrendingUp,
  FiChevronRight
} from 'react-icons/fi';
import Modal from '../common/Modal';
import Eyebrow from '../common/Eyebrow';

const PHASE_DEFINITIONS = [
  {
    key: 'menstrual',
    name: 'Menstrual Phase',
    shortName: 'Menstrual',
    dayRange: 'Days 1 – 5',
    tagline: 'Rest, Reset & Shedding',
    color: 'var(--phase-menstrual)',
    colorBg: 'var(--phase-menstrual-bg)',
    colorDark: 'var(--color-primary-dark)',
    icon: FiDroplet,
    hormones: 'Estrogen & Progesterone drop to lowest levels',
    energyLevel: 'Low Physical Energy',
    moodExpectation: 'Inward focus, reflective, seeking comfort',
    keyFocus: 'Hydration, iron-rich foods, gentle yoga & rest',
    summary: 'The uterine lining sheds. Focus on gentle rest, self-care, hydration, and restoring nutrients lost during flow.',
    details: {
      hormoneBreakdown: 'Progesterone and estrogen hit baseline levels, signaling the uterine lining to shed. Body temperature drops slightly.',
      nutritionTips: ['Iron-rich foods (spinach, lentils, dark chocolate)', 'Warm soothing teas (ginger, chamomile)', 'Magnesium & electrolyte balance'],
      workoutTips: ['Gentle restorative yoga & light stretching', 'Leisurely walks', 'Avoid high-intensity strain if feeling fatigued'],
      productivityFocus: ['Self-reflection & goal reviewing', 'Solitary tasks & journaling', 'Rest and emotional recovery']
    }
  },
  {
    key: 'follicular',
    name: 'Follicular Phase',
    shortName: 'Follicular',
    dayRange: 'Days 6 – 13',
    tagline: 'Rebound, Build & Plan',
    color: 'var(--phase-follicular)',
    colorBg: 'var(--phase-follicular-bg)',
    colorDark: '#8A5D1B',
    icon: FiTrendingUp,
    hormones: 'Estrogen rises as follicles mature in ovaries',
    energyLevel: 'Rising Energy & Clarity',
    moodExpectation: 'Optimistic, motivated, open to new ideas',
    keyFocus: 'Brainstorming, cardio/HIIT, nutrient-dense fresh foods',
    summary: 'FSH stimulates follicle growth. Rising estrogen boosts brain power, stamina, and skin radiance.',
    details: {
      hormoneBreakdown: 'Follicle-stimulating hormone (FSH) signals ovaries to develop follicles. Estrogen increases, thickening the uterine lining.',
      nutritionTips: ['Fermented foods (kimchi, yogurt) to support estrogen metabolism', 'Lean proteins & fresh leafy greens', 'Complex carbohydrates'],
      workoutTips: ['Cardio workouts, running, cycling', 'New sports & challenging workouts', 'Increasing strength resistance'],
      productivityFocus: ['Brainstorming new projects', 'Strategic planning & problem solving', 'Learning new skills & networking']
    }
  },
  {
    key: 'ovulation',
    name: 'Ovulation Phase',
    shortName: 'Ovulation',
    dayRange: 'Days 14 – 16',
    tagline: 'Peak Energy & Fertility',
    color: 'var(--phase-ovulation)',
    colorBg: 'var(--phase-ovulation-bg)',
    colorDark: '#455740',
    icon: FiSun,
    hormones: 'LH surge triggers egg release; Peak Estrogen',
    energyLevel: 'Peak Energy & Vitality',
    moodExpectation: 'Confident, social, magnetic, expressive',
    keyFocus: 'Social events, high-intensity training, antioxidant foods',
    summary: 'An egg is released into the fallopian tube. Energy, social confidence, and fertility peak during this short window.',
    details: {
      hormoneBreakdown: 'A surge in Luteinizing Hormone (LH) triggers egg release. Estrogen peaks alongside a transient bump in testosterone.',
      nutritionTips: ['Antioxidant-rich berries & vegetables', 'Fiber-dense meals to assist liver metabolism', 'Plentiful water & light salads'],
      workoutTips: ['High-Intensity Interval Training (HIIT)', 'Heavy resistance training & group exercise', 'Peak physical performance activities'],
      productivityFocus: ['Public speaking, presentations & pitches', 'High-impact meetings & negotiations', 'Social events & team collaboration']
    }
  },
  {
    key: 'luteal',
    name: 'Luteal Phase',
    shortName: 'Luteal',
    dayRange: 'Days 17 – 28',
    tagline: 'Wind Down & Consolidate',
    color: 'var(--phase-luteal)',
    colorBg: 'var(--phase-luteal-bg)',
    colorDark: '#4A3750',
    icon: FiMoon,
    hormones: 'Progesterone surges; drops if unfertilized',
    energyLevel: 'Winding Down / Variable',
    moodExpectation: 'Detail-oriented, inward turn, potential PMS sensitivity',
    keyFocus: 'Magnesium foods, steady sleep, strength training, self-care',
    summary: 'Progesterone dominates to prepare the womb lining. Energy steadily declines toward the end, signaling rest.',
    details: {
      hormoneBreakdown: 'The corpus luteum produces progesterone. If pregnancy does not occur, progesterone and estrogen plunge, triggering menstruation.',
      nutritionTips: ['Magnesium-rich foods (pumpkin seeds, avocado)', 'Complex carbs to stabilize blood sugar (sweet potatoes)', 'Herbal teas (peppermint, raspberry leaf)'],
      workoutTips: ['Moderate strength training', 'Pilates, yoga, and low-impact exercise', 'Tapering off intensity as period approaches'],
      productivityFocus: ['Finishing ongoing tasks & organizing', 'Detail-oriented editing & budgeting', 'Setting personal boundaries & decluttering']
    }
  }
];

const PhaseSummaryCards = ({ currentPhaseName, currentCycleDay = 1 }) => {
  const [selectedPhase, setSelectedPhase] = useState(null);

  const activePhaseKey = (currentPhaseName || 'Follicular').toLowerCase();

  return (
    <div className="cw-phase-summary-section" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Section Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
        <div>
          <Eyebrow color="var(--color-primary)">Phase Intelligence</Eyebrow>
          <h3 className="cw-display" style={{ fontSize: 20, fontWeight: 500, margin: '2px 0 0' }}>
            Cycle Phase Guide
          </h3>
        </div>
        <span style={{ fontSize: 12.5, color: 'var(--text-muted)', fontStyle: 'italic' }}>
          Click any card to explore hormones, energy & wellness tips
        </span>
      </div>

      {/* 4 Phase Summary Cards Grid */}
      <div
        className="cw-phase-cards-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: 14
        }}
      >
        {PHASE_DEFINITIONS.map((phase) => {
          const IconComponent = phase.icon;
          const isActive = phase.key === activePhaseKey;

          return (
            <div
              key={phase.key}
              onClick={() => setSelectedPhase(phase)}
              className="cw-phase-summary-card"
              style={{
                position: 'relative',
                background: 'var(--bg-surface)',
                borderRadius: 'var(--radius-md)',
                border: isActive ? `2px solid ${phase.color}` : '1px solid var(--border-color)',
                boxShadow: isActive ? `0 4px 20px ${phase.color}25` : 'var(--shadow-sm)',
                padding: '18px 16px',
                display: 'flex',
                flexDirection: 'column',
                justify: 'space-between',
                cursor: 'pointer',
                transition: 'all 0.22s cubic-bezier(0.16, 1, 0.3, 1)'
              }}
            >
              {/* Active Badge */}
              {isActive && (
                <div
                  style={{
                    position: 'absolute',
                    top: -10,
                    right: 14,
                    background: phase.color,
                    color: '#FFFFFF',
                    fontSize: 10.5,
                    fontWeight: 700,
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase',
                    padding: '2px 9px',
                    borderRadius: 999,
                    boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
                  }}
                >
                  ✨ Active Phase
                </div>
              )}

              {/* Card Header: Icon, Title & Range */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                  <div
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: 10,
                      background: phase.colorBg,
                      color: phase.color,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <IconComponent size={20} />
                  </div>
                  <span
                    style={{
                      fontSize: 11.5,
                      fontWeight: 600,
                      color: phase.colorDark,
                      background: phase.colorBg,
                      padding: '3px 9px',
                      borderRadius: 999
                    }}
                  >
                    {phase.dayRange}
                  </span>
                </div>

                <h4 style={{ fontSize: 16, fontWeight: 600, margin: '0 0 3px', color: 'var(--text-main)' }}>
                  {phase.name}
                </h4>
                <p style={{ fontSize: 12, fontWeight: 500, color: phase.colorDark, margin: '0 0 10px' }}>
                  {phase.tagline}
                </p>

                {/* Brief Summary */}
                <p style={{ fontSize: 12.5, color: 'var(--text-muted)', lineHeight: 1.45, margin: '0 0 14px' }}>
                  {phase.summary}
                </p>
              </div>

              {/* Quick Specs List */}
              <div
                style={{
                  borderTop: '1px dashed var(--border-color)',
                  paddingTop: 10,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11.5, color: 'var(--text-main)' }}>
                  <FiZap size={13} color={phase.color} />
                  <span style={{ fontWeight: 600 }}>Energy:</span> {phase.energyLevel}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11.5, color: 'var(--text-main)' }}>
                  <FiHeart size={13} color={phase.color} />
                  <span style={{ fontWeight: 600 }}>Care:</span> {phase.keyFocus}
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                    gap: 4,
                    fontSize: 11.5,
                    fontWeight: 600,
                    color: phase.color,
                    marginTop: 4
                  }}
                >
                  Explore Details <FiChevronRight size={13} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal for Detailed Phase View */}
      {selectedPhase && (
        <Modal
          isOpen={!!selectedPhase}
          onClose={() => setSelectedPhase(null)}
          title={`${selectedPhase.name} (${selectedPhase.dayRange})`}
          maxWidth={580}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            {/* Modal Header Banner */}
            <div
              style={{
                background: selectedPhase.colorBg,
                border: `1px solid ${selectedPhase.color}40`,
                borderRadius: 'var(--radius-md)',
                padding: '16px 20px',
                display: 'flex',
                alignItems: 'center',
                gap: 14
              }}
            >
              <div
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: 12,
                  background: '#FFFFFF',
                  color: selectedPhase.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: 'var(--shadow-sm)'
                }}
              >
                {React.createElement(selectedPhase.icon, { size: 24 })}
              </div>
              <div>
                <Eyebrow color={selectedPhase.color}>{selectedPhase.tagline}</Eyebrow>
                <div style={{ fontSize: 14, fontWeight: 600, color: selectedPhase.colorDark, marginTop: 2 }}>
                  {selectedPhase.hormones}
                </div>
              </div>
            </div>

            {/* Detailed Breakdown Sections */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              {/* Biological Shift */}
              <div
                style={{
                  background: 'var(--bg-surface-hover)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '12px 14px'
                }}
              >
                <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: 4 }}>
                  Hormones & Biology
                </div>
                <p style={{ fontSize: 12.5, color: 'var(--text-main)', margin: 0, lineHeight: 1.45 }}>
                  {selectedPhase.details.hormoneBreakdown}
                </p>
              </div>

              {/* Mood & Mindset */}
              <div
                style={{
                  background: 'var(--bg-surface-hover)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '12px 14px'
                }}
              >
                <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: 4 }}>
                  Mood & Mindset
                </div>
                <p style={{ fontSize: 12.5, color: 'var(--text-main)', margin: 0, lineHeight: 1.45 }}>
                  {selectedPhase.moodExpectation}
                </p>
              </div>
            </div>

            {/* Nutrition & Care */}
            <div
              style={{
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-sm)',
                padding: '14px 16px'
              }}
            >
              <h5 style={{ fontSize: 13.5, fontWeight: 600, margin: '0 0 8px', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: 6 }}>
                <FiCoffee color={selectedPhase.color} size={15} /> Nutrition & Hydration
              </h5>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: 12.5, color: 'var(--text-muted)', lineHeight: 1.5 }}>
                {selectedPhase.details.nutritionTips.map((tip, idx) => (
                  <li key={idx}>{tip}</li>
                ))}
              </ul>
            </div>

            {/* Exercise & Activity */}
            <div
              style={{
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-sm)',
                padding: '14px 16px'
              }}
            >
              <h5 style={{ fontSize: 13.5, fontWeight: 600, margin: '0 0 8px', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: 6 }}>
                <FiActivity color={selectedPhase.color} size={15} /> Workout & Movement
              </h5>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: 12.5, color: 'var(--text-muted)', lineHeight: 1.5 }}>
                {selectedPhase.details.workoutTips.map((tip, idx) => (
                  <li key={idx}>{tip}</li>
                ))}
              </ul>
            </div>

            {/* Productivity Focus */}
            <div
              style={{
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-sm)',
                padding: '14px 16px'
              }}
            >
              <h5 style={{ fontSize: 13.5, fontWeight: 600, margin: '0 0 8px', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: 6 }}>
                <FiTrendingUp color={selectedPhase.color} size={15} /> Mental Focus & Productivity
              </h5>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: 12.5, color: 'var(--text-muted)', lineHeight: 1.5 }}>
                {selectedPhase.details.productivityFocus.map((tip, idx) => (
                  <li key={idx}>{tip}</li>
                ))}
              </ul>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 6 }}>
              <button
                className="cw-btn cw-btn-secondary"
                onClick={() => setSelectedPhase(null)}
                style={{ padding: '8px 20px', fontSize: 13 }}
              >
                Close
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default PhaseSummaryCards;
