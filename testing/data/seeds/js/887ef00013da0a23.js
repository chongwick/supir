function test_spreading(){
  function foo(){};
  foo.prototype.key_1 = function () {return 42};
  foo.prototype.key_2 = function () {return 42};
  const obj = {...foo.prototype};
  let res = [];
  for (const key in obj) {
    res.push(obj[key]());
  }
  return res;
}

function assert_test_spreading(result) {
  assertEquals(result.length, 2);
  assertEquals(result[0], 42);
  assertEquals(result[1], 42);
}

// prettier-ignore
function run(){
assert_test_spreading(test_spreading());
__native_CompileBaseline(test_spreading);
assert_test_spreading(test_spreading());
__native_PrepareFunctionForOptimization(test_spreading);
assert_test_spreading(test_spreading());
assert_test_spreading(test_spreading());
__native_OptimizeMaglevOnNextCall(test_spreading);
assert_test_spreading(test_spreading());
assertOptimized(test_spreading);
assertMaglevved(test_spreading);
assert_test_spreading(test_spreading());
}

run();
