function testForOf(arr) {
  let results = [];
  let resultsIx = 0;
  for (var i of arr) {
    results[resultsIx++] = i;
  }
  return results;
}

function wrapper() {
  let proto = Object.create(Array.prototype);
  proto[1] = 'element';
  let arr = [1, , 3];
  Object.setPrototypeOf(arr, proto);
  return testForOf(arr);
}

__native_PrepareFunctionForOptimization(wrapper);
__native_PrepareFunctionForOptimization(testForOf);

wrapper();
wrapper();

__native_OptimizeMaglevOnNextCall(wrapper);
let res = wrapper();
assertMaglevved(wrapper);

assertEquals([1, 'element', 3], res);
