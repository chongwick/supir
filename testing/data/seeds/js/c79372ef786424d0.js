var func = function(){}
function foo() {
    let call = func.call;
    call();
}
__native_PrepareFunctionForOptimization(foo);
try {foo();} catch {}
try {foo();} catch {}
__native_OptimizeMaglevOnNextCall(foo);
try {foo();} catch {}
