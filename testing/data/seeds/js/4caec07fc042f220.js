(function ObjectConstructorWithKnownFunction() {
  "use strict";
  class A {
    bar() { return this; }
  };
  function foo(a) {
    return Object(a.bar)();
  }
  __native_PrepareFunctionForOptimization(foo);
  assertEquals(undefined, foo(new A));
  assertEquals(undefined, foo(new A));
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(undefined, foo(new A));
})();

(function ObjectConstructorWithString() {
  "use strict";
  function foo() {
    return Object("a");
  }
  __native_PrepareFunctionForOptimization(foo);
  assertEquals('object', typeof foo());
  assertEquals('object', typeof foo());
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals('object', typeof foo());
})();

// Object constructor subclassing via Class Factories, see
// https://twitter.com/FremyCompany/status/905977048006402048
// for the hint.
(function ObjectConstructorSubClassing() {
  "use strict";
  const Factory = Base => class A extends Base {};
  const A = Factory(Object);
  function foo() {
    return new A(1, 2, 3);
  }
  __native_PrepareFunctionForOptimization(foo);
  assertInstanceof(foo(), A);
  assertInstanceof(foo(), Object);
  assertInstanceof(foo(), A);
  assertInstanceof(foo(), Object);
  __native_OptimizeFunctionOnNextCall(foo);
  assertInstanceof(foo(), A);
  assertInstanceof(foo(), Object);
})();
