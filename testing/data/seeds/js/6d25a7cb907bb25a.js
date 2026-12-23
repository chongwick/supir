function mkCOWArray() {
  var a = [''];
  assertEquals('', a[0]);
  return a;
}

function mkArray() {
  var a = [];
  a[0] = '';
  return a;
}

function mkNumberDictionary() {
  var a = new Array();
  a[0] = '';
  a[100000] = '';
  return a;
}

function write(a, i) { a[i] = "bazinga!"; }
__native_PrepareFunctionForOptimization(write);

function test(factories, w) {
  __native_PrepareFunctionForOptimization(w);
  factories.forEach(function(f) { w(f(), 0); });
  factories.forEach(function(f) { w(f(), 0); });
  __native_OptimizeFunctionOnNextCall(w);
  factories.forEach(function(f) { w(f(), 0); });
}

// Monomorphic case.
for (var i = 0; i < 5; i++) write(mkArray(), 0);
__native_OptimizeFunctionOnNextCall(write);
write(mkCOWArray(), 0);
var failure = mkCOWArray();

// Cleanup, then polymorphic case.
__native_DeoptimizeFunction(write);
gc();
test([mkArray, mkNumberDictionary], write);
test([mkArray, mkNumberDictionary, mkCOWArray], write);
