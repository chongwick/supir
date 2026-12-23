let val1 = 0;
let val2 = 0;

function read1() {
  return val1;
}

function read2() {
  return val2;
}

__native_PrepareFunctionForOptimization(read1);
__native_PrepareFunctionForOptimization(read2);
read1();
read2();

__native_OptimizeFunctionOnNextCall(read1);
__native_OptimizeFunctionOnNextCall(read2);

assertEquals(0, read1());
assertOptimized(read1);

assertEquals(0, read2());
assertOptimized(read2);

function write1(value) {
  // The representation of the value we're writing is kTagged
  val1 = value;
}

__native_PrepareFunctionForOptimization(write1);
write1(0);
__native_OptimizeMaglevOnNextCall(write1);
assertOptimized(read1);

// This deopts `write1`, then invalidates the constness which deopts `read1`.
write1(10);

assertUnoptimized(write1);
assertUnoptimized(read1);
assertEquals(10, read1());

function write2(value) {
  // The representation of the value we're writing is kInt32.
  val2 = value + 1;
}

__native_PrepareFunctionForOptimization(write2);
write2(-1);
__native_OptimizeMaglevOnNextCall(write2);
assertOptimized(read2);

// This deopts `write2`, then invalidates the constness which deopts `read2`.
write2(10);

assertUnoptimized(write2);
assertUnoptimized(read2);
assertEquals(11, read2());
