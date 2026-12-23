const v1 = Symbol.iterator;

function f4(a5) {
    const v8 = a5 + 16;
    try { v8.constructor(v1); } catch (e) {}
    return f4;
}
__native_PrepareFunctionForOptimization(f4);
f4();
f4();
__native_OptimizeFunctionOnNextCall(f4);
f4();
f4();
