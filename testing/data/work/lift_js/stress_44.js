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
function __parent(value) {
    if (value === null) {
        return value;
    }
    try {
        Reflect.construct(Object, [], value);
        if (value.prototype === null || typeof value.prototype === "object") {
            return value;
        }
    } catch (error) {
        return class {};
    }
    return class {};
}
var Base_1 = class Base_1 {
};
var class__7 = class class__7 extends __parent(Base_1) {
    n = (-0);
    static STEP = 8;
    static log = null;
    static *Object(v10 = 2) {
        var v7 = null;
        var v21 = null;
        var v20 = null;
        var v26 = v20[v20];
        var v12 = (v26.n = v10);
        var v33 = [];
        for (; (v7 = (v33 ^ (v21 = (typeof v20?.["empty?"] === "function" ? v20["empty?"]() : null)))); v33 += 2) {
            console.log(v33);
        }
    }
    static hello() {
        return 8;
    }
};
var v20 = (new class__7(NaN));
var v21 = (typeof v20?.["empty?"] === "function" ? v20["empty?"]() : null);
console.log(v21);
var v23 = (NaN?.STEP);
console.log(v23);
var v26 = v20[v20];
console.log(v26);
var v28 = (typeof Base_1?.hello === "function" ? Base_1.hello() : null);
console.log(v28);
var v14 = this;
var v16 = (v14.n += "hi");
var v30 = __instanceof(v16, Base_1);
console.log(v30);
