class A {
  #field = 0;
  test() {
    return ++this.#field;
  }
}

let a = new A();
__native_PrepareFunctionForOptimization(a.test);
assertEquals(1, a.test());
__native_OptimizeFunctionOnNextCall(a.test);
assertEquals(2, a.test());
