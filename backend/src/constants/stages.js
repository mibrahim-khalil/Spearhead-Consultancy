export const APPLICATION_STAGES = {
  // 1. Initial Document Stage
  DOCUMENTS_UNDER_REVIEW: 'Documents Under Review',
  SUBMITTED: 'Submitted',
  UNDER_REVIEW: 'Under Review',

  // 2. University Submission
  OFFER_APPLIED: 'Offer Applied',
  FORWARDED: 'Forwarded to University',

  // 3. Official Offer Stage (Student downloads Offer Letter PDF)
  OFFER_RECEIVED: 'Offer Received',
  OFFER_MADE: 'Offer Made',

  // 4. SWIFT Bank Wire Deposit Stage (Student uploads SWIFT receipt)
  SWIFT_DEPOSIT_PENDING: 'SWIFT Deposit Pending',
  SWIFT_DEPOSIT_PAID: 'SWIFT Deposit Paid',

  // 5. Visa Processing Stage
  VISA_APPLIED: 'Visa Applied',

  // 6A. Visa Outcome: Approved Branch
  VISA_APPROVED: 'Visa Approved',
  ENROLLED: 'Enrolled', // Registered at Uni (Case Won)

  // 6B. Visa Outcome: Rejected / Refund Branch
  VISA_REJECTED: 'Visa Rejected',
  REFUND_APPLIED: 'Refund Applied', // Defined SLA Timeline
  REFUND_RECEIVED: 'Refund Received',
  COMPLETED_REFUNDED: 'Completed (Refunded)', // Case Closed

  // Fallback Aliases
  ACCEPTED: 'Accepted',
  REJECTED: 'Rejected',
  CLOSED: 'Closed',
};

export default APPLICATION_STAGES;