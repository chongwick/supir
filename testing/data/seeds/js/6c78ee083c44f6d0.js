class A {
  bar() { }
}
class B extends A {
  foo() {
    return super.bar();
  }
}
__native_PrepareFunctionForOptimization(B.prototype.foo);
new B().foo();
__native_OptimizeFunctionOnNextCall(B.prototype.foo);
new B().foo();
