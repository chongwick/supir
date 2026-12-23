function foo(x) {
  return Symbol.iterator == x;
}
__native_PrepareFunctionForOptimization(foo);

function main() {
  foo(Symbol());
  foo({valueOf() { return Symbol.toPrimitive}});
}

__native_NeverOptimizeFunction(main);
main();
__native_OptimizeFunctionOnNextCall(foo);
main();
assertOptimized(foo);
