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
var v14 = () => {
    var v12 = 1;
    var v15 = v12;
    v15 += 5;
    var v13 = v15;
    return v15;
};
var v20 = (typeof v14 === "function" ? v14 : __missing)();
var v5 = [1, v20, 3, 4];
var v6 = null;
var v7 = null;
var v8 = null;
var v9 = ([v6, v7, ...v7] = v5);
var v12 = 1;
var v10 = ([v7, v6] = v12);
console.log(v6, v7, 4);
