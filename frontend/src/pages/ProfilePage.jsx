import React, { useState, useEffect } from 'react';
import Eyebrow from '../components/common/Eyebrow';
import { getProfile, saveProfile } from '../utils/storage';
import { FiCheck, FiUser, FiHeart, FiBell, FiTarget, FiInfo, FiActivity } from 'react-icons/fi';

const AVATARS = ['🌸', '🌺', '🌷', '🌿', '✨', '🌙', '🦋', '💖', '👑', '⚡'];

const HEALTH_GOAL_OPTIONS = [
  'Cycle Regularity',
  'Symptom Tracking',
  'Fertility Awareness',
  'Mood & Energy Tracking',
  'PMS Management',
  'PCOS Wellness'
];

const ProfilePage = () => {
  const [profile, setProfileState] = useState(getProfile());

  const [name, setName] = useState(profile.name || '');
  const [avatar, setAvatar] = useState(profile.avatar || '🌸');
  const [typicalCycleLength, setTypicalCycleLength] = useState(profile.typicalCycleLength || 28);
  const [typicalPeriodDuration, setTypicalPeriodDuration] = useState(profile.typicalPeriodDuration || 5);
  const [healthGoals, setHealthGoals] = useState(profile.healthGoals || ['Cycle Regularity', 'Symptom Tracking']);
  const [remindersEnabled, setRemindersEnabled] = useState(profile.remindersEnabled ?? true);
  const [bio, setBio] = useState(profile.bio || '');

  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    const current = getProfile();
    setProfileState(current);
    setName(current.name || '');
    setAvatar(current.avatar || '🌸');
    setTypicalCycleLength(current.typicalCycleLength || 28);
    setTypicalPeriodDuration(current.typicalPeriodDuration || 5);
    setHealthGoals(current.healthGoals || ['Cycle Regularity', 'Symptom Tracking']);
    setRemindersEnabled(current.remindersEnabled ?? true);
    setBio(current.bio || '');
  }, []);

  const toggleGoal = (goal) => {
    setHealthGoals(prev =>
      prev.includes(goal) ? prev.filter(g => g !== goal) : [...prev, goal]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const updated = {
      ...profile,
      name,
      avatar,
      typicalCycleLength: Number(typicalCycleLength),
      typicalPeriodDuration: Number(typicalPeriodDuration),
      healthGoals,
      remindersEnabled,
      bio
    };
    saveProfile(updated);
    setProfileState(updated);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2500);
  };

  const userInitial = (name || 'User').charAt(0).toUpperCase();

  return (
    <div className="cw-panel" style={{ width: "100%" }}>
      <Eyebrow>Personal Profile & Health Preferences</Eyebrow>

      <div className="cw-profile-grid-container" style={{ display: "grid", gridTemplateColumns: "300px 1fr", gap: 20, marginTop: 8 }}>
        {/* Left Column: Summary Card */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="cw-card" style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", padding: "28px 20px" }}>
            <div
              style={{
                width: 80,
                height: 80,
                borderRadius: "50%",
                background: "var(--color-primary-light)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--color-primary)",
                fontWeight: 700,
                fontSize: 32,
                position: "relative",
                marginBottom: 12
              }}
            >
              {userInitial}
              <span style={{ position: "absolute", bottom: -2, right: -2, fontSize: 20 }}>{avatar}</span>
            </div>

            <h2 className="cw-display" style={{ fontSize: 22, fontWeight: 500, margin: "0 0 4px", color: "var(--text-main)" }}>
              {name || 'User Profile'}
            </h2>
            <div style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 16 }}>
              {profile.email || 'user@cyclewise.app'}
            </div>

            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center", width: "100%" }}>
              <span className="cw-chip" style={{ fontSize: 12, padding: "6px 14px" }}>
                {typicalCycleLength}d Cycle Baseline
              </span>
              <span className="cw-chip" style={{ fontSize: 12, padding: "6px 14px" }}>
                {typicalPeriodDuration}d Period
              </span>
            </div>
          </div>

          {/* Quick Info Box */}
          <div className="cw-card" style={{ background: "var(--bg-surface-hover)" }}>
            <div style={{ fontWeight: 600, fontSize: 13.5, marginBottom: 6, display: "flex", alignItems: "center", gap: 6, color: "var(--text-main)" }}>
              <FiInfo color="var(--color-primary)" /> Profile Insights
            </div>
            <p style={{ fontSize: 12.5, color: "var(--text-muted)", margin: 0, lineHeight: 1.5 }}>
              Your profile preferences directly configure your dynamic cycle phase predictions and wellness notifications across all devices.
            </p>
          </div>
        </div>

        {/* Right Column: Full Width Form */}
        <form className="cw-card" onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {/* Basic Info */}
          <div>
            <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 14, display: "flex", alignItems: "center", gap: 6, color: "var(--text-main)" }}>
              <FiUser size={16} color="var(--color-primary)" /> Basic Information
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
              <div className="cw-form-group" style={{ margin: 0 }}>
                <label className="cw-label">Display Name</label>
                <input
                  type="text"
                  className="cw-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Display Name"
                  required
                />
              </div>

              <div className="cw-form-group" style={{ margin: 0 }}>
                <label className="cw-label">Email Address (Read-only)</label>
                <input
                  type="email"
                  className="cw-input"
                  value={profile.email || 'user@cyclewise.app'}
                  disabled
                  style={{ opacity: 0.7, background: "var(--bg-surface-hover)" }}
                />
              </div>
            </div>

            <div className="cw-form-group" style={{ margin: 0 }}>
              <label className="cw-label">Avatar Badge Icon</label>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 4 }}>
                {AVATARS.map((emoji) => (
                  <button
                    key={emoji}
                    type="button"
                    className="cw-chip"
                    onClick={() => setAvatar(emoji)}
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: "var(--radius-sm)",
                      fontSize: 18,
                      padding: 0,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      border: `1px solid ${avatar === emoji ? "var(--color-primary)" : "var(--border-color)"}`,
                      background: avatar === emoji ? "var(--color-primary-light)" : "var(--bg-surface)"
                    }}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <hr style={{ border: "none", borderTop: "1px solid var(--border-color)", margin: 0 }} />

          {/* Cycle Baselines */}
          <div>
            <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 14, display: "flex", alignItems: "center", gap: 6, color: "var(--text-main)" }}>
              <FiHeart size={16} color="var(--color-rose)" /> Cycle Baselines & Defaults
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div className="cw-form-group" style={{ margin: 0 }}>
                <label className="cw-label">Typical Cycle Length (Days)</label>
                <input
                  type="number"
                  min="20"
                  max="45"
                  className="cw-input"
                  value={typicalCycleLength}
                  onChange={(e) => setTypicalCycleLength(e.target.value)}
                  required
                />
                <span style={{ fontSize: 11.5, color: "var(--text-muted)", marginTop: 2 }}>Standard average is 28 days.</span>
              </div>

              <div className="cw-form-group" style={{ margin: 0 }}>
                <label className="cw-label">Typical Period Duration (Days)</label>
                <input
                  type="number"
                  min="1"
                  max="12"
                  className="cw-input"
                  value={typicalPeriodDuration}
                  onChange={(e) => setTypicalPeriodDuration(e.target.value)}
                  required
                />
                <span style={{ fontSize: 11.5, color: "var(--text-muted)", marginTop: 2 }}>Standard average is 5 days.</span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 12, marginTop: 4 }}>
            {isSaved && (
              <span style={{ fontSize: 12.5, color: "var(--color-sage)", fontWeight: 600, display: "flex", alignItems: "center", gap: 4 }}>
                <FiCheck size={14} /> Profile & MongoDB synced!
              </span>
            )}
            <button
              type="submit"
              className="cw-btn-primary"
              style={{
                background: "var(--color-primary)",
                color: "#fff",
                border: "none",
                borderRadius: 999,
                padding: "11px 24px",
                fontSize: 13.5,
                fontWeight: 600
              }}
            >
              Save Profile Settings
            </button>
          </div>
        </form>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .cw-profile-grid-container {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};

export default ProfilePage;
