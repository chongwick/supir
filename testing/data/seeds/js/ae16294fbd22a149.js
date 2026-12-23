function A(C) {
  class D extends C {}
  return D;
};

class B extends A(Array) {
  constructor(x, y) { super(x); }
}

__native_PrepareFunctionForOptimization(B);
__native_PrepareFunctionForOptimization(A);
new B(2, 2);
__native_OptimizeFunctionOnNextCall(B);
new B(2, 2);
