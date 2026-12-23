function bar() {
  throw 1;
}
__native_NeverOptimizeFunction(bar);

function foo() {
  const o = { x: 1 };
  while (true) {
    o.x = 42;
    bar();
  }
}

__native_PrepareFunctionForOptimization(foo);
try { foo(); } catch(e) {}
try { foo(); } catch(e) {}

__native_OptimizeFunctionOnNextCall(foo);
try { foo(); } catch(e) {}
