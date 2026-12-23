const dv = new DataView(new ArrayBuffer(16));

function isZero(a) {
  return a === 0;
}

function inner(init) {
  switch (init) {
    case 1:
      let le = 1;
    case 0:
      while (le) {
        do {} while (init > 1);
        if (isZero(init)) throw 1;
        le = 0;
      }
      return dv.getInt32(0, le);
  }
}

function test() {
  return inner(0);
}

__native_PrepareFunctionForOptimization(isZero);
__native_PrepareFunctionForOptimization(inner);
__native_PrepareFunctionForOptimization(test);
assertEquals(0, inner(1));
assertThrows(() => test(), ReferenceError);
__native_OptimizeFunctionOnNextCall(test);
assertThrows(() => test(), ReferenceError);
