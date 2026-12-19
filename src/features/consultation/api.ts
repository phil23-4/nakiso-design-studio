import { api } from '@/lib/api';
import type { ConsultationInquiry, ConsultationResponse } from './types';

const USE_MOCK = !import.meta.env.VITE_API_URL;

export async function submitConsultationInquiry(
  payload: ConsultationInquiry
): Promise<ConsultationResponse> {
  if (USE_MOCK) {
    await new Promise((resolve) => setTimeout(resolve, 600));
    return {
      id: `inq_${Date.now()}`,
      submittedAt: new Date().toISOString(),
      message: 'Thank you. Our studio director will review your vision and respond within 48 hours.',
    };
  }

  return api.post<ConsultationResponse>('/consultations', payload);
}
