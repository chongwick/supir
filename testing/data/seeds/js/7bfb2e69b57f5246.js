const v1 = new BigInt64Array();

function f2(acc, current) {
  return ArrayBuffer.isView(acc);
}
__native_PrepareFunctionForOptimization(f2);

function f6() {
  let arr = [{}];
  return (arr).reduceRight(f2, v1);
}
__native_PrepareFunctionForOptimization(f6);

f6();
f6();
__native_OptimizeFunctionOnNextCall(f6);
f6();
