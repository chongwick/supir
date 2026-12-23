function foo(a) {
  return Math.max(a[0], 5.2);
}
__native_PrepareFunctionForOptimization(foo);

let normalArray = [4.5, 3.2, 4.5, 3.2];
let holeyArray = [ , 4.5, 6.5, 6.5];

foo(holeyArray);
foo(normalArray);

__native_OptimizeMaglevOnNextCall(foo);

assertEquals(5.2, foo(normalArray));
assertTrue(isNaN(foo(holeyArray)));

// No deopts.
assertMaglevved(foo);
