// Exact file location: frontend/src/constants/enrollmentForm.js

export const STUDY_LEVELS = ["Bachelor's", "Master's", 'PhD'];
export const GENDER_OPTIONS = ['Male', 'Female', 'Other'];
export const INTAKE_OPTIONS = ['Spring', 'Fall', 'Flexible'];
export const LANGUAGE_OPTIONS = ['English', 'Turkish', 'Either'];
export const YES_NO_OPTIONS = ['Yes', 'No'];
export const STATUS_OPTIONS = ['Yes', 'No', 'In Process'];
export const LEAD_SOURCE_OPTIONS = ['Social Media', 'Referral', 'Walk-in', 'Advertisement', 'Other'];
export const PAYMENT_METHOD_OPTIONS = ['Cash', 'Bank Transfer', 'Other'];
export const LEAD_STATUS_OPTIONS = ['New', 'Contacted', 'Qualified', 'Converted', 'Closed'];

export const DOC_ITEMS_LEFT = [
  { key: 'passport', label: 'Valid Passport Available' },
  { key: 'matric', label: 'Matric Certificate / Result Card Available' },
  { key: 'intermediate', label: 'Intermediate Certificate / Result Card Available' },
  { key: 'bachelorsTranscript', label: "Bachelor's Degree / Transcript Available (if applicable)" },
  { key: 'mastersTranscript', label: "Master's Degree / Transcript Available (if applicable)" }
];

export const DOC_ITEMS_RIGHT = [
  { key: 'educationalAttested', label: 'Educational Documents Attested / Verified' },
  { key: 'ibcc', label: 'IBCC / HEC Attestation Completed (if applicable)' },
  { key: 'mofa', label: 'MOFA Attestation Completed (if applicable)' },
  { key: 'translated', label: 'Academic Documents Translated (if required)' },
  { key: 'languageCertificate', label: 'English / Turkish Language Cert. Available (if applicable)' }
];

export const DISCLAIMER_TEXT =
  "1. The information provided by the student must be accurate, complete, and authentic. " +
  "2. The student is responsible for providing genuine educational documents, identification, and other supporting records. " +
  "3. Spearhead Consultants will maintain the confidentiality of the student's personal information and documents and will not disclose, distribute, or share them with unauthorized persons or third parties. " +
  "4. Information may be shared with relevant universities, authorized educational institutions, verification authorities, and other service providers strictly where necessary for processing the student's application, subject to the student's consent and applicable requirements. " +
  "5. Registration does not guarantee university admission, scholarship, or visa approval. " +
  "6. University admission and visa decisions are solely at the discretion of the relevant universities and Turkish immigration authorities. " +
  "7. The PKR 500 registration fee is for initial registration and assessment. Its refundability, if applicable, will be governed by the company's disclosed refund policy.";

export const DECLARATION_TEXT =
  'I hereby confirm that the information provided in this form is true and correct to the best of my knowledge. ' +
  'I authorize Spearhead Consultants to use my information for the purpose of evaluating and facilitating my study-abroad application, subject to the confidentiality terms stated above.';

export const FEE_NOTICE =
  'Notice: This is an initial and registration fee only, and does not constitute university admission, scholarship approval, or visa approval.';