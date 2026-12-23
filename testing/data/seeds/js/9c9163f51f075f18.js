function* opt_me(flag, a1) {
    if(flag)
        __native_OptimizeOsr();
    for (let j = 0; j < 1; j++) {
    }
    for (let k = 0; k < 1; k++) {
        const tmp = a1 || 1;
        use = tmp % 4;
        yield 1;
    }
}
__native_PrepareFunctionForOptimization(opt_me);
opt_me().next();
opt_me( 123).next();
