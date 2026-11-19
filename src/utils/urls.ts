const base = import.meta.env.BASE_URL.replace(/\/+$/, '');

export function sitePath(path = ''): string {
  const suffix = path.replace(/^\/+/, '');
  return `${base}/${suffix}`;
}
