import React, { useState } from 'react';
import { ListTodo, Plus, HardHat, Sun, CheckCircle } from 'lucide-react';

export default function ProjectSiteLogs() {
  const [siteLogs, setSiteLogs] = useState([
    { id: 'LOG-8801', site: 'Skyline Tower Site', date: 'Jan 24, 2026', engineer: 'Amit Deshmukh', laborCount: '48 Workers', weather: 'Clear & Sunny', notes: 'Completed 6th Floor RCC Beam shuttering work. Safety audit passed.' },
    { id: 'LOG-8802', site: 'Metro Bridge Site', date: 'Jan 24, 2026', engineer: 'Rakesh Verma', laborCount: '62 Workers', weather: 'Partly Cloudy', notes: 'Piling machine calibration done. Concrete pouring for Pier 4 completed.' },
    { id: 'LOG-8803', site: 'Green Valley Site', date: 'Jan 23, 2026', engineer: 'Manoj Tiwari', laborCount: '35 Workers', weather: 'Clear & Sunny', notes: 'Internal plastering on Block B completed. Sand delivery received.' },
    { id: 'LOG-8804', site: 'Riverside Site', date: 'Jan 22, 2026', engineer: 'Sneha Kulkarni', laborCount: '22 Workers', weather: 'Sunny', notes: 'Electrical conduit piping work on 3rd floor underway.' },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [site, setSite] = useState('Skyline Tower Site');
  const [engineer, setEngineer] = useState('Amit Deshmukh');
  const [laborCount, setLaborCount] = useState('45');
  const [notes, setNotes] = useState('');

  const handleAddLog = (e) => {
    e.preventDefault();
    if (!notes) return;

    const newLog = {
      id: `LOG-${Math.floor(8000 + Math.random() * 1000)}`,
      site: site,
      date: 'Today',
      engineer: engineer,
      laborCount: `${laborCount} Workers`,
      weather: 'Clear & Sunny',
      notes: notes,
    };

    setSiteLogs([newLog, ...siteLogs]);
    setShowModal(false);
    setNotes('');
  };

  return (
    <div className="hr-content-wrapper">
      <div className="breadcrumb-group">
        <span className="breadcrumb-muted">Project Tracking</span>
        <span className="breadcrumb-sep">/</span>
        <span className="breadcrumb-active">Daily Site Logs</span>
      </div>

      <div className="hr-header-bar">
        <h1 className="page-title">Daily Construction Site Logs & Safety Inspection Reports</h1>
        <button className="btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={18} />
          <span>New Daily Site Log</span>
        </button>
      </div>

      <div className="directory-container">
        <div className="directory-header">
          <h2>Daily Work Execution Register</h2>
        </div>

        <div className="table-responsive">
          <table className="custom-table">
            <thead>
              <tr>
                <th>LOG ID</th>
                <th>CONSTRUCTION SITE</th>
                <th>DATE</th>
                <th>SITE ENGINEER</th>
                <th>ON-SITE WORKERS</th>
                <th>WEATHER</th>
                <th>WORK LOG SUMMARY</th>
              </tr>
            </thead>
            <tbody>
              {siteLogs.map((log) => (
                <tr key={log.id}>
                  <td className="emp-id-cell">{log.id}</td>
                  <td className="emp-name-cell">{log.site}</td>
                  <td className="text-muted">{log.date}</td>
                  <td>{log.engineer}</td>
                  <td className="emp-id-cell">{log.laborCount}</td>
                  <td>
                    <span className="status-pill status-probation" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <Sun size={12} /> {log.weather}
                    </span>
                  </td>
                  <td className="text-muted" style={{ maxWidth: '320px' }}>{log.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Log Modal */}
      {showModal && (
        <div className="modal-overlay">
          <form onSubmit={handleAddLog} className="modal-container" style={{ maxWidth: '460px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', borderBottom: '1px solid #F1F5F9', paddingBottom: '12px' }}>
              <div style={{ width: '38px', height: '38px', borderRadius: '10px', backgroundColor: '#E6F7F3', color: '#00A389', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <HardHat size={20} />
              </div>
              <h3 style={{ fontSize: '17px', fontWeight: '800', color: '#0F172A', margin: 0 }}>Log Daily Construction Progress</h3>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Select Construction Site *</label>
              <select 
                value={site}
                onChange={(e) => setSite(e.target.value)}
                style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600' }}
              >
                <option value="Skyline Tower Site">Skyline Tower Site</option>
                <option value="Metro Bridge Site">Metro Bridge Site</option>
                <option value="Green Valley Site">Green Valley Site</option>
                <option value="Riverside Site">Riverside Commercial Site</option>
              </select>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Reporting Engineer *</label>
                <input 
                  type="text"
                  value={engineer}
                  onChange={(e) => setEngineer(e.target.value)}
                  required
                  style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600' }}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>On-Site Labor Count *</label>
                <input 
                  type="number"
                  placeholder="e.g. 50"
                  value={laborCount}
                  onChange={(e) => setLaborCount(e.target.value)}
                  required
                  style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600' }}
                />
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Work Execution & Safety Summary *</label>
              <textarea 
                placeholder="Log daily work completed, shuttering, concrete pouring, or material issues..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows="3"
                required
                style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600', fontFamily: 'inherit' }}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', paddingTop: '12px', borderTop: '1px solid #F1F5F9' }}>
              <button 
                type="button" 
                className="btn-secondary"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="btn-primary"
              >
                Submit Daily Log
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
