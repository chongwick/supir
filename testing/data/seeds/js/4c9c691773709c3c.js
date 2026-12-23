var a = [1.5, , 1.7];
var o = {a: 1.8};

function f1(o, a, i) {
  o.a = a[i];
};
__native_PrepareFunctionForOptimization(f1);
f1(o, a, 0);
f1(o, a, 0);
assertEquals(1.5, o.a);
__native_OptimizeFunctionOnNextCall(f1);
f1(o, a, 1);
assertEquals(undefined, o.a);

// Copy a hole from HOLEY_SMI to smi field.
var a = [1, , 3];
var o = {ab: 5};

function f2(o, a, i) {
  o.ab = a[i];
};
__native_PrepareFunctionForOptimization(f2);
f2(o, a, 0);
f2(o, a, 0);
__native_OptimizeFunctionOnNextCall(f2);
f2(o, a, 1);
assertEquals(undefined, o.ab);
