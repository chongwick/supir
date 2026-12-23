(function testForEachMapCheck() {
    function f(v,n,o) {
        Object.freeze(o);
    }
    function g() {
        [1,2,3].forEach(f);
    }
    __native_PrepareFunctionForOptimization(g);
    g();
    g();
    __native_OptimizeFunctionOnNextCall(g);
    g();
    __native_PrepareFunctionForOptimization(g);
    __native_OptimizeFunctionOnNextCall(g);
    g();
    assertOptimized(g);
})();


(function testFindMapCheck() {
    function f(v,n,o) {
        Object.freeze(o);
        return false;
    }
    function g() {
        [1,2,3].find(f);
    }
    __native_PrepareFunctionForOptimization(g);
    g();
    g();
    __native_OptimizeFunctionOnNextCall(g);
    g();
    __native_PrepareFunctionForOptimization(g);
    __native_OptimizeFunctionOnNextCall(g);
    g();
    assertOptimized(g);
})();

(function testMapMapCheck() {
    function f(v,n,o) {
        Object.freeze(o);
        return false;
    }
    function g() {
        [1,2,3].map(f);
    }
    __native_PrepareFunctionForOptimization(g);
    g();
    g();
    __native_OptimizeFunctionOnNextCall(g);
    g();
    __native_PrepareFunctionForOptimization(g);
    __native_OptimizeFunctionOnNextCall(g);
    g();
    assertOptimized(g);
})();

(function testFilterMapCheck() {
    function f(v,n,o) {
        Object.freeze(o);
        return true;
    }
    function g() {
        [1,2,3].filter(f);
    }
    __native_PrepareFunctionForOptimization(g);
    g();
    g();
    __native_OptimizeFunctionOnNextCall(g);
    g();
    __native_PrepareFunctionForOptimization(g);
    __native_OptimizeFunctionOnNextCall(g);
    g();
    assertOptimized(g);
})();


/* Test CheckBounds behavior */

(function testForEachCheckBounds() {
    function f(v,n,o) {
        o.length=2;
    }
    function g() {
        [1,2,3].forEach(f);
    }
    __native_PrepareFunctionForOptimization(g);
    g();
    g();
    __native_OptimizeFunctionOnNextCall(g);
    g();
    __native_PrepareFunctionForOptimization(g);
    __native_OptimizeFunctionOnNextCall(g);
    g();
    assertOptimized(g);
})();


(function testFindCheckBounds() {
    function f(v,n,o) {
        o.length=2;
        return false;
    }
    function g() {
        [1,2,3].find(f);
    }
    __native_PrepareFunctionForOptimization(g);
    g();
    g();
    __native_OptimizeFunctionOnNextCall(g);
    g();
    __native_PrepareFunctionForOptimization(g);
    __native_OptimizeFunctionOnNextCall(g);
    g();
    assertOptimized(g);
})();

(function testMapCheckBounds() {
    function f(v,n,o) {
        o.length=2;
        return false;
    }
    function g() {
        [1,2,3].map(f);
    }
    __native_PrepareFunctionForOptimization(g);
    g();
    g();
    __native_OptimizeFunctionOnNextCall(g);
    g();
    __native_PrepareFunctionForOptimization(g);
    __native_OptimizeFunctionOnNextCall(g);
    g();
    assertOptimized(g);
})();

(function testFilterCheckBounds() {
    function f(v,n,o) {
        o.length = 2;
        return true;
    }
    function g() {
        [1,2,3].filter(f);
    }
    __native_PrepareFunctionForOptimization(g);
    g();
    g();
    __native_OptimizeFunctionOnNextCall(g);
    g();
    g();
    __native_PrepareFunctionForOptimization(g);
    __native_OptimizeFunctionOnNextCall(g);
    g();
    g();
    assertOptimized(g);
})();
