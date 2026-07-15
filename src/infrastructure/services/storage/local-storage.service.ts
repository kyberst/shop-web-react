import { IStorageService } from '@/shared/interfaces/storage.interface';

/**
 * Implementation of IStorageService using the browser's localStorage.
 */
export class LocalStorageService implements IStorageService {
  /**
   * Retrieves an item from localStorage.
   * @param key The key of the item to retrieve.
   * @returns The item if found, otherwise null.
   */
  getItem<T>(key: string): T | null {
    try {
      const item = localStorage.getItem(key);
      if (!item) return null;
      
      // Try to parse as JSON, if it fails, return as string (if T allows)
      try {
        return JSON.parse(item) as T;
      } catch {
        return item as unknown as T;
      }
    } catch (error) {
      console.error(`[LocalStorageService] Error getting item ${key}:`, error);
      return null;
    }
  }

  /**
   * Stores an item in localStorage.
   * @param key The key under which the item will be stored.
   * @param value The value to store.
   */
  setItem<T>(key: string, value: T): void {
    try {
      const valueToStore = typeof value === 'string' ? value : JSON.stringify(value);
      localStorage.setItem(key, valueToStore);
    } catch (error) {
      console.error(`[LocalStorageService] Error setting item ${key}:`, error);
    }
  }

  /**
   * Removes an item from localStorage.
   * @param key The key of the item to remove.
   */
  removeItem(key: string): void {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error(`[LocalStorageService] Error removing item ${key}:`, error);
    }
  }

  /**
   * Clears all items from localStorage.
   */
  clear(): void {
    try {
      localStorage.clear();
    } catch (error) {
      console.error('[LocalStorageService] Error clearing storage:', error);
    }
  }
}

/**
 * Singleton instance of the LocalStorageService.
 */
export const localStorageService = new LocalStorageService();
