var foo = function() {
  'use asm';
  function foo() {
    ''[0];
  };
  __native_PrepareFunctionForOptimization(foo);
  return foo;
}();

foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
