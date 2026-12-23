function v0(v1) {
    v1.apply();
}

function v2() {
    function v3() {
        }
    __native_PrepareFunctionForOptimization(v0);
    v0(v3);
    __native_OptimizeFunctionOnNextCall(v0);
    v0(v3);
}

v2();
gc();
assertThrows(function () { v0(2); }, TypeError);
