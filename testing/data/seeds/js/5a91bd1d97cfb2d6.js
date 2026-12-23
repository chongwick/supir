function f1(a2) {
  const o5 = {
    [a2]() {
    },
  };
}

function f2() {
  for (let v6 = 0; v6 < 5; v6++) {
    const v7 = __native_OptimizeOsr();
    [65537,v6].reduceRight(f1);
  }
}

__native_PrepareFunctionForOptimization(f2);
f2();
