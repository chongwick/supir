let not_a_function;

function bar(x) {
  let a = x + 2;
  let b = x + 3;
  let c = x + 4;
  let d = x + 5;
  not_a_function(); // will throw
  return a + b + c + d; // keeping locals alive
}

function foo(x) {
  let a = x + 2;
  try { bar(); } catch (e) {}
  return a;
}

__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(foo);
foo();

__native_OptimizeFunctionOnNextCall(foo);
foo();
