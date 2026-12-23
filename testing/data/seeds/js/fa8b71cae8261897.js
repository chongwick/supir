var array = [];

function push(array, value) {
  array.push(value);
};

__native_PrepareFunctionForOptimization(push);
push(array, 0);
push(array, 1);
push(array, 2);
__native_OptimizeFunctionOnNextCall(push);
push(array, 3);

var v = 0;
Object.defineProperty(Array.prototype, "4", {
  get: function() { return 100; },
  set: function(value) { v = value; }
});

push(array, 4);

assertEquals(5, array.length);
assertEquals(100, array[4]);
assertEquals(4, v);
