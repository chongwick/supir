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
var v27 = null;
var v13 = null;
var v1 = 1;
var v29 = null;
console.log(v29);
var v38 = null;
if (v38) {
    if (null) {
        v1 = 2;
        var v6 = "only here";
    }
}
v1 = 3;
v1 = 4;
var v18 = (v19) => {
    var v14 = (v27 + v13);
};
v27 = 0;
var v17 = [1, 2, 3, 4];
var v26 = (typeof v17?.each === "function" ? v17.each(v18) : null);
var v9 = (v1 < (-5));
console.log(v9);
console.log(null);
var v21 = null;
var v33 = (v34) => {
    var v35 = (v1 * v1);
    return v35;
    function* _5b__5d__3d__27() {
        var v29 = null;
        var v1 = 1;
        var v3 = (v1 > 1);
        return v3;
    }
};
console.log(null);
var v47 = null;
console.log(v1, v6);
v13 = null;
