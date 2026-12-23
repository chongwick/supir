function bar() {}

function foo(x) {
  let phi = 42;
  let c = x + 1;
  let b = false;
  while (true) {
    if (b) { phi++ }
    if (c == 2) break;
    phi = c;
  }
}

__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(foo);
foo(1);

__native_OptimizeMaglevOnNextCall(foo);
foo(1);
