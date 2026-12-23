class C0 {
}
class C1 extends C0 {
}

__native_PrepareFunctionForOptimization(C1);
const v10 = {
  get(a5, a6) {
      Object.setPrototypeOf(a5, {});
      return Reflect.get(a5, a6);
  },
};
const v11 = new Proxy(C0, v10);
__native_OptimizeMaglevOnNextCall(C1);
Reflect.construct(C1, [C1,C1], v11);
