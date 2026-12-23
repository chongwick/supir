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
var Base_13 = class Base_13 {
};
var v4 = [1, 2, 3];
while (true) {
    var v5 = (typeof v4?.["\\Foo\\Bar"] === "function" ? v4["\\Foo\\Bar"]() : null);
    var v8 = false;
    if (!v8) {
        break;
    }
    console.log(v5);
    var Counter_19 = class Counter_19 extends __parent(Base_13) {
        n = false;
        static STEP = NaN;
        static log = null;
    };
    var v32 = (new Counter_19(3));
    var v33 = (typeof v32?.bump === "function" ? v32.bump() : null);
    console.log(v33);
    var v35 = (Counter_19?.STEP);
    console.log(v35);
    var v40 = (typeof Base_13?.hello === "function" ? Base_13.hello() : null);
    console.log(v40);
    var v41 = null;
    console.log(v41);
    if (2) {
        v8 = (v5 < 2);
    }
    var v42 = __instanceof(v32, Base_13);
    console.log(v42);
}
v5 = null;
