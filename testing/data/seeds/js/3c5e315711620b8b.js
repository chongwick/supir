const explore =function() {
    function exploreWithErrorHandling() {
        try {
            explore();
        } catch (e) {
        }
    }
    return exploreWithErrorHandling;
}();
const v7 = new Uint8ClampedArray(7389);
function f8() {
    v7[0] = 0.5;
    const v11 = v7[0];
    explore( v11, []);
}
__native_PrepareFunctionForOptimization(f8);
f8();
__native_OptimizeFunctionOnNextCall(f8);
f8();
