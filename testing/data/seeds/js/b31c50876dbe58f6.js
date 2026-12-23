let result;

class Z {
  constructor() {
    result = arguments[1];
  }
}

// Arguments creation is elided, we forward varargs.
(function() {
    class Q extends Z {
    constructor(){
        super(...arguments);
        arguments
    }
    }

    __native_PrepareFunctionForOptimization(Q);
    __native_PrepareFunctionForOptimization(Z);
    result = 0;
    new Q(1, 2, 3);
    assertEquals(2, result);

    __native_OptimizeFunctionOnNextCall(Q);
    result = 0;
    new Q(1, 2, 3);
    assertEquals(2, result);
})();

// Update arguments beforehanded (no forward varargs)
(function() {
    class Q extends Z {
    constructor(){
        arguments[1] = 42;
        super(...arguments);
        arguments
    }
    }

    __native_PrepareFunctionForOptimization(Q);
    __native_PrepareFunctionForOptimization(Z);
    result = 0;
    new Q(1, 2, 3);
    assertEquals(42, result);

    __native_OptimizeFunctionOnNextCall(Q);
    result = 0;
    new Q(1, 2, 3);
    assertEquals(42, result);
})();

// Update arguments afterwards (forward varargs is allowed)
(function() {
    class Q extends Z {
    constructor(){
        super(...arguments);
        arguments[1] = 42;
    }
    }

    __native_PrepareFunctionForOptimization(Q);
    __native_PrepareFunctionForOptimization(Z);
    result = 0;
    new Q(1, 2, 3);
    assertEquals(2, result);

    __native_OptimizeFunctionOnNextCall(Q);
    result = 0;
    new Q(1, 2, 3);
    assertEquals(2, result);
})();
