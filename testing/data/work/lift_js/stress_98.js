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
function __constructible(value) {
    try {
        Reflect.construct(Object, [], value);
        return value;
    } catch (error) {
        return Object;
    }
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
var v47 = null;
var Base_16 = class Base_16 {
    static hello() {
        var v25 = null;
        return v25;
    }
};
var Counter_22 = class Counter_22 extends __parent(Base_16) {
    n = 0;
    static STEP = 8;
    static log = null;
    constructor(v25 = 2) {
        super(...arguments);
        var v26 = this;
        var v27 = (v26.n = v25);
    }
    bump() {
        var v29 = this;
        var v2 = null;
        var v31 = (v29.n += v2);
        var v32 = (v29?.n);
        return v32;
    }
};
function f() {
    v47 = NaN;
    var v38 = (Counter_22?.STEP);
    var v52 = v38();
    return v52;
}
function area_1({w: v2, h: v4 = null} = {}) {
    var v5 = (v2 * v4);
    return v5;
}
var v9 = area_1({ w: 3, h: 4 });
console.log(v9);
var Point_11 = class Point_11 {
};
v47 = 0;
var v54 = f();
console.log(v47);
var v12 = Point_11;
var v13 = (new (__constructible(v12))());
var v35 = (new Counter_22(3));
var v41 = (v35?.["n"]);
var v14 = __clone(v41);
var v15 = (delete v14?.x);
var v49 = () => {
    return v47;
};
