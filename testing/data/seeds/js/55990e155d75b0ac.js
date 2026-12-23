const arr = [];
const arrHoley = [];
arrHoley[10000] = 42;

let caught;
function testArrayAtWithTryCatch(a, idx) {
  try {
    return a.at(idx);
  } catch (e) { caught = e; }
}

__native_PrepareFunctionForOptimization(testArrayAtWithTryCatch);
testArrayAtWithTryCatch([]);
testArrayAtWithTryCatch(arrHoley);

Object.defineProperty(arr, 1, {
  get: function () {
    throw "should be caught";
  }
});

__native_OptimizeFunctionOnNextCall(testArrayAtWithTryCatch);
testArrayAtWithTryCatch(arr, 1);
assertEquals("should be caught", caught);
