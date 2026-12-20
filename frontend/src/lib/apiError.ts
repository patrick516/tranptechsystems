// src/lib/apiError.ts
/** Small helper so a thrown API error surfaces a readable message. */
export function errorMessage(err: unknown, fallback: string): string {
  const candidate = (err as { response?: { data?: { message?: string } } })
    ?.response?.data?.message;
  return candidate || fallback;
}
