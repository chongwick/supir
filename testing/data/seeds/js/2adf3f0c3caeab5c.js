var array1 = [];
array1.foo = true;

var array2 = [];
array2.bar = true;

function bad(array) {
  array[array.length] = 1;
};
__native_PrepareFunctionForOptimization(bad);
bad(array1);
bad(array1);
bad(array2);  // Length is now 1.
bad(array2);  // Length is now 2.
__native_OptimizeFunctionOnNextCall(bad);
bad(array2);  // Length is now 3.
assertEquals(3, array2.length);
