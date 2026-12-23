const topLevel = __native_GetFunctionForCurrentFrame();
__native_PrepareFunctionForOptimization(topLevel);

let v = 7;
let x = 4;
let o;
let created_in_maglev = false;
// Declare the loop variable outside of the loop: a `for (let ...)` loop that
// creates closures is desugared into nested loops.
let i = 0;
for (; i < 3; i++) {
  o = {};
  o.x = (c) => v + x++ + 2 + c;
  if (topFrameIsMaglevved(__native_GetOptimizationStatus(topLevel))) {
    created_in_maglev = true;
  }
  if (i == 1) __native_OptimizeOsr();
}
assertTrue(created_in_maglev);
assertEquals(7 + 4 + 2 + 2, o.x(2));
assertEquals(7 + 5 + 2 + 5, o.x(5));
