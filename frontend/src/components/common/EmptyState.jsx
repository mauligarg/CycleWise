import React from 'react';
import { FiFolder } from 'react-icons/fi';
import Button from './Button';

const EmptyState = ({
  icon: Icon = FiFolder,
  title = 'No data available',
  description = 'Add your first log or entry to view insights.',
  actionLabel,
  onAction
}) => {
  return (
    <div className="cw-empty-state">
      <div className="cw-empty-icon">
        <Icon />
      </div>
      <h3 className="cw-empty-title">{title}</h3>
      <p className="cw-empty-desc">{description}</p>
      {actionLabel && onAction && (
        <Button variant="primary" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
};

export default EmptyState;
