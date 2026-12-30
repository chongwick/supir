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
var v1 = null;
var v34 = null;
var v20 = (v21) => {
    var v5 = (v6) => {
        var v8 = (v6 << v34);
        if (v8) {
            function twice_14() {
                var v16 = null;
                return null;
            }
            return v6;
        }
        v1 += v6;
    };
    var v40 = null;
    var v41 = null;
    var v42 = null;
    console.log(v40, v41, v42);
    var v45 = null;
    var v22 = (v21 * v45);
    return v22;
};
v1 = 0;
var v5 = (v6) => {
    var v8 = (v6 << v34);
    if (v8) {
        return v6;
    }
    v1 += v6;
};
var v13 = (typeof null?.eval === "function" ? null.eval(v5) : null);
console.log(v13);
console.log("ok?");
var v3 = null;
var v28 = /^a.*z$/ms;
console.log(v28);
console.log(0);
v34 = null;
