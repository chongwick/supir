function foo() {
  for (let x in x) {
  }
}

__native_PrepareFunctionForOptimization(foo);
assertThrows(()=>{ foo(); });
assertThrows(()=>{ foo(); });
__native_OptimizeFunctionOnNextCall(foo);
assertThrows(()=>{ foo(); });
