import React, { useState } from 'react';
import { DollarSign, Download, CheckCircle, Clock } from 'lucide-react';

export default function HrPayroll() {
  const [payrollList] = useState([
    { id: 'EMP-001', name: 'Amit Deshmukh', dept: 'Engineering', baseSalary: '₹95,000', bonus: '₹5,000', deductions: '₹2,500', netPay: '₹97,500', status: 'Paid' },
    { id: 'EMP-002', name: 'Sneha Kulkarni', dept: 'Accounts', baseSalary: '₹75,000', bonus: '₹3,000', deductions: '₹1,800', netPay: '₹76,200', status: 'Paid' },
    { id: 'EMP-003', name: 'Rakesh Verma', dept: 'Operations', baseSalary: '₹1,10,000', bonus: '₹8,000', deductions: '₹4,000', netPay: '₹1,14,000', status: 'Processing' },
    { id: 'EMP-004', name: 'Pooja Nair', dept: 'HR', baseSalary: '₹62,000', bonus: '₹2,000', deductions: '₹1,500', netPay: '₹62,500', status: 'Paid' },
    { id: 'EMP-005', name: 'Manoj Tiwari', dept: 'Engineering', baseSalary: '₹45,000', bonus: '₹0', deductions: '₹800', netPay: '₹44,200', status: 'Pending' },
  ]);

  return (
    <div className="hr-content-wrapper">
      <div className="breadcrumb-group">
        <span className="breadcrumb-muted">HR Management</span>
        <span className="breadcrumb-sep">/</span>
        <span className="breadcrumb-active">Payroll & Wages</span>
      </div>

      <div className="hr-header-bar">
        <h1 className="page-title">Payroll & Salary Register</h1>
        <button className="btn-primary">
          <Download size={16} />
          <span>Export Payroll (CSV)</span>
        </button>
      </div>

      {/* Payroll Register Table */}
      <div className="directory-container">
        <div className="directory-header">
          <h2>Monthly Payroll Breakdown</h2>
        </div>

        <div className="table-responsive">
          <table className="custom-table">
            <thead>
              <tr>
                <th>EMP ID</th>
                <th>EMPLOYEE NAME</th>
                <th>DEPARTMENT</th>
                <th>BASE SALARY</th>
                <th>BONUS / ALLOWANCE</th>
                <th>DEDUCTIONS</th>
                <th>NET PAYABLE</th>
                <th>STATUS</th>
              </tr>
            </thead>
            <tbody>
              {payrollList.map((emp) => (
                <tr key={emp.id}>
                  <td className="emp-id-cell">{emp.id}</td>
                  <td className="emp-name-cell">{emp.name}</td>
                  <td>{emp.dept}</td>
                  <td className="text-muted">{emp.baseSalary}</td>
                  <td style={{ color: '#16A34A', fontWeight: '700' }}>{emp.bonus}</td>
                  <td style={{ color: '#DC2626', fontWeight: '700' }}>{emp.deductions}</td>
                  <td className="emp-id-cell" style={{ fontSize: '14px' }}>{emp.netPay}</td>
                  <td>
                    <span className={`status-pill ${
                      emp.status === 'Paid' ? 'status-active' : 'status-probation'
                    }`}>
                      {emp.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
