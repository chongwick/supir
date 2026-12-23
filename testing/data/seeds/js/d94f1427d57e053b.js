class A {
  a() { this.#b() }
  #b() {}
}

function InlinePrivateMethod() {
  for (let i = 0; i < 10; i++) {
    new A().a();
  }
}

__native_PrepareFunctionForOptimization(A);
__native_PrepareFunctionForOptimization(InlinePrivateMethod);
InlinePrivateMethod();
__native_OptimizeFunctionOnNextCall(InlinePrivateMethod);
InlinePrivateMethod();
