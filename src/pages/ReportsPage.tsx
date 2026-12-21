import React from 'react';
import { BarChart3, Users, FlaskConical, FileText, Heart, CalendarCheck, Printer } from 'lucide-react';
import { DATA } from '../data';
import { TypeBadge } from '../components/Badges';
import { Route } from '../components/Topbar';

interface Props {
  onNavigate: (r: Route) => void;
  onToast: (msg: string) => void;
}

export const ReportsPage: React.FC<Props> = ({ onNavigate, onToast }) => {
  const renderReportList = (items: string[]) =>
    items.map((item) => (
      <div className="report-link-item" key={item} onClick={() => onToast(`Opening ${item}`)}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600, fontSize: 12.5 }}>
          <FileText size={15} /> <span>{item}</span>
        </div>
        <span style={{ color: 'var(--text-muted)' }}>&gt;</span>
      </div>
    ));

  return (
    <>
      <div className="sub-breadcrumb-row">
        <button className="back-pill" onClick={() => onNavigate('dashboard')}>← Reproductive Medicine</button>
      </div>

      <div className="page-header">
        <div className="page-title-group">
          <div className="page-icon-circle lavender"><BarChart3 size={20} /></div>
          <div>
            <h1 className="page-title">Reports</h1>
            <p className="page-subtitle">Reproductive Medicine Department</p>
          </div>
        </div>
      </div>

      <div className="grid-3">
        <div className="card" style={{ padding: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <div className="kpi-icon" style={{ background: '#eff6ff', color: '#0284c7' }}><Users size={18} /></div>
            <div><div className="card-title">Patient Reports</div><div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Registration, history and doctor-wise reports</div></div>
          </div>
          {renderReportList(['Patient Registration Report', 'Patient History Report', 'Doctor-wise Patient Report'])}
        </div>

        <div className="card" style={{ padding: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <div className="kpi-icon" style={{ background: '#f5f3ff', color: '#7c3aed' }}><FlaskConical size={18} /></div>
            <div><div className="card-title">Investigation Reports</div><div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Hormonal, ultrasound and semen analysis reports</div></div>
          </div>
          {renderReportList(['Hormonal Test Report', 'Ultrasound Report', 'Semen Analysis Report'])}
        </div>

        <div className="card" style={{ padding: 16 }}>
          <div className="card-title-wrap" style={{ marginBottom: 12 }}><FileText size={16} /><h2 className="card-title">Generate Report</h2></div>
          <div className="form-grid">
            <div className="form-group col-6"><label className="form-label">Report Type <span className="req">*</span></label><select className="select-control"><option>IVF Treatment Report</option><option>Hormonal Test Report</option></select></div>
            <div className="form-group col-6"><label className="form-label">Date Range <span className="req">*</span></label><input className="input-control" defaultValue="01 Dec 2026 – 21 Dec 2026" /></div>
            <div className="form-group col-6"><label className="form-label">Doctor</label><select className="select-control"><option>All Doctors</option><option>Dr. Aravind</option></select></div>
            <div className="form-group col-6"><label className="form-label">Treatment Type</label><select className="select-control"><option>All Treatments</option><option>IVF</option><option>IUI</option></select></div>
            <div className="form-group col-6"><label className="form-label">Status</label><select className="select-control"><option>All Status</option></select></div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 14 }}>
            <button className="btn btn-outline">Clear</button>
            <button className="btn btn-primary" onClick={() => onToast('Report generated successfully!')}><BarChart3 size={14} /> Generate Report</button>
          </div>
        </div>
      </div>

      <div className="grid-3">
        <div className="card" style={{ padding: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <div className="kpi-icon" style={{ background: '#ecfdf5', color: '#059669' }}><Heart size={18} /></div>
            <div><div className="card-title">Treatment Reports</div><div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>IVF, IUI, treatment outcome and pregnancy reports</div></div>
          </div>
          {renderReportList(['IVF Treatment Report', 'IUI Treatment Report', 'Treatment Outcome Report', 'Pregnancy Confirmation Report'])}
        </div>

        <div className="card" style={{ padding: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <div className="kpi-icon" style={{ background: '#fffbeb', color: '#d97706' }}><CalendarCheck size={18} /></div>
            <div><div className="card-title">Follow-up Reports</div><div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Appointment and follow-up tracking reports</div></div>
          </div>
          {renderReportList(['Daily Appointment Report', 'Pending Follow-up Report', 'Completed Follow-up Report'])}
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title-wrap">🕒 <h2 className="card-title">Recent Reports</h2></div>
            <button className="view-all-link">View All</button>
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Report Name</th><th>Generated On</th><th>Type</th><th>Actions</th></tr></thead>
              <tbody>
                {DATA.recentReports.map((r, idx) => (
                  <tr key={idx}>
                    <td className="fw-600">{r.name}</td>
                    <td>{r.generatedOn}</td>
                    <td><TypeBadge type={r.type} /></td>
                    <td>
                      <div className="action-group">
                        <button className="action-pill danger" onClick={() => onToast('Downloading PDF')}>PDF</button>
                        <button className="action-pill success" onClick={() => onToast('Downloading Excel')}>XLS</button>
                        <button className="action-pill" onClick={() => window.print()}><Printer size={12} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};
