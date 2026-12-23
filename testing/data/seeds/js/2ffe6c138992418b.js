z = {};
t = new Uint8Array(3);
var m = 0;
var x = 10;

function k() {
  ++m;
  if (m % 10 != 9) {
    if (m > 20) // This if is to just force it to deoptimize.
      x = '1';  // this deoptimizes during the second invocation of k.
                // This causes two deopts, one eager at x = 1 and the
                // other lazy at t[2] = z.
     t[2] = z; // since we are assigning to Uint8Array, ToNumber
              // is called which calls this function again.
  }
}

function f1() {
  __native_PrepareFunctionForOptimization(k);
  z.toString = k;
  z.toString();
  z.toString();
  __native_OptimizeFunctionOnNextCall(k);
  z.toString();
}
f1();
