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
var v2 = 0;
var v7 = v1;
console.log(v1, v7);
var v9 = null;
function late(v16, ...v17) {
    function inner() {
        return v9;
        while (late) {
            v1 += v2;
            v7 = v1;
            var v8 = (v2++);
            var v11 = null;
            var v32 = null;
            var v34 = null;
            var v35 = (v32 * v34);
            console.log(v35);
            v11 = 10;
            var v25 = [1, true];
            var v26 = v25.map(late);
            console.log(v26);
            var v29 = late(...v25);
            console.log(v29);
        }
    }
    var v21 = inner();
    return v21;
}
