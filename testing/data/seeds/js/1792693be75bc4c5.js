class B extends Object {
  constructor() {
    try {
      var g = () => super();
      super();
    } catch (e) {
      g();
    }
  }
}
for (let i = 0; i < 10000; i++) new B();
