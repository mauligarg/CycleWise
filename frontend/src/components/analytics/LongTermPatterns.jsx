import React from 'react';
import { calculateLongTermPatterns } from '../../utils/periodSummaryUtils';
import Eyebrow from '../common/Eyebrow';
import { FiPieChart, FiCalendar, FiSmile, FiActivity, FiCheckSquare } from 'react-icons/fi';

const LongTermPatterns = ({ periods = [], dailyLogs = {} }) => {
  const patterns = calculateLongTermPatterns(periods, dailyLogs);

  if (!patterns.hasEnoughData) {
    return null; // Only displayed when user has >= 3 logged periods
  }

  return (
    <div className="cw-card" style={{ background: 'linear-gradient(135deg, var(--bg-surface) 0%, var(--bg-surface-hover) 100%)' }}>
      <div style={{ marginBottom: 14 }}>
        <Eyebrow color="var(--color-sage)">Personalized Trends</Eyebrow>
        <h3 className="cw-display" style={{ fontSize: 20, margin: '2px 0 4px', fontWeight: 500 }}>
          Long-Term Personal Patterns
        </h3>
        <p style={{ color: 'var(--text-muted)', fontSize: 13, margin: 0 }}>
          Descriptive averages calculated across your last {patterns.totalAnalyzedPeriods} logged periods.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12 }}>
        <div style={{ background: 'var(--bg-surface)', padding: '14px 12px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', textAlign: 'center' }}>
          <FiCalendar size={18} color="var(--color-primary)" style={{ marginBottom: 6 }} />
          <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Avg Duration</div>
          <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--color-primary)', marginTop: 2 }}>{patterns.avgDuration} days</div>
        </div>

        <div style={{ background: 'var(--bg-surface)', padding: '14px 12px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', textAlign: 'center' }}>
          <FiActivity size={18} color="var(--color-plum)" style={{ marginBottom: 6 }} />
          <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Top Symptom</div>
          <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--color-plum)', marginTop: 2 }}>{patterns.topSymptom}</div>
        </div>

        <div style={{ background: 'var(--bg-surface)', padding: '14px 12px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', textAlign: 'center' }}>
          <FiSmile size={18} color="var(--color-gold)" style={{ marginBottom: 6 }} />
          <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Typical Mood</div>
          <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-main)', marginTop: 2 }}>{patterns.topMood}</div>
        </div>

        <div style={{ background: 'var(--bg-surface)', padding: '14px 12px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', textAlign: 'center' }}>
          <FiPieChart size={18} color="var(--color-rose)" style={{ marginBottom: 6 }} />
          <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Heaviest Flow</div>
          <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--color-rose)', marginTop: 2 }}>{patterns.typicalHeaviestDay}</div>
        </div>

        <div style={{ background: 'var(--bg-surface)', padding: '14px 12px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', textAlign: 'center' }}>
          <FiCheckSquare size={18} color="var(--color-sage)" style={{ marginBottom: 6 }} />
          <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Avg Logged Days</div>
          <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--color-sage)', marginTop: 2 }}>{patterns.avgLoggedDays} days</div>
        </div>
      </div>

      <style>{`
        @media (max-width: 800px) {
          .cw-card div[style*="grid-template-columns: repeat(5, 1fr)"] {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
    </div>
  );
};

export default LongTermPatterns;
