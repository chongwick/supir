function f(x) {
  var o = {a : 0};
  var l = [1,2,3,4];
  var res;
  for (var i = 0; i < 3; ++i) {
    if (x%2 == 0) { o.a = 1; b = false}
    res = l[o.a];
    o.a = x;
  }
  return res;
}

__native_PrepareFunctionForOptimization(f);
f(0);
f(1);
f(0);
f(1);
__native_OptimizeFunctionOnNextCall(f);
assertEquals(undefined, f(101));
