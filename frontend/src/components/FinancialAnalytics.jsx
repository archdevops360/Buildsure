import React from 'react';
import { TrendingUp } from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

export default function FinancialAnalytics() {
  const barData = [
    { quarter: 'Q1', Revenue: 55000, Costs: 39000 },
    { quarter: 'Q2', Revenue: 68000, Costs: 48000 },
    { quarter: 'Q3', Revenue: 83000, Costs: 58000 },
    { quarter: 'Q4', Revenue: 94000, Costs: 67000 },
  ];

  const pieData = [
    { name: 'Labor', value: 38, color: '#00A389' },
    { name: 'Materials', value: 35, color: '#F59E0B' },
    { name: 'Equipment', value: 19, color: '#3B82F6' },
    { name: 'Subcontractors', value: 8, color: '#EAB308' },
    { name: 'Overhead', value: 4, color: '#8B5CF6' },
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div style={{ backgroundColor: '#0F172A', color: '#FFFFFF', padding: '12px', borderRadius: '8px', fontSize: '12px', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}>
          <p style={{ fontWeight: '700', margin: '0 0 4px 0', color: '#CBD5E1' }}>{label}</p>
          {payload.map((entry, index) => (
            <p key={`item-${index}`} style={{ color: entry.color, margin: '2px 0', fontWeight: '600' }}>
              {entry.name}: ₹{entry.value.toLocaleString()}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div style={{
      backgroundColor: '#FFFFFF',
      borderRadius: '16px',
      border: '1px solid #E2E8F0',
      padding: '24px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
      display: 'flex',
      flexDirection: 'column',
      gap: '20px'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <TrendingUp style={{ color: '#00A389' }} size={22} />
          <h2 style={{ fontSize: '18px', fontWeight: '800', color: '#0F172A', margin: 0 }}>Financial Analytics</h2>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', marginTop: '8px' }}>
        {/* Project Revenue vs Cost Bar Chart */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: '14px', fontWeight: '700', color: '#0F172A', margin: 0 }}>Project Revenue vs. Cost</h3>
            <div style={{ display: 'flex', gap: '16px', fontSize: '12px', fontWeight: '600' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ width: '12px', height: '12px', borderRadius: '3px', backgroundColor: '#22C55E' }}></span>
                <span style={{ color: '#475569' }}>Revenue</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ width: '12px', height: '12px', borderRadius: '3px', backgroundColor: '#3B82F6' }}></span>
                <span style={{ color: '#475569' }}>Costs</span>
              </div>
            </div>
          </div>

          <div style={{ width: '100%', height: '260px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={barData}
                margin={{ top: 10, right: 10, left: 10, bottom: 0 }}
                barGap={8}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="quarter" tickLine={false} axisLine={{ stroke: '#E2E8F0' }} />
                <YAxis 
                  domain={[0, 100000]} 
                  ticks={[0, 20000, 40000, 60000, 80000, 100000]}
                  tickLine={false}
                  axisLine={{ stroke: '#E2E8F0' }}
                  width={55}
                  tickFormatter={(val) => val === 0 ? '0' : val.toLocaleString()}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="Revenue" fill="#22C55E" radius={[4, 4, 0, 0]} maxBarSize={36} />
                <Bar dataKey="Costs" fill="#3B82F6" radius={[4, 4, 0, 0]} maxBarSize={36} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Project Expenses Donut Chart */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h3 style={{ fontSize: '14px', fontWeight: '700', color: '#0F172A', margin: 0 }}>Project Expenses</h3>
          <div style={{ display: 'flex', alignItems: 'center', height: '260px', gap: '16px' }}>
            <div style={{ flex: 1, height: '100%' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(val) => [`${val}%`, 'Expense']}
                    contentStyle={{ borderRadius: '8px', background: '#0F172A', color: '#fff' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Legend */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', justifyContent: 'center', minWidth: '130px' }}>
              {pieData.map((item) => (
                <div key={item.name} style={{ display: 'flex', alignItems: 'center', justifyBetween: 'space-between', fontSize: '12px', fontWeight: '600' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#475569' }}>
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: item.color }}></span>
                    <span>{item.name}</span>
                  </div>
                  <span style={{ fontWeight: '700', color: '#0F172A', marginLeft: 'auto' }}>{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
