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

const nonzero = new Vector(0.6); // Map2

// Map1 is now deprecated but Map2 is not a migration target.

__native_OptimizeFunctionOnNextCall(magnitude);
magnitude(nonzero);

// The first doesn't deopt if we pass a new object right away.
assertOptimized(magnitude);
