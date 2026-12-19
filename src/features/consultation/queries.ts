import { useMutation } from '@tanstack/react-query';
import { submitConsultationInquiry } from './api';
import type { ConsultationRequest } from './types';

export function useSubmitConsultationMutation() {
  return useMutation({
    mutationFn: (inquiry: ConsultationRequest) => submitConsultationInquiry(inquiry),
  });
}
