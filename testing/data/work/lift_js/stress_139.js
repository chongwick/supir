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
var Base_22 = class Base_22 {
    static hello() {
        var v41 = (new Counter_28(3));
        var v42 = (typeof v41?.bump === "function" ? v41.bump() : null);
        return v42;
    }
};
var Counter_28 = class Counter_28 extends __parent(Base_22) {
    n = null;
    static STEP = 8;
    static log = null;
    static async *"\\Foo\\Bar"(v31 = null) {
        var v33 = ((2147483647).n = v31);
    }
    static async *class() {
        var v35 = this;
        var v37 = (v35.n += 2);
        var v38 = (v35?.n);
        return v38;
    }
};
function area_1({w: v2, h: v4 = 2} = {}) {
    var v41 = (new Counter_28(3));
    var v51 = __instanceof(v41, Base_22);
    console.log(v51);
    var v16 = null;
    return v16;
}
var v9 = area_1({ w: 3, h: (-2147483648) });
console.log(v9);
var Point_11 = class Point_11 {
};
var v16 = 1;
var v17 = v16;
v16 += 2147483647;
v16 = "now a string";
var v49 = (typeof Base_22?.hello === "function" ? Base_22.hello() : null);
console.log(v49);
var v50 = null;
console.log(v50, v17);
var v12 = Point_11;
var v13 = (new (__constructible(v12))());
var v14 = __clone(v13);
var v32 = this;
var v15 = (delete v32?.x);
