let a = 0;
var keep_going = 100000;  // A counter to avoid test hangs on failure.

function f() {
  let reached_tf = false;
  let status = 0;
  while (!reached_tf && --keep_going) {
    a = a + 1;
    // This loop should trigger OSR.
    reached_tf = __native_CurrentFrameIsTurbofan();
    status = __native_GetOptimizationStatus(f);
  }
}

f();
