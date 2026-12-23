function foo() {
  String.prototype.startsWith.call(undefined, "");
}
__native_PrepareFunctionForOptimization(foo);
assertThrows(foo);
__native_OptimizeFunctionOnNextCall(foo);
assertThrows(foo);

function bar() {
  "bla".startsWith("", Symbol(''));
}
__native_PrepareFunctionForOptimization(bar);
assertThrows(bar);
__native_OptimizeFunctionOnNextCall(bar);
assertThrows(bar);
