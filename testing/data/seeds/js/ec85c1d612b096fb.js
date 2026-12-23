function foo(x) {
  try {
    var a = [x];
    throw 1;
  } catch (e) {}
  for (let j = 0; j < a.length; j++) {}
}

__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
