// API Security middleware and utilities
import { InputValidator } from './validation';
import { XSSProtection } from './security';

export class APISecurityMiddleware {
  // Rate limiting state
  private static requestCounts = new Map<string, { count: number; resetTime: number }>();
  private static readonly RATE_LIMIT = 100; // requests per minute
  private static readonly RATE_WINDOW = 60 * 1000; // 1 minute

  // Check rate limiting
  static checkRateLimit(endpoint: string): boolean {
    const now = Date.now();
    const key = endpoint;
    const current = this.requestCounts.get(key);

    if (!current || now > current.resetTime) {
      this.requestCounts.set(key, { count: 1, resetTime: now + this.RATE_WINDOW });
      return true;
    }

    if (current.count >= this.RATE_LIMIT) {
      return false;
    }

    current.count++;
    return true;
  }

  // Sanitize request data
  static sanitizeRequest(data: any): any {
    if (!data) return data;

    if (typeof data === 'string') {
      return XSSProtection.sanitizeHTML(data);
    }

    if (Array.isArray(data)) {
      return data.map(item => this.sanitizeRequest(item)).slice(0, 100);
    }

    if (typeof data === 'object') {
      return InputValidator.sanitizeObject(data);
    }

    return data;
  }

  // Validate request headers
  static validateHeaders(headers: Record<string, string>): Record<string, string> {
    const sanitizedHeaders: Record<string, string> = {};
    
    Object.keys(headers).forEach(key => {
      const sanitizedKey = key.replace(/[^a-zA-Z0-9\-_]/g, '').toLowerCase();
      const sanitizedValue = headers[key]?.replace(/[\r\n]/g, '').substring(0, 500);
      
      if (sanitizedKey && sanitizedValue) {
        sanitizedHeaders[sanitizedKey] = sanitizedValue;
      }
    });

    return sanitizedHeaders;
  }

  // Generate request signature for integrity
  static generateRequestSignature(method: string, url: string, body?: any): string {
    const data = `${method}:${url}:${body ? JSON.stringify(body) : ''}`;
    return btoa(data).substring(0, 32);
  }

  // Validate response data
  static validateResponse(data: any): any {
    if (!data) return data;

    if (typeof data === 'string') {
      return XSSProtection.sanitizeForDisplay(data);
    }

    if (Array.isArray(data)) {
      return data.map(item => this.validateResponse(item));
    }

    if (typeof data === 'object') {
      const sanitized: any = {};
      Object.keys(data).forEach(key => {
        if (key.startsWith('__') || key === 'constructor' || key === 'prototype') {
          return; // Skip dangerous properties
        }
        sanitized[key] = this.validateResponse(data[key]);
      });
      return sanitized;
    }

    return data;
  }
}

// Security headers for requests
export const SECURITY_HEADERS = {
  'X-Requested-With': 'XMLHttpRequest',
  'X-Content-Type-Options': 'nosniff',
  'Cache-Control': 'no-cache, no-store, must-revalidate',
  'Pragma': 'no-cache'
};

// Secure fetch wrapper
export async function secureFetch(url: string, options: RequestInit = {}): Promise<Response> {
  // Check rate limiting
  if (!APISecurityMiddleware.checkRateLimit(url)) {
    throw new Error('Rate limit exceeded');
  }

  // Sanitize request body
  if (options.body && typeof options.body === 'string') {
    try {
      const parsed = JSON.parse(options.body);
      const sanitized = APISecurityMiddleware.sanitizeRequest(parsed);
      options.body = JSON.stringify(sanitized);
    } catch {
      // If not JSON, sanitize as string
      options.body = XSSProtection.sanitizeHTML(options.body);
    }
  }

  // Add security headers
  options.headers = {
    ...SECURITY_HEADERS,
    ...options.headers
  };

  // Validate URL
  const sanitizedUrl = url.replace(/[<>]/g, '');

  return fetch(sanitizedUrl, options);
}