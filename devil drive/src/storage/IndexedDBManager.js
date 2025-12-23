import { openDB } from 'idb';

const DB_NAME = 'devil-drive-db';
const DB_VERSION = 1;

class IndexedDBManager {
    constructor() {
        this.dbPromise = this.initDB();
    }

    async initDB() {
        return openDB(DB_NAME, DB_VERSION, {
            upgrade(db) {
                // User progress store
                if (!db.objectStoreNames.contains('progress')) {
                    db.createObjectStore('progress', { keyPath: 'id' });
                }
                // Analytics/Stats store
                if (!db.objectStoreNames.contains('stats')) {
                    db.createObjectStore('stats', { keyPath: 'id' });
                }
            },
        });
    }

    async get(storeName, key) {
        const db = await this.dbPromise;
        return db.get(storeName, key);
    }

    async set(storeName, key, value) {
        const db = await this.dbPromise;
        return db.put(storeName, { id: key, value });
    }

    async getAll(storeName) {
        const db = await this.dbPromise;
        return db.getAll(storeName);
    }
}

export default new IndexedDBManager();
