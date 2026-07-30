/**
 * Utility to simulate network requests.
 * Helps in building and testing the UI before the real backend is ready.
 */
export const mockApi = {
  /**
   * Simulates a GET request.
   * @param delay - Time in ms to wait before returning data.
   * @param data - The data to return.
   * @returns Promise<T>
   */
  async get<T>(data: T, delay = 800): Promise<T> {
    return new Promise((resolve, reject) => {
      // Simulate random network errors (1% chance)
      if (Math.random() < 0.01) {
        setTimeout(() => reject(new Error("Network Error")), delay);
      } else {
        setTimeout(() => resolve(data), delay);
      }
    });
  },

  /**
   * Simulates a POST request.
   */
  async post<T>(data: T, delay = 1000): Promise<T> {
    return new Promise((resolve, reject) => {
      if (Math.random() < 0.01) {
        setTimeout(() => reject(new Error("Network Error")), delay);
      } else {
        setTimeout(() => resolve(data), delay);
      }
    });
  },
};
