(function() {
    function f(x) {
        for (i = 0; i < 1; i++) {
            x.call(this);
        }
    }

    function g() {}

    __native_PrepareFunctionForOptimization(f);
    f(g);
    f(g);
    __native_OptimizeFunctionOnNextCall(f);
    assertThrows(function() { f('whatever') }, TypeError);
})();
