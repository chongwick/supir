let keep_going = 10000000;

function multi_loop(select_loop) {
  let reached_tf = false;
  if (select_loop === 1) {
    while (!reached_tf && --keep_going > 0) {
      reached_tf = __native_CurrentFrameIsTurbofan();
    }
  } else {
    while (!reached_tf && --keep_going > 0) {
      reached_tf = __native_CurrentFrameIsTurbofan();
    }
  }
  return reached_tf;
}

function test() {
  assertTrue(__native_IsTurbofanEnabled());
  assertTrue(multi_loop(1));
  assertTrue(keep_going > 0);
  keep_going = 10000000;
  assertTrue(multi_loop(2));
  assertTrue(keep_going > 0);
}
__native_NeverOptimizeFunction(test);

test();
