let v0 = 7;
function f1() {
    for (let v4 = 0; v4 < 5; v4++) {
        v0 >>>= v4;
    }
}

__native_PrepareFunctionForOptimization(f1);
f1();
f1();
__native_OptimizeFunctionOnNextCall(f1);
f1();

v0 = -1;
f1();
assertUnoptimized(f1);
