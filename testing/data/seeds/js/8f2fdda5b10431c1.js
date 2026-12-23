var arr = new Uint32Array([0x55555555, 0xAAAAAAAA]);

function andZero(i, j) {
  var a = arr[i] ^ -1;
  var b = arr[j] ^ -1;
  // (~a & ~b) === 0, since ~a & ~b == ~(a | b) == ~0xFFFFFFFF == 0 (i32).
  return (a & b) === 0;
}

__native_PrepareFunctionForOptimization(andZero);
for (let k = 0; k < 200000; k++) {
  arr[0] = 0xFFFFFFFF;
  arr[1] = 0x00000000;
  andZero(0, 1);
}
arr[0] = 0x55555555;
arr[1] = 0xAAAAAAAA;
__native_OptimizeFunctionOnNextCall(andZero);
assertEquals(true, andZero(0, 1));
