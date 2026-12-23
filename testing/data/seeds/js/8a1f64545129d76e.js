let ab = new ArrayBuffer(7);
let dv = new DataView(ab);

/* -----------------------------
   | 0 | 1 | 2 | 3 | 4 | 5 | 6 | << the ArrayBuffer
   -----------------------------

                           ---------
                           | X | X | << trying to access size 2 element at index 6
                           ---------
*/

function foo(dv) {
  return dv.getInt16(6);
}
__native_PrepareFunctionForOptimization(foo);

assertThrows(() => foo(dv), RangeError);

__native_OptimizeMaglevOnNextCall(foo);

assertThrows(() => foo(dv), RangeError);
