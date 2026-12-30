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
var Counter = class Counter extends __parent(Base) {
    n = 0;
    static STEP = 8;
    static log;
    constructor(v43 = 1) {
        super(...arguments);
        var v44 = this;
        var v45 = (v44.n = v43);
    }
};
function fact_1(v3 = 5) {
    var v6 = null;
    var v10 = 1;
    var v11 = (v3 - v10);
    var v12 = fact_1(v11);
    v6 = (720 * v12);
    var v53 = (new Counter(3));
    return v53;
}
var v16 = fact_1(6);
var v23 = (v25) => {
    var v53 = (new Counter(3));
    var v63 = __instanceof(v53, 5);
    var v22 = (3 + v63);
    return v22;
};
var v20 = (typeof strlen === "function" ? strlen : __missing)("builtin");
console.log(v20);
var v21 = null;
var v18 = __assert(v21, 720);
