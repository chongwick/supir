const v = Iterator.concat();
let count = 0;
function f() { if (count++ == 0) f(); v; }

f();
__native_OptimizeFunctionOnNextCall(f);
f();
