var arr = new Array();
function f0(a) {
  return a < 0 ? + __v_5 : a;
}

function f1(a, b) {
  return f0(a + b & 0xffffffff);
}

function f2( a) {
  var b = 0;
  for (var i = 0; i < 32; ++i) {
    b = f1(b, a << i);
  }
}

function loop() {
  for (var i = 1; i < 10; i++) {
    arr[i] = f1(f2());
  }
}

__native_PrepareFunctionForOptimization(f0);
__native_PrepareFunctionForOptimization(f1);
__native_PrepareFunctionForOptimization(f2);
__native_PrepareFunctionForOptimization(loop);
loop();
loop();
__native_OptimizeFunctionOnNextCall(loop);
loop();
