class A {}
__native_PrepareFunctionForOptimization(A);

class B extends A {
  constructor(v) {
    try {
      if (v) {
        super();
      }
      this;
    } catch (e) {
      super();
    }
  }
}

// Warming up B's constructor so that there is feedback for the `super()` call.
__native_PrepareFunctionForOptimization(B);
new B(true);
new B(false);

function get_false(x) {
  x+x+x+x+x+x+x+x+x+x+x; // Increasing bytecode size to prevent eager-inlining.
  return false;
}
__native_PrepareFunctionForOptimization(get_false);

function foo(x) {
  let false_val;
  if (x) {
    false_val = get_false();
  } else {
    false_val = get_false();
  }

  return new B(false_val);
}

 __native_PrepareFunctionForOptimization(foo);
// Making sure that we have feedback for both sides of the `if (x)` in foo.
foo(true);
foo(false);
// Making sure that the frequency of the `else` is higher so that when inlining
// inside `foo`, we'll inline `new B()` before inlining `get_false` in the
// `else` branch (so that constant-folding cannot be eagerly done but has to be
// done later in the MaglevOptimizer).
foo(false);
foo(false);
foo(false);
foo(false);

function bar() {
  return foo(true);
}

__native_PrepareFunctionForOptimization(bar);
assertEquals(new B(false), bar());
assertEquals(new B(false), bar());

__native_OptimizeFunctionOnNextCall(bar);
assertEquals(new B(false), bar());
