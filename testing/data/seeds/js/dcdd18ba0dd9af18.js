function f0() {
  const v5 = [];
  v5.d = undefined;
  for (let v6 = 0; v6 < 5; v6++) {
    function f7(a8, ) {
      a8.d = v6;
    }
    __native_PrepareFunctionForOptimization(f7);
    [-1225281237,v5].reduceRight(f7);
  }
}

__native_PrepareFunctionForOptimization(f0);
f0();
__native_OptimizeFunctionOnNextCall(f0);
f0();
