import { store } from '../store';
import { notificationApi } from '../store/api/notificationApi';

export const createBudgetAlert = async (
  budgetId: string,
  budgetName: string,
  spentAmount: number,
  budgetAmount: number,
  spentPercentage: number
) => {
  try {
    await store.dispatch(
      notificationApi.endpoints.createNotification.initiate({
        title: 'Budget Alert',
        message: `You've spent ${spentPercentage.toFixed(1)}% of your ${budgetName} budget (₹${spentAmount.toLocaleString()} of ₹${budgetAmount.toLocaleString()})`,
        type: 'budget',
        priority: spentPercentage > 100 ? 'high' : spentPercentage > 90 ? 'medium' : 'low',
        relatedResource: {
          resourceId: budgetId,
          resourceType: 'Budget',
          resourceName: budgetName
        },
        data: {
          budgetId,
          spentAmount,
          budgetAmount,
          spentPercentage
        }
      })
    );
  } catch (error) {
    console.error('Failed to create budget alert:', error);
  }
};

export const createGoalMilestoneAlert = async (
  goalId: string,
  goalName: string,
  milestone: number,
  currentAmount: number,
  targetAmount: number
) => {
  try {
    await store.dispatch(
      notificationApi.endpoints.createNotification.initiate({
        title: 'Goal Milestone Achieved!',
        message: `Congratulations! You've reached ${milestone}% of your ${goalName} goal (₹${currentAmount.toLocaleString()} of ₹${targetAmount.toLocaleString()})`,
        type: 'goal',
        priority: 'medium',
        relatedResource: {
          resourceId: goalId,
          resourceType: 'Goal',
          resourceName: goalName
        },
        data: {
          goalId,
          milestone,
          currentAmount,
          targetAmount,
          progress: (currentAmount / targetAmount) * 100
        }
      })
    );
  } catch (error) {
    console.error('Failed to create goal milestone alert:', error);
  }
};

export const createLowBalanceAlert = async (
  accountId: string,
  accountName: string,
  currentBalance: number,
  threshold: number
) => {
  try {
    await store.dispatch(
      notificationApi.endpoints.createNotification.initiate({
        title: 'Low Balance Alert',
        message: `Your ${accountName} balance is ₹${currentBalance.toLocaleString()}, below your threshold of ₹${threshold.toLocaleString()}`,
        type: 'low-balance',
        priority: 'high',
        relatedResource: {
          resourceId: accountId,
          resourceType: 'Account',
          resourceName: accountName
        },
        data: {
          accountId,
          currentBalance,
          threshold
        }
      })
    );
  } catch (error) {
    console.error('Failed to create low balance alert:', error);
  }
};

export const createBillReminderAlert = async (
  billId: string,
  billName: string,
  amount: number,
  dueDate: string
) => {
  try {
    await store.dispatch(
      notificationApi.endpoints.createNotification.initiate({
        title: 'Bill Reminder',
        message: `${billName} of ₹${amount.toLocaleString()} is due on ${new Date(dueDate).toLocaleDateString()}`,
        type: 'bill',
        priority: 'medium',
        relatedResource: {
          resourceId: billId,
          resourceType: 'Bill',
          resourceName: billName
        },
        data: {
          billId,
          amount,
          dueDate
        }
      })
    );
  } catch (error) {
    console.error('Failed to create bill reminder:', error);
  }
};

export const createMerchantDetectionAlert = async (
  merchantId: string,
  merchantName: string,
  transactionTitle: string
) => {
  try {
    await store.dispatch(
      notificationApi.endpoints.createNotification.initiate({
        title: 'Merchant Auto-Detected',
        message: `Merchant "${merchantName}" was automatically detected for transaction "${transactionTitle}"`,
        type: 'general',
        priority: 'low',
        relatedResource: {
          resourceId: merchantId,
          resourceType: 'Merchant',
          resourceName: merchantName
        },
        data: {
          merchantId,
          transactionTitle,
          autoDetected: true
        }
      })
    );
  } catch (error) {
    console.error('Failed to create merchant detection alert:', error);
  }
};

export const scheduleRecurringReminder = async (
  title: string,
  message: string,
  scheduledFor: Date,
  relatedResourceId?: string,
  relatedResourceType?: string
) => {
  try {
    await store.dispatch(
      notificationApi.endpoints.scheduleNotification.initiate({
        title,
        message,
        type: 'bill',
        scheduledFor: scheduledFor.toISOString(),
        channels: {
          inApp: { enabled: true },
          email: { enabled: true }
        }
      })
    );
  } catch (error) {
    console.error('Failed to schedule reminder:', error);
  }
};

export const getNotificationTypeIcon = (type: string): string => {
  const icons = {
    budget: '💰',
    goal: '🎯',
    bill: '📄',
    'low-balance': '⚠️',
    general: '📢',
    reimbursement: '💳',
    merchant: '🏪'
  };
  return icons[type as keyof typeof icons] || '📢';
};

export const getNotificationPriorityColor = (priority: string): string => {
  switch (priority) {
    case 'high': return 'text-red-600 bg-red-100 border-red-300';
    case 'medium': return 'text-yellow-600 bg-yellow-100 border-yellow-300';
    case 'low': return 'text-green-600 bg-green-100 border-green-300';
    default: return 'text-gray-600 bg-gray-100 border-gray-300';
  }
};

export const formatNotificationTime = (dateString: string): string => {
  const date = new Date(dateString);
  const now = new Date();
  const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
  
  if (diffInMinutes < 1) return 'Just now';
  if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
  if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
  if (diffInMinutes < 10080) return `${Math.floor(diffInMinutes / 1440)}d ago`;
  return date.toLocaleDateString();
};