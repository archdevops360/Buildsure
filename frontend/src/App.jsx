import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import WelcomeBanner from './components/WelcomeBanner';
import CoreModules from './components/CoreModules';
import ProjectAnalytics from './components/ProjectAnalytics';
import FinancialAnalytics from './components/FinancialAnalytics';

// HR Module Components
import HrDashboard from './components/hr/HrDashboard';
import HrAttendance from './components/hr/HrAttendance';
import HrLeaves from './components/hr/HrLeaves';
import HrPayroll from './components/hr/HrPayroll';
import HrSalarySlip from './components/hr/HrSalarySlip';
import HrAdvanceSalary from './components/hr/HrAdvanceSalary';
import HrOfferLetter from './components/hr/HrOfferLetter';
import HrDepartments from './components/hr/HrDepartments';
import AddEmployeePage from './components/hr/AddEmployeePage';
import EmployeeDetailView from './components/hr/EmployeeDetailView';

// Inventory Module Components
import InventoryDashboard from './components/inventory/InventoryDashboard';
import AddInventoryPage from './components/inventory/AddInventoryPage';
import InventoryTransfers from './components/inventory/InventoryTransfers';
import LowStockAlerts from './components/inventory/LowStockAlerts';

// Project Tracking Module Components
import ProjectDashboard from './components/projects/ProjectDashboard';
import AddProjectPage from './components/projects/AddProjectPage';
import ProjectMilestones from './components/projects/ProjectMilestones';
import ProjectSiteLogs from './components/projects/ProjectSiteLogs';
import ProjectDetailView from './components/projects/ProjectDetailView';

import ApplyLeavePage from './components/ApplyLeavePage';
import MyLeaveBalancePage from './components/MyLeaveBalancePage';
import LoginPage from './components/LoginPage';
import AdminLayout from './components/admin/AdminLayout';
import MyAttendance from './components/MyAttendance';
import MyProfile from './components/MyProfile';

export default function App() {
  const [user, setUser] = React.useState(null); // null = not logged in


  const handleLogin  = (u) => setUser(u);
  const handleLogout = () => setUser(null);

  // ── Employee Directory State (must be declared before any conditional return) ──
  // Employee Directory State
  const [employees, setEmployees] = useState([
    {
      id: 'EMP-001',
      name: 'Amit Deshmukh',
      dob: '1990-04-12',
      gender: 'Male',
      email: 'amit.deshmukh@buildsure.com',
      phone: '+91 98765 12345',
      altPhone: '+91 98765 99901',
      department: 'Engineering',
      designation: 'Site Engineer',
      salary: '₹95,000',
      password: 'BS360#A98m',
      bloodGroup: 'O+',
      address: 'Flat 302, Sai Heights, Kothrud, Pune',
      joinDate: 'Mar 2022',
      attendance: '96%',
      status: 'Full-time',
    },
    {
      id: 'EMP-002',
      name: 'Sneha Kulkarni',
      dob: '1993-09-25',
      gender: 'Female',
      email: 'sneha.kulkarni@buildsure.com',
      phone: '+91 87654 23456',
      altPhone: '+91 87654 99902',
      department: 'Accounts',
      designation: 'Sr. Accountant',
      salary: '₹75,000',
      password: 'BS360#Sn3h',
      bloodGroup: 'A+',
      address: 'Plot 18, Baner Road, Pune',
      joinDate: 'Jan 2021',
      attendance: '100%',
      status: 'Full-time',
    },
    {
      id: 'EMP-003',
      name: 'Rakesh Verma',
      dob: '1988-11-05',
      gender: 'Male',
      email: 'rakesh.verma@buildsure.com',
      phone: '+91 76543 34567',
      altPhone: '+91 76543 99903',
      department: 'Operations',
      designation: 'Project Manager',
      salary: '₹1,10,000',
      password: 'BS360#Rk8v',
      bloodGroup: 'B+',
      address: 'Flat 12B, Skylark Towers, Wakad, Pune',
      joinDate: 'Jun 2020',
      attendance: '88%',
      status: 'Full-time',
    },
    {
      id: 'EMP-004',
      name: 'Pooja Nair',
      dob: '1995-02-18',
      gender: 'Female',
      email: 'pooja.nair@buildsure.com',
      phone: '+91 65432 45678',
      altPhone: '+91 65432 99904',
      department: 'HR',
      designation: 'HR Executive',
      salary: '₹62,000',
      password: 'BS360#Pj4n',
      bloodGroup: 'AB+',
      address: 'B-405, Lotus Enclave, Viman Nagar, Pune',
      joinDate: 'Nov 2023',
      attendance: '92%',
      status: 'Full-time',
    },
    {
      id: 'EMP-005',
      name: 'Manoj Tiwari',
      dob: '1985-07-30',
      gender: 'Male',
      email: 'manoj.tiwari@buildsure.com',
      phone: '+91 54321 56789',
      altPhone: '+91 54321 99905',
      department: 'Engineering',
      designation: 'Foreman',
      salary: '₹45,000',
      password: 'BS360#Mn5t',
      bloodGroup: 'O-',
      address: 'Labor Colony Block 4, Hinjewadi, Pune',
      joinDate: 'Aug 2019',
      attendance: '0%',
      status: 'On Leave',
    },
    {
      id: 'EMP-006',
      name: 'Riya Sharma',
      dob: '1997-12-10',
      gender: 'Female',
      email: 'riya.sharma@buildsure.com',
      phone: '+91 43210 67890',
      altPhone: '+91 43210 99906',
      department: 'Design',
      designation: 'Interior Designer',
      salary: '₹55,000',
      password: 'BS360#Ry7s',
      bloodGroup: 'B-',
      address: 'Apartment 201, Green Acres, Aundh, Pune',
      joinDate: 'Jan 2026',
      attendance: '75%',
      status: 'Probation',
    },
  ]);

  // Construction Inventory State
  const [inventoryItems, setInventoryItems] = useState([
    {
      code: 'MAT-101',
      name: 'OPC 53 Grade Cement',
      category: 'Raw Materials',
      quantity: 1250,
      unit: 'Bags',
      unitPrice: 380,
      site: 'Central Depot Pune',
      reorderLevel: 200,
      supplier: 'Ultratech Cement Ltd',
      status: 'In Stock',
    },
    {
      code: 'MAT-102',
      name: 'TMT Steel Bars (12mm FE550)',
      category: 'Raw Materials',
      quantity: 45,
      unit: 'Tons',
      unitPrice: 62000,
      site: 'Skyline Tower Site',
      reorderLevel: 10,
      supplier: 'Tata Tiscon Steel',
      status: 'In Stock',
    },
    {
      code: 'MAT-103',
      name: 'Coarse River Sand',
      category: 'Raw Materials',
      quantity: 80,
      unit: 'Brass',
      unitPrice: 6500,
      site: 'Metro Bridge Site',
      reorderLevel: 100,
      supplier: 'Sahyadri Sand Mining Co.',
      status: 'Low Stock',
    },
    {
      code: 'MAT-104',
      name: 'Red Clay Bricks (Class 1)',
      category: 'Raw Materials',
      quantity: 25000,
      unit: 'Pieces',
      unitPrice: 9,
      site: 'Green Valley Site',
      reorderLevel: 5000,
      supplier: 'Maharashtra Brick Kilns',
      status: 'In Stock',
    },
    {
      code: 'EQUIP-201',
      name: 'Concrete Mixer Machine (10/7 Cu.ft)',
      category: 'Machinery & Tools',
      quantity: 4,
      unit: 'Units',
      unitPrice: 145000,
      site: 'Riverside Commercial Site',
      reorderLevel: 2,
      supplier: 'JCB India Ltd',
      status: 'In Stock',
    },
    {
      code: 'MAT-105',
      name: 'Vitrified Floor Tiles (600x600mm)',
      category: 'Finishing Goods',
      quantity: 180,
      unit: 'Boxes',
      unitPrice: 1250,
      site: 'Central Depot Pune',
      reorderLevel: 300,
      supplier: 'Kajaria Ceramics',
      status: 'Low Stock',
    },
    {
      code: 'MAT-106',
      name: 'Exterior Emulsion Paint (White)',
      category: 'Finishing Goods',
      quantity: 0,
      unit: 'Buckets',
      unitPrice: 4200,
      site: 'Skyline Tower Site',
      reorderLevel: 25,
      supplier: 'Asian Paints Ltd',
      status: 'Out of Stock',
    },
  ]);

  // Project Tracking State
  const [projects, setProjects] = useState([
    {
      id: 'PRJ-101',
      name: 'Skyline Tower Site',
      location: 'Baner High Street, Pune',
      manager: 'Amit Deshmukh',
      siteEngineer: 'Rakesh Verma',
      startDate: '2025-03-01',
      targetDate: '2026-08-30',
      budget: 45000000,
      spent: 32000000,
      progress: 78,
      status: 'On Schedule',
      description: '18-Story Premium Commercial & Office Tower with 2 Basement Parking levels.',
    },
    {
      id: 'PRJ-102',
      name: 'Metro Bridge Site',
      location: 'Phase 2 Flyover, Hinjewadi',
      manager: 'Rakesh Verma',
      siteEngineer: 'Manoj Tiwari',
      startDate: '2025-01-15',
      targetDate: '2026-04-15',
      budget: 85000000,
      spent: 68000000,
      progress: 84,
      status: 'On Schedule',
      description: 'Prestressed Concrete Flyover Viaduct and Metro Station Pillar Foundations.',
    },
    {
      id: 'PRJ-103',
      name: 'Green Valley Residential Site',
      location: 'Kharadi Annex, Pune',
      manager: 'Sneha Kulkarni',
      siteEngineer: 'Pooja Nair',
      startDate: '2025-06-10',
      targetDate: '2026-12-20',
      budget: 32000000,
      spent: 18000000,
      progress: 45,
      status: 'Delayed',
      description: 'Gated Township featuring 4 High-Rise Towers & Luxury Amenities.',
    },
    {
      id: 'PRJ-104',
      name: 'Riverside Commercial Site',
      location: 'Boat Club Road, Pune',
      manager: 'Amit Deshmukh',
      siteEngineer: 'Riya Sharma',
      startDate: '2025-08-01',
      targetDate: '2026-09-15',
      budget: 23000000,
      spent: 14000000,
      progress: 60,
      description: 'Boutique Shopping Mall and Food Court Commercial Complex.',
    },
  ]);

  // Daily Material Log State for Project Tracking
  const [dailyMaterialLogs, setDailyMaterialLogs] = useState([
    {
      id: 'DML-9001',
      projectId: 'PRJ-101',
      siteName: 'Skyline Tower Site',
      date: '2026-08-13',
      engineer: 'Amit Deshmukh',
      materialCode: 'MAT-101',
      materialName: 'OPC 53 Grade Cement',
      category: 'Raw Materials',
      unit: 'Bags',
      openingBalance: 1200,
      inwardReceived: 350,
      consumed: 300,
      wastage: 10,
      closingBalance: 1240,
      reorderLevel: 200,
      supplier: 'Ultratech Cement Ltd',
      futureRequirement: '500 Bags required for 5th slab pour next Tuesday',
      remarks: 'Cement inward received via Truck MH-12-AB-9921. Shuttering ready.'
    },
    {
      id: 'DML-9002',
      projectId: 'PRJ-101',
      siteName: 'Skyline Tower Site',
      date: '2026-08-14',
      engineer: 'Amit Deshmukh',
      materialCode: 'MAT-101',
      materialName: 'OPC 53 Grade Cement',
      category: 'Raw Materials',
      unit: 'Bags',
      openingBalance: 1240, // Carried over from yesterday's closing
      inwardReceived: 200,
      consumed: 190,
      wastage: 0,
      closingBalance: 1250,
      reorderLevel: 200,
      supplier: 'Ultratech Cement Ltd',
      futureRequirement: '600 Bags needed for 6th slab RCC casting',
      remarks: 'Poured 190 bags for column casting today.'
    },
    {
      id: 'DML-9003',
      projectId: 'PRJ-101',
      siteName: 'Skyline Tower Site',
      date: '2026-08-13',
      engineer: 'Amit Deshmukh',
      materialCode: 'MAT-102',
      materialName: 'TMT Steel Bars (12mm FE550)',
      category: 'Raw Materials',
      unit: 'Tons',
      openingBalance: 40,
      inwardReceived: 10,
      consumed: 5,
      wastage: 0,
      closingBalance: 45,
      reorderLevel: 10,
      supplier: 'Tata Tiscon Steel',
      futureRequirement: '15 Tons 12mm TMT required for beam reinforcement',
      remarks: 'Beam tying in progress.'
    },
    {
      id: 'DML-9004',
      projectId: 'PRJ-101',
      siteName: 'Skyline Tower Site',
      date: '2026-08-14',
      engineer: 'Amit Deshmukh',
      materialCode: 'MAT-102',
      materialName: 'TMT Steel Bars (12mm FE550)',
      category: 'Raw Materials',
      unit: 'Tons',
      openingBalance: 45, // Carried over from yesterday
      inwardReceived: 0,
      consumed: 8,
      wastage: 1,
      closingBalance: 36,
      reorderLevel: 10,
      supplier: 'Tata Tiscon Steel',
      futureRequirement: '20 Tons TMT steel required by 20th August',
      remarks: 'Steel bending completed for 6th floor.'
    },
    {
      id: 'DML-9005',
      projectId: 'PRJ-102',
      siteName: 'Metro Bridge Site',
      date: '2026-08-14',
      engineer: 'Rakesh Verma',
      materialCode: 'MAT-103',
      materialName: 'Coarse River Sand',
      category: 'Raw Materials',
      unit: 'Brass',
      openingBalance: 60,
      inwardReceived: 40,
      consumed: 20,
      wastage: 0,
      closingBalance: 80,
      reorderLevel: 100,
      supplier: 'Sahyadri Sand Mining Co.',
      futureRequirement: '120 Brass river sand needed for Pier 5 concrete mix',
      remarks: 'Low stock warning! Order placement recommended.'
    },
    {
      id: 'DML-9006',
      projectId: 'PRJ-103',
      siteName: 'Green Valley Residential Site',
      date: '2026-08-14',
      engineer: 'Sneha Kulkarni',
      materialCode: 'MAT-104',
      materialName: 'Red Clay Bricks (Class 1)',
      category: 'Raw Materials',
      unit: 'Pieces',
      openingBalance: 20000,
      inwardReceived: 8000,
      consumed: 3000,
      wastage: 500,
      closingBalance: 24500,
      reorderLevel: 5000,
      supplier: 'Maharashtra Brick Kilns',
      futureRequirement: '15,000 Bricks required for Block C internal masonry',
      remarks: 'Masonry work on Block B 3rd floor underway.'
    }
  ]);

  // Material Requisitions State for Admin Approval Workflow
  const [materialRequisitions, setMaterialRequisitions] = useState([
    {
      id: 'REQ-501',
      projectId: 'PRJ-101',
      siteName: 'Skyline Tower Site',
      materialName: 'OPC 53 Grade Cement',
      quantity: 500,
      unit: 'Bags',
      requestedBy: 'Amit Deshmukh (Site Incharge)',
      requestedDate: '2026-08-14',
      urgency: 'High (Required for 6th Slab Pour)',
      status: 'Pending Approval',
      notes: 'Current stock is 1,250 bags; 6th floor slab casting scheduled for next Tuesday requires 500 bags reserve.'
    },
    {
      id: 'REQ-502',
      projectId: 'PRJ-102',
      siteName: 'Metro Bridge Site',
      materialName: 'Coarse River Sand',
      quantity: 120,
      unit: 'Brass',
      requestedBy: 'Rakesh Verma (Site Incharge)',
      requestedDate: '2026-08-14',
      urgency: 'Critical (Stock below reorder level)',
      status: 'Pending Approval',
      notes: 'Pier 5 concrete mix preparation needs 120 Brass river sand urgently.'
    },
    {
      id: 'REQ-503',
      projectId: 'PRJ-103',
      siteName: 'Green Valley Residential Site',
      materialName: 'Red Clay Bricks (Class 1)',
      quantity: 10000,
      unit: 'Pieces',
      requestedBy: 'Sneha Kulkarni (Site Engineer)',
      requestedDate: '2026-08-13',
      urgency: 'Medium',
      status: 'Approved',
      notes: 'Approved by Head Admin for Block C internal masonry.'
    }
  ]);

  // Project Engineering Milestones State (Shared between Admin creation & Site Incharge completion)
  const [projectMilestones, setProjectMilestones] = useState([
    { id: 'MS-101', projectId: 'PRJ-101', title: 'Excavation & Footing Shoring', stage: 'Foundation', targetDate: '2025-05-30', status: 'Completed', createdBy: 'Admin' },
    { id: 'MS-102', projectId: 'PRJ-101', title: 'Basement RCC Foundations', stage: 'Substructure', targetDate: '2025-08-15', status: 'Completed', createdBy: 'Admin' },
    { id: 'MS-103', projectId: 'PRJ-101', title: 'Superstructure Slab (Floors 1-12)', stage: 'Superstructure', targetDate: '2025-12-20', status: 'Completed', createdBy: 'Admin' },
    { id: 'MS-104', projectId: 'PRJ-101', title: 'Brickwork & External Plastering', stage: 'Masonry', targetDate: '2026-03-31', status: 'In Progress', createdBy: 'Admin' },
    { id: 'MS-105', projectId: 'PRJ-101', title: 'MEP Electrical & Plumbing Installation', stage: 'Services', targetDate: '2026-06-15', status: 'Pending', createdBy: 'Admin' },
    { id: 'MS-106', projectId: 'PRJ-101', title: 'Exterior Glass Façade & Handover', stage: 'Finishing', targetDate: '2026-08-31', status: 'Pending', createdBy: 'Admin' },
    { id: 'MS-201', projectId: 'PRJ-102', title: 'Piling & Pier Cap Casting', stage: 'Foundation', targetDate: '2025-10-15', status: 'Completed', createdBy: 'Admin' },
    { id: 'MS-202', projectId: 'PRJ-102', title: 'Prestressed Girder Erection', stage: 'Superstructure', targetDate: '2026-04-30', status: 'In Progress', createdBy: 'Admin' },
  ]);

  const handleAddEmployee = (newEmp) => {
    setEmployees((prev) => [newEmp, ...prev]);
  };

  const handleAddInventoryItem = (newItem) => {
    setInventoryItems((prev) => [newItem, ...prev]);
  };

  const handleAddProject = (newProj) => {
    setProjects((prev) => [newProj, ...prev]);
  };

  const handleAddDailyMaterialLog = (newLog) => {
    setDailyMaterialLogs((prev) => [newLog, ...prev]);
  };

  const handleApproveRequisition = (reqId) => {
    setMaterialRequisitions((prev) =>
      prev.map((r) => (r.id === reqId ? { ...r, status: 'Approved' } : r))
    );
  };

  const handleRejectRequisition = (reqId) => {
    setMaterialRequisitions((prev) =>
      prev.map((r) => (r.id === reqId ? { ...r, status: 'Rejected' } : r))
    );
  };

  const handleAddRequisition = (newReq) => {
    setMaterialRequisitions((prev) => [newReq, ...prev]);
  };

  const handleAddMilestone = (newMs) => {
    setProjectMilestones((prev) => [...prev, newMs]);
  };

  const handleToggleMilestone = (msId) => {
    setProjectMilestones((prev) =>
      prev.map((ms) =>
        ms.id === msId
          ? { ...ms, status: ms.status === 'Completed' ? 'In Progress' : 'Completed' }
          : ms
      )
    );
  };

  // ── Not logged in → show Login ──
  if (!user) return <LoginPage onLogin={handleLogin} />;

  // ── Admin → show Admin Panel ──
  if (user.role === 'admin') return <AdminLayout user={user} onLogout={handleLogout} />;

  // ── Employee → show normal ERP dashboard ──
  return (
    <div className="app-container">
      <Sidebar />

      <div className="main-wrapper">
        <Header onLogout={handleLogout} />

        <main className="dashboard-content">
          <Routes>
            {/* Main Construction ERP Dashboard */}
            <Route
              path="/"
              element={
                <>
                  <WelcomeBanner />
                  <CoreModules />
                </>
              }
            />


            {/* Standalone Dashboard Routes */}
            <Route path="/my-attendance" element={<MyAttendance />} />
            <Route path="/apply-leave"   element={<ApplyLeavePage />} />
            <Route path="/leave-balance" element={<MyLeaveBalancePage />} />
            <Route path="/my-profile"    element={<MyProfile />} />

            {/* HR Module Routes */}
            <Route path="/hr" element={<HrDashboard employees={employees} />} />
            <Route path="/hr/directory" element={<HrDashboard employees={employees} />} />
            <Route path="/hr/add-employee" element={<AddEmployeePage onAddEmployee={handleAddEmployee} />} />
            <Route path="/hr/employee/:id" element={<EmployeeDetailView employees={employees} />} />
            <Route path="/hr/attendance" element={<HrAttendance />} />
            <Route path="/hr/leaves" element={<HrLeaves />} />
            <Route path="/hr/payroll" element={<HrPayroll />} />
            <Route path="/hr/salary-slip" element={<HrSalarySlip employees={employees} />} />
            <Route path="/hr/advance-salary" element={<HrAdvanceSalary employees={employees} />} />
            <Route path="/hr/offer-letter" element={<HrOfferLetter />} />
            <Route path="/hr/departments" element={<HrDepartments />} />

            {/* Inventory Module Routes */}
            <Route
              path="/inventory"
              element={
                <InventoryDashboard
                  items={inventoryItems}
                  setItems={setInventoryItems}
                />
              }
            />
            <Route
              path="/inventory/stock"
              element={
                <InventoryDashboard
                  items={inventoryItems}
                  setItems={setInventoryItems}
                />
              }
            />
            <Route
              path="/inventory/add-item"
              element={
                <AddInventoryPage
                  onAddItem={handleAddInventoryItem}
                />
              }
            />
            <Route
              path="/inventory/transfers"
              element={
                <InventoryTransfers
                  items={inventoryItems}
                />
              }
            />
            <Route
              path="/inventory/low-stock"
              element={
                <LowStockAlerts
                  items={inventoryItems}
                />
              }
            />

            {/* Project Tracking Module Routes */}
            <Route
              path="/projects"
              element={
                <ProjectDashboard
                  user={user}
                  projects={projects}
                  setProjects={setProjects}
                  dailyMaterialLogs={dailyMaterialLogs}
                  materialRequisitions={materialRequisitions}
                  onApproveRequisition={handleApproveRequisition}
                  onRejectRequisition={handleRejectRequisition}
                />
              }
            />
            <Route
              path="/projects/directory"
              element={
                <ProjectDashboard
                  user={user}
                  projects={projects}
                  setProjects={setProjects}
                  dailyMaterialLogs={dailyMaterialLogs}
                  materialRequisitions={materialRequisitions}
                  onApproveRequisition={handleApproveRequisition}
                  onRejectRequisition={handleRejectRequisition}
                />
              }
            />
            <Route
              path="/projects/add-project"
              element={
                <AddProjectPage
                  onAddProject={handleAddProject}
                />
              }
            />
            <Route
              path="/projects/milestones"
              element={
                <ProjectMilestones
                  projects={projects}
                  projectMilestones={projectMilestones}
                  onAddMilestone={handleAddMilestone}
                  onToggleMilestone={handleToggleMilestone}
                  user={user}
                />
              }
            />
            <Route
              path="/projects/site-logs"
              element={
                <ProjectSiteLogs 
                  user={user}
                  dailyMaterialLogs={dailyMaterialLogs}
                  onAddDailyMaterialLog={handleAddDailyMaterialLog}
                  inventoryItems={inventoryItems}
                  projects={projects}
                />
              }
            />
            <Route
              path="/projects/:id"
              element={
                <ProjectDetailView
                  user={user}
                  projects={projects}
                  dailyMaterialLogs={dailyMaterialLogs}
                  onAddDailyMaterialLog={handleAddDailyMaterialLog}
                  inventoryItems={inventoryItems}
                  materialRequisitions={materialRequisitions}
                  onAddRequisition={handleAddRequisition}
                  projectMilestones={projectMilestones}
                  onAddMilestone={handleAddMilestone}
                  onToggleMilestone={handleToggleMilestone}
                />
              }
            />
          </Routes>
        </main>
      </div>
    </div>
  );
}
