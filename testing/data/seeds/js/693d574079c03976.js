class SuperClass {
}

class SubClass extends SuperClass {
  constructor() {
    super();
    this.doSomething();
  }
  doSomething() {
  }
}

__native_PrepareFunctionForOptimization(SubClass);
new SubClass();
new SubClass();
__native_OptimizeFunctionOnNextCall(SubClass);
new SubClass();
