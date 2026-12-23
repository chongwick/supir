function g(x, y) {
  return x | y;
}

function f(b) {
  if (b) {
    var s = g("a", "b") && true;
    return s;
  }
}

// Prime function g with Smi feedback.
g(1, 2);
g(1, 2);

__native_PrepareFunctionForOptimization(f);
f(0);
f(0);
__native_OptimizeFunctionOnNextCall(f);
// Compile inlined function g with string inputs but Smi feedback.
f(1);
