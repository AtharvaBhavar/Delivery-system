export function nowISODate() {
  return new Date().toISOString().split('T')[0];
}
