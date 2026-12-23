function foo(a, b, c) {
  a.x = 42;
  b.y = 99; // Transitioning store
  c.x = 17;
  return a.x;
}

// Using a constructor so that we don't go out of object when creating the .y
// property in foo.
function MyObject() { this.x = 27; }
let o1 = new MyObject();
let o2 = new MyObject();

__native_PrepareFunctionForOptimization(foo);
assertEquals(17, foo(o1, o1, o1));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(17, foo(o2, o2, o2));
