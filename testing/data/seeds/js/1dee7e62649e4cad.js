const u32 = new Uint32Array([0x80000000, 0xffffffff, 0x7fffffff, 42]);

// {kUint32} only -> untags to TruncatedInt32.
function testUint32Only(cond) {
  let x;
  if (cond) {
    x = u32[0];
  } else {
    x = u32[1];
  }
  return x | 0;
}

// {kInt32, kUint32} -> untags to TruncatedInt32.
function testInt32AndUint32(cond, a) {
  let x;
  if (cond) {
    x = (a + 1) | 0;
  } else {
    x = u32[0];
  }
  return x | 0;
}

__native_PrepareFunctionForOptimization(testUint32Only);
assertEquals(-2147483648, testUint32Only(true));
assertEquals(-1, testUint32Only(false));
__native_OptimizeFunctionOnNextCall(testUint32Only);
assertEquals(-2147483648, testUint32Only(true));
assertEquals(-1, testUint32Only(false));
assertOptimized(testUint32Only);

__native_PrepareFunctionForOptimization(testInt32AndUint32);
assertEquals(-2147483648, testInt32AndUint32(false, 1));
assertEquals(2, testInt32AndUint32(true, 1));
assertEquals(-2, testInt32AndUint32(true, -3));
__native_OptimizeFunctionOnNextCall(testInt32AndUint32);
assertEquals(-2147483648, testInt32AndUint32(false, 1));
assertEquals(2, testInt32AndUint32(true, 1));
assertEquals(-2, testInt32AndUint32(true, -3));
assertOptimized(testInt32AndUint32);
