function foo(t) {
  return new t();
}

__native_PrepareFunctionForOptimization(foo);
a = foo(Array);
a[0] = 3.5;
a = foo(Array);
a[0] = 3.5;
b = foo(Array);
assertTrue(__native_HasDoubleElements(b));

__native_OptimizeFunctionOnNextCall(foo);
b = foo(Array);
assertTrue(__native_HasDoubleElements(b));
assertOptimized(foo);
