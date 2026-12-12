export type LetterCategory =
  | 'EARNED_LEAVE'
  | 'SURRENDER_LEAVE'
  | 'PASSPORT_NOC'
  | 'MEDICAL_REIMBURSEMENT'
  | 'SERVICE_BOOK_ENTRY';

export interface LetterFieldConfig {
  key: string;
  label: string;
  placeholder: string;
  type: 'text' | 'date' | 'number';
}

export interface ServiceLetterTemplate {
  id: LetterCategory;
  name: string;
  subjectLine: string;
  referenceDefault: string;
  dynamicFields: LetterFieldConfig[];
  buildBodyParagraphs: (data: Record<string, string>, emp: EmployeeMeta) => string[];
  enclosures: string[];
}

export interface EmployeeMeta {
  name: string;
  designation: string;
  office: string;
  employeeId: string;
  headOfOfficeTitle: string;
  throughProperChannel?: string;
  place: string;
  date: string;
}

export const SERVICE_LETTER_TEMPLATES: ServiceLetterTemplate[] = [
  {
    id: 'EARNED_LEAVE',
    name: 'Earned Leave (EL) Sanction Application',
    subjectLine:
      'Establishment – Sanction of Earned Leave for [DAYS] days from [FROM_DATE] to [TO_DATE] – Request – Reg.',
    referenceDefault: 'Telangana Leave Rules / Fundamental Rules.',
    dynamicFields: [
      { key: 'days', label: 'Number of Days', placeholder: 'e.g., 10', type: 'number' },
      { key: 'fromDate', label: 'Leave From Date', placeholder: 'DD-MM-YYYY', type: 'text' },
      { key: 'toDate', label: 'Leave To Date', placeholder: 'DD-MM-YYYY', type: 'text' },
      {
        key: 'reason',
        label: 'Reason for Leave',
        placeholder: 'e.g., Personal domestic affairs / family function',
        type: 'text',
      },
      {
        key: 'leaveAddress',
        label: 'Address During Leave Period',
        placeholder: 'Door No., Street, Mandal/District, Mobile No.',
        type: 'text',
      },
    ],
    buildBodyParagraphs: (d, emp) => [
      `I submit that I am working as ${emp.designation || '[Designation]'} in ${emp.office || '[Office Name]'}. Due to ${d.reason || 'urgent personal and domestic affairs'}, I am in need of Earned Leave for ${d.days || '[X]'} days.`,
      `I therefore request that Earned Leave for ${d.days || '[X]'} days from ${d.fromDate || '[Start Date]'} to ${d.toDate || '[End Date]'} may kindly be sanctioned to me with permission to suffix/prefix public holidays, if any.`,
      `During the leave period, my contact address and mobile number will be: ${d.leaveAddress || '[Leave Contact Address & Mobile Number]'}.`,
    ],
    enclosures: ['Copy of Leave Account / Service Register EL Balance Extract (if required).'],
  },
  {
    id: 'SURRENDER_LEAVE',
    name: 'Surrender of Earned Leave (15 / 30 Days Encashment)',
    subjectLine:
      'Establishment – Surrender of [DAYS] days Earned Leave for Encashment for the financial year [BLOCK_YEAR] – Request – Reg.',
    referenceDefault: 'Telangana Leave Rules – Orders on Surrender of Earned Leave.',
    dynamicFields: [
      { key: 'days', label: 'Days to Surrender (15 or 30)', placeholder: 'e.g., 15', type: 'number' },
      { key: 'surrenderDate', label: 'Effective Date of Surrender', placeholder: 'DD-MM-YYYY', type: 'text' },
      { key: 'blockYear', label: 'Financial / Block Year', placeholder: 'e.g., 2026-27', type: 'text' },
    ],
    buildBodyParagraphs: (d, emp) => [
      `I submit that I am working as ${emp.designation || '[Designation]'} in ${emp.office || '[Office Name]'} (Employee ID: ${emp.employeeId || '[ID No.]'}).`,
      `In accordance with existing Telangana Government orders governing the surrender of Earned Leave, I hereby apply to surrender ${d.days || '15'} days of Earned Leave at my credit with effect from ${d.surrenderDate || '[Effective Date]'} for the financial/block year ${d.blockYear || '[Year]'}.`,
      `I certify that I have not availed of Earned Leave surrender earlier during the current eligible financial/block period and request that necessary sanction proceedings may kindly be issued to prefer the bill at the Treasury within 90 days.`,
    ],
    enclosures: ['Service Register EL Account verification sheet.'],
  },
  {
    id: 'PASSPORT_NOC',
    name: 'No Objection Certificate (NOC) for Passport',
    subjectLine:
      'Establishment – Issue of No Objection Certificate (NOC) / Identity Certificate for obtaining Indian Passport – Request – Reg.',
    referenceDefault: 'Telangana Vigilance & MEA Guidelines for State Govt. Employees.',
    dynamicFields: [
      {
        key: 'purpose',
        label: 'Purpose of Passport',
        placeholder: 'e.g., Personal / Family Tourism abroad',
        type: 'text',
      },
      { key: 'joiningDate', label: 'Date of Initial Appointment', placeholder: 'DD-MM-YYYY', type: 'text' },
    ],
    buildBodyParagraphs: (d, emp) => [
      `I submit that I have been working as ${emp.designation || '[Designation]'} in ${emp.office || '[Office Name]'} since ${d.joiningDate || '[Date of Appointment]'} (Employee ID: ${emp.employeeId || '[ID No.]'}).`,
      `I intend to apply for an Indian Passport for ${d.purpose || 'personal travel purposes'}. I declare that no departmental enquiry, disciplinary action, or criminal/vigilance proceedings are pending or contemplated against me.`,
      `I therefore request that a formal No Objection Certificate (NOC) / Identity Certificate may kindly be issued at the earliest to submit along with my passport application.`,
    ],
    enclosures: [
      'Self-attested copy of Employee Identity Card.',
      'Declaration regarding absence of disciplinary/vigilance proceedings.',
    ],
  },
  {
    id: 'MEDICAL_REIMBURSEMENT',
    name: 'Medical Reimbursement Claim Forwarding Letter',
    subjectLine:
      'Medical Attendance Rules – Submission of Medical Reimbursement Claim for ₹[CLAIM_AMOUNT] – Request for Sanction – Reg.',
    referenceDefault: 'Telangana State Civil Services (Medical Attendance) Rules / EHS Guidelines.',
    dynamicFields: [
      { key: 'patientName', label: 'Patient Name & Relationship', placeholder: 'e.g., Self / Spouse / Son', type: 'text' },
      { key: 'hospitalName', label: 'Hospital Name & City', placeholder: 'e.g., NIMS / Yashoda Hospitals, Hyderabad', type: 'text' },
      { key: 'treatmentPeriod', label: 'Treatment Dates', placeholder: 'DD-MM-YYYY to DD-MM-YYYY', type: 'text' },
      { key: 'claimAmount', label: 'Total Claim Amount (₹)', placeholder: 'e.g., 42,500', type: 'text' },
    ],
    buildBodyParagraphs: (d, emp) => [
      `I submit that ${d.patientName || 'I'} underwent medical treatment at ${d.hospitalName || '[Hospital Name]'} during the period ${d.treatmentPeriod || '[Treatment Period]'} and incurred an expenditure of ₹${d.claimAmount || '[Amount]'}.`,
      `I am submitting herewith the original Essentiality Certificate, Discharge Summary, and duly countersigned original medical bills/cash memos in prescribed proforma as required under Medical Attendance Rules (Employee ID: ${emp.employeeId || '[ID No.]'}).`,
      `I request that the medical reimbursement claim for ₹${d.claimAmount || '[Amount]'} may kindly be scrutinized and forwarded/sanctioned at the earliest.`,
    ],
    enclosures: [
      'Medical Reimbursement Application Form (Prescribed Proforma).',
      'Original Essentiality Certificate & Discharge Summary.',
      'Original Cash Memos / Pharmacy & Diagnostic Bills duly attested.',
    ],
  },
  {
    id: 'SERVICE_BOOK_ENTRY',
    name: 'Service Register Entry / Rectification Request',
    subjectLine:
      'Establishment – Request for Recording / Rectification of [ENTRY_TYPE] in Original Service Register – Reg.',
    referenceDefault: 'Telangana District Office Manual (DOM) & Service Register Rules.',
    dynamicFields: [
      {
        key: 'entryType',
        label: 'Nature of Entry',
        placeholder: 'e.g., Departmental Test Pass / Annual Increment / AAS Fixation',
        type: 'text',
      },
      {
        key: 'orderDetails',
        label: 'Supporting G.O. / Memo / Hall Ticket No.',
        placeholder: 'e.g., TGPSC Notification / Proceedings No. ...',
        type: 'text',
      },
    ],
    buildBodyParagraphs: (d, emp) => [
      `I submit that I am working as ${emp.designation || '[Designation]'} in ${emp.office || '[Office Name]'} (Employee ID: ${emp.employeeId || '[ID No.]'}).`,
      `I have ${d.entryType || 'completed the requisite service milestone'} vide ${d.orderDetails || '[Proceedings / Order Details]'}. The said entry is yet to be recorded/rectified in my original Service Register.`,
      `I enclose herewith self-attested copies of the supporting documents and request that necessary entries may kindly be made and attested in my Service Register at an early date.`,
    ],
    enclosures: ['Self-attested copy of supporting Proceedings / Certificate.'],
  },
];
