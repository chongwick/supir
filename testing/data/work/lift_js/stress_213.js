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
var v29 = null;
function fact_8(v10 = 5) {
    var v29 = null;
    var v12 = null;
    var v17 = ("builtin" - 1);
    var v18 = fact_8(v17);
    v12 = (720 ^ v18);
    v29 = (v31) => {
        var v28 = 0;
        v28 += v31;
        var v34 = (fact_8 < (-Infinity));
        if (v34) {
            var v36 = v29(v31);
        }
        return v28;
    };
    var v39 = v29(2);
    var v11 = (v10 <= v39);
    if (v11) {
        v12 = 1;
    }
    return v12;
}
var v1 = 5;
for (var __again2 = false; ; __again2 = true) {
    if (__again2) {
        var v10 = null;
        v29 = (v31) => {
            var v28 = 0;
            v28 += v31;
            var v34 = (fact_8 < (-Infinity));
            if (v34) {
                var v36 = v29(v31);
            }
            return v28;
        };
        var v39 = v29(2);
        var v11 = (v10 <= v39);
        if (!v11) {
            break;
        }
    }
    v1 -= 1;
}
console.log(v1);
var v22 = fact_8(6);
var v24 = __assert(v22, 720);
var v17 = ("builtin" - 1);
var v18 = fact_8(v17);
console.log(v18);
