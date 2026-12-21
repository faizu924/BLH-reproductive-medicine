import React from 'react';
import {
  CalendarCheck, UserCheck, BedDouble, FileText, Scan, Plus, Search, Eye, Printer, Download, CheckCircle2
} from 'lucide-react';
import { DATA } from '../data';
import { StatusBadge, TypeBadge } from '../components/Badges';
import { Route } from '../components/Topbar';

interface Props {
  onNavigate: (r: Route) => void;
  onToast: (msg: string) => void;
}

/* 1. FOLLOW-UPS PAGE */
export const FollowupsPage: React.FC<Props> = ({ onNavigate, onToast }) => (
  <>
    <div className="sub-breadcrumb-row">
      <button className="back-pill" onClick={() => onNavigate('dashboard')}>← Reproductive Medicine</button>
    </div>
    <div className="page-header">
      <div className="page-title-group">
        <div className="page-icon-circle lavender"><CalendarCheck size={20} /></div>
        <div>
          <h1 className="page-title">Follow-ups</h1>
          <p className="page-subtitle">Reproductive Medicine – Patient Follow-up Tracking</p>
        </div>
      </div>
      <div className="page-actions">
        <button className="btn btn-primary" onClick={() => onToast('New follow-up scheduled')}><Plus size={14} /> Schedule Follow-up</button>
      </div>
    </div>

    <div className="kpi-grid-5">
      <div className="kpi-card blue"><div className="kpi-icon"><CalendarCheck size={18} /></div><div><div className="kpi-label">Due Today</div><div className="kpi-value">12</div></div></div>
      <div className="kpi-card green"><div className="kpi-icon"><CheckCircle2 size={18} /></div><div><div className="kpi-label">Completed</div><div className="kpi-value">24</div></div></div>
      <div className="kpi-card amber"><div className="kpi-icon"><CalendarCheck size={18} /></div><div><div className="kpi-label">Upcoming (7 Days)</div><div className="kpi-value">38</div></div></div>
      <div className="kpi-card pink"><div className="kpi-icon"><CalendarCheck size={18} /></div><div><div className="kpi-label">Overdue</div><div className="kpi-value">4</div></div></div>
      <div className="kpi-card purple"><div className="kpi-icon"><UserCheck size={18} /></div><div><div className="kpi-label">Pregnancy Follow-ups</div><div className="kpi-value">19</div></div></div>
    </div>

    <div className="card">
      <div className="card-header">
        <div className="card-title-wrap"><CalendarCheck size={16} /><h2 className="card-title">Follow-up Schedule</h2></div>
        <button className="btn btn-outline btn-sm" onClick={() => onToast('Exported follow-up list')}><Download size={13} /> Export</button>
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
                <td><TypeBadge type={f.type} /></td>
                <td>{f.doctor}</td>
                <td>{f.next}</td>
                <td><StatusBadge status={f.status} /></td>
                <td>
                  <div className="action-group">
                    <button className="action-pill" onClick={() => onNavigate('fertility-assessment')}><Eye size={12} /> View</button>
                    <button className="action-pill success" onClick={() => onToast(`Marked ${f.patient} as completed`)}>✓ Complete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </>
);

/* 2. OPD PAGE */
export const OpdPage: React.FC<Props> = ({ onNavigate, onToast }) => {
  const opdQueue = [
    { token: 'OPD-101', uhid: 'UHID-001245', patient: 'Mrs. Lavanya P', doctor: 'Dr. Aravind', visitType: 'IVF Cycle Monitoring', bp: '110/70', weight: '58 kg', status: 'Completed' },
    { token: 'OPD-102', uhid: 'UHID-001244', patient: 'Mrs. Monisha A', doctor: 'Dr. Sanjay', visitType: 'Follicular Scan Review', bp: '118/76', weight: '62 kg', status: 'In Progress' },
    { token: 'OPD-103', uhid: 'UHID-001243', patient: 'Mrs. Divya R', doctor: 'Dr. Aravind', visitType: 'Initial Fertility Consult', bp: '120/80', weight: '64 kg', status: 'Scheduled' },
    { token: 'OPD-104', uhid: 'UHID-001242', patient: 'Mrs. Keerthi M', doctor: 'Dr. Sanjay', visitType: 'Hormone Report Review', bp: '112/72', weight: '55 kg', status: 'Scheduled' },
  ];

  return (
    <>
      <div className="sub-breadcrumb-row">
        <button className="back-pill" onClick={() => onNavigate('dashboard')}>← Reproductive Medicine</button>
      </div>
      <div className="page-header">
        <div className="page-title-group">
          <div className="page-icon-circle blue"><UserCheck size={20} /></div>
          <div>
            <h1 className="page-title">OPD – Outpatient Department</h1>
            <p className="page-subtitle">Reproductive Medicine Consultation Queue &amp; Vitals</p>
          </div>
        </div>
        <div className="page-actions">
          <button className="btn btn-primary" onClick={() => onToast('New OPD token generated')}><Plus size={14} /> New OPD Visit</button>
        </div>
      </div>

      <div className="kpi-grid-5">
        <div className="kpi-card blue"><div className="kpi-icon"><UserCheck size={18} /></div><div><div className="kpi-label">Total OPD Today</div><div className="kpi-value">42</div></div></div>
        <div className="kpi-card green"><div className="kpi-icon"><CheckCircle2 size={18} /></div><div><div className="kpi-label">Consulted</div><div className="kpi-value">29</div></div></div>
        <div className="kpi-card amber"><div className="kpi-icon"><UserCheck size={18} /></div><div><div className="kpi-label">Waiting</div><div className="kpi-value">10</div></div></div>
        <div className="kpi-card purple"><div className="kpi-icon"><UserCheck size={18} /></div><div><div className="kpi-label">In Consultation</div><div className="kpi-value">3</div></div></div>
        <div className="kpi-card teal"><div className="kpi-icon"><UserCheck size={18} /></div><div><div className="kpi-label">Avg Wait Time</div><div className="kpi-value">14 min</div></div></div>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-title-wrap"><UserCheck size={16} /><h2 className="card-title">Today's OPD Queue</h2></div>
        </div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Token</th><th>UHID</th><th>Patient Name</th><th>Doctor</th><th>Visit Type</th><th>BP</th><th>Weight</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {opdQueue.map((o) => (
                <tr key={o.token}>
                  <td className="fw-600">{o.token}</td>
                  <td>{o.uhid}</td>
                  <td className="fw-600">{o.patient}</td>
                  <td>{o.doctor}</td>
                  <td>{o.visitType}</td>
                  <td>{o.bp}</td>
                  <td>{o.weight}</td>
                  <td><StatusBadge status={o.status} /></td>
                  <td>
                    <div className="action-group">
                      <button className="action-pill" onClick={() => onNavigate('fertility-assessment')}><Eye size={12} /> Case Sheet</button>
                      <button className="action-pill success" onClick={() => onToast(`Completed ${o.token}`)}>✓ Done</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

/* 3. IPD PAGE */
export const IpdPage: React.FC<Props> = ({ onNavigate, onToast }) => {
  const ipdList = [
    { admId: 'IPD-2041', uhid: 'UHID-001245', patient: 'Mrs. Lavanya P', ward: 'IVF Recovery – Bed 02', procedure: 'Ovum Pick-Up (OPU)', doctor: 'Dr. Aravind', admDate: '21 Dec 2026', status: 'Ongoing' },
    { admId: 'IPD-2040', uhid: 'UHID-001243', patient: 'Mrs. Divya R', ward: 'Daycare Suite – Bed 04', procedure: 'Embryo Transfer (ET)', doctor: 'Dr. Aravind', admDate: '21 Dec 2026', status: 'Completed' },
    { admId: 'IPD-2039', uhid: 'UHID-001242', patient: 'Mrs. Keerthi M', ward: 'Gynec Ward – Room 108', procedure: 'Diagnostic Laparoscopy', doctor: 'Dr. Sanjay', admDate: '20 Dec 2026', status: 'Ongoing' },
  ];

  return (
    <>
      <div className="sub-breadcrumb-row">
        <button className="back-pill" onClick={() => onNavigate('dashboard')}>← Reproductive Medicine</button>
      </div>
      <div className="page-header">
        <div className="page-title-group">
          <div className="page-icon-circle lavender"><BedDouble size={20} /></div>
          <div>
            <h1 className="page-title">IPD – Inpatient &amp; Daycare</h1>
            <p className="page-subtitle">OPU, Embryo Transfer &amp; Surgical Admissions</p>
          </div>
        </div>
        <div className="page-actions">
          <button className="btn btn-primary" onClick={() => onToast('New IPD admission form')}><Plus size={14} /> Admit Patient</button>
        </div>
      </div>

      <div className="kpi-grid-5">
        <div className="kpi-card purple"><div className="kpi-icon"><BedDouble size={18} /></div><div><div className="kpi-label">Occupied Beds</div><div className="kpi-value">14 / 20</div></div></div>
        <div className="kpi-card blue"><div className="kpi-icon"><BedDouble size={18} /></div><div><div className="kpi-label">Daycare OPU/ET</div><div className="kpi-value">6</div></div></div>
        <div className="kpi-card green"><div className="kpi-icon"><CheckCircle2 size={18} /></div><div><div className="kpi-label">Discharged Today</div><div className="kpi-value">4</div></div></div>
        <div className="kpi-card amber"><div className="kpi-icon"><BedDouble size={18} /></div><div><div className="kpi-label">OT Scheduled</div><div className="kpi-value">3</div></div></div>
        <div className="kpi-card teal"><div className="kpi-icon"><BedDouble size={18} /></div><div><div className="kpi-label">Available Beds</div><div className="kpi-value">6</div></div></div>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-title-wrap"><BedDouble size={16} /><h2 className="card-title">Current Inpatients &amp; Daycare</h2></div>
        </div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Admission ID</th><th>UHID</th><th>Patient Name</th><th>Ward / Bed</th><th>Procedure</th><th>Doctor</th><th>Admission Date</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {ipdList.map((i) => (
                <tr key={i.admId}>
                  <td className="fw-600">{i.admId}</td>
                  <td>{i.uhid}</td>
                  <td className="fw-600">{i.patient}</td>
                  <td>{i.ward}</td>
                  <td>{i.procedure}</td>
                  <td>{i.doctor}</td>
                  <td>{i.admDate}</td>
                  <td><StatusBadge status={i.status} /></td>
                  <td>
                    <div className="action-group">
                      <button className="action-pill" onClick={() => onToast(`Viewing ${i.admId}`)}><Eye size={12} /> Chart</button>
                      <button className="action-pill" onClick={() => onToast(`Discharge summary for ${i.patient}`)}>Discharge</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

/* 4. BILLINGS PAGE */
export const BillingsPage: React.FC<Props> = ({ onNavigate, onToast }) => {
  const invoices = [
    { inv: 'INV-2026-0891', uhid: 'UHID-001245', patient: 'Mrs. Lavanya P', service: 'IVF Cycle Package (Phase 1)', amount: '₹1,50,000', paid: '₹1,00,000', date: '21 Dec 2026', status: 'Pending' },
    { inv: 'INV-2026-0890', uhid: 'UHID-001244', patient: 'Mrs. Monisha A', service: 'IUI Procedure + Follicular Scan', amount: '₹18,500', paid: '₹18,500', date: '21 Dec 2026', status: 'Completed' },
    { inv: 'INV-2026-0889', uhid: 'UHID-001243', patient: 'Mrs. Divya R', service: 'AMH & Hormonal Panel', amount: '₹4,200', paid: '₹4,200', date: '20 Dec 2026', status: 'Completed' },
  ];

  return (
    <>
      <div className="sub-breadcrumb-row">
        <button className="back-pill" onClick={() => onNavigate('dashboard')}>← Reproductive Medicine</button>
      </div>
      <div className="page-header">
        <div className="page-title-group">
          <div className="page-icon-circle blue"><FileText size={20} /></div>
          <div>
            <h1 className="page-title">Billings &amp; Invoices</h1>
            <p className="page-subtitle">Reproductive Medicine Packages, Lab &amp; Consultation Billing</p>
          </div>
        </div>
        <div className="page-actions">
          <button className="btn btn-primary" onClick={() => onToast('Create new invoice')}><Plus size={14} /> Create Invoice</button>
        </div>
      </div>

      <div className="kpi-grid-5">
        <div className="kpi-card green"><div className="kpi-icon"><FileText size={18} /></div><div><div className="kpi-label">Today's Collection</div><div className="kpi-value">₹2,45,800</div></div></div>
        <div className="kpi-card blue"><div className="kpi-icon"><FileText size={18} /></div><div><div className="kpi-label">IVF Packages</div><div className="kpi-value">₹1,80,000</div></div></div>
        <div className="kpi-card amber"><div className="kpi-icon"><FileText size={18} /></div><div><div className="kpi-label">Pending Dues</div><div className="kpi-value">₹50,000</div></div></div>
        <div className="kpi-card purple"><div className="kpi-icon"><FileText size={18} /></div><div><div className="kpi-label">Invoices Today</div><div className="kpi-value">26</div></div></div>
        <div className="kpi-card teal"><div className="kpi-icon"><FileText size={18} /></div><div><div className="kpi-label">Insurance Claims</div><div className="kpi-value">4</div></div></div>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-title-wrap"><FileText size={16} /><h2 className="card-title">Recent Invoices</h2></div>
        </div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Invoice No</th><th>UHID</th><th>Patient Name</th><th>Service / Package</th><th>Total Amount</th><th>Paid</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {invoices.map((b) => (
                <tr key={b.inv}>
                  <td className="fw-600">{b.inv}</td>
                  <td>{b.uhid}</td>
                  <td className="fw-600">{b.patient}</td>
                  <td>{b.service}</td>
                  <td className="fw-600">{b.amount}</td>
                  <td>{b.paid}</td>
                  <td>{b.date}</td>
                  <td><StatusBadge status={b.status} /></td>
                  <td>
                    <div className="action-group">
                      <button className="action-pill" onClick={() => onToast(`Viewing ${b.inv}`)}><Eye size={12} /> View</button>
                      <button className="action-pill" onClick={() => window.print()}><Printer size={12} /> Print</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

/* 5. RADIOLOGY PAGE */
export const RadiologyPage: React.FC<Props> = ({ onNavigate, onToast }) => {
  const scans = [
    { id: 'RAD-501', uhid: 'UHID-001245', patient: 'Mrs. Lavanya P', scan: 'Follicular Study (Day 10)', doctor: 'Dr. Aravind', date: '21 Dec 2026', findings: 'Lead follicle 18mm (Rt Ovary)', status: 'Completed' },
    { id: 'RAD-502', uhid: 'UHID-001244', patient: 'Mrs. Monisha A', scan: 'TVS Pelvic Ultrasound', doctor: 'Dr. Sanjay', date: '21 Dec 2026', findings: 'Endometrium 8.5mm trilaminar', status: 'Reviewed' },
    { id: 'RAD-503', uhid: 'UHID-001242', patient: 'Mrs. Keerthi M', scan: 'Hysterosalpingography (HSG)', doctor: 'Dr. Sanjay', date: '21 Dec 2026', findings: 'Awaiting radiologist report', status: 'Pending' },
  ];

  return (
    <>
      <div className="sub-breadcrumb-row">
        <button className="back-pill" onClick={() => onNavigate('dashboard')}>← Reproductive Medicine</button>
      </div>
      <div className="page-header">
        <div className="page-title-group">
          <div className="page-icon-circle blue"><Scan size={20} /></div>
          <div>
            <h1 className="page-title">Radiology &amp; Ultrasound</h1>
            <p className="page-subtitle">Follicular Monitoring, Pelvic Scans &amp; HSG</p>
          </div>
        </div>
        <div className="page-actions">
          <button className="btn btn-primary" onClick={() => onToast('New scan order created')}><Plus size={14} /> Order Scan</button>
        </div>
      </div>

      <div className="filter-bar">
        <div className="filter-field grow">
          <div className="input-wrap">
            <span className="input-icon"><Search size={14} /></span>
            <input className="input-control with-icon" placeholder="Search by patient name, UHID or scan ID..." />
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-title-wrap"><Scan size={16} /><h2 className="card-title">Ultrasound &amp; Imaging Queue</h2></div>
        </div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Scan ID</th><th>UHID</th><th>Patient Name</th><th>Scan / Study</th><th>Ordered By</th><th>Date</th><th>Key Findings</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {scans.map((s) => (
                <tr key={s.id}>
                  <td className="fw-600">{s.id}</td>
                  <td>{s.uhid}</td>
                  <td className="fw-600">{s.patient}</td>
                  <td>{s.scan}</td>
                  <td>{s.doctor}</td>
                  <td>{s.date}</td>
                  <td>{s.findings}</td>
                  <td><StatusBadge status={s.status} /></td>
                  <td>
                    <div className="action-group">
                      <button className="action-pill" onClick={() => onToast(`Viewing scan ${s.id}`)}><Eye size={12} /> View</button>
                      <button className="action-pill" onClick={() => window.print()}><Printer size={12} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};
