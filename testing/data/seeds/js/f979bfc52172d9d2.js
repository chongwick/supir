const arr = [11, 22, 33];

function my_array() {
  return arr;
}

function inner() {
  for (let i = 0; i < 5; i++);
  return Array.isArray;
}

function my_call(f, arg) {
  return f(arg)
}

function foo() {
  return my_call(inner(), my_array());
}

__native_PrepareFunctionForOptimization(my_array);
__native_PrepareFunctionForOptimization(inner);
__native_PrepareFunctionForOptimization(my_call);
__native_PrepareFunctionForOptimization(foo);
foo();
foo();

my_call(() => {}, {});

__native_OptimizeFunctionOnNextCall(foo);
foo();
assertOptimized(foo);

// Inlining makeArray exposes the array allocation to an existing ObjectIsArray.
function makeArray(obj) {
  return [obj.value++];
}

function isArrayAfterInlining(obj) {
  const result = Array.isArray(makeArray(obj));
  __native_TurbofanStaticAssert(result);
  return result;
}

const obj = {value: 0};
__native_PrepareFunctionForOptimization(makeArray);
__native_PrepareFunctionForOptimization(isArrayAfterInlining);
assertTrue(isArrayAfterInlining(obj));
__native_OptimizeFunctionOnNextCall(isArrayAfterInlining);
assertTrue(isArrayAfterInlining(obj));
assertOptimized(isArrayAfterInlining);
assertEquals(2, obj.value);

// The string's type is enough to fold the check. The object needs a known map.
function makeString(value) {
  return "prefix" + value;
}

function makeObject() {
  return {};
}

function isEitherArrayAfterInlining(value) {
  const stringIsArray = Array.isArray(makeString(value));
  const objectIsArray = Array.isArray(makeObject());
  __native_TurbofanStaticAssert(stringIsArray === false);
  __native_TurbofanStaticAssert(objectIsArray === false);
  return stringIsArray || objectIsArray;
}

__native_PrepareFunctionForOptimization(makeString);
__native_PrepareFunctionForOptimization(makeObject);
__native_PrepareFunctionForOptimization(isEitherArrayAfterInlining);
assertFalse(isEitherArrayAfterInlining("a"));
__native_OptimizeFunctionOnNextCall(isEitherArrayAfterInlining);
assertFalse(isEitherArrayAfterInlining("b"));
assertOptimized(isEitherArrayAfterInlining);

// Folding a constant object must not depend on its map staying stable.
const constantObject = {initial: 1};

function getConstantObject() {
  return constantObject;
}

function isArrayConstantAfterInlining() {
  const result = Array.isArray(getConstantObject());
  __native_TurbofanStaticAssert(result === false);
  return result;
}

__native_PrepareFunctionForOptimization(getConstantObject);
__native_PrepareFunctionForOptimization(isArrayConstantAfterInlining);
assertFalse(isArrayConstantAfterInlining());
__native_OptimizeFunctionOnNextCall(isArrayConstantAfterInlining);
assertFalse(isArrayConstantAfterInlining());
assertOptimized(isArrayConstantAfterInlining);
constantObject.extra = 2;
assertFalse(isArrayConstantAfterInlining());
assertOptimized(isArrayConstantAfterInlining);

// A proxy can wrap an array, so keep ObjectIsArray after inlining.
const arrayProxy = new Proxy([], {});

function makeProxy() {
  return arrayProxy;
}

function isArrayProxyAfterInlining() {
  return Array.isArray(makeProxy());
}

__native_PrepareFunctionForOptimization(makeProxy);
__native_PrepareFunctionForOptimization(isArrayProxyAfterInlining);
assertTrue(isArrayProxyAfterInlining());
__native_OptimizeFunctionOnNextCall(isArrayProxyAfterInlining);
assertTrue(isArrayProxyAfterInlining());
assertOptimized(isArrayProxyAfterInlining);

// Array.isArray must throw for a revoked proxy even if it is callable.
const {proxy: callableProxy, revoke: revokeCallableProxy} =
    Proxy.revocable(() => {}, {});

function makeCallableProxy() {
  return callableProxy;
}

function isArrayCallableProxyAfterInlining() {
  return Array.isArray(makeCallableProxy());
}

__native_PrepareFunctionForOptimization(makeCallableProxy);
__native_PrepareFunctionForOptimization(isArrayCallableProxyAfterInlining);
assertFalse(isArrayCallableProxyAfterInlining());
__native_OptimizeFunctionOnNextCall(isArrayCallableProxyAfterInlining);
assertFalse(isArrayCallableProxyAfterInlining());
assertOptimized(isArrayCallableProxyAfterInlining);
revokeCallableProxy();
assertThrows(isArrayCallableProxyAfterInlining, TypeError);

function addProperty(x, _a) {
  x.b = 2;
}
__native_NeverOptimizeFunction(addProperty);

function identity(x) {
  return x;
}

function isArrayStaleMapAfterInlining(x) {
  // Reading x.a establishes a map that the call then makes stale.
  addProperty(x, x.a);
  const result = Array.isArray(identity(x));
  __native_TurbofanStaticAssert(result === false);
  return result;
}

__native_PrepareFunctionForOptimization(identity);
__native_PrepareFunctionForOptimization(isArrayStaleMapAfterInlining);
assertFalse(isArrayStaleMapAfterInlining({a: 1}));
__native_OptimizeFunctionOnNextCall(isArrayStaleMapAfterInlining);
assertFalse(isArrayStaleMapAfterInlining({a: 1}));
assertOptimized(isArrayStaleMapAfterInlining);
