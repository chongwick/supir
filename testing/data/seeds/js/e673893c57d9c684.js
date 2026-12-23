function foo(a) {
    const o = {};
    Object.defineProperty(o, "x", { set: Math.ceil });
    o.x = a; // Creates a Math.ceil builtin continuation.
}

__native_PrepareFunctionForOptimization(foo);
foo({});
foo({});
__native_OptimizeMaglevOnNextCall(foo);
foo({});
