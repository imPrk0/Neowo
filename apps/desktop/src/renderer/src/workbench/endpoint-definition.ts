import type { ExpectedResponse } from '@neowo/contracts';

export const fieldTypes = ['string', 'integer', 'number', 'boolean', 'object', 'array', 'null'] as const;
export const requestContentTypes = [
    '',
    'application/json',
    'application/x-www-form-urlencoded',
    'multipart/form-data',
    'text/plain',
    'application/xml',
    'application/octet-stream'
] as const;

export interface DesignField {
    id: number;
    name: string;
    type: (typeof fieldTypes)[number];
    required: boolean;
    description: string;
    children: DesignField[];
}

export interface DesignedResponse extends ExpectedResponse {
    headers: DesignField[];
    schema: DesignField;
}

interface EndpointDefinition {
    tags: string;
    headers: DesignField[];
    query: DesignField[];
    path: DesignField[];
    authorization: string;
    contentType: (typeof requestContentTypes)[number];
    bodySchema: DesignField;
    formFields: DesignField[];
    bodyExample: string;
}

let fieldSequence = 0;

export function createDesignField(options: Partial<Pick<DesignField, 'type' | 'required'>> = {}): DesignField {
    return {
        id: ++fieldSequence,
        name: '',
        type: 'string',
        required: false,
        description: '',
        children: [],
        ...options
    };
}

export function createEndpointDefinition(): EndpointDefinition {
    return {
        tags: '',
        headers: [],
        query: [],
        path: [],
        authorization: '',
        contentType: '',
        bodySchema: createDesignField({ type: 'object', required: true }),
        formFields: [],
        bodyExample: ''
    };
}
