import React from 'react';

const MOODS = [
  { id: 'Happy', emoji: '😊', label: 'Happy' },
  { id: 'Good', emoji: '🙂', label: 'Good' },
  { id: 'Neutral', emoji: '😐', label: 'Neutral' },
  { id: 'Sad', emoji: '😔', label: 'Sad' },
  { id: 'Irritated', emoji: '😠', label: 'Irritated' },
  { id: 'Tired', emoji: '😴', label: 'Tired' }
];

const MoodSelector = ({ selectedMood, onChange }) => {
  return (
    <div className="cw-mood-selector">
      <label className="cw-label">How are you feeling today?</label>
      <div className="cw-mood-grid">
        {MOODS.map((m) => {
          const isSelected = selectedMood === m.id;
          return (
            <button
              key={m.id}
              type="button"
              className={`cw-mood-chip ${isSelected ? 'selected' : ''}`}
              onClick={() => onChange(m.id)}
            >
              <span className="mood-emoji">{m.emoji}</span>
              <span className="mood-label">{m.label}</span>
            </button>
          );
        })}
      </div>

      <style>{`
        .cw-mood-selector {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          margin-bottom: 1.25rem;
        }

        .cw-mood-grid {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 0.65rem;
        }

        .cw-mood-chip {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.35rem;
          padding: 0.75rem 0.5rem;
          border-radius: var(--radius-md);
          background: var(--bg-surface-hover);
          border: 1.5px solid var(--border-color);
          transition: all var(--transition-fast);
        }

        .cw-mood-chip:hover {
          border-color: var(--color-primary);
          transform: translateY(-2px);
        }

        .cw-mood-chip.selected {
          background: var(--color-primary-light);
          border-color: var(--color-primary);
          box-shadow: 0 4px 12px rgba(140, 124, 255, 0.2);
        }

        .mood-emoji {
          font-size: 1.6rem;
        }

        .mood-label {
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--text-main);
        }

        @media (max-width: 640px) {
          .cw-mood-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
      `}</style>
    </div>
  );
};

export default MoodSelector;
