function fact(n) {
  let s = 1;
  while (n > 1) {
    s *= n;
    n--;
  }
  return s;
}

__native_PrepareFunctionForOptimization(fact);
let n1 = fact(42);
__native_OptimizeFunctionOnNextCall(fact);
assertEquals(n1, fact(42));
assertOptimized(fact);
