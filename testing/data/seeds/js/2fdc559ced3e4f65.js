var o = {};
o.__defineGetter__('progressChanged', function() {
  __native_DeoptimizeFunction(f);
  return 10;
});

function g(a, b, c) {
  return a + b + c;
}

function f() {
  var t = 'progressChanged';
  return g(1, o[t], 100);
};
__native_PrepareFunctionForOptimization(f);
f();
f();
__native_OptimizeFunctionOnNextCall(f);
assertEquals(111, f());
