const v1 = new Map();

function f2() {
    v1.size |= 1466662225;
    return v1;
}

__native_PrepareFunctionForOptimization(f2);
f2();
__native_OptimizeFunctionOnNextCall(f2);
f2();
