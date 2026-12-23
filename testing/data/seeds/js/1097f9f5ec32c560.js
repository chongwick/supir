function thrower(o) {
  o.check;         // eager deopt point inside the callee
  return o.foo();  // lazy deopt point inside the callee
}
function f(c, x, y, o) {
  let p = c ? x + 0.5 : y + 1.5;
  try {
    thrower(o);
  } catch (e) {
    return p;  // only reachable through the lazy deopt
  }
  return p | 0;
}
const ok = {check: 1, foo() { return 1; }};
const bad = {check: 1, foo() { throw 1; }};
__native_PrepareFunctionForOptimization(thrower);
__native_PrepareFunctionForOptimization(f);
assertEquals(1, f(true, 1, 2, ok));
assertEquals(3, f(false, 1, 2, ok));
__native_OptimizeFunctionOnNextCall(f);
assertEquals(1, f(true, 1, 2, ok));
assertEquals(1.5, f(true, 1, 2, bad));
