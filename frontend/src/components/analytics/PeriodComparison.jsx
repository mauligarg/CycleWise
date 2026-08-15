import React from 'react';
import { comparePeriods } from '../../utils/periodSummaryUtils';
import Eyebrow from '../common/Eyebrow';
import { FiTrendingUp } from 'react-icons/fi';

const PeriodComparison = ({ periods = [], dailyLogs = {} }) => {
  const comparisonData = comparePeriods(periods, dailyLogs, 4);

  if (!comparisonData || comparisonData.length < 2) {
    return (
      <div className="cw-card" style={{ padding: '20px 24px' }}>
        <Eyebrow color="var(--color-plum)">Multi-Cycle Comparison</Eyebrow>
        <p style={{ color: 'var(--text-muted)', fontSize: 13.5, margin: '6px 0 0' }}>
          Record at least 2 period entries to view side-by-side cycle comparisons.
        </p>
      </div>
    );
  }

  // Extract all symptoms logged across these comparison periods
  const allSymptomsSet = new Set();
  comparisonData.forEach((col) => {
    if (col.symptoms) {
      col.symptoms.forEach((s) => allSymptomsSet.add(s.symptom));
    }
  });
  const symptomList = Array.from(allSymptomsSet);

  return (
    <div className="cw-card" style={{ padding: 0, overflow: 'hidden' }}>
      <div
        style={{
          padding: '16px 22px',
          borderBottom: '1px solid var(--border-color)',
          background: 'var(--bg-surface-hover)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}
      >
        <div>
          <Eyebrow color="var(--color-plum)">Comparative Insights</Eyebrow>
          <div style={{ fontWeight: 600, fontSize: 16, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: 6, marginTop: 2 }}>
            <FiTrendingUp color="var(--color-plum)" /> Period Comparison Matrix
          </div>
        </div>
        <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Last {comparisonData.length} recorded cycles</span>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-color)', background: 'var(--bg-surface)' }}>
              <th style={{ padding: '14px 20px', color: 'var(--text-muted)', fontWeight: 600, width: '180px' }}>Metric</th>
              {comparisonData.map((col) => (
                <th key={col.id} style={{ padding: '14px 20px', fontWeight: 700, color: 'var(--color-primary)' }}>
                  {col.readableDates}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
              <td style={{ padding: '12px 20px', fontWeight: 600, color: 'var(--text-main)' }}>Duration</td>
              {comparisonData.map((col) => (
                <td key={col.id} style={{ padding: '12px 20px', color: 'var(--text-main)', fontWeight: 600 }}>
                  {col.duration} days
                </td>
              ))}
            </tr>

            <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
              <td style={{ padding: '12px 20px', fontWeight: 600, color: 'var(--text-main)' }}>Daily Logs</td>
              {comparisonData.map((col) => (
                <td key={col.id} style={{ padding: '12px 20px', color: 'var(--text-muted)' }}>
                  {col.hasLogs ? `${col.totalLoggedDays} / ${col.duration} days` : <span style={{ color: 'var(--text-light)', fontStyle: 'italic' }}>No daily log data available</span>}
                </td>
              ))}
            </tr>

            <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
              <td style={{ padding: '12px 20px', fontWeight: 600, color: 'var(--text-main)' }}>Heaviest Flow Day</td>
              {comparisonData.map((col) => (
                <td key={col.id} style={{ padding: '12px 20px', color: 'var(--color-primary)', fontWeight: 600 }}>
                  {col.hasLogs ? col.heaviestFlow : '-'}
                </td>
              ))}
            </tr>

            <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
              <td style={{ padding: '12px 20px', fontWeight: 600, color: 'var(--text-main)' }}>Most Common Mood</td>
              {comparisonData.map((col) => (
                <td key={col.id} style={{ padding: '12px 20px', color: 'var(--text-main)' }}>
                  {col.hasLogs ? col.mostCommonMood : '-'}
                </td>
              ))}
            </tr>

            {symptomList.map((symptomName) => (
              <tr key={symptomName} style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '12px 20px', fontWeight: 500, color: 'var(--text-muted)' }}>{symptomName}</td>
                {comparisonData.map((col) => {
                  if (!col.hasLogs) {
                    return <td key={col.id} style={{ padding: '12px 20px', color: 'var(--text-light)' }}>-</td>;
                  }
                  const symObj = col.symptoms.find((s) => s.symptom === symptomName);
                  return (
                    <td key={col.id} style={{ padding: '12px 20px', color: symObj ? 'var(--text-main)' : 'var(--text-light)', fontWeight: symObj ? 600 : 400 }}>
                      {symObj ? `${symObj.count}d` : '-'}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PeriodComparison;
