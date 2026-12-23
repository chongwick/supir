function f(a) {
  a.push(4.5);
  a.push({});  // Trying to push a non-double into a double array
}

__native_PrepareFunctionForOptimization(f);
const a1 = [1.2];
f(a1);
assertEquals(3, a1.length);
assertTrue(__native_HasPackedElements(a1));

__native_OptimizeMaglevOnNextCall(f);
const a2 = [1.2];
f(a2);

// Immediate deopt.
assertNotMaglevved(f);

assertEquals(3, a2.length);
assertTrue(__native_HasPackedElements(a2));
