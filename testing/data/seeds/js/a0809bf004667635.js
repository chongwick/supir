function g() { ThrowSomething(); }
__native_NeverOptimizeFunction(g);

function foo() {
  let sum = 0;
  // Loop with small fixed iteration count --> will be fully unrolled.
  for (let i = 0; i < 3; i++) {
    try {
      g();
      for (;true;) {}
    } catch (e) {
      sum += 1;
    }
  }
  return sum;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(3, foo());

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(3, foo());
