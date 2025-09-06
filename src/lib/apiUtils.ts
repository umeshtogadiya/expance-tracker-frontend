// Utility functions for API operations
export const buildSearchParams = (params: Record<string, unknown>): string => {
  if (!params || typeof params !== 'object') {
    return '';
  }
  
  const searchParams = new URLSearchParams();
  
  // Use Object.keys to avoid any potential mutation issues
  Object.keys(params).forEach((key) => {
    const value = params[key];
    if (value !== undefined && value !== null) {
      searchParams.append(key, String(value));
    }
  });
  
  return searchParams.toString();
};

export const extractArrayFromResponse = <T>(data: { data?: { transactions?: T[]; accounts?: T[]; budgets?: T[]; goals?: T[] } | T[] }): T[] => {
  const responseData = data?.data;
  if (!responseData) return [];
  
  if (Array.isArray(responseData)) return responseData;
  
  if (typeof responseData === 'object' && responseData !== null) {
    const typedData = responseData as { transactions?: T[]; accounts?: T[]; budgets?: T[]; goals?: T[] };
    if (Array.isArray(typedData.transactions)) return typedData.transactions;
    if (Array.isArray(typedData.accounts)) return typedData.accounts;
    if (Array.isArray(typedData.budgets)) return typedData.budgets;
    if (Array.isArray(typedData.goals)) return typedData.goals;
  }
  
  return [];
};

export const calculateTotals = (transactions: Array<{ type: string; amount: number }>) => {
  return transactions.reduce(
    (acc, t) => {
      if (t.type === 'income') acc.income += t.amount;
      else if (t.type === 'expense') acc.expense += t.amount;
      return acc;
    },
    { income: 0, expense: 0 }
  );
};