import React from 'react';
import { MapPin } from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const progressData = [
  { month: 'Aug', Skyline: 18, Greenfield: 10, Riverside: 5,  Metro: 0 },
  { month: 'Sep', Skyline: 28, Greenfield: 18, Riverside: 12, Metro: 0 },
  { month: 'Oct', Skyline: 40, Greenfield: 30, Riverside: 22, Metro: 8 },
  { month: 'Nov', Skyline: 52, Greenfield: 43, Riverside: 35, Metro: 20 },
  { month: 'Dec', Skyline: 64, Greenfield: 55, Riverside: 48, Metro: 33 },
  { month: 'Jan', Skyline: 78, Greenfield: 66, Riverside: 60, Metro: 45 },
];

const projects = [
  { name: 'Skyline Tower',      progress: 78, status: 'On Schedule', color: '#00A389' },
  { name: 'Greenfield Residency', progress: 66, status: 'On Schedule', color: '#3B82F6' },
  { name: 'Riverside Commercial', progress: 60, status: 'Delayed',     color: '#F59E0B' },
  { name: 'Metro Junction',      progress: 45, status: 'On Schedule', color: '#8B5CF6' },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        backgroundColor: '#0F172A', color: '#FFFFFF',
        padding: '12px 16px', borderRadius: '10px',
        fontSize: '12px', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.25)'
      }}>
        <p style={{ fontWeight: '700', margin: '0 0 6px 0', color: '#94A3B8' }}>{label}</p>
        {payload.map((entry, i) => (
          <p key={i} style={{ color: entry.color, margin: '3px 0', fontWeight: '600' }}>
            {entry.name}: {entry.value}%
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function ProjectAnalytics() {
  return (
    <div style={{
      backgroundColor: '#FFFFFF',
      borderRadius: '16px',
      border: '1px solid #E2E8F0',
      padding: '24px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
      display: 'flex',
      flexDirection: 'column',
      gap: '20px',
    }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <MapPin style={{ color: '#00A389' }} size={22} />
          <h2 style={{ fontSize: '18px', fontWeight: '800', color: '#0F172A', margin: 0 }}>
            Project Progress Analytics
          </h2>
        </div>
        <span style={{
          fontSize: '11px', fontWeight: '700', color: '#64748B',
          background: '#F1F5F9', padding: '4px 10px', borderRadius: '8px'
        }}>
          Aug 2025 – Jan 2026
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: '32px' }}>
        {/* Area Chart */}
        <div>
          <h3 style={{ fontSize: '13px', fontWeight: '700', color: '#0F172A', margin: '0 0 14px 0' }}>
            Construction Progress Over Time (%)
          </h3>
          <div style={{ width: '100%', height: '240px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={progressData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <defs>
                  {projects.map(p => (
                    <linearGradient key={p.name} id={`grad-${p.name}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%"  stopColor={p.color} stopOpacity={0.18} />
                      <stop offset="95%" stopColor={p.color} stopOpacity={0} />
                    </linearGradient>
                  ))}
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="month" tickLine={false} axisLine={{ stroke: '#E2E8F0' }} tick={{ fontSize: 12 }} />
                <YAxis
                  domain={[0, 100]}
                  ticks={[0, 25, 50, 75, 100]}
                  tickLine={false}
                  axisLine={{ stroke: '#E2E8F0' }}
                  tickFormatter={v => `${v}%`}
                  tick={{ fontSize: 11 }}
                />
                <Tooltip content={<CustomTooltip />} />
                {projects.map(p => (
                  <Area
                    key={p.name}
                    type="monotone"
                    dataKey={p.name.split(' ')[0]}
                    stroke={p.color}
                    strokeWidth={2}
                    fill={`url(#grad-${p.name})`}
                    dot={{ r: 3, fill: p.color }}
                    activeDot={{ r: 5 }}
                  />
                ))}
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Site Status Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', justifyContent: 'center' }}>
          <h3 style={{ fontSize: '13px', fontWeight: '700', color: '#0F172A', margin: '0 0 4px 0' }}>
            Site Status
          </h3>
          {projects.map(p => (
            <div key={p.name} style={{
              background: '#F8FAFC', borderRadius: '12px', padding: '12px 14px',
              border: '1px solid #E2E8F0'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontSize: '12px', fontWeight: '700', color: '#0F172A' }}>{p.name}</span>
                <span style={{
                  fontSize: '10px', fontWeight: '700', padding: '2px 8px', borderRadius: '6px',
                  background: p.status === 'Delayed' ? '#FEF9C3' : '#ECFDF5',
                  color: p.status === 'Delayed' ? '#B45309' : '#059669'
                }}>
                  {p.status}
                </span>
              </div>
              <div style={{ height: '5px', background: '#E2E8F0', borderRadius: '999px', overflow: 'hidden' }}>
                <div style={{
                  height: '5px', width: `${p.progress}%`,
                  background: p.color, borderRadius: '999px',
                  transition: 'width 0.6s ease'
                }} />
              </div>
              <div style={{ marginTop: '5px', fontSize: '11px', fontWeight: '700', color: p.color, textAlign: 'right' }}>
                {p.progress}%
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
