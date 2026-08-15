import React from 'react';

const SegmentedControl = ({ options, value, onChange }) => {
  return (
    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
      {options.map((opt) => {
        const active = value === opt;
        return (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt)}
            className="cw-chip"
            style={{
              padding: "7px 14px",
              borderRadius: 999,
              fontSize: 12.5,
              border: `1px solid ${active ? "var(--color-primary)" : "var(--border-color)"}`,
              background: active ? "var(--color-primary-light)" : "var(--bg-surface)",
              color: active ? "var(--color-primary)" : "var(--text-muted)",
              fontWeight: active ? 600 : 500
            }}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
};

export default SegmentedControl;
