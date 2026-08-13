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
  Layers
} from 'lucide-react';

export default function ProjectDetailView({ projects }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('resources'); // 'resources' | 'milestones'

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

  // Mock allocated resources if not present on project object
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
            <span style={{ fontSize: '11px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1px', opacity: 0.9 }}>360° PROJECT RESOURCE ALLOCATION REPORT</span>
            <h1 style={{ fontSize: '26px', fontWeight: '900', margin: '4px 0 6px 0' }}>{project.name}</h1>
            <p style={{ fontSize: '13px', margin: 0, opacity: 0.95, fontWeight: '500' }}>
              Site ID: {project.id} • Location: {project.location} • Manager: {project.manager}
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

      {/* Financial & Remark Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 2fr', gap: '16px' }}>
        <div className="directory-container" style={{ padding: '16px', gap: '4px' }}>
          <span style={{ fontSize: '11px', fontWeight: '700', color: '#94A3B8' }}>CONTRACT VALUE</span>
          <div style={{ fontSize: '20px', fontWeight: '800', color: '#0F172A' }}>
            ₹{(project.contractValue || project.budget || 0).toLocaleString()}
          </div>
        </div>

        <div className="directory-container" style={{ padding: '16px', gap: '4px' }}>
          <span style={{ fontSize: '11px', fontWeight: '700', color: '#94A3B8' }}>CLAIMED AMOUNT</span>
          <div style={{ fontSize: '20px', fontWeight: '800', color: '#00A389' }}>
            ₹{(project.claimedAmount || project.spent || 0).toLocaleString()}
          </div>
        </div>

        <div className="directory-container" style={{ padding: '16px', gap: '4px' }}>
          <span style={{ fontSize: '11px', fontWeight: '700', color: '#94A3B8' }}>LATEST NOTE / REMARK</span>
          <p style={{ fontSize: '13px', fontWeight: '600', color: '#334155', margin: 0, lineHeight: 1.4 }}>
            {project.note || 'Basement RCC slab complete. Glass glazing starts next week.'}
          </p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div style={{ display: 'flex', gap: '12px', borderBottom: '2px solid #E2E8F0', paddingBottom: '8px' }}>
        <button
          className={`btn-secondary ${activeTab === 'resources' ? 'btn-primary' : ''}`}
          onClick={() => setActiveTab('resources')}
          style={{ borderRadius: '10px', padding: '8px 20px', fontWeight: '700' }}
        >
          <Layers size={16} style={{ marginRight: '6px' }} />
          Allocated Resources (Materials, HR & Equipment)
        </button>

        <button
          className={`btn-secondary ${activeTab === 'milestones' ? 'btn-primary' : ''}`}
          onClick={() => setActiveTab('milestones')}
          style={{ borderRadius: '10px', padding: '8px 20px', fontWeight: '700' }}
        >
          <CheckCircle2 size={16} style={{ marginRight: '6px' }} />
          Engineering Milestones
        </button>
      </div>

      {/* TAB 1: ALLOCATED RESOURCES VIEW */}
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

      {/* TAB 2: MILESTONES VIEW */}
      {activeTab === 'milestones' && (
        <div className="directory-container">
          <div className="directory-header">
            <h2>Engineering & Construction Milestones Checklist</h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', padding: '8px 0' }}>
            {milestones.map((ms, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', borderRadius: '12px', border: '1px solid #E2E8F0', backgroundColor: '#F8FAFC' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <CheckCircle2 size={20} style={{ color: ms.status === 'Completed' ? '#16A34A' : ms.status === 'In Progress' ? '#00A389' : '#CBD5E1' }} />
                  <div>
                    <span style={{ fontSize: '13px', fontWeight: '700', color: '#0F172A', display: 'block' }}>{ms.title}</span>
                    <span style={{ fontSize: '11px', color: '#64748B', fontWeight: '500' }}>Target: {ms.date}</span>
                  </div>
                </div>

                <span className={`status-pill ${
                  ms.status === 'Completed' ? 'status-active' :
                  ms.status === 'In Progress' ? 'status-probation' : 'status-leave'
                }`}>
                  {ms.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
