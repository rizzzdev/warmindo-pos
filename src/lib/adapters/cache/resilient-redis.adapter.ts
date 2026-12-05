import Redis, { type RedisOptions } from 'ioredis';
import type { CachePort } from '$lib/core/ports/cache.port';

interface MemoryCacheEntry<T> {
  value: T;
  expiresAt: number | null;
}

export class ResilientRedisAdapter implements CachePort {
  private redisClient: Redis | null = null;
  private isRedisAvailable: boolean = false;
  private readonly memoryCache: Map<string, MemoryCacheEntry<string>> = new Map();
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null;

  constructor(redisUrl?: string, options?: RedisOptions) {
    const url = redisUrl || process.env.REDIS_URL || 'redis://localhost:6379';
    this.initRedis(url, options);
  }

  private initRedis(url: string, options?: RedisOptions): void {
    try {
      this.redisClient = new Redis(url, {
        lazyConnect: true,
        maxRetriesPerRequest: 1,
        enableOfflineQueue: false,
        retryStrategy: (times: number) => {
          if (times > 3) {
            return null; // Stop retrying immediately to avoid hanging
          }
          return Math.min(times * 100, 1000);
        },
        ...options
      });

      this.redisClient.on('connect', () => {
        this.isRedisAvailable = true;
        console.info('[Redis Cache] Connected successfully to Redis.');
      });

      this.redisClient.on('ready', () => {
        this.isRedisAvailable = true;
      });

      this.redisClient.on('error', (errorRaw: unknown) => {
        this.isRedisAvailable = false;
        const error = errorRaw instanceof Error ? errorRaw : new Error(String(errorRaw));
        // Graceful logging without throwing exception
        console.warn(`[Redis Cache Warning] Redis unavailable (${error.message}). Falling back to In-Memory direct bypass.`);
      });

      this.redisClient.on('close', () => {
        this.isRedisAvailable = false;
      });

      // Attempt async connection without blocking initialization
      this.redisClient.connect().catch((errorRaw: unknown) => {
        const error = errorRaw instanceof Error ? errorRaw : new Error(String(errorRaw));
        this.isRedisAvailable = false;
        console.warn(`[Redis Cache Initial Connect] Redis offline (${error.message}). In-Memory Cache active.`);
      });
    } catch (errorRaw: unknown) {
      const error = errorRaw instanceof Error ? errorRaw : new Error(String(errorRaw));
      this.isRedisAvailable = false;
      console.warn(`[Redis Cache Init Error] ${error.message}. Operating in In-Memory fallback mode.`);
    }
  }

  private getFromMemory<T>(key: string): T | null {
    const entry = this.memoryCache.get(key);
    if (!entry) return null;

    if (entry.expiresAt !== null && Date.now() > entry.expiresAt) {
      this.memoryCache.delete(key);
      return null;
    }

    try {
      return JSON.parse(entry.value) as T;
    } catch {
      return null;
    }
  }

  private setInMemory<T>(key: string, value: T, ttlSeconds?: number): boolean {
    try {
      const serialized = JSON.stringify(value);
      const expiresAt = ttlSeconds && ttlSeconds > 0 ? Date.now() + ttlSeconds * 1000 : null;
      this.memoryCache.set(key, { value: serialized, expiresAt });
      return true;
    } catch {
      return false;
    }
  }

  async get<T>(key: string): Promise<T | null> {
    if (this.isRedisAvailable && this.redisClient) {
      try {
        const raw = await this.redisClient.get(key);
        if (raw === null) return null;
        return JSON.parse(raw) as T;
      } catch (errorRaw: unknown) {
        const error = errorRaw instanceof Error ? errorRaw : new Error(String(errorRaw));
        console.warn(`[Redis Cache Get Fallback] ${error.message}`);
        return this.getFromMemory<T>(key);
      }
    }
    return this.getFromMemory<T>(key);
  }

  async set<T>(key: string, value: T, ttlSeconds?: number): Promise<boolean> {
    // Always update local memory cache for maximum resilience
    this.setInMemory(key, value, ttlSeconds);

    if (this.isRedisAvailable && this.redisClient) {
      try {
        const serialized = JSON.stringify(value);
        if (ttlSeconds && ttlSeconds > 0) {
          await this.redisClient.set(key, serialized, 'EX', ttlSeconds);
        } else {
          await this.redisClient.set(key, serialized);
        }
        return true;
      } catch (errorRaw: unknown) {
        const error = errorRaw instanceof Error ? errorRaw : new Error(String(errorRaw));
        console.warn(`[Redis Cache Set Fallback] ${error.message}`);
        return true;
      }
    }
    return true;
  }

  async delete(key: string): Promise<boolean> {
    this.memoryCache.delete(key);

    if (this.isRedisAvailable && this.redisClient) {
      try {
        await this.redisClient.del(key);
        return true;
      } catch (errorRaw: unknown) {
        const error = errorRaw instanceof Error ? errorRaw : new Error(String(errorRaw));
        console.warn(`[Redis Cache Delete Fallback] ${error.message}`);
        return true;
      }
    }
    return true;
  }

  async deleteByPattern(pattern: string): Promise<number> {
    let deletedCount = 0;

    // Clear matching keys in memory cache
    const regexPattern = new RegExp('^' + pattern.replace(/\*/g, '.*') + '$');
    for (const key of this.memoryCache.keys()) {
      if (regexPattern.test(key)) {
        this.memoryCache.delete(key);
        deletedCount++;
      }
    }

    if (this.isRedisAvailable && this.redisClient) {
      try {
        const keys = await this.redisClient.keys(pattern);
        if (keys.length > 0) {
          const redisDeleted = await this.redisClient.del(...keys);
          return Math.max(deletedCount, redisDeleted);
        }
      } catch (errorRaw: unknown) {
        const error = errorRaw instanceof Error ? errorRaw : new Error(String(errorRaw));
        console.warn(`[Redis Cache Pattern Delete Fallback] ${error.message}`);
      }
    }

    return deletedCount;
  }

  async flush(): Promise<boolean> {
    this.memoryCache.clear();

    if (this.isRedisAvailable && this.redisClient) {
      try {
        await this.redisClient.flushdb();
        return true;
      } catch (errorRaw: unknown) {
        const error = errorRaw instanceof Error ? errorRaw : new Error(String(errorRaw));
        console.warn(`[Redis Cache Flush Fallback] ${error.message}`);
        return true;
      }
    }
    return true;
  }

  async isHealthy(): Promise<boolean> {
    if (!this.isRedisAvailable || !this.redisClient) {
      return false;
    }
    try {
      const ping = await this.redisClient.ping();
      return ping === 'PONG';
    } catch {
      return false;
    }
  }

  async disconnect(): Promise<void> {
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
    }
    if (this.redisClient) {
      try {
        await this.redisClient.quit();
      } catch {
        this.redisClient.disconnect();
      }
    }
  }
}

export const resilientCache = new ResilientRedisAdapter();
