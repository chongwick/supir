const originalIterator = Array.prototype[Symbol.iterator];
let ok = false;

try {
    Array.prototype[Symbol.iterator] = function () {
        class A {}
        class B extends A {}
        new B();
    };

    for (const _ of []) {}
} catch (e) {
    if (e instanceof RangeError)
        throw new Error("default derived constructor observed Array.prototype[Symbol.iterator] and threw a RangeError");
    if (e instanceof TypeError)
        ok = true;
} finally {
    Array.prototype[Symbol.iterator] = originalIterator;
}

if (!ok)
    throw new Error("for-of did not throw TypeError for invalid iterator result");
