function Class(a1, a2) {
  return a1 === a2;
}
function foo(x) {
  const instance = new Class(x, x + 1);
  if (instance) {
  } else {
    fail("ToBoolean of instance should not be false, even though the constructor returns false.")
  }
}

__native_PrepareFunctionForOptimization(Class);
__native_PrepareFunctionForOptimization(foo);
foo(0);
foo(0);
__native_OptimizeMaglevOnNextCall(foo);
foo(0);
