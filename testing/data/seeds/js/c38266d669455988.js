function F0() {
}
class C2 extends F0 {
    constructor() {
        for (let v7 = 0; v7 < 5; v7++) {
            return undefined;
        }
        super();
    }
}
assertThrows(() => new C2(), ReferenceError);
