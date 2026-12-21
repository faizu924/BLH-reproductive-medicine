import React from 'react';
import { Heart, Plus, FlaskConical, Stethoscope, Calendar, FileText, Eye, Edit } from 'lucide-react';
import { DATA } from '../data';
import { StatusBadge, TypeBadge } from '../components/Badges';
import { Route } from '../components/Topbar';

interface Props {
  onNavigate: (r: Route) => void;
  onToast: (msg: string) => void;
}

export const TreatmentsPage: React.FC<Props> = ({ onNavigate, onToast }) => (
  <>
    <div className="sub-breadcrumb-row">
      <button className="back-pill" onClick={() => onNavigate('dashboard')}>← Reproductive Medicine</button>
    </div>

    <div className="page-header">
      <div className="page-title-group">
        <div className="page-icon-circle lavender"><Heart size={20} /></div>
        <div>
          <h1 className="page-title">Treatment Management</h1>
          <p className="page-subtitle">Reproductive Medicine Department</p>
        </div>
      </div>
      <div className="page-actions">
        <button className="btn btn-primary" onClick={() => document.getElementById('create-trt-form')?.scrollIntoView({ behavior: 'smooth' })}><Plus size={14} /> Create Treatment Plan</button>
      </div>
    </div>

    <div className="kpi-grid-6">
      <div className="kpi-card purple"><div className="kpi-icon"><FlaskConical size={18} /></div><div><div className="kpi-label fw-600">Ovulation Induction</div></div></div>
      <div className="kpi-card blue"><div className="kpi-icon"><Stethoscope size={18} /></div><div><div className="kpi-label fw-600">IUI</div><div className="kpi-sub">(Intrauterine Insemination)</div></div></div>
      <div className="kpi-card pink"><div className="kpi-icon"><Heart size={18} /></div><div><div className="kpi-label fw-600">IVF</div><div className="kpi-sub">(In Vitro Fertilization)</div></div></div>
      <div className="kpi-card green"><div className="kpi-icon"><FlaskConical size={18} /></div><div><div className="kpi-label fw-600">ICSI</div><div className="kpi-sub">(Intracytoplasmic Sperm Injection)</div></div></div>
      <div className="kpi-card amber"><div className="kpi-icon"><Calendar size={18} /></div><div><div className="kpi-label fw-600">Frozen Embryo Transfer</div><div className="kpi-sub">(FET)</div></div></div>
      <div className="kpi-card teal"><div className="kpi-icon"><FileText size={18} /></div><div><div className="kpi-label fw-600">Fertility Preservation</div><div className="kpi-sub">(Egg / Embryo / Sperm)</div></div></div>
    </div>

    <div className="card" style={{ marginBottom: 16 }}>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Treatment ID</th><th>Patient Name</th><th>Couple ID</th><th>Treatment Type</th><th>Start Date</th><th>Doctor</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {DATA.treatments.map((t) => (
              <tr key={t.id}>
                <td className="fw-600">{t.id}</td>
                <td className="fw-600">{t.patient}</td>
                <td>{t.coupleId}</td>
                <td><TypeBadge type={t.type} /></td>
                <td>{t.startDate}</td>
                <td>{t.doctor}</td>
                <td><StatusBadge status={t.status} /></td>
                <td>
                  <div className="action-group">
                    <button className="action-pill" onClick={() => onToast(`Viewing ${t.id}`)}><Eye size={12} /> View</button>
                    <button className="action-pill" onClick={() => onToast(`Editing ${t.id}`)}><Edit size={12} /> Edit</button>
                    <button className="action-pill" onClick={() => onToast(`Updated status for ${t.id}`)}>Update Status</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="pagination-bar">
        <span>Showing 1 – 5 of 86 treatments</span>
        <div className="page-buttons"><button className="page-btn">←</button><button className="page-btn active">1</button><button className="page-btn">2</button><button className="page-btn">3</button><span>...</span><button className="page-btn">18</button><button className="page-btn">→</button></div>
      </div>
    </div>

    <div className="card" id="create-trt-form" style={{ padding: 18 }}>
      <div className="card-header" style={{ padding: '0 0 12px 0', marginBottom: 14 }}>
        <div className="card-title-wrap"><FileText size={16} /><h2 className="card-title">Create Treatment Plan</h2></div>
      </div>
      <div className="form-grid">
        <div className="form-group col-3"><label className="form-label">Patient Name <span className="req">*</span></label><select className="select-control"><option>Mrs. Lavanya P (UHID-001245)</option></select></div>
        <div className="form-group col-2"><label className="form-label">Couple ID <span className="req">*</span></label><input className="input-control" defaultValue="CPL-00124" /></div>
        <div className="form-group col-3"><label className="form-label">Diagnosis <span className="req">*</span></label><select className="select-control"><option>Tubal Factor Infertility</option><option>PCOS</option></select></div>
        <div className="form-group col-2"><label className="form-label">Treatment Type <span className="req">*</span></label><select className="select-control"><option>IVF</option><option>IUI</option><option>ICSI</option></select></div>
        <div className="form-group col-2"><label className="form-label">Assigned Doctor <span className="req">*</span></label><select className="select-control"><option>Dr. Aravind</option><option>Dr. Sanjay</option></select></div>

        <div className="form-group col-2"><label className="form-label">Treatment Start Date</label><input className="input-control" defaultValue="20 Dec 2026" /></div>
        <div className="form-group col-2"><label className="form-label">Planned Procedure Date</label><input className="input-control" defaultValue="10 Jan 2027" /></div>
        <div className="form-group col-3"><label className="form-label">Treatment Protocol <span className="req">*</span></label><select className="select-control"><option>Antagonist Protocol</option><option>Agonist Protocol</option></select></div>
        <div className="form-group col-2"><label className="form-label">Estimated Cost (₹)</label><input className="input-control" defaultValue="1,50,000" /></div>
        <div className="form-group col-3"><label className="form-label">Consent Status <span className="req">*</span></label><select className="select-control" style={{ background: '#ecfdf5', color: '#15803d', fontWeight: 600 }}><option>Obtained</option><option>Pending</option></select></div>

        <div className="form-group col-6">
          <label className="form-label">Medication Details</label>
          <div style={{ border: '1px solid var(--border)', borderRadius: 8, padding: 10, background: '#fafcff' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1.2fr 1fr', gap: 8, marginBottom: 8 }}>
              <select className="select-control"><option>Follitropin (FSH)</option></select>
              <input className="input-control" defaultValue="225 IU" />
              <select className="select-control"><option>Once Daily</option></select>
              <select className="select-control"><option>10 Days</option></select>
            </div>
            <button className="btn btn-soft-blue btn-sm" onClick={() => onToast('Medication row added')}>+ Add Medication</button>
          </div>
        </div>
        <div className="form-group col-4"><label className="form-label">Doctor's Notes</label><textarea className="textarea-control" defaultValue="Start controlled ovarian stimulation. Monitor follicular response." /></div>
        <div className="form-group col-2"><label className="form-label">Treatment Status <span className="req">*</span></label><select className="select-control" style={{ background: '#fffbeb', color: '#b45309', fontWeight: 600 }}><option>Planned</option><option>Ongoing</option></select></div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 14 }}>
        <button className="btn btn-outline">Cancel</button>
        <button className="btn btn-soft-blue" onClick={() => onToast('Treatment plan saved!')}>Save &amp; Continue</button>
        <button className="btn btn-primary" onClick={() => onToast('Treatment plan created!')}>Save Treatment Plan</button>
      </div>
    </div>
  </>
);
