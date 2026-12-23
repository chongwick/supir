function bar() {
  throw "done";
}

function foo() {
  var i;
  while (i) {
    while (i) {
}
    i++;
  }
  while (true) {
    bar();
  }
}
__native_PrepareFunctionForOptimization(foo);


__native_OptimizeFunctionOnNextCall(foo);
assertThrows(foo);
