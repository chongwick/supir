function C() { }

function f(b) {
  var o = new C();
  // Create out-of-object properties only on one branch so that escape
  // analysis does not analyze the property array away.
  if (b) o.t = 1.1;
  __native__DeoptimizeNow();
  return o.t;
}
__native_PrepareFunctionForOptimization(f);

// Finish slack tracking for C.
for (var i = 0; i < 1000; i++) new C();

f(true);
f(true);
f(false);

__native_OptimizeFunctionOnNextCall(f);

assertEquals(1.1, f(true));
