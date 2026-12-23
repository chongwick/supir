const f = async (...args) => {
    const x = typeof args;
    x.concat(f);
    const y = args.reduce(f, args);
    y[y];
};
__native_PrepareFunctionForOptimization(f);
f();
__native_OptimizeFunctionOnNextCall(f);
f();
