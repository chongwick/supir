let keep_going = 10000000;  // A counter to avoid test hangs on failure.

function f() {
  let reached_tf = false;
  let prev_status = 0;
  while (!reached_tf && --keep_going) {
    // This loop should trigger OSR.
    reached_tf = __native_CurrentFrameIsTurbofan();
    let status = __native_GetOptimizationStatus(f);
    if (status !== prev_status) {
      let p = []
      for (let k in V8OptimizationStatus) {
        if (V8OptimizationStatus[k] & status) {
          p.push(k);
        }
      }
      print(p.join(","));
      prev_status = status;
    }
  }
}

function g() {
  assertTrue(__native_IsTurbofanEnabled());
  f();
  assertTrue(keep_going > 0);
}
__native_NeverOptimizeFunction(g);

g();
