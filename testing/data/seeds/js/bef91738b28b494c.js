const a = [1, 2, 3]

function foo(i) {
  return a[i];
}

// Setting a negative index does not violate the NoElements protector.
Array.prototype[-1] = "Uh!";

__native_PrepareFunctionForOptimization(foo);
foo(0);
foo(5);

__native_OptimizeMaglevOnNextCall(foo);
foo(0);
foo(7); // It is able to read out of bounds.
assertTrue(isOptimized(foo));

foo(-1); // Deopt, since index is negative.
assertTrue(!isOptimized(foo));
