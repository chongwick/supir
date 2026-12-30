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
var v10 = null;
var v13 = null;
async function* arguments_() {
    var v1 = 5;
    var v6 = v13();
    return v6;
    v10 = 0;
    console.log(v10);
}
v13 = 0;
var v12 = 0;
for (; v12; (v12++)) {
    if (arguments_) {
        continue;
        var v3 = () => {
            return v13;
        };
    }
    v10 += v10;
}
v13 = arguments_();
console.log(v13);
