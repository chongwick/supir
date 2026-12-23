class C0 {}
const proxy = new Proxy(C0, {});
class C1 extends proxy {}

__native_PrepareFunctionForOptimization(C1);
new C1();
__native_OptimizeFunctionOnNextCall(C1);
new C1();
