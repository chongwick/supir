class A {
  static #a = 1;
  static b = class {
    static get_A() { return val.#a; }
  }
}
