function bar() {}

function foo(i) {
  let a = [1, 4.2, 3];
  let b = a;
  if (i == 1) {
    bar(); // Force deoptimization.
    return a == b;
  }
}

__native_PrepareFunctionForOptimization(foo);
foo(0);
foo(0);
__native_OptimizeMaglevOnNextCall(foo);
foo(0);
assertMaglevved(foo);
assertTrue(foo(1));
assertUnoptimized(foo);
