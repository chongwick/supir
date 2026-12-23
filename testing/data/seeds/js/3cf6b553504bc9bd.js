const sparseArray1 = [1, , 3];
const otherArray = [,2];
sparseArray1.__proto__ = otherArray;
assertDoesNotThrow(() => Math.sumPrecise(sparseArray1));
assertEquals(6, Math.sumPrecise(sparseArray1));

Array.prototype[1] = 2;
const sparseArray2 = [1, , 3];
assertEquals(6, Math.sumPrecise(sparseArray2));
