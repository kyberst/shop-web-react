export const buildQueryString = (options?: Record<string, any>) => {
  if (!options) return '';
  const params = new URLSearchParams();
  Object.entries(options).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      if (key === 'limit') {
        params.append('pageSize', String(value));
      } else {
        params.append(key, String(value));
      }
    }
  });
  const str = params.toString();
  return str ? `?${str}` : '';
};
