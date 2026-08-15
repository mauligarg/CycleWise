import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FiPlus,
  FiEdit3,
  FiCalendar,
  FiClock,
  FiCheck,
  FiInfo
} from 'react-icons/fi';
import CycleOverview from '../components/dashboard/CycleOverview';
import Modal from '../components/common/Modal';
import PeriodForm from '../components/tracking/PeriodForm';
import DailyTracker from '../components/tracking/DailyTracker';
import PeriodSummaryView from '../components/analytics/PeriodSummaryView';
import Eyebrow from '../components/common/Eyebrow';
import { getPeriodRecords, getProfile, getDailyLogs } from '../utils/storage';
import { calculateCycleStats } from '../utils/cycleCalculations';
import { getTodayKey, formatReadableDate } from '../utils/dateUtils';

const Dashboard = () => {
  const navigate = useNavigate();
  const [periods, setPeriods] = useState(getPeriodRecords());
  const [profile, setProfile] = useState(getProfile());
  const [dailyLogs, setDailyLogs] = useState(getDailyLogs());
  const [stats, setStats] = useState(calculateCycleStats(periods, profile));

  const [isAddPeriodOpen, setIsAddPeriodOpen] = useState(false);
  const [isAddSymptomOpen, setIsAddSymptomOpen] = useState(false);
  const [selectedTrackerDate, setSelectedTrackerDate] = useState(null);

  const todayKey = getTodayKey();
  const todayLog = dailyLogs[todayKey];

  useEffect(() => {
    const handleUpdate = () => {
      const updatedPeriods = getPeriodRecords();
      const updatedProfile = getProfile();
      setPeriods(updatedPeriods);
      setProfile(updatedProfile);
      setDailyLogs(getDailyLogs());
      setStats(calculateCycleStats(updatedPeriods, updatedProfile));
    };
    window.addEventListener('cyclewise_data_updated', handleUpdate);
    return () => window.removeEventListener('cyclewise_data_updated', handleUpdate);
  }, []);

  const hasData = stats.hasData;
  const phaseName = stats.currentPhase?.name || 'Follicular';
  const phaseDesc = stats.currentPhase?.description || 'Estrogen rises as your body prepares for ovulation.';

  // Latest period record
  const latestPeriod = periods.length > 0 ? periods[0] : null;

  return (
    <div className="cw-panel" style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Disclaimer Notice */}
      <div className="disclaimer-banner">
        <FiInfo />
        <span>
          <strong>Personal Tracking Notice:</strong> Predictions shown are algorithmic estimates based on your logged cycles. They are not intended for medical diagnosis or contraception.
        </span>
      </div>

      {/* Main Welcome Hero Card with Phase Ring */}
      <div
        className="cw-card cw-welcome-card"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 32,
          background: "var(--bg-surface-hover)",
          border: "none"
        }}
      >
        <div style={{ flex: 1 }}>
          <Eyebrow>
            {hasData ? `Cycle Day ${stats.currentCycleDay} · ${phaseName} Phase` : 'Getting Started · Set Up Cycle Tracking'}
          </Eyebrow>
          <h2
            className="cw-display"
            style={{ fontSize: 34, margin: "4px 0 8px", fontWeight: 500, lineHeight: 1.15 }}
          >
            Welcome, {profile.name || 'User'}!
          </h2>
          <p style={{ color: "var(--text-muted)", fontSize: 14.5, margin: "0 0 22px", maxWidth: 430 }}>
            {hasData
              ? `You're in your ${phaseName.toLowerCase()} phase — ${phaseDesc} Predicted next period: ${formatReadableDate(stats.estimatedNextPeriod)}.`
              : `No period entries recorded yet. Click "Log Period" below to add your last period start date and activate phase calculations.`
            }
          </p>

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <button
              className="cw-btn-primary"
              onClick={() => setIsAddPeriodOpen(true)}
              style={{
                background: "var(--color-primary)",
                color: "#fff",
                border: "none",
                borderRadius: 999,
                padding: "11px 20px",
                fontSize: 13.5,
                fontWeight: 600,
                display: "flex",
                alignItems: "center",
                gap: 6
              }}
            >
              <FiPlus size={15} /> Log Period
            </button>

            <button
              onClick={() => setIsAddSymptomOpen(true)}
              style={{
                background: "var(--bg-surface)",
                color: "var(--text-main)",
                border: "1px solid var(--border-color)",
                borderRadius: 999,
                padding: "11px 20px",
                fontSize: 13.5,
                fontWeight: 600,
                display: "flex",
                alignItems: "center",
                gap: 6
              }}
            >
              <FiEdit3 size={14} /> Log Symptoms
            </button>
          </div>
        </div>

        <div className="cw-hero-ring-wrapper">
          <CycleOverview stats={stats} size={220} strokeWidth={12} />
        </div>
      </div>

      {/* Quick Action Grid */}
      <div className="cw-quick-actions-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
        {[
          { icon: FiPlus, label: "Log Period", onClick: () => setIsAddPeriodOpen(true) },
          { icon: FiEdit3, label: "Log Symptoms", onClick: () => setIsAddSymptomOpen(true) },
          { icon: FiCalendar, label: "Calendar", onClick: () => navigate("/calendar") },
          { icon: FiClock, label: "History", onClick: () => navigate("/history") },
        ].map((a, i) => (
          <button
            key={i}
            onClick={a.onClick}
            className="cw-chip cw-action-card"
            style={{
              background: "var(--bg-surface)",
              border: "1px solid var(--border-color)",
              borderRadius: "var(--radius-sm)",
              padding: "18px 10px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 8,
              cursor: "pointer",
              transition: "all 0.15s ease"
            }}
          >
            <a.icon size={17} color="var(--color-primary)" />
            <span style={{ fontSize: 12.5, fontWeight: 500, color: "var(--text-main)" }}>{a.label}</span>
          </button>
        ))}
      </div>

      {/* Today's Insights Section */}
      <div>
        <h3 className="cw-display" style={{ fontSize: 18, fontWeight: 500, margin: "4px 0 14px" }}>
          Today's insights
        </h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div className="cw-card">
            <Eyebrow color="var(--color-plum)">Wellness care</Eyebrow>
            <div style={{ fontWeight: 600, fontSize: 15.5, margin: "2px 0 6px" }}>
              {hasData ? `Ease ${phaseName.toLowerCase()}-phase changes` : 'Cycle Wellness Baseline'}
            </div>
            <p style={{ color: "var(--text-muted)", fontSize: 13.5, margin: 0, lineHeight: 1.5 }}>
              {hasData
                ? `Gentle stretching and balanced hydration help maintain steady energy during your ${phaseName.toLowerCase()} phase.`
                : `Tracking your physical symptoms and moods daily helps discover energy patterns across your cycle.`
              }
            </p>
          </div>

          <div className="cw-card">
            <Eyebrow color="var(--color-sage)">Comfort & Log</Eyebrow>
            <div style={{ fontWeight: 600, fontSize: 15.5, margin: "2px 0 6px" }}>
              Daily Check-in
            </div>
            <p style={{ color: "var(--text-muted)", fontSize: 13.5, margin: "0 0 10px", lineHeight: 1.5 }}>
              Record your daily symptoms, mood, and sleep quality to build personalized wellness trends.
            </p>
            {todayLog ? (
              <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12.5, color: "var(--color-sage)", fontWeight: 600 }}>
                <FiCheck size={13} /> Daily journal logged for today
              </div>
            ) : (
              <button
                onClick={() => setIsAddSymptomOpen(true)}
                style={{ fontSize: 12.5, color: "var(--color-primary)", fontWeight: 600, padding: 0 }}
              >
                + Record today's entry
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Latest Period Summary View */}
      {latestPeriod && (
        <div style={{ marginTop: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <h3 className="cw-display" style={{ fontSize: 18, fontWeight: 500, margin: 0 }}>
              Period Day-by-Day Analysis & Summary
            </h3>
            <button
              onClick={() => navigate('/history')}
              style={{ fontSize: 12.5, color: 'var(--color-primary)', fontWeight: 600, padding: 0, background: 'none', border: 'none', cursor: 'pointer' }}
            >
              View History →
            </button>
          </div>
          <PeriodSummaryView
            period={latestPeriod}
            dailyLogs={dailyLogs}
            onLogDayClick={(dateKey) => setSelectedTrackerDate(dateKey)}
          />
        </div>
      )}

      {/* Log Period Modal */}
      <Modal
        isOpen={isAddPeriodOpen}
        onClose={() => setIsAddPeriodOpen(false)}
        title="Log Period Dates"
      >
        <PeriodForm
          onSaveSuccess={() => setIsAddPeriodOpen(false)}
          onCancel={() => setIsAddPeriodOpen(false)}
        />
      </Modal>

      {/* Log Symptoms Modal */}
      <Modal
        isOpen={isAddSymptomOpen || Boolean(selectedTrackerDate)}
        onClose={() => {
          setIsAddSymptomOpen(false);
          setSelectedTrackerDate(null);
        }}
        title={`Log Daily Symptoms ${selectedTrackerDate ? `for ${formatReadableDate(selectedTrackerDate)}` : ''}`}
      >
        <DailyTracker
          selectedDate={selectedTrackerDate}
          onSaveSuccess={() => {
            setIsAddSymptomOpen(false);
            setSelectedTrackerDate(null);
          }}
        />
      </Modal>

      <style>{`
        @media (max-width: 860px) {
          .cw-welcome-card {
            flex-direction: column-reverse;
            text-align: center;
          }
          .cw-quick-actions-grid {
            grid-template-columns: repeat(3, 1fr) !important;
          }
        }
        @media (max-width: 540px) {
          .cw-quick-actions-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;

