function probe(arg) {
  var retThis = function () {
    return this;
  };
  let a = retThis.call(arg);
  let b = retThis.call(arg);
  assertFalse(a===b);
}
var args = [ Symbol.for(), Symbol.iterator];
__native_PrepareFunctionForOptimization(probe);
for (var arg of args) {
    probe(arg);
    __native_OptimizeMaglevOnNextCall(probe);
}
