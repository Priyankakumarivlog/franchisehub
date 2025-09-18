export enum ApplicationStatus {
  PENDING = 'PENDING',
  UNDER_REVIEW = 'UNDER_REVIEW',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  WITHDRAWN = 'WITHDRAWN'
}

export interface Application {
  id: string;
  franchiseId: string;
  franchiseName: string;
  partnerId: string;
  partnerName: string;
  partnerEmail: string;
  status: ApplicationStatus;
  
  // Application Data
  personalInfo: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    dateOfBirth: Date;
  };
  
  financialInfo: {
    netWorth: number;
    liquidCapital: number;
    creditScore: number;
    annualIncome: number;
    hasBusinessExperience: boolean;
    businessExperienceDetails?: string;
  };
  
  businessInfo: {
    preferredLocation: string;
    preferredStates: string[];
    timelineToOpen: string;
    fullTimeCommitment: boolean;
    hasPartners: boolean;
    partnerDetails?: string;
  };
  
  // Additional Information
  motivation: string;
  questions: string;
  references: Reference[];
  documents: Document[];
  
  // Review Information
  reviewNotes?: string;
  reviewedBy?: string;
  reviewedAt?: Date;
  rejectionReason?: string;
  
  // Metadata
  submittedAt: Date;
  updatedAt: Date;
  isActive: boolean;
}

export interface Reference {
  name: string;
  relationship: string;
  phone: string;
  email: string;
  company?: string;
}

export interface Document {
  id: string;
  name: string;
  type: string;
  url: string;
  uploadedAt: Date;
  size: number;
}

export interface ApplicationCreateData {
  franchiseId: string;
  personalInfo: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    dateOfBirth: Date;
  };
  financialInfo: {
    netWorth: number;
    liquidCapital: number;
    creditScore: number;
    annualIncome: number;
    hasBusinessExperience: boolean;
    businessExperienceDetails?: string;
  };
  businessInfo: {
    preferredLocation: string;
    preferredStates: string[];
    timelineToOpen: string;
    fullTimeCommitment: boolean;
    hasPartners: boolean;
    partnerDetails?: string;
  };
  motivation: string;
  questions: string;
  references: Reference[];
}

export interface ApplicationReviewData {
  status: ApplicationStatus;
  reviewNotes: string;
  rejectionReason?: string;
}

export interface ApplicationStats {
  totalApplications: number;
  pendingApplications: number;
  approvedApplications: number;
  rejectedApplications: number;
  statusCounts: { [key in ApplicationStatus]: number };
}
