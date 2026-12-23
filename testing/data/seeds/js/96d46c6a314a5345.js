(function() {
function foo() {
  var a = foo.bind(this);
  __native_DeoptimizeNow();
  if (!a) return a;
  return 0;
};
__native_PrepareFunctionForOptimization(foo);
assertEquals(0, foo());
assertEquals(0, foo());
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(0, foo());
})();

(function() {
"use strict";

function foo() {
  var a = foo.bind(this);
  __native_DeoptimizeNow();
  if (!a) return a;
  return 0;
};
__native_PrepareFunctionForOptimization(foo);
assertEquals(0, foo());
assertEquals(0, foo());
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(0, foo());
})();

(function() {
function foo() {
  var a = foo.bind(this);
  __native_DeoptimizeNow();
  if (!a) return a;
  return 0;
};
__native_PrepareFunctionForOptimization(foo);
foo.prototype = {
  custom: 'prototype'
};

assertEquals(0, foo());
assertEquals(0, foo());
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(0, foo());
})();

(function() {
"use strict";

function foo() {
  var a = foo.bind(this);
  __native_DeoptimizeNow();
  if (!a) return a;
  return 0;
};
__native_PrepareFunctionForOptimization(foo);
foo.prototype = {
  custom: 'prototype'
};

assertEquals(0, foo());
assertEquals(0, foo());
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(0, foo());
})();
