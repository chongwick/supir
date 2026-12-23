const re = /a/;
function f(re, s) { return re.exec(s); }
__native_PrepareFunctionForOptimization(f);
f(re, "ba");
f(re, "zz");
__native_OptimizeFunctionOnNextCall(f);
f(re, "ba");
assertOptimized(f);

Object.defineProperty(RegExp.prototype, "global", { get() { return true; } });
re.lastIndex = 1;
assertEquals(1, f(re, "ba").index);
assertEquals(1, re.lastIndex);
assertNull(f(re, "zz"));
assertEquals(1, re.lastIndex);
