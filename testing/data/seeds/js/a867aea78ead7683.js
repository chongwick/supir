function f(deopt) {
  let array = [42];
  let it = array[Symbol.iterator]();
  if (deopt) {
    __native__DeoptimizeNow();
    return it.next().value;
  }
}

__native_PrepareFunctionForOptimization(f);
f(false);
f(false);
__native_OptimizeFunctionOnNextCall(f);
assertEquals(f(true), 42);
