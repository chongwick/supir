var a = new Float64Array(4);
a[2] *= -1;
a[3] *= -1;
assertEquals(0, a[0]);
assertEquals(0, a[1]);
assertEquals(-0, a[2]);
assertEquals(-0, a[3]);

function f1() {
  var z = a[0];
  // Same register.
  assertEquals(0, Math.min(z, z));
};
__native_PrepareFunctionForOptimization(f1);
function f2() {
  // Different registers.
  assertEquals(0, Math.min(a[0], a[1]));
};
__native_PrepareFunctionForOptimization(f2);
function f3() {
  // Zero and minus zero.
  assertEquals(-0, Math.min(a[1], a[2]));
};
__native_PrepareFunctionForOptimization(f3);
function f4() {
  // Zero and minus zero, reversed order.
  assertEquals(-0, Math.min(a[2], a[1]));
};
__native_PrepareFunctionForOptimization(f4);
function f5() {
  // Minus zero, same register.
  var m_z = a[2];
  assertEquals(-0, Math.min(m_z, m_z));
};
__native_PrepareFunctionForOptimization(f5);
function f6() {
  // Minus zero, different registers.
  assertEquals(-0, Math.min(a[2], a[3]));
};
__native_PrepareFunctionForOptimization(f6);
for (var i = 0; i < 3; i++) {
  f1();
  f2();
  f3();
  f4();
  f5();
  f6();
}
__native_OptimizeFunctionOnNextCall(f1);
__native_OptimizeFunctionOnNextCall(f2);
__native_OptimizeFunctionOnNextCall(f3);
__native_OptimizeFunctionOnNextCall(f4);
__native_OptimizeFunctionOnNextCall(f5);
__native_OptimizeFunctionOnNextCall(f6);
f1();
f2();
f3();
f4();
f5();
f6();
