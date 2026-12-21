import React, { useState } from 'react';
import { Users, UserCheck, Heart, Stethoscope, FileText } from 'lucide-react';
import { Route } from '../components/Topbar';

interface Props {
  onNavigate: (r: Route) => void;
  onToast: (msg: string) => void;
}

export const AddPatientPage: React.FC<Props> = ({ onNavigate, onToast }) => {
  const [openAcc, setOpenAcc] = useState<string | null>(null);

  return (
    <>
      <div className="sub-breadcrumb-row">
        <button className="back-pill" onClick={() => onNavigate('patients')}>← Reproductive Medicine</button>
      </div>

      <div className="page-header">
        <div className="page-title-group">
          <div className="page-icon-circle lavender"><Users size={20} /></div>
          <div>
            <h1 className="page-title">Add New Patient</h1>
            <p className="page-subtitle">Reproductive Medicine – Patient Registration</p>
          </div>
        </div>
      </div>

      <div className="reg-layout">
        <div className="reg-sidebar">
          <button className="reg-step active"><UserCheck size={15} /> Basic Information</button>
          <button className="reg-step" onClick={() => setOpenAcc('partner')}><Users size={15} /> Partner Information</button>
          <button className="reg-step" onClick={() => setOpenAcc('marriage')}><Heart size={15} /> Marriage Details</button>
          <button className="reg-step" onClick={() => setOpenAcc('medical')}><Stethoscope size={15} /> Medical Information</button>
          <button className="reg-step" onClick={() => setOpenAcc('reg')}><FileText size={15} /> Registration Details</button>
        </div>

        <div className="card" style={{ padding: 18 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
            <UserCheck size={16} />
            <h2 className="card-title">Basic Information</h2>
          </div>

          <div className="form-grid">
            <div className="form-group col-4">
              <label className="form-label">Patient Name <span className="req">*</span></label>
              <input className="input-control" placeholder="Enter patient name" />
            </div>
            <div className="form-group col-3">
              <label className="form-label">Date of Birth <span className="req">*</span></label>
              <input type="date" className="input-control" />
            </div>
            <div className="form-group col-2">
              <label className="form-label">Age</label>
              <input className="input-control" placeholder="Auto" readOnly style={{ background: '#f8fafc' }} />
            </div>
            <div className="form-group col-3">
              <label className="form-label">Gender <span className="req">*</span></label>
              <select className="select-control"><option>Select gender</option><option>Female</option><option>Male</option></select>
            </div>

            <div className="form-group col-3">
              <label className="form-label">Blood Group</label>
              <select className="select-control"><option>Select blood group</option><option>O+</option><option>A+</option><option>B+</option><option>AB+</option></select>
            </div>
            <div className="form-group col-3">
              <label className="form-label">Mobile Number <span className="req">*</span></label>
              <input className="input-control" placeholder="Enter mobile number" />
            </div>
            <div className="form-group col-3">
              <label className="form-label">Email</label>
              <input className="input-control" placeholder="Enter email address" />
            </div>
            <div className="form-group col-3">
              <label className="form-label">Occupation</label>
              <input className="input-control" placeholder="Enter occupation" />
            </div>

            <div className="form-group col-12">
              <label className="form-label">Address <span className="req">*</span></label>
              <textarea className="textarea-control" placeholder="Enter full address" />
            </div>
          </div>

          {[
            { id: 'partner', title: 'Partner Information', icon: <Users size={15} /> },
            { id: 'marriage', title: 'Marriage Details', icon: <Heart size={15} /> },
            { id: 'medical', title: 'Medical Information', icon: <Stethoscope size={15} /> },
            { id: 'reg', title: 'Registration Details', icon: <FileText size={15} /> },
          ].map((sec) => (
            <div className="accordion-item" key={sec.id}>
              <div className="accordion-header" onClick={() => setOpenAcc(openAcc === sec.id ? null : sec.id)}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>{sec.icon} {sec.title}</span>
                <span>{openAcc === sec.id ? '⌃' : '⌄'}</span>
              </div>
              {openAcc === sec.id && (
                <div className="accordion-body" style={{ paddingTop: 12 }}>
                  <div className="form-grid">
                    <div className="form-group col-6"><label className="form-label">{sec.title} Notes</label><input className="input-control" placeholder={`Enter ${sec.title.toLowerCase()}`} /></div>
                    <div className="form-group col-6"><label className="form-label">Assigned Doctor</label><select className="select-control"><option>Dr. Aravind</option><option>Dr. Sanjay</option></select></div>
                  </div>
                </div>
              )}
            </div>
          ))}

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 16 }}>
            <button className="btn btn-outline" onClick={() => onNavigate('patients')}>Cancel</button>
            <button className="btn btn-soft-blue" onClick={() => onToast('Saved! Continuing to Partner Information...')}>Save &amp; Continue →</button>
            <button className="btn btn-primary" onClick={() => { onToast('Patient registered successfully!'); onNavigate('patients'); }}>Save</button>
          </div>
        </div>
      </div>
    </>
  );
};
