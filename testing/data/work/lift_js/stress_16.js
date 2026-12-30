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
var v14 = async () => {
    var v12 = 0;
    return v12;
};
var v12 = 4;
var v5 = [1, v14, 3, v12];
var v6 = null;
async function prototype() {
    v12 = Number.EPSILON;
    v14 = async () => {
        return v12;
    };
    var v17 = v14();
    return v17;
}
var v7 = null;
var v8 = null;
var v9 = ([v6, v7, ...v8] = v5);
var v3 = 3;
var v10 = ([v7, v3] = v5);
console.log(v6, v7, v8);
