const v2 = new Uint8Array(2);
function test() {
    return (v2[0] | 0) >=v2[1] % -65536;
}
__native_PrepareFunctionForOptimization(test);
test();
test();
__native_OptimizeFunctionOnNextCall(test);
test();
