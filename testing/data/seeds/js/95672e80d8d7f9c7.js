function f(b) {
 if (b == 1) {
   let a = a = 20;
 }
}

f(0);
assertThrows(() => {f(1)}, ReferenceError);

__native_PrepareFunctionForOptimization(f);
f(0);
f(0);
__native_OptimizeFunctionOnNextCall(f);
f(0);
assertOptimized(f);
// Check that hole checks are handled correctly in optimized code.
assertThrows(() => {f(1)}, ReferenceError);
assertOptimized(f);
