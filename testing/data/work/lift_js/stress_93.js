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
var v1 = 0;
var v2 = null;
v2 = (v4) => {
    var Point_25 = class Point_25 {
    };
    var v26 = Point_25;
    v1 += v26;
    var v7 = (v1 < 5);
    if (v7) {
        var v9 = v2(v4);
    }
    return v1;
};
var v12 = v2(2);
console.log(v12);
function* $x_15({w: v16, h: v18 = 2} = {}) {
    var v23 = $x_15({ w: 3, h: 4 });
    var v19 = (v16 * v23);
    return v19;
}
console.log(v1);
