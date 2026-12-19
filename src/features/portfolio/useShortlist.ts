import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'nakiso_shortlisted_projects';

function readStoredIds(): string[] {
    try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (!raw) return [];
        const parsed: unknown = JSON.parse(raw);
        return Array.isArray(parsed)
            ? parsed.filter((item): item is string => typeof item === 'string')
            : [];
    } catch {
        return [];
    }
}

export function useShortlist() {
    const [shortlistedIds, setShortlistedIds] = useState<string[]>(readStoredIds);

    useEffect(() => {
        try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(shortlistedIds));
        } catch {
            // Ignore storage quota or private browsing errors
        }
    }, [shortlistedIds]);

    const toggleShortlist = useCallback((projectId: string) => {
        setShortlistedIds((prev) =>
            prev.includes(projectId)
                ? prev.filter((id) => id !== projectId)
                : [...prev, projectId]
        );
    }, []);

    const isShortlisted = useCallback(
        (projectId: string) => shortlistedIds.includes(projectId),
        [shortlistedIds]
    );

    return {
        shortlistedIds,
        shortlistCount: shortlistedIds.length,
        toggleShortlist,
        isShortlisted,
    };
}