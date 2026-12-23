const v0 = [];
function f1(a2) {
    a2[1073741825] = a2;
}
__native_PrepareFunctionForOptimization(f1);
f1(f1);
f1(v0);
__native_OptimizeMaglevOnNextCall(f1);
var ok = false;
try {
 f1();
} catch (e) {
  ok = true;
}
assertTrue(ok);
