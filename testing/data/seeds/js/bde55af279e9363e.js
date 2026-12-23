const Probe =function() {
    function probeWithErrorHandling() {
    }
    return {
        probe: probeWithErrorHandling,
    };
}();
function f0() {
    let v5 = -1866501390;
    for (let i = 0; i < 5; i++) {
        v5++;
        function f7() {
        }
    }
    Probe.probe( Math["max"](v5, v5));
}
__native_PrepareFunctionForOptimization(f0);
f0();
__native_OptimizeFunctionOnNextCall(f0);
f0();
