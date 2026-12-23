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
var v44 = null;
var v14 = null;
var v1 = 1;
v1 = 4;
var v28 = null;
console.log(true);
v28 = 10;
function caf_e9_(v33, ...v34) {
    var v3 = (v33 > v14);
    if (v3) {
        v1 = null;
        var v6 = "only here";
        var v16 = (v44 > 0);
        if (v16) {
            v14 = 2;
            var v19 = "only here";
        }
    }
    v14 = 4;
    function inner() {
        var v30 = caf_e9_(true);
        var v36 = (v33 + v30);
        return v36;
    }
    var v38 = inner();
    return v38;
}
var v42 = [1, 2];
var v43 = v42?.class(caf_e9_);
console.log(v43);
v44 = null;
var v46 = caf_e9_(...v42);
console.log(v46);
v14 = 3;
v1 = true;
console.log(v1, v44);
