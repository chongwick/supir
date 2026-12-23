function foo() {
  const arr = Array(1000);

  function bar() {
    try { ({a: p4nda, b: arr.length}); } catch(e) {}
  }

  for (var i = 0; i < 25; i++) bar();

  /p4nda/.test({});  // Deopt here.

  arr.shift();
}

__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
