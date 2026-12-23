function process(results, x) {
  results.push(x);
}
__native_NeverOptimizeFunction(process);

function testForOf(iterable) {
  let results = [];
  for (var i of iterable) {
    process(results, i);
  }
  return results;
}

__native_PrepareFunctionForOptimization(testForOf);
testForOf([1, 2, 3]);

__native_OptimizeMaglevOnNextCall(testForOf);
testForOf([1, 2, 3]);

assertMaglevved(testForOf);

// Now monkey-patch %ArrayIteratorPrototype%.next
let proto = Object.getPrototypeOf([][Symbol.iterator]());
let original_next = proto.next;
let called = false;
proto.next = function() {
  called = true;
  return original_next.call(this);
};

testForOf([1, 2, 3]);

assertTrue(called);
assertNotMaglevved(testForOf);

// Restore
proto.next = original_next;
