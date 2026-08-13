import React, { useState } from 'react';
import { Download, Printer, Building2, UserCheck, ShieldCheck } from 'lucide-react';

export default function HrSalarySlip({ employees }) {
  const [selectedEmpId, setSelectedEmpId] = useState(employees[0]?.id || 'EMP-001');
  const [month, setMonth] = useState('January 2026');

  const selectedEmp = employees.find(e => e.id === selectedEmpId) || employees[0] || {
    id: 'EMP-001',
    name: 'Amit Deshmukh',
    department: 'Engineering',
    designation: 'Site Engineer',
    salary: '₹95,000',
  };

  const baseVal = parseInt((selectedEmp.salary || '95000').replace(/[^0-9]/g, '')) || 95000;
  const hra = Math.round(baseVal * 0.4);
  const da = Math.round(baseVal * 0.2);
  const specialAllowance = Math.round(baseVal * 0.15);
  const gross = baseVal + hra + da + specialAllowance;

  const pf = Math.round(baseVal * 0.12);
  const pt = 200;
  const tds = Math.round(gross * 0.05);
  const totalDeductions = pf + pt + tds;
  const netSalary = gross - totalDeductions;

  return (
    <div className="hr-content-wrapper">
      <div className="breadcrumb-group">
        <span className="breadcrumb-muted">HR Management</span>
        <span className="breadcrumb-sep">/</span>
        <span className="breadcrumb-active">Salary Slip Generator</span>
      </div>

      <div className="hr-header-bar">
        <h1 className="page-title">Payslip & Salary Slip Generator</h1>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button className="btn-secondary" onClick={() => window.print()}>
            <Printer size={16} />
            <span>Print Payslip</span>
          </button>
          <button className="btn-primary">
            <Download size={16} />
            <span>Download PDF</span>
          </button>
        </div>
      </div>

      {/* Select Controls Card */}
      <div className="directory-container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Select Employee *</label>
          <select 
            value={selectedEmpId}
            onChange={(e) => setSelectedEmpId(e.target.value)}
            style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600', color: '#0F172A' }}
          >
            {employees.map((emp) => (
              <option key={emp.id} value={emp.id}>
                {emp.name} ({emp.id}) - {emp.department} ({emp.designation})
              </option>
            ))}
          </select>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Select Pay Period Month *</label>
          <select 
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600', color: '#0F172A' }}
          >
            <option value="January 2026">January 2026</option>
            <option value="December 2025">December 2025</option>
            <option value="November 2025">November 2025</option>
            <option value="October 2025">October 2025</option>
          </select>
        </div>
      </div>

      {/* Printable Payslip Container */}
      <div className="directory-container" style={{ padding: '32px', maxWidth: '880px', margin: '0 auto', width: '100%', gap: '24px' }}>
        {/* Company Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #E2E8F0', paddingBottom: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ width: '52px', height: '52px', borderRadius: '14px', background: 'linear-gradient(135deg, #00A389, #0284C7)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFF', boxShadow: '0 4px 6px rgba(0,163,137,0.2)' }}>
              <Building2 size={26} />
            </div>
            <div>
              <h2 style={{ fontSize: '20px', fontWeight: '900', color: '#0F172A', margin: 0, letterSpacing: '-0.3px' }}>BuildSure Infrastructure Pvt Ltd</h2>
              <span style={{ fontSize: '12px', color: '#64748B', fontWeight: '500' }}>Corporate HQ • Baner High Street, Pune 411045 • Maharashtra</span>
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <span style={{ fontSize: '11px', fontWeight: '800', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '1px', display: 'block' }}>PAYSLIP STATEMENT</span>
            <span style={{ fontSize: '16px', fontWeight: '800', color: '#00A389', marginTop: '2px', display: 'block' }}>{month}</span>
          </div>
        </div>

        {/* Employee Summary Grid */}
        <div style={{ backgroundColor: '#F8FAFC', borderRadius: '12px', padding: '16px', border: '1px solid #E2E8F0', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', fontSize: '12px' }}>
          <div>
            <span style={{ color: '#94A3B8', display: 'block', fontWeight: '600', marginBottom: '2px' }}>EMPLOYEE NAME</span>
            <span style={{ fontWeight: '800', color: '#0F172A', fontSize: '13px' }}>{selectedEmp.name}</span>
          </div>
          <div>
            <span style={{ color: '#94A3B8', display: 'block', fontWeight: '600', marginBottom: '2px' }}>EMPLOYEE ID</span>
            <span style={{ fontWeight: '800', color: '#0F172A', fontSize: '13px' }}>{selectedEmp.id}</span>
          </div>
          <div>
            <span style={{ color: '#94A3B8', display: 'block', fontWeight: '600', marginBottom: '2px' }}>DEPARTMENT</span>
            <span style={{ fontWeight: '800', color: '#00A389', fontSize: '13px' }}>{selectedEmp.department}</span>
          </div>
          <div>
            <span style={{ color: '#94A3B8', display: 'block', fontWeight: '600', marginBottom: '2px' }}>DESIGNATION</span>
            <span style={{ fontWeight: '800', color: '#0F172A', fontSize: '13px' }}>{selectedEmp.designation}</span>
          </div>
        </div>

        {/* Earnings & Deductions Tables */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
          {/* Earnings Column */}
          <div style={{ border: '1px solid #E2E8F0', borderRadius: '14px', overflow: 'hidden' }}>
            <div style={{ backgroundColor: '#DCFCE7', padding: '10px 16px', borderBottom: '1px solid #BBF7D0', fontWeight: '800', fontSize: '12px', color: '#15803D', letterSpacing: '0.5px' }}>
              EARNINGS BREAKDOWN
            </div>
            <div className="info-detail-list" style={{ padding: '12px 16px' }}>
              <div className="info-detail-row">
                <span className="info-label">Basic Salary</span>
                <span className="info-value">₹{baseVal.toLocaleString()}</span>
              </div>
              <div className="info-detail-row">
                <span className="info-label">House Rent Allowance (HRA)</span>
                <span className="info-value">₹{hra.toLocaleString()}</span>
              </div>
              <div className="info-detail-row">
                <span className="info-label">Dearness Allowance (DA)</span>
                <span className="info-value">₹{da.toLocaleString()}</span>
              </div>
              <div className="info-detail-row">
                <span className="info-label">Special Site Allowance</span>
                <span className="info-value">₹{specialAllowance.toLocaleString()}</span>
              </div>
              <div className="info-detail-row" style={{ borderTop: '2px solid #E2E8F0', fontWeight: '800', marginTop: '4px', paddingTop: '10px' }}>
                <span style={{ color: '#0F172A', fontWeight: '800' }}>Gross Earnings</span>
                <span style={{ color: '#16A34A', fontWeight: '800', fontSize: '14px' }}>₹{gross.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Deductions Column */}
          <div style={{ border: '1px solid #E2E8F0', borderRadius: '14px', overflow: 'hidden' }}>
            <div style={{ backgroundColor: '#FEE2E2', padding: '10px 16px', borderBottom: '1px solid #FCA5A5', fontWeight: '800', fontSize: '12px', color: '#B91C1C', letterSpacing: '0.5px' }}>
              DEDUCTIONS BREAKDOWN
            </div>
            <div className="info-detail-list" style={{ padding: '12px 16px' }}>
              <div className="info-detail-row">
                <span className="info-label">Provident Fund (PF)</span>
                <span className="info-value">₹{pf.toLocaleString()}</span>
              </div>
              <div className="info-detail-row">
                <span className="info-label">Professional Tax (PT)</span>
                <span className="info-value">₹{pt.toLocaleString()}</span>
              </div>
              <div className="info-detail-row">
                <span className="info-label">TDS / Income Tax</span>
                <span className="info-value">₹{tds.toLocaleString()}</span>
              </div>
              <div className="info-detail-row">
                <span className="info-label">Other Adjustments</span>
                <span className="info-value">₹0</span>
              </div>
              <div className="info-detail-row" style={{ borderTop: '2px solid #E2E8F0', fontWeight: '800', marginTop: '4px', paddingTop: '10px' }}>
                <span style={{ color: '#0F172A', fontWeight: '800' }}>Total Deductions</span>
                <span style={{ color: '#DC2626', fontWeight: '800', fontSize: '14px' }}>₹{totalDeductions.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Net Take Home Banner */}
        <div style={{ background: 'linear-gradient(135deg, #00A389 0%, #15803D 100%)', color: '#FFFFFF', borderRadius: '16px', padding: '20px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', boxShadow: '0 4px 12px rgba(0, 163, 137, 0.25)' }}>
          <div>
            <span style={{ fontSize: '11px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1px', opacity: 0.9 }}>NET PAYABLE TAKE-HOME SALARY</span>
            <div style={{ fontSize: '28px', fontWeight: '900', marginTop: '2px', letterSpacing: '-0.5px' }}>₹{netSalary.toLocaleString()}</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(10px)', padding: '10px 18px', borderRadius: '12px', fontSize: '13px', fontWeight: '700' }}>
            <UserCheck size={18} />
            <span>Bank Transfer Confirmed</span>
          </div>
        </div>
      </div>
    </div>
  );
}
