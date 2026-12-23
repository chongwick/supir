class Vector {
  constructor(x) {
    this.x = x;
  }
}

function magnitude(v) {
  return v.x;
}
__native_PrepareFunctionForOptimization(magnitude);

const oldObject = new Vector(0);  // Map1
const anotherOldObject = new Vector(0); // Map1

const newObject = new Vector(0.6); // Map2

// Make Map2 a migration target.
oldObject.x = 0.3;

// Make `magnitude` polymorphic with Map2 (a migration target) and an unrelated
// map.
magnitude(newObject);
const unrelated = {a: 0, b: 0, c: 0, x: 0};
magnitude(unrelated);

__native_OptimizeFunctionOnNextCall(magnitude);
magnitude(newObject);

assertOptimized(magnitude);

// It should now migrate old objects.
magnitude(anotherOldObject);

// TODO(turbofan): Fix https://issues.chromium.org/u/1/issues/383318227
// assertOptimized(magnitude);
