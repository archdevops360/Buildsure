import React, { useState } from 'react';
import {
  LayoutDashboard,
  Users,
  Clock,
  FileCheck,
  BarChart3,
  MapPin,
  Package,
  ShoppingCart,
  Settings,
  LogOut,
  Shield,
  ChevronRight,
  Building2,
  TrendingUp,
  DollarSign
} from 'lucide-react';

import HrAttendance from '../hr/HrAttendance';
import HrDashboard from '../hr/HrDashboard';
import HrLeaves from '../hr/HrLeaves';
import HrPayroll from '../hr/HrPayroll';
import FinancialAnalytics from '../FinancialAnalytics';
import ProjectAnalytics from '../ProjectAnalytics';

// Lazy-import heavier components via inline wrappers
import InventoryDashboard from '../inventory/InventoryDashboard';
import ProjectDashboard from '../projects/ProjectDashboard';

const navItems = [
  { id: 'attendance',  label: 'Employee Attendance',  icon: Clock,          group: 'HR' },
  { id: 'directory',   label: 'Employee Directory',    icon: Users,          group: 'HR' },
  { id: 'leaves',      label: 'Leave Management',      icon: FileCheck,      group: 'HR' },
  { id: 'payroll',     label: 'Payroll & Wages',       icon: DollarSign,     group: 'HR' },
  { id: 'financials',  label: 'Financial Reports',     icon: TrendingUp,     group: 'Reports' },
  { id: 'projects',    label: 'Project Tracking',      icon: MapPin,         group: 'Operations' },
  { id: 'inventory',   label: 'Inventory Overview',    icon: Package,        group: 'Operations' },
  { id: 'settings',    label: 'Settings',              icon: Settings,       group: 'System' },
];

const groups = ['HR', 'Reports', 'Operations', 'System'];

const sampleEmployees = [
  { id: 'EMP-001', name: 'Amit Deshmukh', department: 'Engineering', designation: 'Site Engineer', status: 'Full-time' },
  { id: 'EMP-002', name: 'Sneha Kulkarni', department: 'Accounts', designation: 'Sr. Accountant', status: 'Full-time' },
];

const sampleInventory = [];
const sampleProjects = [
  { id: 'PRJ-101', name: 'Skyline Tower', progress: 78, status: 'On Schedule', budget: 45000000, spent: 32000000 }
];

export default function AdminLayout({ user, onLogout }) {
  const [activeSection, setActiveSection] = useState('attendance');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const activeItem = navItems.find(n => n.id === activeSection);

  const renderContent = () => {
    switch (activeSection) {
      case 'attendance': return <HrAttendance />;
      case 'directory':  return <HrDashboard employees={sampleEmployees} hideWelcome />;
      case 'leaves':     return <HrLeaves />;
      case 'payroll':    return <HrPayroll />;
      case 'financials': return (
        <>
          <FinancialAnalytics />
          <ProjectAnalytics />
        </>
      );
      case 'projects': return (
        <ProjectDashboard projects={sampleProjects} setProjects={() => {}} hideWelcome />
      );
      case 'inventory': return (
        <InventoryDashboard items={sampleInventory} setItems={() => {}} hideWelcome />
      );
      case 'settings': return <AdminSettings />;
      default: return <HrAttendance />;
    }
  };

  return (
    <div style={{
      display: 'flex', height: '100vh', overflow: 'hidden',
      fontFamily: "'Inter', 'Segoe UI', sans-serif"
    }}>

      {/* ── Admin Sidebar ── */}
      <aside style={{
        width: sidebarCollapsed ? '72px' : '260px',
        background: 'linear-gradient(180deg, #0A1628 0%, #0F2A4A 60%, #0D1E35 100%)',
        display: 'flex', flexDirection: 'column',
        transition: 'width 0.3s cubic-bezier(0.4,0,0.2,1)',
        flexShrink: 0, overflow: 'hidden',
        boxShadow: '4px 0 24px rgba(0,0,0,0.25)'
      }}>

        {/* Sidebar Header */}
        <div style={{
          padding: sidebarCollapsed ? '20px 0' : '24px 20px',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
          display: 'flex', alignItems: 'center', gap: '12px',
          justifyContent: sidebarCollapsed ? 'center' : 'flex-start'
        }}>
          <div style={{
            width: '38px', height: '38px', borderRadius: '10px', flexShrink: 0,
            background: 'linear-gradient(135deg, #00A389, #0070B8)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(0,163,137,0.4)'
          }}>
            <Shield size={18} color="#fff" />
          </div>
          {!sidebarCollapsed && (
            <div>
              <div style={{ fontSize: '14px', fontWeight: '800', color: '#FFFFFF' }}>Admin Panel</div>
              <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.5)', fontWeight: '500' }}>BuildSure 360 ERP</div>
            </div>
          )}
        </div>

        {/* Nav Groups */}
        <nav style={{ flex: 1, overflowY: 'auto', padding: '12px 0' }}>
          {groups.map(group => {
            const items = navItems.filter(n => n.group === group);
            if (items.length === 0) return null;
            return (
              <div key={group} style={{ marginBottom: '8px' }}>
                {!sidebarCollapsed && (
                  <div style={{
                    fontSize: '10px', fontWeight: '700', color: 'rgba(255,255,255,0.3)',
                    textTransform: 'uppercase', letterSpacing: '0.8px',
                    padding: '12px 20px 6px'
                  }}>
                    {group}
                  </div>
                )}
                {items.map(item => {
                  const Icon = item.icon;
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveSection(item.id)}
                      title={sidebarCollapsed ? item.label : ''}
                      style={{
                        width: '100%', display: 'flex', alignItems: 'center',
                        gap: '12px', padding: sidebarCollapsed ? '12px 0' : '11px 20px',
                        justifyContent: sidebarCollapsed ? 'center' : 'flex-start',
                        background: isActive
                          ? 'linear-gradient(90deg, rgba(0,163,137,0.25) 0%, rgba(0,163,137,0.05) 100%)'
                          : 'transparent',
                        border: 'none', cursor: 'pointer',
                        borderLeft: isActive ? '3px solid #00C6A7' : '3px solid transparent',
                        borderRight: 'none', borderTop: 'none', borderBottom: 'none',
                        transition: 'all 0.2s'
                      }}
                      onMouseEnter={e => {
                        if (!isActive) e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                      }}
                      onMouseLeave={e => {
                        if (!isActive) e.currentTarget.style.background = 'transparent';
                      }}
                    >
                      <Icon
                        size={18}
                        color={isActive ? '#00C6A7' : 'rgba(255,255,255,0.55)'}
                        style={{ flexShrink: 0 }}
                      />
                      {!sidebarCollapsed && (
                        <span style={{
                          fontSize: '13px', fontWeight: isActive ? '700' : '500',
                          color: isActive ? '#FFFFFF' : 'rgba(255,255,255,0.65)',
                          whiteSpace: 'nowrap'
                        }}>
                          {item.label}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            );
          })}
        </nav>

        {/* Logout */}
        <div style={{ padding: '16px', borderTop: '1px solid rgba(255,255,255,0.07)' }}>
          <button
            onClick={onLogout}
            style={{
              width: '100%', display: 'flex', alignItems: 'center',
              gap: '10px', padding: '10px 14px',
              background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)',
              borderRadius: '10px', cursor: 'pointer', transition: 'all 0.2s',
              justifyContent: sidebarCollapsed ? 'center' : 'flex-start'
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(239,68,68,0.2)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(239,68,68,0.1)'}
          >
            <LogOut size={16} color="#F87171" />
            {!sidebarCollapsed && (
              <span style={{ fontSize: '13px', fontWeight: '600', color: '#F87171' }}>Logout</span>
            )}
          </button>
        </div>
      </aside>

      {/* ── Main Content Area ── */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', background: '#F1F5F9' }}>

        {/* Admin Top Header */}
        <header style={{
          background: '#FFFFFF', borderBottom: '1px solid #E2E8F0',
          padding: '0 28px', height: '60px', display: 'flex',
          alignItems: 'center', justifyContent: 'space-between', flexShrink: 0,
          boxShadow: '0 1px 4px rgba(0,0,0,0.05)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            {/* Collapse toggle */}
            <button
              onClick={() => setSidebarCollapsed(c => !c)}
              style={{
                background: '#F1F5F9', border: '1px solid #E2E8F0', borderRadius: '8px',
                padding: '6px 8px', cursor: 'pointer', display: 'flex', alignItems: 'center'
              }}
            >
              <ChevronRight size={16} color="#64748B"
                style={{ transform: sidebarCollapsed ? 'rotate(0)' : 'rotate(180deg)', transition: 'transform 0.3s' }}
              />
            </button>

            {/* Breadcrumb */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ fontSize: '12px', color: '#94A3B8', fontWeight: '500' }}>Admin Panel</span>
                <span style={{ color: '#CBD5E1' }}>/</span>
                <span style={{ fontSize: '12px', color: '#00A389', fontWeight: '600' }}>
                  {activeItem?.label || 'Dashboard'}
                </span>
              </div>
              <h1 style={{ fontSize: '16px', fontWeight: '800', color: '#0F172A', margin: 0 }}>
                {activeItem?.label || 'Admin Dashboard'}
              </h1>
            </div>
          </div>

          {/* Right: Admin Badge + User */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              background: '#7C3AED15', border: '1px solid #DDD6FE',
              borderRadius: '8px', padding: '5px 12px'
            }}>
              <Shield size={13} color="#7C3AED" />
              <span style={{ fontSize: '11px', fontWeight: '700', color: '#7C3AED', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                Admin
              </span>
            </div>

            <div style={{
              display: 'flex', alignItems: 'center', gap: '10px',
              background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '10px', padding: '7px 12px'
            }}>
              <div style={{
                width: '30px', height: '30px', borderRadius: '50%',
                background: 'linear-gradient(135deg, #7C3AED, #0070B8)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#fff', fontWeight: '800', fontSize: '12px', flexShrink: 0
              }}>
                {user.name.charAt(0)}
              </div>
              <div>
                <div style={{ fontSize: '12px', fontWeight: '700', color: '#0F172A' }}>{user.name}</div>
                <div style={{ fontSize: '10px', color: '#94A3B8', fontWeight: '500' }}>{user.designation}</div>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main style={{
        flex: 1, overflowY: 'auto', padding: '28px',
          display: 'flex', flexDirection: 'column', gap: '0',
          background: '#F8FAFC'
        }}>
          {renderContent()}
        </main>
      </div>
    </div>
  );
}

/* ── Admin Section Header ── */
function AdminSectionHeader({ title, subtitle, icon: Icon }) {
  return (
    <div style={{
      background: 'linear-gradient(135deg, #0A1628 0%, #0F2A4A 100%)',
      borderRadius: '16px', padding: '20px 24px',
      display: 'flex', alignItems: 'center', gap: '16px'
    }}>
      <div style={{
        width: '48px', height: '48px', borderRadius: '12px',
        background: 'rgba(0,163,137,0.25)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
      }}>
        <Icon size={22} color="#00C6A7" />
      </div>
      <div>
        <h2 style={{ fontSize: '18px', fontWeight: '800', color: '#FFFFFF', margin: 0 }}>{title}</h2>
        <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.55)', margin: '2px 0 0' }}>{subtitle}</p>
      </div>
    </div>
  );
}

/* ── Admin Settings Placeholder ── */
function AdminSettings() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <AdminSectionHeader title="System Settings" subtitle="Manage application configuration" icon={Settings} />
      <div style={{
        background: '#FFFFFF', borderRadius: '16px', border: '1px solid #E2E8F0',
        padding: '32px', textAlign: 'center', color: '#94A3B8'
      }}>
        <Settings size={48} style={{ opacity: 0.3, marginBottom: '12px' }} />
        <div style={{ fontSize: '15px', fontWeight: '700' }}>Settings Coming Soon</div>
        <div style={{ fontSize: '13px', marginTop: '6px' }}>System configuration options will appear here</div>
      </div>
    </div>
  );
}
