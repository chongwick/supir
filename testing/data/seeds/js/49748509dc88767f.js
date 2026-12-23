function a() {
  this.x = 1;
}
var aa = new a();
__native_DebugPrint(aa);

function b() {
  this.z = 23;
  this.x = 2;
}
var bb = new b();
__native_DebugPrint(bb);

function f(o) {
  return o.x;
};
__native_PrepareFunctionForOptimization(f);
assertSame(1, f(aa));
assertSame(1, f(aa));
assertSame(2, f(bb));
assertSame(2, f(bb));
__native_OptimizeFunctionOnNextCall(f);
assertSame(1, f(aa));
assertSame(2, f(bb));
