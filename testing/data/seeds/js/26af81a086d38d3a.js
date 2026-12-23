class Outer {
  #x = 100;
  static create() {
    let storedFunc;
    const C = class Inner extends ({
      getBase() {
        storedFunc = (obj) => obj.#x;
        return Outer;
      }
    }).getBase() {
      #x = 200;
    };
    return { C, storedFunc };
  }
}

const { C, storedFunc } = Outer.create();
const instance = new C();
assertEquals(100, storedFunc(instance));
