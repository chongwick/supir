let o0 = {};
function f1() {
    function f2() {
    }
    function F4( a8) {
        function f10() {
            a8 = f2;
        }
        o0 = a8;
    }
    __native_PrepareFunctionForOptimization(f2);
    __native_PrepareFunctionForOptimization(F4);
    new F4();
}
__native_PrepareFunctionForOptimization(f1);
f1();
f1();
__native_OptimizeFunctionOnNextCall(f1);
f1();
