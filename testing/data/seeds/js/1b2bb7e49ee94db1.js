function foo() {
  var arr = new Uint8Array();
  try {
    x.next();
  } catch (e) {}
  var x = arr.entries();
  x.next();
}

function bar() {
  foo();
}

__native_PrepareFunctionForOptimization(bar);
bar();
__native_OptimizeFunctionOnNextCall(bar);
bar();
