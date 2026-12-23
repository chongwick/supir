function f(i) {
  var o1 = {a: 1, b: 2};
  var o2 = {a: 1, b: 3};
  var o3 = {a: o2.b};
  o3.a = "";
  o2.a = o1;
  if (i == 4) return o3;
}
__native_PrepareFunctionForOptimization(f);
for (var i = 0; i < 100; ++i){
  f(i%5)
}
__native_OptimizeFunctionOnNextCall(f);
f(false);
