import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  MapPin, 
  Calendar, 
  Users, 
  DollarSign, 
  CheckCircle2, 
  HardHat, 
  Package, 
  Truck, 
  Building2,
  Phone,
  Layers,
  Plus,
  ArrowRightLeft,
  AlertTriangle,
  FileSpreadsheet,
  PlusCircle,
  X,
  Camera,
  Image as ImageIcon,
  Send,
  Eye
} from 'lucide-react';

export default function ProjectDetailView({ 
  user = { role: 'employee', name: 'Amit Deshmukh' },
  projects = [], 
  dailyMaterialLogs = [], 
  onAddDailyMaterialLog, 
  inventoryItems = [],
  materialRequisitions = [],
  onAddRequisition,
  projectMilestones = [],
  onAddMilestone,
  onToggleMilestone
}) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('daily-materials'); // 'daily-materials' | 'resources' | 'milestones'
  const [showMaterialModal, setShowMaterialModal] = useState(false);
  const [showMilestoneModal, setShowMilestoneModal] = useState(false);
  const [previewPhoto, setPreviewPhoto] = useState(null);

  const isSiteIncharge = user?.role === 'employee';

  const project = projects.find(p => p.id === id) || projects[0] || {
    id: 'PRJ-101',
    name: 'Skyline Tower Site',
    location: 'Baner High Street, Pune',
    manager: 'Amit Deshmukh',
    contractValue: 45000000,
    claimedAmount: 32000000,
    progress: 78,
    materialHealth: 'Healthy',
    operationalStatus: 'Active On-Site',
    note: 'Basement RCC slab complete. Glass glazing starts next week.',
  };

  // Filter logs for this specific project
  const projectLogs = dailyMaterialLogs.filter(
    (log) => log.projectId === project.id || log.siteName === project.name
  );

  // Filter milestones for this specific project
  const currentMilestones = projectMilestones.filter(
    (ms) => ms.projectId === project.id
  ).length > 0 ? projectMilestones.filter((ms) => ms.projectId === project.id) : [
    { id: 'MS-101', projectId: project.id, title: 'Excavation & Footing Shoring', stage: 'Foundation', targetDate: '2025-05-30', status: 'Completed' },
    { id: 'MS-102', projectId: project.id, title: 'Basement RCC Foundations', stage: 'Substructure', targetDate: '2025-08-15', status: 'Completed' },
    { id: 'MS-103', projectId: project.id, title: 'Superstructure Slab (Floors 1-12)', stage: 'Superstructure', targetDate: '2025-12-20', status: 'Completed' },
    { id: 'MS-104', projectId: project.id, title: 'Brickwork & External Plastering', stage: 'Masonry', targetDate: '2026-03-31', status: 'In Progress' },
    { id: 'MS-105', projectId: project.id, title: 'MEP Electrical & Plumbing Installation', stage: 'Services', targetDate: '2026-06-15', status: 'Pending' },
  ];

  // Available catalog of materials for dropdown selection
  const defaultMaterialCatalog = [
    { code: 'MAT-101', name: 'OPC 53 Grade Cement', category: 'Raw Materials', unit: 'Bags', reorderLevel: 200, supplier: 'Ultratech Cement Ltd' },
    { code: 'MAT-102', name: 'TMT Steel Bars (12mm FE550)', category: 'Raw Materials', unit: 'Tons', reorderLevel: 10, supplier: 'Tata Tiscon Steel' },
    { code: 'MAT-103', name: 'Coarse River Sand', category: 'Raw Materials', unit: 'Brass', reorderLevel: 100, supplier: 'Sahyadri Sand Mining Co.' },
    { code: 'MAT-104', name: 'Red Clay Bricks (Class 1)', category: 'Raw Materials', unit: 'Pieces', reorderLevel: 5000, supplier: 'Maharashtra Brick Kilns' },
    { code: 'MAT-105', name: 'Vitrified Floor Tiles (600x600)', category: 'Finishing Goods', unit: 'Boxes', reorderLevel: 300, supplier: 'Kajaria Ceramics' },
    { code: 'MAT-106', name: 'Exterior Emulsion Paint (White)', category: 'Finishing Goods', unit: 'Buckets', reorderLevel: 25, supplier: 'Asian Paints Ltd' },
  ];

  // Modal State for Site Incharge Daily Entry
  const [selectedMatCode, setSelectedMatCode] = useState('MAT-101');
  const [inward, setInward] = useState('0');
  const [consumed, setConsumed] = useState('0');
  const [wastage, setWastage] = useState('0');
  const [futureReq, setFutureReq] = useState('');
  const [remarks, setRemarks] = useState('');
  const [customOpening, setCustomOpening] = useState('');
  const [photoProof, setPhotoProof] = useState(null);
  const [photoName, setPhotoName] = useState('');

  // New Milestone Form State (for Admin)
  const [newMsTitle, setNewMsTitle] = useState('');
  const [newMsStage, setNewMsStage] = useState('Superstructure');
  const [newMsDate, setNewMsDate] = useState('2026-09-30');

  // Handle Photo Proof Upload
  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPhotoName(file.name);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoProof(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Helper: Find the most recent closing balance for a material to auto-fill opening balance!
  const getAutoOpeningBalance = (matCode) => {
    const previousEntries = projectLogs.filter(
      (log) => log.materialCode === matCode || log.materialName === defaultMaterialCatalog.find(m => m.code === matCode)?.name
    );
    if (previousEntries.length > 0) {
      // Sort by date or id descending
      return previousEntries[0].closingBalance;
    }
    // Default initial stock if first entry
    const invItem = inventoryItems.find((i) => i.code === matCode);
    return invItem ? invItem.quantity : 1000;
  };

  const currentSelectedMat = defaultMaterialCatalog.find((m) => m.code === selectedMatCode) || defaultMaterialCatalog[0];
  const autoOpening = customOpening !== '' ? Number(customOpening) : getAutoOpeningBalance(selectedMatCode);
  const calculatedClosing = autoOpening + Number(inward || 0) - Number(consumed || 0) - Number(wastage || 0);

  const handleMaterialModalSubmit = (e) => {
    e.preventDefault();

    const newLog = {
      id: `DML-${Math.floor(9000 + Math.random() * 1000)}`,
      projectId: project.id,
      siteName: project.name,
      date: new Date().toISOString().split('T')[0],
      engineer: project.manager || user.name || 'Amit Deshmukh',
      materialCode: currentSelectedMat.code,
      materialName: currentSelectedMat.name,
      category: currentSelectedMat.category,
      unit: currentSelectedMat.unit,
      openingBalance: autoOpening,
      inwardReceived: Number(inward || 0),
      consumed: Number(consumed || 0),
      wastage: Number(wastage || 0),
      closingBalance: calculatedClosing,
      reorderLevel: currentSelectedMat.reorderLevel,
      supplier: currentSelectedMat.supplier,
      futureRequirement: futureReq || 'No immediate order forecasted',
      remarks: remarks || 'Daily site material entry completed with photo proof.',
      photoProof: photoProof || null
    };

    if (onAddDailyMaterialLog) {
      onAddDailyMaterialLog(newLog);
    }

    // Auto-generate Material Requisition for Admin Approval if site incharge entered future requirement
    if (futureReq && onAddRequisition) {
      const newReq = {
        id: `REQ-${Math.floor(500 + Math.random() * 500)}`,
        projectId: project.id,
        siteName: project.name,
        materialName: currentSelectedMat.name,
        quantity: 500,
        unit: currentSelectedMat.unit,
        requestedBy: `${project.manager || user.name} (Site Incharge)`,
        requestedDate: new Date().toISOString().split('T')[0],
        urgency: calculatedClosing < currentSelectedMat.reorderLevel ? 'High (Low Stock Alert)' : 'Standard Requirement',
        status: 'Pending Approval',
        notes: futureReq
      };
      onAddRequisition(newReq);
    }

    setShowMaterialModal(false);
    setInward('0');
    setConsumed('0');
    setWastage('0');
    setFutureReq('');
    setRemarks('');
    setCustomOpening('');
    setPhotoProof(null);
    setPhotoName('');
  };

  const handleAdminMilestoneSubmit = (e) => {
    e.preventDefault();
    if (!newMsTitle) return;

    const newMs = {
      id: `MS-${Math.floor(300 + Math.random() * 700)}`,
      projectId: project.id,
      title: newMsTitle,
      stage: newMsStage,
      targetDate: newMsDate,
      status: 'Pending',
      createdBy: 'Admin'
    };

    if (onAddMilestone) {
      onAddMilestone(newMs);
    }

    setShowMilestoneModal(false);
    setNewMsTitle('');
  };

  // Allocated Resources Mock fallback
  const allocatedMaterials = project.allocatedMaterials || [
    { code: 'MAT-101', name: 'OPC 53 Grade Cement', category: 'Raw Materials', allocated: '1,500 Bags', consumed: '1,200 Bags', remaining: '300 Bags', status: 'Adequate' },
    { code: 'MAT-102', name: 'TMT Steel Bars (12mm FE550)', category: 'Raw Materials', allocated: '50 Tons', consumed: '45 Tons', remaining: '5 Tons', status: 'Slight Deficit' },
    { code: 'MAT-104', name: 'Red Clay Bricks (Class 1)', category: 'Raw Materials', allocated: '30,000 Pcs', consumed: '25,000 Pcs', remaining: '5,000 Pcs', status: 'Adequate' },
    { code: 'MAT-105', name: 'Vitrified Floor Tiles (600x600)', category: 'Finishing', allocated: '500 Boxes', consumed: '180 Boxes', remaining: '320 Boxes', status: 'Adequate' },
  ];

  const allocatedHumanResources = project.allocatedHumanResources || [
    { empId: 'EMP-001', name: 'Amit Deshmukh', role: 'Project Manager / Lead Engineer', phone: '+91 98765 12345', shift: 'Day Shift (8 AM - 5 PM)', status: 'Active On-Site' },
    { empId: 'EMP-003', name: 'Rakesh Verma', role: 'Structural Site Engineer', phone: '+91 76543 34567', shift: 'Day Shift (8 AM - 5 PM)', status: 'Active On-Site' },
    { empId: 'EMP-005', name: 'Manoj Tiwari', role: 'Onsite Construction Foreman', phone: '+91 54321 56789', shift: 'Full Day (8 AM - 6 PM)', status: 'Active On-Site' },
    { empId: 'WRK-201', name: 'Ramesh Labor Team (48 Workers)', role: 'Masonry & RCC Shuttering Crew', phone: '+91 91234 56789', shift: 'Day Shift', status: 'Active On-Site' },
  ];

  const allocatedMachinery = project.allocatedMachinery || [
    { code: 'MCH-01', name: 'Tower Crane 50m Boom', type: 'Heavy Lifting Crane', operator: 'Suresh Kumar', hours: '450 Hrs Logged', status: 'Operational' },
    { code: 'MCH-04', name: 'Concrete Batching Plant & Mixer', type: 'Concrete Mixing', operator: 'Deepak Patil', hours: '280 Hrs Logged', status: 'Operational' },
    { code: 'MCH-07', name: 'JCB Earth Excavator (3DX)', type: 'Earth Moving', operator: 'Vikram Singh', hours: '190 Hrs Logged', status: 'Standby / Service' },
  ];

  const milestones = [
    { title: 'Excavation & Footing Shoring', status: 'Completed', date: 'May 2025' },
    { title: 'Basement RCC Foundations', status: 'Completed', date: 'Aug 2025' },
    { title: 'Superstructure Slab (Floors 1-12)', status: 'Completed', date: 'Dec 2025' },
    { title: 'Brickwork & External Plaster', status: 'In Progress', date: 'Mar 2026' },
    { title: 'MEP Electrical & Plumbing Installation', status: 'Pending', date: 'Jun 2026' },
    { title: 'Exterior Glass Façade & Handover', status: 'Pending', date: 'Aug 2026' },
  ];

  return (
    <div className="hr-content-wrapper">
      {/* Breadcrumb & Navigation */}
      <div className="hr-header-bar">
        <div className="breadcrumb-group">
          <span className="breadcrumb-muted">Project Tracking</span>
          <span className="breadcrumb-sep">/</span>
          <span className="breadcrumb-muted" style={{ cursor: 'pointer' }} onClick={() => navigate('/projects')}>Projects Directory</span>
          <span className="breadcrumb-sep">/</span>
          <span className="breadcrumb-active">{project.name}</span>
        </div>

        <button className="btn-secondary" onClick={() => navigate('/projects')}>
          <ArrowLeft size={16} />
          <span>Back to Projects</span>
        </button>
      </div>

      {/* Project Banner Header */}
      <div className="directory-container" style={{ padding: '28px', background: 'linear-gradient(135deg, #00A389, #0284C7)', color: '#FFF', gap: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <span style={{ fontSize: '11px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1px', opacity: 0.9 }}>360° PROJECT MATERIAL & RESOURCE TRACKING</span>
            <h1 style={{ fontSize: '26px', fontWeight: '900', margin: '4px 0 6px 0' }}>{project.name}</h1>
            <p style={{ fontSize: '13px', margin: 0, opacity: 0.95, fontWeight: '500' }}>
              Site ID: {project.id} • Location: {project.location} • Site Incharge: {project.manager}
            </p>
          </div>
          
          <div style={{ display: 'flex', gap: '8px' }}>
            <span className="status-pill" style={{ backgroundColor: 'rgba(255,255,255,0.2)', color: '#FFF', fontSize: '12px', fontWeight: '800', padding: '6px 14px', borderRadius: '10px' }}>
              Material: {project.materialHealth || 'Healthy'}
            </span>
            <span className="status-pill" style={{ backgroundColor: 'rgba(255,255,255,0.25)', color: '#FFF', fontSize: '12px', fontWeight: '800', padding: '6px 14px', borderRadius: '10px' }}>
              Status: {project.operationalStatus || project.status || 'Active On-Site'}
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', fontWeight: '800' }}>
            <span>Project Completion Rate</span>
            <span>{project.progress}%</span>
          </div>
          <div style={{ height: '10px', width: '100%', backgroundColor: 'rgba(255,255,255,0.25)', borderRadius: '999px', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${project.progress}%`, backgroundColor: '#FFFFFF', borderRadius: '999px' }}></div>
          </div>
        </div>
      </div>

      {/* SECTION 1: DAILY MATERIAL REGISTER & CARRY-OVER BALANCE LOG */}
      {(activeTab === 'daily-materials' || !activeTab) && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Header & Quick Action */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <h2 style={{ fontSize: '18px', fontWeight: '800', color: '#0F172A', margin: 0 }}>
                Daily Site Material Tracking & Closing Balance Register
              </h2>
              <p style={{ fontSize: '12px', color: '#64748B', margin: '2px 0 0 0', fontWeight: '500' }}>
                Site Incharge logs daily opening balance, inward received, consumption, closing balance (automatically carried over as next day's opening), and future demand forecast.
              </p>
            </div>

            <button 
              className="btn-primary" 
              onClick={() => setShowMaterialModal(true)}
              style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
            >
              <PlusCircle size={18} />
              <span>Log Today's Material Entry</span>
            </button>
          </div>

          {/* Daily Material Table */}
          <div className="directory-container">
            <div className="directory-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '34px', height: '34px', borderRadius: '10px', backgroundColor: '#E6F7F3', color: '#00A389', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Package size={20} />
                </div>
                <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '800' }}>Site Material Movement & Carry-Over Register</h3>
              </div>
              <span style={{ fontSize: '12px', color: '#64748B', fontWeight: '600' }}>
                Total Logs Recorded: {projectLogs.length}
              </span>
            </div>

            <div className="table-responsive">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>DATE</th>
                    <th>MATERIAL NAME</th>
                    <th>OPENING BAL (A)</th>
                    <th>INWARD (B)</th>
                    <th>CONSUMED (C)</th>
                    <th>WASTAGE (D)</th>
                    <th>CLOSING BAL (A+B-C-D)</th>
                    <th>FUTURE MATERIAL DEMAND</th>
                    <th>PHOTO PROOF</th>
                    <th>SITE INCHARGE / REMARKS</th>
                  </tr>
                </thead>
                <tbody>
                  {projectLogs.map((log) => {
                    const isLowStock = log.closingBalance < log.reorderLevel;
                    return (
                      <tr key={log.id}>
                        <td style={{ fontWeight: '700', color: '#334155' }}>
                          {log.date}
                          <span style={{ display: 'block', fontSize: '10px', color: '#94A3B8' }}>{log.id}</span>
                        </td>
                        <td className="emp-name-cell">
                          {log.materialName}
                          <span style={{ display: 'block', fontSize: '11px', color: '#64748B', fontWeight: '500' }}>
                            Code: {log.materialCode} • Unit: {log.unit}
                          </span>
                        </td>
                        {/* OPENING BALANCE (Previous Closing) */}
                        <td className="emp-id-cell" style={{ backgroundColor: '#F8FAFC' }}>
                          {log.openingBalance.toLocaleString()} {log.unit}
                        </td>
                        {/* INWARD RECEIVED */}
                        <td style={{ color: '#059669', fontWeight: '800' }}>
                          +{log.inwardReceived.toLocaleString()} {log.unit}
                        </td>
                        {/* CONSUMED */}
                        <td style={{ color: '#D97706', fontWeight: '700' }}>
                          -{log.consumed.toLocaleString()} {log.unit}
                        </td>
                        {/* WASTAGE */}
                        <td style={{ color: '#DC2626', fontWeight: '600' }}>
                          {log.wastage > 0 ? `-${log.wastage} ${log.unit}` : '0'}
                        </td>
                        {/* CLOSING BALANCE (Carried over to tomorrow's opening!) */}
                        <td>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                            <span style={{ fontSize: '14px', fontWeight: '900', color: isLowStock ? '#DC2626' : '#0F172A' }}>
                              {log.closingBalance.toLocaleString()} {log.unit}
                            </span>
                            {isLowStock ? (
                              <span style={{ fontSize: '10px', color: '#DC2626', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '3px' }}>
                                <AlertTriangle size={10} /> Low Stock Alert!
                              </span>
                            ) : (
                              <span style={{ fontSize: '10px', color: '#059669', fontWeight: '600' }}>
                                Next Day Opening
                              </span>
                            )}
                          </div>
                        </td>
                        {/* FUTURE REQUIREMENT */}
                        <td style={{ maxWidth: '200px' }}>
                          <div style={{ padding: '6px 10px', backgroundColor: '#EFF6FF', borderRadius: '8px', border: '1px solid #BFDBFE', fontSize: '12px', fontWeight: '600', color: '#1E40AF' }}>
                            {log.futureRequirement || 'No forecast entered'}
                          </div>
                        </td>
                        {/* PHOTO PROOF */}
                        <td>
                          {log.photoProof ? (
                            <button
                              onClick={() => setPreviewPhoto(log.photoProof)}
                              style={{ border: 'none', background: 'none', cursor: 'pointer', padding: 0 }}
                              title="Click to view photo proof"
                            >
                              <img src={log.photoProof} alt="Proof" style={{ width: '42px', height: '42px', objectFit: 'cover', borderRadius: '8px', border: '2px solid #00A389' }} />
                            </button>
                          ) : (
                            <span style={{ fontSize: '11px', color: '#94A3B8', fontStyle: 'italic' }}>No photo</span>
                          )}
                        </td>
                        {/* REMARKS */}
                        <td className="text-muted" style={{ fontSize: '12px', maxWidth: '200px' }}>
                          <span style={{ fontWeight: '700', color: '#334155', display: 'block' }}>{log.engineer}</span>
                          {log.remarks}
                        </td>
                      </tr>
                    );
                  })}

                  {projectLogs.length === 0 && (
                    <tr>
                      <td colSpan="9" style={{ textAlign: 'center', padding: '32px', color: '#94A3B8', fontWeight: '600' }}>
                        No daily material logs recorded for this site yet. Click "Log Today's Material Entry" above to add the first entry.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: ALLOCATED RESOURCES VIEW */}
      {activeTab === 'resources' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Section 1: Allocated Materials */}
          <div className="directory-container">
            <div className="directory-header" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '8px', backgroundColor: '#E6F7F3', color: '#00A389', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Package size={18} />
              </div>
              <h2 style={{ margin: 0, fontSize: '16px' }}>1. Allocated Materials</h2>
            </div>

            <div className="table-responsive">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>ITEM CODE</th>
                    <th>MATERIAL NAME</th>
                    <th>CATEGORY</th>
                    <th>ALLOCATED QTY</th>
                    <th>CONSUMED QTY</th>
                    <th>IN-STORE REMAINING</th>
                    <th>STATUS</th>
                  </tr>
                </thead>
                <tbody>
                  {allocatedMaterials.map((mat) => (
                    <tr key={mat.code}>
                      <td className="emp-id-cell">{mat.code}</td>
                      <td className="emp-name-cell">{mat.name}</td>
                      <td><span className="status-pill status-probation">{mat.category}</span></td>
                      <td className="emp-id-cell">{mat.allocated}</td>
                      <td style={{ color: '#00A389', fontWeight: '700' }}>{mat.consumed}</td>
                      <td className="emp-id-cell">{mat.remaining}</td>
                      <td>
                        <span className={`status-pill ${mat.status === 'Adequate' ? 'status-active' : 'status-leave'}`}>
                          {mat.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Section 2: Allocated Human Resources */}
          <div className="directory-container">
            <div className="directory-header" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '8px', backgroundColor: '#E0E7FF', color: '#4F46E5', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Users size={18} />
              </div>
              <h2 style={{ margin: 0, fontSize: '16px' }}>2. Allocated Human Resources & Onsite Staff</h2>
            </div>

            <div className="table-responsive">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>EMP / TEAM ID</th>
                    <th>STAFF / CREW NAME</th>
                    <th>ASSIGNED ROLE / DESIGNATION</th>
                    <th>CONTACT PHONE</th>
                    <th>ONSITE SHIFT</th>
                    <th>STATUS</th>
                  </tr>
                </thead>
                <tbody>
                  {allocatedHumanResources.map((hr) => (
                    <tr key={hr.empId}>
                      <td className="emp-id-cell">{hr.empId}</td>
                      <td className="emp-name-cell">{hr.name}</td>
                      <td style={{ fontWeight: '600', color: '#0F172A' }}>{hr.role}</td>
                      <td className="text-muted">{hr.phone}</td>
                      <td className="text-muted">{hr.shift}</td>
                      <td><span className="status-pill status-active">{hr.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Section 3: Allocated Heavy Machinery */}
          <div className="directory-container">
            <div className="directory-header" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '8px', backgroundColor: '#FEF3C7', color: '#D97706', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Truck size={18} />
              </div>
              <h2 style={{ margin: 0, fontSize: '16px' }}>3. Allocated Heavy Machinery & Site Equipment</h2>
            </div>

            <div className="table-responsive">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>EQUIPMENT CODE</th>
                    <th>MACHINERY NAME</th>
                    <th>EQUIPMENT TYPE</th>
                    <th>DESIGNATED OPERATOR</th>
                    <th>HOURS / LOG</th>
                    <th>OPERATIONAL STATUS</th>
                  </tr>
                </thead>
                <tbody>
                  {allocatedMachinery.map((mch) => (
                    <tr key={mch.code}>
                      <td className="emp-id-cell">{mch.code}</td>
                      <td className="emp-name-cell">{mch.name}</td>
                      <td><span className="status-pill status-probation">{mch.type}</span></td>
                      <td>{mch.operator}</td>
                      <td className="text-muted">{mch.hours}</td>
                      <td>
                        <span className={`status-pill ${mch.status === 'Operational' ? 'status-active' : 'status-probation'}`}>
                          {mch.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: MILESTONES VIEW */}
      {activeTab === 'milestones' && (
        <div className="directory-container">
          <div className="directory-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h2 style={{ margin: 0, fontSize: '16px' }}>Engineering & Construction Milestones Checklist</h2>
              <span style={{ fontSize: '12px', color: '#64748B', fontWeight: '500' }}>
                {isSiteIncharge ? 'Mark milestones as Completed as work finishes on site' : 'Admin milestone tracking and target dates'}
              </span>
            </div>

            {!isSiteIncharge && (
              <button 
                className="btn-primary" 
                onClick={() => setShowMilestoneModal(true)}
                style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
              >
                <Plus size={16} />
                <span>+ Add New Milestone</span>
              </button>
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', padding: '8px 0' }}>
            {currentMilestones.map((ms) => (
              <div 
                key={ms.id} 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justify: 'space-between', 
                  padding: '14px 18px', 
                  borderRadius: '12px', 
                  border: ms.status === 'Completed' ? '1px solid #BBF7D0' : '1px solid #E2E8F0', 
                  backgroundColor: ms.status === 'Completed' ? '#F0FDF4' : '#F8FAFC' 
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <CheckCircle2 
                    size={22} 
                    style={{ color: ms.status === 'Completed' ? '#16A34A' : ms.status === 'In Progress' ? '#00A389' : '#CBD5E1' }} 
                  />
                  <div>
                    <span style={{ fontSize: '14px', fontWeight: '800', color: '#0F172A', display: 'block' }}>
                      {ms.title}
                    </span>
                    <span style={{ fontSize: '11px', color: '#64748B', fontWeight: '600' }}>
                      Stage: {ms.stage || 'Construction'} • Target Date: {ms.targetDate || ms.date}
                    </span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span className={`status-pill ${
                    ms.status === 'Completed' ? 'status-active' :
                    ms.status === 'In Progress' ? 'status-probation' : 'status-leave'
                  }`}>
                    {ms.status}
                  </span>

                  {onToggleMilestone && (
                    <button
                      onClick={() => onToggleMilestone(ms.id)}
                      style={{
                        padding: '6px 14px',
                        borderRadius: '8px',
                        backgroundColor: ms.status === 'Completed' ? '#F1F5F9' : '#16A34A',
                        color: ms.status === 'Completed' ? '#475569' : '#FFFFFF',
                        border: 'none',
                        fontSize: '12px',
                        fontWeight: '700',
                        cursor: 'pointer'
                      }}
                    >
                      {ms.status === 'Completed' ? 'Reopen' : 'Mark Completed'}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MODAL: SITE INCHARGE DAILY MATERIAL LOG ENTRY WITH PHOTO PROOF */}
      {showMaterialModal && (
        <div className="modal-overlay">
          <form onSubmit={handleMaterialModalSubmit} className="modal-container" style={{ maxWidth: '580px' }}>
            <div className="modal-header">
              <div className="modal-title-group">
                <div className="modal-icon-box" style={{ background: '#E6F7F3', color: '#00A389' }}>
                  <Package size={20} />
                </div>
                <div>
                  <h3 style={{ fontSize: '17px', fontWeight: '800', color: '#0F172A', margin: 0 }}>
                    Log Daily Construction Material Entry
                  </h3>
                  <span style={{ fontSize: '11px', color: '#64748B', fontWeight: '600' }}>
                    Site: {project.name} • Today's Date: {new Date().toISOString().split('T')[0]}
                  </span>
                </div>
              </div>
              <button type="button" className="modal-close-btn" onClick={() => setShowMaterialModal(false)}>
                <X size={18} />
              </button>
            </div>

            {/* Select Material */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>
                Select Material Item *
              </label>
              <select 
                value={selectedMatCode}
                onChange={(e) => {
                  setSelectedMatCode(e.target.value);
                  setCustomOpening('');
                }}
                style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '700' }}
              >
                {defaultMaterialCatalog.map((m) => (
                  <option key={m.code} value={m.code}>
                    {m.code} - {m.name} ({m.unit})
                  </option>
                ))}
              </select>
            </div>

            {/* Auto Opening Balance & Carry-Over Banner */}
            <div style={{ background: '#F0FDF4', border: '1px solid #BBF7D0', padding: '12px 16px', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <span style={{ fontSize: '11px', fontWeight: '800', color: '#166534', textTransform: 'uppercase', display: 'block' }}>
                  AUTOMATIC CARRY-OVER OPENING BALANCE
                </span>
                <span style={{ fontSize: '13px', fontWeight: '600', color: '#15803D' }}>
                  Previous Day Closing = Today's Opening Balance
                </span>
              </div>
              <div style={{ fontSize: '18px', fontWeight: '900', color: '#059669' }}>
                {autoOpening.toLocaleString()} {currentSelectedMat.unit}
              </div>
            </div>

            {/* Inward, Consumed, Wastage Inputs (Small Width) */}
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'flex-start' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '130px' }}>
                <label style={{ fontSize: '11.5px', fontWeight: '700', color: '#059669', whiteSpace: 'nowrap' }}>+ Inward Received *</label>
                <input 
                  type="number"
                  min="0"
                  value={inward}
                  onChange={(e) => setInward(e.target.value)}
                  placeholder="Qty"
                  required
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '10px', border: '1px solid #A7F3D0', backgroundColor: '#F0FDF4', fontSize: '13.5px', fontWeight: '800', color: '#047857', boxSizing: 'border-box' }}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '130px' }}>
                <label style={{ fontSize: '11.5px', fontWeight: '700', color: '#D97706', whiteSpace: 'nowrap' }}>- Consumed Today *</label>
                <input 
                  type="number"
                  min="0"
                  value={consumed}
                  onChange={(e) => setConsumed(e.target.value)}
                  placeholder="Qty"
                  required
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '10px', border: '1px solid #FDE68A', backgroundColor: '#FFFBEB', fontSize: '13.5px', fontWeight: '800', color: '#B45309', boxSizing: 'border-box' }}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '130px' }}>
                <label style={{ fontSize: '11.5px', fontWeight: '700', color: '#DC2626', whiteSpace: 'nowrap' }}>- Wastage / Scrap</label>
                <input 
                  type="number"
                  min="0"
                  value={wastage}
                  onChange={(e) => setWastage(e.target.value)}
                  placeholder="Scrap"
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '10px', border: '1px solid #FECACA', backgroundColor: '#FEF2F2', fontSize: '13.5px', fontWeight: '800', color: '#B91C1C', boxSizing: 'border-box' }}
                />
              </div>
            </div>

            {/* Computed Closing Balance Card */}
            <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', padding: '12px 16px', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <span style={{ fontSize: '12px', fontWeight: '700', color: '#475569' }}>Calculated Closing Balance:</span>
                <span style={{ fontSize: '11px', color: '#94A3B8', display: 'block' }}>Opening ({autoOpening}) + Inward ({inward}) - Consumed ({consumed}) - Wastage ({wastage})</span>
              </div>
              <div style={{ fontSize: '20px', fontWeight: '900', color: calculatedClosing < currentSelectedMat.reorderLevel ? '#DC2626' : '#0F172A' }}>
                {calculatedClosing.toLocaleString()} {currentSelectedMat.unit}
              </div>
            </div>

            {/* Delivery Challan Photo Proof Uploader */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', backgroundColor: '#F8FAFC', padding: '12px', borderRadius: '12px', border: '1px dashed #CBD5E1' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Camera size={16} style={{ color: '#00A389' }} />
                Attach Delivery Challan / Invoice Photo Proof (Photo Facility)
              </label>
              <input 
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                style={{ fontSize: '12px' }}
              />
              {photoProof && (
                <div style={{ marginTop: '6px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <img src={photoProof} alt="Challan Proof" style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '8px', border: '2px solid #00A389' }} />
                  <span style={{ fontSize: '12px', color: '#059669', fontWeight: '600' }}>Photo proof attached: {photoName || 'challan_proof.jpg'}</span>
                </div>
              )}
            </div>

            {/* Future Material Requirement (Forecast) */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', color: '#1E40AF' }}>
                Future Material Requirement / Indent Request (Sends to Admin for Approval) *
              </label>
              <input 
                type="text"
                value={futureReq}
                onChange={(e) => setFutureReq(e.target.value)}
                placeholder="e.g. 500 Bags required for 6th floor slab casting next Tuesday"
                required
                style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #BFDBFE', backgroundColor: '#EFF6FF', fontSize: '13px', fontWeight: '600', color: '#1E3A8A' }}
              />
            </div>

            {/* Site Engineer Remarks */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>
                Site Incharge Notes & Truck Delivery Details
              </label>
              <textarea 
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                placeholder="Enter truck challan details, quality observations or work progress notes..."
                rows="2"
                style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600', fontFamily: 'inherit' }}
              />
            </div>

            {/* Modal Actions */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', paddingTop: '12px', borderTop: '1px solid #F1F5F9' }}>
              <button 
                type="button" 
                className="btn-secondary"
                onClick={() => setShowMaterialModal(false)}
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="btn-primary"
              >
                Save Daily Material Log
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL: ADMIN NEW MILESTONE CREATION */}
      {showMilestoneModal && (
        <div className="modal-overlay">
          <form onSubmit={handleAdminMilestoneSubmit} className="modal-container" style={{ maxWidth: '460px' }}>
            <div className="modal-header">
              <div className="modal-title-group">
                <div className="modal-icon-box" style={{ background: '#E0E7FF', color: '#4F46E5' }}>
                  <CheckCircle2 size={20} />
                </div>
                <div>
                  <h3 style={{ fontSize: '17px', fontWeight: '800', color: '#0F172A', margin: 0 }}>
                    Add New Project Milestone (Admin)
                  </h3>
                  <span style={{ fontSize: '11px', color: '#64748B', fontWeight: '600' }}>
                    Site: {project.name}
                  </span>
                </div>
              </div>
              <button type="button" className="modal-close-btn" onClick={() => setShowMilestoneModal(false)}>
                <X size={18} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Milestone Title *</label>
              <input 
                type="text"
                value={newMsTitle}
                onChange={(e) => setNewMsTitle(e.target.value)}
                placeholder="e.g. 7th Floor RCC Slab Casting & Curing"
                required
                style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', fontSize: '13px', fontWeight: '600' }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Construction Stage</label>
                <select
                  value={newMsStage}
                  onChange={(e) => setNewMsStage(e.target.value)}
                  style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', fontSize: '13px', fontWeight: '600' }}
                >
                  <option value="Foundation">Foundation</option>
                  <option value="Substructure">Substructure</option>
                  <option value="Superstructure">Superstructure</option>
                  <option value="Masonry">Masonry & Plaster</option>
                  <option value="Services">Services (MEP)</option>
                  <option value="Finishing">Finishing & Handover</option>
                </select>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Target Completion Date *</label>
                <input 
                  type="date"
                  value={newMsDate}
                  onChange={(e) => setNewMsDate(e.target.value)}
                  required
                  style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', fontSize: '13px', fontWeight: '600' }}
                />
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', paddingTop: '12px', borderTop: '1px solid #F1F5F9' }}>
              <button 
                type="button" 
                className="btn-secondary"
                onClick={() => setShowMilestoneModal(false)}
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="btn-primary"
              >
                Create Milestone
              </button>
            </div>
          </form>
        </div>
      )}

      {/* LIGHTBOX PHOTO PREVIEW MODAL */}
      {previewPhoto && (
        <div className="modal-overlay" onClick={() => setPreviewPhoto(null)}>
          <div className="modal-container" style={{ maxWidth: '500px', padding: '16px', textAlign: 'center' }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <span style={{ fontSize: '14px', fontWeight: '800', color: '#0F172A' }}>Delivery Challan / Invoice Photo Proof</span>
              <button className="modal-close-btn" onClick={() => setPreviewPhoto(null)}>
                <X size={18} />
              </button>
            </div>
            <img src={previewPhoto} alt="Challan Proof" style={{ width: '100%', maxHeight: '400px', objectFit: 'contain', borderRadius: '12px', border: '1px solid #CBD5E1' }} />
          </div>
        </div>
      )}
    </div>
  );
}

