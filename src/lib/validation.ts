// Input validation and sanitization utilities
export class InputValidator {
  // Sanitize string inputs to prevent injection attacks
  static sanitizeString(input: string): string {
    if (typeof input !== 'string') return '';
    
    return input
      .replace(/[<>]/g, '') // Remove potential HTML tags
      .replace(/['"]/g, '') // Remove quotes that could break JSON
      .replace(/[\\]/g, '') // Remove backslashes
      .trim()
      .substring(0, 1000); // Limit length
  }

  // Validate and sanitize object for API requests
  static sanitizeObject(obj: any): any {
    if (!obj || typeof obj !== 'object') return {};
    
    const sanitized: any = {};
    
    Object.keys(obj).forEach(key => {
      const value = obj[key];
      
      if (typeof value === 'string') {
        sanitized[key] = this.sanitizeString(value);
      } else if (typeof value === 'number') {
        sanitized[key] = isFinite(value) ? value : 0;
      } else if (typeof value === 'boolean') {
        sanitized[key] = Boolean(value);
      } else if (Array.isArray(value)) {
        sanitized[key] = value.map(item => 
          typeof item === 'string' ? this.sanitizeString(item) : item
        ).slice(0, 100); // Limit array size
      } else if (value && typeof value === 'object') {
        sanitized[key] = this.sanitizeObject(value);
      }
    });
    
    return sanitized;
  }

  // Validate ID parameters
  static validateId(id: string | number): string {
    if (typeof id === 'number') {
      return id.toString();
    }
    
    if (typeof id === 'string') {
      // Allow alphanumeric, hyphens, and underscores only
      const sanitized = id.replace(/[^a-zA-Z0-9\-_]/g, '').substring(0, 50);
      return sanitized;
    }
    
    return '';
  }

  // Validate query parameters
  static sanitizeQueryParams(params: Record<string, any>): Record<string, any> {
    const sanitized: Record<string, any> = {};
    
    Object.keys(params).forEach(key => {
      const value = params[key];
      
      if (value !== undefined && value !== null) {
        if (typeof value === 'string') {
          sanitized[key] = this.sanitizeString(value);
        } else if (typeof value === 'number') {
          sanitized[key] = isFinite(value) ? value : undefined;
        } else if (typeof value === 'boolean') {
          sanitized[key] = Boolean(value);
        }
      }
    });
    
    return sanitized;
  }
}