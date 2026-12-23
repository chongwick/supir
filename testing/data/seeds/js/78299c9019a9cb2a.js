for (let i = 0; i < 1000; ++i) {
  var wrapper = new String('wrappercontent');
}
function f() {
  'stringcontent' + wrapper;
}
__native_PrepareFunctionForOptimization(f);
f();
__native_OptimizeFunctionOnNextCall(f);
f();
