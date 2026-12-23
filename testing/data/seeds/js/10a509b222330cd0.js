function foo() {
    const obj = {
        a: class A {
        },
        constructor() {
            super.prop;
        },
    };
    return obj;
}

__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeMaglevOnNextCall(foo);
foo();
