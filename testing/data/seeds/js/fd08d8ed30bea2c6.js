function foo(i) {
  i++;
  try {
    [].forEach(i);
  } catch (e) {
    return 42;
  }
}

__native_PrepareFunctionForOptimization(foo);
print(42, foo(0));
print(42, foo(0));
__native_OptimizeMaglevOnNextCall(foo);
print(42, foo(0));
