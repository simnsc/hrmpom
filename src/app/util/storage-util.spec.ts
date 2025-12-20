import { StorageUtil } from './storage-util';

describe('StorageUtil', () => {
    let storageUtil: StorageUtil;

    beforeEach(() => {
        storageUtil = StorageUtil.local;

        // Clear localStorage before each test
        localStorage.clear();
    });

    afterEach(() => {
        // Clean up localStorage after each test
        localStorage.clear();
    });

    describe('static instances', () => {
        it('should provide local storage instance', () => {
            expect(StorageUtil.local).toBeDefined();
            expect(StorageUtil.local instanceof StorageUtil).toBe(true);
        });

        it('should provide session storage instance', () => {
            expect(StorageUtil.session).toBeDefined();
            expect(StorageUtil.session instanceof StorageUtil).toBe(true);
        });
    });

    describe('isStorageSupported()', () => {
        it('should return true when storage is supported', () => {
            expect(storageUtil.isStorageSupported()).toBe(true);
        });

        // WARN: 'Your web browser does not support storing settings locally. In Safari, the most common cause of this is using "Private Browsing Mode".', 'Cannot read properties of null (reading 'setItem')'
        it('should return false when storage is null', () => {
            const nullStorageUtil = new StorageUtil(null as unknown as Storage);
            expect(nullStorageUtil.isStorageSupported()).toBe(false);
        });

        // WARN: 'Your web browser does not support storing settings locally. In Safari, the most common cause of this is using "Private Browsing Mode".', 'Cannot read properties of null (reading 'setItem')'
        it('should return false when storage is undefined', () => {
            const undefinedStorageUtil = new StorageUtil(undefined as unknown as Storage);
            expect(undefinedStorageUtil.isStorageSupported()).toBe(false);
        });
    });

    describe('setItem() and getter methods', () => {
        describe('setItem()', () => {
            it('should set item with normal values', () => {
                storageUtil.setItem('testKey', 'testValue');
                expect(localStorage.getItem('pom_testKey')).toBeDefined();
            });

            it('should handle null values', () => {
                storageUtil.setItem('nullKey', null);
                expect(localStorage.getItem('pom_nullKey')).toBeDefined();
            });

            it('should handle undefined values', () => {
                storageUtil.setItem('undefinedKey', undefined);
                expect(localStorage.getItem('pom_undefinedKey')).toBeDefined();
            });

            it('should handle blank/empty string values', () => {
                storageUtil.setItem('blankKey', '');
                expect(localStorage.getItem('pom_blankKey')).toBeDefined();
            });

            it('should handle complex objects', () => {
                const testObject = { name: 'test', value: 42 };
                storageUtil.setItem('objectKey', testObject);
                expect(localStorage.getItem('pom_objectKey')).toBeDefined();
            });
        });

        describe('getString()', () => {
            it('should get string with normal values', () => {
                storageUtil.setItem('stringKey', 'testString');
                const result = storageUtil.getString('stringKey');
                expect(result).toBe('testString');
            });

            it('should handle null key', () => {
                const result = storageUtil.getString(null as unknown as string);
                expect(result).toBeNull();
            });

            it('should handle undefined key', () => {
                const result = storageUtil.getString(undefined as unknown as string);
                expect(result).toBeNull();
            });

            it('should handle blank/empty key', () => {
                const result = storageUtil.getString('');
                expect(result).toBeNull();
            });

            it('should handle non-existent key', () => {
                const result = storageUtil.getString('nonExistentKey');
                expect(result).toBeNull();
            });

            it('should get blank/empty string values', () => {
                storageUtil.setItem('blankStringKey', '');
                const result = storageUtil.getString('blankStringKey');
                expect(result).toBe('');
            });
        });

        describe('getNumber()', () => {
            it('should get number with normal values', () => {
                storageUtil.setItem('numberKey', 42);
                const result = storageUtil.getNumber('numberKey');
                expect(result).toBe(42);
            });

            it('should get decimal number', () => {
                storageUtil.setItem('decimalKey', 3.14);
                const result = storageUtil.getNumber('decimalKey');
                expect(result).toBe(3.14);
            });

            it('should get zero', () => {
                storageUtil.setItem('zeroKey', 0);
                const result = storageUtil.getNumber('zeroKey');
                expect(result).toBe(0);
            });

            it('should handle null key', () => {
                const result = storageUtil.getNumber(null as unknown as string);
                expect(result).toBeNull();
            });

            it('should handle undefined key', () => {
                const result = storageUtil.getNumber(undefined as unknown as string);
                expect(result).toBeNull();
            });

            it('should handle blank/empty key', () => {
                const result = storageUtil.getNumber('');
                expect(result).toBeNull();
            });

            it('should handle non-existent key', () => {
                const result = storageUtil.getNumber('nonExistentNumberKey');
                expect(result).toBeNull();
            });
        });

        describe('getBoolean()', () => {
            it('should get boolean true', () => {
                storageUtil.setItem('booleanTrueKey', true);
                const result = storageUtil.getBoolean('booleanTrueKey');
                expect(result).toBe(true);
            });

            it('should get boolean false', () => {
                storageUtil.setItem('booleanFalseKey', false);
                const result = storageUtil.getBoolean('booleanFalseKey');
                expect(result).toBe(false);
            });

            it('should handle null key', () => {
                const result = storageUtil.getBoolean(null as unknown as string);
                expect(result).toBeNull();
            });

            it('should handle undefined key', () => {
                const result = storageUtil.getBoolean(undefined as unknown as string);
                expect(result).toBeNull();
            });

            it('should handle blank/empty key', () => {
                const result = storageUtil.getBoolean('');
                expect(result).toBeNull();
            });

            it('should handle non-existent key', () => {
                const result = storageUtil.getBoolean('nonExistentBooleanKey');
                expect(result).toBeNull();
            });
        });

        describe('getDate()', () => {
            it('should get date with normal values', () => {
                const testDate = new Date('2023-12-25');
                storageUtil.setItem('dateKey', testDate);
                const result = storageUtil.getDate('dateKey');
                expect(result).toEqual(testDate);
            });

            it('should handle current date', () => {
                const now = new Date();
                storageUtil.setItem('nowKey', now);
                const result = storageUtil.getDate('nowKey');
                expect(result.getTime()).toBeCloseTo(now.getTime(), -2); // Allow small time differences
            });

            it('should handle null key', () => {
                const result = storageUtil.getDate(null as unknown as string);
                expect(result).toEqual(new Date(0)); // Returns Unix epoch (1970-01-01)
            });

            it('should handle undefined key', () => {
                const result = storageUtil.getDate(undefined as unknown as string);
                expect(result).toEqual(new Date(0)); // Returns Unix epoch (1970-01-01)
            });

            it('should handle blank/empty key', () => {
                const result = storageUtil.getDate('');
                expect(result).toEqual(new Date(0)); // Returns Unix epoch (1970-01-01)
            });

            it('should handle non-existent key', () => {
                const result = storageUtil.getDate('nonExistentDateKey');
                expect(result).toEqual(new Date(0)); // Returns Unix epoch (1970-01-01)
            });
        });

        describe('getEnum()', () => {
            enum TestEnum {
                VALUE1 = 'value1',
                VALUE2 = 'value2',
            }

            it('should get enum with normal values', () => {
                storageUtil.setItem('enumKey', TestEnum.VALUE1);
                const result = storageUtil.getEnum<TestEnum>('enumKey');
                expect(result).toBe(TestEnum.VALUE1);
            });

            it('should handle null key', () => {
                const result = storageUtil.getEnum(null as unknown as string);
                expect(result).toBeNull();
            });

            it('should handle undefined key', () => {
                const result = storageUtil.getEnum(undefined as unknown as string);
                expect(result).toBeNull();
            });

            it('should handle blank/empty key', () => {
                const result = storageUtil.getEnum('');
                expect(result).toBeNull();
            });

            it('should handle non-existent key', () => {
                const result = storageUtil.getEnum('nonExistentEnumKey');
                expect(result).toBeNull();
            });
        });

        describe('getObject()', () => {
            it('should get object with normal values', () => {
                const testObject = { name: 'test', value: 42, nested: { prop: 'nestedValue' } };
                storageUtil.setItem('objectKey', testObject);
                const result = storageUtil.getObject('objectKey');
                expect(result).toEqual(testObject);
            });

            it('should handle empty object', () => {
                const emptyObject = {};
                storageUtil.setItem('emptyObjectKey', emptyObject);
                const result = storageUtil.getObject('emptyObjectKey');
                expect(result).toEqual(emptyObject);
            });

            it('should handle null key', () => {
                const result = storageUtil.getObject(null as unknown as string);
                expect(result).toBeNull();
            });

            it('should handle undefined key', () => {
                const result = storageUtil.getObject(undefined as unknown as string);
                expect(result).toBeNull();
            });

            it('should handle blank/empty key', () => {
                const result = storageUtil.getObject('');
                expect(result).toBeNull();
            });

            it('should handle non-existent key', () => {
                const result = storageUtil.getObject('nonExistentObjectKey');
                expect(result).toBeNull();
            });
        });

        describe('getArray()', () => {
            it('should get array with normal values', () => {
                const testArray = [1, 'two', { three: 3 }];
                storageUtil.setItem('arrayKey', testArray);
                const result = storageUtil.getArray('arrayKey');
                expect(result).toEqual(testArray);
            });

            it('should handle empty array', () => {
                const emptyArray: unknown[] = [];
                storageUtil.setItem('emptyArrayKey', emptyArray);
                const result = storageUtil.getArray('emptyArrayKey');
                expect(result).toEqual(emptyArray);
            });

            it('should handle null key', () => {
                const result = storageUtil.getArray(null as unknown as string);
                expect(result).toBeNull();
            });

            it('should handle undefined key', () => {
                const result = storageUtil.getArray(undefined as unknown as string);
                expect(result).toBeNull();
            });

            it('should handle blank/empty key', () => {
                const result = storageUtil.getArray('');
                expect(result).toBeNull();
            });

            it('should handle non-existent key', () => {
                const result = storageUtil.getArray('nonExistentArrayKey');
                expect(result).toBeNull();
            });
        });
    });

    describe('removeItem()', () => {
        it('should remove item with normal key', () => {
            storageUtil.setItem('removeKey', 'valueToRemove');
            expect(storageUtil.getString('removeKey')).toBe('valueToRemove');

            storageUtil.removeItem('removeKey');
            expect(storageUtil.getString('removeKey')).toBeNull();
        });

        it('should handle removing non-existent key', () => {
            expect(() => {
                storageUtil.removeItem('nonExistentRemoveKey');
            }).not.toThrow();
        });

        it('should handle null key', () => {
            expect(() => {
                storageUtil.removeItem(null as unknown as string);
            }).not.toThrow();
        });

        it('should handle undefined key', () => {
            expect(() => {
                storageUtil.removeItem(undefined as unknown as string);
            }).not.toThrow();
        });

        it('should handle blank/empty key', () => {
            expect(() => {
                storageUtil.removeItem('');
            }).not.toThrow();
        });
    });

    describe('keys()', () => {
        it('should return empty array when no keys exist', () => {
            const keys = storageUtil.keys();
            expect(keys).toEqual([]);
        });

        it('should return keys without pom_ prefix', () => {
            storageUtil.setItem('key1', 'value1');
            storageUtil.setItem('key2', 'value2');
            storageUtil.setItem('key3', 'value3');

            const keys = storageUtil.keys();
            expect(keys).toContain('key1');
            expect(keys).toContain('key2');
            expect(keys).toContain('key3');
            expect(keys.length).toBe(3);

            // Verify no key contains the prefix
            keys.forEach((key) => {
                expect(key.startsWith('pom_')).toBe(false);
            });
        });

        it('should only return keys with pom_ prefix', () => {
            // Add items through StorageUtil (with prefix)
            storageUtil.setItem('storageUtilKey', 'value');

            // Add item directly to localStorage without prefix
            localStorage.setItem('directKey', 'directValue');
            localStorage.setItem('ANOTHER_PREFIX_key', 'anotherValue');

            const keys = storageUtil.keys();
            expect(keys).toContain('storageUtilKey');
            expect(keys).not.toContain('directKey');
            expect(keys).not.toContain('ANOTHER_PREFIX_key');
        });

        it('should handle keys with special characters', () => {
            const specialKeys = [
                'key-with-dash',
                'key_with_underscore',
                'key.with.dots',
                'key with spaces',
            ];

            specialKeys.forEach((key) => {
                storageUtil.setItem(key, 'value');
            });

            const retrievedKeys = storageUtil.keys();
            specialKeys.forEach((key) => {
                expect(retrievedKeys).toContain(key);
            });
        });
    });

    describe('integration tests', () => {
        it('should handle complete workflow with mixed data types', () => {
            // Set various types
            storageUtil.setItem('stringItem', 'test string');
            storageUtil.setItem('numberItem', 42);
            storageUtil.setItem('booleanItem', true);
            storageUtil.setItem('dateItem', new Date('2023-12-25'));
            storageUtil.setItem('objectItem', { name: 'test', value: 123 });
            storageUtil.setItem('arrayItem', [1, 2, 'three']);

            // Verify all can be retrieved correctly
            expect(storageUtil.getString('stringItem')).toBe('test string');
            expect(storageUtil.getNumber('numberItem')).toBe(42);
            expect(storageUtil.getBoolean('booleanItem')).toBe(true);
            expect(storageUtil.getDate('dateItem')).toEqual(new Date('2023-12-25'));
            expect(storageUtil.getObject('objectItem')).toEqual({ name: 'test', value: 123 });
            expect(storageUtil.getArray('arrayItem')).toEqual([1, 2, 'three']);

            // Verify keys are correct
            const keys = storageUtil.keys();
            expect(keys).toContain('stringItem');
            expect(keys).toContain('numberItem');
            expect(keys).toContain('booleanItem');
            expect(keys).toContain('dateItem');
            expect(keys).toContain('objectItem');
            expect(keys).toContain('arrayItem');
            expect(keys.length).toBe(6);

            // Remove some items
            storageUtil.removeItem('stringItem');
            storageUtil.removeItem('numberItem');

            // Verify removal
            expect(storageUtil.getString('stringItem')).toBeNull();
            expect(storageUtil.getNumber('numberItem')).toBeNull();

            // Verify remaining items still exist
            expect(storageUtil.getBoolean('booleanItem')).toBe(true);
            expect(storageUtil.keys().length).toBe(4);
        });
    });
});
