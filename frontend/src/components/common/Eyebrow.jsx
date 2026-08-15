import React from 'react';

const Eyebrow = ({ children, color = "var(--color-primary)" }) => {
  return (
    <div
      className="cw-mono"
      style={{
        fontSize: 10.5,
        letterSpacing: "0.09em",
        textTransform: "uppercase",
        color,
        fontWeight: 500,
        marginBottom: 6
      }}
    >
      {children}
    </div>
  );
};

export default Eyebrow;
