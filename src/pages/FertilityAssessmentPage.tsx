import React from 'react';
import { Users, UserCheck, Stethoscope } from 'lucide-react';
import { StatusBadge, TypeBadge } from '../components/Badges';
import { Route } from '../components/Topbar';

interface Props {
  onNavigate: (r: Route) => void;
  onToast: (msg: string) => void;
}

export const FertilityAssessmentPage: React.FC<Props> = ({ onNavigate, onToast }) => (
  <>
    <div className="sub-breadcrumb-row">
      <button className="back-pill" onClick={() => onNavigate('patients')}>← Reproductive Medicine</button>
    </div>

    <div className="page-header">
      <div className="page-title-group">
        <div className="page-icon-circle lavender"><Users size={20} /></div>
        <div>
          <h1 className="page-title">Fertility Assessment</h1>
          <p className="page-subtitle">Reproductive Medicine Department</p>
        </div>
      </div>
    </div>

    <div className="patient-banner">
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div className="page-icon-circle blue"><UserCheck size={18} /></div>
        <div>
          <div className="fw-600" style={{ fontSize: 14 }}>Mrs. Lavanya P</div>
          <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>UHID: UHID-001245 &nbsp;|&nbsp; Couple ID: CPL-00124</div>
        </div>
      </div>
      <div><div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Age</div><div className="fw-600">32 Years</div></div>
      <div><div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Partner</div><div className="fw-600">Mr. Prakash K</div></div>
      <div><div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Treatment</div><div><TypeBadge type="IVF" /></div></div>
      <div><div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Status</div><div><StatusBadge status="Under Assessment" /></div></div>
    </div>

    <div className="tab-row">
      <div className="tab-pills">
        <button className="tab-pill active">♀ Female Fertility Assessment</button>
        <button className="tab-pill">♂ Male Fertility Assessment</button>
        <button className="tab-pill"><Stethoscope size={14} /> Clinical Examination</button>
      </div>
      <button className="btn btn-outline" onClick={() => onToast('Viewing assessment history')}>🕒 View History</button>
    </div>

    <div className="grid-3">
      <div className="card" style={{ padding: 16 }}>
        <h3 className="card-title" style={{ marginBottom: 12, color: '#7e22ce' }}>♀ Female Fertility Assessment</h3>
        <div className="form-grid">
          <div className="form-group col-6">
            <label className="form-label">Menstrual History <span className="req">*</span></label>
            <div style={{ display: 'flex', gap: 12, paddingTop: 6 }}>
              <label><input type="radio" name="mh" defaultChecked /> Regular</label>
              <label><input type="radio" name="mh" /> Irregular</label>
            </div>
          </div>
          <div className="form-group col-6">
            <label className="form-label">LMP (Last Menstrual Period) <span className="req">*</span></label>
            <input className="input-control" defaultValue="10 Dec 2026" />
          </div>
          <div className="form-group col-6"><label className="form-label">Cycle Length (Days) <span className="req">*</span></label><input className="input-control" defaultValue="28" /></div>
          <div className="form-group col-6"><label className="form-label">Menstrual Duration (Days) <span className="req">*</span></label><input className="input-control" defaultValue="5" /></div>
          <div className="form-group col-12">
            <label className="form-label">Obstetric History (G / P / A / L) <span className="req">*</span></label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 6 }}>
              <input className="input-control" defaultValue="G 1" />
              <input className="input-control" defaultValue="P 0" />
              <input className="input-control" defaultValue="A 1" />
              <input className="input-control" defaultValue="L 0" />
            </div>
          </div>
          <div className="form-group col-6">
            <label className="form-label">Previous Pregnancy <span className="req">*</span></label>
            <div style={{ display: 'flex', gap: 12, paddingTop: 4 }}><label><input type="radio" name="pp" defaultChecked /> Yes</label><label><input type="radio" name="pp" /> No</label></div>
          </div>
          <div className="form-group col-6">
            <label className="form-label">Previous Miscarriage <span className="req">*</span></label>
            <div style={{ display: 'flex', gap: 12, paddingTop: 4 }}><label><input type="radio" name="pm" defaultChecked /> Yes</label><label><input type="radio" name="pm" /> No</label></div>
          </div>
          <div className="form-group col-12"><label className="form-label">Gynecological History <span className="req">*</span></label><textarea className="textarea-control" defaultValue="PCOS – under treatment. No other major gynecological issues." /></div>
          <div className="form-group col-12"><label className="form-label">Previous Infertility Treatment</label><textarea className="textarea-control" defaultValue="Ovulation induction for 3 cycles (2024) – no conception." /></div>
        </div>
      </div>

      <div className="card" style={{ padding: 16 }}>
        <h3 className="card-title" style={{ marginBottom: 12, color: '#0284c7' }}>♂ Male Fertility Assessment</h3>
        <div className="form-grid">
          <div className="form-group col-12"><label className="form-label">Reproductive History <span className="req">*</span></label><textarea className="textarea-control" defaultValue="No known reproductive disorders." /></div>
          <div className="form-group col-12"><label className="form-label">Previous Medical Conditions</label><input className="input-control" defaultValue="Nil." /></div>
          <div className="form-group col-12"><label className="form-label">Previous Surgery</label><input className="input-control" defaultValue="Appendectomy – 2018." /></div>
          <div className="form-group col-4"><label className="form-label">Sexual History</label><select className="select-control"><option>Normal</option></select></div>
          <div className="form-group col-4"><label className="form-label">Smoking History</label><select className="select-control"><option>No</option><option>Yes</option></select></div>
          <div className="form-group col-4"><label className="form-label">Alcohol History</label><select className="select-control"><option>Occasional</option><option>No</option></select></div>
          <div className="form-group col-12"><label className="form-label">Previous Fertility Treatment</label><input className="input-control" defaultValue="Nil." /></div>
          <div className="form-group col-12"><label className="form-label">Urological Examination</label><input className="input-control" defaultValue="Normal findings." /></div>
          <div className="form-group col-12"><label className="form-label">Doctor's Notes</label><textarea className="textarea-control" defaultValue="Semen analysis advised." /></div>
        </div>
      </div>

      <div className="card" style={{ padding: 16 }}>
        <h3 className="card-title" style={{ marginBottom: 12, color: '#0d9488', display: 'flex', alignItems: 'center', gap: 6 }}><Stethoscope size={16} /> Clinical Examination</h3>
        <div className="form-grid">
          <div className="form-group col-4"><label className="form-label">Height (cm) <span className="req">*</span></label><input className="input-control" defaultValue="162" /></div>
          <div className="form-group col-4"><label className="form-label">Weight (kg) <span className="req">*</span></label><input className="input-control" defaultValue="58" /></div>
          <div className="form-group col-4"><label className="form-label">BMI</label><input className="input-control fw-600" defaultValue="22.1" style={{ background: '#eff6ff', color: '#1a73e8' }} readOnly /></div>
          <div className="form-group col-6"><label className="form-label">Blood Pressure (mmHg) <span className="req">*</span></label><input className="input-control" defaultValue="110 / 70" /></div>
          <div className="form-group col-12"><label className="form-label">General Examination</label><input className="input-control" defaultValue="Conscious, oriented, no pallor, no edema." /></div>
          <div className="form-group col-12"><label className="form-label">Pelvic Examination</label><textarea className="textarea-control" defaultValue="Uterus normal in size. No adnexal masses." /></div>
          <div className="form-group col-12"><label className="form-label">Clinical Findings</label><textarea className="textarea-control" defaultValue="No significant findings." /></div>
          <div className="form-group col-5"><label className="form-label">Diagnosis <span className="req">*</span></label><select className="select-control"><option>Primary Infertility</option><option>Secondary Infertility</option></select></div>
          <div className="form-group col-7"><label className="form-label">Doctor's Remarks</label><textarea className="textarea-control" defaultValue="Proceed with investigations (AMH, FSH, LH, USG)." /></div>
        </div>
      </div>
    </div>

    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
      <button className="btn btn-outline" onClick={() => onNavigate('patients')}>Cancel</button>
      <button className="btn btn-soft-blue" onClick={() => onToast('Assessment updated!')}>Update</button>
      <button className="btn btn-primary" onClick={() => { onToast('Assessment saved!'); onNavigate('investigations'); }}>Save Assessment</button>
    </div>
  </>
);
