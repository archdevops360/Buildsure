import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShoppingCart,
  MapPin,
  Users,
  Package,
  ShieldCheck
} from 'lucide-react';

export default function CoreModules() {
  const navigate = useNavigate();

  const modules = [
    {
      id: 'purchase',
      title: 'Purchase',
      badge: 'ACTIVE',
      badgeBg: '#DCFCE7',
      badgeColor: '#15803D',
      icon: ShoppingCart,
      iconBg: '#E6F7F3',
      iconColor: '#00A389',
      description: 'Manage purchase orders, vendor invoices & billing logs.',
      path: '#purchase',
    },
    {
      id: 'project-tracking',
      title: 'Project Tracking',
      badge: '8 ON TRACK',
      badgeBg: '#FEF3C7',
      badgeColor: '#B45309',
      icon: MapPin,
      iconBg: '#FFFBEB',
      iconColor: '#D97706',
      description: 'Track critical project milestones, timelines & daily progress.',
      path: '/projects',
    },
    {
      id: 'crm',
      title: 'CRM',
      badge: 'NEW LEADS',
      badgeBg: '#EDE9FE',
      badgeColor: '#6D28D9',
      icon: Users,
      iconBg: '#F5F3FF',
      iconColor: '#7C3AED',
      description: 'Manage clients, leads, construction quotes & contracts.',
      path: '#crm',
    },
    {
      id: 'inventory',
      title: 'Inventory',
      badge: 'LOW STOCK',
      badgeBg: '#FCE7F3',
      badgeColor: '#BE185D',
      icon: Package,
      iconBg: '#FDF2F8',
      iconColor: '#DB2777',
      description: 'Track materials, raw stocks, steel, cement & equipment.',
      path: '/inventory',
    },
    {
      id: 'hr',
      title: 'HR',
      badge: '2 LEAVES',
      badgeBg: '#FEF9C3',
      badgeColor: '#A16207',
      icon: ShieldCheck,
      iconBg: '#FEFCE8',
      iconColor: '#CA8A04',
      description: 'Manage team payroll, onsite attendance & worker logs.',
      path: '/hr',
    },
  ];

  return (
    <section style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <h2 style={{ fontSize: '18px', fontWeight: '800', color: '#0F172A', margin: 0 }}>BuildPro Core Modules</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
        {modules.map((mod) => {
          const Icon = mod.icon;
          return (
            <div
              key={mod.id}
              onClick={() => {
                if (mod.path.startsWith('/')) {
                  navigate(mod.path);
                }
              }}
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '16px',
                padding: '20px',
                border: '1px solid #E2E8F0',
                boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '12px',
                    backgroundColor: mod.iconBg,
                    color: mod.iconColor,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <Icon size={22} />
                </div>
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: '700',
                    padding: '4px 8px',
                    borderRadius: '6px',
                    backgroundColor: mod.badgeBg,
                    color: mod.badgeColor
                  }}
                >
                  {mod.badge}
                </span>
              </div>
              <div>
                <h3 style={{ fontSize: '16px', fontWeight: '700', color: '#0F172A', margin: '0 0 6px 0' }}>{mod.title}</h3>
                <p style={{ fontSize: '12px', color: '#64748B', margin: 0, lineHeight: 1.5, fontWeight: '500' }}>{mod.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
