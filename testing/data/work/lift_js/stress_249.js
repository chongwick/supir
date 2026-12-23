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
function fact_1(v3 = 5) {
    var v6 = null;
    var v23 = null;
    v23 = (v25) => {
        var v22 = 0;
        v22 += v25;
        if (2) {
            var v30 = v23(v23);
            var v5 = (v22 <= v30);
            if (v5) {
                v6 = 1;
                var v34 = 1;
                var v35 = v34;
                v34 += 2147483647;
                v34 = "now a string";
                console.log(v34, v35);
                var v39 = null;
            }
            else {
                var v12 = fact_1(v39);
                v6 = (v3 * v12);
            }
        }
        return v35;
    };
    v6 = null;
    var v34 = 1;
    v34 += 2147483647;
    return v34;
}
var v16 = fact_1(6);
var v22 = 0;
var v23 = null;
var v30 = v23(v23);
var v5 = (v22 <= v30);
var v18 = __assert(v16, v5);
var v20 = (typeof strlen === "function" ? strlen : __missing)(v16);
console.log(v20);
