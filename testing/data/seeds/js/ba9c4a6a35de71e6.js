function foo(x) {
  return x >>> x;
}
foo(1);
foo(2);

function bar(x) {
  foo(x);
};
__native_PrepareFunctionForOptimization(bar);
__native_OptimizeFunctionOnNextCall(bar);

assertThrows(() => bar(Symbol.toPrimitive));
