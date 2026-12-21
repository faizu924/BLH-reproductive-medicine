import React from 'react';
import { Calendar, CalendarCheck, Plus, UserCheck, Eye, Users } from 'lucide-react';
import { DATA } from '../data';
import { StatusBadge, TypeBadge } from '../components/Badges';
import { Route } from '../components/Topbar';

interface Props {
  activeTab: 'appointments' | 'followups';
  onNavigate: (r: Route) => void;
  onToast: (msg: string) => void;
}

export const AppointmentsPage: React.FC<Props> = ({ activeTab, onNavigate, onToast }) => (
  <>
    <div className="sub-breadcrumb-row">
      <button className="back-pill" onClick={() => onNavigate('dashboard')}>← Reproductive Medicine</button>
    </div>

    <div className="page-header">
      <div className="page-title-group">
        <div className="page-icon-circle lavender"><Calendar size={20} /></div>
        <div>
          <h1 className="page-title">Appointments &amp; Follow-up</h1>
          <p className="page-subtitle">Reproductive Medicine Department</p>
        </div>
      </div>
      <div className="segmented">
        <button className={`segmented-btn ${activeTab === 'appointments' ? 'active' : ''}`} onClick={() => onNavigate('appointments')}><Calendar size={14} /> Appointments</button>
        <button className={`segmented-btn ${activeTab === 'followups' ? 'active' : ''}`} onClick={() => onNavigate('followups')}><CalendarCheck size={14} /> Follow-ups</button>
      </div>
      <div className="page-actions">
        <button className="btn btn-primary" onClick={() => document.getElementById('book-apt-form')?.scrollIntoView({ behavior: 'smooth' })}><Plus size={14} /> Book Appointment</button>
      </div>
    </div>

    <div className="kpi-grid-5">
      <div className="kpi-card purple"><div className="kpi-icon"><Calendar size={18} /></div><div><div className="kpi-label">Today's Appointments</div><div className="kpi-value">18</div></div></div>
      <div className="kpi-card blue"><div className="kpi-icon"><CalendarCheck size={18} /></div><div><div className="kpi-label">Upcoming Appointments</div><div className="kpi-value">32</div></div></div>
      <div className="kpi-card green"><div className="kpi-icon"><UserCheck size={18} /></div><div><div className="kpi-label">Completed Today</div><div className="kpi-value">14</div></div></div>
      <div className="kpi-card amber"><div className="kpi-icon"><Calendar size={18} /></div><div><div className="kpi-label">Rescheduled</div><div className="kpi-value">3</div></div></div>
      <div className="kpi-card pink"><div className="kpi-icon"><Calendar size={18} /></div><div><div className="kpi-label">Cancelled</div><div className="kpi-value">2</div></div></div>
    </div>

    <div className="card" style={{ marginBottom: 16 }}>
      <div className="table-wrap">
        <table>
          <thead><tr><th>#</th><th>Appointment ID</th><th>Patient Name</th><th>UHID</th><th>Appointment Type</th><th>Doctor</th><th>Date</th><th>Time</th><th>Department</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {DATA.appointmentsPage.map((a) => (
              <tr key={a.id}>
                <td>{a.no}</td>
                <td className="fw-600">{a.id}</td>
                <td className="fw-600">{a.patient}</td>
                <td>{a.uhid}</td>
                <td><TypeBadge type={a.type} /></td>
                <td>{a.doctor}</td>
                <td>{a.date}</td>
                <td>{a.time}</td>
                <td>{a.dept}</td>
                <td><StatusBadge status={a.status} /></td>
                <td>
                  <div className="action-group">
                    <button className="action-pill" onClick={() => onToast(`Viewing ${a.id}`)}><Eye size={12} /> View</button>
                    {a.status === 'In Progress'
                      ? <button className="action-pill success" onClick={() => onToast(`Completed ${a.id}`)}>✓ Complete</button>
                      : <button className="action-pill" onClick={() => onToast(`Reschedule ${a.id}`)}>Reschedule</button>}
                    <button className="action-pill danger" onClick={() => onToast(`Cancelled ${a.id}`)}>× Cancel</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="pagination-bar">
        <span>Showing 1 – 5 of 32 appointments</span>
        <div className="page-buttons"><button className="page-btn">←</button><button className="page-btn active">1</button><button className="page-btn">2</button><button className="page-btn">3</button><span>...</span><button className="page-btn">7</button><button className="page-btn">→</button></div>
      </div>
    </div>

    <div className="grid-2">
      <div className="card" id="book-apt-form" style={{ padding: 18 }}>
        <div className="card-title-wrap" style={{ marginBottom: 14 }}><Calendar size={16} /><h2 className="card-title">Book Appointment</h2></div>
        <div className="form-grid">
          <div className="form-group col-3"><label className="form-label">Patient Name <span className="req">*</span></label><select className="select-control"><option>Mrs. Lavanya P</option></select></div>
          <div className="form-group col-3"><label className="form-label">UHID <span className="req">*</span></label><input className="input-control" defaultValue="UHID-001245" /></div>
          <div className="form-group col-3"><label className="form-label">Doctor <span className="req">*</span></label><select className="select-control"><option>Dr. Aravind</option><option>Dr. Sanjay</option></select></div>
          <div className="form-group col-3"><label className="form-label">Department <span className="req">*</span></label><select className="select-control"><option>Reproductive Medicine</option></select></div>

          <div className="form-group col-3"><label className="form-label">Appointment Type <span className="req">*</span></label><select className="select-control"><option>IVF Follow-up</option><option>Initial Consultation</option></select></div>
          <div className="form-group col-3"><label className="form-label">Appointment Date <span className="req">*</span></label><input className="input-control" defaultValue="24 Dec 2026" /></div>
          <div className="form-group col-3"><label className="form-label">Appointment Time <span className="req">*</span></label><input className="input-control" defaultValue="10:30 AM" /></div>
          <div className="form-group col-3"><label className="form-label">Appointment Status <span className="req">*</span></label><select className="select-control"><option>Scheduled</option><option>Confirmed</option></select></div>

          <div className="form-group col-6"><label className="form-label">Reason for Visit <span className="req">*</span></label><textarea className="textarea-control" defaultValue="IVF cycle follow-up and scan review." /></div>
          <div className="form-group col-6"><label className="form-label">Notes</label><textarea className="textarea-control" defaultValue="Bring previous reports." /></div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 12 }}>
          <button className="btn btn-outline">Cancel</button>
          <button className="btn btn-soft-blue" onClick={() => onToast('Saved & ready for new')}>Save &amp; New</button>
          <button className="btn btn-primary" onClick={() => onToast('Appointment booked!')}>Book Appointment</button>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-title-wrap"><Users size={16} /><h2 className="card-title">Follow-up Details</h2></div>
        </div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>#</th><th>Patient Name</th><th>Previous Visit</th><th>Follow-up Date</th><th>Treatment Type</th><th>Doctor</th><th>Next Visit</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {DATA.followupDetails.map((f) => (
                <tr key={f.no}>
                  <td>{f.no}</td>
                  <td className="fw-600">{f.patient}</td>
                  <td>{f.prev}</td>
                  <td>{f.date}</td>
                  <td>{f.type}</td>
                  <td>{f.doctor}</td>
                  <td>{f.next}</td>
                  <td><StatusBadge status={f.status} /></td>
                  <td><button className="action-pill" onClick={() => onToast(`Viewing follow-up for ${f.patient}`)}><Eye size={12} /> View</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </>
);
