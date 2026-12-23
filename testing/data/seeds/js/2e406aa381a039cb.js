const err = new Error();
class B {
  m() {
    return super.stack;
  }
}

Object.setPrototypeOf(B.prototype, err);
const b = new B();
b.m.call(0x4141414 >> 1);
