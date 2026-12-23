function getDouble() {
  return 5.5;
}
__native_PrepareFunctionForOptimization(getDouble);

let o = {valueOf: () => { return 3.1; }};

function getObject() {
  return o;
}
__native_PrepareFunctionForOptimization(getObject);

function test(f, optimizedAtEnd = true) {
  __native_PrepareFunctionForOptimization(f);
  f();
  __native_OptimizeMaglevOnNextCall(f);
  f();
  assertEquals(optimizedAtEnd, isMaglevved(f));
}

function testDouble() {
  assertEquals(5.5, Math.max(getDouble(), getDouble()));
}

test(testDouble);

function testObject() {
  assertEquals(3.1, Math.max(getObject(), getObject()));
}

test(testObject, false);
