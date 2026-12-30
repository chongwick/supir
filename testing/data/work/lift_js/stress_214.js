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
var Base_23 = class Base_23 {
};
var Counter_29 = class Counter_29 extends __parent(Base_23) {
    n = 0;
    static STEP = 8;
    static log = null;
    constructor(v32 = 1) {
        super(...arguments);
        var v33 = this;
        var v34 = (v33.n = v32);
    }
    bump() {
        var v36 = this;
        var v38 = (v36.n += 2);
        var v14 = [1, 2, 3];
        var v15 = (typeof v14?.shift === "function" ? v14.shift() : null);
        var v18 = v15;
        if (v18) {
            v18 = (v15 < 3);
        }
        var v39 = (v36?.n);
        return v39;
    }
};
var v1 = Number.EPSILON;
var v2 = 2;
var v3 = () => {
    var v4 = v1;
    v4 += 5;
    v2 = v4;
    return v4;
};
var v9 = (typeof v3 === "function" ? v3 : __missing)();
console.log(v9, v1, v2);
var v42 = (new Counter_29(3));
console.log(3);
var v45 = (Counter_29?.STEP);
console.log(v45);
var v48 = (v42?.["n"]);
console.log(v48);
var v50 = (typeof Base_23?.hello === "function" ? Base_23.hello() : null);
console.log(v50);
var v52 = __instanceof(v42, Base_23);
console.log(v52);
