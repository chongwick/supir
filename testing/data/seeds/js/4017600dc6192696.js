var foo = function(msg) {};

foo = function (value) {
  assertEquals(false, value);
}

function f() {
  foo(undefined == 0);
}

__native_PrepareFunctionForOptimization(f);
__native_OptimizeFunctionOnNextCall(f);
f();
