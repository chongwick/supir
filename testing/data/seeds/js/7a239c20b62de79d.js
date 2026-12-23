function f(obj) {
  let { ...rest } = obj;
  return rest;
}

assertEquals({}, f({}));
assertEquals({a: 1}, f({a: 1}));

// Test that null and undefined throw TypeError.
assertThrows(() => f(null), TypeError);
assertThrows(() => f(undefined), TypeError);

// Test with prototype properties.
let proto = { b: 2 };
let obj = Object.create(proto);
obj.a = 1;
assertEquals({a: 1}, f(obj));

// Ensure it compiles and optimizes.
__native_PrepareFunctionForOptimization(f);
f({});
f({});
__native_OptimizeFunctionOnNextCall(f);
assertEquals({a: 1}, f({a: 1}));
