function f() {
  return "abcd".charCodeAt(BigInt.asUintN(0, -1307n));
}

__native_PrepareFunctionForOptimization(f);
try { f(); } catch(e) {}
try { f(); } catch(e) {}
__native_OptimizeFunctionOnNextCall(f);
assertThrows(f, TypeError);
