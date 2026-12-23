class Foo extends Array {
  constructor() {
    super();
  }
};

// Invalidate the array iterator, for FindNonDefaultConstructorOrConstruct
// reduction.
Array.prototype[Symbol.iterator] = function () {};

__native_PrepareFunctionForOptimization(Foo);
new Foo();
new Foo();
__native_OptimizeMaglevOnNextCall(Foo);
new Foo();

// This should invalidate the Foo code dependency.
Foo.__proto__ = [1];

// Should throw an exception because the super constructor is no longer a
// constructor (but an array).
assertThrows(()=>new Foo());
