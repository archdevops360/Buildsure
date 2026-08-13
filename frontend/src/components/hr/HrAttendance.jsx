import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  CheckCircle2, 
  Clock, 
  XCircle, 
  Search, 
  Calendar 
} from 'lucide-react';

export default function HrAttendance() {
  const [filterStatus, setFilterStatus] = useState('All');
  const [search, setSearch] = useState('');

  const attendanceLogs = [
    { id: 'EMP-001', name: 'Amit Deshmukh', site: 'Skyline Tower Site', checkIn: '08:30 AM', checkOut: '05:30 PM', hours: '9.0 hrs', status: 'Present' },
    { id: 'EMP-002', name: 'Sneha Kulkarni', site: 'Head Office - Pune', checkIn: '09:00 AM', checkOut: '06:00 PM', hours: '9.0 hrs', status: 'Present' },
    { id: 'EMP-003', name: 'Rakesh Verma', site: 'Metro Bridge Site', checkIn: '08:45 AM', checkOut: '05:45 PM', hours: '9.0 hrs', status: 'Present' },
    { id: 'EMP-004', name: 'Pooja Nair', site: 'Head Office - Pune', checkIn: '09:15 AM', checkOut: '06:00 PM', hours: '8.75 hrs', status: 'Late' },
    { id: 'EMP-005', name: 'Manoj Tiwari', site: 'Green Valley Site', checkIn: '-', checkOut: '-', hours: '0 hrs', status: 'On Leave' },
    { id: 'EMP-006', name: 'Riya Sharma', site: 'Riverside Commercial Site', checkIn: '09:00 AM', checkOut: '05:30 PM', hours: '8.5 hrs', status: 'Present' },
    { id: 'EMP-007', name: 'Vikram Joshi', site: 'Warehouse Facility Site', checkIn: '08:15 AM', checkOut: '05:15 PM', hours: '9.0 hrs', status: 'Present' },
  ];

  const filteredLogs = attendanceLogs.filter(log => {
    const matchesSearch = log.name.toLowerCase().includes(search.toLowerCase()) || log.site.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filterStatus === 'All' || log.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="hr-content-wrapper">
      <div className="breadcrumb-group">
        <span className="breadcrumb-muted">HR Management</span>
        <span className="breadcrumb-sep">/</span>
        <span className="breadcrumb-active">Attendance & Logs</span>
      </div>

      <div className="hr-header-bar">
        <h1 className="page-title">Attendance & Onsite Logs</h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '6px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#FFFFFF', fontSize: '12px', fontWeight: '700', color: '#1E293B' }}>
          <Calendar size={16} style={{ color: '#00A389' }} />
          <span>Today: Jan 24, 2026</span>
        </div>
      </div>

      {/* Attendance Metric Stat Cards - Compact Layout */}
      <div className="hr-stats-grid">
        <div className="hr-stat-card">
          <div className="hr-stat-label">Total Employees Present</div>
          <div className="hr-stat-header">
            <div className="hr-stat-left-group">
              <div className="hr-stat-icon-box" style={{ backgroundColor: '#DCFCE7', color: '#16A34A' }}>
                <CheckCircle2 size={18} />
              </div>
              <div className="hr-stat-value">164</div>
            </div>
            <span className="hr-stat-badge badge-green">91% Attendance</span>
          </div>
        </div>

        <div className="hr-stat-card">
          <div className="hr-stat-label">Late Employees</div>
          <div className="hr-stat-header">
            <div className="hr-stat-left-group">
              <div className="hr-stat-icon-box" style={{ backgroundColor: '#FEF3C7', color: '#D97706' }}>
                <Clock size={18} />
              </div>
              <div className="hr-stat-value">12</div>
            </div>
            <span className="hr-stat-badge badge-amber">12 Staff</span>
          </div>
        </div>

        <div className="hr-stat-card">
        <div className="hr-stat-label">Employees On Leave</div>
          <div className="hr-stat-header">
            <div className="hr-stat-left-group">
              <div className="hr-stat-icon-box" style={{ backgroundColor: '#FEE2E2', color: '#DC2626' }}>
                <XCircle size={18} />
              </div>
              <div className="hr-stat-value">14</div>
            </div>
            <span className="hr-stat-badge badge-red">Approved</span>
          </div>
        </div>
      </div>

      {/* Directory Table Card */}
      <div className="directory-container">
        <div className="directory-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <h2>Daily Attendance Sheet</h2>
          <div className="hr-actions">
            <div className="search-box">
              <Search className="search-icon" />
              <input 
                type="text" 
                placeholder="Search staff or site..."
                value={search}
                onChange={(e) => setSearch(e.target.value)} 
              />
            </div>
            <div style={{ display: 'flex', gap: '6px' }}>
              {['All', 'Present', 'Late', 'On Leave'].map((st) => (
                <button
                  key={st}
                  onClick={() => setFilterStatus(st)}
                  className={`btn-secondary ${filterStatus === st ? 'btn-primary' : ''}`}
                  style={{ padding: '6px 14px', fontSize: '12px', borderRadius: '8px' }}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="table-responsive">
          <table className="custom-table">
            <thead>
              <tr>
                <th>EMP ID</th>
                <th>EMPLOYEE NAME</th>
                <th>ASSIGNED SITE / OFFICE</th>
                <th>CHECK-IN</th>
                <th>CHECK-OUT</th>
                <th>WORK HOURS</th>
                <th>STATUS</th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.map((log) => (
                <tr key={log.id}>
                  <td className="emp-id-cell">{log.id}</td>
                  <td className="emp-name-cell">
                    <Link 
                      to={`/hr/employee/${log.id}`}
                      className="emp-name-link"
                    >
                      {log.name}
                    </Link>
                  </td>
                  <td>{log.site}</td>
                  <td>{log.checkIn}</td>
                  <td>{log.checkOut}</td>
                  <td className="text-muted">{log.hours}</td>
                  <td>
                    <span className={`status-pill ${
                      log.status === 'Present' ? 'status-active' :
                      log.status === 'Late' ? 'status-probation' : 'status-leave'
                    }`}>
                      {log.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
