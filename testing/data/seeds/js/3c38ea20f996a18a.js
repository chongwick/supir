function get_thin_string(a, b) {
  var str = a + b;
  var o = {};
  o[str];
  return str;
}

var str = get_thin_string("bar");

function CheckCS() {
  return str.charCodeAt();
}

__native_PrepareFunctionForOptimization(CheckCS);
assertEquals(CheckCS(), 98);
__native_OptimizeFunctionOnNextCall(CheckCS);
assertEquals(CheckCS(), 98);
