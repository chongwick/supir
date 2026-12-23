function getNormalGeneratorObject() {
  return (function*(){ yield 42; })();
}

const next = Object.getPrototypeOf(function*(){}).prototype.next;

// 1. Test normal generator (should pass)
function testNormal(g) {
  return next.call(g);
}
__native_PrepareFunctionForOptimization(testNormal);
assertEquals({value: 42, done: false}, testNormal(getNormalGeneratorObject()));
assertEquals({value: 42, done: false}, testNormal(getNormalGeneratorObject()));
__native_OptimizeMaglevOnNextCall(testNormal);
assertEquals({value: 42, done: false}, testNormal(getNormalGeneratorObject()));
assertOptimized(testNormal);

// 2. Test Smi (should throw TypeError)
function testSmi(g) {
  next.call(g);
}
__native_PrepareFunctionForOptimization(testSmi);
testSmi(getNormalGeneratorObject());
testSmi(getNormalGeneratorObject());
__native_OptimizeMaglevOnNextCall(testSmi);
testSmi(getNormalGeneratorObject());
assertThrows(() => testSmi(1), TypeError);
assertUnoptimized(testSmi);

// 3. Test ordinary object (should throw TypeError)
function testReceiver(g) {
  next.call(g);
}
__native_PrepareFunctionForOptimization(testReceiver);
testReceiver(getNormalGeneratorObject());
testReceiver(getNormalGeneratorObject());
__native_OptimizeMaglevOnNextCall(testReceiver);
testReceiver(getNormalGeneratorObject());
assertThrows(() => testReceiver({}), TypeError);
assertUnoptimized(testReceiver);

// 4. Test AsyncGenerator object (should throw TypeError)
function testAsyncGenerator(g) {
  next.call(g);
}
__native_PrepareFunctionForOptimization(testAsyncGenerator);
testAsyncGenerator(getNormalGeneratorObject());
testAsyncGenerator(getNormalGeneratorObject());
__native_OptimizeMaglevOnNextCall(testAsyncGenerator);
testAsyncGenerator(getNormalGeneratorObject());

async function* asyncGen() {}
const asyncGeneneratorObject = asyncGen();
assertThrows(() => testAsyncGenerator(asyncGeneneratorObject), TypeError);
assertUnoptimized(testAsyncGenerator);

// 5. Test AsyncFunction (the function itself, should throw TypeError)
function testAsyncFunction(g) {
  next.call(g);
}
__native_PrepareFunctionForOptimization(testAsyncFunction);
testAsyncFunction(getNormalGeneratorObject());
testAsyncFunction(getNormalGeneratorObject());
__native_OptimizeMaglevOnNextCall(testAsyncFunction);
testAsyncFunction(getNormalGeneratorObject());

const asyncFunc = async function() {};
assertThrows(() => testAsyncFunction(asyncFunc), TypeError);
assertUnoptimized(testAsyncFunction);
