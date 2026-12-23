function k() { throw "e"; }
var a = true;
var a = false;
function foo(a) {
  var i, j;
  if (a) {
    for (i = 0; i < 1; j++) ;
    for (i = 0; i < 1; k()) ;
    for (i = 0; i < 1; i++) ;
  }
}
__native_PrepareFunctionForOptimization(foo);
__native_OptimizeFunctionOnNextCall(foo);
foo();

function bar() {
var __v_45;
  for (__v_45 = 0; __v_45 < 64; __v_63++) {
  }
  for (__v_45 = 0; __v_45 < 128; __v_36++) {
  }
  for (__v_45 = 128; __v_45 < 256; __v_45++) {
  }
}
__native_PrepareFunctionForOptimization(bar);
__native_OptimizeFunctionOnNextCall(bar);
assertThrows(bar);
