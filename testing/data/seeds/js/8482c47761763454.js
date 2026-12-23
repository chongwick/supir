function foo(array) {
  return array[0];
};
__native_PrepareFunctionForOptimization(foo);
var a = [1, 2, , 4];  // Holey Smi elements.
var b = ['abcd', 0];  // Fast elements.
foo(b);  // Observe fast elements first, or the IC will transition without
foo(a);  // going polymorphic.
__native_OptimizeFunctionOnNextCall(foo);
var c = [, 0];
assertEquals(undefined, foo(c));  // Elided hole check will leak the hole.
