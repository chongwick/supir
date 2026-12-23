class C1 {
  constructor() {
    return globalThis;
  }
}
class C2 extends C1 {
  field = 'abc';
}
new C2();
new C2();
Object.seal(globalThis);

assertThrows(() => new C2(), TypeError);
