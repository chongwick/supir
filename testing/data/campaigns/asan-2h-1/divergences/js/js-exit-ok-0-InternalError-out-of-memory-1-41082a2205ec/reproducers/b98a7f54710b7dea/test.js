if (typeof console === "undefined") {
    globalThis.console = { log: typeof print === "function" ? print : function () {} };
}
function __assert(actual, expected) {
    try {
        if (arguments.length < 2) {
            return !!actual;
        }
        return Object.is(actual, expected) || actual == expected;
    } catch (error) {
        return false;
    }
}
function __instanceof(value, cls) {
    try {
        return typeof cls === "function" && value instanceof cls;
    } catch (error) {
        return false;
    }
}
function __clone(value) {
    try {
        if (Array.isArray(value)) {
            return value.slice();
        }
        if (value instanceof Map || value instanceof Set) {
            return new value.constructor(value);
        }
        if (typeof value === "object" && value !== null) {
            return Object.assign(Object.create(Object.getPrototypeOf(value)), value);
        }
    } catch (error) {
        return value;
    }
    return value;
}
function __missing() {
    return null;
}
function __constructible(value) {
    try {
        Reflect.construct(Object, [], value);
        return value;
    } catch (error) {
        return Object;
    }
}
var Foo_26 = class Foo_26 {
};
var v2 = (new (__constructible((typeof Uint8Array === "undefined" ? undefined : Uint8Array)))("0123456789"));
var v3 = (typeof structuredClone === "function" ? structuredClone : __missing)(v2);
var v7 = v3;
var v9 = v3;
var v10 = __assert("6789789\x00", v9);
function shouldBe(v29, v30) {
    var v31 = (v29 !== v30);
    if (v31) {
        var v33 = `Expected ${v30} but got ${v29}`;
        var v34 = (new Error(v33));
        throw v34;
    }
}
