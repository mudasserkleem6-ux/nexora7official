/**
 * validateSearch for optional text params (filters, search text). Plain code instead of a
 * schema library, because route options ship in every visitor's first script.
 */
export function textParams<K extends string>(...keys: K[]) {
  return (search: Record<string, unknown>): { [P in K]?: string } => {
    const out: { [P in K]?: string } = {};
    for (const key of keys) {
      const value = search[key];
      // The router parses "?q=7" as a number, so numbers are kept as text.
      if (typeof value === "string" && value !== "") out[key] = value;
      else if (typeof value === "number") out[key] = String(value);
    }
    return out;
  };
}
