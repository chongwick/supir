class A {};

class B extends A {};

B.__proto__ = null;

__native_PrepareFunctionForOptimization(B);
try { new B(); } catch {}
__native_OptimizeFunctionOnNextCall(B);
try { new B(); } catch {}
