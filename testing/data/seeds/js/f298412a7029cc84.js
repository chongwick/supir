function f(x) {
  return ~x;
}
__native_PrepareFunctionForOptimization(f);
f(42);
__native_OptimizeFunctionOnNextCall(f);
assertEquals(~12, f(12.45));
assertEquals(~42, f(42.87));


var a = 1, b = 2, c = 4, d = 8;
function g() {
  return a | (b | (c | d));
}
__native_PrepareFunctionForOptimization(g);
g();
__native_OptimizeFunctionOnNextCall(g);
c = "16";
assertEquals(1 | 2 | 16 | 8, g());


function h() {
  return 1 | a;
}
a = "2";
__native_PrepareFunctionForOptimization(h);
h();
__native_OptimizeFunctionOnNextCall(h);
assertEquals(3, h());


function k() {
  return a | 1;
}
a = "4";
__native_PrepareFunctionForOptimization(k);
k();
__native_OptimizeFunctionOnNextCall(k);
assertEquals(5, k());
