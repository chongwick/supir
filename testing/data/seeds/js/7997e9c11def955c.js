var p = Promise.resolve();
var then = p.then = () => {};

function spread() { return { ...p }; }

__native_PrepareFunctionForOptimization(spread);
assertEquals({ then }, spread());
assertEquals({ then }, spread());
assertEquals({ then }, spread());
__native_OptimizeFunctionOnNextCall(spread);
assertEquals({ then }, spread());
