function f5() {
    for (let [v11] of [[22632n]]) {
        const v12 = v11 * v11;
        const v14 = v11 && v12;
        v14 + v14;
    }
}
__native_PrepareFunctionForOptimization(f5);
f5();
__native_OptimizeFunctionOnNextCall(f5);
f5();
