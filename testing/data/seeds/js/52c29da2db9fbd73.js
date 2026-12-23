function foo() {}

var invalidAsmFunction = (function() {
  "use asm";
  return function() {
    with (foo) foo();
  }
})();

__native_PrepareFunctionForOptimization(invalidAsmFunction);
invalidAsmFunction();
__native_OptimizeFunctionOnNextCall(invalidAsmFunction);
invalidAsmFunction();
