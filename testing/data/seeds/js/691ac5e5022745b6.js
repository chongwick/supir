function foo(x) {
  x + x * 2 ** 52;
}

__native_PrepareFunctionForOptimization(foo);
foo(0); // Since Ignition does not canonicalize smis
        // feedback end it up being additive safe int.

__native_OptimizeFunctionOnNextCall(foo);
function bar() {
  foo(1);
}

__native_PrepareFunctionForOptimization(bar);
bar(); // Since foo is optimized we don't update feedback.
__native_OptimizeFunctionOnNextCall(bar);
bar(); // Optimize with input to add op equal to 2**52 and
       // feedback is additive safe int.
