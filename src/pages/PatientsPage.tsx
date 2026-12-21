import React from 'react';
import { Users, Plus, Search, Filter, Download, Eye, Edit } from 'lucide-react';
import { DATA } from '../data';
import { StatusBadge } from '../components/Badges';
import { Route } from '../components/Topbar';

interface Props {
  onNavigate: (r: Route) => void;
  onToast: (msg: string) => void;
}

export const PatientsPage: React.FC<Props> = ({ onNavigate, onToast }) => (
  <>
    <div className="sub-breadcrumb-row">
      <button className="back-pill" onClick={() => onNavigate('dashboard')}>← Reproductive Medicine</button>
    </div>

    <div className="page-header">
      <div className="page-title-group">
        <div className="page-icon-circle lavender"><Users size={20} /></div>
        <div>
          <h1 className="page-title">Patient Management</h1>
          <p className="page-subtitle">Reproductive Medicine Department</p>
        </div>
      </div>
      <div className="page-actions">
        <button className="btn btn-primary" onClick={() => onNavigate('add-patient')}><Plus size={14} /> Add Patient</button>
      </div>
    </div>

    <div className="filter-bar">
      <div className="filter-field grow">
        <div className="input-wrap">
          <span className="input-icon"><Search size={14} /></span>
          <input className="input-control with-icon" placeholder="Search by UHID, patient name or mobile number..." />
        </div>
      </div>
      <div className="filter-field" style={{ width: 170 }}>
        <label className="filter-label">Doctor</label>
        <select className="select-control"><option>All Doctors</option><option>Dr. Aravind</option><option>Dr. Sanjay</option></select>
      </div>
      <div className="filter-field" style={{ width: 170 }}>
        <label className="filter-label">Treatment Type</label>
        <select className="select-control"><option>All Treatments</option><option>IVF</option><option>IUI</option><option>ICSI</option></select>
      </div>
      <div className="filter-field" style={{ width: 160 }}>
        <label className="filter-label">Status</label>
        <select className="select-control"><option>All Status</option><option>Active</option><option>Inactive</option></select>
      </div>
      <button className="btn btn-soft-blue"><Filter size={14} /> Filter</button>
      <button className="btn btn-outline" onClick={() => onToast('Exported patient list CSV')}><Download size={14} /> Export</button>
    </div>

    <div className="card">
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>UHID</th>
              <th>Patient Name (Female)</th>
              <th>Partner Name</th>
              <th>Age</th>
              <th>Mobile Number</th>
              <th>Doctor</th>
              <th>Registration Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {DATA.patients.map((p) => (
              <tr key={p.uhid}>
                <td className="fw-600">{p.uhid}</td>
                <td className="fw-600">{p.name}</td>
                <td>{p.partner}</td>
                <td>{p.age}</td>
                <td>{p.mobile}</td>
                <td>{p.doctor}</td>
                <td>{p.regDate}</td>
                <td><StatusBadge status={p.status} /></td>
                <td>
                  <div className="action-group">
                    <button className="action-pill" onClick={() => onNavigate('fertility-assessment')}><Eye size={12} /> View</button>
                    <button className="action-pill" onClick={() => onNavigate('add-patient')}><Edit size={12} /> Edit</button>
                    <button className="btn btn-outline btn-sm" style={{ padding: '2px 6px' }} onClick={() => onNavigate('investigations')} title="Investigations">•••</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="pagination-bar">
        <span>Showing 1 – 5 of 240 patients</span>
        <div className="page-buttons">
          <button className="page-btn">←</button>
          <button className="page-btn active">1</button>
          <button className="page-btn">2</button>
          <button className="page-btn">3</button>
          <button className="page-btn">4</button>
          <button className="page-btn">5</button>
          <span style={{ padding: '0 4px' }}>...</span>
          <button className="page-btn">48</button>
          <button className="page-btn">→</button>
        </div>
      </div>
    </div>
  </>
);
