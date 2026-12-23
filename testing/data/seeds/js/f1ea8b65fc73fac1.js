function f() {
  var x = {a: 1};
  var set = new Set();
  set.add(x);

  x.b = 1;
  x.c = 2;
  x.d = 3;
  x.e = 4;
  x.f = 5;
  x.g = 6;

  assertTrue(set.has(x));
};
__native_PrepareFunctionForOptimization(f);
f();
f();
__native_OptimizeFunctionOnNextCall(f);
f();
