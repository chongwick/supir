class Derived extends Array {
    constructor(a) { throw "error" }
}

// Derived is not a subclass of RegExp
let o = Reflect.construct(RegExp, [], Derived);
o.lastIndex = 0x1234;
__native_HeapObjectVerify(o);

gc();
__native_HeapObjectVerify(o);
