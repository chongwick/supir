let x = 4.5;
let y = 0;

function foo(n) {
  x = n;
  y = n;
}

__native_PrepareFunctionForOptimization(foo);

__native_OptimizeMaglevOnNextCall(foo);
foo();
