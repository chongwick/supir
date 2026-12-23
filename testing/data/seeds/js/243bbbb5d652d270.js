function f() {
  return eval("var x; constructor");
}

// It should be ok to call the constructor function returned by f.
f()();

// The call to f should get the constructor of the receiver which is
// the constructor of the global object.
assertEquals(constructor, f());
