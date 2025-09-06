import { Budget, Transaction } from '../types';

export interface BudgetCalculations {
  spent: number;
  remaining: number;
  spentPercentage: number;
  isOverBudget: boolean;
  dailyBudget: number;
  daysRemaining: number;
  projectedSpend: number;
  onTrack: boolean;
}

export interface BudgetAlert {
  type: 'success' | 'warning' | 'danger' | 'info';
  message: string;
  percentage: number;
  budgetId: string;
  budgetName: string;
}

/**
 * Calculate comprehensive budget metrics
 */
export const calculateBudgetMetrics = (
  budget: Budget,
  transactions: Transaction[] = []
): BudgetCalculations => {
  // Calculate actual spent amount from transactions
  const spent = transactions
    .filter(t => 
      t.type === 'expense' && 
      t.category === budget.category &&
      new Date(t.date) >= getPeriodStartDate(budget.period)
    )
    .reduce((sum, t) => sum + t.amount, 0);

  const remaining = budget.amount - spent;
  const spentPercentage = budget.amount > 0 ? (spent / budget.amount) * 100 : 0;
  const isOverBudget = spent > budget.amount;
  
  // Calculate daily budget and days remaining
  const { dailyBudget, daysRemaining } = calculateDailyBudget(budget);
  
  // Calculate projected spend based on current rate
  const daysElapsed = getDaysElapsed(budget.period);
  const dailySpendRate = daysElapsed > 0 ? spent / daysElapsed : 0;
  const totalDaysInPeriod = getTotalDaysInPeriod(budget.period);
  const projectedSpend = dailySpendRate * totalDaysInPeriod;
  
  // Determine if on track
  const onTrack = projectedSpend <= budget.amount;

  return {
    spent,
    remaining,
    spentPercentage,
    isOverBudget,
    dailyBudget,
    daysRemaining,
    projectedSpend,
    onTrack
  };
};

/**
 * Calculate daily budget and remaining days
 */
export const calculateDailyBudget = (budget: Budget): { dailyBudget: number; daysRemaining: number } => {
  const totalDays = getTotalDaysInPeriod(budget.period);
  const daysRemaining = getDaysRemaining(budget.period);
  const dailyBudget = budget.amount / totalDays;

  return { dailyBudget, daysRemaining };
};

/**
 * Get period start date based on budget period
 */
export const getPeriodStartDate = (period: string): Date => {
  const now = new Date();
  const startDate = new Date();

  switch (period.toLowerCase()) {
    case 'daily':
      startDate.setHours(0, 0, 0, 0);
      break;
    case 'weekly':
      const dayOfWeek = now.getDay();
      startDate.setDate(now.getDate() - dayOfWeek);
      startDate.setHours(0, 0, 0, 0);
      break;
    case 'monthly':
      startDate.setDate(1);
      startDate.setHours(0, 0, 0, 0);
      break;
    case 'yearly':
      startDate.setMonth(0, 1);
      startDate.setHours(0, 0, 0, 0);
      break;
    default:
      startDate.setDate(1);
      startDate.setHours(0, 0, 0, 0);
  }

  return startDate;
};

/**
 * Get total days in current period
 */
export const getTotalDaysInPeriod = (period: string): number => {
  const now = new Date();
  
  switch (period.toLowerCase()) {
    case 'daily':
      return 1;
    case 'weekly':
      return 7;
    case 'monthly':
      return new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    case 'yearly':
      return isLeapYear(now.getFullYear()) ? 366 : 365;
    default:
      return new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  }
};

/**
 * Get days remaining in current period
 */
export const getDaysRemaining = (period: string): number => {
  const now = new Date();
  const endDate = getPeriodEndDate(period);
  const diffTime = endDate.getTime() - now.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

/**
 * Get days elapsed in current period
 */
export const getDaysElapsed = (period: string): number => {
  const now = new Date();
  const startDate = getPeriodStartDate(period);
  const diffTime = now.getTime() - startDate.getTime();
  return Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;
};

/**
 * Get period end date
 */
export const getPeriodEndDate = (period: string): Date => {
  const now = new Date();
  const endDate = new Date();

  switch (period.toLowerCase()) {
    case 'daily':
      endDate.setHours(23, 59, 59, 999);
      break;
    case 'weekly':
      const dayOfWeek = now.getDay();
      endDate.setDate(now.getDate() + (6 - dayOfWeek));
      endDate.setHours(23, 59, 59, 999);
      break;
    case 'monthly':
      endDate.setMonth(now.getMonth() + 1, 0);
      endDate.setHours(23, 59, 59, 999);
      break;
    case 'yearly':
      endDate.setMonth(11, 31);
      endDate.setHours(23, 59, 59, 999);
      break;
    default:
      endDate.setMonth(now.getMonth() + 1, 0);
      endDate.setHours(23, 59, 59, 999);
  }

  return endDate;
};

/**
 * Check if year is leap year
 */
export const isLeapYear = (year: number): boolean => {
  return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
};

/**
 * Generate budget alerts based on spending patterns
 */
export const generateBudgetAlerts = (
  budgets: Budget[],
  transactions: Transaction[] = []
): BudgetAlert[] => {
  const alerts: BudgetAlert[] = [];

  budgets.forEach(budget => {
    const metrics = calculateBudgetMetrics(budget, transactions);
    
    if (metrics.isOverBudget) {
      alerts.push({
        type: 'danger',
        message: `${budget.name} is over budget by ₹${Math.abs(metrics.remaining).toLocaleString()}`,
        percentage: metrics.spentPercentage,
        budgetId: budget._id,
        budgetName: budget.name
      });
    } else if (metrics.spentPercentage >= 95) {
      alerts.push({
        type: 'danger',
        message: `${budget.name} is ${metrics.spentPercentage.toFixed(1)}% spent - almost over budget!`,
        percentage: metrics.spentPercentage,
        budgetId: budget._id,
        budgetName: budget.name
      });
    } else if (metrics.spentPercentage >= 80) {
      alerts.push({
        type: 'warning',
        message: `${budget.name} is ${metrics.spentPercentage.toFixed(1)}% spent`,
        percentage: metrics.spentPercentage,
        budgetId: budget._id,
        budgetName: budget.name
      });
    } else if (!metrics.onTrack && metrics.projectedSpend > budget.amount) {
      alerts.push({
        type: 'warning',
        message: `${budget.name} is projected to exceed budget by ₹${(metrics.projectedSpend - budget.amount).toLocaleString()}`,
        percentage: metrics.spentPercentage,
        budgetId: budget._id,
        budgetName: budget.name
      });
    } else if (metrics.spentPercentage >= 50) {
      alerts.push({
        type: 'info',
        message: `${budget.name} is ${metrics.spentPercentage.toFixed(1)}% spent - halfway through budget`,
        percentage: metrics.spentPercentage,
        budgetId: budget._id,
        budgetName: budget.name
      });
    }
  });

  return alerts.sort((a, b) => b.percentage - a.percentage);
};

/**
 * Get budget status color based on spending percentage
 */
export const getBudgetStatusColor = (spentPercentage: number): string => {
  if (spentPercentage >= 100) return 'text-red-600 bg-red-50 border-red-200';
  if (spentPercentage >= 80) return 'text-yellow-600 bg-yellow-50 border-yellow-200';
  if (spentPercentage >= 60) return 'text-blue-600 bg-blue-50 border-blue-200';
  return 'text-green-600 bg-green-50 border-green-200';
};

/**
 * Get progress bar color based on spending percentage
 */
export const getProgressBarColor = (spentPercentage: number): string => {
  if (spentPercentage >= 100) return 'bg-red-500';
  if (spentPercentage >= 80) return 'bg-yellow-500';
  if (spentPercentage >= 60) return 'bg-blue-500';
  return 'bg-green-500';
};

/**
 * Format budget period display
 */
export const formatBudgetPeriod = (period: string): string => {
  return period.charAt(0).toUpperCase() + period.slice(1).toLowerCase();
};

/**
 * Calculate budget utilization summary
 */
export const calculateBudgetSummary = (
  budgets: Budget[],
  transactions: Transaction[] = []
): {
  totalBudgets: number;
  totalBudgetAmount: number;
  totalSpentAmount: number;
  averageUtilization: number;
  overBudgetCount: number;
  activeBudgets: number;
} => {
  const activeBudgets = budgets.filter(b => b.status === 'active');
  const totalBudgetAmount = activeBudgets.reduce((sum, b) => sum + b.amount, 0);
  
  let totalSpentAmount = 0;
  let overBudgetCount = 0;

  activeBudgets.forEach(budget => {
    const metrics = calculateBudgetMetrics(budget, transactions);
    totalSpentAmount += metrics.spent;
    if (metrics.isOverBudget) overBudgetCount++;
  });

  const averageUtilization = totalBudgetAmount > 0 ? (totalSpentAmount / totalBudgetAmount) * 100 : 0;

  return {
    totalBudgets: budgets.length,
    totalBudgetAmount,
    totalSpentAmount,
    averageUtilization,
    overBudgetCount,
    activeBudgets: activeBudgets.length
  };
};

/**
 * Get recommended daily spending based on remaining budget and days
 */
export const getRecommendedDailySpending = (budget: Budget, transactions: Transaction[] = []): number => {
  const metrics = calculateBudgetMetrics(budget, transactions);
  
  if (metrics.daysRemaining <= 0) return 0;
  if (metrics.remaining <= 0) return 0;
  
  return metrics.remaining / metrics.daysRemaining;
};

/**
 * Check if budget needs attention (over 80% spent or projected to exceed)
 */
export const budgetNeedsAttention = (budget: Budget, transactions: Transaction[] = []): boolean => {
  const metrics = calculateBudgetMetrics(budget, transactions);
  return metrics.spentPercentage >= 80 || !metrics.onTrack;
};

/**
 * Get budget health score (0-100)
 */
export const getBudgetHealthScore = (budget: Budget, transactions: Transaction[] = []): number => {
  const metrics = calculateBudgetMetrics(budget, transactions);
  
  if (metrics.isOverBudget) return 0;
  if (metrics.spentPercentage >= 95) return 10;
  if (metrics.spentPercentage >= 80) return 30;
  if (!metrics.onTrack) return 50;
  if (metrics.spentPercentage >= 60) return 70;
  if (metrics.spentPercentage >= 40) return 85;
  return 100;
};