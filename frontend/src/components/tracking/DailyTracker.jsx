import React, { useState, useEffect } from 'react';
import SegmentedControl from '../common/SegmentedControl';
import Eyebrow from '../common/Eyebrow';
import { getTodayKey, formatReadableDate } from '../../utils/dateUtils';
import { getDailyLogs, saveDailyLog } from '../../utils/storage';
import { FiCheck, FiInfo, FiHeart, FiBookOpen } from 'react-icons/fi';

const MOODS = [
  { key: "Happy", label: "Happy" },
  { key: "Good", label: "Good" },
  { key: "Neutral", label: "Neutral" },
  { key: "Low", label: "Low" },
  { key: "Irritated", label: "Irritated" },
  { key: "Tired", label: "Tired" },
];

const SYMPTOM_LIST = ["Cramps", "Headache", "Fatigue", "Bloating", "Backache", "Acne", "Nausea"];

const DailyTracker = ({ selectedDate: propDate, onSaveSuccess }) => {
  const [dateKey, setDateKey] = useState(propDate || getTodayKey());
  const [mood, setMood] = useState('Good');
  const [symptoms, setSymptoms] = useState([]);
  const [flow, setFlow] = useState('None');
  const [energy, setEnergy] = useState('Medium');
  const [sleep, setSleep] = useState('Good');
  const [notes, setNotes] = useState('');
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    if (propDate) {
      setDateKey(propDate);
    }
  }, [propDate]);

  useEffect(() => {
    const loadLog = () => {
      const logs = getDailyLogs();
      const existing = logs[dateKey] || {};
      setMood(existing.mood || 'Good');
      setSymptoms(existing.symptoms || []);
      setFlow(existing.flow || 'None');
      setEnergy(existing.energy || 'Medium');
      setSleep(existing.sleep || 'Good');
      setNotes(existing.notes || '');
    };

    loadLog();
    window.addEventListener('cyclewise_data_updated', loadLog);
    return () => window.removeEventListener('cyclewise_data_updated', loadLog);
  }, [dateKey]);

  const toggleSymptom = (s) => {
    setSymptoms(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const logData = {
      mood,
      symptoms,
      flow,
      energy,
      sleep,
      notes
    };
    saveDailyLog(dateKey, logData);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
    if (onSaveSuccess) onSaveSuccess(logData);
  };

  return (
    <div className="cw-panel" style={{ width: "100%" }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12, flexWrap: 'wrap', gap: 10 }}>
        <Eyebrow>Logging for {formatReadableDate(dateKey)}</Eyebrow>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 13, color: "var(--text-muted)", fontWeight: 500 }}>Select date:</span>
          <input
            type="date"
            className="cw-input"
            style={{ width: 'auto', padding: '6px 12px', fontSize: '13px' }}
            value={dateKey}
            onChange={(e) => setDateKey(e.target.value)}
          />
        </div>
      </div>

      <div className="cw-tracker-layout-grid" style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 20 }}>
        {/* Left Column: Physical & Emotional Metrics */}
        <div className="cw-card" style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          {/* Mood Selector */}
          <div>
            <div style={{ fontWeight: 600, fontSize: 14.5, marginBottom: 10, color: "var(--text-main)" }}>
              How are you feeling today?
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {MOODS.map((m) => {
                const active = mood === m.key;
                return (
                  <button
                    key={m.key}
                    type="button"
                    onClick={() => setMood(m.key)}
                    className="cw-chip"
                    style={{
                      padding: "9px 16px",
                      borderRadius: 999,
                      border: `1px solid ${active ? "var(--color-primary)" : "var(--border-color)"}`,
                      background: active ? "var(--color-primary-light)" : "var(--bg-surface)",
                      color: active ? "var(--color-primary)" : "var(--text-muted)",
                      fontSize: 13,
                      fontWeight: active ? 600 : 500
                    }}
                  >
                    {m.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Symptoms recorded */}
          <div>
            <div style={{ fontWeight: 600, fontSize: 14.5, marginBottom: 10, color: "var(--text-main)" }}>
              Symptoms recorded
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {SYMPTOM_LIST.map((s) => {
                const active = symptoms.includes(s);
                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() => toggleSymptom(s)}
                    className="cw-chip"
                    style={{
                      padding: "8px 14px",
                      borderRadius: 999,
                      border: `1px solid ${active ? "var(--color-plum)" : "var(--border-color)"}`,
                      background: active ? "var(--color-plum-light)" : "var(--bg-surface)",
                      color: active ? "var(--color-plum)" : "var(--text-muted)",
                      fontSize: 12.5,
                      fontWeight: active ? 600 : 500,
                      display: "flex",
                      alignItems: "center",
                      gap: 5
                    }}
                  >
                    {active && <FiCheck size={11} />}
                    {s}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Flow, Energy & Sleep Segmented Controls */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: 13.5, marginBottom: 8, color: "var(--text-main)" }}>Flow intensity</div>
              <SegmentedControl options={["None", "Light", "Medium", "Heavy"]} value={flow} onChange={setFlow} />
            </div>

            <div>
              <div style={{ fontWeight: 600, fontSize: 13.5, marginBottom: 8, color: "var(--text-main)" }}>Energy level</div>
              <SegmentedControl options={["Low", "Medium", "High"]} value={energy} onChange={setEnergy} />
            </div>

            <div>
              <div style={{ fontWeight: 600, fontSize: 13.5, marginBottom: 8, color: "var(--text-main)" }}>Sleep quality</div>
              <SegmentedControl options={["Poor", "Average", "Good"]} value={sleep} onChange={setSleep} />
            </div>
          </div>
        </div>

        {/* Right Column: Reflections & Daily Summary */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="cw-card" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ fontWeight: 600, fontSize: 14.5, display: "flex", alignItems: "center", gap: 6, color: "var(--text-main)" }}>
              <FiBookOpen size={16} color="var(--color-primary)" /> Personal Notes & Reflections
            </div>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="How did you feel today? Any dietary notes, exercise reflections, or stress factors..."
              style={{
                width: "100%",
                minHeight: 140,
                border: "1px solid var(--border-color)",
                borderRadius: "var(--radius-sm)",
                padding: 14,
                fontSize: 13.5,
                color: "var(--text-main)",
                background: "var(--bg-primary)",
                outline: "none",
                resize: "vertical"
              }}
            />

            <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 12, marginTop: 4 }}>
              {savedSuccess && (
                <span style={{ fontSize: 12.5, color: "var(--color-sage)", fontWeight: 600, display: "flex", alignItems: "center", gap: 4 }}>
                  <FiCheck size={14} /> Entry saved!
                </span>
              )}
              <button
                type="button"
                className="cw-btn-primary"
                onClick={handleSave}
                style={{
                  background: "var(--color-primary)",
                  color: "#fff",
                  border: "none",
                  borderRadius: 999,
                  padding: "11px 22px",
                  fontSize: 13.5,
                  fontWeight: 600
                }}
              >
                Save daily entry
              </button>
            </div>
          </div>

          {/* Daily Live Summary Card */}
          <div className="cw-card" style={{ background: "var(--bg-surface-hover)" }}>
            <div style={{ fontWeight: 600, fontSize: 13.5, marginBottom: 8, display: "flex", alignItems: "center", gap: 6, color: "var(--text-main)" }}>
              <FiInfo color="var(--color-gold)" /> Daily Snapshot Summary
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: 12.5, color: "var(--text-muted)" }}>
              <div>• <strong>Mood:</strong> {mood}</div>
              <div>• <strong>Symptoms:</strong> {symptoms.length > 0 ? symptoms.join(', ') : 'None selected'}</div>
              <div>• <strong>Flow:</strong> {flow} · <strong>Energy:</strong> {energy} · <strong>Sleep:</strong> {sleep}</div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .cw-tracker-layout-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};

export default DailyTracker;
