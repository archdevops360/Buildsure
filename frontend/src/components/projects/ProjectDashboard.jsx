import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Search, 
  Plus, 
  MapPin, 
  Calendar, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  Edit2, 
  ChevronLeft, 
  ChevronRight,
  Eye,
  X,
  PackageCheck,
  Users
} from 'lucide-react';

export default function ProjectDashboard({ 
  user = { role: 'employee', name: 'Amit Deshmukh' }, 
  projects = [], 
  setProjects, 
  hideWelcome, 
  dailyMaterialLogs = [],
  materialRequisitions = [],
  onApproveRequisition,
  onRejectRequisition
}) {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');

  const isSiteIncharge = user?.role === 'employee';

  const assignedProjects = isSiteIncharge
    ? (projects || []).filter(
        (p) => 
          (p.manager && p.manager.toLowerCase().includes('amit')) || 
          (p.siteEngineer && p.siteEngineer.toLowerCase().includes('amit')) ||
          p.id === 'PRJ-101'
      )
    : (projects || []);

  const pendingRequisitions = (materialRequisitions || []).filter((r) => r.status === 'Pending Approval');

  // Update progress modal state
  const [selectedProjForUpdate, setSelectedProjForUpdate] = useState(null);
  const [newProgress, setNewProgress] = useState(0);
  const [newOperationalStatus, setNewOperationalStatus] = useState('Active On-Site');
  const [newMaterialHealth, setNewMaterialHealth] = useState('Healthy');
  const [newNote, setNewNote] = useState('');

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  const handleUpdateProgressSubmit = (e) => {
    e.preventDefault();
    if (!selectedProjForUpdate) return;

    setProjects((prev) =>
      prev.map((p) => {
        if (p.id === selectedProjForUpdate.id) {
          const progNum = Number(newProgress);
          const computedStatus = progNum === 100 ? 'Completed' : newOperationalStatus;
          return { 
            ...p, 
            progress: progNum, 
            operationalStatus: computedStatus,
            materialHealth: newMaterialHealth,
            note: newNote || p.note
          };
        }
        return p;
      })
    );

    setSelectedProjForUpdate(null);
  };

  const filteredProjects = projects.filter((p) => {
    const matchesSearch = 
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (p.note && p.note.toLowerCase().includes(searchTerm.toLowerCase()));

    if (filterStatus === 'All') return matchesSearch;
    return matchesSearch && (p.operationalStatus === filterStatus || p.status === filterStatus);
  });

  const activeCount = projects.filter(p => p.operationalStatus === 'Active On-Site' || p.status === 'On Schedule').length;
  const totalContractVal = projects.reduce((acc, curr) => acc + (curr.contractValue || curr.budget || 0), 0);
  const totalClaimedVal = projects.reduce((acc, curr) => acc + (curr.claimedAmount || curr.spent || 0), 0);
  const avgProgress = (projects.reduce((acc, curr) => acc + curr.progress, 0) / (projects.length || 1)).toFixed(1);

  return (
    <div className="hr-content-wrapper">
      {/* Dynamic Welcome Banner Card */}
      {!hideWelcome && (
        <div style={{
          background: 'linear-gradient(135deg, #00BBA7 0%, #008781 40%, #3B4CB8 100%)',
          borderRadius: '20px',
          padding: '24px 32px',
          color: '#FFFFFF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          boxShadow: '0 10px 25px -5px rgba(0, 163, 137, 0.3)',
          position: 'relative',
          overflow: 'hidden',
          width: '100%',
          boxSizing: 'border-box'
        }}>
          <div>
            <h1 style={{ fontSize: '24px', fontWeight: '800', margin: '0 0 6px 0', letterSpacing: '-0.5px' }}>
              {getGreeting()}, {user?.name || 'Site Incharge'}!
            </h1>
            <p style={{ fontSize: '13px', margin: 0, opacity: 0.95, fontWeight: '500' }}>
              {isSiteIncharge ? 'Managing assigned site progress, material logs & resource tracking.' : 'Tracking contract values, claimed amounts, material health & allocated human resources across sites.'}
            </p>
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(255, 255, 255, 0.15)',
            backdropFilter: 'blur(10px)',
            padding: '8px 16px',
            borderRadius: '12px',
            fontSize: '12px',
            fontWeight: '700',
            border: '1px solid rgba(255, 255, 255, 0.25)',
            whiteSpace: 'nowrap'
          }}>
            <Calendar size={16} />
            <span>Today: Jan 24, 2026</span>
          </div>
        </div>
      )}

      {/* Page Search & Actions Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '16px 0', flexWrap: 'wrap', gap: '12px' }}>
        <div className="search-box" style={{ maxWidth: '320px', flex: 1 }}>
          <Search className="search-icon" />
          <input 
            type="text" 
            placeholder="Search projects..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        {!isSiteIncharge && (
          <button className="btn-primary" onClick={() => navigate('/projects/add-project')}>
            <Plus size={18} />
            <span>Add New Project</span>
          </button>
        )}
      </div>

      {/* ADMIN REQUISITION APPROVAL WIDGET (ONLY VISIBLE TO ADMIN) */}
      {!isSiteIncharge && (
        <div className="directory-container" style={{ padding: '20px', gap: '16px', border: '1px solid #BFDBFE', backgroundColor: '#EFF6FF', marginBottom: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '10px', backgroundColor: '#2563EB', color: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <FileCheck size={20} />
              </div>
              <div>
                <h3 style={{ fontSize: '16px', fontWeight: '800', color: '#1E3A8A', margin: 0 }}>
                  Site Material Requisition Requests
                </h3>
              </div>
            </div>
            <span style={{ padding: '4px 12px', borderRadius: '999px', backgroundColor: '#DBEAFE', color: '#1E40AF', fontSize: '12px', fontWeight: '800' }}>
              {pendingRequisitions.length} Pending Approval
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '12px' }}>
            {materialRequisitions.map((req) => (
              <div key={req.id} style={{ padding: '14px 16px', borderRadius: '12px', backgroundColor: '#FFFFFF', border: '1px solid #93C5FD', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <span style={{ fontSize: '11px', fontWeight: '700', color: '#64748B' }}>{req.siteName}</span>
                    <h4 style={{ fontSize: '14px', fontWeight: '800', color: '#0F172A', margin: '2px 0 0 0' }}>{req.materialName}: {req.quantity} {req.unit}</h4>
                  </div>
                  <span className={`status-pill ${req.status === 'Approved' ? 'status-active' : 'status-probation'}`}>{req.status}</span>
                </div>
                {req.status === 'Pending Approval' && (
                  <div style={{ display: 'flex', gap: '8px', paddingTop: '4px' }}>
                    <button onClick={() => onApproveRequisition(req.id)} style={{ flex: 1, padding: '6px', borderRadius: '8px', backgroundColor: '#16A34A', color: '#FFF', border: 'none', cursor: 'pointer', fontSize: '11px', fontWeight: '700' }}>Approve</button>
                    <button onClick={() => onRejectRequisition(req.id)} style={{ flex: 1, padding: '6px', borderRadius: '8px', backgroundColor: '#DC2626', color: '#FFF', border: 'none', cursor: 'pointer', fontSize: '11px', fontWeight: '700' }}>Reject</button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Metric Stat Cards - Tailored for Employee vs Admin */}
      <div className="hr-stats-grid">
        {isSiteIncharge ? (
          <>
            <div className="hr-stat-card">
              <div className="hr-stat-header">
                <div className="hr-stat-left-group">
                  <div className="hr-stat-icon-box" style={{ backgroundColor: '#E6F7F3', color: '#00A389' }}><MapPin size={18} /></div>
                  <div className="hr-stat-value" style={{ fontSize: '15px', fontWeight: '800' }}>Skyline Tower Site</div>
                </div>
              </div>
              <div className="hr-stat-label">My Assigned Construction Site</div>
            </div>

            <div className="hr-stat-card">
              <div className="hr-stat-header">
                <div className="hr-stat-left-group">
                  <div className="hr-stat-icon-box" style={{ backgroundColor: '#DCFCE7', color: '#16A34A' }}><CheckCircle2 size={18} /></div>
                  <div className="hr-stat-value">3 Milestones</div>
                </div>
              </div>
              <div className="hr-stat-label">Active Site Engineering Milestones</div>
            </div>

            <div className="hr-stat-card">
              <div className="hr-stat-header">
                <div className="hr-stat-left-group">
                  <div className="hr-stat-icon-box" style={{ backgroundColor: '#FEF3C7', color: '#D97706' }}><AlertTriangle size={18} /></div>
                  <div className="hr-stat-value">1 Alert</div>
                </div>
              </div>
              <div className="hr-stat-label">Site Low Stock Alert Level</div>
            </div>

            <div className="hr-stat-card">
              <div className="hr-stat-header">
                <div className="hr-stat-left-group">
                  <div className="hr-stat-icon-box" style={{ backgroundColor: '#E0E7FF', color: '#4F46E5' }}><Users size={18} /></div>
                  <div className="hr-stat-value">48 Crew</div>
                </div>
              </div>
              <div className="hr-stat-label">Allocated Site Workforce & Staff</div>
            </div>
          </>
        ) : (
          <>
            <div className="hr-stat-card">
              <div className="hr-stat-header">
                <div className="hr-stat-left-group">
                  <div className="hr-stat-icon-box" style={{ backgroundColor: '#E6F7F3', color: '#00A389' }}><MapPin size={18} /></div>
                  <div className="hr-stat-value">{assignedProjects.length} Sites</div>
                </div>
              </div>
              <div className="hr-stat-label">Assigned Construction Sites</div>
            </div>

            <div className="hr-stat-card">
              <div className="hr-stat-header">
                <div className="hr-stat-left-group">
                  <div className="hr-stat-icon-box" style={{ backgroundColor: '#E0E7FF', color: '#4F46E5' }}><TrendingUp size={18} /></div>
                  <div className="hr-stat-value">₹{(totalContractVal / 10000000).toFixed(2)} Cr</div>
                </div>
              </div>
              <div className="hr-stat-label">Total Assigned Budget</div>
            </div>

            <div className="hr-stat-card">
              <div className="hr-stat-header">
                <div className="hr-stat-left-group">
                  <div className="hr-stat-icon-box" style={{ backgroundColor: '#FEF3C7', color: '#D97706' }}><Clock size={18} /></div>
                  <div className="hr-stat-value">₹{(totalClaimedVal / 10000000).toFixed(2)} Cr</div>
                </div>
              </div>
              <div className="hr-stat-label">Total Cumulative Claimed</div>
            </div>

            <div className="hr-stat-card">
              <div className="hr-stat-header">
                <div className="hr-stat-left-group">
                  <div className="hr-stat-icon-box" style={{ backgroundColor: '#DCFCE7', color: '#16A34A' }}><PackageCheck size={18} /></div>
                  <div className="hr-stat-value">{avgProgress}%</div>
                </div>
              </div>
              <div className="hr-stat-label">Avg Construction Completion</div>
            </div>
          </>
        )}
      </div>

      {/* OPERATIONAL SECTION: ADMIN MATERIAL FORECAST VS EMPLOYEE SITE MILESTONES */}
      <div className="directory-container" style={{ padding: '20px', gap: '16px', marginBottom: '20px' }}>
        {isSiteIncharge ? (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', flexWrap: 'wrap', gap: '10px' }}>
              <div>
                <span style={{ fontSize: '11px', fontWeight: '800', color: '#00A389', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  MY ASSIGNED SITE WORKSPACE — {assignedProjects[0]?.name || 'Skyline Tower Site'}
                </span>
                <h2 style={{ fontSize: '17px', fontWeight: '800', color: '#0F172A', margin: '2px 0 0 0' }}>
                  {assignedProjects[0]?.name || 'Skyline Tower Site'} — Engineering Milestones & Site Checklist
                </h2>
              </div>
              <button className="btn-secondary" onClick={() => navigate('/projects/milestones')} style={{ fontSize: '12px', padding: '6px 14px' }}>
                View All Site Milestones →
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '12px' }}>
              {[
                { id: 'MS-101', title: 'Foundation & Footing RCC Work', targetDate: 'Jan 30, 2026', progress: 100, status: 'Completed' },
                { id: 'MS-102', title: 'Superstructure Slab (Floors 1-5)', targetDate: 'Mar 15, 2026', progress: 75, status: 'In Progress' },
                { id: 'MS-103', title: 'Brickwork & External Plastering', targetDate: 'Apr 20, 2026', progress: 30, status: 'In Progress' },
              ].map((ms) => (
                <div key={ms.id} style={{ padding: '14px 16px', borderRadius: '12px', backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <span style={{ fontSize: '10px', fontWeight: '700', color: '#64748B' }}>Target: {ms.targetDate}</span>
                      <h4 style={{ fontSize: '13px', fontWeight: '800', color: '#0F172A', margin: '2px 0 0 0' }}>{ms.title}</h4>
                    </div>
                    <span className={`status-pill ${ms.status === 'Completed' ? 'status-active' : 'status-probation'}`}>{ms.status}</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <span style={{ fontSize: '11px', fontWeight: '700', color: '#334155' }}>Progress: {ms.progress}%</span>
                    <div style={{ height: '6px', width: '100%', backgroundColor: '#E2E8F0', borderRadius: '999px', overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${ms.progress}%`, backgroundColor: ms.status === 'Completed' ? '#16A34A' : '#00A389' }}></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '14px' }}>
              <div>
                <span style={{ fontSize: '11px', fontWeight: '800', color: '#00A389', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  ADMIN & HEAD EXECUTIVE OVERVIEW
                </span>
                <h2 style={{ fontSize: '17px', fontWeight: '800', color: '#0F172A', margin: '2px 0 0 0' }}>
                  Site Incharge Daily Material Movement & Future Demand Forecast
                </h2>
              </div>
              <span className="status-pill status-active" style={{ fontSize: '12px', fontWeight: '700' }}>
                Live Stock Carry-Over Sync Enabled
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '14px' }}>
              {(dailyMaterialLogs || []).slice(0, 4).map((log) => {
                const isLowStock = log.closingBalance < log.reorderLevel;
                return (
                  <div 
                    key={log.id} 
                    style={{ 
                      padding: '16px', 
                      borderRadius: '14px', 
                      border: isLowStock ? '1px solid #FECACA' : '1px solid #E2E8F0', 
                      backgroundColor: isLowStock ? '#FEF2F2' : '#F8FAFC',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '10px'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div>
                        <span style={{ fontSize: '11px', fontWeight: '700', color: '#64748B' }}>{log.siteName}</span>
                        <h4 style={{ fontSize: '14px', fontWeight: '800', color: '#0F172A', margin: '2px 0 0 0' }}>
                          {log.materialName}
                        </h4>
                      </div>
                      {isLowStock ? (
                        <span className="status-pill status-leave" style={{ fontSize: '10px', padding: '3px 8px' }}>
                          Low Stock Alert
                        </span>
                      ) : (
                        <span className="status-pill status-active" style={{ fontSize: '10px', padding: '3px 8px' }}>
                          Sufficient
                        </span>
                      )}
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px', padding: '10px', backgroundColor: '#FFFFFF', borderRadius: '10px', border: '1px solid #F1F5F9', textAlign: 'center' }}>
                      <div>
                        <span style={{ fontSize: '10px', color: '#64748B', fontWeight: '700', display: 'block' }}>OPENING</span>
                        <span style={{ fontSize: '12px', fontWeight: '800', color: '#334155' }}>{log.openingBalance} {log.unit}</span>
                      </div>
                      <div>
                        <span style={{ fontSize: '10px', color: '#059669', fontWeight: '700', display: 'block' }}>+ INWARD</span>
                        <span style={{ fontSize: '12px', fontWeight: '800', color: '#059669' }}>+{log.inwardReceived}</span>
                      </div>
                      <div>
                        <span style={{ fontSize: '10px', color: '#DC2626', fontWeight: '700', display: 'block' }}>CLOSING</span>
                        <span style={{ fontSize: '13px', fontWeight: '900', color: isLowStock ? '#DC2626' : '#0F172A' }}>{log.closingBalance}</span>
                      </div>
                    </div>

                    <div style={{ padding: '8px 12px', backgroundColor: '#EFF6FF', borderRadius: '8px', border: '1px solid #BFDBFE' }}>
                      <span style={{ fontSize: '10px', fontWeight: '800', color: '#1E40AF', textTransform: 'uppercase', display: 'block' }}>
                        FUTURE MATERIAL DEMAND (SITE FORECAST):
                      </span>
                      <span style={{ fontSize: '12px', fontWeight: '700', color: '#1E3A8A' }}>
                        {log.futureRequirement || 'No immediate order forecasted'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Main Projects Table with Requested Columns - Hides Financial Columns for Employee */}
      <div className="directory-container">
        <div className="directory-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <h2>{isSiteIncharge ? 'My Assigned Construction Site Directory' : 'Project Tracking Register'}</h2>
          <div style={{ display: 'flex', gap: '6px' }}>
            {['All', 'Active On-Site', 'On Hold', 'Completed'].map((st) => (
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

        <div className="table-responsive">
          <table className="custom-table">
            <thead>
              <tr>
                <th>PROJECT SITE</th>
                {!isSiteIncharge && <th>CONTRACT VALUE (₹)</th>}
                {!isSiteIncharge && <th>CLAIMED AMOUNT (₹)</th>}
                <th style={{ minWidth: '130px' }}>PROGRESS IN PERCENT</th>
                <th>MATERIAL HEALTH</th>
                <th>OPERATIONAL STATUS</th>
                <th style={{ maxWidth: '220px' }}>SITE ENGINEER & REMARK</th>
                <th style={{ textAlign: 'center' }}>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {filteredProjects.map((p) => (
                <tr key={p.id}>
                  <td className="emp-name-cell">
                    <Link to={`/projects/${p.id}`} className="emp-name-link">
                      {p.name}
                    </Link>
                    <span style={{ fontSize: '11px', color: '#94A3B8', display: 'block', fontWeight: '500' }}>{p.id}</span>
                  </td>
                  {!isSiteIncharge && <td className="emp-id-cell">₹{(p.contractValue || p.budget).toLocaleString()}</td>}
                  {!isSiteIncharge && (
                    <td className="emp-id-cell" style={{ color: '#00A389', fontWeight: '700' }}>
                      ₹{(p.claimedAmount || p.spent).toLocaleString()}
                    </td>
                  )}
                  <td>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <span style={{ fontSize: '12px', fontWeight: '800', color: '#0F172A' }}>{p.progress}%</span>
                      <div style={{ height: '6px', width: '100%', backgroundColor: '#E2E8F0', borderRadius: '999px', overflow: 'hidden' }}>
                        <div 
                          style={{ 
                            height: '100%', 
                            borderRadius: '999px', 
                            width: `${p.progress}%`,
                            background: p.operationalStatus === 'Completed' || p.status === 'Completed' ? '#16A34A' : p.operationalStatus === 'On Hold' ? '#DC2626' : 'linear-gradient(90deg, #00BBA7, #0284C7)' 
                          }}
                        ></div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className={`status-pill ${
                      p.materialHealth === 'Healthy' ? 'status-active' :
                      p.materialHealth === 'Slight Deficit' ? 'status-probation' : 'status-leave'
                    }`}>
                      {p.materialHealth || 'Healthy'}
                    </span>
                  </td>
                  <td>
                    <span className={`status-pill ${
                      p.operationalStatus === 'Active On-Site' || p.status === 'On Schedule' ? 'status-active' :
                      p.operationalStatus === 'Completed' ? 'status-active' : 'status-leave'
                    }`}>
                      {p.operationalStatus || p.status}
                    </span>
                  </td>
                  <td className="text-muted" style={{ fontSize: '12px', lineHeight: 1.4 }}>
                    <span style={{ fontWeight: '700', color: '#334155', display: 'block' }}>{p.manager || 'Amit Deshmukh'}</span>
                    {p.note || 'All structural works proceeding as planned.'}
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '6px', justifyContent: 'center' }}>
                      <button 
                        className="btn-action approve"
                        onClick={() => navigate(`/projects/${p.id}`)}
                        title="Open Site Workspace (Materials, HR & Machinery)"
                        style={{ padding: '6px 12px', fontSize: '11px', fontWeight: '700' }}
                      >
                        <Users size={12} style={{ color: '#00A389', marginRight: '4px' }} /> Open Site Workspace
                      </button>

                      {!isSiteIncharge && (
                        <button 
                          className="btn-action approve"
                          onClick={() => {
                            setSelectedProjForUpdate(p);
                            setNewProgress(p.progress);
                            setNewOperationalStatus(p.operationalStatus || 'Active On-Site');
                            setNewMaterialHealth(p.materialHealth || 'Healthy');
                            setNewNote(p.note || '');
                          }}
                          title="Edit Project Metrics & Remark"
                        >
                          <Edit2 size={12} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}

              {filteredProjects.length === 0 && (
                <tr>
                  <td colSpan="8" style={{ textAlign: 'center', padding: '24px', color: '#94A3B8', fontWeight: '600' }}>
                    No projects matching "{searchTerm}"
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="table-footer">
          <span className="table-entry-info">
            Showing {filteredProjects.length} of {projects.length} construction projects
          </span>
          <div className="pagination-group">
            <button className="page-btn" disabled>
              <ChevronLeft size={16} /> Previous
            </button>
            <button className="page-btn active">1</button>
            <button className="page-btn">2</button>
            <button className="page-btn">
              Next <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Update Progress & Remarks Modal */}
      {selectedProjForUpdate && (
        <div className="modal-overlay">
          <form onSubmit={handleUpdateProgressSubmit} className="modal-container" style={{ maxWidth: '460px' }}>
            <div className="modal-header">
              <div className="modal-title-group">
                <div className="modal-icon-box" style={{ background: '#E6F7F3', color: '#00A389' }}>
                  <TrendingUp size={20} />
                </div>
                <div>
                  <h3 style={{ fontSize: '17px', fontWeight: '800', color: '#0F172A', margin: 0 }}>
                    Update Project - {selectedProjForUpdate.name}
                  </h3>
                  <span style={{ fontSize: '11px', color: '#64748B', fontWeight: '600' }}>ID: {selectedProjForUpdate.id}</span>
                </div>
              </div>
              <button type="button" className="modal-close-btn" onClick={() => setSelectedProjForUpdate(null)}>
                <X size={18} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: '700', color: '#334155' }}>
                <span>Progress In Percent (%)</span>
                <span style={{ color: '#00A389', fontSize: '16px' }}>{newProgress}%</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={newProgress} 
                onChange={(e) => setNewProgress(e.target.value)}
                style={{ width: '100%', accentColor: '#00A389', cursor: 'pointer' }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Material Health *</label>
                <select 
                  value={newMaterialHealth}
                  onChange={(e) => setNewMaterialHealth(e.target.value)}
                  style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600' }}
                >
                  <option value="Healthy">Healthy</option>
                  <option value="Slight Deficit">Slight Deficit</option>
                  <option value="Critical Shortage">Critical Shortage</option>
                </select>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Operational Status *</label>
                <select 
                  value={newOperationalStatus}
                  onChange={(e) => setNewOperationalStatus(e.target.value)}
                  style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600' }}
                >
                  <option value="Active On-Site">Active On-Site</option>
                  <option value="On Hold">On Hold</option>
                  <option value="Delayed">Delayed</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Note / Remark *</label>
              <textarea 
                placeholder="Enter latest site remarks or milestone update..."
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                rows="3"
                required
                style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600', fontFamily: 'inherit' }}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', paddingTop: '12px', borderTop: '1px solid #F1F5F9' }}>
              <button 
                type="button" 
                className="btn-secondary"
                onClick={() => setSelectedProjForUpdate(null)}
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="btn-primary"
              >
                Save Project Status
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
