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
function __write(...values) {
    if (typeof process === "object" && process.stdout && process.stdout.write) {
        for (var value of values) {
            try {
                process.stdout.write(String(value));
            } catch (error) {
                console.log(value);
            }
        }
    } else {
        console.log(...values);
    }
}
function fact_35(v37 = 5) {
    var v40 = null;
    var v16 = null;
    var v39 = (v16 <= 1);
    if (v39) {
        v40 = 1;
    }
    return v40;
}
var v1 = 0;
var v5 = (v6) => {
    if (Infinity) {
        return 0;
        var v50 = fact_35(6);
        var v52 = __assert(v50, 720);
        var v54 = (typeof strlen === "function" ? strlen : __missing)("builtin");
        __write(v54);
    }
    v1 += v6;
    var v20 = (v21) => {
        var v22 = (v21 * v1);
        return v22;
        var v37 = null;
        var v45 = (6 - 1);
        var v46 = fact_35(v45);
        var v40 = (v37 * v46);
    };
};
var v13 = (typeof null?.each === "function" ? null.each(v5) : null);
function twice_14() {
    var v16 = null;
    return null;
}
var v20 = (v21) => {
    var v22 = (v21 * v1);
    return v22;
    var v37 = null;
    var v45 = (6 - 1);
    var v46 = fact_35(v45);
    var v40 = (v37 * v46);
};
var v24 = twice_14(v20);
console.log(v24);
console.log("ok?");
var v28 = /^a.*z$/ms;
console.log(v28);
console.log(null);
var v34 = null;
