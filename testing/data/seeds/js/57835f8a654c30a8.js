class C {
  #field;

  m() {
    var object = {
      get a() {
        throw new Test262Error();
      }
    };

    // The getter is executed before the check if the private field is present.
    ({a: this.#field} = object);
  }
}

assert.throws(Test262Error, function() {
  C.prototype.m.call({});
});
