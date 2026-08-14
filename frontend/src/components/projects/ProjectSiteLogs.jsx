import React, { useState } from 'react';
import {
  ListTodo,
  Plus,
  HardHat,
  Sun,
  CheckCircle,
  Package,
  PlusCircle,
  AlertTriangle,
  FileSpreadsheet,
  ArrowRightLeft,
  X
} from 'lucide-react';

export default function ProjectSiteLogs({ dailyMaterialLogs = [], onAddDailyMaterialLog, inventoryItems = [], projects = [] }) {
  const [activeTab, setActiveTab] = useState('material-register'); // default to material-register

  // Work execution logs state
  const [siteLogs, setSiteLogs] = useState([
    { id: 'LOG-8801', site: 'Skyline Tower Site', date: 'Jan 24, 2026', engineer: 'Amit Deshmukh', laborCount: '48 Workers', weather: 'Clear & Sunny', notes: 'Completed 6th Floor RCC Beam shuttering work. Safety audit passed.' },
    { id: 'LOG-8802', site: 'Metro Bridge Site', date: 'Jan 24, 2026', engineer: 'Rakesh Verma', laborCount: '62 Workers', weather: 'Partly Cloudy', notes: 'Piling machine calibration done. Concrete pouring for Pier 4 completed.' },
    { id: 'LOG-8803', site: 'Green Valley Site', date: 'Jan 23, 2026', engineer: 'Manoj Tiwari', laborCount: '35 Workers', weather: 'Clear & Sunny', notes: 'Internal plastering on Block B completed. Sand delivery received.' },
    { id: 'LOG-8804', site: 'Riverside Site', date: 'Jan 22, 2026', engineer: 'Sneha Kulkarni', laborCount: '22 Workers', weather: 'Sunny', notes: 'Electrical conduit piping work on 3rd floor underway.' },
  ]);

  const [showWorkModal, setShowWorkModal] = useState(false);
  const [showMaterialModal, setShowMaterialModal] = useState(false);
  const [showTransferModal, setShowTransferModal] = useState(false);

  // Work Log Form State
  const [site, setSite] = useState('Skyline Tower Site');
  const [engineer, setEngineer] = useState('Amit Deshmukh');
  const [laborCount, setLaborCount] = useState('45');
  const [notes, setNotes] = useState('');

  // Material Catalog for Daily Material Register Modal
  const defaultMaterialCatalog = [
    { code: 'MAT-101', name: 'OPC 53 Grade Cement', category: 'Raw Materials', unit: 'Bags', reorderLevel: 200, supplier: 'Ultratech Cement Ltd' },
    { code: 'MAT-102', name: 'TMT Steel Bars (12mm FE550)', category: 'Raw Materials', unit: 'Tons', reorderLevel: 10, supplier: 'Tata Tiscon Steel' },
    { code: 'MAT-103', name: 'Coarse River Sand', category: 'Raw Materials', unit: 'Brass', reorderLevel: 100, supplier: 'Sahyadri Sand Mining Co.' },
    { code: 'MAT-104', name: 'Red Clay Bricks (Class 1)', category: 'Raw Materials', unit: 'Pieces', reorderLevel: 5000, supplier: 'Maharashtra Brick Kilns' },
    { code: 'MAT-105', name: 'Vitrified Floor Tiles (600x600)', category: 'Finishing Goods', unit: 'Boxes', reorderLevel: 300, supplier: 'Kajaria Ceramics' },
    { code: 'MAT-106', name: 'Exterior Emulsion Paint (White)', category: 'Finishing Goods', unit: 'Buckets', reorderLevel: 25, supplier: 'Asian Paints Ltd' },
  ];

  // Material Modal State
  const [selectedSite, setSelectedSite] = useState('Skyline Tower Site');
  const [selectedMatCode, setSelectedMatCode] = useState('MAT-101');
  const [inward, setInward] = useState('0');
  const [consumed, setConsumed] = useState('0');
  const [wastage, setWastage] = useState('0');
  const [transfer, setTransfer] = useState('0');
  const [transferToSite, setTransferToSite] = useState('Metro Bridge Site');
  const [futureReq, setFutureReq] = useState('');
  const [materialRemarks, setMaterialRemarks] = useState('');

  // Standalone Transfer Modal State
  const [txSite, setTxSite] = useState('Skyline Tower Site');
  const [txMatCode, setTxMatCode] = useState('MAT-101');
  const [txQty, setTxQty] = useState('');
  const [txDestSite, setTxDestSite] = useState('Metro Bridge Site');
  const [txRemarks, setTxRemarks] = useState('');
  const [transferLogs, setTransferLogs] = useState([
    { id: 'TXF-001', date: 'Jan 24, 2026', fromSite: 'Skyline Tower Site', toSite: 'Metro Bridge Site', materialName: 'OPC 53 Grade Cement', materialCode: 'MAT-101', qty: 200, unit: 'Bags', remarks: 'Urgent requirement for Pier 4 work', engineer: 'Amit Deshmukh' },
    { id: 'TXF-002', date: 'Jan 23, 2026', fromSite: 'Green Valley Site', toSite: 'Riverside Commercial Site', materialName: 'TMT Steel Bars (12mm FE550)', materialCode: 'MAT-102', qty: 5, unit: 'Tons', remarks: 'Excess stock transferred', engineer: 'Manoj Tiwari' },
  ]);

  // Auto Opening balance lookup logic
  const getAutoOpeningBalance = (siteName, matCode) => {
    const previousEntries = dailyMaterialLogs.filter(
      (log) => log.siteName === siteName && (log.materialCode === matCode || log.materialName === defaultMaterialCatalog.find(m => m.code === matCode)?.name)
    );
    if (previousEntries.length > 0) {
      return previousEntries[0].closingBalance;
    }
    const invItem = inventoryItems.find((i) => i.code === matCode);
    return invItem ? invItem.quantity : 1000;
  };

  const currentSelectedMat = defaultMaterialCatalog.find((m) => m.code === selectedMatCode) || defaultMaterialCatalog[0];
  const autoOpening = getAutoOpeningBalance(selectedSite, selectedMatCode);
  const calculatedClosing = autoOpening + Number(inward || 0) - Number(consumed || 0) - Number(wastage || 0) - Number(transfer || 0);

  const handleAddWorkLog = (e) => {
    e.preventDefault();
    if (!notes) return;

    const newLog = {
      id: `LOG-${Math.floor(8000 + Math.random() * 1000)}`,
      site: site,
      date: 'Today',
      engineer: engineer,
      laborCount: `${laborCount} Workers`,
      weather: 'Clear & Sunny',
      notes: notes,
    };

    setSiteLogs([newLog, ...siteLogs]);
    setShowWorkModal(false);
    setNotes('');
  };

  const handleAddMaterialLog = (e) => {
    e.preventDefault();

    const selectedProjObj = projects.find(p => p.name === selectedSite) || { id: 'PRJ-101' };

    const newLog = {
      id: `DML-${Math.floor(9000 + Math.random() * 1000)}`,
      projectId: selectedProjObj.id,
      siteName: selectedSite,
      date: new Date().toISOString().split('T')[0],
      engineer: engineer || 'Amit Deshmukh',
      materialCode: currentSelectedMat.code,
      materialName: currentSelectedMat.name,
      category: currentSelectedMat.category,
      unit: currentSelectedMat.unit,
      openingBalance: autoOpening,
      inwardReceived: Number(inward || 0),
      consumed: Number(consumed || 0),
      wastage: Number(wastage || 0),
      transfer: Number(transfer || 0),
      transferToSite: Number(transfer || 0) > 0 ? transferToSite : '',
      closingBalance: calculatedClosing,
      reorderLevel: currentSelectedMat.reorderLevel,
      supplier: currentSelectedMat.supplier,
      futureRequirement: futureReq || 'No immediate order forecasted',
      remarks: materialRemarks || 'Daily site material entry submitted.'
    };

    if (onAddDailyMaterialLog) {
      onAddDailyMaterialLog(newLog);
    }

    setShowMaterialModal(false);
    setInward('0');
    setConsumed('0');
    setWastage('0');
    setTransfer('0');
    setTransferToSite('Metro Bridge Site');
    setFutureReq('');
    setMaterialRemarks('');
  };

  const handleTransferSubmit = (e) => {
    e.preventDefault();
    if (!txQty || Number(txQty) <= 0) return;
    const txMat = defaultMaterialCatalog.find(m => m.code === txMatCode) || defaultMaterialCatalog[0];
    const newTx = {
      id: `TXF-${Math.floor(100 + Math.random() * 900)}`,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      fromSite: txSite,
      toSite: txDestSite,
      materialName: txMat.name,
      materialCode: txMat.code,
      qty: Number(txQty),
      unit: txMat.unit,
      remarks: txRemarks || 'Inter-site material transfer',
      engineer: engineer || 'Site Engineer',
    };
    setTransferLogs([newTx, ...transferLogs]);
    setShowTransferModal(false);
    setTxQty('');
    setTxRemarks('');
  };

  const siteOptions = ['Skyline Tower Site', 'Metro Bridge Site', 'Green Valley Site', 'Riverside Commercial Site'];

  return (
    <div className="hr-content-wrapper">
      <div className="breadcrumb-group">
        <span className="breadcrumb-muted">Project Tracking</span>
        <span className="breadcrumb-sep">/</span>
        <span className="breadcrumb-active">Daily Site Logs & Material Register</span>
      </div>

      {/* Daily Material Register & Site Logs */}
      {activeTab === 'material-register' && (
        <React.Fragment>
          {/* CARD 1: WORK EXECUTION REGISTER */}
          <div className="directory-container" style={{ marginBottom: '24px' }}>
            <div className="directory-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h2 style={{ margin: 0, fontSize: '16px', fontWeight: '800', color: '#0F172A' }}>Daily Work Execution & Labor Attendance Register</h2>
                <span style={{ fontSize: '12px', color: '#64748B', fontWeight: '500' }}>
                  Site engineer daily labor counts, weather logs, and field notes
                </span>
              </div>
              <button className="btn-secondary" onClick={() => setShowWorkModal(true)} style={{ padding: '8px 16px', fontWeight: '700', borderRadius: '10px' }}>
                <HardHat size={16} style={{ marginRight: '4px' }} />
                <span>+ Work Log</span>
              </button>
            </div>

            <div className="table-responsive">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>LOG ID</th>
                    <th>CONSTRUCTION SITE</th>
                    <th>DATE</th>
                    <th>SITE ENGINEER</th>
                    <th>ON-SITE WORKERS</th>
                    <th>WEATHER</th>
                    <th>WORK LOG SUMMARY</th>
                  </tr>
                </thead>
                <tbody>
                  {siteLogs.map((log) => (
                    <tr key={log.id}>
                      <td className="emp-id-cell">{log.id}</td>
                      <td className="emp-name-cell">{log.site}</td>
                      <td className="text-muted">{log.date}</td>
                      <td>{log.engineer}</td>
                      <td className="emp-id-cell">{log.laborCount}</td>
                      <td>
                        <span className="status-pill status-probation" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                          <Sun size={12} /> {log.weather}
                        </span>
                      </td>
                      <td className="text-muted" style={{ maxWidth: '320px' }}>{log.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* CARD 2: DAILY MATERIAL REGISTER */}
          <div className="directory-container">
            <div className="directory-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
              <div>
                <h2 style={{ margin: 0, fontSize: '16px', fontWeight: '800', color: '#0F172A' }}>Site Material Carry-Over Register & Future Forecast</h2>
                <span style={{ fontSize: '12px', color: '#64748B', fontWeight: '500' }}>
                  Closing balance of Day N automatically carried over as Opening balance of Day N+1
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '12px', color: '#00A389', fontWeight: '700' }}>
                  Total Site Entries: {dailyMaterialLogs.length}
                </span>
                <button className="btn-secondary" onClick={() => setShowTransferModal(true)} style={{ padding: '8px 16px', fontWeight: '700', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <ArrowRightLeft size={16} />
                  <span>Transfer Material</span>
                </button>
                <button className="btn-primary" onClick={() => setShowMaterialModal(true)} style={{ padding: '8px 16px', fontWeight: '700', borderRadius: '10px' }}>
                  <Package size={16} style={{ marginRight: '4px' }} />
                  <span>+ Log Daily Material Entry</span>
                </button>
              </div>
            </div>

            <div className="table-responsive">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>DATE</th>
                    <th>CONSTRUCTION SITE</th>
                    <th>MATERIAL NAME</th>
                    <th>OPENING BAL (A)</th>
                    <th>INWARD (B)</th>
                    <th>CONSUMED (C)</th>
                    <th>WASTAGE (D)</th>
                    <th>TRANSFER (E)</th>
                    <th>CLOSING BAL (A+B-C-D-E)</th>
                    <th>FUTURE DEMAND FORECAST</th>
                    <th>REMARKS</th>
                  </tr>
                </thead>
                <tbody>
                  {dailyMaterialLogs.map((log) => {
                    const isLowStock = log.closingBalance < log.reorderLevel;
                    return (
                      <tr key={log.id}>
                        <td style={{ fontWeight: '700', color: '#334155' }}>
                          {log.date}
                          <span style={{ display: 'block', fontSize: '10px', color: '#94A3B8' }}>{log.id}</span>
                        </td>
                        <td className="emp-name-cell">{log.siteName}</td>
                        <td>
                          <span style={{ fontWeight: '700', color: '#0F172A', display: 'block' }}>{log.materialName}</span>
                          <span style={{ fontSize: '11px', color: '#64748B' }}>Code: {log.materialCode} • Unit: {log.unit}</span>
                        </td>
                        <td className="emp-id-cell" style={{ backgroundColor: '#F8FAFC' }}>
                          {log.openingBalance.toLocaleString()} {log.unit}
                        </td>
                        <td style={{ color: '#059669', fontWeight: '800' }}>
                          +{log.inwardReceived.toLocaleString()} {log.unit}
                        </td>
                        <td style={{ color: '#D97706', fontWeight: '700' }}>
                          -{log.consumed.toLocaleString()} {log.unit}
                        </td>
                        <td style={{ color: '#DC2626', fontWeight: '600' }}>
                          {log.wastage > 0 ? `-${log.wastage} ${log.unit}` : '0'}
                        </td>
                        <td>
                          {log.transfer > 0 ? (
                            <div>
                              <span style={{ color: '#7C3AED', fontWeight: '800', display: 'block' }}>-{log.transfer} {log.unit}</span>
                              <span style={{ fontSize: '10px', color: '#8B5CF6', fontWeight: '600' }}>→ {log.transferToSite || 'Other Site'}</span>
                            </div>
                          ) : (
                            <span style={{ color: '#94A3B8' }}>—</span>
                          )}
                        </td>
                        <td>
                          <span style={{ fontSize: '14px', fontWeight: '900', color: isLowStock ? '#DC2626' : '#0F172A', display: 'block' }}>
                            {log.closingBalance.toLocaleString()} {log.unit}
                          </span>
                          {isLowStock ? (
                            <span style={{ fontSize: '10px', color: '#DC2626', fontWeight: '700' }}>Low Stock Alert!</span>
                          ) : (
                            <span style={{ fontSize: '10px', color: '#059669', fontWeight: '600' }}>Next Day Opening</span>
                          )}
                        </td>
                        <td style={{ maxWidth: '200px' }}>
                          <div style={{ padding: '4px 8px', backgroundColor: '#EFF6FF', borderRadius: '6px', fontSize: '11px', fontWeight: '600', color: '#1E40AF' }}>
                            {log.futureRequirement}
                          </div>
                        </td>
                        <td className="text-muted" style={{ fontSize: '12px', maxWidth: '180px' }}>
                          <span style={{ fontWeight: '700', color: '#334155', display: 'block' }}>{log.engineer}</span>
                          {log.remarks}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* CARD 3: TRANSFER LOG */}
          <div className="directory-container" style={{ marginTop: '24px' }}>
            <div className="directory-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h2 style={{ margin: 0, fontSize: '16px', fontWeight: '800', color: '#0F172A' }}>Inter-Site Material Transfer Log</h2>
                <span style={{ fontSize: '12px', color: '#64748B', fontWeight: '500' }}>
                  Track material transfers between construction sites
                </span>
              </div>
              <span style={{ fontSize: '12px', color: '#7C3AED', fontWeight: '700' }}>
                Total Transfers: {transferLogs.length}
              </span>
            </div>

            <div className="table-responsive">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>TRANSFER ID</th>
                    <th>DATE</th>
                    <th>FROM SITE</th>
                    <th>TO SITE</th>
                    <th>MATERIAL</th>
                    <th>QTY TRANSFERRED</th>
                    <th>REMARKS</th>
                  </tr>
                </thead>
                <tbody>
                  {transferLogs.map((tx) => (
                    <tr key={tx.id}>
                      <td className="emp-id-cell">{tx.id}</td>
                      <td className="text-muted">{tx.date}</td>
                      <td className="emp-name-cell">{tx.fromSite}</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <ArrowRightLeft size={14} style={{ color: '#7C3AED' }} />
                          <span style={{ fontWeight: '700', color: '#7C3AED' }}>{tx.toSite}</span>
                        </div>
                      </td>
                      <td>
                        <span style={{ fontWeight: '700', color: '#0F172A', display: 'block' }}>{tx.materialName}</span>
                        <span style={{ fontSize: '11px', color: '#64748B' }}>{tx.materialCode}</span>
                      </td>
                      <td style={{ fontWeight: '800', color: '#7C3AED' }}>
                        {tx.qty.toLocaleString()} {tx.unit}
                      </td>
                      <td className="text-muted" style={{ maxWidth: '200px', fontSize: '12px' }}>{tx.remarks}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </React.Fragment>

      )}

      {/* Add Work Log Modal */}
      {showWorkModal && (
        <div className="modal-overlay">
          <form onSubmit={handleAddWorkLog} className="modal-container" style={{ maxWidth: '460px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', borderBottom: '1px solid #F1F5F9', paddingBottom: '12px' }}>
              <div style={{ width: '38px', height: '38px', borderRadius: '10px', backgroundColor: '#E6F7F3', color: '#00A389', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <HardHat size={20} />
              </div>
              <h3 style={{ fontSize: '17px', fontWeight: '800', color: '#0F172A', margin: 0 }}>Log Daily Construction Progress</h3>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Select Construction Site *</label>
              <select
                value={site}
                onChange={(e) => setSite(e.target.value)}
                style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600' }}
              >
                <option value="Skyline Tower Site">Skyline Tower Site</option>
                <option value="Metro Bridge Site">Metro Bridge Site</option>
                <option value="Green Valley Site">Green Valley Site</option>
                <option value="Riverside Site">Riverside Commercial Site</option>
              </select>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Reporting Engineer *</label>
                <input
                  type="text"
                  value={engineer}
                  onChange={(e) => setEngineer(e.target.value)}
                  required
                  style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600' }}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>On-Site Labor Count *</label>
                <input
                  type="number"
                  placeholder="e.g. 50"
                  value={laborCount}
                  onChange={(e) => setLaborCount(e.target.value)}
                  required
                  style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600' }}
                />
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Work Execution & Safety Summary *</label>
              <textarea
                placeholder="Log daily work completed, shuttering, concrete pouring, or material issues..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows="3"
                required
                style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600', fontFamily: 'inherit' }}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', paddingTop: '12px', borderTop: '1px solid #F1F5F9' }}>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setShowWorkModal(false)}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-primary"
              >
                Submit Daily Work Log
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Add Material Log Modal */}
      {showMaterialModal && (
        <div className="modal-overlay" style={{ overflowX: "hidden", maxWidth: "100vw", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <form onSubmit={handleAddMaterialLog} className="modal-container" style={{ maxWidth: '580px', width: '90vw', overflowX: 'hidden', boxSizing: 'border-box' }}>
            <div className="modal-header">
              <div className="modal-title-group">
                <div className="modal-icon-box" style={{ background: '#E6F7F3', color: '#00A389' }}>
                  <Package size={20} />
                </div>
                <div>
                  <h3 style={{ fontSize: '17px', fontWeight: '800', color: '#0F172A', margin: 0 }}>
                    Log Site Material Entry & Carry-Over Stock
                  </h3>
                  <span style={{ fontSize: '11px', color: '#64748B', fontWeight: '600' }}>
                    Closing balance auto-calculates and carries over to tomorrow's opening balance
                  </span>
                </div>
              </div>
              <button type="button" className="modal-close-btn" onClick={() => setShowMaterialModal(false)}>
                <X size={18} />
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Select Construction Site *</label>
                <select
                  value={selectedSite}
                  onChange={(e) => setSelectedSite(e.target.value)}
                  style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '700' }}
                >
                  <option value="Skyline Tower Site">Skyline Tower Site</option>
                  <option value="Metro Bridge Site">Metro Bridge Site</option>
                  <option value="Green Valley Site">Green Valley Residential Site</option>
                  <option value="Riverside Commercial Site">Riverside Commercial Site</option>
                </select>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Select Material Item *</label>
                <select
                  value={selectedMatCode}
                  onChange={(e) => setSelectedMatCode(e.target.value)}
                  style={{ width: '257px', padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '700' }}
                >
                  {defaultMaterialCatalog.map((m) => (
                    <option key={m.code} value={m.code}>
                      {m.code} - {m.name} ({m.unit})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Auto Opening Balance Banner */}
            <div style={{ background: '#F0FDF4', border: '1px solid #BBF7D0', padding: '12px 16px', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <span style={{ fontSize: '11px', fontWeight: '800', color: '#166534', textTransform: 'uppercase', display: 'block' }}>
                  AUTOMATIC CARRY-OVER OPENING BALANCE
                </span>
                <span style={{ fontSize: '12px', fontWeight: '600', color: '#15803D' }}>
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

            {/* Transfer Section */}
            <div style={{ background: '#F5F3FF', border: '1px solid #DDD6FE', padding: '12px 16px', borderRadius: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                <ArrowRightLeft size={16} style={{ color: '#7C3AED' }} />
                <span style={{ fontSize: '12px', fontWeight: '800', color: '#5B21B6', textTransform: 'uppercase' }}>Inter-Site Transfer (Optional)</span>
              </div>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'flex-end' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', flex: '1', minWidth: '120px' }}>
                  <label style={{ fontSize: '11px', fontWeight: '700', color: '#6D28D9' }}>Transfer Qty</label>
                  <input
                    type="number"
                    min="0"
                    value={transfer}
                    onChange={(e) => setTransfer(e.target.value)}
                    placeholder="0"
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '10px', border: '1px solid #C4B5FD', backgroundColor: '#EDE9FE', fontSize: '13.5px', fontWeight: '800', color: '#5B21B6', boxSizing: 'border-box' }}
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', flex: '2', minWidth: '160px' }}>
                  <label style={{ fontSize: '11px', fontWeight: '700', color: '#6D28D9' }}>Transfer To Site</label>
                  <select
                    value={transferToSite}
                    onChange={(e) => setTransferToSite(e.target.value)}
                    style={{ padding: '8px 12px', borderRadius: '10px', border: '1px solid #C4B5FD', backgroundColor: '#EDE9FE', fontSize: '12px', fontWeight: '700', color: '#5B21B6' }}
                  >
                    {siteOptions.filter(s => s !== selectedSite).map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Computed Closing Balance Card */}
            <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', padding: '12px 16px', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <span style={{ fontSize: '12px', fontWeight: '700', color: '#475569' }}>Calculated Closing Balance:</span>
                <span style={{ fontSize: '11px', color: '#94A3B8', display: 'block' }}>Opening ({autoOpening}) + Inward ({inward}) - Consumed ({consumed}) - Wastage ({wastage}) - Transfer ({transfer})</span>
              </div>
              <div style={{ fontSize: '20px', fontWeight: '900', color: calculatedClosing < currentSelectedMat.reorderLevel ? '#DC2626' : '#0F172A' }}>
                {calculatedClosing.toLocaleString()} {currentSelectedMat.unit}
              </div>
            </div>

            {/* Future Material Requirement */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', color: '#1E40AF' }}>
                Future Material Requirement / Projected Demand (For Admin & Procurement Head) *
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

            {/* Remarks */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>
                Site Engineer Remarks & Delivery Details
              </label>
              <textarea
                value={materialRemarks}
                onChange={(e) => setMaterialRemarks(e.target.value)}
                placeholder="Enter truck challan details, quality observations or work progress notes..."
                rows="2"
                style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600', fontFamily: 'inherit' }}
              />
            </div>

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

      {/* Transfer Material Modal */}
      {showTransferModal && (
        <div className="modal-overlay">
          <form onSubmit={handleTransferSubmit} className="modal-container" style={{ maxWidth: '480px' }}>
            <div className="modal-header">
              <div className="modal-title-group">
                <div className="modal-icon-box" style={{ background: '#F3F0FF', color: '#7C3AED' }}>
                  <ArrowRightLeft size={20} />
                </div>
                <div>
                  <h3 style={{ fontSize: '17px', fontWeight: '800', color: '#0F172A', margin: 0 }}>
                    Transfer Material Between Sites
                  </h3>
                  <span style={{ fontSize: '11px', color: '#64748B', fontWeight: '600' }}>
                    Record inter-site material movement
                  </span>
                </div>
              </div>
              <button type="button" className="modal-close-btn" onClick={() => setShowTransferModal(false)}>
                <X size={18} />
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>From Site *</label>
                <select
                  value={txSite}
                  onChange={(e) => setTxSite(e.target.value)}
                  style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '700' }}
                >
                  {siteOptions.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '12px', fontWeight: '700', color: '#7C3AED' }}>To Site *</label>
                <select
                  value={txDestSite}
                  onChange={(e) => setTxDestSite(e.target.value)}
                  style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #C4B5FD', backgroundColor: '#F5F3FF', fontSize: '13px', fontWeight: '700', color: '#5B21B6' }}
                >
                  {siteOptions.filter(s => s !== txSite).map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '12px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Select Material *</label>
                <select
                  value={txMatCode}
                  onChange={(e) => setTxMatCode(e.target.value)}
                  style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '700' }}
                >
                  {defaultMaterialCatalog.map((m) => (
                    <option key={m.code} value={m.code}>{m.code} - {m.name} ({m.unit})</option>
                  ))}
                </select>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '12px', fontWeight: '700', color: '#7C3AED' }}>Transfer Qty *</label>
                <input
                  type="number"
                  min="1"
                  value={txQty}
                  onChange={(e) => setTxQty(e.target.value)}
                  placeholder="Qty"
                  required
                  style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #C4B5FD', backgroundColor: '#F5F3FF', fontSize: '14px', fontWeight: '800', color: '#5B21B6' }}
                />
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Transfer Remarks</label>
              <textarea
                value={txRemarks}
                onChange={(e) => setTxRemarks(e.target.value)}
                placeholder="e.g. Urgent requirement for pier work, excess stock moved..."
                rows="2"
                style={{ padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', backgroundColor: '#F8FAFC', fontSize: '13px', fontWeight: '600', fontFamily: 'inherit' }}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', paddingTop: '12px', borderTop: '1px solid #F1F5F9' }}>
              <button type="button" className="btn-secondary" onClick={() => setShowTransferModal(false)}>Cancel</button>
              <button type="submit" className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <ArrowRightLeft size={16} /> Transfer Material
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

