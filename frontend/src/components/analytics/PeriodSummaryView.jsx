import React from 'react';
import {
  FiCalendar,
  FiCheckCircle,
  FiPlus,
  FiInfo,
  FiZap,
  FiMoon,
  FiSmile,
  FiBookOpen,
  FiActivity,
  FiBarChart2
} from 'react-icons/fi';
import Eyebrow from '../common/Eyebrow';
import { analyzePeriodSummary } from '../../utils/periodSummaryUtils';
import { formatReadableDate } from '../../utils/dateUtils';

const PeriodSummaryView = ({ period, dailyLogs = {}, onLogDayClick }) => {
  if (!period) {
    return (
      <div className="cw-card" style={{ textAlign: 'center', padding: '40px 20px' }}>
        <p style={{ color: 'var(--text-muted)' }}>No period selected for analysis.</p>
      </div>
    );
  }

  const summary = analyzePeriodSummary(period, dailyLogs);

  if (!summary) {
    return (
      <div className="cw-card" style={{ textAlign: 'center', padding: '40px 20px' }}>
        <p style={{ color: 'var(--text-muted)' }}>Could not compute summary for this period.</p>
      </div>
    );
  }

  const {
    startDate,
    endDate,
    totalDuration,
    isCompleted,
    daysList,
    totalLoggedDays,
    logCoverageText,
    flowPattern,
    heaviestFlowText,
    moodPattern,
    mostCommonMoodText,
    symptomList,
    energyPattern,
    sleepPattern,
    mostCommonSleep,
    dailyNotesList,
    atAGlance,
    whatStoodOut,
  } = summary;

  const startReadable = formatReadableDate(startDate, false);
  const endReadable = formatReadableDate(endDate, true);
  const periodTitleDate = `${startReadable} – ${endReadable}`;

  return (
    <div className="cw-period-summary-wrapper" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Top Header Card */}
      <div
        className="cw-card"
        style={{
          background: 'linear-gradient(135deg, var(--bg-surface) 0%, var(--bg-surface-hover) 100%)',
          border: '1px solid var(--border-color)',
          padding: '24px 28px',
          borderRadius: 'var(--radius-lg)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 16
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
            <Eyebrow color="var(--color-primary)">
              {isCompleted ? 'Completed Period Summary' : 'Current Period Summary'}
            </Eyebrow>
            <span
              style={{
                fontSize: 11.5,
                fontWeight: 600,
                padding: '3px 10px',
                borderRadius: 999,
                background: isCompleted ? 'var(--color-sage-light)' : 'var(--color-gold-light)',
                color: isCompleted ? 'var(--color-sage)' : 'var(--color-gold)',
              }}
            >
              {isCompleted ? '✓ Complete' : '⚡ In Progress'}
            </span>
          </div>

          <h2 className="cw-display" style={{ fontSize: 26, margin: '2px 0 6px', fontWeight: 500 }}>
            {periodTitleDate}
          </h2>

          <div style={{ fontSize: 13.5, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 12 }}>
            <span><strong>Duration:</strong> {totalDuration} days</span>
            <span>•</span>
            <span><strong>Logged:</strong> {logCoverageText}</span>
          </div>
        </div>

        {!isCompleted && (
          <div
            style={{
              background: 'var(--color-gold-light)',
              border: '1px solid var(--color-gold)',
              borderRadius: 'var(--radius-md)',
              padding: '12px 16px',
              maxWidth: 320,
              fontSize: 12.5,
              color: 'var(--text-main)',
              lineHeight: 1.4
            }}
          >
            <strong>Current Period Notice:</strong> Day {totalDuration} of your period ({totalLoggedDays} days logged). Continue logging daily to generate your complete summary.
          </div>
        )}
      </div>

      {/* Period Day Timeline */}
      <div className="cw-card" style={{ padding: '22px 24px', overflowX: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div style={{ fontWeight: 600, fontSize: 15, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: 8 }}>
            <FiCalendar color="var(--color-primary)" /> Period Day Timeline
          </div>
          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Click any day to update log</span>
        </div>

        {/* Scrollable Timeline Grid */}
        <div style={{ minWidth: 600 }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: `120px repeat(${totalDuration}, 1fr)`,
              gap: 8,
              alignItems: 'center',
              borderBottom: '1px solid var(--border-color)',
              paddingBottom: 12,
              marginBottom: 12
            }}
          >
            <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)' }}>Date & Day</div>
            {daysList.map((d) => (
              <div
                key={d.dateKey}
                onClick={() => onLogDayClick && onLogDayClick(d.dateKey)}
                style={{
                  textAlign: 'center',
                  padding: '8px 4px',
                  borderRadius: 'var(--radius-sm)',
                  background: d.hasLog ? 'var(--color-primary-light)' : 'var(--bg-surface-hover)',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease'
                }}
              >
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{formatReadableDate(d.dateKey, false).split(',')[0]}</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--color-primary)' }}>Day {d.dayNumber}</div>
                <div style={{ marginTop: 4 }}>
                  {d.hasLog ? (
                    <FiCheckCircle size={14} color="var(--color-primary)" style={{ margin: '0 auto' }} />
                  ) : (
                    <span style={{ fontSize: 10, color: 'var(--color-gold)', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2 }}>
                      <FiPlus size={10} /> Log
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Matrix Rows: Flow, Mood, Energy, Sleep */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 12.5 }}>
            {/* Flow Row */}
            <div style={{ display: 'grid', gridTemplateColumns: `120px repeat(${totalDuration}, 1fr)`, gap: 8, alignItems: 'center' }}>
              <div style={{ fontWeight: 600, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: 6 }}>
                <FiActivity color="var(--color-primary)" size={14} /> Flow
              </div>
              {flowPattern.map((fl, idx) => (
                <div
                  key={idx}
                  style={{
                    textAlign: 'center',
                    padding: '6px',
                    borderRadius: 6,
                    fontSize: 11.5,
                    fontWeight: 600,
                    background: fl === 'Heavy' ? 'var(--flow-heavy)' : fl === 'Medium' ? 'var(--flow-medium)' : fl === 'Light' ? 'var(--color-primary-light)' : 'transparent',
                    color: fl === 'Heavy' || fl === 'Medium' ? '#fff' : 'var(--text-muted)',
                  }}
                >
                  {fl}
                </div>
              ))}
            </div>

            {/* Mood Row */}
            <div style={{ display: 'grid', gridTemplateColumns: `120px repeat(${totalDuration}, 1fr)`, gap: 8, alignItems: 'center' }}>
              <div style={{ fontWeight: 600, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: 6 }}>
                <FiSmile color="var(--color-gold)" size={14} /> Mood
              </div>
              {moodPattern.map((m, idx) => (
                <div key={idx} style={{ textAlign: 'center', fontSize: 13 }}>
                  <span>{m.emoji}</span>
                  <div style={{ fontSize: 10.5, color: 'var(--text-muted)', marginTop: 2 }}>{m.mood}</div>
                </div>
              ))}
            </div>

            {/* Energy Row */}
            <div style={{ display: 'grid', gridTemplateColumns: `120px repeat(${totalDuration}, 1fr)`, gap: 8, alignItems: 'center' }}>
              <div style={{ fontWeight: 600, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: 6 }}>
                <FiZap color="var(--color-sage)" size={14} /> Energy
              </div>
              {energyPattern.map((eg, idx) => (
                <div key={idx} style={{ textAlign: 'center', fontSize: 11.5, color: 'var(--text-muted)' }}>
                  {eg}
                </div>
              ))}
            </div>

            {/* Sleep Row */}
            <div style={{ display: 'grid', gridTemplateColumns: `120px repeat(${totalDuration}, 1fr)`, gap: 8, alignItems: 'center' }}>
              <div style={{ fontWeight: 600, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: 6 }}>
                <FiMoon color="var(--color-plum)" size={14} /> Sleep
              </div>
              {sleepPattern.map((sl, idx) => (
                <div key={idx} style={{ textAlign: 'center', fontSize: 11.5, color: 'var(--text-muted)' }}>
                  {sl}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Grid: Your Period at a Glance + What Stood Out */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* Your Period at a Glance */}
        <div className="cw-card">
          <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 14, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: 6 }}>
            <FiInfo color="var(--color-primary)" /> Your Period at a Glance
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div style={{ background: 'var(--bg-surface-hover)', padding: '12px 14px', borderRadius: 'var(--radius-sm)' }}>
              <div style={{ fontSize: 11.5, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Duration</div>
              <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--color-primary)', marginTop: 2 }}>{atAGlance.duration}</div>
            </div>

            <div style={{ background: 'var(--bg-surface-hover)', padding: '12px 14px', borderRadius: 'var(--radius-sm)' }}>
              <div style={{ fontSize: 11.5, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Heaviest Flow</div>
              <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--color-primary)', marginTop: 2 }}>{atAGlance.heaviestFlow}</div>
            </div>

            <div style={{ background: 'var(--bg-surface-hover)', padding: '12px 14px', borderRadius: 'var(--radius-sm)' }}>
              <div style={{ fontSize: 11.5, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Most Common Mood</div>
              <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-main)', marginTop: 2 }}>{atAGlance.mostCommonMood}</div>
            </div>

            <div style={{ background: 'var(--bg-surface-hover)', padding: '12px 14px', borderRadius: 'var(--radius-sm)' }}>
              <div style={{ fontSize: 11.5, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Top Symptom</div>
              <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--color-plum)', marginTop: 2 }}>{atAGlance.mostFrequentSymptom}</div>
            </div>

            <div style={{ background: 'var(--bg-surface-hover)', padding: '12px 14px', borderRadius: 'var(--radius-sm)' }}>
              <div style={{ fontSize: 11.5, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Energy Trend</div>
              <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--color-sage)', marginTop: 2 }}>{atAGlance.energyTrend}</div>
            </div>

            <div style={{ background: 'var(--bg-surface-hover)', padding: '12px 14px', borderRadius: 'var(--radius-sm)' }}>
              <div style={{ fontSize: 11.5, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Sleep Quality</div>
              <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--color-gold)', marginTop: 2 }}>{atAGlance.sleepQuality}</div>
            </div>
          </div>
        </div>

        {/* What Stood Out (Strict Data Observations) */}
        <div className="cw-card" style={{ background: 'var(--bg-surface-hover)' }}>
          <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 12, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: 6 }}>
            <FiZap color="var(--color-gold)" /> What Stood Out
          </div>
          {whatStoodOut.length === 0 ? (
            <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>Log your period days to discover data patterns.</p>
          ) : (
            <ul style={{ paddingLeft: 18, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {whatStoodOut.map((obs, idx) => (
                <li key={idx} style={{ fontSize: 13.5, color: 'var(--text-main)', lineHeight: 1.45 }}>
                  {obs}
                </li>
              ))}
            </ul>
          )}
          <div style={{ marginTop: 14, fontSize: 11.5, color: 'var(--text-muted)', fontStyle: 'italic' }}>
            * Personal data summary based strictly on your logged entries.
          </div>
        </div>
      </div>

      {/* Grid: Symptom Frequency Bars + Sleep / Energy Details */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 20 }}>
        {/* Most Frequent Symptoms */}
        <div className="cw-card">
          <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 14, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: 6 }}>
            <FiBarChart2 color="var(--color-plum)" /> Most Frequent Symptoms
          </div>

          {symptomList.length === 0 ? (
            <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>No symptoms recorded for this period.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {symptomList.map((item) => (
                <div key={item.symptom}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
                    <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>{item.symptom}</span>
                    <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>
                      {item.count} {item.count === 1 ? 'day' : 'days'} ({item.percentage}%)
                    </span>
                  </div>
                  <div
                    style={{
                      height: 10,
                      width: '100%',
                      background: 'var(--bg-surface-hover)',
                      borderRadius: 999,
                      overflow: 'hidden'
                    }}
                  >
                    <div
                      style={{
                        height: '100%',
                        width: `${Math.min(100, Math.max(8, item.percentage))}%`,
                        background: 'linear-gradient(90deg, var(--color-plum) 0%, var(--color-primary) 100%)',
                        borderRadius: 999,
                        transition: 'width 0.3s ease'
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sleep & Energy Patterns */}
        <div className="cw-card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <div style={{ fontWeight: 600, fontSize: 14.5, marginBottom: 6, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: 6 }}>
              <FiMoon color="var(--color-plum)" /> Sleep Pattern
            </div>
            <div style={{ fontSize: 13, color: 'var(--text-muted)', background: 'var(--bg-surface-hover)', padding: '10px 12px', borderRadius: 'var(--radius-sm)' }}>
              {sleepPattern.filter((s) => s !== 'Unlogged').join(' → ') || 'No sleep data logged.'}
            </div>
          </div>

          <div>
            <div style={{ fontWeight: 600, fontSize: 14.5, marginBottom: 6, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: 6 }}>
              <FiZap color="var(--color-sage)" /> Energy Flow
            </div>
            <div style={{ fontSize: 13, color: 'var(--text-muted)', background: 'var(--bg-surface-hover)', padding: '10px 12px', borderRadius: 'var(--radius-sm)' }}>
              {energyPattern.filter((e) => e !== 'Unlogged').join(' → ') || 'No energy data logged.'}
            </div>
          </div>
        </div>
      </div>

      {/* Period Notes Section */}
      <div className="cw-card">
        <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 12, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: 6 }}>
          <FiBookOpen color="var(--color-primary)" /> Period Notes & Reflections
        </div>

        {period.notes && (
          <div style={{ marginBottom: 12, padding: '10px 14px', background: 'var(--color-primary-light)', borderRadius: 'var(--radius-sm)', fontSize: 13, color: 'var(--color-primary-dark)' }}>
            <strong>Period Record Note:</strong> {period.notes}
          </div>
        )}

        {dailyNotesList.length === 0 ? (
          <p style={{ fontSize: 13, color: 'var(--text-muted)', margin: 0 }}>No personal notes recorded during this period.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {dailyNotesList.map((item) => (
              <div key={item.dateKey} style={{ padding: '10px 14px', background: 'var(--bg-surface-hover)', borderRadius: 'var(--radius-sm)', fontSize: 13 }}>
                <span style={{ fontWeight: 600, color: 'var(--color-primary)', marginRight: 8 }}>
                  Day {item.dayNumber} ({formatReadableDate(item.dateKey, false)}):
                </span>
                <span style={{ color: 'var(--text-main)' }}>"{item.note}"</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .cw-period-summary-wrapper div[style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
          .cw-period-summary-wrapper div[style*="grid-template-columns: 1.2fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};

export default PeriodSummaryView;
