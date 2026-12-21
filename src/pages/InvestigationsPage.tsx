import React from 'react';
import { FlaskConical, Plus, Download, Printer, Search, Filter, Scan, Stethoscope, Heart, Eye } from 'lucide-react';
import { DATA } from '../data';
import { StatusBadge, TypeBadge } from '../components/Badges';
import { Route } from '../components/Topbar';

interface Props {
  onNavigate: (r: Route) => void;
  onToast: (msg: string) => void;
}

export const InvestigationsPage: React.FC<Props> = ({ onNavigate, onToast }) => (
  <>
    <div className="sub-breadcrumb-row">
      <button className="back-pill" onClick={() => onNavigate('dashboard')}>← Reproductive Medicine</button>
    </div>

    <div className="page-header">
      <div className="page-title-group">
        <div className="page-icon-circle lavender"><FlaskConical size={20} /></div>
        <div>
          <h1 className="page-title">Investigations</h1>
          <p className="page-subtitle">Reproductive Medicine Department</p>
        </div>
      </div>
      <div className="page-actions">
        <button className="btn btn-primary" onClick={() => document.getElementById('add-inv-form')?.scrollIntoView({ behavior: 'smooth' })}><Plus size={14} /> Add Investigation</button>
        <button className="btn btn-outline" onClick={() => onToast('Upload report modal')}><Download size={14} /> Upload Report</button>
        <button className="btn btn-outline" onClick={() => window.print()}><Printer size={14} /> Print</button>
      </div>
    </div>

    <div className="filter-bar">
      <div className="filter-field grow">
        <div className="input-wrap">
          <span className="input-icon"><Search size={14} /></span>
          <input className="input-control with-icon" placeholder="Search by patient name, UHID or couple ID..." />
        </div>
      </div>
      <div className="filter-field" style={{ width: 180 }}><label className="filter-label">Category</label><select className="select-control"><option>All Categories</option><option>Hormonal Test</option><option>Ultrasound</option></select></div>
      <div className="filter-field" style={{ width: 170 }}><label className="filter-label">Status</label><select className="select-control"><option>All Status</option><option>Completed</option><option>Reviewed</option></select></div>
      <div className="filter-field" style={{ width: 180 }}><label className="filter-label">Date Range</label><input className="input-control" placeholder="Select date range" /></div>
      <button className="btn btn-outline btn-icon-only"><Filter size={15} /></button>
    </div>

    <div className="kpi-grid-5">
      <div className="kpi-card purple"><div className="kpi-icon"><FlaskConical size={18} /></div><div><div className="kpi-label fw-600">Hormonal Tests</div><div className="kpi-sub">AMH, FSH, LH, TSH, Prolactin, Estradiol</div></div></div>
      <div className="kpi-card blue"><div className="kpi-icon"><Scan size={18} /></div><div><div className="kpi-label fw-600">Ultrasound</div><div className="kpi-sub">Pelvic Scan, Follicular Study</div></div></div>
      <div className="kpi-card green"><div className="kpi-icon"><Stethoscope size={18} /></div><div><div className="kpi-label fw-600">Male Fertility</div><div className="kpi-sub">Semen Analysis</div></div></div>
      <div className="kpi-card amber"><div className="kpi-icon"><Heart size={18} /></div><div><div className="kpi-label fw-600">Tubal Assessment</div><div className="kpi-sub">HSG</div></div></div>
      <div className="kpi-card pink"><div className="kpi-icon"><FlaskConical size={18} /></div><div><div className="kpi-label fw-600">Other Tests</div><div className="kpi-sub">CBC, Blood Group, Other Tests</div></div></div>
    </div>

    <div className="card" style={{ marginBottom: 16 }}>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>#</th><th>UHID</th><th>Patient Name</th><th>Category</th><th>Test Name</th>
              <th>Ordered By</th><th>Ordered Date</th><th>Sample Date</th><th>Result Date</th>
              <th>Result / Value</th><th>Status</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {DATA.investigations.map((i) => (
              <tr key={i.no}>
                <td>{i.no}</td>
                <td className="fw-600">{i.uhid}</td>
                <td className="fw-600">{i.patient}</td>
                <td><TypeBadge type={i.category} /></td>
                <td>{i.test}</td>
                <td>{i.orderedBy}</td>
                <td>{i.orderedDate}</td>
                <td>{i.sampleDate}</td>
                <td>{i.resultDate}</td>
                <td className="fw-600">{i.result}</td>
                <td><StatusBadge status={i.status} /></td>
                <td>
                  <div className="action-group">
                    <button className="action-pill" onClick={() => onToast(`Viewing ${i.test}`)}><Eye size={12} /> View</button>
                    <button className="action-pill" onClick={() => onToast(`Upload report for ${i.test}`)}>Upload</button>
                    <button className="action-pill" onClick={() => window.print()}><Printer size={12} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="pagination-bar">
        <span>Showing 1 – 5 of 120 investigations</span>
        <div className="page-buttons">
          <button className="page-btn">←</button><button className="page-btn active">1</button><button className="page-btn">2</button><button className="page-btn">3</button><button className="page-btn">4</button><button className="page-btn">5</button><span>...</span><button className="page-btn">24</button><button className="page-btn">→</button>
        </div>
      </div>
    </div>

    <div className="card" id="add-inv-form" style={{ padding: 18 }}>
      <div className="card-header" style={{ padding: '0 0 12px 0', marginBottom: 14 }}>
        <div className="card-title-wrap"><FlaskConical size={16} /><h2 className="card-title">Add Investigation</h2></div>
      </div>
      <div className="form-grid">
        <div className="form-group col-3"><label className="form-label">Patient Name <span className="req">*</span></label><select className="select-control"><option>Mrs. Lavanya P (UHID-001245)</option></select></div>
        <div className="form-group col-2"><label className="form-label">Couple ID</label><input className="input-control" defaultValue="CPL-00124" readOnly style={{ background: '#f8fafc' }} /></div>
        <div className="form-group col-3"><label className="form-label">Investigation Category <span className="req">*</span></label><select className="select-control"><option>Hormonal Test</option><option>Ultrasound</option></select></div>
        <div className="form-group col-2"><label className="form-label">Test Name <span className="req">*</span></label><select className="select-control"><option>FSH</option><option>AMH</option><option>LH</option></select></div>
        <div className="form-group col-2"><label className="form-label">Ordered By <span className="req">*</span></label><select className="select-control"><option>Dr. Aravind</option><option>Dr. Sanjay</option></select></div>

        <div className="form-group col-2"><label className="form-label">Ordered Date <span className="req">*</span></label><input className="input-control" defaultValue="21 Dec 2026" /></div>
        <div className="form-group col-2"><label className="form-label">Sample Collection Date</label><input className="input-control" defaultValue="21 Dec 2026" /></div>
        <div className="form-group col-2"><label className="form-label">Result Date</label><input className="input-control" defaultValue="22 Dec 2026" /></div>
        <div className="form-group col-2"><label className="form-label">Result / Value</label><input className="input-control" defaultValue="6.4 mIU/mL" /></div>
        <div className="form-group col-2"><label className="form-label">Reference Range</label><input className="input-control" defaultValue="3.5 – 12.5 mIU/mL" /></div>
        <div className="form-group col-2"><label className="form-label">Status <span className="req">*</span></label><select className="select-control" style={{ background: '#ecfdf5', color: '#15803d', fontWeight: 600 }}><option>Completed</option><option>Pending</option></select></div>

        <div className="form-group col-3"><label className="form-label">Report Attachment</label><div className="input-control" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', borderStyle: 'dashed', color: 'var(--text-muted)', cursor: 'pointer' }}>📎 Upload Report (PDF/JPG/PNG)</div></div>
        <div className="form-group col-3"><label className="form-label">Reviewed By</label><select className="select-control"><option>Dr. Sanjay</option><option>Dr. Aravind</option></select></div>
        <div className="form-group col-6"><label className="form-label">Doctor's Remarks</label><input className="input-control" defaultValue="Within normal range." /></div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 14 }}>
        <button className="btn btn-outline">Cancel</button>
        <button className="btn btn-soft-blue" onClick={() => onToast('Investigation saved!')}>Save &amp; Continue</button>
        <button className="btn btn-primary" onClick={() => onToast('Investigation saved!')}>Save Investigation</button>
      </div>
    </div>
  </>
);
