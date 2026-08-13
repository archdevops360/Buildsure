import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle, Plus, ShieldCheck } from 'lucide-react';

export default function LowStockAlerts({ items }) {
  const navigate = useNavigate();

  const lowStockItems = items.filter(
    (i) => i.status === 'Low Stock' || i.status === 'Out of Stock' || i.quantity <= i.reorderLevel
  );

  return (
    <div className="hr-content-wrapper">
      <div className="breadcrumb-group">
        <span className="breadcrumb-muted">Inventory</span>
        <span className="breadcrumb-sep">/</span>
        <span className="breadcrumb-active">Low Stock Alerts</span>
      </div>

      <div className="hr-header-bar">
        <h1 className="page-title">Low Stock Alerts & Reorder Recommendations</h1>
        <button className="btn-primary" onClick={() => navigate('/inventory/add-item')}>
          <Plus size={18} />
          <span>Reorder Material Batch</span>
        </button>
      </div>

      <div className="directory-container">
        <div className="directory-header">
          <h2>Items Below Safety Reorder Threshold ({lowStockItems.length} Items)</h2>
        </div>

        <div className="table-responsive">
          <table className="custom-table">
            <thead>
              <tr>
                <th>ITEM CODE</th>
                <th>MATERIAL NAME</th>
                <th>CATEGORY</th>
                <th>CURRENT QUANTITY</th>
                <th>REORDER THRESHOLD</th>
                <th>SUPPLIER VENDOR</th>
                <th>STATUS</th>
                <th style={{ textAlign: 'center' }}>ACTION</th>
              </tr>
            </thead>
            <tbody>
              {lowStockItems.map((item) => (
                <tr key={item.code}>
                  <td className="emp-id-cell">{item.code}</td>
                  <td className="emp-name-cell">{item.name}</td>
                  <td><span className="status-pill status-probation">{item.category}</span></td>
                  <td style={{ color: '#DC2626', fontWeight: '800', fontSize: '13px' }}>
                    {item.quantity.toLocaleString()} {item.unit}
                  </td>
                  <td className="text-muted">{item.reorderLevel.toLocaleString()} {item.unit}</td>
                  <td>{item.supplier || 'Ultratech Cement Ltd'}</td>
                  <td>
                    <span className="status-pill status-leave">
                      <AlertTriangle size={12} style={{ marginRight: '4px' }} />
                      {item.status}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', justifyContent: 'center' }}>
                      <button className="btn-action approve" onClick={() => navigate('/inventory/add-item')}>
                        <ShieldCheck size={13} style={{ color: '#00A389' }} /> Reorder Batch
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {lowStockItems.length === 0 && (
                <tr>
                  <td colSpan="8" style={{ textAlign: 'center', padding: '28px', color: '#16A34A', fontWeight: '700' }}>
                    ✓ All inventory stock levels are healthy! No reorder alerts.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
