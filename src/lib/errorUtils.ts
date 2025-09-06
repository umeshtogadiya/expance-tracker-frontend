export const parseErrorMessage = (error: unknown, defaultMessage: string): string => {
  if (error && typeof error === 'object' && 'data' in error && 
      error.data && typeof error.data === 'object' && 'message' in error.data) {
    return String(error.data.message);
  }
  return defaultMessage;
};