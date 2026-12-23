let v0 = [10,9,-1791955665,10000,-4294967297,-4294967295,-40480,-1608];
function f1() {
    try {
        v0.slice();
        v0++;
    } catch(e4) {
    }
    return v0;
}
__native_PrepareFunctionForOptimization(f1);
f1();
f1();
__native_OptimizeFunctionOnNextCall(f1);
f1();
