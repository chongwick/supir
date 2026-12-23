function TestInlinedConstructor(constructor, closure) {
  var result;
  var counter = { value:0 };
  var noDeopt = { deopt:0 };
  var forceDeopt = { /*empty*/ };

  __native_PrepareFunctionForOptimization(closure);
  result = closure(constructor, 11, noDeopt, counter);
  assertEquals(11, result);
  assertEquals(1, counter.value);

  result = closure(constructor, 23, noDeopt, counter);
  assertEquals(23, result);
  assertEquals(2, counter.value);

  __native_OptimizeFunctionOnNextCall(closure);
  result = closure(constructor, 42, noDeopt, counter);
  assertEquals(42, result);
  assertEquals(3, counter.value);

  result = closure(constructor, 127, forceDeopt, counter);
  assertEquals(127, result)
  assertEquals(4, counter.value);

  __native_DeoptimizeFunction(closure);
  __native_ClearFunctionFeedback(closure);
  __native_ClearFunctionFeedback(constructor);
}

function value_context(constructor, val, deopt, counter) {
  var obj = new constructor(val, deopt, counter);
  return obj.x;
}

function test_context(constructor, val, deopt, counter) {
  if (!new constructor(val, deopt, counter)) {
    assertUnreachable("should not happen");
  }
  return val;
}

function effect_context(constructor, val, deopt, counter) {
  new constructor(val, deopt, counter);
  return val;
}

function TestInAllContexts(constructor) {
  TestInlinedConstructor(constructor, value_context);
  TestInlinedConstructor(constructor, test_context);
  TestInlinedConstructor(constructor, effect_context);
}


// Test constructor returning nothing in all contexts.
function c1(val, deopt, counter) {
  deopt.deopt;
  this.x = val;
  counter.value++;
}
TestInAllContexts(c1);


// Test constructor returning an object in all contexts.
function c2(val, deopt, counter) {
  var obj = {};
  deopt.deopt;
  obj.x = val;
  counter.value++;
  return obj;
}
TestInAllContexts(c2);


// Test constructor returning a primitive value in all contexts.
function c3(val, deopt, counter) {
  deopt.deopt;
  this.x = val;
  counter.value++;
  return "not an object";
}
TestInAllContexts(c3);


// Test constructor called with too many arguments.
function c_too_many(a, b) {
  this.x = a + b;
}
function f_too_many(a, b, c) {
  var obj = new c_too_many(a, b, c);
  return obj.x;
}
__native_PrepareFunctionForOptimization(f_too_many);
assertEquals(23, f_too_many(11, 12, 1));
assertEquals(42, f_too_many(23, 19, 1));
__native_OptimizeFunctionOnNextCall(f_too_many);
assertEquals(43, f_too_many(1, 42, 1));
assertEquals("foobar", f_too_many("foo", "bar", "baz"))


// Test constructor called with too few arguments.
function c_too_few(a, b) {
  assertSame(undefined, b);
  this.x = a + 1;
}
function f_too_few(a) {
  var obj = new c_too_few(a);
  return obj.x;
}
__native_PrepareFunctionForOptimization(f_too_few);
assertEquals(12, f_too_few(11));
assertEquals(24, f_too_few(23));
__native_OptimizeFunctionOnNextCall(f_too_few);
assertEquals(2, f_too_few(1));
assertEquals("foo1", f_too_few("foo"))


// Test constructor that cannot be inlined.
function c_unsupported_syntax(val, deopt, counter) {
  try {
    deopt.deopt;
    this.x = val;
    counter.value++;
  } catch(e) {
    throw new Error();
  }
}
TestInAllContexts(c_unsupported_syntax);


// Regression test: Inlined constructors called as functions do not get their
// implicit receiver object set to undefined, even in strict mode.
function c_strict(val, deopt, counter) {
  "use strict";
  deopt.deopt;
  this.x = val;
  counter.value++;
}
TestInAllContexts(c_strict);
