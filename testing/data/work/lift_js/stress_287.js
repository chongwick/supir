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
function fact_35(v37 = 5) {
    var v39 = null;
    if (v37) {
        v39 = 1;
    }
    return v39;
    var v68 = null;
    var v70 = late(1);
    console.log(v70);
    v68 = 10;
    function late(v73, ...v74) {
        var v6 = null;
        var v8 = (v6 == 2);
        if (v8) {
        }
        var v5 = (v6) => {
            var v1 = Number.MAX_VALUE;
            v1 += v6;
        };
        var v78 = inner();
        return v78;
    }
    var v82 = [1, 2];
    var v83 = v82.map(late);
    console.log(v83);
    var v86 = late(...v82);
    console.log(v86);
}
function inner() {
    var v82 = [1, 2];
    if (v82) {
        var v56 = [];
        var v58 = null;
        var v63 = v56(v58);
    }
    var v73 = null;
    var v68 = 10;
    var v76 = (v73 + v68);
    return v76;
}
var v1 = Number.MAX_VALUE;
var v4 = [1, 2, 3, 4];
var v5 = (v6) => {
    v1 += v6;
};
var v13 = (typeof v4?.each === "function" ? v4.each(v5) : null);
function twice_14() {
    var v16 = null;
    return null;
}
var v20 = (v21) => {
    var v22 = (v21 != v1);
    return v22;
    var v37 = null;
    var v44 = (v37 - 1);
    var v45 = fact_35(v44);
    var v39 = (v37 * v45);
    var v49 = fact_35(6);
    var v51 = __assert(v49, 720);
    var v53 = (typeof strlen === "function" ? strlen : __missing)("builtin");
    console.log(v53);
    var v54 = null;
};
var v55 = NaN;
var v24 = twice_14(v55);
console.log(v24);
console.log("ok?");
var v28 = /^a.*z$/ms;
console.log(v28);
console.log(null);
var v34 = null;
