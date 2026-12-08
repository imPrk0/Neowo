export function isOneOf<const T extends string>(options: readonly T[], value: string): value is T {
    return options.some((option) => option === value);
}
