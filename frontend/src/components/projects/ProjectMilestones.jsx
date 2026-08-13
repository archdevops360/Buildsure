import React, { useState } from 'react';
import { CheckSquare, Plus, CheckCircle2, Clock, AlertTriangle } from 'lucide-react';

export default function ProjectMilestones({ projects }) {
  const [milestones, setMilestones] = useState([
    { id: 'MS-101', project: 'Skyline Tower Site', phase: 'Foundation & Footing RCC', targetDate: 'Jan 30, 2026', progress: 100, status: 'Completed' },
    { id: 'MS-102', project: 'Skyline Tower Site', phase: 'Superstructure Slab (Floors 1-5)', targetDate: 'Mar 15, 2026', progress: 75, status: 'In Progress' },
    { id: 'MS-103', project: 'Metro Bridge Site', phase: 'Pier Foundation Piling Work', targetDate: 'Jan 20, 2026', progress: 55, status: 'Delayed' },
    { id: 'MS-104', project: 'Green Valley Site', phase: 'External Masonry & Plastering', targetDate: 'Feb 28, 2026', progress: 90, status: 'In Progress' },
    { id: 'MS-105', project: 'Riverside Commercial Site', phase: 'Glass Façade & Interior Fitout', targetDate: 'May 10, 2026', progress: 40, status: 'In Progress' },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [selectedProjName, setSelectedProjName] = useState(projects[0]?.name || 'Skyline Tower Site');
  const [phaseName, setPhaseName] = useState('');
  const [targetDate, setTargetDate] = useState('2026-03-31');

  const handleAddMilestone = (e) => {
    e.preventDefault();
    if (!phaseName) return;

    const newMs = {
      id: `MS-${Math.floor(100 + Math.random() * 900)}`,
      project: selectedProjName,
      phase: phaseName,
      targetDate: targetDate,
      progress: 0,
      status: 'In Progress',
    };

    setMilestones([...milestones, newMs]);
    setShowModal(false);
    setPhaseName('');
  };

  const handleToggleComplete = (id) => {
    setMilestones(prev =>
      prev.map(m => m.id === id ? { ...m, progress: m.progress === 100 ? 50 : 100, status: m.progress === 100 ? 'In Progress' : 'Completed' } : m)
    );
  };

  return (
    <div className="hr-content-wrapper">
      <div className="breadcrumb-group">
        <span className="breadcrumb-muted">Project Tracking</span>
        <span className="breadcrumb-sep">/</span>
        <span className="breadcrumb-active">Milestone Tracking</span>
      </div>

      <div className="hr-header-bar">
        <h1 className="page-title">Site Milestone Schedule & Engineering Progress</h1>
        <button className="btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={18} />
          <span>Add Project Milestone</span>
        </button>
      </div>

      <div className="directory-container">
        <div className="directory-header">
          <h2>Construction Phase Milestones</h2>
        </div>

        <div className="table-responsive">
          <table className="custom-table">
            <thead>
              <tr>
                <th>MILESTONE ID</th>
                <th>PROJECT SITE</th>
                <th>ENGINEERING PHASE</th>
                <th>TARGET DEADLINE</th>
                <th style={{ minWidth: '140px' }}>PROGRESS</th>
                <th>STATUS</th>
                <th style={{ textAlign: 'center' }}>ACTION</th>
              </tr>
            </thead>
            <tbody>
              {milestones.map((ms) => (
                <tr key={ms.id}>
                  <td className="emp-id-cell">{ms.id}</td>
                  <td className="emp-name-cell">{ms.project}</td>
                  <td>{ms.phase}</td>
                  <td className="text-muted">{ms.targetDate}</td>
                  <td>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <span style={{ fontSize: '11px', fontWeight: '700' }}>{ms.progress}%</span>
                      <div style={{ height: '6px', width: '100%', backgroundColor: '#E2E8F0', borderRadius: '999px', overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: `${ms.progress}%`, backgroundColor: ms.progress === 100 ? '#16A34A' : '#00A389' }}></div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className={`status-pill ${
                      ms.status === 'Completed' ? 'status-active' :
                      ms.status === 'Delayed' ? 'status-leave' : 'status-probation'
                    }`}>
                      {ms.status}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', justifyContent: 'center' }}>
                      <button 
                        className={`btn-action ${ms.status === 'Completed' ? 'reject' : 'approve'}`}
                        onClick={() => handleToggleComplete(ms.id)}
                      >
                        {ms.status === 'Completed' ? 'Reopen' : 'Mark Complete'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Milestone Modal */}
      {showModal && (
        <div className="modal-overlay">
          <form onSubmit={handleAddMilestone} className="modal-container" style={{ maxWidth: '440px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', borderBottom: '1px solid #F1F5F9', paddingBottom: '12px' }}>
              <div style={{ width: '38px', height: '38px', borderRadius: '10px', backgroundColor: '#E6F7F3', color: '#00A389', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <CheckSquare size={20} />
              </div>
              <h3 style={{ fontSize: '17px', fontWeight: '800', color: '#0F172A', margin: 0 }}>Add Construction Milestone</h3>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Select Construction Site *</label>
              <select 
                value={selectedProjName}
                onChange={(e) => setSelectedProjName(e.target.value)}
                style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600' }}
              >
                {projects.map(p => (
                  <option key={p.id} value={p.name}>{p.name}</option>
                ))}
              </select>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Engineering Phase Title *</label>
              <input 
                type="text"
                placeholder="e.g. Structural RCC Floor Slab 8"
                value={phaseName}
                onChange={(e) => setPhaseName(e.target.value)}
                required
                style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Target Completion Deadline *</label>
              <input 
                type="date"
                value={targetDate}
                onChange={(e) => setTargetDate(e.target.value)}
                required
                style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600' }}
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
                Save Milestone
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
