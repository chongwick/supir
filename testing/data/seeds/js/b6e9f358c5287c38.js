var a = new Int32Array(1);
var G = 0x80000000;

function f(x) {
  var v = x;
  v = v + 1;
  a[0] = v;
  v = v - 1;
  return v;
}

__native_PrepareFunctionForOptimization(f);
assertEquals(G, f(G));
assertEquals(G, f(G));
__native_OptimizeFunctionOnNextCall(f);
assertEquals(G, f(G));
