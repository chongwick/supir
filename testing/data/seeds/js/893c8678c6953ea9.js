let x = 42;

function foo(a) {
  x = a;
}

__native_PrepareFunctionForOptimization(foo);
foo(42);

__native_OptimizeMaglevOnNextCall(foo);
x = 4.2;
foo(5.2);

assertEquals(5.2, x);
