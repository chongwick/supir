function main() {
  var obj = {};
  function foo() {
    return obj[0];
  };
  __native_PrepareFunctionForOptimization(foo);
  ;
  gc();
  obj.x = 10;
  __native_OptimizeFunctionOnNextCall(foo);
  foo();
}
main();
main();
