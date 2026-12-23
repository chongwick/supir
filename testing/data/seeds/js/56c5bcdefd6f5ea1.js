function global_func(x) {
  return x;
}

function foo(x) {
  return global_func(x);
}

__native_PrepareFunctionForOptimization(foo);
__native_PrepareFunctionForOptimization(global_func);
print(foo(1));
print(foo(1));
__native_OptimizeMaglevOnNextCall(foo);
print(foo(1));
