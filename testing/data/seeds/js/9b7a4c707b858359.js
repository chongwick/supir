let keep_going = 10000000;

function f() {
  let reached_tf = false;
  while (!reached_tf && --keep_going > 0) {
    reached_tf = __native_CurrentFrameIsTurbofan();
  }
  return reached_tf;
}

function test() {
  assertTrue(__native_IsTurbofanEnabled());
  assertTrue(f());
  assertTrue(keep_going > 0);
}
__native_NeverOptimizeFunction(test);

test();
