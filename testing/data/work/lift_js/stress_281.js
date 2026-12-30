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
var Base_1 = class Base_1 {
    bump() {
        var v14 = this;
        var v16 = (v14.n += 2);
        var v17 = (v14?.n);
        return v17;
    }
    static hello() {
        return "hi";
    }
};
var Counter_7 = class Counter_7 extends __parent(Base_1) {
    n = 0;
    static STEP = 8;
    static log = null;
    constructor(v10 = 1) {
        super(...arguments);
        var v11 = this;
        var v12 = (v11.n = v10);
    }
};
var v20 = (new Counter_7(3));
var v21 = (typeof v20?.bump === "function" ? v20.bump() : null);
console.log(v21);
var v23 = (Counter_7?.STEP);
console.log(v23);
var v26 = (v20?.["n"]);
console.log(v26);
var v28 = (typeof Base_1?.hello === "function" ? Base_1.hello() : null);
console.log(v28);
var v30 = __instanceof(v20, Base_1);
console.log(v30);
var v66 = 1;
var v67 = 2;
var v68 = () => {
    var v69 = v66;
    v69 += 5;
    v67 = v69;
    return v69;
};
var v74 = (typeof v68 === "function" ? v68 : __missing)();
console.log(v74, v66, v67);
