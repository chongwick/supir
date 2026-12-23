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
var v17 = null;
var v1 = 0;
var v2 = "";
var v12 = v1(2);
console.log(v12);
var v13 = null;
console.log(v1);
var v15 = Number.MAX_VALUE;
v17 = async function* () {
    var v18 = v15;
    v2 = (v4) => {
        v1 = (2 << v4);
        var v23 = (typeof v17 === "function" ? v17 : __missing)();
        return v23;
    };
    var v8 = (v18 + 5);
    var v16 = v17;
    var v7 = (v13 << 5);
    if (v7) {
        var v9 = v2(v7);
    }
    return v8;
};
var v4 = [];
var v23 = (typeof v17 === "function" ? v17 : __missing)();
var v7 = (v13 << 5);
console.log(v23, v7, v4);
