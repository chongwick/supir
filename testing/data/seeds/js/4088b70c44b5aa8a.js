function g(b) {
  if (b) {
    throw_because_function_not_defined();
  }
}
__native_NeverOptimizeFunction(g);

function A() {}
class B extends A {}
class C {}

function is_a(o, b) {
  let v = 12;
  try {
    v += 1;
    g(b);
    v += 1;
    return o instanceof A;
  } catch (e) {
    return v;
  }
}

__native_PrepareFunctionForOptimization(is_a);
assertEquals(true, is_a(new B(), false));
assertEquals(13, is_a(new B(), true));
assertEquals(true, is_a(new A(), false));
assertEquals(13, is_a(new A(), true));
assertEquals(false, is_a(new C(), false));
assertEquals(13, is_a(new C(), true));
__native_OptimizeFunctionOnNextCall(is_a);
assertEquals(true, is_a(new B(), false));
assertEquals(13, is_a(new B(), true));
assertEquals(true, is_a(new A(), false));
assertEquals(13, is_a(new A(), true));
assertEquals(false, is_a(new C(), false));
assertEquals(13, is_a(new C(), true));
assertOptimized(is_a);

// Changing manually the prototype of an object.
let b = new B();
assertEquals(true, is_a(b, false));
assertEquals(13, is_a(b, true));
Object.setPrototypeOf(b, {});
assertEquals(false, is_a(b, false));
assertEquals(13, is_a(b, true));
assertOptimized(is_a);
