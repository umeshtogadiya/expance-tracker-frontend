export const validateEmail = (email: string): boolean => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

export const validatePasswordStrength = (password: string): boolean => {
  return password.length >= 8 && 
         /[a-z]/.test(password) && 
         /[A-Z]/.test(password) && 
         /\d/.test(password);
};

export const getPasswordStrengthScore = (password: string): number => {
  let score = 0;
  
  if (password.length >= 8) score += 1;
  if (password.length >= 12) score += 1;
  if (/[a-z]/.test(password)) score += 1;
  if (/[A-Z]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[^a-zA-Z0-9]/.test(password)) score += 1;
  
  return score;
};

export const getPasswordStrengthLabel = (score: number): { label: string; color: string } => {
  if (score <= 2) return { label: 'Weak', color: 'text-red-600' };
  if (score <= 4) return { label: 'Medium', color: 'text-yellow-600' };
  return { label: 'Strong', color: 'text-green-600' };
};

export const formatToken = (token: string): string => {
  return token.replace(/\D/g, '').slice(0, 6);
};

export const generateSecureToken = (): string => {
  const array = new Uint8Array(32);
  crypto.getRandomValues(array);
  return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
};

export const hashToken = (token: string): string => {
  // This would typically use a proper crypto library in production
  // For demo purposes, using a simple hash
  let hash = 0;
  for (let i = 0; i < token.length; i++) {
    const char = token.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32-bit integer
  }
  return hash.toString(16);
};

export const isTokenExpired = (expiryDate: string): boolean => {
  return new Date(expiryDate) <= new Date();
};

export const formatLastPasswordChange = (date: string | null): string => {
  if (!date) return 'Never';
  
  const changeDate = new Date(date);
  const now = new Date();
  const diffInDays = Math.floor((now.getTime() - changeDate.getTime()) / (1000 * 60 * 60 * 24));
  
  if (diffInDays === 0) return 'Today';
  if (diffInDays === 1) return 'Yesterday';
  if (diffInDays < 30) return `${diffInDays} days ago`;
  if (diffInDays < 365) return `${Math.floor(diffInDays / 30)} months ago`;
  return changeDate.toLocaleDateString();
};

export const getSecurityRecommendations = (settings: {
  twoFactorEnabled: boolean;
  lastPasswordChange: string | null;
}): string[] => {
  const recommendations: string[] = [];
  
  if (!settings.twoFactorEnabled) {
    recommendations.push('Enable two-factor authentication for better security');
  }
  
  if (!settings.lastPasswordChange) {
    recommendations.push('Set a strong password for your account');
  } else {
    const daysSinceChange = Math.floor(
      (new Date().getTime() - new Date(settings.lastPasswordChange).getTime()) / (1000 * 60 * 60 * 24)
    );
    if (daysSinceChange > 90) {
      recommendations.push('Consider changing your password (last changed over 90 days ago)');
    }
  }
  
  return recommendations;
};