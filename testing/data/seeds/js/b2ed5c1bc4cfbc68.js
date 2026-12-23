const kSize = 4294967296;
// Skip this test on 32-bit platforms.
if (__native_ArrayBufferMaxByteLength() >= kSize) {
  const array = new Uint8Array(kSize);

  function f() {
    let result = array["4294967295"];
    assertEquals(0, result);
  }

  function g() {
    array["4294967295"] = 1;
  }

  __native_PrepareFunctionForOptimization(f);
  for (var i = 0; i < 3; i++) f();
  __native_OptimizeFunctionOnNextCall(f);
  f();

  __native_PrepareFunctionForOptimization(g);
  for (var i = 0; i < 3; i++) g();
  __native_OptimizeFunctionOnNextCall(g);
  g();
}
