const v3 = [0,"symbol"];
const v5 = 0 - 1;
const v6 = Object.preventExtensions(v3);
let v9 = 0;
function f1() {
  v6[119090556] = v5;
}
__native_PrepareFunctionForOptimization(f1);
f1();
__native_OptimizeFunctionOnNextCall(f1);
f1();
assertOptimized(f1);
assertEquals(v6.length, 2);
