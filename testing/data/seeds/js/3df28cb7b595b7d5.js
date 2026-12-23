globalThis.retPrimitive = () => 0;
const callablePrimitive = __native_GetCallable("retPrimitive");

globalThis.retObject = () => ({ x: 42 });
const callableObject = __native_GetCallable("retObject");

class A {}
class B {}

function testForIn(ctor) {
  for (let k in new ctor()) {}
}

__native_PrepareFunctionForOptimization(testForIn);
testForIn(A);
testForIn(B);
__native_OptimizeFunctionOnNextCall(testForIn);
assertThrows(() => testForIn(callablePrimitive), TypeError);
testForIn(callableObject);

class Base {
  constructor(ctor) {
    return new ctor();
  }
}

function testConstruct(ctor) {
  return new Base(ctor);
}

__native_PrepareFunctionForOptimization(Base);
__native_PrepareFunctionForOptimization(testConstruct);
assertEquals("object", typeof testConstruct(A));
assertEquals("object", typeof testConstruct(B));
__native_OptimizeFunctionOnNextCall(testConstruct);
assertThrows(() => testConstruct(callablePrimitive), TypeError);
assertEquals(42, testConstruct(callableObject).x);
