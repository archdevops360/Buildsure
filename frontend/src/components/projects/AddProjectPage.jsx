import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Building2, ShieldCheck } from 'lucide-react';

export default function AddProjectPage({ onAddProject }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    id: `PRJ-${Math.floor(100 + Math.random() * 900)}`,
    name: '',
    location: 'Baner High Street, Pune',
    manager: 'Amit Deshmukh',
    startDate: '2026-02-01',
    targetDate: '2026-11-30',
    budget: '',
    siteEngineer: 'Rakesh Verma',
    description: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.budget) return;

    const newProj = {
      id: formData.id,
      name: formData.name,
      location: formData.location,
      manager: formData.manager,
      startDate: formData.startDate,
      targetDate: formData.targetDate,
      budget: Number(formData.budget),
      spent: 0,
      progress: 0,
      status: 'On Schedule',
      siteEngineer: formData.siteEngineer,
      description: formData.description,
    };

    onAddProject(newProj);
    navigate('/projects');
  };

  return (
    <div className="hr-content-wrapper">
      <div className="hr-header-bar">
        <div className="breadcrumb-group">
          <span className="breadcrumb-muted">Project Tracking</span>
          <span className="breadcrumb-sep">/</span>
          <span className="breadcrumb-muted" style={{ cursor: 'pointer' }} onClick={() => navigate('/projects')}>Directory</span>
          <span className="breadcrumb-sep">/</span>
          <span className="breadcrumb-active">Add New Project</span>
        </div>

        <button className="btn-secondary" onClick={() => navigate('/projects')}>
          <ArrowLeft size={16} />
          <span>Back to Projects</span>
        </button>
      </div>

      <div className="directory-container" style={{ flexDirection: 'row', alignItems: 'center', gap: '16px' }}>
        <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: '#E6F7F3', color: '#00A389', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Building2 size={24} />
        </div>
        <div>
          <h1 className="page-title" style={{ fontSize: '20px' }}>Register New Construction Site / Project</h1>
          <p style={{ fontSize: '12px', color: '#64748B', margin: '2px 0 0 0', fontWeight: '500' }}>Setup project timeline, estimated budget & site manager assignments.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="directory-container" style={{ gap: '24px' }}>
        {/* Project Setup */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h3 style={{ fontSize: '15px', fontWeight: '800', color: '#0F172A', borderBottom: '1px solid #F1F5F9', paddingBottom: '8px', margin: 0 }}>1. Project Basic Details</h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr 1fr', gap: '16px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Project ID *</label>
              <input 
                type="text" 
                value={formData.id}
                onChange={(e) => setFormData({ ...formData, id: e.target.value })}
                required 
                style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '700', color: '#0F172A' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Project / Site Name *</label>
              <input 
                type="text" 
                placeholder="e.g. Imperial Commercial Heights - Phase 1"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required 
                style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>City / Location *</label>
              <input 
                type="text" 
                placeholder="e.g. Kharadi, Pune"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                required 
                style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600' }}
              />
            </div>
          </div>
        </div>

        {/* Leadership & Budget */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h3 style={{ fontSize: '15px', fontWeight: '800', color: '#0F172A', borderBottom: '1px solid #F1F5F9', paddingBottom: '8px', margin: 0 }}>2. Management & Budget</h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Project Manager *</label>
              <input 
                type="text" 
                value={formData.manager}
                onChange={(e) => setFormData({ ...formData, manager: e.target.value })}
                required 
                style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Site Engineer *</label>
              <input 
                type="text" 
                value={formData.siteEngineer}
                onChange={(e) => setFormData({ ...formData, siteEngineer: e.target.value })}
                required 
                style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Total Sanctioned Budget (₹) *</label>
              <input 
                type="number" 
                placeholder="e.g. 25000000"
                value={formData.budget}
                onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                required 
                style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Target Completion Date *</label>
              <input 
                type="date" 
                value={formData.targetDate}
                onChange={(e) => setFormData({ ...formData, targetDate: e.target.value })}
                required 
                style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600' }}
              />
            </div>
          </div>
        </div>

        {/* Submit Actions */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', paddingTop: '16px', borderTop: '1px solid #F1F5F9' }}>
          <button 
            type="button" 
            className="btn-secondary" 
            onClick={() => navigate('/projects')}
          >
            Cancel
          </button>
          <button 
            type="submit" 
            className="btn-primary"
            style={{ padding: '12px 28px' }}
          >
            <ShieldCheck size={18} />
            <span>Create Construction Project</span>
          </button>
        </div>
      </form>
    </div>
  );
}
