function f() {}

Function.prototype.__proto__ = new Proxy(f, {});

class C0 {}
class C1 extends C0 {}

__native_PrepareFunctionForOptimization(C1);
new C1();
__native_OptimizeFunctionOnNextCall(C1);
new C1();
