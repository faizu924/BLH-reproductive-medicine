import React from 'react';
import {
  Heart, Plus, Calendar, Search, Filter, Users, UserCheck,
  Stethoscope, FlaskConical, CalendarCheck, FileText
} from 'lucide-react';
import { DATA } from '../data';
import { StatusBadge, TypeBadge } from '../components/Badges';
import { Route } from '../components/Topbar';

interface Props {
  onNavigate: (r: Route) => void;
  onToast: (msg: string) => void;
}

export const DashboardPage: React.FC<Props> = ({ onNavigate, onToast }) => (
  <>
    <div className="sub-breadcrumb-row">
      <button className="back-link" onClick={() => onToast('All Departments view')}>← All Departments</button>
      <div className="clock-display">
        <Calendar size={14} />
        <span>Monday, 21 December 2026 &nbsp;<strong>10:48:43 am</strong></span>
      </div>
    </div>

    <div className="page-header">
      <div className="page-title-group">
        <div className="page-icon-circle pink"><Heart size={20} /></div>
        <div>
          <h1 className="page-title">Reproductive Medicine</h1>
          <p className="page-subtitle">Department Dashboard</p>
        </div>
      </div>
      <div className="page-actions">
        <button className="btn btn-primary" onClick={() => onNavigate('add-patient')}><Plus size={14} /> Add Patient</button>
        <button className="btn btn-coral" onClick={() => onNavigate('appointments')}><Calendar size={14} /> Book Appointment</button>
      </div>
    </div>

    <div className="filter-bar">
      <div className="filter-field grow">
        <div className="input-wrap">
          <span className="input-icon"><Search size={14} /></span>
          <input className="input-control with-icon" placeholder="Search patient..." />
        </div>
      </div>
      <div className="filter-field" style={{ width: 210 }}>
        <label className="filter-label">UHID</label>
        <div className="input-wrap">
          <span className="input-icon"><Search size={14} /></span>
          <input className="input-control with-icon" placeholder="Type UHID number..." />
        </div>
      </div>
      <div className="filter-field" style={{ width: 200 }}>
        <label className="filter-label">Doctor</label>
        <select className="select-control">
          <option>All Doctors</option>
          <option>Dr. Aravind</option>
          <option>Dr. Sanjay</option>
        </select>
      </div>
      <div className="filter-field" style={{ width: 200 }}>
        <label className="filter-label">Treatment</label>
        <select className="select-control">
          <option>All Treatments</option>
          <option>IVF</option>
          <option>IUI</option>
          <option>ICSI</option>
        </select>
      </div>
      <button className="btn btn-outline btn-icon-only" title="Filter"><Filter size={15} /></button>
    </div>

    <div className="kpi-grid-6">
      <div className="kpi-card blue"><div className="kpi-icon"><Users size={20} /></div><div><div className="kpi-label">Total Patients</div><div className="kpi-value">1,240</div></div></div>
      <div className="kpi-card purple"><div className="kpi-icon"><UserCheck size={20} /></div><div><div className="kpi-label">New Patients Today</div><div className="kpi-value">28</div></div></div>
      <div className="kpi-card green"><div className="kpi-icon"><Stethoscope size={20} /></div><div><div className="kpi-label">Active Treatments</div><div className="kpi-value">312</div></div></div>
      <div className="kpi-card pink"><div className="kpi-icon"><FlaskConical size={20} /></div><div><div className="kpi-label">IVF Patients</div><div className="kpi-value">146</div></div></div>
      <div className="kpi-card amber"><div className="kpi-icon"><Heart size={20} /></div><div><div className="kpi-label">IUI Patients</div><div className="kpi-value">98</div></div></div>
      <div className="kpi-card teal"><div className="kpi-icon"><CalendarCheck size={20} /></div><div><div className="kpi-label">Pregnancy Confirmed</div><div className="kpi-value">76</div></div></div>
    </div>

    <div className="grid-2">
      <div className="card">
        <div className="card-header">
          <div className="card-title-wrap"><Calendar size={16} /><h2 className="card-title">Today's Appointments</h2></div>
          <button className="view-all-link" onClick={() => onNavigate('appointments')}>View All &gt;</button>
        </div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Patient</th><th>Time</th><th>Doctor</th><th>Status</th></tr></thead>
            <tbody>
              {DATA.todayAppointments.map((a) => (
                <tr key={a.id}>
                  <td className="fw-600">{a.patient}</td>
                  <td>{a.time}</td>
                  <td>{a.doctor}</td>
                  <td><StatusBadge status={a.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-title-wrap"><Users size={16} /><h2 className="card-title">Recent Patients</h2></div>
          <button className="view-all-link" onClick={() => onNavigate('patients')}>View All &gt;</button>
        </div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>UHID</th><th>Patient Name</th><th>Registration Date</th></tr></thead>
            <tbody>
              {DATA.recentPatients.map((p) => (
                <tr key={p.uhid}>
                  <td className="fw-600">{p.uhid}</td>
                  <td className="fw-600">{p.name}</td>
                  <td>{p.regDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <div className="grid-3">
      <div className="card">
        <div className="card-header">
          <div className="card-title-wrap"><FileText size={16} /><h2 className="card-title">Active Treatments</h2></div>
          <button className="view-all-link" onClick={() => onNavigate('treatments')}>View All &gt;</button>
        </div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Patient</th><th>Treatment</th><th>Start Date</th></tr></thead>
            <tbody>
              {DATA.activeTreatments.map((t, idx) => (
                <tr key={idx}>
                  <td className="fw-600">{t.patient}</td>
                  <td><TypeBadge type={t.treatment} /></td>
                  <td>{t.startDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-title-wrap"><FlaskConical size={16} /><h2 className="card-title">Pending Investigations</h2></div>
          <button className="view-all-link" onClick={() => onNavigate('investigations')}>View All &gt;</button>
        </div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Patient</th><th>Test Name</th><th>Status</th></tr></thead>
            <tbody>
              {DATA.pendingInvestigations.map((i, idx) => (
                <tr key={idx}>
                  <td className="fw-600">{i.patient}</td>
                  <td>{i.test}</td>
                  <td><StatusBadge status={i.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-title-wrap"><CalendarCheck size={16} /><h2 className="card-title">Upcoming Follow-ups</h2></div>
          <button className="view-all-link" onClick={() => onNavigate('followups')}>View All &gt;</button>
        </div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Patient</th><th>Follow-up Date</th></tr></thead>
            <tbody>
              {DATA.upcomingFollowups.map((f, idx) => (
                <tr key={idx}>
                  <td className="fw-600">{f.patient}</td>
                  <td>{f.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </>
);
