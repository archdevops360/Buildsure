import React, { useState } from 'react';
import { Check, X } from 'lucide-react';

export default function HrAdvanceSalary() {
  const [requests, setRequests] = useState([
    { id: 'ADV-101', empId: 'EMP-001', name: 'Amit Deshmukh', amount: '₹30,000', emi: '₹5,000 / mo', reason: 'Medical Emergency', status: 'Approved' },
    { id: 'ADV-102', empId: 'EMP-005', name: 'Manoj Tiwari', amount: '₹15,000', emi: '₹3,000 / mo', reason: 'Home Repairs', status: 'Approved' },
    { id: 'ADV-103', empId: 'EMP-006', name: 'Riya Sharma', amount: '₹20,000', emi: '₹4,000 / mo', reason: 'Personal Appliance Purchase', status: 'Pending' },
    { id: 'ADV-104', empId: 'EMP-004', name: 'Pooja Nair', amount: '₹12,000', emi: '₹2,000 / mo', reason: 'Emergency Travel', status: 'Pending' },
  ]);

  const [filterStatus, setFilterStatus] = useState('All');

  const handleAction = (id, newStatus) => {
    setRequests(prev => prev.map(req => req.id === id ? { ...req, status: newStatus } : req));
  };

  const filteredRequests = requests.filter(req => filterStatus === 'All' || req.status === filterStatus);

  return (
    <div className="hr-content-wrapper">
      <div className="breadcrumb-group">
        <span className="breadcrumb-muted">HR Management</span>
        <span className="breadcrumb-sep">/</span>
        <span className="breadcrumb-active">Advance Salary</span>
      </div>

      <div className="hr-header-bar">
        <h1 className="page-title">Advance Salary Management</h1>
      </div>

      {/* Requests Table Container */}
      <div className="directory-container">
        <div className="directory-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <h2>Salary Advance Applications & Approvals</h2>
          <div style={{ display: 'flex', gap: '6px' }}>
            {['All', 'Pending', 'Approved', 'Rejected'].map((st) => (
              <button
                key={st}
                onClick={() => setFilterStatus(st)}
                className={`btn-secondary ${filterStatus === st ? 'btn-primary' : ''}`}
                style={{ padding: '6px 14px', fontSize: '12px', borderRadius: '8px' }}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        <div className="table-responsive">
          <table className="custom-table">
            <thead>
              <tr>
                <th>REQ ID</th>
                <th>EMPLOYEE NAME</th>
                <th>REQUESTED AMOUNT</th>
                <th>MONTHLY EMI DEDUCTION</th>
                <th>REASON</th>
                <th>STATUS</th>
                <th style={{ textAlign: 'center' }}>HR ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {filteredRequests.map((req) => (
                <tr key={req.id}>
                  <td className="emp-id-cell">{req.id}</td>
                  <td className="emp-name-cell">{req.name}</td>
                  <td className="emp-id-cell">{req.amount}</td>
                  <td style={{ color: '#7C3AED', fontWeight: '700' }}>{req.emi}</td>
                  <td className="text-muted">{req.reason}</td>
                  <td>
                    <span className={`status-pill ${
                      req.status === 'Approved' ? 'status-active' :
                      req.status === 'Pending' ? 'status-probation' : 'status-leave'
                    }`}>
                      {req.status}
                    </span>
                  </td>
                  <td>
                    {req.status === 'Pending' ? (
                      <div style={{ display: 'flex', gap: '6px', justifyContent: 'center' }}>
                        <button 
                          className="btn-action approve"
                          onClick={() => handleAction(req.id, 'Approved')}
                          title="Approve Salary Advance"
                        >
                          <Check size={13} style={{ color: '#16A34A' }} /> Approve
                        </button>

                        <button 
                          className="btn-action reject"
                          onClick={() => handleAction(req.id, 'Rejected')}
                          title="Reject Salary Advance"
                        >
                          <X size={13} style={{ color: '#DC2626' }} /> Reject
                        </button>
                      </div>
                    ) : (
                      <div style={{ textAlign: 'center', fontSize: '11px', color: '#94A3B8', fontWeight: '600' }}>
                        {req.status === 'Approved' ? '✓ Approved by HR' : '✕ Rejected by HR'}
                      </div>
                    )}
                  </td>
                </tr>
              ))}

              {filteredRequests.length === 0 && (
                <tr>
                  <td colSpan="7" style={{ textAlign: 'center', padding: '24px', color: '#94A3B8', fontWeight: '600' }}>
                    No advance salary requests matching "{filterStatus}"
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
