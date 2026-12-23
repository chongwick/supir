class C extends Object {
  constructor() {
    try { super(); } catch (e) { };
    return 1;
  }
}

class A extends C {
  constructor() {
    super();
    throw new Error();
    return { get: () => this };
  }
}

__native_PrepareFunctionForOptimization(A);

var D = new Proxy(A, { get() { __native_DeoptimizeFunction(A); } });

try { Reflect.construct(A, [], D); } catch(e) {}
__native_OptimizeFunctionOnNextCall(A);
try { Reflect.construct(A, [], D); } catch(e) {}
