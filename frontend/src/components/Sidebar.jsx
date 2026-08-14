import React from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Clock, 
  FileCheck, 
  DollarSign, 
  Building,
  Calendar,
  MessageSquare,
  BarChart3,
  Settings,
  Grid,
  FileText,
  CreditCard,
  Award,
  Package,
  PlusCircle,
  Truck,
  AlertTriangle,
  MapPin,
  CheckSquare,
  ListTodo,
  ArrowLeft,
  CalendarPlus,
  PieChart,
  Megaphone,
  CalendarDays,
  ShoppingCart,
  Receipt,
  UserCheck,
  User,
  FileSpreadsheet,
  Layers,
  CheckCircle2
} from 'lucide-react';

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  const isHrModule = location.pathname.startsWith('/hr');
  const isInventoryModule = location.pathname.startsWith('/inventory');
  const isProjectModule = location.pathname.startsWith('/projects');
  const isPurchaseModule = location.pathname.startsWith('/purchase');
  const isCrmModule = location.pathname.startsWith('/crm');

  // Main Nav Items - Shown ONLY on Main Home Dashboard
  const mainNavItems = [
    { id: 'dashboard', path: '/', name: 'Dashboard', icon: LayoutDashboard },
    { id: 'attendance', path: '/my-attendance', name: 'Attendance', icon: Clock },
    { id: 'apply-leave', path: '/apply-leave', name: 'Apply for Leave', icon: CalendarPlus },
    { id: 'leave-balance', path: '/leave-balance', name: 'My Leave Balance', icon: PieChart },
    { id: 'announcements', path: '/announcements', name: 'Announcements', icon: Megaphone },
    { id: 'site-schedule', path: '/schedule', name: 'Site Schedule', icon: CalendarDays },
    { id: 'my-profile', path: '/my-profile', name: 'My Profile', icon: User },
  ];

  // HR Sub Nav Items - Shown ONLY inside /hr module
  const hrSubNavItems = [
    { id: 'directory', path: '/hr', altPath: '/hr/directory', name: 'Employee Directory', icon: Users },
    { id: 'attendance', path: '/hr/attendance', name: 'Attendance & Logs', icon: Clock },
    { id: 'leaves', path: '/hr/leaves', name: 'Leave Management', icon: FileCheck },
    { id: 'payroll', path: '/hr/payroll', name: 'Payroll & Wages', icon: DollarSign },
    { id: 'salary-slip', path: '/hr/salary-slip', name: 'Salary Slip', icon: FileText },
    { id: 'advance-salary', path: '/hr/advance-salary', name: 'Advance Salary', icon: CreditCard },
    { id: 'offer-letter', path: '/hr/offer-letter', name: 'Offer Letter', icon: Award },
    { id: 'departments', path: '/hr/departments', name: 'Departments & Teams', icon: Building },
  ];

  // Inventory Sub Nav Items - Shown ONLY inside /inventory module
  const inventorySubNavItems = [
    { id: 'inv-stock', path: '/inventory', altPath: '/inventory/stock', name: 'Stock Register', icon: Package },
    { id: 'inv-add', path: '/inventory/add-item', name: 'Add Stock Item', icon: PlusCircle },
    { id: 'inv-transfers', path: '/inventory/transfers', name: 'Site Transfers', icon: Truck },
    { id: 'inv-alerts', path: '/inventory/low-stock', name: 'Low Stock Alerts', icon: AlertTriangle },
  ];

  // Project Sub Nav Items - Shown ONLY inside /projects module
  const projectSubNavItems = [
    { id: 'proj-list', path: '/projects', altPath: '/projects/directory', name: 'Projects Directory', icon: MapPin },
    { id: 'proj-materials', path: '/projects/site-logs', altPath: '/projects/daily-materials', name: 'Daily Material Register', icon: FileSpreadsheet },
    { id: 'proj-resources', path: '/projects/PRJ-101', altPath: '/projects/allocated-resources', name: 'Allocated Resources', icon: Layers },
    { id: 'proj-milestones', path: '/projects/milestones', name: 'Engineering Milestones', icon: CheckCircle2 },
  ];

  const purchaseSubNavItems = [
    { id: 'po-list', path: '/purchase', name: 'Purchase Orders', icon: ShoppingCart },
    { id: 'po-invoices', path: '/purchase/invoices', name: 'Vendor Invoices', icon: Receipt },
    { id: 'po-suppliers', path: '/purchase/vendors', name: 'Material Vendors', icon: Building },
  ];

  const crmSubNavItems = [
    { id: 'crm-leads', path: '/crm', name: 'Leads & Clients', icon: UserCheck },
    { id: 'crm-quotes', path: '/crm/quotes', name: 'Project Quotations', icon: FileText },
    { id: 'crm-contracts', path: '/crm/contracts', name: 'Client Contracts', icon: ShieldCheckIcon },
  ];

  function ShieldCheckIcon(props) {
    return <FileCheck {...props} />;
  }

  return (
    <aside className="sidebar">
      {/* Profile Card */}
      <div 
        className="sidebar-profile-card" 
        style={{ cursor: 'pointer' }}
        onClick={() => navigate('/my-profile')}
        title="View My Profile"
      >
        <img
          src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
          alt="Amit Deshmukh"
          className="profile-card-avatar"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://ui-avatars.com/api/?name=Amit+Deshmukh&background=00A389&color=fff';
          }}
        />
        <h3 className="profile-card-name">Amit Deshmukh</h3>
        <p className="profile-card-subtitle">Site Engineer</p>
      </div>

      {/* Navigation Links */}
      {isHrModule ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <button 
            className="btn-back-dashboard"
            onClick={() => navigate('/')}
          >
            <ArrowLeft size={16} />
            <span>Back to Dashboard</span>
          </button>

          <div>
            <div className="sidebar-group-title">HR DASHBOARD</div>
            <ul className="nav-menu">
              {hrSubNavItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path || location.pathname === item.altPath;
                return (
                  <li key={item.id}>
                    <Link
                      to={item.path}
                      className={`nav-item ${isActive ? 'active' : ''}`}
                    >
                      <Icon className="nav-icon" />
                      <span>{item.name}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      ) : isInventoryModule ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <button 
            className="btn-back-dashboard"
            onClick={() => navigate('/')}
          >
            <ArrowLeft size={16} />
            <span>Back to Dashboard</span>
          </button>

          <div>
            <div className="sidebar-group-title">INVENTORY MODULE</div>
            <ul className="nav-menu">
              {inventorySubNavItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path || location.pathname === item.altPath;
                return (
                  <li key={item.id}>
                    <Link
                      to={item.path}
                      className={`nav-item ${isActive ? 'active' : ''}`}
                    >
                      <Icon className="nav-icon" />
                      <span>{item.name}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      ) : isProjectModule ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <button 
            className="btn-back-dashboard"
            onClick={() => navigate('/')}
          >
            <ArrowLeft size={16} />
            <span>Back to Dashboard</span>
          </button>

          <div>
            <div className="sidebar-group-title">PROJECT TRACKING</div>
            <ul className="nav-menu">
              {projectSubNavItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path || location.pathname === item.altPath;
                return (
                  <li key={item.id}>
                    <Link
                      to={item.path}
                      className={`nav-item ${isActive ? 'active' : ''}`}
                    >
                      <Icon className="nav-icon" />
                      <span>{item.name}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      ) : isPurchaseModule ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <button 
            className="btn-back-dashboard"
            onClick={() => navigate('/')}
          >
            <ArrowLeft size={16} />
            <span>Back to Dashboard</span>
          </button>

          <div>
            <div className="sidebar-group-title">PURCHASE ORDERS</div>
            <ul className="nav-menu">
              {purchaseSubNavItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <li key={item.id}>
                    <Link
                      to={item.path}
                      className={`nav-item ${isActive ? 'active' : ''}`}
                    >
                      <Icon className="nav-icon" />
                      <span>{item.name}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      ) : isCrmModule ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <button 
            className="btn-back-dashboard"
            onClick={() => navigate('/')}
          >
            <ArrowLeft size={16} />
            <span>Back to Dashboard</span>
          </button>

          <div>
            <div className="sidebar-group-title">CRM & CLIENTS</div>
            <ul className="nav-menu">
              {crmSubNavItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <li key={item.id}>
                    <Link
                      to={item.path}
                      className={`nav-item ${isActive ? 'active' : ''}`}
                    >
                      <Icon className="nav-icon" />
                      <span>{item.name}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      ) : (
        <ul className="nav-menu">
          {mainNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <li key={item.id}>
                <Link
                  to={item.path}
                  className={`nav-item ${isActive ? 'active' : ''}`}
                >
                  <Icon className="nav-icon" />
                  <span>{item.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </aside>
  );
}
