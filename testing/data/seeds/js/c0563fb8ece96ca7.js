function f(x) {
  return x[2];
}

let buff = new ArrayBuffer(1024);
let arr = new Int32Array(buff);
arr[2] = 42;

__native_PrepareFunctionForOptimization(f);
assertEquals(42, f(arr));

__native_OptimizeMaglevOnNextCall(f);
assertEquals(42, f(arr));

assertMaglevved(f);
// Detaching {buff} will cause {f} to deoptimize thanks to the protector.
buff.transfer();
assertUnoptimized(f);

assertEquals(undefined, f(arr));

let buff2 = new ArrayBuffer(1024);
let arr2 = new Int32Array(buff2);
arr2[2] = 42;

// Re-optimizing {f} (which a fresh feedback), now that the protector for
// detached array buffer doesn't hold anymore.
__native_DeoptimizeFunction(f);
__native_ClearFunctionFeedback(f);
__native_PrepareFunctionForOptimization(f);
assertEquals(42, f(arr2));
__native_OptimizeMaglevOnNextCall(f);
assertEquals(42, f(arr2));
assertMaglevved(f);

// The protector doesn't hold anymore, so detaching buff2 shouldn't deopt {f}.
buff2.transfer();
assertMaglevved(f);

// The runtime check will call a deopt since {buff2} has been detached.
assertEquals(undefined, f(arr2));
assertUnoptimized(f);
