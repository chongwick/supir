const global = this;
global.gaga = function gaga() { return true; };

function bar(obj) { return obj.gaga(); };
function foo() { return __native_TurbofanStaticAssert(bar(global)); }

__native_PrepareFunctionForOptimization(foo);
__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(global.gaga);

bar({gaga() {}});
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
