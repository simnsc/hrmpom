/**
 * Utility class for managing storage utilities for both `localStorage` and `sessionStorage`.
 * Provides methods to get, set, remove, and retrieve data from storage while ensuring
 * compatibility and safety across different browsers and environments.
 */
export class StorageUtil {
    /** Prefix for all storage keys to avoid conflicts */
    private static readonly ITEM_PREFIX = 'pom_';

    /** Static instance for localStorage operations */
    private static _local: StorageUtil = new StorageUtil(localStorage);

    /** Static instance for sessionStorage operations */
    private static _session: StorageUtil = new StorageUtil(sessionStorage);

    /** In-memory cache for values when storage is not supported */
    private storageCache: Record<string, string | null> = {};

    /** The storage instance (localStorage or sessionStorage) */
    private storage: Storage;

    // ===========================================================================================
    // ==== Constructor
    // ===========================================================================================

    /**
     * Creates a new StorageUtil instance with the given storage.
     * @param storage The storage instance (localStorage or sessionStorage)
     */
    constructor(storage: Storage) {
        this.storage = storage;
    }

    // ===========================================================================================
    // ==== Local / Session storage
    // ===========================================================================================

    /**
     * Gets the static localStorage instance.
     * @returns StorageUtil instance for localStorage
     */
    static get local(): StorageUtil {
        return StorageUtil._local;
    }

    /**
     * Gets the static sessionStorage instance.
     * @returns StorageUtil instance for sessionStorage
     */
    static get session(): StorageUtil {
        return StorageUtil._session;
    }

    // ===========================================================================================
    // ==== Helper
    // ===========================================================================================

    private static safeJsonParse<T>(json: string | null): T | null {
        if (json === null || json === 'undefined') {
            return null;
        }
        try {
            return JSON.parse(json) as T;
        } catch {
            return null;
        }
    }

    /**
     * Retrieves an item from storage with the RHWEB_ prefix.
     * @param key The storage key without prefix
     * @returns The stored value or undefined
     */
    private getItem(key: string): string | null {
        if (!key) {
            return null;
        }
        key = StorageUtil.ITEM_PREFIX + key;
        return this.isStorageSupported()
            ? this.storage.getItem(key)
            : (this.storageCache[key] ?? null);
    }

    // ===========================================================================================
    // ==== Public methods
    // ===========================================================================================

    /**
     * Checks if the storage is supported and available.
     * @returns true if storage is supported, false otherwise
     */
    isStorageSupported(): boolean {
        if (typeof this.storage === 'object') {
            try {
                this.storage.setItem('testLocalStorage', '1');
                this.storage.removeItem('testLocalStorage');
                return true;
            } catch (e) {
                console.warn(
                    'Your web browser does not support storing settings locally. In Safari, the most common cause of this is using "Private Browsing Mode".',
                    (e as Error)?.message || e,
                );
            }
        }

        return false;
    }

    /**
     * Retrieves a Date value from storage.
     * @param key The storage key
     * @returns The stored Date or undefined if not found
     */
    getDate(key: string): Date {
        const parsed = StorageUtil.safeJsonParse<string>(this.getItem(key));
        return parsed ? new Date(parsed) : new Date(0);
    }

    /**
     * Retrieves a number value from storage.
     * @param key The storage key
     * @returns The stored number or null if not found
     */
    getNumber(key: string): number | null {
        return StorageUtil.safeJsonParse<number>(this.getItem(key));
    }

    /**
     * Retrieves an enum value from storage.
     * @param key The storage key
     * @returns The stored enum value or null if not found
     */
    getEnum<T>(key: string): T | null {
        return StorageUtil.safeJsonParse<T>(this.getItem(key));
    }

    /**
     * Retrieves a boolean value from storage.
     * @param key The storage key
     * @returns The stored boolean or null if not found
     */
    getBoolean(key: string): boolean | null {
        return StorageUtil.safeJsonParse<boolean>(this.getItem(key));
    }

    /**
     * Retrieves a string value from storage.
     * @param key The storage key
     * @returns The stored string or null if not found
     */
    getString(key: string): string | null {
        return StorageUtil.safeJsonParse<string>(this.getItem(key));
    }

    /**
     * Retrieves an object value from storage.
     * @param key The storage key
     * @returns The stored object or null if not found
     */
    getObject<T extends object = object>(key: string): T | null {
        return StorageUtil.safeJsonParse<T>(this.getItem(key));
    }

    /**
     * Retrieves an array value from storage.
     * @param key The storage key
     * @returns The stored array or null if not found
     */
    getArray<T>(key: string): T[] | null {
        return StorageUtil.safeJsonParse<T[]>(this.getItem(key));
    }

    /**
     * Stores a value in storage with the RHWEB_ prefix.
     * @param key The storage key without prefix
     * @param value The value to store
     */
    setItem(key: string, value: unknown): void {
        if (!key) {
            return;
        }
        key = StorageUtil.ITEM_PREFIX + key;

        const serialized = JSON.stringify(value);
        this.storageCache[key] = serialized;

        if (this.isStorageSupported()) {
            this.storage.setItem(key, serialized);
        }
    }

    /**
     * Removes a value from storage
     * @param key The storage key
     */
    removeItem(key: string): void {
        if (!key) {
            return;
        }
        key = StorageUtil.ITEM_PREFIX + key;

        this.storageCache[key] = null;

        if (this.isStorageSupported()) {
            this.storage.removeItem(key);
        }
    }

    /**
     * Retrieves all keys from the storage without the RHWEB_ prefix.
     */
    keys(): string[] {
        const keys: string[] = [];

        if (!this.isStorageSupported()) {
            return Object.keys(this.storageCache)
                .filter((key) => key.startsWith(StorageUtil.ITEM_PREFIX))
                .map((key) => key.substring(StorageUtil.ITEM_PREFIX.length));
        }

        for (let i = 0; i < this.storage.length; i++) {
            const key = this.storage.key(i);
            if (key && key.startsWith(StorageUtil.ITEM_PREFIX)) {
                keys.push(key.substring(StorageUtil.ITEM_PREFIX.length));
            }
        }

        return keys;
    }
}
