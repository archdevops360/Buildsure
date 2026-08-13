import React, { useState } from 'react';
import { Download, Printer, Building2 } from 'lucide-react';

export default function HrOfferLetter() {
  const [candidateName, setCandidateName] = useState('Rahul Deshmukh');
  const [designation, setDesignation] = useState('Senior Site Engineer');
  const [department, setDepartment] = useState('Engineering');
  const [joiningDate, setJoiningDate] = useState('2026-03-01');
  const [ctc, setCtc] = useState('8,50,000');

  return (
    <div className="hr-content-wrapper">
      <div className="breadcrumb-group">
        <span className="breadcrumb-muted">HR Management</span>
        <span className="breadcrumb-sep">/</span>
        <span className="breadcrumb-active">Offer Letter Generator</span>
      </div>

      <div className="hr-header-bar">
        <h1 className="page-title">Appointment Offer Letter</h1>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button className="btn-secondary" onClick={() => window.print()}>
            <Printer size={16} />
            <span>Print Letter</span>
          </button>
          <button className="btn-primary">
            <Download size={16} />
            <span>Download PDF</span>
          </button>
        </div>
      </div>

      {/* Form & Preview Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: '24px', alignItems: 'start' }}>
        {/* Controls Column */}
        <div className="directory-container" style={{ gap: '16px' }}>
          <h3 style={{ fontSize: '15px', fontWeight: '800', color: '#0F172A', borderBottom: '1px solid #F1F5F9', paddingBottom: '12px', margin: 0 }}>Offer Details Input</h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Candidate Full Name *</label>
            <input 
              type="text"
              value={candidateName}
              onChange={(e) => setCandidateName(e.target.value)}
              style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600' }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Designation *</label>
            <input 
              type="text"
              value={designation}
              onChange={(e) => setDesignation(e.target.value)}
              style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600' }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Department *</label>
            <select 
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600' }}
            >
              <option value="Engineering">Engineering</option>
              <option value="Operations">Operations</option>
              <option value="Accounts">Accounts</option>
              <option value="HR">HR</option>
              <option value="Design">Design</option>
            </select>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Date of Joining *</label>
            <input 
              type="date"
              value={joiningDate}
              onChange={(e) => setJoiningDate(e.target.value)}
              style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600' }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Annual CTC Package (₹) *</label>
            <input 
              type="text"
              value={ctc}
              onChange={(e) => setCtc(e.target.value)}
              style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600' }}
            />
          </div>
        </div>

        {/* Live Document Preview Column */}
        <div className="directory-container" style={{ padding: '32px', gap: '24px', fontSize: '13px', color: '#334155', lineHeight: '1.6' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #E2E8F0', paddingBottom: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'linear-gradient(135deg, #00A389, #0284C7)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFF' }}>
                <Building2 size={24} />
              </div>
              <div>
                <h2 style={{ fontSize: '20px', fontWeight: '900', color: '#0F172A', margin: 0 }}>BuildSure Infrastructure Pvt Ltd</h2>
                <span style={{ fontSize: '12px', color: '#64748B', fontWeight: '500' }}>Baner High Street, Pune 411045</span>
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span style={{ fontSize: '12px', fontWeight: '800', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '1px', display: 'block' }}>OFFER LETTER</span>
              <span style={{ fontSize: '12px', fontWeight: '700', color: '#475569' }}>Ref: BS360/HR/2026/049</span>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <p style={{ fontWeight: '700', color: '#0F172A', margin: 0 }}>Date: Jan 24, 2026</p>
            <p style={{ fontWeight: '700', color: '#0F172A', margin: 0 }}>To: {candidateName}</p>
            <p style={{ color: '#64748B', fontWeight: '500', margin: 0 }}>Pune, Maharashtra</p>
          </div>

          <div>
            <h3 style={{ fontSize: '15px', fontWeight: '800', color: '#0F172A', margin: '0 0 8px 0' }}>Subject: Letter of Offer for Position of {designation}</h3>
            <p style={{ margin: '0 0 8px 0' }}>Dear <strong style={{ color: '#0F172A' }}>{candidateName}</strong>,</p>
            <p style={{ margin: 0 }}>
              We are pleased to offer you employment with <strong style={{ color: '#0F172A' }}>BuildSure Infrastructure Pvt Ltd</strong> in the position of 
              <strong style={{ color: '#00A389' }}> {designation}</strong> in our <strong>{department}</strong> Department.
            </p>
          </div>

          <div style={{ backgroundColor: '#F8FAFC', padding: '16px', borderRadius: '12px', border: '1px solid #E2E8F0', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <h4 style={{ fontWeight: '800', color: '#0F172A', fontSize: '13px', margin: 0 }}>Terms & Compensation Details:</h4>
            <ul style={{ paddingLeft: '20px', margin: 0, display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <li><strong>Position:</strong> {designation}</li>
              <li><strong>Department:</strong> {department}</li>
              <li><strong>Expected Joining Date:</strong> {joiningDate}</li>
              <li><strong>Annual Salary CTC:</strong> ₹{ctc} Per Annum</li>
              <li><strong>Work Location:</strong> BuildSure Head Office / Pune Project Sites</li>
            </ul>
          </div>

          <p style={{ margin: 0 }}>
            Please confirm your acceptance of this offer by signing and returning a duplicate copy of this letter within 5 working days.
          </p>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', paddingTop: '40px' }}>
            <div>
              <p style={{ fontWeight: '700', color: '#0F172A', margin: 0 }}>For BuildSure Infrastructure Pvt Ltd</p>
              <div style={{ height: '40px' }}></div>
              <p style={{ fontWeight: '800', color: '#00A389', margin: 0 }}>Authorized HR Manager</p>
            </div>

            <div style={{ textAlign: 'right' }}>
              <div style={{ height: '40px' }}></div>
              <p style={{ fontWeight: '700', color: '#0F172A', margin: 0 }}>Candidate Acceptance Signature</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
