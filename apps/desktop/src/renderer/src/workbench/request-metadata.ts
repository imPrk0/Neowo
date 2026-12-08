import type { RequestDraft } from '@neowo/contracts';

export const requestStatuses = ['developing', 'completed', 'needsChanges', 'deprecated'] as const;
export type RequestStatus = (typeof requestStatuses)[number];
export const defaultRequestStatus: RequestStatus = 'developing';

export const shortMethods: Record<RequestDraft['method'], string> = {
    GET: 'GET',
    POST: 'POST',
    PUT: 'PUT',
    PATCH: 'PTCH',
    DELETE: 'DEL',
    HEAD: 'HEAD',
    OPTIONS: 'OPT'
};
