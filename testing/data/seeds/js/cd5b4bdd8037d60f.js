function OSRInsideTry(x) {
  try {
    for (var i = 0; i < 10; i++) { if (i == 5) __native_OptimizeOsr(); }
    throw x;
  } catch (e) {
    return e + 1;
  }
  return x + 2;
}
__native_PrepareFunctionForOptimization(OSRInsideTry);
assertEquals(24, OSRInsideTry(23));


function OSRInsideCatch(x) {
  try {
    throw x;
  } catch (e) {
    for (var i = 0; i < 10; i++) { if (i == 5) __native_OptimizeOsr(); }
    return e + 1;
  }
  return x + 2;
}
__native_PrepareFunctionForOptimization(OSRInsideCatch);
assertEquals(24, OSRInsideCatch(23));


function OSRInsideFinally_Return(x) {
  try {
    throw x;
  } finally {
    for (var i = 0; i < 10; i++) { if (i == 5) __native_OptimizeOsr(); }
    return x + 1;
  }
  return x + 2;
}
__native_PrepareFunctionForOptimization(OSRInsideFinally_Return);
assertEquals(24, OSRInsideFinally_Return(23));


function OSRInsideFinally_ReThrow(x) {
  try {
    throw x;
  } finally {
    for (var i = 0; i < 10; i++) { if (i == 5) __native_OptimizeOsr(); }
  }
  return x + 2;
}
__native_PrepareFunctionForOptimization(OSRInsideFinally_ReThrow);
assertThrows("OSRInsideFinally_ReThrow(new Error)", Error);
