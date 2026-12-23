"use strict";

// Function is defined on the prototype chain.
var holder = {
  f: function() {
    return 42;
  }
};
var receiver = {};
receiver.__proto__ = {};
receiver.__proto__.__proto__ = holder;

// Inline two levels.
function h(o) {
  return o.f.apply(this, arguments);
}
function g(o) {
  return h(o);
}

// Collect type information for apply call.
;
__native_PrepareFunctionForOptimization(g);
assertEquals(42, g(receiver));
assertEquals(42, g(receiver));

// Sneakily remove the function from the prototype chain.
// The receiver map does not change.
receiver.__proto__.__proto__ = {};

// Lookup of o.f during graph creation fails.
__native_OptimizeFunctionOnNextCall(g);

assertThrows(function() {
  g(receiver);
});

// Put function back.
receiver.__proto__.__proto__ = holder;
assertEquals(42, g(receiver));
