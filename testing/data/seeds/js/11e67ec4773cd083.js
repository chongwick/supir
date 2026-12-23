function f(v) {
  return v.b;
}
var v = { a: 10, b: 10.23 };
__native_PrepareFunctionForOptimization(f);
f(v);
__native_OptimizeFunctionOnNextCall(f);
f(v);
assertOptimized(f);
v.b = {x: 20};
// Must deoptimize because of field-rep changes for field 'b'
assertUnoptimized(f);
assertEquals(f(v).x, 20);

function f0(v) {
  return v.b;
}
var v0 = { b: 10.23 };
__native_PrepareFunctionForOptimization(f0);
f0(v0);
// Transition the field to an Smi field.
v0.b = {};
v0.b = 0;
__native_OptimizeFunctionOnNextCall(f0);
f0(v0);
assertEquals(f0(v0), 0);
