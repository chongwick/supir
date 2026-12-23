function main(){
  function f0() {
    return f0;
  }
  class C1 extends f0 {
    constructor() {
      for (let i5 = 0, i6 = 10; i6; i6--) {
      }
      new C1();
    }
  }
  try { new C1(); } catch {}
}
main();
__native_PrepareFunctionForOptimization(main);
main();
main();
__native_OptimizeMaglevOnNextCall(main);
main();
