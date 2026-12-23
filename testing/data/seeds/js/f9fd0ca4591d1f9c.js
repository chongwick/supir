const arr = [1.1,,];

function foo(b) {
    let x = arr[1];
    const phi = b ? x : 3.35;
    phi >>> phi;
    const v10 = !phi;
}

__native_PrepareFunctionForOptimization(foo);
foo(false);
__native_OptimizeMaglevOnNextCall(foo);
foo(true);
