export interface QueueJob<TData> {
  id: string;
  name: string;
  data: TData;
  timestamp: Date;
}

export type QueueJobHandler<TData, TResult = void> = (data: TData) => Promise<TResult>;

export interface QueuePort {
  enqueue<TData>(queueName: string, jobName: string, data: TData, delayMs?: number): Promise<string>;
  registerWorker<TData, TResult>(
    queueName: string,
    handler: QueueJobHandler<TData, TResult>
  ): void;
  isHealthy(): Promise<boolean>;
}
