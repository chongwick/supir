class C extends class {} {
  #field;

  constructor() {
    var init = () => super();

    var object = {
      get a() {
        init();
      }
    };

    // Accessing |this| should throw a ReferenceError before there's an attempt
    // to invoke the getter.
    ({a: this.#field} = object);
  }
}

assert.throws(ReferenceError, function() {
  new C();
});
