function f0(a1) {
    function f2(a3) {
        switch (a3 | -6) {
            case 4:
            case 5:
                return 3;
        }
        return a3;
    }
    return f2(-2147483648);
}
__native_PrepareFunctionForOptimization(f0);
f0();
__native_OptimizeFunctionOnNextCall(f0);
f0();
