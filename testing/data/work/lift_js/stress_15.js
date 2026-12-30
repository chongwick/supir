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
var v5 = null;
var v7 = null;
var v1 = null;
do {
    var v10 = () => {
        return v1;
    };
    var v3 = Infinity;
    v1 = (v3 + v10);
    async function _() {
        var v8 = (-0);
        v10 = () => {
            return v1;
        };
        return v7;
    }
} while ((v1 > (v5 = 0)));
v1 = 5;
console.log(v5);
v7 = null;
