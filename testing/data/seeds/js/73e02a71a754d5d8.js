function f(x) {
  return x.a
}

function Foo(a) {
  this.a = a
}
__native_PrepareFunctionForOptimization(f);

// Smi
var o1_1 = new Foo(1);
var o1_2 = new Foo(1);

// Transition map to double, o1 is deprecated, o1's map is a deprecation target.
var o2 = new Foo(1.2);

// Transition map to tagged, o1 is still deprecated.
var an_object = {};
var o3 = new Foo(an_object);

assertEquals(1, f(o1_1));
assertEquals(1.2, f(o2));
assertEquals(an_object, f(o3));

// o1_1 got migrated, but o1_2 hasn't yet.
assertTrue(__native_HaveSameMap(o1_1,o3));
assertFalse(__native_HaveSameMap(o1_2,o3));
__native_OptimizeMaglevOnNextCall(f);

// Deprecated map works
assertEquals(1, f(o1_2));
// Non-deprecated map works
assertEquals(an_object, f(o3));
