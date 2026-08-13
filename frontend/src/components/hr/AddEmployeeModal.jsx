import React, { useState } from 'react';
import { X, UserPlus } from 'lucide-react';

export default function AddEmployeeModal({ isOpen, onClose, onAddEmployee }) {
  const [formData, setFormData] = useState({
    name: '',
    department: 'Engineering',
    designation: '',
    contact: '',
    attendance: '95%',
    status: 'Active',
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.designation) return;

    const newEmp = {
      id: `EMP-${Math.floor(100 + Math.random() * 900)}`,
      name: formData.name,
      department: formData.department,
      designation: formData.designation,
      joinDate: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
      contact: formData.contact || '+91 98765 00000',
      attendance: formData.attendance.endsWith('%') ? formData.attendance : `${formData.attendance}%`,
      status: formData.status,
    };

    onAddEmployee(newEmp);
    onClose();
    setFormData({
      name: '',
      department: 'Engineering',
      designation: '',
      contact: '',
      attendance: '95%',
      status: 'Active',
    });
  };

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <div className="modal-header">
          <div className="modal-title-group">
            <div className="modal-icon-box">
              <UserPlus size={20} />
            </div>
            <h3>Add New Employee</h3>
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-body">
          <div className="form-group">
            <label>Full Name *</label>
            <input 
              type="text" 
              placeholder="e.g. Ramesh Kumar"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required 
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Department *</label>
              <select 
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
              >
                <option value="Engineering">Engineering</option>
                <option value="Operations">Operations</option>
                <option value="Accounts">Accounts</option>
                <option value="HR">HR</option>
                <option value="Design">Design</option>
                <option value="Admin">Admin</option>
              </select>
            </div>

            <div className="form-group">
              <label>Designation *</label>
              <input 
                type="text" 
                placeholder="e.g. Site Supervisor"
                value={formData.designation}
                onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                required 
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Contact Number</label>
              <input 
                type="text" 
                placeholder="+91 98765 43210"
                value={formData.contact}
                onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Status</label>
              <select 
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              >
                <option value="Active">Active</option>
                <option value="On Leave">On Leave</option>
                <option value="Probation">Probation</option>
              </select>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Save Employee
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
