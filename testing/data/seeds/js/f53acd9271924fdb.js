function g() { ThrowSomething(); }
__native_NeverOptimizeFunction(g);

function foo() {
  let sum = 0;
  // Loop with medium fixed iteration count --> will be partially unrolled.
  for (let i = 0; i < 147; i++) {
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
assertEquals(147, foo());

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(147, foo());
