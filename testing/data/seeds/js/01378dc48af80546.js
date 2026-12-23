function foo() {
  var a = [,];
  a[0] = {};
  a[0].toString = FAIL;
};
__native_PrepareFunctionForOptimization(foo);
try {
  foo();
} catch (e) {
}
try {
  foo();
} catch (e) {
}
__native_OptimizeFunctionOnNextCall(foo);
try {
  foo();
} catch (e) {
}
