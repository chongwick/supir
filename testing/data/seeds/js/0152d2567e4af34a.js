function f(a) {  // First parameter is tagged.
  var s = '';    // First local has string type.
  var n = 0;
  var i = 1;
  n = i + a;
}

__native_PrepareFunctionForOptimization(f);
f(1);
f(1);
__native_OptimizeFunctionOnNextCall(f);
f(1);
assertOptimized(f);


function g() {  // 0th parameter (receiver) is tagged.
  var s = '';   // First local has string type.
  var n = 0;
  var i = 1;
  n = i + this;
}

__native_PrepareFunctionForOptimization(g);
g.call(1);
g.call(1);
__native_OptimizeFunctionOnNextCall(g);
g.call(1);
assertOptimized(g);
