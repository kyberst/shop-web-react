export const isCurrency = (value: string): boolean => {
  // Simple regex to match typical currency patterns (e.g., 10.00, 10, 1,000.00)
  const currencyRegex = /^\d+(,\d{3})*(\.\d{1,2})?$/;
  return currencyRegex.test(value);
};
