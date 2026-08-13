import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  PieChart,
  Clock,
  FileText,
  Umbrella,
  HeartPulse,
  Star,
  Baby,
  Baby as Paternity,
  Sun,
  Zap,
  CalendarPlus,
  CheckCircle2,
  XCircle,
  AlertCircle as PendingIcon,
  TrendingDown
} from 'lucide-react';

const leaveBalances = [
  {
    type: 'Casual Leave', abbr: 'CL', alloc: 12, used: 4,
    color: '#3B82F6', bg: '#EFF6FF', borderColor: '#BFDBFE',
    icon: Umbrella, description: 'For personal errands & short breaks'
  },
  {
    type: 'Sick Leave', abbr: 'SL', alloc: 6, used: 2,
    color: '#EF4444', bg: '#FEF2F2', borderColor: '#FECACA',
    icon: HeartPulse, description: 'For medical & health-related leave'
  },
  {
    type: 'Privilege Leave', abbr: 'PL', alloc: 8, used: 2,
    color: '#8B5CF6', bg: '#F5F3FF', borderColor: '#DDD6FE',
    icon: Star, description: 'Earned leave for long-term employees'
  },
  {
    type: 'Paternity Leave', abbr: 'PTL', alloc: 5, used: 0,
    color: '#06B6D4', bg: '#ECFEFF', borderColor: '#A5F3FC',
    icon: Baby, description: 'For new fathers on child birth'
  },
];

const myLeaveHistory = [
  {
    id: 1, type: 'Casual Leave', abbr: 'CL', from: 'Jan 10, 2026', to: 'Jan 12, 2026',
    days: 3, reason: 'Family function at home town', status: 'Approved', appliedOn: 'Jan 08, 2026',
    approvedBy: 'Pooja Nair (HR)', color: '#3B82F6', bg: '#EFF6FF'
  },
  {
    id: 2, type: 'Sick Leave', abbr: 'SL', from: 'Feb 05, 2026', to: 'Feb 06, 2026',
    days: 2, reason: 'Viral fever and doctor advised rest', status: 'Approved', appliedOn: 'Feb 04, 2026',
    approvedBy: 'Pooja Nair (HR)', color: '#EF4444', bg: '#FEF2F2'
  },
  {
    id: 3, type: 'Privilege Leave', abbr: 'PL', from: 'Mar 20, 2026', to: 'Mar 25, 2026',
    days: 6, reason: 'Annual vacation to Goa', status: 'Pending', appliedOn: 'Mar 15, 2026',
    approvedBy: '—', color: '#8B5CF6', bg: '#F5F3FF'
  },
  {
    id: 4, type: 'Casual Leave', abbr: 'CL', from: 'Apr 14, 2026', to: 'Apr 14, 2026',
    days: 1, reason: 'Personal work at govt. office', status: 'Rejected', appliedOn: 'Apr 13, 2026',
    approvedBy: 'Pooja Nair (HR)', color: '#3B82F6', bg: '#EFF6FF'
  },
  {
    id: 5, type: 'Sick Leave', abbr: 'SL', from: 'May 02, 2026', to: 'May 02, 2026',
    days: 1, reason: 'Headache and mild fever', status: 'Approved', appliedOn: 'May 01, 2026',
    approvedBy: 'Pooja Nair (HR)', color: '#EF4444', bg: '#FEF2F2'
  },
];

const statusConfig = {
  Approved: { bg: '#ECFDF5', color: '#059669', icon: CheckCircle2 },
  Pending:  { bg: '#FEF9C3', color: '#B45309', icon: PendingIcon },
  Rejected: { bg: '#FEF2F2', color: '#DC2626', icon: XCircle },
};

export default function MyLeaveBalancePage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('balance');
  const [filterStatus, setFilterStatus] = useState('All');

  const totalAlloc  = leaveBalances.reduce((s, l) => s + l.alloc, 0);
  const totalUsed   = leaveBalances.reduce((s, l) => s + l.used, 0);
  const totalLeft   = totalAlloc - totalUsed;

  const filteredHistory = filterStatus === 'All'
    ? myLeaveHistory
    : myLeaveHistory.filter(l => l.status === filterStatus);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', padding: '0 0 40px 0' }}>

      {/* Page Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
            <span style={{ fontSize: '12px', color: '#94A3B8', fontWeight: '500' }}>Dashboard</span>
            <span style={{ color: '#CBD5E1' }}>/</span>
            <span style={{ fontSize: '12px', color: '#00A389', fontWeight: '600' }}>My Leave Balance</span>
          </div>
          <h1 style={{ fontSize: '22px', fontWeight: '800', color: '#0F172A', margin: 0 }}>
            My Leave Balance
          </h1>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button
            onClick={() => navigate('/apply-leave')}
            style={{
              display: 'flex', alignItems: 'center', gap: '7px',
              padding: '10px 18px', borderRadius: '10px', border: 'none',
              background: 'linear-gradient(135deg, #00A389, #0070B8)', color: '#fff',
              fontWeight: '700', fontSize: '13px', cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(0,163,137,0.3)'
            }}
          >
            <CalendarPlus size={15} /> Apply for Leave
          </button>
          {/* Employee Chip */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: '10px',
            background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '8px 14px'
          }}>
            <div style={{
              width: '32px', height: '32px', borderRadius: '50%',
              background: 'linear-gradient(135deg, #00A389, #0070B8)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#fff', fontWeight: '700', fontSize: '13px', flexShrink: 0
            }}>A</div>
            <div>
              <div style={{ fontSize: '12px', fontWeight: '700', color: '#0F172A' }}>Amit Deshmukh</div>
              <div style={{ fontSize: '10px', color: '#94A3B8', fontWeight: '500' }}>EMP-001 · Engineering</div>
            </div>
          </div>
        </div>
      </div>

      {/* Annual Summary Banner */}
      <div style={{
        background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
        borderRadius: '20px', padding: '24px 28px',
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '20px',
        boxShadow: '0 8px 32px rgba(15,23,42,0.2)'
      }}>
        {[
          { label: 'Total Allocated', value: totalAlloc, unit: 'Days / Year', color: '#94A3B8', highlight: false },
          { label: 'Days Taken',      value: totalUsed,  unit: 'Days Used',   color: '#F59E0B', highlight: false },
          { label: 'Days Remaining',  value: totalLeft,  unit: 'Available',   color: '#10B981', highlight: true },
          { label: 'Pending Approval',value: myLeaveHistory.filter(l => l.status === 'Pending').reduce((s, l) => s + l.days, 0), unit: 'Days', color: '#A78BFA', highlight: false },
        ].map(stat => (
          <div key={stat.label} style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '11px', fontWeight: '600', color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '6px' }}>
              {stat.label}
            </div>
            <div style={{
              fontSize: '36px', fontWeight: '900', color: stat.color, lineHeight: 1,
              textShadow: stat.highlight ? '0 0 20px rgba(16,185,129,0.4)' : 'none'
            }}>
              {stat.value}
            </div>
            <div style={{ fontSize: '11px', color: '#475569', fontWeight: '500', marginTop: '4px' }}>{stat.unit}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{
        display: 'flex', gap: '4px', background: '#F1F5F9',
        padding: '4px', borderRadius: '12px', width: 'fit-content'
      }}>
        {[
          { id: 'balance', label: 'Balance Details', icon: PieChart },
          { id: 'history', label: 'Leave History',   icon: Clock },
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                display: 'flex', alignItems: 'center', gap: '7px', padding: '9px 20px',
                borderRadius: '9px', border: 'none', cursor: 'pointer', fontSize: '13px', fontWeight: '600',
                background: isActive ? '#FFFFFF' : 'transparent',
                color: isActive ? '#00A389' : '#64748B',
                boxShadow: isActive ? '0 1px 4px rgba(0,0,0,0.08)' : 'none',
                transition: 'all 0.2s'
              }}
            >
              <Icon size={15} /> {tab.label}
            </button>
          );
        })}
      </div>

      {/* ── BALANCE TAB ── */}
      {activeTab === 'balance' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
            {leaveBalances.map(lb => {
              const Icon = lb.icon;
              const pct = Math.round(((lb.alloc - lb.used) / lb.alloc) * 100);
              return (
                <div key={lb.type} style={{
                  background: '#FFFFFF', borderRadius: '18px',
                  border: `1px solid ${lb.borderColor}`,
                  padding: '24px', boxShadow: '0 2px 12px rgba(0,0,0,0.04)'
                }}>
                  {/* Top Row */}
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{
                        width: '44px', height: '44px', borderRadius: '12px', background: lb.bg,
                        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                      }}>
                        <Icon size={20} color={lb.color} />
                      </div>
                      <div>
                        <div style={{ fontSize: '14px', fontWeight: '800', color: '#0F172A' }}>{lb.type}</div>
                        <div style={{ fontSize: '11px', color: '#94A3B8', fontWeight: '500', marginTop: '2px' }}>{lb.description}</div>
                      </div>
                    </div>
                    <div style={{
                      background: lb.bg, borderRadius: '10px', padding: '6px 12px', textAlign: 'center', flexShrink: 0
                    }}>
                      <div style={{ fontSize: '11px', color: lb.color, fontWeight: '700', textTransform: 'uppercase' }}>{lb.abbr}</div>
                    </div>
                  </div>

                  {/* Stats */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px', marginBottom: '18px' }}>
                    {[
                      { label: 'Allocated', value: lb.alloc, color: '#0F172A' },
                      { label: 'Used',      value: lb.used,  color: '#EF4444' },
                      { label: 'Remaining', value: lb.alloc - lb.used, color: lb.color },
                    ].map(s => (
                      <div key={s.label} style={{
                        background: '#F8FAFC', borderRadius: '10px', padding: '10px', textAlign: 'center'
                      }}>
                        <div style={{ fontSize: '20px', fontWeight: '900', color: s.color }}>{s.value}</div>
                        <div style={{ fontSize: '10px', color: '#94A3B8', fontWeight: '600', textTransform: 'uppercase', marginTop: '2px' }}>{s.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Progress Bar */}
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                      <span style={{ fontSize: '11px', color: '#64748B', fontWeight: '600' }}>Balance Used</span>
                      <span style={{ fontSize: '11px', fontWeight: '700', color: lb.color }}>{100 - pct}% used</span>
                    </div>
                    <div style={{ height: '8px', background: '#F1F5F9', borderRadius: '999px', overflow: 'hidden' }}>
                      <div style={{
                        height: '8px', borderRadius: '999px', background: lb.color,
                        width: `${100 - pct}%`, transition: 'width 0.8s ease'
                      }} />
                    </div>
                    <div style={{ marginTop: '6px', fontSize: '11px', color: '#94A3B8', fontWeight: '500' }}>
                      {lb.alloc - lb.used} of {lb.alloc} days remaining
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Usage Bar Chart (visual summary) */}
          
        </div>
      )}

      {/* ── HISTORY TAB ── */}
      {activeTab === 'history' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Filter Bar */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '13px', fontWeight: '600', color: '#64748B' }}>Filter:</span>
            {['All', 'Approved', 'Pending', 'Rejected'].map(f => (
              <button
                key={f}
                onClick={() => setFilterStatus(f)}
                style={{
                  padding: '6px 16px', borderRadius: '20px', border: 'none', cursor: 'pointer',
                  fontSize: '12px', fontWeight: '700', transition: 'all 0.2s',
                  background: filterStatus === f
                    ? (f === 'Approved' ? '#059669' : f === 'Pending' ? '#B45309' : f === 'Rejected' ? '#DC2626' : '#0F172A')
                    : '#F1F5F9',
                  color: filterStatus === f ? '#FFFFFF' : '#64748B'
                }}
              >
                {f}
                {f !== 'All' && (
                  <span style={{ marginLeft: '6px', opacity: 0.8 }}>
                    ({myLeaveHistory.filter(l => l.status === f).length})
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* History Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {filteredHistory.map(l => {
              const StatusIcon = statusConfig[l.status].icon;
              return (
                <div key={l.id} style={{
                  background: '#FFFFFF', borderRadius: '16px', border: '1px solid #E2E8F0',
                  padding: '20px 22px', boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
                  display: 'grid', gridTemplateColumns: 'auto 1fr auto', gap: '16px', alignItems: 'start'
                }}>
                  {/* Type Badge */}
                  <div style={{
                    width: '48px', height: '48px', borderRadius: '12px', background: l.bg, flexShrink: 0,
                    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'
                  }}>
                    <span style={{ fontSize: '14px', fontWeight: '900', color: l.color, lineHeight: 1 }}>{l.days}</span>
                    <span style={{ fontSize: '9px', color: l.color, fontWeight: '700', textTransform: 'uppercase' }}>DAYS</span>
                  </div>

                  {/* Details */}
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                      <span style={{ fontSize: '14px', fontWeight: '800', color: '#0F172A' }}>{l.type}</span>
                      <span style={{
                        fontSize: '10px', fontWeight: '700', padding: '2px 8px', borderRadius: '6px',
                        background: l.bg, color: l.color
                      }}>{l.abbr}</span>
                    </div>
                    <div style={{ fontSize: '13px', color: '#475569', fontWeight: '500', marginBottom: '8px', lineHeight: 1.5 }}>
                      {l.reason}
                    </div>
                    <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                      <span style={{ fontSize: '11px', color: '#94A3B8', fontWeight: '500' }}>
                        📅 {l.from} → {l.to}
                      </span>
                      <span style={{ fontSize: '11px', color: '#94A3B8', fontWeight: '500' }}>
                        🗓 Applied: {l.appliedOn}
                      </span>
                      {l.approvedBy !== '—' && (
                        <span style={{ fontSize: '11px', color: '#94A3B8', fontWeight: '500' }}>
                          ✅ By: {l.approvedBy}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Status */}
                  <div style={{
                    display: 'flex', alignItems: 'center', gap: '5px',
                    padding: '6px 14px', borderRadius: '20px',
                    background: statusConfig[l.status].bg,
                    color: statusConfig[l.status].color,
                    fontSize: '12px', fontWeight: '700', flexShrink: 0, alignSelf: 'center'
                  }}>
                    <StatusIcon size={13} />
                    {l.status}
                  </div>
                </div>
              );
            })}

            {filteredHistory.length === 0 && (
              <div style={{
                background: '#FFFFFF', borderRadius: '16px', border: '1px solid #E2E8F0',
                padding: '48px', textAlign: 'center', color: '#94A3B8'
              }}>
                <FileText size={40} style={{ marginBottom: '12px', opacity: 0.4 }} />
                <div style={{ fontSize: '14px', fontWeight: '600' }}>No {filterStatus.toLowerCase()} leaves found</div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
