function g() { }

function main() {
  var err = new Error();
  return err.stack;
}

Error.prepareStackTrace = function() { return "The stack trace\n"; };

__native_PrepareFunctionForOptimization(main);
let stack = main();
__native_OptimizeFunctionOnNextCall(main);
assertEquals(stack, main());
assertOptimized(main);
