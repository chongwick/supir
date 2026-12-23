class A {
  constructor(arg) {
    return arg;
  }
}

class C extends A {
  #x;

  constructor(arg) {
    super(arg);
  }
}

var containsprivatex = new C();

assert.throws(TypeError, function() {
  // After the super call in C's constructor, the `this` value in C will
  // already have "#x" in it's [[PrivateFieldValues]]
  new C(containsprivatex);
})
