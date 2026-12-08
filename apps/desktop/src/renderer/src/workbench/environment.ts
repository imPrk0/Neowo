export interface EnvironmentSettings {
    name: string;
    baseUrl: string;
    variables: Map<string, string>;
}

export const RANDOM_INT_VARIABLE = '$randomInt';

const variablePattern = /\{\{([^{}]*)}}/g;
const variableNamePattern = /^[A-Za-z_][\w.-]{0,63}$/;
const randomIntPattern = /^\$randomInt(?:\([ \t]*(-?\d+)?[ \t]*,[ \t]*(-?\d+)?[ \t]*\))?$/;
const baseUrlPrefix = /^\{\{[ \t]*baseUrl[ \t]*}}(?=[/?#]|$)/;
const encodedVariablePattern = /%7b%7b((?:(?!%7b%7b)[^/?#&={}])*?)%7d%7d/gi;

export function parseEnvironment(name: string, value: string, source: string): EnvironmentSettings | undefined {
    const baseUrl = URL.parse(value.trim());
    if (
        !name.trim() ||
        name.length > 60 ||
        value.length > 4096 ||
        source.length > 24_000 ||
        (value.trim() &&
            (!/^https?:\/\//i.test(value.trim()) ||
                /[?#]/.test(value) ||
                !baseUrl ||
                !['http:', 'https:'].includes(baseUrl.protocol) ||
                baseUrl.username ||
                baseUrl.password ||
                baseUrl.search ||
                baseUrl.hash))
    )
        return undefined;

    const variables = new Map<string, string>();
    for (const line of source.split(/\r?\n/)) {
        if (!line.trim()) continue;
        const separator = line.indexOf('=');
        const key = line.slice(0, separator).trim();
        if (
            separator < 1 ||
            !variableNamePattern.test(key) ||
            key === 'baseUrl' ||
            variables.has(key) ||
            variables.size >= 40
        )
            return undefined;
        variables.set(key, line.slice(separator + 1));
    }
    return { name: name.trim(), baseUrl: baseUrl?.href.replace(/\/$/, '') ?? '', variables };
}

export function environmentVariables(environment: EnvironmentSettings): ReadonlyMap<string, string> {
    return environment.baseUrl
        ? new Map([['baseUrl', environment.baseUrl], ...environment.variables])
        : environment.variables;
}

function decodeUrlVariables(source: string) {
    return source.replace(encodedVariablePattern, (token: string, encoded: string) => {
        // Query table serialization escapes both delimiters and the expression.
        const expression = new URLSearchParams(`variable=${encoded}`).get('variable')?.trim() ?? '';
        return variableNamePattern.test(expression) || expression.startsWith(RANDOM_INT_VARIABLE)
            ? `{{${expression}}}`
            : token;
    });
}

function randomInt(expression: string) {
    const range = randomIntPattern.exec(expression);
    if (!range) return undefined;
    const min = Number(range[1] ?? 0);
    const max = Number(range[2] ?? 1000);
    const size = max - min + 1;
    if (!Number.isSafeInteger(min) || !Number.isSafeInteger(max) || !Number.isSafeInteger(size) || size < 1) {
        return undefined;
    }
    return String(min + Math.floor(Math.random() * size));
}

export function substituteVariables(
    source: string,
    variables: ReadonlyMap<string, string>,
    transform = (value: string) => value
) {
    let missing = false;
    const result = source.replace(variablePattern, (token: string, expression: string) => {
        const key = expression.trim();
        const value = variableNamePattern.test(key) ? variables.get(key) : randomInt(key);
        if (value === undefined) {
            missing = true;
            return token;
        }
        return transform(value);
    });
    return missing ? undefined : result;
}

export function resolveRequestUrl(template: string, environment: EnvironmentSettings) {
    let source = template.trim();
    if (baseUrlPrefix.test(source)) {
        if (!environment.baseUrl) return undefined;
        source = source.replace(baseUrlPrefix, () => environment.baseUrl);
    }
    const parts = /^(https?:\/\/[^/?#]+)(.*)$/i.exec(source);
    if (parts?.[1] === undefined || parts[2] === undefined || /[{}]/.test(parts[1])) return undefined;
    try {
        const resolved = substituteVariables(
            decodeUrlVariables(parts[2]),
            environmentVariables(environment),
            encodeURIComponent
        );
        return resolved === undefined ? undefined : parts[1] + resolved;
    } catch {
        return undefined;
    }
}

export function getDocumentationPath(template: string) {
    const url = URL.parse(template.trim().replace(baseUrlPrefix, 'http://neowo.invalid'));
    if (!url || !['http:', 'https:'].includes(url.protocol)) return undefined;
    return decodeUrlVariables(url.pathname).replace(variablePattern, (token: string, expression: string) => {
        const key = expression.trim();
        if (variableNamePattern.test(key)) return `{${key}}`;
        return randomIntPattern.test(key) ? '{randomInt}' : token;
    });
}
