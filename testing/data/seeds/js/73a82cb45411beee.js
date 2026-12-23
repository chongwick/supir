class Base {}
class Derived extends Base {
  constructor(c) {
    if (c) {
      super();
    }
    this;
  }
}
__native_PrepareFunctionForOptimization(Base);
__native_PrepareFunctionForOptimization(Derived);
new Derived(true);

function foo(c1, c2) {
  if (c1) return 17;

  try {
    return new Derived(c2);
  } catch (e) {
    return 42;
  }
}

__native_PrepareFunctionForOptimization(foo);
foo(false, true);

function get_false(x) {
  x+x+x+x+x+x+x+x+x+x+x; // Increasing bytecode size to prevent eager-inlining.
  return false;
}
__native_PrepareFunctionForOptimization(get_false);
get_false();


function bar(c1, c2) {
  let false_value;
  if (c2 == 0) {
    false_value = get_false();
  } else {
    false_value = get_false();
  }

  return foo(c1, false_value);
}

__native_PrepareFunctionForOptimization(bar);
bar(true, 1);
bar(true, 1);
bar(true, 1);
bar(true, 1);
bar(true, 1);

function baz(c) {
  return bar(c, 0);
}

__native_PrepareFunctionForOptimization(baz);
assertEquals(17, baz(true));

__native_OptimizeFunctionOnNextCall(baz);
assertEquals(17, baz(true));
assertOptimized(baz);

// Triggering lazy deopt because hitting the catch for the 1st time.
assertEquals(42, baz(false));
assertUnoptimized(baz);

// Re-optimizing, to make sure that everything works properly there as well.
__native_OptimizeFunctionOnNextCall(baz);
assertEquals(42, baz(false));
assertOptimized(baz);
