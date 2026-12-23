var d = false;

function bar() {
  if (d) {
    // This shoud access 'o' defined in foo, but its allocation was
    // removed since there was no use.
    throw foo_inlined.arguments[0].x;
  }
}

function foo_inlined() {
  bar();
}

function foo() {
  var o = {x: 1};
  foo_inlined(o);
};

__native_PrepareFunctionForOptimization(foo_inlined);
__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeMaglevOnNextCall(foo);

// This does not crash, but it messes the stack up!
d = true;
try { foo(); } catch (e) {}

// We force some deopt that causes the crash.

function deopt() {}
function crash() {
  deopt(); // Deopt, since no feedback.
};

__native_PrepareFunctionForOptimization(crash);
__native_OptimizeMaglevOnNextCall(crash);


crash(); // Deopt and crash!!
