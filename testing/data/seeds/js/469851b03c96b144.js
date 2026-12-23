function f0() {
  return 'aaaaaaaaaaaaaa';
}
function f1() {
  return 'bbbbbbbbbbbbbb';
}
function f2() {
  return f0() + f1();
}
function f3(arg) {
  return arg + f2();
}
__native_PrepareFunctionForOptimization(f3);
f3("");
f3("");
__native_OptimizeFunctionOnNextCall(f3);
var foo = f3("");
foo.replace(/[\u1234]/g, "");
foo.replace(/[\u1234]/g, "");
