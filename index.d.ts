/** Returns the international format (+880…) or null for invalid input. */
export function normalizePhone(input: unknown): string | null;

/** Checks the mobile number's format. */
export function isValidPhone(input: unknown): boolean;

/** Returns the masked local format (01X****XXXX) or null for invalid input. */
export function maskPhone(input: unknown): string | null;
