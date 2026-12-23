function classfactory() {
  return class {
    #x;
    f() {
      this.#x = 1;
    }
  }
}

var C1 = classfactory();
var C2 = classfactory();

var c1 = new C1();
var c2 = new C2();

assert.throws(TypeError, function() {
  // when f() is called in class C1, the Private Name binding for #x in C1 will
  // not found in C2's [[PrivateNameValues]]
  c1.f.call(c2);
})
