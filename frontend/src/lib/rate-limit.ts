export class RateLimiter {
  private tokenCache: Map<string, number[]>;
  private limit: number;
  private windowMs: number;

  constructor(limit: number, windowMs: number) {
    this.tokenCache = new Map();
    this.limit = limit;
    this.windowMs = windowMs;
  }

  public check(id: string): { success: boolean; limit: number; remaining: number } {
    const now = Date.now();
    const windowStart = now - this.windowMs;

    // Get existing timestamps for this ID
    let timestamps = this.tokenCache.get(id) || [];
    
    // Filter out timestamps older than the window
    timestamps = timestamps.filter(timestamp => timestamp > windowStart);

    if (timestamps.length >= this.limit) {
      this.tokenCache.set(id, timestamps);
      return { success: false, limit: this.limit, remaining: 0 };
    }

    timestamps.push(now);
    this.tokenCache.set(id, timestamps);

    return { 
      success: true, 
      limit: this.limit, 
      remaining: this.limit - timestamps.length 
    };
  }
}

// Global rate limiter instance: max 5 requests per minute per user
// This ensures we never accidentally spam the NVIDIA API and incur billing
export const apiRateLimiter = new RateLimiter(5, 60 * 1000);
