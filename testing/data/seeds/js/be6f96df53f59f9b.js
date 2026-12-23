function add(x, y) { return x + y; }
function myfun() {
  // Ensures myfun bytecode size > mycall.
  // So mycall is inlined first.
  for (let i = 0; i < 5; i++);
  return add;
}
function mycall(f, x, y) { return f(x, y); }

function foo(x, y) { return mycall(myfun(), x, y); }

__native_PrepareFunctionForOptimization(add);
__native_PrepareFunctionForOptimization(myfun);
__native_PrepareFunctionForOptimization(mycall);
__native_PrepareFunctionForOptimization(foo);

assertEquals(3, foo(1, 2));
assertEquals(-1, foo(-3, 2));

// Polymorphic feedback on f, otherwise we imemdiately call known node
// info based on the target feedback.
mycall(() => 0, 0, 0);

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(3, foo(1, 2));
assertEquals(-1, foo(-3, 2));

// add was added to the inliner during graph optimizer.
// If we inlined it properly, we should be speculate on smi feedback.
assertOptimized(foo);
assertEquals(9.7, foo(4.2, 5.5));
assertUnoptimized(foo);

// Re-optimizing. We are still able to inline add, but
// now it has a different feedback.
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(3, foo(1, 2));
assertEquals(-1, foo(-3, 2));
assertEquals(9.7, foo(4.2, 5.5));
assertOptimized(foo);
