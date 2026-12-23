function foo(o) {
  o.g.h;
  return o;
}

function bar() {
  foo({ f:42, g:{h:3} });
}

__native_PrepareFunctionForOptimization(foo);
__native_PrepareFunctionForOptimization(bar);
bar();
bar();
__native_OptimizeMaglevOnNextCall(bar);
bar();
