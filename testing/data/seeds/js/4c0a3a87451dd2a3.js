function captureStack() { return new Error().stack.length > 0; }
__native_NeverOptimizeFunction(captureStack);

Object.prototype.method = function(flag) { return captureStack() && flag; };
Object.defineProperty(Object.prototype, 'getter', {
  get() { return captureStack(); },
  configurable: true,
});
const other = {a: 1};

function testMethodReceiver(n) {
  let o = {a: 1};
  let r = 0;
  for (let i = 0; i < n; i++) {
    __native_AssertPeeled();
    if (o.method(true)) r++;
    o = other;
  }
  return r;
}

function testGetterReceiver(n) {
  let o = {a: 1};
  let r = 0;
  for (let i = 0; i < n; i++) {
    __native_AssertPeeled();
    if (o.getter) r++;
    o = other;
  }
  return r;
}

function testNestedReceiver(n) {
  let o = {a: 1};
  let r = 0;
  for (let i = 0; i < n; i++) {
    __native_AssertPeeled();
    if (o.method(o.getter)) r++;
    o = other;
  }
  return r;
}

const getterFn = Object.getOwnPropertyDescriptor(Object.prototype, 'getter').get;
for (const fn of [
  testMethodReceiver,
  testGetterReceiver,
  testNestedReceiver,
]) {
  __native_PrepareFunctionForOptimization(Object.prototype.method);
  __native_PrepareFunctionForOptimization(getterFn);
  __native_PrepareFunctionForOptimization(fn);
  assertEquals(3, fn(3));
  assertEquals(4, fn(4));
  assertEquals(5, fn(5));
  __native_OptimizeFunctionOnNextCall(fn);
  assertEquals(3, fn(3));
  assertEquals(10, fn(10));
}
