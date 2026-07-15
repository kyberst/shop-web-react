/**
 * Interface for storage services to decouple the application from the browser's storage engine.
 */
export interface IStorageService {
  /**
   * Retrieves an item from storage.
   * @param key The key of the item to retrieve.
   * @returns The item if found, otherwise null.
   */
  getItem<T>(key: string): T | null;

  /**
   * Stores an item in storage.
   * @param key The key under which the item will be stored.
   * @param value The value to store.
   */
  setItem<T>(key: string, value: T): void;

  /**
   * Removes an item from storage.
   * @param key The key of the item to remove.
   */
  removeItem(key: string): void;

  /**
   * Clears all items from storage.
   */
  clear(): void;
}
