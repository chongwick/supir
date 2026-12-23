function main(){
  var v0 = new Int32Array([2158557328]);
  return (v0[0] ** 2) - 4564247551369761000;
}

__native_PrepareFunctionForOptimization(main);
assertEquals(0, main());
__native_OptimizeFunctionOnNextCall(main);
assertEquals(0, main());
