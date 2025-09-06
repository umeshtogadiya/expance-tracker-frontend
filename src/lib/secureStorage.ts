// Secure storage utility to mitigate XSS risks
export class SecureStorage {
  private static readonly TOKEN_KEY = 'et_token';
  private static readonly USER_KEY = 'et_user';
  private static readonly REFRESH_TOKEN_KEY = 'et_refresh';

  // Use sessionStorage for sensitive data to reduce XSS exposure
  static setToken(token: string): void {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem(this.TOKEN_KEY, token);
    }
  }

  static getToken(): string | null {
    if (typeof window !== 'undefined') {
      return sessionStorage.getItem(this.TOKEN_KEY);
    }
    return null;
  }

  static setUser(user: any): void {
    if (typeof window !== 'undefined') {
      // Sanitize user data before storing
      const sanitizedUser = this.sanitizeUserData(user);
      sessionStorage.setItem(this.USER_KEY, JSON.stringify(sanitizedUser));
    }
  }

  static getUser(): any | null {
    if (typeof window !== 'undefined') {
      const userData = sessionStorage.getItem(this.USER_KEY);
      if (userData) {
        try {
          return JSON.parse(userData);
        } catch {
          this.removeUser();
          return null;
        }
      }
    }
    return null;
  }

  static setRefreshToken(token: string): void {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem(this.REFRESH_TOKEN_KEY, token);
    }
  }

  static getRefreshToken(): string | null {
    if (typeof window !== 'undefined') {
      return sessionStorage.getItem(this.REFRESH_TOKEN_KEY);
    }
    return null;
  }

  static removeToken(): void {
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem(this.TOKEN_KEY);
    }
  }

  static removeUser(): void {
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem(this.USER_KEY);
    }
  }

  static removeRefreshToken(): void {
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem(this.REFRESH_TOKEN_KEY);
    }
  }

  static clearAll(): void {
    this.removeToken();
    this.removeUser();
    this.removeRefreshToken();
  }

  private static sanitizeUserData(user: any): any {
    if (!user || typeof user !== 'object') return user;
    
    const sanitized = { ...user };
    
    // Remove potentially dangerous fields
    delete sanitized.__proto__;
    delete sanitized.constructor;
    
    // Sanitize string fields
    Object.keys(sanitized).forEach(key => {
      if (typeof sanitized[key] === 'string') {
        sanitized[key] = sanitized[key].replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
      }
    });
    
    return sanitized;
  }
}