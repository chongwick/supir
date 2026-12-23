class Base {
  constructor(arg) {
    return arg;
  }
}

class ClassNonExtensibleWithPrivateField extends Base {
  #privateField = (() => {
    Object.preventExtensions(this);
    return "defined";
  })();
  // In case the object has a null prototype, we'll use a static
  // method to access the field.
  static getPrivateField(obj) { return obj.#privateField; }
  constructor(arg) {
    super(arg);
  }
}

new ClassNonExtensibleWithPrivateField(globalThis);
assertEquals("defined", ClassNonExtensibleWithPrivateField.getPrivateField(globalThis));
