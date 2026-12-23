let a = [1.1, , 3.3];
function foo(i) {
    if (a[i] === null) {
        return 0;
    } else if(a[i] === undefined) {
        return 1;
    }
    return 2;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(2, foo(0));
assertEquals(1, foo(1));
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(1, foo(1));
