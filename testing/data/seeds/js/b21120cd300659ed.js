function test_interleaved_statements() {
  function F() {}
  var x = 0;
  F.prototype.a = 1;
  x = 1; // Interruption, sequence break
  F.prototype.b = 2;
  return { F, x };
}

function assert_test_interleaved_statements(res) {
  const F = res.F;
  assertEquals(1, F.prototype.a);
  assertEquals(2, F.prototype.b);
  assertEquals(1, res.x);
}

// prettier-ignore
function run(){
assert_test_interleaved_statements(test_interleaved_statements());
__native_CompileBaseline(test_interleaved_statements);
assert_test_interleaved_statements(test_interleaved_statements());
__native_PrepareFunctionForOptimization(test_interleaved_statements);
assert_test_interleaved_statements(test_interleaved_statements());
assert_test_interleaved_statements(test_interleaved_statements());
__native_OptimizeMaglevOnNextCall(test_interleaved_statements);
assert_test_interleaved_statements(test_interleaved_statements());
assertOptimized(test_interleaved_statements);
assertMaglevved(test_interleaved_statements);
assert_test_interleaved_statements(test_interleaved_statements());
__native_OptimizeFunctionOnNextCall(test_interleaved_statements);
assert_test_interleaved_statements(test_interleaved_statements());
assertOptimized(test_interleaved_statements);
assert_test_interleaved_statements(test_interleaved_statements());
}

run();
