function foo() {}
const argCount = 65525;
const args = new Array(argCount);
const bar = Function.prototype.bind.apply(foo, args);
function test() {
    new bar(9, 10);
}

__native_PrepareFunctionForOptimization(test);
try { test(); } catch {}

__native_OptimizeFunctionOnNextCall(test);
try { test(); } catch {}
