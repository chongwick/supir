class Vector {
  constructor(x) {
    this.x = x;
  }
}

function magnitude(v) {
  return v.x;
}

const zero = new Vector(0);  // Map1
const anotherOldObject = new Vector(0); // Map1

__native_PrepareFunctionForOptimization(magnitude);
magnitude(zero);

// Make the feedback polymorphic with an unrelated map.
const unrelated = {a: 0, b: 0, c: 0, x: 0};
magnitude(unrelated);

const nonzero = new Vector(0.6); // Map2

// Map1 is now deprecated but Map2 is not a migration target.

__native_OptimizeFunctionOnNextCall(magnitude);
magnitude(zero);

// The first call immediately deopts
assertUnoptimized(magnitude);

// But we learn and don't deopt any more.
__native_OptimizeFunctionOnNextCall(magnitude);
magnitude(zero);
assertOptimized(magnitude);

// Also passing other old objects won't deopt.
magnitude(anotherOldObject);

// This fails because of https://issues.chromium.org/issues/383322578 .
// assertOptimized(magnitude);
