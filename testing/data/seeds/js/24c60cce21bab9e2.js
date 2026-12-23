function foo() {
    var a = [];
    a[10012] = 1;
    var r = [undefined].concat(a);
    return r[0];
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(undefined, foo());
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(undefined, foo());
