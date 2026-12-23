var global = this;

Array.prototype.f = function() {
  return 0;
};

(function() {
  var called = 0;

  function g(x, y, called) {
    return called + 1;
  }

  function f(deopt, called) {
    return g([].f.call({}), deopt + 1, called);
  }

  __native_PrepareFunctionForOptimization(f);
  called = f(0, called);
  called = f(0, called);
  __native_OptimizeFunctionOnNextCall(f);
  called = f(0, called);
  assertOptimized(f);
  called = f({}, called);
  assertUnoptimized(f);
  assertEquals(4, called);
})();

(function() {
  // The array built-ins are only inlined if the receiver is a
  // HConstant, this seems to require a *unique* global identifier
  // each time.
  global.a1 = [1,2,3,4];
  var obj = {value: 3};

  function f(b) {
    return [].pop.call(a1) + b.value;
  }

  __native_PrepareFunctionForOptimization(f);
  assertEquals(7, f(obj));
  assertEquals(6, f(obj));
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals(5, f(obj));
  assertOptimized(f);
  assertEquals(4, f({d: 0, value: 3}));
  assertUnoptimized(f);
  assertEquals(0, a1.length);
})();


(function() {
  global.a2 = [1,2,3,4];
  var obj = {value: 3};

  function f(b) {
    return [].shift.call(a2) + b.value;
  }

  __native_PrepareFunctionForOptimization(f);
  assertEquals(4, f(obj));
  assertEquals(5, f(obj));
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals(6, f(obj));
  assertOptimized(f);
  assertEquals(7, f({d: 0, value: 3}));
  assertUnoptimized(f);
  assertEquals(0, a2.length);
})();

(function() {
  global.a3 = [1,2,3,4];
  var obj = {value: 3};

  function f(b) {
    return [].push.call(a3, b.value);
  }

  __native_PrepareFunctionForOptimization(f);
  assertEquals(5, f(obj));
  assertEquals(6, f(obj));
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals(7, f(obj));
  assertOptimized(f);
  assertEquals(8, f({d: 0, value: 3}));
  assertUnoptimized(f);
  assertEquals(8, a3.length);
  assertEquals(3, a3[7]);
})();

(function() {
  global.a4 = [1,2,3,4];
  var obj = {value: 3};

  function f(b) {
    return [].indexOf.call(a4, b.value);
  }

  __native_PrepareFunctionForOptimization(f);
  f(obj);
  f(obj);
  __native_OptimizeFunctionOnNextCall(f);
  var index1 = f(obj);
  assertOptimized(f);
  var index2 = f({d: 0, value: 3});
  assertUnoptimized(f);

  assertEquals(2, index1);
  assertEquals(index1, index2);
})();

(function() {
  global.a5 = [1,2,3,4];
  var obj = {value: 3};

  function f(b) {
    return [].lastIndexOf.call(a5, b.value);
  }

  __native_PrepareFunctionForOptimization(f);
  f(obj);
  f(obj);
  __native_OptimizeFunctionOnNextCall(f);
  var index1 = f(obj);
  assertOptimized(f);
  var index2 = f({d: 0, value: 3});
  assertUnoptimized(f);

  assertEquals(2, index1);
  assertEquals(index1, index2);
})();
