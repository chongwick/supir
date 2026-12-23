class C extends (class {}) {
  constructor() {
    var f = () => {
      try { C.__proto__ = null; } catch {}
      try { super(); } catch {}
    };
    __native_PrepareFunctionForOptimization(f);
    f();
    __native_OptimizeMaglevOnNextCall(f);
  }
}
try { new C(); } catch {}
// The next 2 calls deopt before reaching relevant bits.
try { new C(); } catch {}
try { new C(); } catch {}
try { new C(); } catch {}
