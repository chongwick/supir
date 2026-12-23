class Outer {
  #x = 42;

  innerclass() {

    // create class within in Outerclass -- the PrivateNameEnvironment binding for
    // private field `#x` is resolvable.
    return class extends Outer {
      f() {
        return this.#x;
      }
    }
  }
}

var Inner = new Outer().innerclass();
var i = new Inner();

assert.sameValue(i.f(), 42);
