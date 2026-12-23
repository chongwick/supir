'use strict';
function f24(deopt) {
  let x = 1;
  {
    let x = 2;
    {
      let x = 3;
      assertEquals(3, x);
    }
    deopt + 1;
    assertEquals(2, x);
  }
  assertEquals(1, x);
}


__native_PrepareFunctionForOptimization(f24);
for (var j = 0; j < 10; ++j) {
  f24(12);
}
__native_OptimizeFunctionOnNextCall(f24);
f24({});
