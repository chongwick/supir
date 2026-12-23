function StrictCompare(x) { return x === Object(x); }

var obj = new Object();
var obj2 = new Object();
obj == obj;  // Populate IC cache with non-strict comparison.

StrictCompare(obj);  // Set IC in StrictCompare from IC cache.

assertFalse(StrictCompare('foo'));  // Use == stub for === operation.
