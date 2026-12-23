function foo(arg) {
    [0, 0].map(()=>{
        let tmp = arg;
        arg = 1.1;
        return tmp
    })
}

__native_PrepareFunctionForOptimization(foo);
foo(0);
foo(0);
__native_OptimizeFunctionOnNextCall(foo);
foo([]);
