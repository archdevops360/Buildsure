import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  Shield, 
  DollarSign, 
  Clock, 
  Eye, 
  EyeOff, 
  FileText, 
  CheckCircle,
  Copy,
  Award
} from 'lucide-react';

export default function EmployeeDetailView({ employees }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [copied, setCopied] = useState(false);

  const employee = employees.find(e => e.id === id) || employees[0] || {
    id: id || 'EMP-001',
    name: 'Amit Deshmukh',
    department: 'Engineering',
    designation: 'Site Engineer',
    status: 'Full-time',
  };

  const handleCopyPassword = () => {
    navigator.clipboard.writeText(employee.password || 'BS360#7b92');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="hr-content-wrapper">
      {/* Header Bar */}
      <div className="hr-header-bar">
        <div className="breadcrumb-group">
          <span className="breadcrumb-muted">HR Management</span>
          <span className="breadcrumb-sep">/</span>
          <span className="breadcrumb-muted" style={{ cursor: 'pointer' }} onClick={() => navigate('/hr')}>Directory</span>
          <span className="breadcrumb-sep">/</span>
          <span className="breadcrumb-active">{employee.name}</span>
        </div>

        <button className="btn-secondary" onClick={() => navigate(-1)} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <ArrowLeft size={16} />
          <span>Back to Previous Page</span>
        </button>
      </div>

      {/* Main Profile Header Banner Card */}
      <div className="directory-container" style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <img
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80"
            alt={employee.name}
            style={{ width: '80px', height: '80px', borderRadius: '16px', objectFit: 'cover', border: '2px solid #00A389', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(employee.name)}&background=00A389&color=fff`;
            }}
          />

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <h1 style={{ fontSize: '24px', fontWeight: '800', color: '#0F172A', margin: 0 }}>{employee.name}</h1>
              <span className={`status-pill ${
                employee.status === 'Active' || employee.status === 'Full-time' ? 'status-active' :
                employee.status === 'On Leave' || employee.status === 'Terminated' ? 'status-leave' : 'status-probation'
              }`}>
                {employee.status}
              </span>
            </div>
            <p style={{ fontSize: '13px', color: '#64748B', fontWeight: '600', margin: '4px 0 0 0' }}>
              {employee.designation} • <span style={{ color: '#00A389', fontWeight: '700' }}>{employee.department}</span>
            </p>
            <span style={{ fontSize: '11px', color: '#94A3B8', fontWeight: '700', marginTop: '4px' }}>ID: {employee.id}</span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button className="btn-secondary" onClick={() => navigate('/hr/salary-slip')}>
            <FileText size={14} /> Payslip
          </button>
          <button className="btn-secondary" onClick={() => navigate('/hr/offer-letter')}>
            <Award size={14} /> Offer Letter
          </button>
          <button className="btn-primary" onClick={() => navigate('/hr/advance-salary')}>
            <DollarSign size={16} /> Request Advance
          </button>
        </div>
      </div>

      {/* Detail Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        {/* Personal Details Card */}
        <div className="directory-container">
          <div className="directory-header" style={{ borderBottom: '1px solid #F1F5F9', paddingBottom: '12px' }}>
            <h2 style={{ fontSize: '15px' }}>Personal Information</h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '13px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '8px', borderBottom: '1px solid #F8FAFC' }}>
              <span style={{ color: '#94A3B8', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '6px' }}><Calendar size={14} /> Date of Birth:</span>
              <span style={{ fontWeight: '700', color: '#0F172A' }}>{employee.dob || '1992-08-14'}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '8px', borderBottom: '1px solid #F8FAFC' }}>
              <span style={{ color: '#94A3B8', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '6px' }}><Shield size={14} /> Gender:</span>
              <span style={{ fontWeight: '700', color: '#0F172A' }}>{employee.gender || 'Male'}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '8px', borderBottom: '1px solid #F8FAFC' }}>
              <span style={{ color: '#94A3B8', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '6px' }}><Mail size={14} /> Email Address:</span>
              <span style={{ fontWeight: '700', color: '#00A389' }}>{employee.email || `${employee.name.toLowerCase().replace(/\s+/g, '.')}@buildsure.com`}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '8px', borderBottom: '1px solid #F8FAFC' }}>
              <span style={{ color: '#94A3B8', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '6px' }}><Phone size={14} /> Primary Phone:</span>
              <span style={{ fontWeight: '700', color: '#0F172A' }}>{employee.contact || employee.phone || '+91 98765 12345'}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '8px', borderBottom: '1px solid #F8FAFC' }}>
              <span style={{ color: '#94A3B8', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '6px' }}><Phone size={14} /> Alternate Contact:</span>
              <span style={{ fontWeight: '700', color: '#0F172A' }}>{employee.altPhone || '+91 98765 00000'}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#94A3B8', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '6px' }}><MapPin size={14} /> Address:</span>
              <span style={{ fontWeight: '700', color: '#0F172A', textAlign: 'right', maxWidth: '220px' }}>{employee.address || 'Flat 402, Green Meadows, Baner, Pune'}</span>
            </div>
          </div>
        </div>

        {/* Job Details & Security Card */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="directory-container">
            <div className="directory-header" style={{ borderBottom: '1px solid #F1F5F9', paddingBottom: '12px' }}>
              <h2 style={{ fontSize: '15px' }}>Employment & System Details</h2>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '13px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '8px', borderBottom: '1px solid #F8FAFC' }}>
                <span style={{ color: '#94A3B8', fontWeight: '500' }}>Department:</span>
                <span style={{ fontWeight: '700', color: '#00A389' }}>{employee.department}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '8px', borderBottom: '1px solid #F8FAFC' }}>
                <span style={{ color: '#94A3B8', fontWeight: '500' }}>Designation:</span>
                <span style={{ fontWeight: '700', color: '#0F172A' }}>{employee.designation}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '8px', borderBottom: '1px solid #F8FAFC' }}>
                <span style={{ color: '#94A3B8', fontWeight: '500' }}>Employment Status:</span>
                <span className="status-pill status-active">{employee.status}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#94A3B8', fontWeight: '500' }}>Monthly Salary:</span>
                <span style={{ fontWeight: '800', color: '#0F172A' }}>{employee.salary || '₹75,000'}</span>
              </div>
            </div>
          </div>

          {/* Account Password Card */}
          <div className="directory-container" style={{ backgroundColor: '#F8FAFC' }}>
            <h2 style={{ fontSize: '13px', color: '#475569', margin: 0 }}>Auto-Generated Password Credentials</h2>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={employee.password || 'BS360#7b92'}
                  readOnly
                  style={{ padding: '8px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', fontSize: '13px', fontWeight: '800', backgroundColor: '#FFFFFF', letterSpacing: '0.5px', width: '160px' }}
                />
                <button
                  type="button"
                  className="btn-action approve"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>

              <button className="btn-action approve" onClick={handleCopyPassword}>
                {copied ? <CheckCircle size={14} style={{ color: '#16A34A' }} /> : <Copy size={14} />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
