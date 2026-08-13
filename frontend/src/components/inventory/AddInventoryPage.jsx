import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, PackagePlus, ShieldCheck } from 'lucide-react';

export default function AddInventoryPage({ onAddItem }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    code: `MAT-${Math.floor(100 + Math.random() * 900)}`,
    name: '',
    category: 'Raw Materials',
    quantity: '',
    unit: 'Bags',
    unitPrice: '',
    site: 'Central Warehouse Pune',
    reorderLevel: '50',
    supplier: 'Ultratech Cement Ltd',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.quantity || !formData.unitPrice) return;

    const qtyNum = Number(formData.quantity);
    const reorderNum = Number(formData.reorderLevel);

    const newItem = {
      code: formData.code,
      name: formData.name,
      category: formData.category,
      quantity: qtyNum,
      unit: formData.unit,
      unitPrice: Number(formData.unitPrice),
      site: formData.site,
      reorderLevel: reorderNum,
      supplier: formData.supplier,
      status: qtyNum === 0 ? 'Out of Stock' : qtyNum <= reorderNum ? 'Low Stock' : 'In Stock',
    };

    onAddItem(newItem);
    navigate('/inventory');
  };

  return (
    <div className="hr-content-wrapper">
      <div className="hr-header-bar">
        <div className="breadcrumb-group">
          <span className="breadcrumb-muted">Inventory</span>
          <span className="breadcrumb-sep">/</span>
          <span className="breadcrumb-muted" style={{ cursor: 'pointer' }} onClick={() => navigate('/inventory')}>Stock Register</span>
          <span className="breadcrumb-sep">/</span>
          <span className="breadcrumb-active">Add Stock Item</span>
        </div>

        <button className="btn-secondary" onClick={() => navigate('/inventory')}>
          <ArrowLeft size={16} />
          <span>Back to Register</span>
        </button>
      </div>

      <div className="directory-container" style={{ flexDirection: 'row', alignItems: 'center', gap: '16px' }}>
        <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: '#E6F7F3', color: '#00A389', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <PackagePlus size={24} />
        </div>
        <div>
          <h1 className="page-title" style={{ fontSize: '20px' }}>Register New Stock Material / Equipment</h1>
          <p style={{ fontSize: '12px', color: '#64748B', margin: '2px 0 0 0', fontWeight: '500' }}>Add new raw materials, tools, or machinery to tracking store.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="directory-container" style={{ gap: '24px' }}>
        {/* Basic Details */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h3 style={{ fontSize: '15px', fontWeight: '800', color: '#0F172A', borderBottom: '1px solid #F1F5F9', paddingBottom: '8px', margin: 0 }}>1. Item Specifications</h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr 1fr', gap: '16px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Item Code *</label>
              <input 
                type="text" 
                value={formData.code}
                onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                required 
                style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '700', color: '#0F172A' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Material / Item Name *</label>
              <input 
                type="text" 
                placeholder="e.g. OPC 53 Grade Cement"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required 
                style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Category *</label>
              <select 
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600' }}
              >
                <option value="Raw Materials">Raw Materials</option>
                <option value="Finishing Goods">Finishing Goods</option>
                <option value="Machinery & Tools">Machinery & Tools</option>
                <option value="Safety & Consumables">Safety & Consumables</option>
              </select>
            </div>
          </div>
        </div>

        {/* Quantities & Pricing */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h3 style={{ fontSize: '15px', fontWeight: '800', color: '#0F172A', borderBottom: '1px solid #F1F5F9', paddingBottom: '8px', margin: 0 }}>2. Quantity & Pricing</h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Initial Quantity *</label>
              <input 
                type="number" 
                placeholder="e.g. 500"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                required 
                style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Measuring Unit *</label>
              <select 
                value={formData.unit}
                onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600' }}
              >
                <option value="Bags">Bags</option>
                <option value="Tons">Tons</option>
                <option value="Cu.m">Cu.m (Cubic Meters)</option>
                <option value="Brass">Brass</option>
                <option value="Pieces">Pieces</option>
                <option value="Units">Units</option>
              </select>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Unit Price (₹) *</label>
              <input 
                type="number" 
                placeholder="e.g. 360"
                value={formData.unitPrice}
                onChange={(e) => setFormData({ ...formData, unitPrice: e.target.value })}
                required 
                style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Reorder Level Threshold *</label>
              <input 
                type="number" 
                placeholder="e.g. 100"
                value={formData.reorderLevel}
                onChange={(e) => setFormData({ ...formData, reorderLevel: e.target.value })}
                required 
                style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600' }}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Storage Site / Depot *</label>
              <select 
                value={formData.site}
                onChange={(e) => setFormData({ ...formData, site: e.target.value })}
                style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600' }}
              >
                <option value="Central Warehouse Pune">Central Warehouse Pune</option>
                <option value="Skyline Tower Site">Skyline Tower Site</option>
                <option value="Metro Bridge Site">Metro Bridge Site</option>
                <option value="Green Valley Site">Green Valley Site</option>
                <option value="Riverside Commercial Site">Riverside Commercial Site</option>
              </select>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Supplier / Vendor Name</label>
              <input 
                type="text" 
                placeholder="e.g. Tata Steel Ltd"
                value={formData.supplier}
                onChange={(e) => setFormData({ ...formData, supplier: e.target.value })}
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
            onClick={() => navigate('/inventory')}
          >
            Cancel
          </button>
          <button 
            type="submit" 
            className="btn-primary"
            style={{ padding: '12px 28px' }}
          >
            <ShieldCheck size={18} />
            <span>Save Stock Item</span>
          </button>
        </div>
      </form>
    </div>
  );
}
