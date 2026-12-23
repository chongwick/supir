class C1 extends Object {}
class C2 extends C1 {
  constructor() { super(); }
}
const v4 = __native_PrepareFunctionForOptimization(C2);
Reflect.construct(C2, [v4,v4,v4,v4,v4], Proxy);
const v9 = __native_OptimizeFunctionOnNextCall(C2);
Reflect.construct(C2, [C1,C1,C1,C1,C1]);
