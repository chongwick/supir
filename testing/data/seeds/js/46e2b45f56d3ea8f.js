function NotString() {
}

NotString.prototype.slice = String.prototype.slice;

function foo(a) {
  try {
    return a.slice(-1);
  } catch {
  }
}
__native_PrepareFunctionForOptimization(foo);

foo(new NotString());

__native_OptimizeMaglevOnNextCall(foo);
foo(new NotString());
