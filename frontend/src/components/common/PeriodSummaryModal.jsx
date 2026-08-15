import React, { useState } from 'react';
import Modal from './Modal';
import PeriodSummaryView from '../analytics/PeriodSummaryView';
import DailyTracker from '../tracking/DailyTracker';
import { formatReadableDate } from '../../utils/dateUtils';

const PeriodSummaryModal = ({ isOpen, onClose, period, dailyLogs = {} }) => {
  const [selectedDayDate, setSelectedDayDate] = useState(null);

  if (!period) return null;

  const title = `Period Summary — ${formatReadableDate(period.startDate, false)} to ${formatReadableDate(period.endDate, true)}`;

  return (
    <>
      <Modal isOpen={isOpen} onClose={onClose} title={title} maxWidth={860}>
        <PeriodSummaryView
          period={period}
          dailyLogs={dailyLogs}
          onLogDayClick={(dateKey) => setSelectedDayDate(dateKey)}
        />
      </Modal>

      {/* Daily Tracker Modal when user clicks a specific day in timeline */}
      {selectedDayDate && (
        <Modal
          isOpen={true}
          onClose={() => setSelectedDayDate(null)}
          title={`Log Entry for ${formatReadableDate(selectedDayDate)}`}
        >
          <DailyTracker
            selectedDate={selectedDayDate}
            onSaveSuccess={() => setSelectedDayDate(null)}
          />
        </Modal>
      )}
    </>
  );
};

export default PeriodSummaryModal;
