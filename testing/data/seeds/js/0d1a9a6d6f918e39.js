const __f_1 = eval(`(function __f_1() {
    class Derived extends Object {
      constructor() {
        ${"this.a=1;".repeat(0x3fffe-8)}
      }
    }
    return Derived;
})`);
assertThrows(() => new (__f_1())());
