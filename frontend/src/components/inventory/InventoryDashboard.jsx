import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Search, 
  Plus, 
  Package, 
  DollarSign, 
  AlertTriangle, 
  Truck, 
  Calendar,
  Edit2,
  ArrowRightLeft,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Layers,
  X,
  Calculator,
  ListFilter
} from 'lucide-react';

export default function InventoryDashboard({ items, setItems, onTransfer, hideWelcome }) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('register'); // 'register' | 'reconciliation'
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');

  // Dispatch / Usage Modal state
  const [selectedItemForDispatch, setSelectedItemForDispatch] = useState(null);
  const [dispatchQty, setDispatchQty] = useState('');
  const [dispatchSite, setDispatchSite] = useState('Skyline Tower Site');

  // Material Reconciliation State
  const [reconciliationList, setReconciliationList] = useState([
    { id: 1, name: 'OPC 53 Grade Cement', unit: 'Bags', ordered: 2000, procured: 1800, consumed: 1200, transferred: 300, wastage: 50 },
    { id: 2, name: 'TMT Steel Bars (12mm FE550)', unit: 'Tons', ordered: 80, procured: 75, consumed: 50, transferred: 15, wastage: 2 },
    { id: 3, name: 'Coarse River Sand', unit: 'Brass', ordered: 150, procured: 120, consumed: 80, transferred: 25, wastage: 5 },
    { id: 4, name: 'Red Clay Bricks (Class 1)', unit: 'Pieces', ordered: 50000, procured: 45000, consumed: 35000, transferred: 5000, wastage: 1200 },
    { id: 5, name: 'Vitrified Floor Tiles (600x600)', unit: 'Boxes', ordered: 600, procured: 500, consumed: 320, transferred: 50, wastage: 15 },
    { id: 6, name: 'Exterior Emulsion Paint', unit: 'Buckets', ordered: 50, procured: 40, consumed: 35, transferred: 0, wastage: 2 },
  ]);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  const handleDispatchSubmit = (e) => {
    e.preventDefault();
    if (!selectedItemForDispatch || !dispatchQty) return;
    const qtyNum = Number(dispatchQty);
    if (isNaN(qtyNum) || qtyNum <= 0) return;

    setItems((prev) =>
      prev.map((item) => {
        if (item.code === selectedItemForDispatch.code) {
          const updatedQty = Math.max(0, item.quantity - qtyNum);
          const newStatus = updatedQty === 0 ? 'Out of Stock' : updatedQty <= item.reorderLevel ? 'Low Stock' : 'In Stock';
          return { ...item, quantity: updatedQty, status: newStatus };
        }
        return item;
      })
    );

    setSelectedItemForDispatch(null);
    setDispatchQty('');
  };

  const filteredItems = items.filter((item) => {
    const matchesSearch = 
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.site.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (categoryFilter === 'All') return matchesSearch;
    if (categoryFilter === 'Low Stock') return matchesSearch && (item.status === 'Low Stock' || item.status === 'Out of Stock');
    return matchesSearch && item.category === categoryFilter;
  });

  const filteredReconciliation = reconciliationList.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const lowStockCount = items.filter(i => i.status === 'Low Stock' || i.status === 'Out of Stock').length;
  const totalValuation = items.reduce((acc, curr) => acc + (curr.quantity * curr.unitPrice), 0);

  return (
    <div className="hr-content-wrapper">
      {/* Dynamic Welcome Banner Card */}
      {!hideWelcome && (
      <div style={{
        background: 'linear-gradient(135deg, #00BBA7 0%, #008781 40%, #3B4CB8 100%)',
        borderRadius: '20px',
        padding: '24px 32px',
        color: '#FFFFFF',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        boxShadow: '0 10px 25px -5px rgba(0, 163, 137, 0.3)',
        position: 'relative',
        overflow: 'hidden',
        width: '100%',
        boxSizing: 'border-box'
      }}>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: '800', margin: '0 0 6px 0', letterSpacing: '-0.5px' }}>
            {getGreeting()}, Rajesh!
          </h1>
          <p style={{ fontSize: '13px', margin: 0, opacity: 0.95, fontWeight: '500' }}>
            Tracking cement, steel bars, aggregates & material reconciliation formula: Procured - (Consumed + Transferred + Wastage).
          </p>
        </div>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          background: 'rgba(255, 255, 255, 0.15)',
          backdropFilter: 'blur(10px)',
          padding: '8px 16px',
          borderRadius: '12px',
          fontSize: '12px',
          fontWeight: '700',
          border: '1px solid rgba(255, 255, 255, 0.25)',
          whiteSpace: 'nowrap'
        }}>
          <Calendar size={16} />
          <span>Today: Jan 24, 2026</span>
        </div>
      </div>
      )}

      {/* Top Header Controls */}
      <div className="hr-header-bar">
        <div>
          <div className="breadcrumb-group" style={{ marginBottom: '4px' }}>
            <span className="breadcrumb-muted">BuildPro 360</span>
            <span className="breadcrumb-sep">/</span>
            <span className="breadcrumb-active">Inventory Management</span>
          </div>
        </div>

        <div className="hr-actions">
          <div className="search-box">
            <Search className="search-icon" />
            <input 
              type="text" 
              placeholder="Search materials, cement, steel..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="btn-primary" onClick={() => navigate('/inventory/add-item')}>
            <Plus size={18} />
            <span>Add Stock Item</span>
          </button>
        </div>
      </div>

      {/* Stat Summary Cards */}
      <div className="hr-stats-grid">
        <div className="hr-stat-card">
          <div className="hr-stat-header">
            <div className="hr-stat-left-group">
              <div className="hr-stat-icon-box" style={{ backgroundColor: '#E6F7F3', color: '#00A389' }}>
                <Package size={18} />
              </div>
              <div className="hr-stat-value">{items.length} Items</div>
            </div>
            <span className="hr-stat-badge badge-green">Active Stock</span>
          </div>
          <div className="hr-stat-label">Total Material SKUs in Store</div>
        </div>

        <div className="hr-stat-card">
          <div className="hr-stat-header">
            <div className="hr-stat-left-group">
              <div className="hr-stat-icon-box" style={{ backgroundColor: '#E0E7FF', color: '#4F46E5' }}>
                <DollarSign size={18} />
              </div>
              <div className="hr-stat-value">₹{(totalValuation / 10000000).toFixed(2)} Cr</div>
            </div>
            <span className="hr-stat-badge" style={{ backgroundColor: '#E0E7FF', color: '#4F46E5' }}>Valuation</span>
          </div>
          <div className="hr-stat-label">Total Inventory Assets Value</div>
        </div>

        <div className="hr-stat-card">
          <div className="hr-stat-header">
            <div className="hr-stat-left-group">
              <div className="hr-stat-icon-box" style={{ backgroundColor: '#FEE2E2', color: '#DC2626' }}>
                <AlertTriangle size={18} />
              </div>
              <div className="hr-stat-value">{lowStockCount}</div>
            </div>
            <span className="hr-stat-badge badge-red">Attention Required</span>
          </div>
          <div className="hr-stat-label">Low Stock & Reorder Alerts</div>
        </div>

        <div className="hr-stat-card">
          <div className="hr-stat-header">
            <div className="hr-stat-left-group">
              <div className="hr-stat-icon-box" style={{ backgroundColor: '#FEF3C7', color: '#D97706' }}>
                <Calculator size={18} />
              </div>
              <div className="hr-stat-value">{reconciliationList.length} Items</div>
            </div>
            <span className="hr-stat-badge badge-amber">Formula Active</span>
          </div>
          <div className="hr-stat-label">Material Reconciliation Register</div>
        </div>
      </div>

      {/* View Selector Tabs */}
      <div style={{ display: 'flex', gap: '12px', borderBottom: '2px solid #E2E8F0', paddingBottom: '8px' }}>
        <button
          className={`btn-secondary ${activeTab === 'register' ? 'btn-primary' : ''}`}
          onClick={() => setActiveTab('register')}
          style={{ borderRadius: '10px', padding: '8px 20px', fontWeight: '700' }}
        >
          <ListFilter size={16} style={{ marginRight: '6px' }} />
          Stock Register
        </button>

        <button
          className={`btn-secondary ${activeTab === 'reconciliation' ? 'btn-primary' : ''}`}
          onClick={() => setActiveTab('reconciliation')}
          style={{ borderRadius: '10px', padding: '8px 20px', fontWeight: '700' }}
        >
          <Calculator size={16} style={{ marginRight: '6px' }} />
          Material Reconciliation
        </button>
      </div>

      {/* TAB 1: STOCK REGISTER */}
      {activeTab === 'register' && (
        <div className="directory-container">
          <div className="directory-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
            <h2>Material Stock Register</h2>
            <div style={{ display: 'flex', gap: '6px' }}>
              {['All', 'Raw Materials', 'Finishing Goods', 'Machinery & Tools', 'Low Stock'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`btn-secondary ${categoryFilter === cat ? 'btn-primary' : ''}`}
                  style={{ padding: '6px 14px', fontSize: '12px', borderRadius: '8px' }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="table-responsive">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>ITEM CODE</th>
                  <th>MATERIAL NAME</th>
                  <th>CATEGORY</th>
                  <th>QUANTITY</th>
                  <th>UNIT PRICE</th>
                  <th>ASSIGNED SITE / DEPOT</th>
                  <th>REORDER THRESHOLD</th>
                  <th>STATUS</th>
                  <th style={{ textAlign: 'center' }}>ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {filteredItems.map((item) => (
                  <tr key={item.code}>
                    <td className="emp-id-cell">{item.code}</td>
                    <td className="emp-name-cell">{item.name}</td>
                    <td><span className="status-pill status-probation">{item.category}</span></td>
                    <td className="emp-id-cell" style={{ fontSize: '13px' }}>
                      {item.quantity.toLocaleString()} <span style={{ fontSize: '11px', color: '#64748B', fontWeight: '500' }}>{item.unit}</span>
                    </td>
                    <td className="text-muted">₹{item.unitPrice.toLocaleString()} / {item.unit}</td>
                    <td>{item.site}</td>
                    <td className="text-muted">{item.reorderLevel.toLocaleString()} {item.unit}</td>
                    <td>
                      <span className={`status-pill ${
                        item.status === 'In Stock' ? 'status-active' :
                        item.status === 'Low Stock' ? 'status-probation' : 'status-leave'
                      }`}>
                        {item.status}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '6px', justifyContent: 'center' }}>
                        <button 
                          className="btn-action approve"
                          onClick={() => setSelectedItemForDispatch(item)}
                          title="Dispatch / Record Usage"
                        >
                          <ArrowRightLeft size={13} style={{ color: '#00A389' }} /> Dispatch
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredItems.length === 0 && (
                  <tr>
                    <td colSpan="9" style={{ textAlign: 'center', padding: '24px', color: '#94A3B8', fontWeight: '600' }}>
                      No stock items matching "{searchTerm}"
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="table-footer">
            <span className="table-entry-info">
              Showing {filteredItems.length} of {items.length} inventory items
            </span>
            <div className="pagination-group">
              <button className="page-btn" disabled>
                <ChevronLeft size={16} /> Previous
              </button>
              <button className="page-btn active">1</button>
              <button className="page-btn">2</button>
              <button className="page-btn">
                Next <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: MATERIAL RECONCILIATION TABLE WITH EXACT SPECIFIED COLUMNS */}
      {activeTab === 'reconciliation' && (
        <div className="directory-container">
          <div className="directory-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <h2>Material Reconciliation Table</h2>
              <span style={{ fontSize: '12px', color: '#64748B', fontWeight: '600' }}>
                Formula: Reconciliation = Procured - [Consumed + Transferred + Wastage]
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: '#E6F7F3', padding: '6px 14px', borderRadius: '10px', fontSize: '12px', fontWeight: '700', color: '#00A389' }}>
              <Calculator size={16} />
              <span>Auto-Calculated Realtime</span>
            </div>
          </div>

          <div className="table-responsive">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>MATERIAL NAME</th>
                  <th>ORDERED / PLANNED</th>
                  <th>PROCURED</th>
                  <th>CONSUMED</th>
                  <th>TRANSFERRED</th>
                  <th>WASTAGE</th>
                  <th style={{ backgroundColor: '#E6F7F3', color: '#00A389', fontWeight: '800' }}>RECONCILIATION</th>
                </tr>
              </thead>
              <tbody>
                {filteredReconciliation.map((rec) => {
                  const reconciliationVal = rec.procured - (rec.consumed + rec.transferred + rec.wastage);
                  return (
                    <tr key={rec.id}>
                      <td className="emp-name-cell">{rec.name}</td>
                      <td className="emp-id-cell">{rec.ordered.toLocaleString()} {rec.unit}</td>
                      <td className="emp-id-cell" style={{ fontWeight: '700', color: '#0F172A' }}>
                        {rec.procured.toLocaleString()} {rec.unit}
                      </td>
                      <td className="text-muted">{rec.consumed.toLocaleString()} {rec.unit}</td>
                      <td className="text-muted">{rec.transferred.toLocaleString()} {rec.unit}</td>
                      <td style={{ color: '#DC2626', fontWeight: '700' }}>{rec.wastage.toLocaleString()} {rec.unit}</td>
                      <td style={{ backgroundColor: '#F0FDF4', fontWeight: '800', fontSize: '14px', color: reconciliationVal >= 0 ? '#16A34A' : '#DC2626' }}>
                        {reconciliationVal.toLocaleString()} {rec.unit}
                      </td>
                    </tr>
                  );
                })}

                {filteredReconciliation.length === 0 && (
                  <tr>
                    <td colSpan="7" style={{ textAlign: 'center', padding: '24px', color: '#94A3B8', fontWeight: '600' }}>
                      No material reconciliation records matching "{searchTerm}"
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Dispatch Modal */}
      {selectedItemForDispatch && (
        <div className="modal-overlay">
          <form onSubmit={handleDispatchSubmit} className="modal-container" style={{ maxWidth: '460px' }}>
            <div className="modal-header">
              <div className="modal-title-group">
                <div className="modal-icon-box" style={{ background: '#E6F7F3', color: '#00A389' }}>
                  <ArrowRightLeft size={20} />
                </div>
                <div>
                  <h3 style={{ fontSize: '17px', fontWeight: '800', color: '#0F172A', margin: 0 }}>
                    Dispatch Material - {selectedItemForDispatch.name}
                  </h3>
                  <span style={{ fontSize: '11px', color: '#64748B', fontWeight: '600' }}>Code: {selectedItemForDispatch.code}</span>
                </div>
              </div>
              <button type="button" className="modal-close-btn" onClick={() => setSelectedItemForDispatch(null)}>
                <X size={18} />
              </button>
            </div>

            <div style={{ backgroundColor: '#F8FAFC', padding: '12px 16px', borderRadius: '12px', border: '1px solid #E2E8F0', fontSize: '12px', display: 'flex', justifyContent: 'space-between' }}>
              <div>
                <span style={{ color: '#94A3B8', display: 'block', fontWeight: '600' }}>CURRENT STOCK</span>
                <span style={{ fontWeight: '800', color: '#0F172A', fontSize: '14px' }}>
                  {selectedItemForDispatch.quantity.toLocaleString()} {selectedItemForDispatch.unit}
                </span>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ color: '#94A3B8', display: 'block', fontWeight: '600' }}>REORDER THRESHOLD</span>
                <span style={{ fontWeight: '800', color: '#D97706', fontSize: '14px' }}>
                  {selectedItemForDispatch.reorderLevel.toLocaleString()} {selectedItemForDispatch.unit}
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Dispatch Quantity ({selectedItemForDispatch.unit}) *</label>
              <input 
                type="number"
                placeholder={`Max ${selectedItemForDispatch.quantity}`}
                value={dispatchQty}
                onChange={(e) => setDispatchQty(e.target.value)}
                max={selectedItemForDispatch.quantity}
                min="1"
                required
                style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Destination Construction Site *</label>
              <select 
                value={dispatchSite}
                onChange={(e) => setDispatchSite(e.target.value)}
                style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600' }}
              >
                <option value="Skyline Tower Site">Skyline Tower Site - Sector 4</option>
                <option value="Metro Bridge Site">Metro Bridge Site - Phase 2</option>
                <option value="Green Valley Site">Green Valley Residential Site</option>
                <option value="Riverside Commercial Site">Riverside Commercial Site</option>
              </select>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', paddingTop: '12px', borderTop: '1px solid #F1F5F9' }}>
              <button 
                type="button" 
                className="btn-secondary"
                onClick={() => setSelectedItemForDispatch(null)}
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="btn-primary"
              >
                Confirm Dispatch
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
