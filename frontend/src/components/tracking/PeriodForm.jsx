import React, { useState, useEffect } from 'react';
import Button from '../common/Button';
import { getTodayKey, addDaysToDate } from '../../utils/dateUtils';
import { savePeriodRecord } from '../../utils/storage';

const PeriodForm = ({ initialData, onSaveSuccess, onCancel }) => {
  const today = getTodayKey();
  const [startDate, setStartDate] = useState(initialData?.startDate || today);
  const [endDate, setEndDate] = useState(initialData?.endDate || addDaysToDate(today, 4));
  const [flowIntensity, setFlowIntensity] = useState(initialData?.flowIntensity || 'Medium');
  const [notes, setNotes] = useState(initialData?.notes || '');
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialData) {
      setStartDate(initialData.startDate);
      setEndDate(initialData.endDate);
      setFlowIntensity(initialData.flowIntensity || 'Medium');
      setNotes(initialData.notes || '');
    }
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!startDate || !endDate) {
      setError('Please select both start and end dates.');
      return;
    }

    if (new Date(endDate) < new Date(startDate)) {
      setError('End date cannot be earlier than start date.');
      return;
    }

    const record = {
      ...(initialData?.id ? { id: initialData.id } : {}),
      startDate,
      endDate,
      flowIntensity,
      notes
    };

    savePeriodRecord(record);
    if (onSaveSuccess) onSaveSuccess(record);
  };

  return (
    <form className="cw-period-form" onSubmit={handleSubmit}>
      {error && <div className="cw-form-error-banner">{error}</div>}

      <div className="cw-form-row">
        <div className="cw-form-group">
          <label className="cw-label">Period Start Date</label>
          <input
            type="date"
            className="cw-input"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            required
          />
        </div>

        <div className="cw-form-group">
          <label className="cw-label">Period End Date</label>
          <input
            type="date"
            className="cw-input"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            required
          />
        </div>
      </div>

      <div className="cw-form-group">
        <label className="cw-label">Flow Intensity</label>
        <div className="cw-flow-buttons">
          {['Light', 'Medium', 'Heavy'].map((flow) => (
            <button
              key={flow}
              type="button"
              className={`cw-flow-btn ${flow.toLowerCase()} ${flowIntensity === flow ? 'selected' : ''}`}
              onClick={() => setFlowIntensity(flow)}
            >
              🩸 {flow}
            </button>
          ))}
        </div>
      </div>

      <div className="cw-form-group">
        <label className="cw-label">Notes (Optional)</label>
        <textarea
          className="cw-textarea"
          placeholder="Any notes about flow, physical comfort, or symptoms..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
      </div>

      <div className="cw-form-actions">
        {onCancel && (
          <Button variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button variant="rose" type="submit">
          {initialData?.id ? 'Update Period Record' : 'Save Period Log'}
        </Button>
      </div>

      <style>{`
        .cw-period-form {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .cw-form-error-banner {
          background: var(--phase-menstrual-bg);
          color: var(--color-rose-dark);
          padding: 0.75rem 1rem;
          border-radius: var(--radius-md);
          font-size: 0.85rem;
          font-weight: 600;
        }

        .cw-form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }

        .cw-flow-buttons {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0.75rem;
        }

        .cw-flow-btn {
          padding: 0.65rem;
          border-radius: var(--radius-md);
          background: var(--bg-surface-hover);
          border: 1.5px solid var(--border-color);
          font-weight: 600;
          font-size: 0.85rem;
          color: var(--text-main);
          transition: all var(--transition-fast);
        }

        .cw-flow-btn:hover {
          border-color: var(--color-rose);
        }

        .cw-flow-btn.selected {
          background: var(--phase-menstrual-bg);
          border-color: var(--color-rose);
          color: var(--color-rose-dark);
        }

        [data-theme='dark'] .cw-flow-btn.selected {
          color: var(--color-rose);
        }

        .cw-form-actions {
          display: flex;
          justify-content: flex-end;
          gap: 0.75rem;
          margin-top: 0.5rem;
        }

        @media (max-width: 640px) {
          .cw-form-row {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </form>
  );
};

export default PeriodForm;
