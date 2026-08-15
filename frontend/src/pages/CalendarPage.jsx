import React, { useState } from 'react';
import Calendar from '../components/calendar/Calendar';
import Button from '../components/common/Button';
import Modal from '../components/common/Modal';
import PeriodForm from '../components/tracking/PeriodForm';
import { FiPlus } from 'react-icons/fi';

const CalendarPage = () => {
  const [isAddPeriodOpen, setIsAddPeriodOpen] = useState(false);

  return (
    <div className="cw-calendar-page fade-in">
      <div className="page-header">
        <div className="page-header-title">
          <h1>Interactive Calendar</h1>
          <p>View recorded period days, daily journal logs, and estimated future cycle windows.</p>
        </div>

        <div className="page-header-actions">
          <Button variant="rose" icon={FiPlus} onClick={() => setIsAddPeriodOpen(true)}>
            Add Period Record
          </Button>
        </div>
      </div>

      <Calendar />

      <Modal
        isOpen={isAddPeriodOpen}
        onClose={() => setIsAddPeriodOpen(false)}
        title="Log Period Dates"
      >
        <PeriodForm
          onSaveSuccess={() => setIsAddPeriodOpen(false)}
          onCancel={() => setIsAddPeriodOpen(false)}
        />
      </Modal>
    </div>
  );
};

export default CalendarPage;
