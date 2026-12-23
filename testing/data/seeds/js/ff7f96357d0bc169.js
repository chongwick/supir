let v = { a: 11 };
function foo(o) {
  try {
    return o.foo(v.a);
  } catch (e) {
  }
}
__native_PrepareFunctionForOptimization(foo);
foo({});
v = {};
foo({});
__native_OptimizeMaglevOnNextCall(foo);
foo();
