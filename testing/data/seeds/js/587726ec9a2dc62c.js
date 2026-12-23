const global = this;
global.gaga = function gaga() { return true; };

function bar(obj) { return obj.gaga(); }
function foo(obj) { obj.gaga; __native_TurbofanStaticAssert(bar(obj)); }

__native_PrepareFunctionForOptimization(foo);
__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(global.gaga);

bar({gaga() {}});
foo(global);
__native_OptimizeFunctionOnNextCall(foo);
foo(global);
