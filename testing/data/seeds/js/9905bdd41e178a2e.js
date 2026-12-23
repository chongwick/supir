function clear_all_ics() {
  __native_NotifyContextDisposed();
  gc();
  gc();
  gc();
}


// Test: verify that a monomorphic call retains the structural knowledge
// of a global call, correctly throwing either ReferenceError or
// TypeError on undefined depending on how the call is made.
(function() {
  foo = function(arg) { return arg + 1; }

  function f() { foo(1); }

  // Drive to monomorphic
  __native_PrepareFunctionForOptimization(f);
  f(); f(); f();

  delete foo;
  assertThrows(function() { f(); }, ReferenceError);
  foo = function(arg) { return arg * 2; }
  assertDoesNotThrow(function() { f(); });
  f(); f(); f();
  delete foo;
  assertThrows(function() { f(); }, ReferenceError);
  clear_all_ics();
  foo = function(arg) { return arg * 3; }
  f();
  __native_OptimizeFunctionOnNextCall(f);
  f();
  delete foo;
  assertThrows(function() { f(); }, ReferenceError);

  foo = function(arg) { return arg * 3; }
  function g() { this.foo(1); }
  __native_PrepareFunctionForOptimization(g);
  g(); g(); g();
  delete foo;
  assertThrows(function() { g(); }, TypeError);
  foo = function(arg) { return arg * 3; }
  g();
  __native_OptimizeFunctionOnNextCall(g);
  g();
  delete foo;
  assertThrows(function() { g(); }, TypeError);
})();


// Test: verify that a load with IC does the right thing.
(function() {
  var foo = function() { return a; };
  __native_PrepareFunctionForOptimization(foo);
  a = 3;
  foo(); foo(); foo();
  delete a;
  assertThrows(function() { foo(); }, ReferenceError);
  a = "hi";
  foo();
  clear_all_ics();
  foo();
  __native_OptimizeFunctionOnNextCall(foo);
  foo();
  delete a;
  assertThrows(function() { foo(); }, ReferenceError);
  foo = function() { return this.a; }
  assertDoesNotThrow(function() { foo(); });
})();


// Test: verify that a store with IC does the right thing.
// If store is contextual and strict mode is set, throw a ReferenceError
// if the variable isn't found.
(function() {
  var foo = function() { a = 3; }
  var bar = function() { "use strict"; a = 3; };
  __native_PrepareFunctionForOptimization(bar);
  foo(); foo(); foo();
  delete a;
  assertThrows(function() { bar(); }, ReferenceError);
  a = 6;
  foo(); foo(); foo();
  bar(); bar();
  clear_all_ics();
  bar();
  __native_OptimizeFunctionOnNextCall(bar);
  bar();
  delete a;
  assertThrows(function() { bar(); }, ReferenceError);
})();
