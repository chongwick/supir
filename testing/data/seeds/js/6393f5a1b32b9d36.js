function f2() {
    var phi1 = 1.1;
    let v4 = 1.1 << 0.5;
    for (let v5 = 0; v5 < 5; v5++) {
        1.1 >> v4;
        var setUTCMilliseconds = phi1;
        setUTCMilliseconds != setUTCMilliseconds;
        phi1 = v4;
        v4 = setUTCMilliseconds;
    }
    return phi1;
}
function f10() {
    return f2();
}
__native_PrepareFunctionForOptimization(f2);
f10();
__native_OptimizeFunctionOnNextCall(f2);
f10();
