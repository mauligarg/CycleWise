import React, { useState } from 'react';
import { FiEdit3, FiTrash2, FiSearch, FiFilter, FiBarChart2 } from 'react-icons/fi';
import Modal from '../common/Modal';
import ConfirmDialog from '../common/ConfirmDialog';
import EmptyState from '../common/EmptyState';
import PeriodForm from '../tracking/PeriodForm';
import PeriodSummaryModal from '../common/PeriodSummaryModal';
import { formatReadableDate } from '../../utils/dateUtils';
import { deletePeriodRecord, getDailyLogs } from '../../utils/storage';

const CycleHistory = ({ history = [], initialSearch = '' }) => {
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [flowFilter, setFlowFilter] = useState('All');
  const [editingPeriod, setEditingPeriod] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [summaryPeriod, setSummaryPeriod] = useState(null);

  const dailyLogs = getDailyLogs();

  const filteredHistory = history.filter((item) => {
    const matchesSearch =
      searchQuery === '' ||
      item.startDate.includes(searchQuery) ||
      item.endDate.includes(searchQuery) ||
      (item.notes && item.notes.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (item.flowIntensity && item.flowIntensity.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesFlow = flowFilter === 'All' || item.flowIntensity === flowFilter;

    return matchesSearch && matchesFlow;
  });

  const handleDeleteConfirm = () => {
    if (deletingId) {
      deletePeriodRecord(deletingId);
      setDeletingId(null);
    }
  };

  return (
    <div className="cw-card" style={{ padding: 0, overflow: "hidden" }}>
      {/* Table Filters */}
      <div style={{ padding: "14px 22px", borderBottom: "1px solid var(--border-color)", display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "space-between", alignItems: "center" }}>
        <div className="cw-search-box">
          <FiSearch className="cw-search-icon" />
          <input
            type="text"
            className="cw-input"
            placeholder="Search dates, notes…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <FiFilter size={14} color="var(--text-light)" />
          <select
            className="cw-select"
            value={flowFilter}
            onChange={(e) => setFlowFilter(e.target.value)}
            style={{ width: "auto", fontSize: 12.5, padding: "5px 10px" }}
          >
            <option value="All">All Flow Intensities</option>
            <option value="Light">Light Flow</option>
            <option value="Medium">Medium Flow</option>
            <option value="Heavy">Heavy Flow</option>
          </select>
        </div>
      </div>

      {filteredHistory.length === 0 ? (
        <EmptyState
          title="No cycle records found"
          description={searchQuery ? "No entries match your search criteria." : "Start by recording your first period entry."}
        />
      ) : (
        <>
          {/* Table Header */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "70px 1fr 90px 90px 90px 130px 70px",
              padding: "14px 22px",
              borderBottom: "1px solid var(--border-color)",
              background: "var(--bg-surface-hover)"
            }}
          >
            {["Cycle", "Dates", "Length", "Duration", "Flow", "Summary", "Actions"].map((h, i) => (
              <div
                key={i}
                className="cw-mono"
                style={{
                  fontSize: 10.5,
                  letterSpacing: "0.06em",
                  color: "var(--text-light)",
                  textTransform: "uppercase"
                }}
              >
                {h}
              </div>
            ))}
          </div>

          {/* Table Rows */}
          {filteredHistory.map((row, idx) => (
            <div
              key={row.id || idx}
              className="cw-row"
              style={{
                display: "grid",
                gridTemplateColumns: "70px 1fr 90px 90px 90px 130px 70px",
                padding: "18px 22px",
                alignItems: "center",
                borderBottom: idx < filteredHistory.length - 1 ? "1px solid var(--border-color)" : "none"
              }}
            >
              <div style={{ fontWeight: 600, fontSize: 13.5, color: "var(--color-primary)" }}>
                C{row.cycleNumber || filteredHistory.length - idx}
              </div>

              <div style={{ fontSize: 13.5, color: "var(--text-main)" }}>
                {formatReadableDate(row.startDate)} – {formatReadableDate(row.endDate)}
              </div>

              <div style={{ fontSize: 13, color: "var(--text-muted)" }}>
                {row.cycleLength ? `${row.cycleLength} days` : 'Baseline'}
              </div>

              <div style={{ fontSize: 13, color: "var(--text-muted)" }}>
                {row.duration} days
              </div>

              <div>
                <span
                  style={{
                    fontSize: 11.5,
                    fontWeight: 600,
                    padding: "4px 10px",
                    borderRadius: 999,
                    background: "var(--color-primary-light)",
                    color: "var(--color-primary)"
                  }}
                >
                  {row.flowIntensity || 'Medium'}
                </span>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setSummaryPeriod(row)}
                  className="cw-btn-secondary"
                  style={{
                    padding: "5px 12px",
                    borderRadius: 999,
                    fontSize: 12,
                    fontWeight: 600,
                    color: "var(--color-plum)",
                    border: "1px solid var(--color-plum)",
                    background: "var(--color-plum-light)",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 4
                  }}
                >
                  <FiBarChart2 size={12} /> View Summary
                </button>
              </div>

              <div style={{ display: "flex", gap: 6 }}>
                <button
                  type="button"
                  onClick={() => setEditingPeriod(row)}
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: "50%",
                    border: "1px solid var(--border-color)",
                    background: "var(--bg-surface)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer"
                  }}
                  aria-label="Edit record"
                >
                  <FiEdit3 size={12} />
                </button>
                <button
                  type="button"
                  onClick={() => setDeletingId(row.id)}
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: "50%",
                    border: "1px solid var(--border-color)",
                    background: "var(--bg-surface)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer"
                  }}
                  aria-label="Delete record"
                >
                  <FiTrash2 size={12} color="var(--color-primary)" />
                </button>
              </div>
            </div>
          ))}
        </>
      )}

      {/* Period Summary Modal */}
      {summaryPeriod && (
        <PeriodSummaryModal
          isOpen={true}
          onClose={() => setSummaryPeriod(null)}
          period={summaryPeriod}
          dailyLogs={dailyLogs}
        />
      )}

      {/* Edit Modal */}
      {editingPeriod && (
        <Modal
          isOpen={true}
          onClose={() => setEditingPeriod(null)}
          title="Edit Period Record"
        >
          <PeriodForm
            initialData={editingPeriod}
            onSaveSuccess={() => setEditingPeriod(null)}
            onCancel={() => setEditingPeriod(null)}
          />
        </Modal>
      )}

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!deletingId}
        onClose={() => setDeletingId(null)}
        onConfirm={handleDeleteConfirm}
        title="Delete Period Record?"
        message="Are you sure you want to remove this cycle record? Your cycle statistics and predictions will update automatically."
        confirmText="Delete Record"
      />
    </div>
  );
};

export default CycleHistory;

