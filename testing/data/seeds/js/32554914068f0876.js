class C extends Array { }

function foo(a) {
    a[0];
    return a;
}

__native_PrepareFunctionForOptimization(foo);
foo([,]);
foo(new C);

__native_OptimizeFunctionOnNextCall(foo);
foo([,]);
