let x = 0;    // Initial value. It doesn't matter...
x = -12.65;   // Transition to kMutableHeapNumber.

function write(a) {
  x = a;
}

// Get context slot mutable number reference if leaked.
let y = x;

// Update mutable heap number.
__native_PrepareFunctionForOptimization(write);
write(2.2);
write(-7.8);
__native_OptimizeFunctionOnNextCall(write);
write(2.2);

assertEquals(x, 2.2);
assertEquals(y, -12.65);
