import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  Clock, 
  CheckCircle2, 
  MapPin, 
  Hand, 
  AlertTriangle 
} from 'lucide-react';
import './MyAttendance.css';

export default function MyAttendance() {
  const [currentDate, setCurrentDate] = useState('');
  const [currentTime, setCurrentTime] = useState('');
  const [status, setStatus] = useState(''); // Blank by default
  const [siteName, setSiteName] = useState('');
  const [clockInTime, setClockInTime] = useState(null);
  const [clockOutTime, setClockOutTime] = useState(null);

  // Update current date and live time
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const dateOptions = { day: 'numeric', month: 'short', year: 'numeric' };
      setCurrentDate(now.toLocaleDateString('en-GB', dateOptions));
      
      const timeOptions = { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false };
      setCurrentTime(now.toLocaleTimeString('en-GB', timeOptions));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Handle status selection change
  const handleStatusChange = (newStatus) => {
    setStatus(newStatus);
    // When "Present" is selected, automatically punch in!
    if (newStatus === 'Present' && !clockInTime) {
      const now = new Date();
      const timeStr = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
      setClockInTime(timeStr);
    }
  };

  // Handle manual punch action (used for On Site punch in or Punch Out)
  const handlePunchAction = () => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
    
    if (!clockInTime) {
      setClockInTime(timeStr);
    } else if (!clockOutTime) {
      setClockOutTime(timeStr);
    }
  };

  const handleKeyDownSiteName = (e) => {
    if (e.key === 'Enter' && siteName.trim() && !clockInTime) {
      handlePunchAction();
    }
  };

  return (
    <div className="my-attendance-wrapper">
      {/* Page Header */}
      <div className="attendance-page-header">
        <div>
          <div className="attendance-breadcrumb">
            <span>Dashboard</span>
            <span className="breadcrumb-divider">/</span>
            <span className="breadcrumb-active">My Attendance</span>
          </div>
        </div>

        <div className="header-meta-group">
          {/* Current Date Badge */}
          <div className="date-chip">
            <Calendar size={16} className="text-teal" />
            <span>{currentDate || '13 Aug 2026'}</span>
          </div>

          {/* Employee Chip */}
          <div className="emp-chip">
            <div className="emp-avatar-circle">A</div>
            <div className="emp-chip-info">
              <div className="emp-chip-name">Amit Deshmukh</div>
              <div className="emp-chip-sub">EMP-001 · Site Engineer</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Attendance Container Card */}
      <div className="attendance-card-main">
        {/* Card Header Bar */}
        <div className="card-header-bar">
          <div className="card-header-title">
            <div className="card-icon-wrapper">
              <Clock size={20} color="#FFFFFF" />
            </div>
            <div>
              <h3>Today's Attendance</h3>
            </div>
          </div>
          <div className="live-status-pill">
            <span className="pulse-dot"></span>
            <span>Live Sync Active</span>
          </div>
        </div>

        {/* Live Working Hours & Progress Widget */}
        <div className="working-hours-card-body">
          <div className="hours-metrics-grid">
            {/* Timer Block */}
            <div className="timer-metric-box">
              <div className="metric-label">
                <span>Total Working Hours</span>
                <span className="live-badge">Live</span>
              </div>
              <div className="timer-display">
                <span className="hours-live">
                  {clockInTime && !clockOutTime ? currentTime : (clockInTime && clockOutTime ? "08:00:00" : "00:00:00")}
                </span>
                <span className="hours-target"> / 8:00:00</span>
              </div>
            </div>

            {/* Shift Requirement Progress */}
            <div className="shift-progress-box">
              <div className="progress-label-row">
                <span>Shift Requirement</span>
                <span className="progress-percent">{clockInTime ? (clockOutTime ? '100%' : '78%') : '0%'}</span>
              </div>
              <div className="progress-track">
                <div 
                  className="progress-fill" 
                  style={{ width: clockInTime ? (clockOutTime ? '100%' : '78%') : '0%' }}
                ></div>
              </div>
              <div className="shift-sub-text">
                {clockInTime 
                  ? (clockOutTime ? 'Shift Completed successfully' : '7.5 hours completed. Need 0.5 hours for Full Day')
                  : 'Not started yet. Please select status to punch in.'}
              </div>
            </div>
          </div>

          {/* Attendance Action Table */}
          <div className="punch-table-card">
            <div className="table-responsive">
              <table className="attendance-action-table">
                <thead>
                  <tr>
                    <th>STATUS & LOCATION</th>
                    <th>CLOCK IN TIME</th>
                    <th>CLOCK OUT TIME</th>
                    <th>REQUIRED TIME</th>
                    <th>ACTION</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <div className="status-input-group">
                        <select 
                          value={status} 
                          onChange={(e) => handleStatusChange(e.target.value)}
                          disabled={!!clockInTime}
                          className={`custom-status-select ${
                            status === 'Present' ? 'select-present' : 
                            status === 'On Site' ? 'select-onsite' : 'select-empty'
                          }`}
                        >
                          <option value="" disabled hidden>Select Status...</option>
                          <option value="Present">✅ Present (Office)</option>
                          <option value="On Site">🏗️ On Site (Field)</option>
                        </select>

                        {status === 'On Site' && (
                          <div className="site-input-container">
                            <MapPin size={15} className="site-input-icon" />
                            <input 
                              type="text" 
                              placeholder="Enter Site Name & Press Enter to Punch In" 
                              value={siteName}
                              onChange={(e) => setSiteName(e.target.value)}
                              onKeyDown={handleKeyDownSiteName}
                              disabled={!!clockInTime}
                              className="site-name-field"
                              autoFocus
                            />
                          </div>
                        )}
                      </div>
                    </td>
                    <td>
                      <span className={`time-display-badge ${clockInTime ? 'active' : ''}`}>
                        {clockInTime || '— : — : —'}
                      </span>
                    </td>
                    <td>
                      <span className={`time-display-badge ${clockOutTime ? 'active' : ''}`}>
                        {clockOutTime || '— : — : —'}
                      </span>
                    </td>
                    <td>
                      <span className="req-time-text">8 Hours</span>
                    </td>
                    <td>
                      {!clockOutTime ? (
                        <button 
                          className={`btn-punch ${clockInTime ? 'btn-punch-out' : 'btn-punch-in'}`}
                          onClick={handlePunchAction}
                          disabled={!status || (status === 'On Site' && !siteName.trim() && !clockInTime)}
                        >
                          <Hand size={18} />
                          <span>
                            {clockInTime 
                              ? 'Clock Out' 
                              : (status === 'On Site' && !siteName.trim() ? 'Enter Site Name' : 'Punch In')}
                          </span>
                        </button>
                      ) : (
                        <div className="completed-tag">
                          <CheckCircle2 size={16} color="#10B981" />
                          <span>Punched Out</span>
                        </div>
                      )}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
