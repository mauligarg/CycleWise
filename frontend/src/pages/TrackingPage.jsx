import React, { useState } from 'react';
import DailyTracker from '../components/tracking/DailyTracker';
import PeriodForm from '../components/tracking/PeriodForm';
import { FiEdit3, FiDroplet } from 'react-icons/fi';

const TrackingPage = () => {
  const [activeTab, setActiveTab] = useState('daily'); // 'daily' | 'period'

  return (
    <div className="cw-tracking-page fade-in">
      <div className="page-header" style={{ marginBottom: 20 }}>
        <div className="page-header-title">
          <h1>Daily Journal & Tracking</h1>
          <p>Record your daily physical symptoms, moods, energy levels, and period dates.</p>
        </div>

        <div className="cw-tab-buttons" style={{ display: 'flex', gap: 6, background: 'var(--bg-surface)', padding: 4, borderRadius: 999, border: '1px solid var(--border-color)' }}>
          <button
            className={`cw-tab-btn ${activeTab === 'daily' ? 'active' : ''}`}
            onClick={() => setActiveTab('daily')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              padding: '7px 16px',
              borderRadius: 999,
              fontSize: 13,
              fontWeight: activeTab === 'daily' ? 600 : 500,
              background: activeTab === 'daily' ? 'var(--color-primary-light)' : 'transparent',
              color: activeTab === 'daily' ? 'var(--color-primary)' : 'var(--text-muted)'
            }}
          >
            <FiEdit3 size={14} /> Daily Journal
          </button>
          <button
            className={`cw-tab-btn ${activeTab === 'period' ? 'active' : ''}`}
            onClick={() => setActiveTab('period')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              padding: '7px 16px',
              borderRadius: 999,
              fontSize: 13,
              fontWeight: activeTab === 'period' ? 600 : 500,
              background: activeTab === 'period' ? 'var(--color-primary-light)' : 'transparent',
              color: activeTab === 'period' ? 'var(--color-primary)' : 'var(--text-muted)'
            }}
          >
            <FiDroplet size={14} /> Log Period Dates
          </button>
        </div>
      </div>

      {activeTab === 'daily' ? (
        <DailyTracker />
      ) : (
        <div className="cw-card" style={{ maxWidth: '640px', margin: '0 auto' }}>
          <div className="cw-card-header">
            <h3 className="cw-card-title">Record Period Dates</h3>
          </div>
          <PeriodForm onSaveSuccess={() => setActiveTab('daily')} />
        </div>
      )}
    </div>
  );
};

export default TrackingPage;
