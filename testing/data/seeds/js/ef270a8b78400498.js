function bar() {
  return bar;
}
class C extends bar {
  constructor(x) {
    return x;
  }
}

function foo() {
  new C(4.25);
}

__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(C);
__native_PrepareFunctionForOptimization(foo);
assertThrows(() => foo(), TypeError,
             "Derived constructors may only return object or undefined");

__native_OptimizeFunctionOnNextCall(foo);
assertThrows(() => foo(), TypeError,
             "Derived constructors may only return object or undefined");
