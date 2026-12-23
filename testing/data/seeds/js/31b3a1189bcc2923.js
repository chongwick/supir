"use strict";
var array = [1, 2, 3];
assertEquals(array, [].concat(array));
assertEquals(array, array.concat([]));
array[Symbol.isConcatSpreadable] = false;
assertEquals([[1,2,3]], [].concat(array));
assertEquals([[1,2,3]], array.concat([]));
