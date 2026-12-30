export const DATA = {
  todayAppointments: [
    { id: 'APT-001245', patient: 'Mrs. Lavanya P', uhid: 'UHID-001245', type: 'Initial Consultation', doctor: 'Dr. Aravind', date: '21 Dec 2026', time: '10:00 AM', dept: 'Reproductive Medicine', status: 'Completed' },
    { id: 'APT-001246', patient: 'Mrs. Akshaya S', uhid: 'UHID-001244', type: 'Ultrasound / Scan', doctor: 'Dr. Sanjay', date: '21 Dec 2026', time: '10:15 AM', dept: 'Reproductive Medicine', status: 'Completed' },
    { id: 'APT-001247', patient: 'Mrs. Rithika R', uhid: 'UHID-001243', type: 'IVF Follow-up', doctor: 'Dr. Aravind', date: '21 Dec 2026', time: '10:30 AM', dept: 'Reproductive Medicine', status: 'Ongoing' },
    { id: 'APT-001248', patient: 'Mrs. Swetha M', uhid: 'UHID-001242', type: 'Fertility Assessment', doctor: 'Dr. Sanjay', date: '21 Dec 2026', time: '10:45 AM', dept: 'Reproductive Medicine', status: 'Ongoing' },
    { id: 'APT-001249', patient: 'Mrs. Nivetha J', uhid: 'UHID-001241', type: 'Pregnancy Follow-up', doctor: 'Dr. Aravind', date: '21 Dec 2026', time: '11:00 AM', dept: 'Reproductive Medicine', status: 'Next' }
  ],
  recentPatients: [
    { uhid: 'UHID-001245', name: 'Mrs. Vaishnavi K', regDate: '21 Dec 2026' },
    { uhid: 'UHID-001244', name: 'Mrs. Monisha A', regDate: '21 Dec 2026' },
    { uhid: 'UHID-001243', name: 'Mrs. Divya R', regDate: '20 Dec 2026' },
    { uhid: 'UHID-001242', name: 'Mrs. Keerthi M', regDate: '20 Dec 2026' },
    { uhid: 'UHID-001241', name: 'Mrs. Anitha S', regDate: '19 Dec 2026' }
  ],
  patients: [
    { uhid: 'UHID-001245', name: 'Mrs. Lavanya P', partner: 'Mr. Prakash K', age: 32, mobile: '98765 43210', doctor: 'Dr. Aravind', regDate: '21 Dec 2026', status: 'Active', coupleId: 'CPL-00124', treatment: 'IVF' },
    { uhid: 'UHID-001244', name: 'Mrs. Monisha A', partner: 'Mr. Karthik A', age: 30, mobile: '98421 77654', doctor: 'Dr. Sanjay', regDate: '21 Dec 2026', status: 'Active', coupleId: 'CPL-00123', treatment: 'IUI' },
    { uhid: 'UHID-001243', name: 'Mrs. Divya R', partner: 'Mr. Ramesh D', age: 34, mobile: '99621 33445', doctor: 'Dr. Aravind', regDate: '20 Dec 2026', status: 'Active', coupleId: 'CPL-00122', treatment: 'IVF' },
    { uhid: 'UHID-001242', name: 'Mrs. Keerthi M', partner: 'Mr. Mohan S', age: 29, mobile: '97511 22990', doctor: 'Dr. Sanjay', regDate: '20 Dec 2026', status: 'Inactive', coupleId: 'CPL-00121', treatment: 'ICSI' },
    { uhid: 'UHID-001241', name: 'Mrs. Anitha S', partner: 'Mr. Suresh V', age: 33, mobile: '90940 66778', doctor: 'Dr. Aravind', regDate: '19 Dec 2026', status: 'Active', coupleId: 'CPL-00120', treatment: 'IUI' }
  ],
  activeTreatments: [
    { patient: 'Mrs. Lavanya P', treatment: 'IVF', startDate: '15 Dec 2026' },
    { patient: 'Mrs. Akshaya S', treatment: 'IUI', startDate: '16 Dec 2026' },
    { patient: 'Mrs. Rithika R', treatment: 'IVF', startDate: '14 Dec 2026' },
    { patient: 'Mrs. Nivetha J', treatment: 'IUI', startDate: '12 Dec 2026' }
  ],
  pendingInvestigations: [
    { patient: 'Mrs. Monisha A', test: 'AMH (Hormone Test)', status: 'Pending' },
    { patient: 'Mrs. Divya R', test: 'Semen Analysis', status: 'Pending' },
    { patient: 'Mrs. Keerthi M', test: 'Follicular Study', status: 'Pending' },
    { patient: 'Mrs. Anitha S', test: 'HSG', status: 'Pending' }
  ],
  upcomingFollowups: [
    { patient: 'Mrs. Lavanya P', date: '23 Dec 2026' },
    { patient: 'Mrs. Akshaya S', date: '24 Dec 2026' },
    { patient: 'Mrs. Rithika R', date: '24 Dec 2026' },
    { patient: 'Mrs. Swetha M', date: '26 Dec 2026' }
  ],
  investigations: [
    { no: 1, uhid: 'UHID-001245', patient: 'Mrs. Lavanya P', category: 'Hormonal Test', test: 'AMH', orderedBy: 'Dr. Aravind', orderedDate: '20 Dec 2026', sampleDate: '20 Dec 2026', resultDate: '21 Dec 2026', result: '2.8 ng/mL', status: 'Completed' },
    { no: 2, uhid: 'UHID-001244', patient: 'Mrs. Monisha A', category: 'Ultrasound', test: 'Pelvic Scan', orderedBy: 'Dr. Sanjay', orderedDate: '20 Dec 2026', sampleDate: '20 Dec 2026', resultDate: '21 Dec 2026', result: 'Report Attached', status: 'Reviewed' },
    { no: 3, uhid: 'UHID-001243', patient: 'Mrs. Divya R', category: 'Male Fertility', test: 'Semen Analysis', orderedBy: 'Dr. Aravind', orderedDate: '19 Dec 2026', sampleDate: '19 Dec 2026', resultDate: '20 Dec 2026', result: 'Normal', status: 'Completed' },
    { no: 4, uhid: 'UHID-001242', patient: 'Mrs. Keerthi M', category: 'Tubal Assessment', test: 'HSG', orderedBy: 'Dr. Sanjay', orderedDate: '19 Dec 2026', sampleDate: '19 Dec 2026', resultDate: '-', result: '-', status: 'Sample Collected' },
    { no: 5, uhid: 'UHID-001241', patient: 'Mrs. Anitha S', category: 'Other Tests', test: 'CBC', orderedBy: 'Dr. Aravind', orderedDate: '18 Dec 2026', sampleDate: '18 Dec 2026', resultDate: '-', result: '-', status: 'Ordered' }
  ],
  treatments: [
    { id: 'TRT-000124', patient: 'Mrs. Lavanya P', coupleId: 'CPL-00124', type: 'IVF', startDate: '20 Dec 2026', doctor: 'Dr. Aravind', status: 'Ongoing' },
    { id: 'TRT-000123', patient: 'Mrs. Monisha A', coupleId: 'CPL-00123', type: 'IUI', startDate: '18 Dec 2026', doctor: 'Dr. Sanjay', status: 'Planned' },
    { id: 'TRT-000122', patient: 'Mrs. Divya R', coupleId: 'CPL-00122', type: 'Ovulation Induction', startDate: '15 Dec 2026', doctor: 'Dr. Aravind', status: 'Completed' },
    { id: 'TRT-000121', patient: 'Mrs. Keerthi M', coupleId: 'CPL-00121', type: 'ICSI', startDate: '10 Dec 2026', doctor: 'Dr. Sanjay', status: 'Ongoing' },
    { id: 'TRT-000120', patient: 'Mrs. Anitha S', coupleId: 'CPL-00120', type: 'Frozen Embryo Transfer', startDate: '05 Dec 2026', doctor: 'Dr. Aravind', status: 'Cancelled' }
  ],
  appointmentsPage: [
    { no: 1, id: 'APT-001245', patient: 'Mrs. Lavanya P', uhid: 'UHID-001245', type: 'Initial Consultation', doctor: 'Dr. Aravind', date: '21 Dec 2026', time: '10:00 AM', dept: 'Reproductive Medicine', status: 'Confirmed' },
    { no: 2, id: 'APT-001246', patient: 'Mrs. Monisha A', uhid: 'UHID-001244', type: 'Ultrasound / Scan', doctor: 'Dr. Sanjay', date: '21 Dec 2026', time: '10:30 AM', dept: 'Reproductive Medicine', status: 'Confirmed' },
    { no: 3, id: 'APT-001247', patient: 'Mrs. Divya R', uhid: 'UHID-001243', type: 'IVF Follow-up', doctor: 'Dr. Aravind', date: '21 Dec 2026', time: '11:00 AM', dept: 'Reproductive Medicine', status: 'In Progress' },
    { no: 4, id: 'APT-001248', patient: 'Mrs. Keerthi M', uhid: 'UHID-001242', type: 'Fertility Assessment', doctor: 'Dr. Sanjay', date: '21 Dec 2026', time: '11:30 AM', dept: 'Reproductive Medicine', status: 'Scheduled' },
    { no: 5, id: 'APT-001249', patient: 'Mrs. Anitha S', uhid: 'UHID-001241', type: 'Pregnancy Follow-up', doctor: 'Dr. Aravind', date: '21 Dec 2026', time: '12:00 PM', dept: 'Reproductive Medicine', status: 'Confirmed' }
  ],
  followupDetails: [
    { no: 1, patient: 'Mrs. Lavanya P', prev: '10 Dec 2026', date: '24 Dec 2026', type: 'IVF', doctor: 'Dr. Aravind', next: '07 Jan 2027', status: 'Due' },
    { no: 2, patient: 'Mrs. Monisha A', prev: '08 Dec 2026', date: '22 Dec 2026', type: 'IUI', doctor: 'Dr. Sanjay', next: '05 Jan 2027', status: 'Completed' },
    { no: 3, patient: 'Mrs. Divya R', prev: '07 Dec 2026', date: '21 Dec 2026', type: 'Ovulation Induction', doctor: 'Dr. Aravind', next: '04 Jan 2027', status: 'Scheduled' },
    { no: 4, patient: 'Mrs. Keerthi M', prev: '05 Dec 2026', date: '19 Dec 2026', type: 'IVF', doctor: 'Dr. Sanjay', next: '02 Jan 2027', status: 'Overdue' },
    { no: 5, patient: 'Mrs. Anitha S', prev: '03 Dec 2026', date: '18 Dec 2026', type: 'Pregnancy Follow-up', doctor: 'Dr. Aravind', next: '30 Dec 2026', status: 'Due' }
  ],
  recentReports: [
    { name: 'IVF Treatment Report', generatedOn: '21 Dec 2026, 10:30 AM', type: 'Treatment' },
    { name: 'Hormonal Test Report', generatedOn: '20 Dec 2026, 04:15 PM', type: 'Investigation' },
    { name: 'Daily Appointment Report', generatedOn: '20 Dec 2026, 09:00 AM', type: 'Follow-up' },
    { name: 'Patient Registration Report', generatedOn: '19 Dec 2026, 05:40 PM', type: 'Patient' },
    { name: 'Treatment Outcome Report', generatedOn: '18 Dec 2026, 11:20 AM', type: 'Treatment' }
  ]
};
