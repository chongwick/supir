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
var v13 = null;
function fact_20(v22 = 5) {
    var v24 = null;
    var v29 = (v22 - 1);
    var v30 = fact_20(v29);
    v24 = (5 * v30);
    return v24;
}
var v1 = 1;
var v22 = null;
var v41 = (v43) => {
    var v40 = 0;
    v40 += v43;
    var v46 = (v40 < 5);
    if (v46) {
        var v29 = (v22 - 1);
        var v30 = fact_20(v29);
        var v48 = v30(v43);
    }
    return v13;
};
var v51 = v41(2);
var v23 = (v22 <= v51);
if (v23) {
    var v24 = 1;
}
if (v1) {
    v1 = 2;
    var v6 = "only here";
    var v14 = 1;
    var v15 = v14;
    v14 += 4;
    v14 = "now a string";
    console.log(v13, v15);
}
else if (((v1 | 0) < (-5))) {
}
v1 = 3;
var v34 = fact_20(6);
var v36 = __assert(v34, (-2147483648));
var v38 = (typeof strlen === "function" ? strlen : __missing)("builtin");
console.log(v38);
v1 = 4;
console.log(v1, v6);
v13 = null;
