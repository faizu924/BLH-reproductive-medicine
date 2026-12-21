let currentRoute = 'dashboard';
let selectedPatient = DATA.patients[0];

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => el.classList.add('hidden'), 2600);
}

function statusBadge(status) {
  const map = {
    Completed: 'badge-green',
    Confirmed: 'badge-green',
    Active: 'badge-green',
    Obtained: 'badge-green',
    Due: 'badge-green',
    Ongoing: 'badge-blue',
    'In Progress': 'badge-blue',
    Scheduled: 'badge-blue',
    Reviewed: 'badge-blue',
    'Sample Collected': 'badge-blue',
    'Under Assessment': 'badge-blue',
    Next: 'badge-amber',
    Pending: 'badge-amber',
    Planned: 'badge-amber',
    Ordered: 'badge-amber',
    Inactive: 'badge-red',
    Cancelled: 'badge-red',
    Overdue: 'badge-red'
  };
  return `<span class="badge ${map[status] || 'badge-blue'}">${status}</span>`;
}

function typeBadge(type) {
  const map = {
    IVF: 'badge-purple',
    IUI: 'badge-green',
    ICSI: 'badge-green',
    'Ovulation Induction': 'badge-purple',
    'Frozen Embryo Transfer': 'badge-amber',
    'Hormonal Test': 'badge-purple',
    Ultrasound: 'badge-blue',
    'Male Fertility': 'badge-green',
    'Tubal Assessment': 'badge-amber',
    'Other Tests': 'badge-pink',
    'Initial Consultation': 'badge-purple',
    'Ultrasound / Scan': 'badge-blue',
    'IVF Follow-up': 'badge-green',
    'Fertility Assessment': 'badge-amber',
    'Pregnancy Follow-up': 'badge-pink',
    Treatment: 'badge-green',
    Investigation: 'badge-purple',
    'Follow-up': 'badge-amber',
    Patient: 'badge-blue'
  };
  return `<span class="badge ${map[type] || 'badge-blue'}">${type}</span>`;
}

function navigate(route, navTab = null) {
  currentRoute = route;
  const activeTab = navTab || (
    ['add-patient', 'fertility-assessment', 'investigations', 'treatments'].includes(route)
      ? 'patients'
      : route === 'followups'
      ? 'appointments'
      : route
  );

  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.route === activeTab);
  });

  const main = document.getElementById('main-content');
  switch (route) {
    case 'dashboard': main.innerHTML = renderDashboard(); break;
    case 'patients': main.innerHTML = renderPatients(); break;
    case 'add-patient': main.innerHTML = renderAddPatient(); break;
    case 'fertility-assessment': main.innerHTML = renderFertilityAssessment(); break;
    case 'investigations':
    case 'laboratory': main.innerHTML = renderInvestigations(); break;
    case 'treatments': main.innerHTML = renderTreatments(); break;
    case 'appointments':
    case 'followups': main.innerHTML = renderAppointments(route === 'followups' ? 'followups' : 'appointments'); break;
    case 'reports': main.innerHTML = renderReports(); break;
    default: main.innerHTML = renderDashboard(); break;
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* 1. DASHBOARD */
function renderDashboard() {
  return `
    <div class="sub-breadcrumb-row">
      <button class="back-link" onclick="showToast('All Departments view')">← All Departments</button>
      <div class="clock-display">
        ${icon('calendar', 14)}
        <span>Monday, 21 December 2026 &nbsp;<strong>10:48:43 am</strong></span>
      </div>
    </div>

    <div class="page-header">
      <div class="page-title-group">
        <div class="page-icon-circle pink">${icon('heart', 20)}</div>
        <div>
          <h1 class="page-title">Reproductive Medicine</h1>
          <p class="page-subtitle">Department Dashboard</p>
        </div>
      </div>
      <div class="page-actions">
        <button class="btn btn-primary" onclick="navigate('add-patient')">${icon('plus', 14)} Add Patient</button>
        <button class="btn btn-coral" onclick="navigate('appointments')">${icon('calendar', 14)} Book Appointment</button>
      </div>
    </div>

    <div class="filter-bar">
      <div class="filter-field grow">
        <div class="input-wrap">
          <span class="input-icon">${icon('search', 14)}</span>
          <input class="input-control with-icon" placeholder="Search patient..." />
        </div>
      </div>
      <div class="filter-field" style="width:210px">
        <label class="filter-label">UHID</label>
        <div class="input-wrap">
          <span class="input-icon">${icon('search', 14)}</span>
          <input class="input-control with-icon" placeholder="Type UHID number..." />
        </div>
      </div>
      <div class="filter-field" style="width:200px">
        <label class="filter-label">Doctor</label>
        <select class="select-control">
          <option>All Doctors</option>
          <option>Dr. Aravind</option>
          <option>Dr. Sanjay</option>
        </select>
      </div>
      <div class="filter-field" style="width:200px">
        <label class="filter-label">Treatment</label>
        <select class="select-control">
          <option>All Treatments</option>
          <option>IVF</option>
          <option>IUI</option>
          <option>ICSI</option>
        </select>
      </div>
      <button class="btn btn-outline btn-icon-only" title="Filter">${icon('filter', 15)}</button>
    </div>

    <div class="kpi-grid-6">
      <div class="kpi-card blue">
        <div class="kpi-icon">${icon('users', 20)}</div>
        <div><div class="kpi-label">Total Patients</div><div class="kpi-value">1,240</div></div>
      </div>
      <div class="kpi-card purple">
        <div class="kpi-icon">${icon('user-check', 20)}</div>
        <div><div class="kpi-label">New Patients Today</div><div class="kpi-value">28</div></div>
      </div>
      <div class="kpi-card green">
        <div class="kpi-icon">${icon('stethoscope', 20)}</div>
        <div><div class="kpi-label">Active Treatments</div><div class="kpi-value">312</div></div>
      </div>
      <div class="kpi-card pink">
        <div class="kpi-icon">${icon('flask', 20)}</div>
        <div><div class="kpi-label">IVF Patients</div><div class="kpi-value">146</div></div>
      </div>
      <div class="kpi-card amber">
        <div class="kpi-icon">${icon('heart', 20)}</div>
        <div><div class="kpi-label">IUI Patients</div><div class="kpi-value">98</div></div>
      </div>
      <div class="kpi-card teal">
        <div class="kpi-icon">${icon('calendar-check', 20)}</div>
        <div><div class="kpi-label">Pregnancy Confirmed</div><div class="kpi-value">76</div></div>
      </div>
    </div>

    <div class="grid-2">
      <div class="card">
        <div class="card-header">
          <div class="card-title-wrap">${icon('calendar', 16)}<h2 class="card-title">Today's Appointments</h2></div>
          <button class="view-all-link" onclick="navigate('appointments')">View All &gt;</button>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Patient</th><th>Time</th><th>Doctor</th><th>Status</th></tr></thead>
            <tbody>
              ${DATA.todayAppointments.map(a => `
                <tr>
                  <td class="fw-600">${a.patient}</td>
                  <td>${a.time}</td>
                  <td>${a.doctor}</td>
                  <td>${statusBadge(a.status)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div class="card-title-wrap">${icon('users', 16)}<h2 class="card-title">Recent Patients</h2></div>
          <button class="view-all-link" onclick="navigate('patients')">View All &gt;</button>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>UHID</th><th>Patient Name</th><th>Registration Date</th></tr></thead>
            <tbody>
              ${DATA.recentPatients.map(p => `
                <tr>
                  <td class="fw-600">${p.uhid}</td>
                  <td class="fw-600">${p.name}</td>
                  <td>${p.regDate}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <div class="grid-3">
      <div class="card">
        <div class="card-header">
          <div class="card-title-wrap">${icon('file-text', 16)}<h2 class="card-title">Active Treatments</h2></div>
          <button class="view-all-link" onclick="navigate('treatments')">View All &gt;</button>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Patient</th><th>Treatment</th><th>Start Date</th></tr></thead>
            <tbody>
              ${DATA.activeTreatments.map(t => `
                <tr>
                  <td class="fw-600">${t.patient}</td>
                  <td>${typeBadge(t.treatment)}</td>
                  <td>${t.startDate}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div class="card-title-wrap">${icon('flask', 16)}<h2 class="card-title">Pending Investigations</h2></div>
          <button class="view-all-link" onclick="navigate('investigations')">View All &gt;</button>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Patient</th><th>Test Name</th><th>Status</th></tr></thead>
            <tbody>
              ${DATA.pendingInvestigations.map(i => `
                <tr>
                  <td class="fw-600">${i.patient}</td>
                  <td>${i.test}</td>
                  <td>${statusBadge(i.status)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div class="card-title-wrap">${icon('calendar-check', 16)}<h2 class="card-title">Upcoming Follow-ups</h2></div>
          <button class="view-all-link" onclick="navigate('followups')">View All &gt;</button>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Patient</th><th>Follow-up Date</th></tr></thead>
            <tbody>
              ${DATA.upcomingFollowups.map(f => `
                <tr>
                  <td class="fw-600">${f.patient}</td>
                  <td>${f.date}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

/* 2. PATIENT MANAGEMENT */
function renderPatients() {
  return `
    <div class="sub-breadcrumb-row">
      <button class="back-pill" onclick="navigate('dashboard')">← Reproductive Medicine</button>
    </div>

    <div class="page-header">
      <div class="page-title-group">
        <div class="page-icon-circle lavender">${icon('users', 20)}</div>
        <div>
          <h1 class="page-title">Patient Management</h1>
          <p class="page-subtitle">Reproductive Medicine Department</p>
        </div>
      </div>
      <div class="page-actions">
        <button class="btn btn-primary" onclick="navigate('add-patient')">${icon('plus', 14)} Add Patient</button>
      </div>
    </div>

    <div class="filter-bar">
      <div class="filter-field grow">
        <div class="input-wrap">
          <span class="input-icon">${icon('search', 14)}</span>
          <input class="input-control with-icon" placeholder="Search by UHID, patient name or mobile number..." />
        </div>
      </div>
      <div class="filter-field" style="width:170px">
        <label class="filter-label">Doctor</label>
        <select class="select-control"><option>All Doctors</option><option>Dr. Aravind</option><option>Dr. Sanjay</option></select>
      </div>
      <div class="filter-field" style="width:170px">
        <label class="filter-label">Treatment Type</label>
        <select class="select-control"><option>All Treatments</option><option>IVF</option><option>IUI</option><option>ICSI</option></select>
      </div>
      <div class="filter-field" style="width:160px">
        <label class="filter-label">Status</label>
        <select class="select-control"><option>All Status</option><option>Active</option><option>Inactive</option></select>
      </div>
      <button class="btn btn-soft-blue">${icon('filter', 14)} Filter</button>
      <button class="btn btn-outline" onclick="showToast('Exported patient list CSV')">${icon('download', 14)} Export</button>
    </div>

    <div class="card">
      <div class="table-wrap">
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
            ${DATA.patients.map(p => `
              <tr>
                <td class="fw-600">${p.uhid}</td>
                <td class="fw-600">${p.name}</td>
                <td>${p.partner}</td>
                <td>${p.age}</td>
                <td>${p.mobile}</td>
                <td>${p.doctor}</td>
                <td>${p.regDate}</td>
                <td>${statusBadge(p.status)}</td>
                <td>
                  <div class="action-group">
                    <button class="action-pill" onclick="navigate('fertility-assessment')">${icon('eye', 12)} View</button>
                    <button class="action-pill" onclick="navigate('add-patient')">${icon('edit', 12)} Edit</button>
                    <button class="btn btn-outline btn-sm" style="padding:2px 6px" onclick="navigate('investigations')" title="Investigations">•••</button>
                  </div>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
      <div class="pagination-bar">
        <span>Showing 1 – 5 of 240 patients</span>
        <div class="page-buttons">
          <button class="page-btn">←</button>
          <button class="page-btn active">1</button>
          <button class="page-btn">2</button>
          <button class="page-btn">3</button>
          <button class="page-btn">4</button>
          <button class="page-btn">5</button>
          <span style="padding:0 4px">...</span>
          <button class="page-btn">48</button>
          <button class="page-btn">→</button>
        </div>
      </div>
    </div>
  `;
}

/* 3. ADD NEW PATIENT */
function renderAddPatient() {
  return `
    <div class="sub-breadcrumb-row">
      <button class="back-pill" onclick="navigate('patients')">← Reproductive Medicine</button>
    </div>

    <div class="page-header">
      <div class="page-title-group">
        <div class="page-icon-circle lavender">${icon('users', 20)}</div>
        <div>
          <h1 class="page-title">Add New Patient</h1>
          <p class="page-subtitle">Reproductive Medicine – Patient Registration</p>
        </div>
      </div>
    </div>

    <div class="reg-layout">
      <div class="reg-sidebar">
        <button class="reg-step active">${icon('user-check', 15)} Basic Information</button>
        <button class="reg-step" onclick="showToast('Partner Information section')">${icon('users', 15)} Partner Information</button>
        <button class="reg-step" onclick="showToast('Marriage Details section')">${icon('heart', 15)} Marriage Details</button>
        <button class="reg-step" onclick="showToast('Medical Information section')">${icon('stethoscope', 15)} Medical Information</button>
        <button class="reg-step" onclick="showToast('Registration Details section')">${icon('file-text', 15)} Registration Details</button>
      </div>

      <div class="card" style="padding: 18px;">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:14px;">
          ${icon('user-check', 16)}
          <h2 class="card-title">Basic Information</h2>
        </div>

        <div class="form-grid">
          <div class="form-group col-4">
            <label class="form-label">Patient Name <span class="req">*</span></label>
            <input class="input-control" placeholder="Enter patient name" />
          </div>
          <div class="form-group col-3">
            <label class="form-label">Date of Birth <span class="req">*</span></label>
            <input type="date" class="input-control" />
          </div>
          <div class="form-group col-2">
            <label class="form-label">Age</label>
            <input class="input-control" placeholder="Auto" readonly style="background:#f8fafc" />
          </div>
          <div class="form-group col-3">
            <label class="form-label">Gender <span class="req">*</span></label>
            <select class="select-control"><option>Select gender</option><option>Female</option><option>Male</option></select>
          </div>

          <div class="form-group col-3">
            <label class="form-label">Blood Group</label>
            <select class="select-control"><option>Select blood group</option><option>O+</option><option>A+</option><option>B+</option><option>AB+</option></select>
          </div>
          <div class="form-group col-3">
            <label class="form-label">Mobile Number <span class="req">*</span></label>
            <input class="input-control" placeholder="Enter mobile number" />
          </div>
          <div class="form-group col-3">
            <label class="form-label">Email</label>
            <input class="input-control" placeholder="Enter email address" />
          </div>
          <div class="form-group col-3">
            <label class="form-label">Occupation</label>
            <input class="input-control" placeholder="Enter occupation" />
          </div>

          <div class="form-group col-12">
            <label class="form-label">Address <span class="req">*</span></label>
            <textarea class="textarea-control" placeholder="Enter full address"></textarea>
          </div>
        </div>

        <div class="accordion-item">
          <div class="accordion-header" onclick="this.nextElementSibling.classList.toggle('hidden')">
            <span>${icon('users', 15)} Partner Information</span><span>⌄</span>
          </div>
          <div class="accordion-body hidden" style="padding-top:12px">
            <div class="form-grid">
              <div class="form-group col-4"><label class="form-label">Partner Name</label><input class="input-control" placeholder="Enter partner name" /></div>
              <div class="form-group col-4"><label class="form-label">Partner Age</label><input class="input-control" placeholder="Age" /></div>
              <div class="form-group col-4"><label class="form-label">Partner Mobile</label><input class="input-control" placeholder="Mobile number" /></div>
            </div>
          </div>
        </div>

        <div class="accordion-item">
          <div class="accordion-header" onclick="this.nextElementSibling.classList.toggle('hidden')">
            <span>${icon('heart', 15)} Marriage Details</span><span>⌄</span>
          </div>
          <div class="accordion-body hidden" style="padding-top:12px">
            <div class="form-grid">
              <div class="form-group col-6"><label class="form-label">Years Married</label><input class="input-control" placeholder="e.g. 4 years" /></div>
              <div class="form-group col-6"><label class="form-label">Consanguinity</label><select class="select-control"><option>No</option><option>Yes</option></select></div>
            </div>
          </div>
        </div>

        <div class="accordion-item">
          <div class="accordion-header" onclick="this.nextElementSibling.classList.toggle('hidden')">
            <span>${icon('stethoscope', 15)} Medical Information</span><span>⌄</span>
          </div>
          <div class="accordion-body hidden" style="padding-top:12px">
            <div class="form-grid">
              <div class="form-group col-12"><label class="form-label">Known Allergies / Medical History</label><textarea class="textarea-control" placeholder="Enter medical history"></textarea></div>
            </div>
          </div>
        </div>

        <div class="accordion-item">
          <div class="accordion-header" onclick="this.nextElementSibling.classList.toggle('hidden')">
            <span>${icon('file-text', 15)} Registration Details</span><span>⌄</span>
          </div>
          <div class="accordion-body hidden" style="padding-top:12px">
            <div class="form-grid">
              <div class="form-group col-6"><label class="form-label">Assigned Doctor</label><select class="select-control"><option>Dr. Aravind</option><option>Dr. Sanjay</option></select></div>
              <div class="form-group col-6"><label class="form-label">Referred By</label><input class="input-control" placeholder="Referral source" /></div>
            </div>
          </div>
        </div>

        <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:16px;">
          <button class="btn btn-outline" onclick="navigate('patients')">Cancel</button>
          <button class="btn btn-soft-blue" onclick="showToast('Saved! Continuing to Partner Information...')">Save &amp; Continue →</button>
          <button class="btn btn-primary" onclick="showToast('Patient registered successfully!'); navigate('patients')">Save</button>
        </div>
      </div>
    </div>
  `;
}

/* 4. FERTILITY ASSESSMENT */
function renderFertilityAssessment() {
  return `
    <div class="sub-breadcrumb-row">
      <button class="back-pill" onclick="navigate('patients')">← Reproductive Medicine</button>
    </div>

    <div class="page-header">
      <div class="page-title-group">
        <div class="page-icon-circle lavender">${icon('users', 20)}</div>
        <div>
          <h1 class="page-title">Fertility Assessment</h1>
          <p class="page-subtitle">Reproductive Medicine Department</p>
        </div>
      </div>
    </div>

    <div class="patient-banner">
      <div style="display:flex;align-items:center;gap:12px;">
        <div class="page-icon-circle blue">${icon('user-check', 18)}</div>
        <div>
          <div class="fw-600" style="font-size:14px">Mrs. Lavanya P</div>
          <div style="font-size:11.5px;color:var(--text-muted)">UHID: UHID-001245 &nbsp;|&nbsp; Couple ID: CPL-00124</div>
        </div>
      </div>
      <div><div style="font-size:11px;color:var(--text-muted)">Age</div><div class="fw-600">32 Years</div></div>
      <div><div style="font-size:11px;color:var(--text-muted)">Partner</div><div class="fw-600">Mr. Prakash K</div></div>
      <div><div style="font-size:11px;color:var(--text-muted)">Treatment</div><div>${typeBadge('IVF')}</div></div>
      <div><div style="font-size:11px;color:var(--text-muted)">Status</div><div>${statusBadge('Under Assessment')}</div></div>
    </div>

    <div class="tab-row">
      <div class="tab-pills">
        <button class="tab-pill active">♀ Female Fertility Assessment</button>
        <button class="tab-pill">♂ Male Fertility Assessment</button>
        <button class="tab-pill">${icon('stethoscope', 14)} Clinical Examination</button>
      </div>
      <button class="btn btn-outline" onclick="showToast('Viewing assessment history')">🕒 View History</button>
    </div>

    <div class="grid-3">
      <div class="card" style="padding:16px">
        <h3 class="card-title" style="margin-bottom:12px;color:#7e22ce">♀ Female Fertility Assessment</h3>
        <div class="form-grid">
          <div class="form-group col-6">
            <label class="form-label">Menstrual History <span class="req">*</span></label>
            <div style="display:flex;gap:12px;padding-top:6px">
              <label><input type="radio" name="mh" checked /> Regular</label>
              <label><input type="radio" name="mh" /> Irregular</label>
            </div>
          </div>
          <div class="form-group col-6">
            <label class="form-label">LMP (Last Menstrual Period) <span class="req">*</span></label>
            <input class="input-control" value="10 Dec 2026" />
          </div>
          <div class="form-group col-6"><label class="form-label">Cycle Length (Days) <span class="req">*</span></label><input class="input-control" value="28" /></div>
          <div class="form-group col-6"><label class="form-label">Menstrual Duration (Days) <span class="req">*</span></label><input class="input-control" value="5" /></div>
          <div class="form-group col-12">
            <label class="form-label">Obstetric History (G / P / A / L) <span class="req">*</span></label>
            <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px">
              <input class="input-control" value="G 1" />
              <input class="input-control" value="P 0" />
              <input class="input-control" value="A 1" />
              <input class="input-control" value="L 0" />
            </div>
          </div>
          <div class="form-group col-6">
            <label class="form-label">Previous Pregnancy <span class="req">*</span></label>
            <div style="display:flex;gap:12px;padding-top:4px"><label><input type="radio" name="pp" checked /> Yes</label><label><input type="radio" name="pp" /> No</label></div>
          </div>
          <div class="form-group col-6">
            <label class="form-label">Previous Miscarriage <span class="req">*</span></label>
            <div style="display:flex;gap:12px;padding-top:4px"><label><input type="radio" name="pm" checked /> Yes</label><label><input type="radio" name="pm" /> No</label></div>
          </div>
          <div class="form-group col-12"><label class="form-label">Gynecological History <span class="req">*</span></label><textarea class="textarea-control">PCOS – under treatment. No other major gynecological issues.</textarea></div>
          <div class="form-group col-12"><label class="form-label">Previous Infertility Treatment</label><textarea class="textarea-control">Ovulation induction for 3 cycles (2024) – no conception.</textarea></div>
        </div>
      </div>

      <div class="card" style="padding:16px">
        <h3 class="card-title" style="margin-bottom:12px;color:#0284c7">♂ Male Fertility Assessment</h3>
        <div class="form-grid">
          <div class="form-group col-12"><label class="form-label">Reproductive History <span class="req">*</span></label><textarea class="textarea-control">No known reproductive disorders.</textarea></div>
          <div class="form-group col-12"><label class="form-label">Previous Medical Conditions</label><input class="input-control" value="Nil." /></div>
          <div class="form-group col-12"><label class="form-label">Previous Surgery</label><input class="input-control" value="Appendectomy – 2018." /></div>
          <div class="form-group col-4"><label class="form-label">Sexual History</label><select class="select-control"><option>Normal</option></select></div>
          <div class="form-group col-4"><label class="form-label">Smoking History</label><select class="select-control"><option>No</option><option>Yes</option></select></div>
          <div class="form-group col-4"><label class="form-label">Alcohol History</label><select class="select-control"><option>Occasional</option><option>No</option></select></div>
          <div class="form-group col-12"><label class="form-label">Previous Fertility Treatment</label><input class="input-control" value="Nil." /></div>
          <div class="form-group col-12"><label class="form-label">Urological Examination</label><input class="input-control" value="Normal findings." /></div>
          <div class="form-group col-12"><label class="form-label">Doctor's Notes</label><textarea class="textarea-control">Semen analysis advised.</textarea></div>
        </div>
      </div>

      <div class="card" style="padding:16px">
        <h3 class="card-title" style="margin-bottom:12px;color:#0d9488">${icon('stethoscope', 16)} Clinical Examination</h3>
        <div class="form-grid">
          <div class="form-group col-4"><label class="form-label">Height (cm) <span class="req">*</span></label><input class="input-control" value="162" /></div>
          <div class="form-group col-4"><label class="form-label">Weight (kg) <span class="req">*</span></label><input class="input-control" value="58" /></div>
          <div class="form-group col-4"><label class="form-label">BMI</label><input class="input-control fw-600" value="22.1" style="background:#eff6ff;color:#1a73e8" readonly /></div>
          <div class="form-group col-6"><label class="form-label">Blood Pressure (mmHg) <span class="req">*</span></label><input class="input-control" value="110 / 70" /></div>
          <div class="form-group col-12"><label class="form-label">General Examination</label><input class="input-control" value="Conscious, oriented, no pallor, no edema." /></div>
          <div class="form-group col-12"><label class="form-label">Pelvic Examination</label><textarea class="textarea-control">Uterus normal in size. No adnexal masses.</textarea></div>
          <div class="form-group col-12"><label class="form-label">Clinical Findings</label><textarea class="textarea-control">No significant findings.</textarea></div>
          <div class="form-group col-5"><label class="form-label">Diagnosis <span class="req">*</span></label><select class="select-control"><option>Primary Infertility</option><option>Secondary Infertility</option></select></div>
          <div class="form-group col-7"><label class="form-label">Doctor's Remarks</label><textarea class="textarea-control">Proceed with investigations (AMH, FSH, LH, USG).</textarea></div>
        </div>
      </div>
    </div>

    <div style="display:flex;justify-content:flex-end;gap:10px;">
      <button class="btn btn-outline" onclick="navigate('patients')">Cancel</button>
      <button class="btn btn-soft-blue" onclick="showToast('Assessment updated!')">Update</button>
      <button class="btn btn-primary" onclick="showToast('Assessment saved!'); navigate('investigations')">Save Assessment</button>
    </div>
  `;
}

/* 5. INVESTIGATIONS */
function renderInvestigations() {
  return `
    <div class="sub-breadcrumb-row">
      <button class="back-pill" onclick="navigate('dashboard')">← Reproductive Medicine</button>
    </div>

    <div class="page-header">
      <div class="page-title-group">
        <div class="page-icon-circle lavender">${icon('flask', 20)}</div>
        <div>
          <h1 class="page-title">Investigations</h1>
          <p class="page-subtitle">Reproductive Medicine Department</p>
        </div>
      </div>
      <div class="page-actions">
        <button class="btn btn-primary" onclick="document.getElementById('add-inv-form').scrollIntoView({behavior:'smooth'})">${icon('plus', 14)} Add Investigation</button>
        <button class="btn btn-outline" onclick="showToast('Upload report modal')">${icon('download', 14)} Upload Report</button>
        <button class="btn btn-outline" onclick="window.print()">${icon('printer', 14)} Print</button>
      </div>
    </div>

    <div class="filter-bar">
      <div class="filter-field grow">
        <div class="input-wrap">
          <span class="input-icon">${icon('search', 14)}</span>
          <input class="input-control with-icon" placeholder="Search by patient name, UHID or couple ID..." />
        </div>
      </div>
      <div class="filter-field" style="width:180px"><label class="filter-label">Category</label><select class="select-control"><option>All Categories</option><option>Hormonal Test</option><option>Ultrasound</option></select></div>
      <div class="filter-field" style="width:170px"><label class="filter-label">Status</label><select class="select-control"><option>All Status</option><option>Completed</option><option>Reviewed</option></select></div>
      <div class="filter-field" style="width:180px"><label class="filter-label">Date Range</label><input class="input-control" placeholder="Select date range" /></div>
      <button class="btn btn-outline btn-icon-only">${icon('filter', 15)}</button>
    </div>

    <div class="kpi-grid-5">
      <div class="kpi-card purple"><div class="kpi-icon">${icon('flask', 18)}</div><div><div class="kpi-label fw-600">Hormonal Tests</div><div class="kpi-sub">AMH, FSH, LH, TSH, Prolactin, Estradiol</div></div></div>
      <div class="kpi-card blue"><div class="kpi-icon">${icon('scan', 18)}</div><div><div class="kpi-label fw-600">Ultrasound</div><div class="kpi-sub">Pelvic Scan, Follicular Study</div></div></div>
      <div class="kpi-card green"><div class="kpi-icon">${icon('stethoscope', 18)}</div><div><div class="kpi-label fw-600">Male Fertility</div><div class="kpi-sub">Semen Analysis</div></div></div>
      <div class="kpi-card amber"><div class="kpi-icon">${icon('heart', 18)}</div><div><div class="kpi-label fw-600">Tubal Assessment</div><div class="kpi-sub">HSG</div></div></div>
      <div class="kpi-card pink"><div class="kpi-icon">${icon('flask', 18)}</div><div><div class="kpi-label fw-600">Other Tests</div><div class="kpi-sub">CBC, Blood Group, Other Tests</div></div></div>
    </div>

    <div class="card" style="margin-bottom:16px">
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>#</th><th>UHID</th><th>Patient Name</th><th>Category</th><th>Test Name</th>
              <th>Ordered By</th><th>Ordered Date</th><th>Sample Date</th><th>Result Date</th>
              <th>Result / Value</th><th>Status</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            ${DATA.investigations.map(i => `
              <tr>
                <td>${i.no}</td>
                <td class="fw-600">${i.uhid}</td>
                <td class="fw-600">${i.patient}</td>
                <td>${typeBadge(i.category)}</td>
                <td>${i.test}</td>
                <td>${i.orderedBy}</td>
                <td>${i.orderedDate}</td>
                <td>${i.sampleDate}</td>
                <td>${i.resultDate}</td>
                <td class="fw-600">${i.result}</td>
                <td>${statusBadge(i.status)}</td>
                <td>
                  <div class="action-group">
                    <button class="action-pill" onclick="showToast('Viewing ${i.test}')">${icon('eye', 12)} View</button>
                    <button class="action-pill" onclick="showToast('Upload report for ${i.test}')">Upload</button>
                    <button class="action-pill" onclick="window.print()">${icon('printer', 12)}</button>
                  </div>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
      <div class="pagination-bar">
        <span>Showing 1 – 5 of 120 investigations</span>
        <div class="page-buttons">
          <button class="page-btn">←</button><button class="page-btn active">1</button><button class="page-btn">2</button><button class="page-btn">3</button><button class="page-btn">4</button><button class="page-btn">5</button><span>...</span><button class="page-btn">24</button><button class="page-btn">→</button>
        </div>
      </div>
    </div>

    <div class="card" id="add-inv-form" style="padding:18px">
      <div class="card-header" style="padding:0 0 12px 0;margin-bottom:14px">
        <div class="card-title-wrap">${icon('flask', 16)}<h2 class="card-title">Add Investigation</h2></div>
      </div>
      <div class="form-grid">
        <div class="form-group col-3"><label class="form-label">Patient Name <span class="req">*</span></label><select class="select-control"><option>Mrs. Lavanya P (UHID-001245)</option></select></div>
        <div class="form-group col-2"><label class="form-label">Couple ID</label><input class="input-control" value="CPL-00124" readonly style="background:#f8fafc" /></div>
        <div class="form-group col-3"><label class="form-label">Investigation Category <span class="req">*</span></label><select class="select-control"><option>Hormonal Test</option><option>Ultrasound</option></select></div>
        <div class="form-group col-2"><label class="form-label">Test Name <span class="req">*</span></label><select class="select-control"><option>FSH</option><option>AMH</option><option>LH</option></select></div>
        <div class="form-group col-2"><label class="form-label">Ordered By <span class="req">*</span></label><select class="select-control"><option>Dr. Aravind</option><option>Dr. Sanjay</option></select></div>

        <div class="form-group col-2"><label class="form-label">Ordered Date <span class="req">*</span></label><input class="input-control" value="21 Dec 2026" /></div>
        <div class="form-group col-2"><label class="form-label">Sample Collection Date</label><input class="input-control" value="21 Dec 2026" /></div>
        <div class="form-group col-2"><label class="form-label">Result Date</label><input class="input-control" value="22 Dec 2026" /></div>
        <div class="form-group col-2"><label class="form-label">Result / Value</label><input class="input-control" value="6.4 mIU/mL" /></div>
        <div class="form-group col-2"><label class="form-label">Reference Range</label><input class="input-control" value="3.5 – 12.5 mIU/mL" /></div>
        <div class="form-group col-2"><label class="form-label">Status <span class="req">*</span></label><select class="select-control" style="background:#ecfdf5;color:#15803d;font-weight:600"><option>Completed</option><option>Pending</option></select></div>

        <div class="form-group col-3"><label class="form-label">Report Attachment</label><div class="input-control" style="display:flex;align-items:center;justify-content:center;border-style:dashed;color:var(--text-muted);cursor:pointer">📎 Upload Report (PDF/JPG/PNG)</div></div>
        <div class="form-group col-3"><label class="form-label">Reviewed By</label><select class="select-control"><option>Dr. Sanjay</option><option>Dr. Aravind</option></select></div>
        <div class="form-group col-6"><label class="form-label">Doctor's Remarks</label><input class="input-control" value="Within normal range." /></div>
      </div>
      <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:14px">
        <button class="btn btn-outline">Cancel</button>
        <button class="btn btn-soft-blue" onclick="showToast('Investigation saved!')">Save &amp; Continue</button>
        <button class="btn btn-primary" onclick="showToast('Investigation saved!')">Save Investigation</button>
      </div>
    </div>
  `;
}

/* 6. TREATMENT MANAGEMENT */
function renderTreatments() {
  return `
    <div class="sub-breadcrumb-row">
      <button class="back-pill" onclick="navigate('dashboard')">← Reproductive Medicine</button>
    </div>

    <div class="page-header">
      <div class="page-title-group">
        <div class="page-icon-circle lavender">${icon('heart', 20)}</div>
        <div>
          <h1 class="page-title">Treatment Management</h1>
          <p class="page-subtitle">Reproductive Medicine Department</p>
        </div>
      </div>
      <div class="page-actions">
        <button class="btn btn-primary" onclick="document.getElementById('create-trt-form').scrollIntoView({behavior:'smooth'})">${icon('plus', 14)} Create Treatment Plan</button>
      </div>
    </div>

    <div class="kpi-grid-6">
      <div class="kpi-card purple"><div class="kpi-icon">${icon('flask', 18)}</div><div><div class="kpi-label fw-600">Ovulation Induction</div></div></div>
      <div class="kpi-card blue"><div class="kpi-icon">${icon('stethoscope', 18)}</div><div><div class="kpi-label fw-600">IUI</div><div class="kpi-sub">(Intrauterine Insemination)</div></div></div>
      <div class="kpi-card pink"><div class="kpi-icon">${icon('heart', 18)}</div><div><div class="kpi-label fw-600">IVF</div><div class="kpi-sub">(In Vitro Fertilization)</div></div></div>
      <div class="kpi-card green"><div class="kpi-icon">${icon('flask', 18)}</div><div><div class="kpi-label fw-600">ICSI</div><div class="kpi-sub">(Intracytoplasmic Sperm Injection)</div></div></div>
      <div class="kpi-card amber"><div class="kpi-icon">${icon('calendar', 18)}</div><div><div class="kpi-label fw-600">Frozen Embryo Transfer</div><div class="kpi-sub">(FET)</div></div></div>
      <div class="kpi-card teal"><div class="kpi-icon">${icon('file-text', 18)}</div><div><div class="kpi-label fw-600">Fertility Preservation</div><div class="kpi-sub">(Egg / Embryo / Sperm)</div></div></div>
    </div>

    <div class="card" style="margin-bottom:16px">
      <div class="table-wrap">
        <table>
          <thead><tr><th>Treatment ID</th><th>Patient Name</th><th>Couple ID</th><th>Treatment Type</th><th>Start Date</th><th>Doctor</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            ${DATA.treatments.map(t => `
              <tr>
                <td class="fw-600">${t.id}</td>
                <td class="fw-600">${t.patient}</td>
                <td>${t.coupleId}</td>
                <td>${typeBadge(t.type)}</td>
                <td>${t.startDate}</td>
                <td>${t.doctor}</td>
                <td>${statusBadge(t.status)}</td>
                <td>
                  <div class="action-group">
                    <button class="action-pill" onclick="showToast('Viewing ${t.id}')">${icon('eye', 12)} View</button>
                    <button class="action-pill" onclick="showToast('Editing ${t.id}')">${icon('edit', 12)} Edit</button>
                    <button class="action-pill" onclick="showToast('Updated status for ${t.id}')">Update Status</button>
                  </div>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
      <div class="pagination-bar">
        <span>Showing 1 – 5 of 86 treatments</span>
        <div class="page-buttons"><button class="page-btn">←</button><button class="page-btn active">1</button><button class="page-btn">2</button><button class="page-btn">3</button><span>...</span><button class="page-btn">18</button><button class="page-btn">→</button></div>
      </div>
    </div>

    <div class="card" id="create-trt-form" style="padding:18px">
      <div class="card-header" style="padding:0 0 12px 0;margin-bottom:14px">
        <div class="card-title-wrap">${icon('file-text', 16)}<h2 class="card-title">Create Treatment Plan</h2></div>
      </div>
      <div class="form-grid">
        <div class="form-group col-3"><label class="form-label">Patient Name <span class="req">*</span></label><select class="select-control"><option>Mrs. Lavanya P (UHID-001245)</option></select></div>
        <div class="form-group col-2"><label class="form-label">Couple ID <span class="req">*</span></label><input class="input-control" value="CPL-00124" /></div>
        <div class="form-group col-3"><label class="form-label">Diagnosis <span class="req">*</span></label><select class="select-control"><option>Tubal Factor Infertility</option><option>PCOS</option></select></div>
        <div class="form-group col-2"><label class="form-label">Treatment Type <span class="req">*</span></label><select class="select-control"><option>IVF</option><option>IUI</option><option>ICSI</option></select></div>
        <div class="form-group col-2"><label class="form-label">Assigned Doctor <span class="req">*</span></label><select class="select-control"><option>Dr. Aravind</option><option>Dr. Sanjay</option></select></div>

        <div class="form-group col-2"><label class="form-label">Treatment Start Date</label><input class="input-control" value="20 Dec 2026" /></div>
        <div class="form-group col-2"><label class="form-label">Planned Procedure Date</label><input class="input-control" value="10 Jan 2027" /></div>
        <div class="form-group col-3"><label class="form-label">Treatment Protocol <span class="req">*</span></label><select class="select-control"><option>Antagonist Protocol</option><option>Agonist Protocol</option></select></div>
        <div class="form-group col-2"><label class="form-label">Estimated Cost (₹)</label><input class="input-control" value="1,50,000" /></div>
        <div class="form-group col-3"><label class="form-label">Consent Status <span class="req">*</span></label><select class="select-control" style="background:#ecfdf5;color:#15803d;font-weight:600"><option>Obtained</option><option>Pending</option></select></div>

        <div class="form-group col-6">
          <label class="form-label">Medication Details</label>
          <div style="border:1px solid var(--border);border-radius:8px;padding:10px;background:#fafcff">
            <div style="display:grid;grid-template-columns:2fr 1fr 1.2fr 1fr;gap:8px;margin-bottom:8px">
              <select class="select-control"><option>Follitropin (FSH)</option></select>
              <input class="input-control" value="225 IU" />
              <select class="select-control"><option>Once Daily</option></select>
              <select class="select-control"><option>10 Days</option></select>
            </div>
            <button class="btn btn-soft-blue btn-sm" onclick="showToast('Medication row added')">+ Add Medication</button>
          </div>
        </div>
        <div class="form-group col-4"><label class="form-label">Doctor's Notes</label><textarea class="textarea-control">Start controlled ovarian stimulation. Monitor follicular response.</textarea></div>
        <div class="form-group col-2"><label class="form-label">Treatment Status <span class="req">*</span></label><select class="select-control" style="background:#fffbeb;color:#b45309;font-weight:600"><option>Planned</option><option>Ongoing</option></select></div>
      </div>
      <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:14px">
        <button class="btn btn-outline">Cancel</button>
        <button class="btn btn-soft-blue" onclick="showToast('Treatment plan saved!')">Save &amp; Continue</button>
        <button class="btn btn-primary" onclick="showToast('Treatment plan created!')">Save Treatment Plan</button>
      </div>
    </div>
  `;
}

/* 7. APPOINTMENTS & FOLLOW-UPS */
function renderAppointments(activeTab = 'appointments') {
  return `
    <div class="sub-breadcrumb-row">
      <button class="back-pill" onclick="navigate('dashboard')">← Reproductive Medicine</button>
    </div>

    <div class="page-header">
      <div class="page-title-group">
        <div class="page-icon-circle lavender">${icon('calendar', 20)}</div>
        <div>
          <h1 class="page-title">Appointments &amp; Follow-up</h1>
          <p class="page-subtitle">Reproductive Medicine Department</p>
        </div>
      </div>
      <div class="segmented">
        <button class="segmented-btn ${activeTab === 'appointments' ? 'active' : ''}" onclick="navigate('appointments')">${icon('calendar', 14)} Appointments</button>
        <button class="segmented-btn ${activeTab === 'followups' ? 'active' : ''}" onclick="navigate('followups')">${icon('calendar-check', 14)} Follow-ups</button>
      </div>
      <div class="page-actions">
        <button class="btn btn-primary" onclick="document.getElementById('book-apt-form').scrollIntoView({behavior:'smooth'})">${icon('plus', 14)} Book Appointment</button>
      </div>
    </div>

    <div class="kpi-grid-5">
      <div class="kpi-card purple"><div class="kpi-icon">${icon('calendar', 18)}</div><div><div class="kpi-label">Today's Appointments</div><div class="kpi-value">18</div></div></div>
      <div class="kpi-card blue"><div class="kpi-icon">${icon('calendar-check', 18)}</div><div><div class="kpi-label">Upcoming Appointments</div><div class="kpi-value">32</div></div></div>
      <div class="kpi-card green"><div class="kpi-icon">${icon('user-check', 18)}</div><div><div class="kpi-label">Completed Today</div><div class="kpi-value">14</div></div></div>
      <div class="kpi-card amber"><div class="kpi-icon">${icon('calendar', 18)}</div><div><div class="kpi-label">Rescheduled</div><div class="kpi-value">3</div></div></div>
      <div class="kpi-card pink"><div class="kpi-icon">${icon('calendar', 18)}</div><div><div class="kpi-label">Cancelled</div><div class="kpi-value">2</div></div></div>
    </div>

    <div class="card" style="margin-bottom:16px">
      <div class="table-wrap">
        <table>
          <thead><tr><th>#</th><th>Appointment ID</th><th>Patient Name</th><th>UHID</th><th>Appointment Type</th><th>Doctor</th><th>Date</th><th>Time</th><th>Department</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            ${DATA.appointmentsPage.map(a => `
              <tr>
                <td>${a.no}</td>
                <td class="fw-600">${a.id}</td>
                <td class="fw-600">${a.patient}</td>
                <td>${a.uhid}</td>
                <td>${typeBadge(a.type)}</td>
                <td>${a.doctor}</td>
                <td>${a.date}</td>
                <td>${a.time}</td>
                <td>${a.dept}</td>
                <td>${statusBadge(a.status)}</td>
                <td>
                  <div class="action-group">
                    <button class="action-pill" onclick="showToast('Viewing ${a.id}')">${icon('eye', 12)} View</button>
                    ${a.status === 'In Progress'
                      ? `<button class="action-pill success" onclick="showToast('Completed ${a.id}')">✓ Complete</button>`
                      : `<button class="action-pill" onclick="showToast('Reschedule ${a.id}')">Reschedule</button>`}
                    <button class="action-pill danger" onclick="showToast('Cancelled ${a.id}')">× Cancel</button>
                  </div>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
      <div class="pagination-bar">
        <span>Showing 1 – 5 of 32 appointments</span>
        <div class="page-buttons"><button class="page-btn">←</button><button class="page-btn active">1</button><button class="page-btn">2</button><button class="page-btn">3</button><span>...</span><button class="page-btn">7</button><button class="page-btn">→</button></div>
      </div>
    </div>

    <div class="grid-2">
      <div class="card" id="book-apt-form" style="padding:18px">
        <div class="card-title-wrap" style="margin-bottom:14px">${icon('calendar', 16)}<h2 class="card-title">Book Appointment</h2></div>
        <div class="form-grid">
          <div class="form-group col-3"><label class="form-label">Patient Name <span class="req">*</span></label><select class="select-control"><option>Mrs. Lavanya P</option></select></div>
          <div class="form-group col-3"><label class="form-label">UHID <span class="req">*</span></label><input class="input-control" value="UHID-001245" /></div>
          <div class="form-group col-3"><label class="form-label">Doctor <span class="req">*</span></label><select class="select-control"><option>Dr. Aravind</option><option>Dr. Sanjay</option></select></div>
          <div class="form-group col-3"><label class="form-label">Department <span class="req">*</span></label><select class="select-control"><option>Reproductive Medicine</option></select></div>

          <div class="form-group col-3"><label class="form-label">Appointment Type <span class="req">*</span></label><select class="select-control"><option>IVF Follow-up</option><option>Initial Consultation</option></select></div>
          <div class="form-group col-3"><label class="form-label">Appointment Date <span class="req">*</span></label><input class="input-control" value="24 Dec 2026" /></div>
          <div class="form-group col-3"><label class="form-label">Appointment Time <span class="req">*</span></label><input class="input-control" value="10:30 AM" /></div>
          <div class="form-group col-3"><label class="form-label">Appointment Status <span class="req">*</span></label><select class="select-control"><option>Scheduled</option><option>Confirmed</option></select></div>

          <div class="form-group col-6"><label class="form-label">Reason for Visit <span class="req">*</span></label><textarea class="textarea-control">IVF cycle follow-up and scan review.</textarea></div>
          <div class="form-group col-6"><label class="form-label">Notes</label><textarea class="textarea-control">Bring previous reports.</textarea></div>
        </div>
        <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:12px">
          <button class="btn btn-outline">Cancel</button>
          <button class="btn btn-soft-blue" onclick="showToast('Saved & ready for new')">Save &amp; New</button>
          <button class="btn btn-primary" onclick="showToast('Appointment booked!')">Book Appointment</button>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div class="card-title-wrap">${icon('users', 16)}<h2 class="card-title">Follow-up Details</h2></div>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>#</th><th>Patient Name</th><th>Previous Visit</th><th>Follow-up Date</th><th>Treatment Type</th><th>Doctor</th><th>Next Visit</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              ${DATA.followupDetails.map(f => `
                <tr>
                  <td>${f.no}</td>
                  <td class="fw-600">${f.patient}</td>
                  <td>${f.prev}</td>
                  <td>${f.date}</td>
                  <td>${f.type}</td>
                  <td>${f.doctor}</td>
                  <td>${f.next}</td>
                  <td>${statusBadge(f.status)}</td>
                  <td><button class="action-pill" onclick="showToast('Viewing follow-up for ${f.patient}')">${icon('eye', 12)} View</button></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

/* 8. REPORTS */
function renderReports() {
  const reportList = (items) => items.map(item => `
    <div class="report-link-item" onclick="showToast('Opening ${item}')">
      <div style="display:flex;align-items:center;gap:8px;font-weight:600;font-size:12.5px">
        ${icon('file-text', 15)} <span>${item}</span>
      </div>
      <span style="color:var(--text-muted)">&gt;</span>
    </div>
  `).join('');

  return `
    <div class="sub-breadcrumb-row">
      <button class="back-pill" onclick="navigate('dashboard')">← Reproductive Medicine</button>
    </div>

    <div class="page-header">
      <div class="page-title-group">
        <div class="page-icon-circle lavender">${icon('bar-chart', 20)}</div>
        <div>
          <h1 class="page-title">Reports</h1>
          <p class="page-subtitle">Reproductive Medicine Department</p>
        </div>
      </div>
    </div>

    <div class="grid-3">
      <div class="card" style="padding:16px">
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px">
          <div class="kpi-icon" style="background:#eff6ff;color:#0284c7">${icon('users', 18)}</div>
          <div><div class="card-title">Patient Reports</div><div style="font-size:11.5px;color:var(--text-muted)">Registration, history and doctor-wise reports</div></div>
        </div>
        ${reportList(['Patient Registration Report', 'Patient History Report', 'Doctor-wise Patient Report'])}
      </div>

      <div class="card" style="padding:16px">
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px">
          <div class="kpi-icon" style="background:#f5f3ff;color:#7c3aed">${icon('flask', 18)}</div>
          <div><div class="card-title">Investigation Reports</div><div style="font-size:11.5px;color:var(--text-muted)">Hormonal, ultrasound and semen analysis reports</div></div>
        </div>
        ${reportList(['Hormonal Test Report', 'Ultrasound Report', 'Semen Analysis Report'])}
      </div>

      <div class="card" style="padding:16px">
        <div class="card-title-wrap" style="margin-bottom:12px">${icon('file-text', 16)}<h2 class="card-title">Generate Report</h2></div>
        <div class="form-grid">
          <div class="form-group col-6"><label class="form-label">Report Type <span class="req">*</span></label><select class="select-control"><option>IVF Treatment Report</option><option>Hormonal Test Report</option></select></div>
          <div class="form-group col-6"><label class="form-label">Date Range <span class="req">*</span></label><input class="input-control" value="01 Dec 2026 – 21 Dec 2026" /></div>
          <div class="form-group col-6"><label class="form-label">Doctor</label><select class="select-control"><option>All Doctors</option><option>Dr. Aravind</option></select></div>
          <div class="form-group col-6"><label class="form-label">Treatment Type</label><select class="select-control"><option>All Treatments</option><option>IVF</option><option>IUI</option></select></div>
          <div class="form-group col-6"><label class="form-label">Status</label><select class="select-control"><option>All Status</option></select></div>
        </div>
        <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:14px">
          <button class="btn btn-outline">Clear</button>
          <button class="btn btn-primary" onclick="showToast('Report generated successfully!')">${icon('bar-chart', 14)} Generate Report</button>
        </div>
      </div>
    </div>

    <div class="grid-3">
      <div class="card" style="padding:16px">
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px">
          <div class="kpi-icon" style="background:#ecfdf5;color:#059669">${icon('heart', 18)}</div>
          <div><div class="card-title">Treatment Reports</div><div style="font-size:11.5px;color:var(--text-muted)">IVF, IUI, treatment outcome and pregnancy reports</div></div>
        </div>
        ${reportList(['IVF Treatment Report', 'IUI Treatment Report', 'Treatment Outcome Report', 'Pregnancy Confirmation Report'])}
      </div>

      <div class="card" style="padding:16px">
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px">
          <div class="kpi-icon" style="background:#fffbeb;color:#d97706">${icon('calendar-check', 18)}</div>
          <div><div class="card-title">Follow-up Reports</div><div style="font-size:11.5px;color:var(--text-muted)">Appointment and follow-up tracking reports</div></div>
        </div>
        ${reportList(['Daily Appointment Report', 'Pending Follow-up Report', 'Completed Follow-up Report'])}
      </div>

      <div class="card">
        <div class="card-header">
          <div class="card-title-wrap">🕒 <h2 class="card-title">Recent Reports</h2></div>
          <button class="view-all-link">View All</button>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Report Name</th><th>Generated On</th><th>Type</th><th>Actions</th></tr></thead>
            <tbody>
              ${DATA.recentReports.map(r => `
                <tr>
                  <td class="fw-600">${r.name}</td>
                  <td>${r.generatedOn}</td>
                  <td>${typeBadge(r.type)}</td>
                  <td>
                    <div class="action-group">
                      <button class="action-pill danger" onclick="showToast('Downloading PDF')">PDF</button>
                      <button class="action-pill success" onclick="showToast('Downloading Excel')">XLS</button>
                      <button class="action-pill" onclick="window.print()">${icon('printer', 12)}</button>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

// Initialize app
navigate('dashboard');
