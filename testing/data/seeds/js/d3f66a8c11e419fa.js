assertThrows(()=>{
  new class extends Object {
    constructor() {
      delete this;
      super();
    }
  }
}, ReferenceError);

// ensure `delete this` doesn't throw after `super` is called.
new class extends Object {
  constructor() {
    super();
    delete this;
  }
}
