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
var Base = class Base {
};
var Class = class Class extends __parent(Base) {
    constructor() {
        var v159 = (new Error("#5: (\"x\" <= \"x\" + \"y\") === true"));
        throw v159;
    }
};
var v5 = Class;
var v27 = 0;
var v108 = 0;
var v7 = 0;
for (; (v7 < 20); (v7--)) {
    var C = class C {
        async;
        a = 1;
        static async;
        b = 2;
    };
    var v109 = (++v108);
    var v111 = (v108 > 1000);
    if (v111) {
        break;
    }
    var v58 = (new Error("#3: (\"ab\" <= abcd\") === true"));
    throw v58;
}
var v26 = (new (v5)());
