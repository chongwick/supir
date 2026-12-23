function test_array_at(arr) {
  return [
    arr.at(0),   // valid
    arr.at(1),   // valid
    arr.at(-1),  // valid
    arr.at(-2),  // valid
    arr.at(10),  // out-of-bounds
    arr.at(-10), // out-of-bounds
  ];
}

const arr = [10, 20, 30, 40];

__native_PrepareFunctionForOptimization(test_array_at);
let result = test_array_at(arr);
assertEquals([10, 20, 40, 30, undefined, undefined], result);

test_array_at(arr);
test_array_at(arr);

__native_OptimizeFunctionOnNextCall(test_array_at);
result = test_array_at(arr);
assertEquals([10, 20, 40, 30, undefined, undefined], result);
assertOptimized(test_array_at);
