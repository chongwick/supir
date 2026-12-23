function myfun() {
  // Ensures myfun bytecode size > mycall.
  // So mycall is inlined first.
  for (let i = 0; i < 5; i++);
  return Math.sqrt;
}
function mycall(f, x) {
  return f(x);
}

function foo(x) {
  return mycall(myfun(), x);
}

__native_PrepareFunctionForOptimization(myfun);
__native_PrepareFunctionForOptimization(mycall);
__native_PrepareFunctionForOptimization(foo);

assertEquals(2, foo(4));
assertEquals(3, foo(9));

// Polymorphic feedback on f, otherwise we imemdiately call known node
// info based on the target feedback.
mycall(() => 0, 0, 0);

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(2, foo(4));
assertEquals(3, foo(9));

// Math.sqrt was inlined during graph optimizer and able to speculate.
assertOptimized(foo);
assertEquals(NaN, foo({}));
assertUnoptimized(foo);

// Don't speculate now.
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(2, foo(4));
assertEquals(3, foo(9));
assertEquals(NaN, foo({}));
assertOptimized(foo);
