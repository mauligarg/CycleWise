import React, { useState, useEffect } from 'react';
import Modal from '../common/Modal';
import Button from '../common/Button';
import PeriodForm from '../tracking/PeriodForm';
import { formatReadableDate, addDaysToDate } from '../../utils/dateUtils';
import { getDailyLogs, saveDailyLog, getPeriodRecords, deletePeriodRecord } from '../../utils/storage';
import MoodSelector from '../tracking/MoodSelector';
import SymptomSelector from '../tracking/SymptomSelector';
import { FiTrash2, FiPlus } from 'react-icons/fi';

const DayDetails = ({ isOpen, onClose, dateKey }) => {
  const [logData, setLogData] = useState({});
  const [periods, setPeriods] = useState(getPeriodRecords());
  const [isEditing, setIsEditing] = useState(false);
  const [isLoggingPeriod, setIsLoggingPeriod] = useState(false);
  const [mood, setMood] = useState('Good');
  const [symptoms, setSymptoms] = useState([]);
  const [flow, setFlow] = useState('None');
  const [notes, setNotes] = useState('');

  const refreshData = () => {
    if (!dateKey) return;
    const currentPeriods = getPeriodRecords();
    const logs = getDailyLogs();
    const currentLog = logs[dateKey] || {};
    const matchedPeriod = currentPeriods.find(
      (p) => dateKey >= p.startDate && dateKey <= p.endDate
    );

    setPeriods(currentPeriods);
    setLogData(currentLog);
    setMood(currentLog.mood || 'Good');
    setSymptoms(currentLog.symptoms || []);
    setFlow(
      currentLog.flow && currentLog.flow !== 'None'
        ? currentLog.flow
        : (matchedPeriod?.flowIntensity || 'None')
    );
    setNotes(currentLog.notes || '');
  };

  useEffect(() => {
    refreshData();
    setIsEditing(false);
    setIsLoggingPeriod(false);

    window.addEventListener('cyclewise_data_updated', refreshData);
    return () => window.removeEventListener('cyclewise_data_updated', refreshData);
  }, [dateKey, isOpen]);

  const periodMatch = periods.find(
    (p) => dateKey >= p.startDate && dateKey <= p.endDate
  );

  const effectiveFlow = (logData.flow && logData.flow !== 'None')
    ? logData.flow
    : (periodMatch?.flowIntensity || 'None');

  const handleSaveDailyLog = () => {
    const updated = {
      ...logData,
      mood,
      symptoms,
      flow,
      notes
    };
    saveDailyLog(dateKey, updated);
    setLogData(updated);
    setIsEditing(false);
  };

  const handleDeletePeriod = () => {
    if (periodMatch?.id) {
      deletePeriodRecord(periodMatch.id);
      refreshData();
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Log for ${formatReadableDate(dateKey)}`}
      maxWidth="520px"
      footer={
        isLoggingPeriod ? null : isEditing ? (
          <>
            <Button variant="secondary" onClick={() => setIsEditing(false)}>
              Cancel
            </Button>
            <Button variant="rose" onClick={handleSaveDailyLog}>
              Save Daily Log
            </Button>
          </>
        ) : (
          <>
            <Button variant="secondary" onClick={onClose}>
              Close
            </Button>
            <Button variant="primary" onClick={() => setIsEditing(true)}>
              Edit Daily Log
            </Button>
          </>
        )
      }
    >
      {isLoggingPeriod ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h4 style={{ margin: 0, fontSize: 15, fontWeight: 600 }}>Log Period Range</h4>
            <Button variant="secondary" onClick={() => setIsLoggingPeriod(false)} style={{ fontSize: 12, padding: '4px 10px' }}>
              Back to Day Log
            </Button>
          </div>
          <PeriodForm
            initialData={{ startDate: dateKey, endDate: addDaysToDate(dateKey, 4), flowIntensity: 'Medium' }}
            onSaveSuccess={() => {
              setIsLoggingPeriod(false);
              refreshData();
            }}
            onCancel={() => setIsLoggingPeriod(false)}
          />
        </div>
      ) : isEditing ? (
        <div className="cw-day-details-edit">
          <MoodSelector selectedMood={mood} onChange={setMood} />
          <SymptomSelector selectedSymptoms={symptoms} onChange={setSymptoms} />
          <div className="cw-form-group">
            <label className="cw-label">Flow Intensity</label>
            <div className="cw-chip-group">
              {['None', 'Light', 'Medium', 'Heavy'].map((f) => (
                <button
                  key={f}
                  type="button"
                  className={`cw-chip ${flow === f ? 'selected' : ''}`}
                  onClick={() => setFlow(f)}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
          <div className="cw-form-group">
            <label className="cw-label">Notes</label>
            <textarea
              className="cw-textarea"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add personal notes..."
            />
          </div>
        </div>
      ) : (
        <div className="cw-day-details-view">
          <div className="cw-detail-row">
            <span className="label">Period Status:</span>
            <div className="value" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
              {periodMatch ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, width: '100%', justifyContent: 'space-between' }}>
                  <span className="cw-badge cw-badge-menstrual">
                    🩸 Period Day ({periodMatch.flowIntensity} Flow)
                  </span>
                  <button
                    type="button"
                    onClick={handleDeletePeriod}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--color-primary)',
                      fontSize: 12,
                      fontWeight: 600,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4
                    }}
                    title="Delete period record"
                  >
                    <FiTrash2 size={13} /> Delete Period
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, width: '100%', justifyContent: 'space-between' }}>
                  <span className="cw-badge" style={{ background: 'var(--bg-surface-hover)', color: 'var(--text-muted)' }}>
                    No Period Logged
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsLoggingPeriod(true)}
                    style={{
                      background: 'var(--color-primary-light)',
                      color: 'var(--color-primary)',
                      border: '1px solid var(--color-primary)',
                      borderRadius: 999,
                      padding: '4px 12px',
                      fontSize: 12,
                      fontWeight: 600,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4
                    }}
                  >
                    <FiPlus size={13} /> Log Period From Here
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="cw-detail-row">
            <span className="label">Recorded Mood:</span>
            <span className="value bold">{logData.mood ? `${logData.mood}` : 'Not recorded'}</span>
          </div>

          <div className="cw-detail-row">
            <span className="label">Recorded Symptoms:</span>
            <div className="value">
              {logData.symptoms && logData.symptoms.length > 0 ? (
                <div className="cw-chip-group">
                  {logData.symptoms.map((s) => (
                    <span key={s} className="cw-chip selected">
                      {s}
                    </span>
                  ))}
                </div>
              ) : (
                <span style={{ color: 'var(--text-light)', fontSize: '0.85rem' }}>None logged</span>
              )}
            </div>
          </div>

          <div className="cw-detail-row">
            <span className="label">Flow Intensity:</span>
            <span className="value">{effectiveFlow}</span>
          </div>

          <div className="cw-detail-row">
            <span className="label">Notes:</span>
            <p className="value notes-box">{logData.notes || 'No notes for this date.'}</p>
          </div>
        </div>
      )}

      <style>{`
        .cw-day-details-view {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .cw-detail-row {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
          padding-bottom: 0.75rem;
          border-bottom: 1px solid var(--border-color);
        }

        .cw-detail-row:last-child {
          border-bottom: none;
        }

        .cw-detail-row .label {
          font-size: 0.775rem;
          font-weight: 700;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.03em;
        }

        .cw-detail-row .value {
          font-size: 0.95rem;
          color: var(--text-main);
        }

        .cw-detail-row .value.bold {
          font-weight: 700;
        }

        .notes-box {
          background: var(--bg-surface-hover);
          padding: 0.75rem 1rem;
          border-radius: var(--radius-md);
          font-size: 0.875rem;
          color: var(--text-muted);
        }
      `}</style>
    </Modal>
  );
};

export default DayDetails;
