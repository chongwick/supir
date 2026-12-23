function foo(obj) {
  obj.prop = 0;
};
__native_PrepareFunctionForOptimization(foo);
function mk() {
  return Object.create(null);
}

foo(mk());
foo(mk());
__native_OptimizeFunctionOnNextCall(foo);
foo(mk());
