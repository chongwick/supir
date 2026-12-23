function f64_abs(n) {
  let v = n + 3.125;
  return Math.abs(v);
}

__native_PrepareFunctionForOptimization(f64_abs);
assertEquals(20.625, f64_abs(17.5));
assertEquals(3.375, f64_abs(-6.5));
__native_OptimizeFunctionOnNextCall(f64_abs);
assertEquals(20.625, f64_abs(17.5));
assertEquals(3.375, f64_abs(-6.5));
assertOptimized(f64_abs);


function i32_abs(n) {
  let v = n * 10 - 28;
  return Math.abs(v);
}

__native_PrepareFunctionForOptimization(i32_abs);
assertEquals(8, i32_abs(2));
assertEquals(22, i32_abs(5));
__native_OptimizeFunctionOnNextCall(i32_abs);
assertEquals(8, i32_abs(2));
assertEquals(22, i32_abs(5));
assertOptimized(i32_abs);

// Triggering a deopt in `i32_abs` by calling it with a value that will lead
// doing Int32Abs on min_int, which overflows because the result is not
// representable as an int32.
let min_int = -0x80000000;
let val_for_deopt = ((min_int + 28) / 10) & 0xffffffff;
assertTrue(__native_IsSmi(val_for_deopt));
assertEquals(-min_int, i32_abs(val_for_deopt));
