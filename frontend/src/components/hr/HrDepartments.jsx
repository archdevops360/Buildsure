import React from 'react';
import { Building, Users } from 'lucide-react';

export default function HrDepartments() {
  const departments = [
    { name: 'Engineering & Construction', head: 'Vikram Sharma', count: 72, iconBg: '#E6F7F3', iconColor: '#00A389' },
    { name: 'Accounts & Finance', head: 'Sneha Kulkarni', count: 18, iconBg: '#E0E7FF', iconColor: '#4F46E5' },
    { name: 'Site Operations', head: 'Rakesh Verma', count: 44, iconBg: '#FEF3C7', iconColor: '#D97706' },
    { name: 'HR & Administration', head: 'Pooja Nair', count: 12, iconBg: '#F3E8FF', iconColor: '#9333EA' },
    { name: 'Architecture & Design', head: 'Riya Sharma', count: 16, iconBg: '#FEE2E2', iconColor: '#DC2626' },
    { name: 'Procurement & Stock', head: 'Manoj Tiwari', count: 22, iconBg: '#ECFEFF', iconColor: '#0891B2' },
  ];

  return (
    <div className="hr-content-wrapper">
      <div className="breadcrumb-group">
        <span className="breadcrumb-muted">HR Management</span>
        <span className="breadcrumb-sep">/</span>
        <span className="breadcrumb-active">Departments & Teams</span>
      </div>

      <div className="hr-header-bar">
        <h1 className="page-title">Departments & Team Breakdown</h1>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
        {departments.map((dept) => (
          <div key={dept.name} className="widget-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div 
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  backgroundColor: dept.iconBg,
                  color: dept.iconColor,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <Building size={22} />
              </div>
              <span className="status-pill status-active" style={{ fontSize: '12px', padding: '6px 12px' }}>
                <Users size={14} style={{ marginRight: '4px', verticalAlign: 'text-bottom' }} />
                {dept.count} Members
              </span>
            </div>

            <div>
              <h3 style={{ fontSize: '16px', fontWeight: '800', color: '#0F172A', margin: '0 0 4px 0' }}>{dept.name}</h3>
              <p style={{ fontSize: '12px', color: '#64748B', margin: 0, fontWeight: '500' }}>Head of Dept: <strong style={{ color: '#0F172A' }}>{dept.head}</strong></p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
