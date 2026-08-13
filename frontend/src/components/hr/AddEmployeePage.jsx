import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, UserPlus, RefreshCw, Copy, Check, ShieldCheck } from 'lucide-react';

export default function AddEmployeePage({ onAddEmployee }) {
  const navigate = useNavigate();

  const generatePassword = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%';
    let pass = 'BS360#';
    for (let i = 0; i < 6; i++) {
      pass += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return pass;
  };

  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    dob: '',
    gender: 'Male',
    email: '',
    phone: '',
    altPhone: '',
    department: 'Engineering',
    designation: '',
    salary: '',
    password: generatePassword(),
    bloodGroup: 'O+',
    address: '',
    status: 'Full-time',
  });

  const handleRegeneratePassword = () => {
    setFormData((prev) => ({ ...prev, password: generatePassword() }));
  };

  const handleCopyPassword = () => {
    navigator.clipboard.writeText(formData.password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.designation || !formData.email) return;

    const newEmp = {
      id: `EMP-${Math.floor(100 + Math.random() * 900)}`,
      name: formData.name,
      dob: formData.dob || '1995-05-15',
      gender: formData.gender,
      email: formData.email,
      phone: formData.phone || '+91 98765 00000',
      altPhone: formData.altPhone || '+91 98765 00001',
      department: formData.department,
      designation: formData.designation,
      salary: formData.salary ? `₹${Number(formData.salary).toLocaleString()}` : '₹65,000',
      password: formData.password,
      bloodGroup: formData.bloodGroup,
      address: formData.address || 'Plot 45, Sector 12, Pune, Maharashtra',
      joinDate: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
      attendance: '100%',
      status: formData.status,
    };

    onAddEmployee(newEmp);
    navigate('/hr');
  };

  return (
    <div className="hr-content-wrapper">
      <div className="hr-header-bar">
        <div className="breadcrumb-group">
          <span className="breadcrumb-muted">HR Management</span>
          <span className="breadcrumb-sep">/</span>
          <span className="breadcrumb-muted" style={{ cursor: 'pointer' }} onClick={() => navigate('/hr')}>Directory</span>
          <span className="breadcrumb-sep">/</span>
          <span className="breadcrumb-active">Add Employee</span>
        </div>

        <button className="btn-secondary" onClick={() => navigate('/hr')}>
          <ArrowLeft size={16} />
          <span>Back to Directory</span>
        </button>
      </div>

      <div className="directory-container" style={{ flexDirection: 'row', alignItems: 'center', gap: '16px' }}>
        <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: '#E6F7F3', color: '#00A389', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <UserPlus size={24} />
        </div>
        <div>
          <h1 className="page-title" style={{ fontSize: '20px' }}>New Employee Registration</h1>
          <p style={{ fontSize: '12px', color: '#64748B', margin: '2px 0 0 0', fontWeight: '500' }}>Fill in the onboarding details to create an employee account & credentials.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="directory-container" style={{ gap: '24px' }}>
        {/* Section 1: Personal Details */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h3 style={{ fontSize: '15px', fontWeight: '800', color: '#0F172A', borderBottom: '1px solid #F1F5F9', paddingBottom: '8px', margin: 0 }}>1. Personal Information</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Full Name *</label>
              <input 
                type="text" 
                placeholder="e.g. Ramesh Deshmukh"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required 
                style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Date of Birth (DOB) *</label>
              <input 
                type="date" 
                value={formData.dob}
                onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                required 
                style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Gender *</label>
              <select 
                value={formData.gender}
                onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600' }}
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Email Address *</label>
              <input 
                type="email" 
                placeholder="ramesh@buildsure.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required 
                style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Phone Number *</label>
              <input 
                type="text" 
                placeholder="+91 98765 43210"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required 
                style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Alternate Contact Number</label>
              <input 
                type="text" 
                placeholder="+91 98765 00000"
                value={formData.altPhone}
                onChange={(e) => setFormData({ ...formData, altPhone: e.target.value })}
                style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600' }}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Blood Group</label>
              <select 
                value={formData.bloodGroup}
                onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value })}
                style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600' }}
              >
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
              </select>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Residential Address</label>
              <input 
                type="text"
                placeholder="Street address, City, State, Pincode"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600' }}
              />
            </div>
          </div>
        </div>

        {/* Section 2: Employment & Job Details */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h3 style={{ fontSize: '15px', fontWeight: '800', color: '#0F172A', borderBottom: '1px solid #F1F5F9', paddingBottom: '8px', margin: 0 }}>2. Job & Employment Details</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Department *</label>
              <select 
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600' }}
              >
                <option value="Engineering">Engineering</option>
                <option value="Operations">Operations</option>
                <option value="Accounts">Accounts</option>
                <option value="HR">HR</option>
                <option value="Design">Design</option>
                <option value="Admin">Admin</option>
              </select>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Designation *</label>
              <input 
                type="text" 
                placeholder="e.g. Senior Site Engineer"
                value={formData.designation}
                onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                required 
                style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Monthly Base Salary (₹) *</label>
              <input 
                type="number" 
                placeholder="e.g. 75000"
                value={formData.salary}
                onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
                required 
                style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600' }}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Employment Status Dropdown *</label>
              <select 
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600' }}
              >
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Probation">Probation</option>
                <option value="Separated">Separated</option>
                <option value="Terminated">Terminated</option>
              </select>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>System Credentials (Auto-Generated Password) *</label>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <input 
                  type="text" 
                  value={formData.password}
                  readOnly 
                  style={{ flex: 1, padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F1F5F9', fontSize: '13px', fontWeight: '700', letterSpacing: '0.5px' }}
                />
                <button 
                  type="button" 
                  className="btn-action approve"
                  onClick={handleRegeneratePassword}
                  title="Generate New Password"
                >
                  <RefreshCw size={14} />
                </button>
                <button 
                  type="button" 
                  className="btn-action approve"
                  onClick={handleCopyPassword}
                  title="Copy Password"
                >
                  {copied ? <Check size={14} style={{ color: '#16A34A' }} /> : <Copy size={14} />}
                </button>
              </div>
              <span className="text-muted" style={{ fontSize: '11px', marginTop: '2px' }}>
                Initial password auto-generated. Shared via onboarding email.
              </span>
            </div>
          </div>
        </div>

        {/* Submit Actions */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', paddingTop: '16px', borderTop: '1px solid #F1F5F9' }}>
          <button 
            type="button" 
            className="btn-secondary" 
            onClick={() => navigate('/hr')}
          >
            Cancel
          </button>
          <button 
            type="submit" 
            className="btn-primary"
            style={{ padding: '12px 28px' }}
          >
            <ShieldCheck size={18} />
            <span>Complete Employee Registration</span>
          </button>
        </div>
      </form>
    </div>
  );
}
