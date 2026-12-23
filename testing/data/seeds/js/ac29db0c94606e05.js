class C extends Array {
  constructor() {
      (() => (() => super())())();
  }
}
__native_PrepareFunctionForOptimization(C);
new C();
new C();
__native_OptimizeFunctionOnNextCall(C);
new C();
C.__proto__ = [1];
assertThrows(() => { new C() }, TypeError);
