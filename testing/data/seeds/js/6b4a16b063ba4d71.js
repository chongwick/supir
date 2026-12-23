function inlined(b, x) {
  if (b) {
    x * 2 * 2
  }
}

inlined(true, 1);
inlined(true, 2);
inlined(false, 1);

__native_PrepareFunctionForOptimization(foo);
function foo(b) { inlined(b, "") }
foo(false); foo(false);
__native_OptimizeFunctionOnNextCall(foo);
foo(true);
