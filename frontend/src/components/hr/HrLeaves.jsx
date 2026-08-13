import React, { useState } from 'react';
import { 
  Check, 
  X, 
  FileText, 
  Umbrella, 
  HeartPulse, 
  ShieldCheck 
} from 'lucide-react';

export default function HrLeaves() {
  const [leaveRequests, setLeaveRequests] = useState([
    { id: 101, empId: 'EMP-005', name: 'Manoj Tiwari', dept: 'Engineering', type: 'Casual Leave', dates: 'Jan 24 - Jan 28', days: '5 Days', reason: 'Family Medical Emergency', status: 'Approved' },
    { id: 102, empId: 'EMP-004', name: 'Pooja Nair', dept: 'HR', type: 'Annual Leave', dates: 'Feb 01 - Feb 05', days: '5 Days', reason: 'Vacation Trip', status: 'Pending' },
    { id: 103, empId: 'EMP-006', name: 'Riya Sharma', dept: 'Design', type: 'Sick Leave', dates: 'Jan 26 - Jan 27', days: '2 Days', reason: 'Fever & Doctor Consultation', status: 'Pending' },
    { id: 104, empId: 'EMP-003', name: 'Suresh Mehta', dept: 'Operations', type: 'Casual Leave', dates: 'Jan 30 - Jan 31', days: '2 Days', reason: 'Personal Work', status: 'Pending' },
    { id: 105, empId: 'EMP-001', name: 'Vikram Sharma', dept: 'Engineering', type: 'Earned Leave', dates: 'Feb 10 - Feb 15', days: '6 Days', reason: 'Home Renovation', status: 'Approved' },
  ]);

  const [selectedLeavePopup, setSelectedLeavePopup] = useState(null);

  const leaveDataMap = {
    'EMP-001': { total: 24, clAlloc: 12, clUsed: 3, plAlloc: 8, plUsed: 2, slAlloc: 4, slUsed: 1 },
    'EMP-002': { total: 24, clAlloc: 12, clUsed: 1, plAlloc: 8, plUsed: 0, slAlloc: 4, slUsed: 0 },
    'EMP-003': { total: 24, clAlloc: 12, clUsed: 4, plAlloc: 8, plUsed: 3, slAlloc: 4, slUsed: 2 },
    'EMP-004': { total: 24, clAlloc: 12, clUsed: 2, plAlloc: 8, plUsed: 1, slAlloc: 4, slUsed: 1 },
    'EMP-005': { total: 24, clAlloc: 12, clUsed: 8, plAlloc: 8, plUsed: 5, slAlloc: 4, slUsed: 3 },
    'EMP-006': { total: 24, clAlloc: 12, clUsed: 2, plAlloc: 8, plUsed: 0, slAlloc: 4, slUsed: 1 },
  };

  const handleAction = (id, newStatus) => {
    setLeaveRequests(prev => prev.map(req => req.id === id ? { ...req, status: newStatus } : req));
  };

  const handleViewBalance = (req) => {
    const stats = leaveDataMap[req.empId] || { total: 24, clAlloc: 12, clUsed: 3, plAlloc: 8, plUsed: 2, slAlloc: 4, slUsed: 1 };
    setSelectedLeavePopup({
      ...req,
      ...stats,
    });
  };

  return (
    <div className="hr-content-wrapper">
      <div className="breadcrumb-group">
        <span className="breadcrumb-muted">HR Management</span>
        <span className="breadcrumb-sep">/</span>
        <span className="breadcrumb-active">Leave Management</span>
      </div>

      <div className="hr-header-bar">
        <h1 className="page-title">Leave Applications & Approvals</h1>
      </div>

      {/* Leave Requests Table */}
      <div className="directory-container">
        <div className="directory-header">
          <h2>Leave Applications (Click employee name to view Leave Balance)</h2>
        </div>

        <div className="table-responsive">
          <table className="custom-table">
            <thead>
              <tr>
                <th>EMPLOYEE NAME</th>
                <th>DEPARTMENT</th>
                <th>LEAVE TYPE</th>
                <th>DATES</th>
                <th>DURATION</th>
                <th>REASON</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {leaveRequests.map((req) => (
                <tr key={req.id}>
                  <td className="emp-name-cell">
                    <button 
                      className="emp-name-link"
                      onClick={() => handleViewBalance(req)}
                      title="Click to view Leave Balance breakdown"
                    >
                      {req.name}
                    </button>
                  </td>
                  <td>{req.dept}</td>
                  <td><span className="status-pill status-probation">{req.type}</span></td>
                  <td className="text-muted">{req.dates}</td>
                  <td className="emp-id-cell">{req.days}</td>
                  <td className="text-muted" style={{ maxWidth: '200px' }}>{req.reason}</td>
                  <td>
                    <span className={`status-pill ${
                      req.status === 'Approved' ? 'status-active' :
                      req.status === 'Pending' ? 'status-probation' : 'status-leave'
                    }`}>
                      {req.status}
                    </span>
                  </td>
                  <td>
                    {req.status === 'Pending' ? (
                      <div style={{ display: 'flex', gap: '6px' }}>
                        <button 
                          className="btn-action approve"
                          onClick={() => handleAction(req.id, 'Approved')}
                        >
                          <Check size={14} /> Approve
                        </button>
                        <button 
                          className="btn-action reject"
                          onClick={() => handleAction(req.id, 'Rejected')}
                        >
                          <X size={14} /> Reject
                        </button>
                      </div>
                    ) : (
                      <span className="text-muted" style={{ fontSize: '12px' }}>Processed</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Leave Count Breakdown Modal */}
      {selectedLeavePopup && (
        <div className="modal-overlay">
          <div className="modal-container leave-popup-card">
            <div className="modal-header">
              <div className="modal-title-group">
                <div className="modal-icon-box" style={{ background: '#E6F7F3', color: '#00A389' }}>
                  <FileText size={22} />
                </div>
                <div>
                  <h3 style={{ fontSize: '18px', fontWeight: '800', color: '#0F172A', margin: 0 }}>{selectedLeavePopup.name}</h3>
                  <span style={{ fontSize: '12px', color: '#64748B', fontWeight: '600' }}>{selectedLeavePopup.dept} Department</span>
                </div>
              </div>
              <button className="modal-close-btn" onClick={() => setSelectedLeavePopup(null)}>
                <X size={18} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {/* Total Summary Banner */}
              <div className="leave-total-banner">
                <div>
                  <span style={{ fontSize: '11px', color: '#64748B', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>ANNUAL LEAVE QUOTA</span>
                  <div style={{ fontSize: '24px', color: '#0F172A', fontWeight: '800', marginTop: '2px' }}>
                    {selectedLeavePopup.total} Days / Year
                  </div>
                </div>
                <div>
                  <span className="status-pill status-active" style={{ fontSize: '13px', padding: '6px 14px' }}>
                    <ShieldCheck size={16} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'text-bottom' }} />
                    {selectedLeavePopup.total - (selectedLeavePopup.clUsed + selectedLeavePopup.plUsed + selectedLeavePopup.slUsed)} Days Available
                  </span>
                </div>
              </div>

              {/* Leave Breakdown Grid */}
              <div className="leave-cards-grid">
                {/* Casual Leave (CL) */}
                <div className="leave-card-item cl">
                  <div className="leave-card-header">
                    <Umbrella size={18} />
                    <span>Casual Leave (CL)</span>
                  </div>
                  <div className="leave-card-count">
                    {selectedLeavePopup.clAlloc - selectedLeavePopup.clUsed} <span className="leave-card-sub">/ {selectedLeavePopup.clAlloc} Left</span>
                  </div>
                  <div className="leave-progress-track">
                    <div 
                      className="leave-progress-bar cl-bar" 
                      style={{ width: `${((selectedLeavePopup.clAlloc - selectedLeavePopup.clUsed) / selectedLeavePopup.clAlloc) * 100}%` }}
                    ></div>
                  </div>
                  <span className="leave-used-text">Used: {selectedLeavePopup.clUsed} days</span>
                </div>

                {/* Privilege Leave (PL) */}
                <div className="leave-card-item pl">
                  <div className="leave-card-header">
                    <FileText size={18} />
                    <span>Privilege Leave (PL)</span>
                  </div>
                  <div className="leave-card-count">
                    {selectedLeavePopup.plAlloc - selectedLeavePopup.plUsed} <span className="leave-card-sub">/ {selectedLeavePopup.plAlloc} Left</span>
                  </div>
                  <div className="leave-progress-track">
                    <div 
                      className="leave-progress-bar pl-bar" 
                      style={{ width: `${((selectedLeavePopup.plAlloc - selectedLeavePopup.plUsed) / selectedLeavePopup.plAlloc) * 100}%` }}
                    ></div>
                  </div>
                  <span className="leave-used-text">Used: {selectedLeavePopup.plUsed} days</span>
                </div>

                {/* Sick Leave (SL) */}
                <div className="leave-card-item sl">
                  <div className="leave-card-header">
                    <HeartPulse size={18} />
                    <span>Sick Leave (SL)</span>
                  </div>
                  <div className="leave-card-count">
                    {selectedLeavePopup.slAlloc - selectedLeavePopup.slUsed} <span className="leave-card-sub">/ {selectedLeavePopup.slAlloc} Left</span>
                  </div>
                  <div className="leave-progress-track">
                    <div 
                      className="leave-progress-bar sl-bar" 
                      style={{ width: `${((selectedLeavePopup.slAlloc - selectedLeavePopup.slUsed) / selectedLeavePopup.slAlloc) * 100}%` }}
                    ></div>
                  </div>
                  <span className="leave-used-text">Used: {selectedLeavePopup.slUsed} days</span>
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn-primary" onClick={() => setSelectedLeavePopup(null)} style={{ width: '100%', justifyContent: 'center' }}>
                  Close Leave Breakdown
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
