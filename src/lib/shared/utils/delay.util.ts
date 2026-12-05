/**
 * Utility to simulate realistic network latency / server response delay
 * for LocalStorage DB Adapters and client store mock operations.
 */
export async function simulateNetworkDelay(minMs: number = 300, maxMs: number = 1000): Promise<void> {
  const delay = Math.floor(Math.random() * (maxMs - minMs + 1)) + minMs;
  return new Promise((resolve) => setTimeout(resolve, delay));
}
