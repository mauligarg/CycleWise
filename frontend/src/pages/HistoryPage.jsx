import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import CycleHistory from '../components/history/CycleHistory';
import PeriodComparison from '../components/analytics/PeriodComparison';
import LongTermPatterns from '../components/analytics/LongTermPatterns';
import Modal from '../components/common/Modal';
import PeriodForm from '../components/tracking/PeriodForm';
import Eyebrow from '../components/common/Eyebrow';
import { FiPlus } from 'react-icons/fi';
import { getPeriodRecords, getProfile, getDailyLogs } from '../utils/storage';
import { calculateCycleStats } from '../utils/cycleCalculations';

const HistoryPage = () => {
  const [searchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';

  const [periods, setPeriods] = useState(getPeriodRecords());
  const [dailyLogs, setDailyLogs] = useState(getDailyLogs());
  const [stats, setStats] = useState(calculateCycleStats(periods, getProfile()));
  const [isAddPeriodOpen, setIsAddPeriodOpen] = useState(false);

  useEffect(() => {
    const handleUpdate = () => {
      const p = getPeriodRecords();
      const dl = getDailyLogs();
      setPeriods(p);
      setDailyLogs(dl);
      setStats(calculateCycleStats(p, getProfile()));
    };
    window.addEventListener('cyclewise_data_updated', handleUpdate);
    return () => window.removeEventListener('cyclewise_data_updated', handleUpdate);
  }, []);

  return (
    <div className="cw-panel" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 12 }}>
        <div>
          <Eyebrow>{periods.length} cycles recorded</Eyebrow>
          <p style={{ color: "var(--text-muted)", fontSize: 13.5, margin: "4px 0 0" }}>
            Review past cycles, bleeding durations, period day summaries, and personal notes.
          </p>
        </div>

        <button
          className="cw-btn-primary"
          onClick={() => setIsAddPeriodOpen(true)}
          style={{
            background: "var(--color-primary)",
            color: "#fff",
            border: "none",
            borderRadius: 999,
            padding: "10px 18px",
            fontSize: 13,
            fontWeight: 600,
            display: "flex",
            alignItems: "center",
            gap: 6
          }}
        >
          <FiPlus size={14} /> Add period entry
        </button>
      </div>

      <CycleHistory history={stats.cycleHistory} initialSearch={initialSearch} />

      <PeriodComparison periods={periods} dailyLogs={dailyLogs} />

      <LongTermPatterns periods={periods} dailyLogs={dailyLogs} />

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

export default HistoryPage;

