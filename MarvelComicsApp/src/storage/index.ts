import Storage from 'react-native-storage';
import AsyncStorage from '@react-native-community/async-storage';

type ObjectEntries = {
  key: string;
  value: string | number | boolean | object | [];
};

export const keys = {
  hero: 'hero',
  heroId: 'heroId',
};

const storage = new Storage({
  // maximum capacity, default 1000 key-ids
  size: 1000,

  // Use AsyncStorage for RN apps, or window.localStorage for web apps.
  // If storageBackend is not set, data will be lost after reload.
  storageBackend: AsyncStorage, // for web: window.localStorage

  // expire time, default: 1 day (1000 * 3600 * 24 milliseconds).
  // can be null, which means never expire.
  defaultExpires: null,

  // cache data in the memory. default is true.
  enableCache: true,

  // if data was not found in storage or expired data was found,
  // the corresponding sync method will be invoked returning
  // the latest data.
  sync: {
    // we'll talk about the details later.
  },
});

export async function saveKeysToStorage(
  objectEntries: ObjectEntries[] | ObjectEntries,
) {
  if (Array.isArray(objectEntries)) {
    const entries: ObjectEntries[] = [];

    for (const { key, value } of objectEntries) {
      try {
        await storage.save({ key, data: value });

        entries.push({ key, value });
      } catch (error) {
        console.log('Houve um erro na função saveKeysToStorage');
        throw error;
      }
    }

    return entries;
  } else {
    try {
      const { key, value } = objectEntries;

      await storage.save({ key, data: value });

      return { key, value };
    } catch (error) {
      console.log('Houve um erro na função saveKeysToStorage');
      throw error;
    }
  }
}

export async function loadKeysFromStorage<Type>(
  keys: string[] | string,
): Promise<Type> {
  if (typeof keys === 'string') {
    try {
      const data: Type = await storage.load({ key: keys });

      return data;
    } catch (error) {
      throw error;
    }
  } else {
    const keysData = {} as Type;

    for (const key of keys) {
      try {
        const data: Type = await storage.load({ key });

        keysData[key] = data;
      } catch (error) {
        throw error;
      }
    }

    return keysData;
  }
}

export async function deleteKeysFromStorage(keys: string | string[]) {
  if (typeof keys === 'string') {
    try {
      await storage.remove({ key: keys });

      return keys;
    } catch (error) {
      throw error;
    }
  } else {
    const keysData = [];

    for (const key of keys) {
      try {
        await storage.remove({ key });

        keysData.push(key);
      } catch (error) {
        throw error;
      }
    }
  }
}
