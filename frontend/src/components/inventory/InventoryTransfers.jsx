import React, { useState } from 'react';
import { Truck, Plus, CheckCircle, Clock } from 'lucide-react';

export default function InventoryTransfers({ items }) {
  const [transfers, setTransfers] = useState([
    { id: 'TRF-101', item: 'TMT Steel Bars (12mm)', qty: '15 Tons', fromSite: 'Central Depot Pune', toSite: 'Skyline Tower Site', date: 'Jan 24, 2026', vehicle: 'MH-12-VT-4589', status: 'In Transit' },
    { id: 'TRF-102', item: 'OPC 53 Grade Cement', qty: '300 Bags', fromSite: 'Central Depot Pune', toSite: 'Metro Bridge Site', date: 'Jan 23, 2026', vehicle: 'MH-12-AB-9921', status: 'Delivered' },
    { id: 'TRF-103', item: 'Crushed Metal Aggregate', qty: '40 Cu.m', fromSite: 'Quarry Site Depot', toSite: 'Green Valley Site', date: 'Jan 22, 2026', vehicle: 'MH-14-GH-1102', status: 'Delivered' },
    { id: 'TRF-104', item: 'Scaffolding Metal Pipes', qty: '200 Units', fromSite: 'Warehouse Depot', toSite: 'Riverside Site', date: 'Jan 20, 2026', vehicle: 'MH-12-KK-3320', status: 'Delivered' },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [selectedItemCode, setSelectedItemCode] = useState(items[0]?.code || 'MAT-101');
  const [transferQty, setTransferQty] = useState('');
  const [fromSite, setFromSite] = useState('Central Depot Pune');
  const [toSite, setToSite] = useState('Skyline Tower Site');
  const [vehicle, setVehicle] = useState('MH-12-VT-4589');

  const handleCreateTransfer = (e) => {
    e.preventDefault();
    const itemObj = items.find(i => i.code === selectedItemCode) || items[0];
    const newTrf = {
      id: `TRF-${Math.floor(100 + Math.random() * 900)}`,
      item: itemObj.name,
      qty: `${transferQty} ${itemObj.unit}`,
      fromSite: fromSite,
      toSite: toSite,
      date: 'Today',
      vehicle: vehicle || 'MH-12-EX-0000',
      status: 'In Transit',
    };

    setTransfers([newTrf, ...transfers]);
    setShowModal(false);
    setTransferQty('');
  };

  return (
    <div className="hr-content-wrapper">
      <div className="breadcrumb-group">
        <span className="breadcrumb-muted">Inventory</span>
        <span className="breadcrumb-sep">/</span>
        <span className="breadcrumb-active">Site Transfers</span>
      </div>

      <div className="hr-header-bar">
        <h1 className="page-title">Inter-Site Material Transfers</h1>
        <button className="btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={18} />
          <span>New Material Dispatch</span>
        </button>
      </div>

      <div className="directory-container">
        <div className="directory-header">
          <h2>Material Movement & Logistics Register</h2>
        </div>

        <div className="table-responsive">
          <table className="custom-table">
            <thead>
              <tr>
                <th>TRANSFER ID</th>
                <th>MATERIAL ITEM</th>
                <th>DISPATCHED QTY</th>
                <th>DISPATCH FROM</th>
                <th>DESTINATION SITE</th>
                <th>DISPATCH DATE</th>
                <th>VEHICLE NUMBER</th>
                <th>STATUS</th>
              </tr>
            </thead>
            <tbody>
              {transfers.map((trf) => (
                <tr key={trf.id}>
                  <td className="emp-id-cell">{trf.id}</td>
                  <td className="emp-name-cell">{trf.item}</td>
                  <td className="emp-id-cell">{trf.qty}</td>
                  <td>{trf.fromSite}</td>
                  <td style={{ color: '#00A389', fontWeight: '700' }}>{trf.toSite}</td>
                  <td className="text-muted">{trf.date}</td>
                  <td className="emp-id-cell">{trf.vehicle}</td>
                  <td>
                    <span className={`status-pill ${
                      trf.status === 'Delivered' ? 'status-active' : 'status-probation'
                    }`}>
                      {trf.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Transfer Modal */}
      {showModal && (
        <div className="modal-overlay">
          <form onSubmit={handleCreateTransfer} className="modal-container" style={{ maxWidth: '460px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', borderBottom: '1px solid #F1F5F9', paddingBottom: '12px' }}>
              <div style={{ width: '38px', height: '38px', borderRadius: '10px', backgroundColor: '#E6F7F3', color: '#00A389', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Truck size={20} />
              </div>
              <h3 style={{ fontSize: '17px', fontWeight: '800', color: '#0F172A', margin: 0 }}>New Inter-Site Material Dispatch</h3>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Select Material Item *</label>
              <select 
                value={selectedItemCode}
                onChange={(e) => setSelectedItemCode(e.target.value)}
                style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600' }}
              >
                {items.map(i => (
                  <option key={i.code} value={i.code}>{i.name} ({i.quantity} {i.unit} in store)</option>
                ))}
              </select>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Dispatch Quantity *</label>
              <input 
                type="number"
                placeholder="e.g. 50"
                value={transferQty}
                onChange={(e) => setTransferQty(e.target.value)}
                required
                style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600' }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Dispatch From *</label>
                <input 
                  type="text"
                  value={fromSite}
                  onChange={(e) => setFromSite(e.target.value)}
                  required
                  style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600' }}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Destination Site *</label>
                <select 
                  value={toSite}
                  onChange={(e) => setToSite(e.target.value)}
                  style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600' }}
                >
                  <option value="Skyline Tower Site">Skyline Tower Site</option>
                  <option value="Metro Bridge Site">Metro Bridge Site</option>
                  <option value="Green Valley Site">Green Valley Site</option>
                  <option value="Riverside Commercial Site">Riverside Commercial Site</option>
                </select>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Transport Vehicle / Driver Details</label>
              <input 
                type="text"
                placeholder="e.g. MH-12-VT-4589 (Ramesh Trucking)"
                value={vehicle}
                onChange={(e) => setVehicle(e.target.value)}
                style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600' }}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', paddingTop: '12px', borderTop: '1px solid #F1F5F9' }}>
              <button 
                type="button" 
                className="btn-secondary"
                onClick={() => setShowModal(false)}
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
