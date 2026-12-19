export type SpaceType =
  | 'Full Home'
  | 'Single Room Sanctuary'
  | 'Renovation'
  | 'Art & Furniture Curation';

export interface ConsultationRequest {
  fullName: string;
  email: string;
  phone?: string;
  projectLocation: string;
  spaceType: SpaceType;
  estimatedBudgetRange: string;
  visionNotes: string;
  projectType: string;
  preferredDate?: string;
  message: string;
  referenceProjectId?: string;
  referenceProjectTitle?: string;
}

export interface ConsultationResponse {
  id: string;
  status: 'recived' | 'scheduled';
  submittedAt: string;
  message: string;
}
