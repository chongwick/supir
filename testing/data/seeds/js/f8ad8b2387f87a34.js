var v1 = [];
var v2 = [];
v1.__proto__ = v2;

function f() {
  var a = [];
  for (var i = 0; i < 2; i++) {
    a.push([]);
    a = v2;
  }
};
__native_PrepareFunctionForOptimization(f);
f();
__native_OptimizeFunctionOnNextCall(f);
f();
