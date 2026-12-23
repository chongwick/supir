function a() {
  var sum = 0;
  for (var i = 0; i < 500; ++i) {
    sum = (i + sum) | 0;
  }
  return sum;
}

function b() {
  var sum = 0;
  for (var i = -500; i < 0; ++i) {
    sum = (i + sum) | 0;
  }
  return sum;
}

function c() {
  var sum = 0;
  for (var i = 0; i < 500; ++i) {
    sum += (i + -0x7fffffff) | 0;
  }
  return sum;
}

function d() {
  var sum = 0;
  for (var i = -501; i < 0; ++i) {
    sum += (i + 501) | 0;
  }
  return sum;
}

__native_PrepareFunctionForOptimization(a);
a();
a();
__native_OptimizeFunctionOnNextCall(a);
assertEquals(124750, a());
assertEquals(124750, a());

__native_PrepareFunctionForOptimization(b);
b();
b();
__native_OptimizeFunctionOnNextCall(b);
assertEquals(-125250, b());
assertEquals(-125250, b());

__native_PrepareFunctionForOptimization(c);
c();
c();
__native_OptimizeFunctionOnNextCall(c);
assertEquals(-1073741698750, c());
assertEquals(-1073741698750, c());

__native_PrepareFunctionForOptimization(d);
d();
d();
__native_OptimizeFunctionOnNextCall(d);
assertEquals(125250, d());
assertEquals(125250, d());
