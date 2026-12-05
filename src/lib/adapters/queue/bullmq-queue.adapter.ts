import { Queue, Worker, type ConnectionOptions } from 'bullmq';
import type { QueuePort, QueueJobHandler } from '$lib/core/ports/queue.port';
import { uuidv7 } from 'uuidv7';

export class ResilientBullMqQueueAdapter implements QueuePort {
  private readonly queues: Map<string, Queue> = new Map();
  private readonly workers: Map<string, Worker> = new Map();
  private readonly inlineHandlers: Map<string, QueueJobHandler<unknown, unknown>> = new Map();
  private readonly connectionOptions: ConnectionOptions;
  private isRedisHealthy: boolean = false;

  constructor(redisUrl?: string) {
    const url = redisUrl || process.env.REDIS_URL || 'redis://localhost:6379';
    try {
      const parsedUrl = new URL(url);
      this.connectionOptions = {
        host: parsedUrl.hostname || 'localhost',
        port: parseInt(parsedUrl.port || '6379', 10),
        password: parsedUrl.password || undefined,
        maxRetriesPerRequest: null,
        enableOfflineQueue: false,
        retryStrategy: (times: number) => {
          if (times > 2) return null;
          return 50;
        }
      };
    } catch {
      this.connectionOptions = {
        host: 'localhost',
        port: 6379,
        maxRetriesPerRequest: null,
        enableOfflineQueue: false,
        retryStrategy: (times: number) => {
          if (times > 2) return null;
          return 50;
        }
      };
    }
  }

  private getOrCreateQueue(queueName: string): Queue | null {
    if (this.queues.has(queueName)) {
      return this.queues.get(queueName)!;
    }

    try {
      const queue = new Queue(queueName, {
        connection: this.connectionOptions
      });

      queue.on('error', (errorRaw: unknown) => {
        const error = errorRaw instanceof Error ? errorRaw : new Error(String(errorRaw));
        this.isRedisHealthy = false;
        console.warn(`[BullMQ Queue Warning - ${queueName}] Redis queue error (${error.message}). Inline execution will be used.`);
      });

      this.queues.set(queueName, queue);
      this.isRedisHealthy = true;
      return queue;
    } catch (errorRaw: unknown) {
      const error = errorRaw instanceof Error ? errorRaw : new Error(String(errorRaw));
      this.isRedisHealthy = false;
      console.warn(`[BullMQ Queue Init Error] ${error.message}`);
      return null;
    }
  }

  async enqueue<TData>(queueName: string, jobName: string, data: TData, delayMs?: number): Promise<string> {
    const jobId = uuidv7();

    try {
      const queue = this.getOrCreateQueue(queueName);
      if (queue && this.isRedisHealthy) {
        await queue.add(jobName, data, {
          jobId,
          delay: delayMs,
          removeOnComplete: true,
          removeOnFail: false
        });
        return jobId;
      }
    } catch (errorRaw: unknown) {
      const error = errorRaw instanceof Error ? errorRaw : new Error(String(errorRaw));
      this.isRedisHealthy = false;
      console.warn(`[BullMQ Enqueue Fallback] Failed to enqueue to Redis (${error.message}). Executing job inline immediately.`);
    }

    // Direct Inline Fallback Execution
    const inlineHandler = this.inlineHandlers.get(queueName);
    if (inlineHandler) {
      if (delayMs && delayMs > 0) {
        setTimeout(async () => {
          try {
            await inlineHandler(data);
          } catch (inlineErrRaw: unknown) {
            const err = inlineErrRaw instanceof Error ? inlineErrRaw : new Error(String(inlineErrRaw));
            console.error(`[BullMQ Inline Worker Error] ${err.message}`);
          }
        }, delayMs);
      } else {
        Promise.resolve().then(async () => {
          try {
            await inlineHandler(data);
          } catch (inlineErrRaw: unknown) {
            const err = inlineErrRaw instanceof Error ? inlineErrRaw : new Error(String(inlineErrRaw));
            console.error(`[BullMQ Inline Worker Error] ${err.message}`);
          }
        });
      }
    } else {
      console.info(`[BullMQ Job Enqueued (No active worker yet)] Queue: ${queueName}, Job: ${jobName}`);
    }

    return jobId;
  }

  registerWorker<TData, TResult>(
    queueName: string,
    handler: QueueJobHandler<TData, TResult>
  ): void {
    // Store inline handler for fallback
    this.inlineHandlers.set(queueName, handler as QueueJobHandler<unknown, unknown>);

    try {
      if (!this.workers.has(queueName)) {
        const worker = new Worker(
          queueName,
          async (job) => {
            return await handler(job.data as TData);
          },
          {
            connection: this.connectionOptions,
            concurrency: 5
          }
        );

        worker.on('error', (errorRaw: unknown) => {
          const error = errorRaw instanceof Error ? errorRaw : new Error(String(errorRaw));
          this.isRedisHealthy = false;
          console.warn(`[BullMQ Worker Warning - ${queueName}] Worker disconnected (${error.message}).`);
        });

        worker.on('completed', (job) => {
          console.info(`[BullMQ Worker Completed] Job ${job.id} on queue ${queueName}`);
        });

        worker.on('failed', (job, err) => {
          console.error(`[BullMQ Worker Failed] Job ${job?.id} on queue ${queueName}: ${err.message}`);
        });

        this.workers.set(queueName, worker);
      }
    } catch (errorRaw: unknown) {
      const error = errorRaw instanceof Error ? errorRaw : new Error(String(errorRaw));
      this.isRedisHealthy = false;
      console.warn(`[BullMQ Worker Init Error] ${error.message}. Fallback worker registered.`);
    }
  }

  async isHealthy(): Promise<boolean> {
    return this.isRedisHealthy;
  }

  async close(): Promise<void> {
    for (const worker of this.workers.values()) {
      await worker.close();
    }
    for (const queue of this.queues.values()) {
      await queue.close();
    }
  }
}

export const resilientQueue = new ResilientBullMqQueueAdapter();
