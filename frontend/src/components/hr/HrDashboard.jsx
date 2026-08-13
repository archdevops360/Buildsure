import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Search, 
  Plus, 
  Cake, 
  Award,
  Edit2,
  UserX,
  UserCheck,
  ChevronLeft,
  ChevronRight,
  Calendar
} from 'lucide-react';

export default function HrDashboard({ employees, hideWelcome }) {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [localEmployees, setLocalEmployees] = useState(employees);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  const celebrations = [
    {
      id: 1,
      name: 'Amit Deshmukh',
      type: 'Birthday',
      date: 'Jan 28',
      icon: Cake,
      iconBg: '#FEF3C7',
      iconColor: '#D97706',
    },
    {
      id: 2,
      name: 'Sneha Kulkarni',
      type: '5 Year Anniversary',
      date: 'Feb 02',
      icon: Award,
      iconBg: '#E0E7FF',
      iconColor: '#4F46E5',
    },
  ];

  const handleDeactivate = (id) => {
    setLocalEmployees((prev) => 
      prev.map((emp) => {
        if (emp.id === id) {
          const newStatus = emp.status === 'Deactivated' ? 'Active' : 'Deactivated';
          return { ...emp, status: newStatus };
        }
        return emp;
      })
    );
  };

  const displayList = localEmployees.length > 0 ? localEmployees : employees;

  const filteredEmployees = displayList.filter((emp) => 
    emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.designation.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="hr-content-wrapper">
      {/* Dynamic Welcome Banner Card (Top of Dashboard) */}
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
            {getGreeting()}, Rajesh!
          </h1>
          <p style={{ fontSize: '13px', margin: 0, opacity: 0.95, fontWeight: '500' }}>
            Welcome to HR Management. Manage team directory, employee onboarding & daily operations.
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

      {/* Header Bar Controls & Title */}
      <div className="hr-header-bar">
        <div>
          <div className="breadcrumb-group" style={{ marginBottom: '4px' }}>
            <span className="breadcrumb-muted">BuildPro 360</span>
            <span className="breadcrumb-sep">/</span>
            <span className="breadcrumb-active">HR Dashboard</span>
          </div>
          <h1 className="page-title">Employee Directory & Management</h1>
        </div>

        <div className="hr-actions">
          <div className="search-box">
            <Search className="search-icon" />
            <input 
              type="text" 
              placeholder="Search employees..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="btn-primary" onClick={() => navigate('/hr/add-employee')}>
            <Plus size={18} />
            <span>Add Employee</span>
          </button>
        </div>
      </div>

      {/* Main Grid Section */}
      <div className="hr-main-grid">
        {/* Left Column: Employee Directory Table */}
        <div className="directory-container">
          <div className="directory-header">
            <h2>Employee Directory</h2>
          </div>

          <div className="table-responsive">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>EMP ID</th>
                  <th>NAME</th>
                  <th>DEPARTMENT</th>
                  <th>DESIGNATION</th>
                  <th>CONTACT NUMBER</th>
                  <th>STATUS</th>
                  <th style={{ textAlign: 'center' }}>ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {filteredEmployees.map((emp) => (
                  <tr key={emp.id}>
                    <td className="emp-id-cell">{emp.id}</td>
                    <td className="emp-name-cell">
                      <Link 
                        to={`/hr/employee/${emp.id}`}
                        className="emp-name-link"
                      >
                        {emp.name}
                      </Link>
                    </td>
                    <td>{emp.department}</td>
                    <td className="text-muted">{emp.designation}</td>
                    <td className="text-muted">{emp.phone || emp.contact || '+91 98765 00000'}</td>
                    <td>
                      <span className={`status-pill ${
                        emp.status === 'Active' || emp.status === 'Full-time' ? 'status-active' :
                        emp.status === 'Deactivated' || emp.status === 'Terminated' ? 'status-leave' : 'status-probation'
                      }`}>
                        {emp.status}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '6px', justifyContent: 'center' }}>
                        <button 
                          className="btn-action approve"
                          onClick={() => navigate(`/hr/employee/${emp.id}`)}
                          title="Edit Employee"
                        >
                          <Edit2 size={13} /> Edit
                        </button>

                        <button 
                          className={`btn-action ${emp.status === 'Deactivated' ? 'approve' : 'reject'}`}
                          onClick={() => handleDeactivate(emp.id)}
                          title={emp.status === 'Deactivated' ? 'Activate Employee' : 'Deactivate Employee'}
                        >
                          {emp.status === 'Deactivated' ? (
                            <><UserCheck size={13} /> Activate</>
                          ) : (
                            <><UserX size={13} /> Deactivate</>
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredEmployees.length === 0 && (
                  <tr>
                    <td colSpan="7" className="empty-table">
                      No employees matching "{searchTerm}"
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="table-footer">
            <span className="table-entry-info">
              Showing {filteredEmployees.length} of {displayList.length} entries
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

        {/* Right Column: Upcoming Celebrations */}
        <div className="hr-side-widgets">
          <div className="widget-card">
            <h3 className="widget-title">Upcoming Celebrations</h3>
            <div className="celebrations-list">
              {celebrations.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.id} className="celebration-item">
                    <div 
                      className="celebration-icon-box"
                      style={{ backgroundColor: item.iconBg, color: item.iconColor }}
                    >
                      <Icon size={18} />
                    </div>
                    <div className="celebration-info">
                      <span className="celebration-name">{item.name}</span>
                      <span className="celebration-sub">{item.type} • {item.date}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
