function foo(a, i) {
  a[i] = 1;
  return a[i];
}

class MyArray extends (class C extends Array {
}){};

o = new MyArray;

__native_PrepareFunctionForOptimization(foo);
assertEquals(1, foo(o, 0));
assertEquals(1, foo(o, 1));
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(1, foo(o, 2));
assertOptimized(foo);

// Change prototype
o.__proto__.__proto__ = new Int32Array(3);
assertUnoptimized(foo);

// Check it still works
assertEquals(undefined, foo(o, 3));
__native_PrepareFunctionForOptimization(foo);
assertEquals(undefined, foo(o, 3));
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(undefined, foo(o, 3));
