function f() {
  return f.x;
};
__native_PrepareFunctionForOptimization(f);
f.__proto__ = null;
f.prototype = "";

f();
f();
__native_OptimizeFunctionOnNextCall(f);
f();
