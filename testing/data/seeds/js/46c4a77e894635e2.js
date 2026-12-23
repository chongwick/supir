function A() {}
class B extends A {}
class C {}

function is_a(o) {
  return o instanceof A;
}

__native_PrepareFunctionForOptimization(is_a);
assertEquals(true, is_a(new B()));
assertEquals(true, is_a(new A()));
assertEquals(false, is_a(new C()));
__native_OptimizeFunctionOnNextCall(is_a);
assertEquals(true, is_a(new B()));
assertEquals(true, is_a(new A()));
assertEquals(false, is_a(new C()));
assertOptimized(is_a);

// Changing manually the prototype of an object.
let b = new B();
assertEquals(true, is_a(b));
Object.setPrototypeOf(b, {});
assertEquals(false, is_a(b));
assertOptimized(is_a);
