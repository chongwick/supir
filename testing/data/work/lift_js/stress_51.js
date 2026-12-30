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
var v15 = 0;
async function _5b__5d__3d_() {
    var v1 = 5;
    return v15;
}
v15 = _5b__5d__3d_();
var v2 = "A".repeat(65536);
console.log(v2);
var v10 = () => {
    var v3 = null;
    var v1 = null;
    v2 = "A".repeat(65536);
    for (; ((v1 = 5) & (v3 = 6)); v2 >>= 2) {
        console.log(v3);
    }
    return v15;
};
