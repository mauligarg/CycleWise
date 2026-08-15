import React from 'react';

const SYMPTOMS = [
  { id: 'Cramps', icon: '⚡', label: 'Cramps' },
  { id: 'Headache', icon: '🤕', label: 'Headache' },
  { id: 'Fatigue', icon: '😴', label: 'Fatigue' },
  { id: 'Bloating', icon: '🎈', label: 'Bloating' },
  { id: 'Backache', icon: '🦴', label: 'Backache' },
  { id: 'Acne', icon: '✨', label: 'Acne' },
  { id: 'Nausea', icon: '🤢', label: 'Nausea' }
];

const SymptomSelector = ({ selectedSymptoms = [], onChange }) => {
  const toggleSymptom = (id) => {
    if (selectedSymptoms.includes(id)) {
      onChange(selectedSymptoms.filter((s) => s !== id));
    } else {
      onChange([...selectedSymptoms, id]);
    }
  };

  return (
    <div className="cw-symptom-selector">
      <label className="cw-label">Symptoms Recorded</label>
      <div className="cw-chip-group">
        {SYMPTOMS.map((s) => {
          const isSelected = selectedSymptoms.includes(s.id);
          return (
            <button
              key={s.id}
              type="button"
              className={`cw-chip ${isSelected ? 'selected' : ''}`}
              onClick={() => toggleSymptom(s.id)}
            >
              <span>{s.icon}</span>
              <span>{s.label}</span>
            </button>
          );
        })}
      </div>

      <style>{`
        .cw-symptom-selector {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          margin-bottom: 1.25rem;
        }
      `}</style>
    </div>
  );
};

export default SymptomSelector;
