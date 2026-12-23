function makeIterable() {
  const iterable = {
    count: 0,
    [Symbol.iterator]() {
      ++this.count;
      return [][Symbol.iterator]();
    }
  };
  return iterable;
}

function construct(B, newTarget, expectedProto) {
  const iterable = makeIterable();
  const o = Reflect.construct(B, [iterable], newTarget);
  assertSame(expectedProto, Object.getPrototypeOf(o));
  assertEquals(1, iterable.count);
  assertThrows(() => Reflect.construct(B, [123], newTarget), TypeError);
}

// Each test defines its own classes, since compiled code is shared between
// closures of the same function literal.
function testAllTiers(B, newTarget, expectedProto) {
  __native_PrepareFunctionForOptimization(B);

  construct(B, newTarget, expectedProto);
  assertTrue(isInterpreted(B));

  __native_CompileBaseline(B);
  construct(B, newTarget, expectedProto);
  assertTrue(isBaseline(B));

  __native_OptimizeMaglevOnNextCall(B);
  construct(B, newTarget, expectedProto);
  assertMaglevved(B);

  __native_OptimizeFunctionOnNextCall(B);
  construct(B, newTarget, expectedProto);
  assertOptimized(B);
}

(function TestProxyNewTarget() {
  class A {}  // Default base ctor.
  class B extends A {
    constructor(args) {
      super(...args);
    }
  }
  const proto = {};
  function F() {}
  F.prototype = proto;
  testAllTiers(B, new Proxy(F, {}), proto);
})();

(function TestBoundFunctionNewTarget() {
  class A {}  // Default base ctor.
  class B extends A {
    constructor(args) {
      super(...args);
    }
  }
  // A bound function has no "prototype" property, so the instance gets
  // %Object.prototype% from the realm.
  testAllTiers(B, function() {}.bind(), Object.prototype);
})();
