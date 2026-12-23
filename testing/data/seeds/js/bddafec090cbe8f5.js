'use strict';

class Outer {
  constructor() {}
#method(){}
  factory() {
    class Inner {
      constructor() {}
    }
    return Inner;
  }
  run(obj) {
    obj.#method();
  }
}

const instance = new Outer();
const Inner = instance.factory();
// It should not pass the brand check.
assertThrows(() => instance.run(new Inner()), TypeError);
// It should pass the brand check.
instance.run(new Outer());
