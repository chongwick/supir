function iterateArray() {
  var array = new Array();
  var it = array.entries();
  it.next();
}

function iterateTypedArray() {
  var array = new Uint8Array();
  var it = array.entries();
  it.next();
}

function testArray() {
  iterateArray();
  try {
  } catch (e) {
  }
}
__native_PrepareFunctionForOptimization(testArray);
testArray();
testArray();
__native_OptimizeFunctionOnNextCall(testArray);
testArray();

function testTypedArray() {
  iterateTypedArray();
  try {
  } catch (e) {
  }
}
__native_PrepareFunctionForOptimization(testTypedArray);
testTypedArray();
testTypedArray();
__native_OptimizeFunctionOnNextCall(testTypedArray);
testTypedArray();
