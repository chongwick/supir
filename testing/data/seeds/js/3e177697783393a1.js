function process(results, x) {
  results.push(x);
}
__native_NeverOptimizeFunction(process);

// Way 1: Iterator for Array used on TypedArray
function test1(iterable) {
  let results = [];
  for (let x of iterable) {
    process(results, x);
  }
  return results;
}

__native_PrepareFunctionForOptimization(test1);

let ta1 = new Uint8Array([10, 20, 30]);
let arr1 = [3, 4, 5];

// Monkey-patch TypedArray to return iterator for normal array.
ta1[Symbol.iterator] = function() { return arr1[Symbol.iterator](); };

assertEquals([3, 4, 5], test1(ta1));
assertEquals([3, 4, 5], test1(ta1));

__native_OptimizeMaglevOnNextCall(test1);
assertEquals([3, 4, 5], test1(ta1));
assertMaglevved(test1);

// Way 2: Iterator for TypedArray used on Array.
function test2(iterable) {
  let results = [];
  for (let x of iterable) {
    process(results, x);
  }
  return results;
}

__native_PrepareFunctionForOptimization(test2);

let arr2 = [1, 2, 3];
let ta2 = new Uint8Array([44, 55, 66]);

// Monkey-patch normal array to return iterator for TypedArray.
arr2[Symbol.iterator] = function() { return ta2[Symbol.iterator](); };

assertEquals([44, 55, 66], test2(arr2));
assertEquals([44, 55, 66], test2(arr2));

__native_OptimizeMaglevOnNextCall(test2);
assertEquals([44, 55, 66], test2(arr2));
assertMaglevved(test2);
