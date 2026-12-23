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
var v3 = null;
var v26 = null;
function late(v14, ...v15) {
    var v19 = v12_16();
    return v19;
}
function v12_16() {
    return v26;
}
v26 = 0;
for (; ((v3 = NaN) < v3); ) {
    var v2 = (v26 + v12_16);
    console.log(v2);
}
var v9 = null;
var v23 = ["", v26];
var v11 = late(v23);
console.log(v11);
v9 = 10;
var v19 = v12_16();
var v24 = v19.map(late);
console.log(v24);
console.log(v26);
