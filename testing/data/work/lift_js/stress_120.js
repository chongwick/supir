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
    var v51 = null;
    try {
        var v50 = 0;
        var v56 = (++v50);
        var v36 = (0 == 2);
        if (v36) {
        }
        var v58 = (v50 < 3);
        if (v58) {
            var v61 = (new Error("again"));
            throw v61;
            while (((v51 = 0) < 3)) {
                var v67 = (v50 == 4);
                if (v67) {
                    continue;
                }
                continue;
                var v70 = (v51++);
            }
            var v11 = (v3 - 1);
            var v12 = fact_1(v11);
            var v6 = (v3 * v12);
        }
    }
    catch (__e55) {
        var v73 = __e55;
    }
    v6 = null;
    return v6;
}
var v16 = fact_1(6);
var v18 = __assert(v16, 720);
var v20 = (typeof strlen === "function" ? strlen : __missing)("builtin");
console.log(v20);
var v3 = null;
var v5 = (v3 <= 1);
if (v5) {
    var v6 = 1;
}
var v50 = 0;
var v51 = 0;
console.log(v50);
