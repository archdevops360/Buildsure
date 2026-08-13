import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CalendarPlus,
  CheckCircle2,
  AlertCircle,
  User,
  Briefcase,
  ChevronDown,
  Send
} from 'lucide-react';

const leaveTypes = [
  { value: 'casual',    label: 'Casual Leave (CL)',              balance: 8,  color: '#3B82F6', bg: '#EFF6FF' },
  { value: 'sick',      label: 'Sick Leave (SL)',                 balance: 4,  color: '#EF4444', bg: '#FEF2F2' },
  { value: 'privilege', label: 'Privilege / Earned Leave (PL)',   balance: 6,  color: '#8B5CF6', bg: '#F5F3FF' },
  { value: 'maternity', label: 'Maternity Leave (ML)',            balance: 90, color: '#EC4899', bg: '#FDF2F8' },
  { value: 'paternity', label: 'Paternity Leave',                 balance: 5,  color: '#06B6D4', bg: '#ECFEFF' },
  { value: 'halfday',   label: 'Half-Day Leave',                  balance: null, color: '#F59E0B', bg: '#FFFBEB' },
  { value: 'emergency', label: 'Emergency Leave',                 balance: null, color: '#F97316', bg: '#FFF7ED' },
];

const leaveBalances = [
  { type: 'Casual Leave (CL)',    alloc: 12, used: 4, color: '#3B82F6', bg: '#EFF6FF', borderColor: '#BFDBFE' },
  { type: 'Sick Leave (SL)',      alloc: 6,  used: 2, color: '#EF4444', bg: '#FEF2F2', borderColor: '#FECACA' },
  { type: 'Privilege Leave (PL)', alloc: 8,  used: 2, color: '#8B5CF6', bg: '#F5F3FF', borderColor: '#DDD6FE' },
];

export default function ApplyLeavePage({ onApplyLeave }) {
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    employeeName: 'Amit Deshmukh',
    employeeId: 'EMP-001',
    department: 'Engineering',
    leaveType: '',
    fromDate: '',
    toDate: '',
    totalDays: '',
    reason: '',
    handoverTo: '',
    contactDuringLeave: '',
    medicalCertificate: false,
  });

  const [errors, setErrors] = useState({});

  const calcDays = (from, to) => {
    if (!from || !to) return '';
    const d1 = new Date(from);
    const d2 = new Date(to);
    const diff = Math.ceil((d2 - d1) / (1000 * 60 * 60 * 24)) + 1;
    return diff > 0 ? diff : '';
  };

  const handleChange = (field, value) => {
    const updated = { ...form, [field]: value };
    if (field === 'fromDate' || field === 'toDate') {
      updated.totalDays = calcDays(
        field === 'fromDate' ? value : form.fromDate,
        field === 'toDate'   ? value : form.toDate
      );
    }
    setForm(updated);
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!form.leaveType) errs.leaveType = 'Please select a leave type';
    if (!form.fromDate)  errs.fromDate  = 'Start date is required';
    if (!form.toDate)    errs.toDate    = 'End date is required';
    if (form.fromDate && form.toDate && form.toDate < form.fromDate)
      errs.toDate = 'End date must be after start date';
    if (!form.reason.trim())            errs.reason = 'Reason is required';
    if (form.reason.trim().length < 10) errs.reason = 'Please provide a more detailed reason (min. 10 characters)';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setSubmitted(true);
    if (onApplyLeave) onApplyLeave(form);
  };

  const handleReset = () => {
    setForm({
      employeeName: 'Amit Deshmukh', employeeId: 'EMP-001', department: 'Engineering',
      leaveType: '', fromDate: '', toDate: '', totalDays: '',
      reason: '', handoverTo: '', contactDuringLeave: '', medicalCertificate: false,
    });
    setErrors({});
    setSubmitted(false);
  };

  const selectedLeaveInfo = leaveTypes.find(l => l.value === form.leaveType);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', padding: '0 0 40px 0' }}>

      {/* Page Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
            <span style={{ fontSize: '12px', color: '#94A3B8', fontWeight: '500' }}>Dashboard</span>
            <span style={{ color: '#CBD5E1' }}>/</span>
            <span style={{ fontSize: '12px', color: '#00A389', fontWeight: '600' }}>Apply for Leave</span>
          </div>
          <h1 style={{ fontSize: '22px', fontWeight: '800', color: '#0F172A', margin: 0 }}>
            Leave Application
          </h1>
        </div>

        {/* Employee Info Chip */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '10px',
          background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '10px 16px'
        }}>
          <div style={{
            width: '36px', height: '36px', borderRadius: '50%',
            background: 'linear-gradient(135deg, #00A389, #0070B8)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', fontWeight: '700', fontSize: '14px', flexShrink: 0
          }}>A</div>
          <div>
            <div style={{ fontSize: '13px', fontWeight: '700', color: '#0F172A' }}>Amit Deshmukh</div>
            <div style={{ fontSize: '11px', color: '#94A3B8', fontWeight: '500' }}>EMP-001 · Engineering</div>
          </div>
        </div>
      </div>

      {/* Quick Balance Strip */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '14px' }}>
        {leaveBalances.map(lb => (
          <div key={lb.type} style={{
            background: '#FFFFFF', border: `1px solid ${lb.borderColor}`, borderRadius: '14px',
            padding: '16px 18px', display: 'flex', alignItems: 'center', gap: '14px'
          }}>
            <div style={{
              width: '46px', height: '46px', borderRadius: '12px', background: lb.bg, flexShrink: 0,
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'
            }}>
              <span style={{ fontSize: '18px', fontWeight: '800', color: lb.color, lineHeight: 1 }}>
                {lb.alloc - lb.used}
              </span>
              <span style={{ fontSize: '9px', color: lb.color, fontWeight: '700', textTransform: 'uppercase' }}>LEFT</span>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: '12px', fontWeight: '700', color: '#0F172A' }}>{lb.type}</div>
              <div style={{ fontSize: '11px', color: '#94A3B8', fontWeight: '500', marginBottom: '6px' }}>
                Used {lb.used} of {lb.alloc} days
              </div>
              <div style={{ height: '4px', background: '#F1F5F9', borderRadius: '999px' }}>
                <div style={{
                  height: '4px', borderRadius: '999px', background: lb.color,
                  width: `${((lb.alloc - lb.used) / lb.alloc) * 100}%`
                }} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ── SUCCESS STATE ── */}
      {submitted ? (
        <div style={{
          background: '#FFFFFF', borderRadius: '20px', border: '1px solid #D1FAE5',
          padding: '60px 40px', textAlign: 'center', display: 'flex', flexDirection: 'column',
          alignItems: 'center', gap: '16px', boxShadow: '0 4px 24px rgba(0,163,137,0.08)'
        }}>
          <div style={{
            width: '72px', height: '72px', borderRadius: '50%', background: '#ECFDF5',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <CheckCircle2 size={38} color="#10B981" />
          </div>
          <h2 style={{ fontSize: '22px', fontWeight: '800', color: '#0F172A', margin: 0 }}>
            Leave Application Submitted!
          </h2>
          <p style={{ fontSize: '14px', color: '#64748B', margin: 0, maxWidth: '420px', lineHeight: 1.6 }}>
            Your <strong>{selectedLeaveInfo?.label || form.leaveType}</strong> request for{' '}
            <strong>{form.totalDays} day(s)</strong> ({form.fromDate} → {form.toDate}) has been sent to HR for approval.
          </p>
          <div style={{ display: 'flex', gap: '10px', marginTop: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <button onClick={handleReset} style={{
              padding: '11px 24px', borderRadius: '10px', border: 'none',
              background: 'linear-gradient(135deg, #00A389, #0070B8)', color: '#fff',
              fontWeight: '700', fontSize: '14px', cursor: 'pointer'
            }}>
              Apply Another Leave
            </button>
            <button onClick={() => navigate('/leave-balance')} style={{
              padding: '11px 24px', borderRadius: '10px', border: '1px solid #E2E8F0',
              background: '#F8FAFC', color: '#475569', fontWeight: '700', fontSize: '14px', cursor: 'pointer'
            }}>
              View Leave Balance
            </button>
          </div>
        </div>
      ) : (
        /* ── FORM ── */
        <form onSubmit={handleSubmit}>
          <div style={{
            background: '#FFFFFF', borderRadius: '20px', border: '1px solid #E2E8F0',
            overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.04)'
          }}>
            {/* Gradient Header Band */}
            <div style={{
              background: 'linear-gradient(135deg, #00A389 0%, #0070B8 100%)',
              padding: '22px 28px', display: 'flex', alignItems: 'center', gap: '14px'
            }}>
              <div style={{
                width: '44px', height: '44px', borderRadius: '12px',
                background: 'rgba(255,255,255,0.2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <CalendarPlus size={22} color="#fff" />
              </div>
              <div>
                <h2 style={{ fontSize: '17px', fontWeight: '800', color: '#fff', margin: 0 }}>
                  New Leave Application
                </h2>
                <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.8)', margin: '2px 0 0' }}>
                  Fill in the details below to request leave approval from HR
                </p>
              </div>
            </div>

            <div style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: '26px' }}>

              {/* Section: Employee Info */}
              <div>
                <div style={{ fontSize: '11px', fontWeight: '700', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.7px', marginBottom: '12px' }}>
                  Employee Information
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px' }}>
                  {[
                    { label: 'Employee Name', value: form.employeeName, Icon: User },
                    { label: 'Employee ID',   value: form.employeeId,   Icon: Briefcase },
                    { label: 'Department',    value: form.department,   Icon: Briefcase },
                  ].map(f => (
                    <div key={f.label} style={{
                      background: '#F8FAFC', borderRadius: '10px', border: '1px solid #E2E8F0',
                      padding: '12px 14px', display: 'flex', alignItems: 'center', gap: '10px'
                    }}>
                      <f.Icon size={14} color="#94A3B8" />
                      <div>
                        <div style={{ fontSize: '10px', fontWeight: '600', color: '#94A3B8', textTransform: 'uppercase' }}>{f.label}</div>
                        <div style={{ fontSize: '13px', fontWeight: '700', color: '#0F172A' }}>{f.value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Section: Leave Details */}
              <div>
                <div style={{ fontSize: '11px', fontWeight: '700', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.7px', marginBottom: '12px' }}>
                  Leave Details
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>

                  {/* Leave Type */}
                  <div>
                    <label style={{ fontSize: '13px', fontWeight: '600', color: '#334155', display: 'block', marginBottom: '7px' }}>
                      Leave Type <span style={{ color: '#EF4444' }}>*</span>
                    </label>
                    <div style={{ position: 'relative' }}>
                      <select
                        value={form.leaveType}
                        onChange={e => handleChange('leaveType', e.target.value)}
                        style={{
                          width: '100%', padding: '11px 40px 11px 14px', borderRadius: '10px',
                          border: `1px solid ${errors.leaveType ? '#FCA5A5' : '#CBD5E1'}`,
                          fontSize: '13px', fontWeight: '600',
                          color: form.leaveType ? '#0F172A' : '#94A3B8',
                          background: errors.leaveType ? '#FEF2F2' : '#FFFFFF',
                          appearance: 'none', cursor: 'pointer', outline: 'none', boxSizing: 'border-box'
                        }}
                      >
                        <option value="">Select leave type...</option>
                        {leaveTypes.map(lt => (
                          <option key={lt.value} value={lt.value}>
                            {lt.label}{lt.balance !== null ? ` — ${lt.balance} days remaining` : ''}
                          </option>
                        ))}
                      </select>
                      <ChevronDown size={16} style={{
                        position: 'absolute', right: '14px', top: '50%',
                        transform: 'translateY(-50%)', color: '#94A3B8', pointerEvents: 'none'
                      }} />
                    </div>
                    {errors.leaveType && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginTop: '6px' }}>
                        <AlertCircle size={13} color="#EF4444" />
                        <span style={{ fontSize: '12px', color: '#EF4444', fontWeight: '500' }}>{errors.leaveType}</span>
                      </div>
                    )}
                    {selectedLeaveInfo && selectedLeaveInfo.balance !== null && (
                      <div style={{
                        marginTop: '8px', display: 'inline-flex', alignItems: 'center', gap: '6px',
                        background: selectedLeaveInfo.bg, border: `1px solid ${selectedLeaveInfo.color}30`,
                        borderRadius: '8px', padding: '5px 11px'
                      }}>
                        <span style={{ fontSize: '12px', fontWeight: '700', color: selectedLeaveInfo.color }}>
                          {selectedLeaveInfo.balance} days remaining in your balance
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Date Range + Total Days */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 110px', gap: '12px' }}>
                    <div>
                      <label style={{ fontSize: '13px', fontWeight: '600', color: '#334155', display: 'block', marginBottom: '7px' }}>
                        From Date <span style={{ color: '#EF4444' }}>*</span>
                      </label>
                      <input
                        type="date" value={form.fromDate}
                        onChange={e => handleChange('fromDate', e.target.value)}
                        style={{
                          width: '100%', padding: '11px 14px', borderRadius: '10px',
                          border: `1px solid ${errors.fromDate ? '#FCA5A5' : '#CBD5E1'}`,
                          fontSize: '13px', fontWeight: '600', color: '#0F172A',
                          background: errors.fromDate ? '#FEF2F2' : '#FFFFFF',
                          outline: 'none', boxSizing: 'border-box'
                        }}
                      />
                      {errors.fromDate && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginTop: '6px' }}>
                          <AlertCircle size={13} color="#EF4444" />
                          <span style={{ fontSize: '12px', color: '#EF4444', fontWeight: '500' }}>{errors.fromDate}</span>
                        </div>
                      )}
                    </div>
                    <div>
                      <label style={{ fontSize: '13px', fontWeight: '600', color: '#334155', display: 'block', marginBottom: '7px' }}>
                        To Date <span style={{ color: '#EF4444' }}>*</span>
                      </label>
                      <input
                        type="date" value={form.toDate}
                        onChange={e => handleChange('toDate', e.target.value)}
                        style={{
                          width: '100%', padding: '11px 14px', borderRadius: '10px',
                          border: `1px solid ${errors.toDate ? '#FCA5A5' : '#CBD5E1'}`,
                          fontSize: '13px', fontWeight: '600', color: '#0F172A',
                          background: errors.toDate ? '#FEF2F2' : '#FFFFFF',
                          outline: 'none', boxSizing: 'border-box'
                        }}
                      />
                      {errors.toDate && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginTop: '6px' }}>
                          <AlertCircle size={13} color="#EF4444" />
                          <span style={{ fontSize: '12px', color: '#EF4444', fontWeight: '500' }}>{errors.toDate}</span>
                        </div>
                      )}
                    </div>
                    <div>
                      <label style={{ fontSize: '13px', fontWeight: '600', color: '#334155', display: 'block', marginBottom: '7px' }}>
                        Total Days
                      </label>
                      <div style={{
                        padding: '11px 14px', borderRadius: '10px', border: '1px solid #E2E8F0',
                        background: '#F8FAFC', fontSize: '20px', fontWeight: '800',
                        color: form.totalDays ? '#00A389' : '#CBD5E1', textAlign: 'center',
                        height: '43px', display: 'flex', alignItems: 'center', justifyContent: 'center'
                      }}>
                        {form.totalDays || '—'}
                      </div>
                    </div>
                  </div>

                  {/* Reason */}
                  <div>
                    <label style={{ fontSize: '13px', fontWeight: '600', color: '#334155', display: 'block', marginBottom: '7px' }}>
                      Reason for Leave <span style={{ color: '#EF4444' }}>*</span>
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Please describe the reason for your leave request in detail..."
                      value={form.reason}
                      onChange={e => handleChange('reason', e.target.value)}
                      style={{
                        width: '100%', padding: '12px 14px', borderRadius: '10px',
                        border: `1px solid ${errors.reason ? '#FCA5A5' : '#CBD5E1'}`,
                        fontSize: '13px', fontWeight: '500', color: '#0F172A',
                        background: errors.reason ? '#FEF2F2' : '#FFFFFF',
                        outline: 'none', resize: 'vertical', fontFamily: 'inherit', boxSizing: 'border-box'
                      }}
                    />
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '5px' }}>
                      {errors.reason ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                          <AlertCircle size={13} color="#EF4444" />
                          <span style={{ fontSize: '12px', color: '#EF4444', fontWeight: '500' }}>{errors.reason}</span>
                        </div>
                      ) : <span />}
                      <span style={{ fontSize: '11px', color: '#94A3B8', fontWeight: '500' }}>{form.reason.length} chars</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Section: Optional */}
              <div>
                <div style={{ fontSize: '11px', fontWeight: '700', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.7px', marginBottom: '12px' }}>
                  Optional Details
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                  <div>
                    <label style={{ fontSize: '13px', fontWeight: '600', color: '#334155', display: 'block', marginBottom: '7px' }}>
                      Work Handover To
                    </label>
                    <input
                      type="text" placeholder="Colleague name / team lead..."
                      value={form.handoverTo} onChange={e => handleChange('handoverTo', e.target.value)}
                      style={{
                        width: '100%', padding: '11px 14px', borderRadius: '10px',
                        border: '1px solid #CBD5E1', fontSize: '13px', color: '#0F172A',
                        fontWeight: '500', outline: 'none', background: '#FFFFFF', boxSizing: 'border-box'
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '13px', fontWeight: '600', color: '#334155', display: 'block', marginBottom: '7px' }}>
                      Contact During Leave
                    </label>
                    <input
                      type="tel" placeholder="+91 XXXXX XXXXX"
                      value={form.contactDuringLeave} onChange={e => handleChange('contactDuringLeave', e.target.value)}
                      style={{
                        width: '100%', padding: '11px 14px', borderRadius: '10px',
                        border: '1px solid #CBD5E1', fontSize: '13px', color: '#0F172A',
                        fontWeight: '500', outline: 'none', background: '#FFFFFF', boxSizing: 'border-box'
                      }}
                    />
                  </div>
                </div>

                {form.leaveType === 'sick' && (
                  <div style={{
                    marginTop: '14px', display: 'flex', alignItems: 'center', gap: '10px',
                    padding: '14px 16px', background: '#FEF2F2', borderRadius: '10px', border: '1px solid #FECACA'
                  }}>
                    <input
                      type="checkbox" id="medCert"
                      checked={form.medicalCertificate}
                      onChange={e => handleChange('medicalCertificate', e.target.checked)}
                      style={{ width: '16px', height: '16px', accentColor: '#EF4444', cursor: 'pointer', flexShrink: 0 }}
                    />
                    <label htmlFor="medCert" style={{ fontSize: '13px', fontWeight: '600', color: '#7F1D1D', cursor: 'pointer' }}>
                      I will submit a medical certificate / doctor's prescription for this sick leave
                    </label>
                  </div>
                )}
              </div>

              {/* Submit Row */}
              <div style={{
                display: 'flex', gap: '12px', justifyContent: 'flex-end',
                paddingTop: '16px', borderTop: '1px solid #F1F5F9'
              }}>
                <button
                  type="button" onClick={handleReset}
                  style={{
                    padding: '12px 24px', borderRadius: '10px', border: '1px solid #E2E8F0',
                    background: '#F8FAFC', color: '#64748B', fontWeight: '600', fontSize: '14px', cursor: 'pointer'
                  }}
                >
                  Clear Form
                </button>
                <button
                  type="submit"
                  style={{
                    display: 'flex', alignItems: 'center', gap: '8px',
                    padding: '12px 28px', borderRadius: '10px', border: 'none',
                    background: 'linear-gradient(135deg, #00A389 0%, #0070B8 100%)',
                    color: '#FFFFFF', fontWeight: '700', fontSize: '14px', cursor: 'pointer',
                    boxShadow: '0 4px 14px rgba(0,163,137,0.35)'
                  }}
                >
                  <Send size={16} /> Submit Leave Application
                </button>
              </div>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
