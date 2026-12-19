import { useMutation } from '@tanstack/react-query';
import { searchPortfolioSemantic } from '@/features/portfolio/semanticSearchApi';
import type { DesignProject } from '@/features/portfolio/types';
import type {
    SemanticSearchRequest,
    SemanticSearchResponse,
} from '@/features/portfolio/semanticSearchSchema';

export interface SemanticSearchMutationVariables {
    request: SemanticSearchRequest;
    projects: DesignProject[];
}

export function useSemanticSearchMutation() {
    return useMutation<
        SemanticSearchResponse,
        Error,
        SemanticSearchMutationVariables
    >({
        mutationKey: ['portfolio', 'semantic-search'],
        mutationFn: ({ request, projects }) =>
            searchPortfolioSemantic(request, projects),
    });
}