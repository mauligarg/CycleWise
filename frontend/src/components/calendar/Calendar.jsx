import React, { useState, useEffect } from 'react';
import {
  FiChevronLeft,
  FiChevronRight,
  FiCalendar,
  FiEdit3,
  FiHeart,
  FiStar
} from 'react-icons/fi';
import DayDetails from './DayDetails';
import {
  getDaysInMonth,
  getFirstDayOfMonth,
  formatDateKey,
  getTodayKey,
  formatReadableDate
} from '../../utils/dateUtils';
import { getPeriodRecords, getDailyLogs, getProfile } from '../../utils/storage';
import { calculateCycleStats } from '../../utils/cycleCalculations';

const Calendar = () => {
  const todayKey = getTodayKey();
  const todayDateObj = new Date();

  const [currentYear, setCurrentYear] = useState(todayDateObj.getFullYear());
  const [currentMonth, setCurrentMonth] = useState(todayDateObj.getMonth());
  const [selectedDate, setSelectedDate] = useState(todayKey);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [periods, setPeriods] = useState(getPeriodRecords());
  const [dailyLogs, setDailyLogs] = useState(getDailyLogs());
  const [profile, setProfile] = useState(getProfile());
  const [stats, setStats] = useState(calculateCycleStats(periods, profile));

  useEffect(() => {
    const handleUpdate = () => {
      const p = getPeriodRecords();
      const prof = getProfile();
      setPeriods(p);
      setDailyLogs(getDailyLogs());
      setProfile(prof);
      setStats(calculateCycleStats(p, prof));
    };
    window.addEventListener('cyclewise_data_updated', handleUpdate);
    return () => window.removeEventListener('cyclewise_data_updated', handleUpdate);
  }, []);

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const handleGoToToday = () => {
    setCurrentYear(todayDateObj.getFullYear());
    setCurrentMonth(todayDateObj.getMonth());
    setSelectedDate(todayKey);
  };

  const handleDateClick = (dateStr) => {
    setSelectedDate(dateStr);
    setIsModalOpen(true);
  };

  const monthName = new Date(currentYear, currentMonth).toLocaleString('default', { month: 'long' });
  const totalDays = getDaysInMonth(currentYear, currentMonth);
  const firstDayOfWeek = getFirstDayOfMonth(currentYear, currentMonth);

  // Period check
  const getPeriodMatch = (dateStr) => {
    return periods.find((p) => dateStr >= p.startDate && dateStr <= p.endDate);
  };

  // Predicted Period check
  const isPredictedPeriod = (dateStr) => {
    if (!stats.hasData || !stats.estimatedNextPeriod) return false;
    const start = stats.estimatedNextPeriod;
    const end = stats.estimatedNextPeriodEnd || start;
    return dateStr >= start && dateStr <= end;
  };

  // Journal log check
  const getLogData = (dateStr) => {
    return dailyLogs[dateStr] || null;
  };

  // Compute month summary statistics
  let monthPeriodDaysCount = 0;
  let monthJournalCount = 0;

  for (let d = 1; d <= totalDays; d++) {
    const dObj = new Date(currentYear, currentMonth, d);
    const dateStr = formatDateKey(dObj);
    if (getPeriodMatch(dateStr)) monthPeriodDaysCount++;
    if (getLogData(dateStr)) monthJournalCount++;
  }

  const cells = [
    ...Array(firstDayOfWeek).fill(null),
    ...Array.from({ length: totalDays }, (_, i) => i + 1)
  ];

  return (
    <div className="cw-panel" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Top Monthly Quick Stats Bar */}
      <div className="cw-calendar-stats-grid">
        <div className="cw-stat-card">
          <div className="stat-icon rose">
            <FiHeart size={16} />
          </div>
          <div className="stat-info">
            <span className="stat-label">Period Days ({monthName})</span>
            <span className="stat-value">{monthPeriodDaysCount} Days</span>
          </div>
        </div>

        <div className="cw-stat-card">
          <div className="stat-icon sage">
            <FiEdit3 size={16} />
          </div>
          <div className="stat-info">
            <span className="stat-label">Journal Logs ({monthName})</span>
            <span className="stat-value">{monthJournalCount} Logged</span>
          </div>
        </div>

        <div className="cw-stat-card">
          <div className="stat-icon gold">
            <FiCalendar size={16} />
          </div>
          <div className="stat-info">
            <span className="stat-label">Predicted Next Period</span>
            <span className="stat-value">
              {stats.hasData && stats.estimatedNextPeriod
                ? formatReadableDate(stats.estimatedNextPeriod)
                : 'No data yet'}
            </span>
          </div>
        </div>
      </div>

      {/* Main Month Navigation & Controls */}
      <div className="cw-card cw-calendar-header-card">
        <div className="cw-month-nav">
          <button className="cw-month-nav-btn" onClick={handlePrevMonth} title="Previous Month">
            <FiChevronLeft size={16} />
          </button>

          <div className="cw-month-title-wrapper">
            <h2 className="cw-display cw-month-title">
              {monthName} {currentYear}
            </h2>
            <span className="cw-month-subtext">
              {stats.currentPhase?.name ? `Current: ${stats.currentPhase.name} Phase` : 'Cycle Tracking Calendar'}
            </span>
          </div>

          <button className="cw-month-nav-btn" onClick={handleNextMonth} title="Next Month">
            <FiChevronRight size={16} />
          </button>
        </div>

        <div className="cw-header-actions">
          <button className="cw-btn-today" onClick={handleGoToToday}>
            <FiStar size={13} /> Today
          </button>

          {/* Interactive Legend */}
          <div className="cw-calendar-legend">
            <span className="legend-item">
              <span className="dot period" /> Period
            </span>
            <span className="legend-item">
              <span className="dot predicted" /> Predicted
            </span>
            <span className="legend-item">
              <span className="dot journal" /> Journal Log
            </span>
          </div>
        </div>
      </div>

      {/* Calendar Grid Card */}
      <div className="cw-card cw-calendar-grid-card">
        {/* Day of Week Headers */}
        <div className="cw-week-header-grid">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d, idx) => (
            <div key={d} className={`cw-week-header-cell ${idx === 0 || idx === 6 ? 'weekend' : ''}`}>
              {d}
            </div>
          ))}
        </div>

        {/* Date Cells Grid */}
        <div className="cw-month-grid">
          {cells.map((day, i) => {
            if (!day) {
              return <div key={`empty-${i}`} className="cw-daycell empty" />;
            }

            const dObj = new Date(currentYear, currentMonth, day);
            const dateStr = formatDateKey(dObj);
            const isToday = dateStr === todayKey;
            const periodMatch = getPeriodMatch(dateStr);
            const isPredicted = !periodMatch && isPredictedPeriod(dateStr);
            const logData = getLogData(dateStr);
            const isSelected = dateStr === selectedDate;
            const dayOfWeek = dObj.getDay();
            const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;

            let cellClass = 'cw-daycell';
            if (periodMatch) cellClass += ' has-period';
            if (isPredicted) cellClass += ' is-predicted';
            if (isToday) cellClass += ' is-today';
            if (isSelected) cellClass += ' is-selected';
            if (isWeekend) cellClass += ' is-weekend';

            return (
              <div
                key={dateStr}
                className={cellClass}
                onClick={() => handleDateClick(dateStr)}
              >
                <div className="cell-top">
                  <span className={`day-number ${isToday ? 'today-badge' : ''}`}>{day}</span>
                  {isToday && <span className="today-chip">TODAY</span>}
                </div>

                <div className="cell-bottom-dots">
                  {periodMatch && <span className="cw-dot period" title="Period Day" />}
                  {isPredicted && <span className="cw-dot predicted" title="Predicted Period" />}
                  {logData && <span className="cw-dot journal" title="Journal Logged" />}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <DayDetails
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        dateKey={selectedDate}
      />
    </div>
  );
};

export default Calendar;
