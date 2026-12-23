var a = 0;

function observe(x, y) {
  return x;
}

function side_effect(x) {
  a = x;
}

function test() {
  // We will trigger deoptimization of 'a + 0' which should bail out to
  // immediately after the call to 'side_effect' (i.e., still in the key
  // subexpression of the arguments access).
  return observe(a, arguments[(side_effect(a), a + 0)]);
}

// Run enough to optimize assuming global 'a' is a smi.
;
__native_PrepareFunctionForOptimization(test);
for (var i = 0; i < 10; ++i) test(0);
__native_OptimizeFunctionOnNextCall(test);
test(0);

a = "hello";
test(0);
