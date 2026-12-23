function test_destructuring(){
  function foo(){};
  foo.prototype.key_1 = function () {return "OK"};
  foo.prototype.key_2 = function () {return "OK"};
  const { key_1, key_2 } =  foo.prototype;
  return [key_1(), key_2()];
}

function assert_test_destructuring(result) {
  assertEquals(result.length, 2);
  assertEquals(result[0], "OK");
  assertEquals(result[1], "OK");
}

// prettier-ignore
function run(){
assert_test_destructuring(test_destructuring());
__native_CompileBaseline(test_destructuring);
assert_test_destructuring(test_destructuring());
__native_PrepareFunctionForOptimization(test_destructuring);
assert_test_destructuring(test_destructuring());
assert_test_destructuring(test_destructuring());
}

run();
