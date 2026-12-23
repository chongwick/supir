check = function() {
  assertEquals(null, check.caller);
};

var obj = {};
obj.valueOf = check;

function f() {
  Number(obj);
};
__native_PrepareFunctionForOptimization(f);
f();
__native_OptimizeFunctionOnNextCall(f);
f();
