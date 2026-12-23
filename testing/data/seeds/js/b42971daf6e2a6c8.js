var x = {};
x.__defineGetter__('0', () => 0);
x.a = {
  v: 1.51
};

var y = {};
y.a = {
  u: 'OK'
};

function foo(o) {
  return o.a.u;
};
__native_PrepareFunctionForOptimization(foo);
foo(y);
foo(y);
foo(x);
__native_OptimizeFunctionOnNextCall(foo);
__native_DebugPrint(foo(x));
