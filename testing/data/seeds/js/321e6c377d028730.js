function aliasing_store(o, other, n) {
  let s = 0;
  for (let i = 0; i < n; i++) {
    s += o.x;
    o.x = i;
    other.x = i;
    s += o.x;
  }
  return s;
}
function run_aliasing(n) {
  return aliasing_store({x: 100}, {x: 0}, n);
}
__native_PrepareFunctionForOptimization(aliasing_store);
__native_PrepareFunctionForOptimization(run_aliasing);
const expected_aliasing = run_aliasing(20);
run_aliasing(20);
__native_OptimizeFunctionOnNextCall(aliasing_store);
__native_OptimizeFunctionOnNextCall(run_aliasing);
assertEquals(expected_aliasing, run_aliasing(20));
assertEquals(expected_aliasing, run_aliasing(20));

// Same idea, but the cache is cleared by an opaque call between the write and
// the reload.
let sink = 0;
function clobber() { sink++; }
__native_NeverOptimizeFunction(clobber);
function call_clobber(o, n) {
  let s = 0;
  for (let i = 0; i < n; i++) {
    s += o.x;
    o.x = i;
    clobber();
    s += o.x;
  }
  return s;
}
function run_call(n) {
  return call_clobber({x: 100}, n);
}
__native_PrepareFunctionForOptimization(call_clobber);
__native_PrepareFunctionForOptimization(run_call);
const expected_call = run_call(20);
run_call(20);
__native_OptimizeFunctionOnNextCall(call_clobber);
__native_OptimizeFunctionOnNextCall(run_call);
assertEquals(expected_call, run_call(20));
assertEquals(expected_call, run_call(20));
