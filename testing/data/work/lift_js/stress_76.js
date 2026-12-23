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
var v2 = null;
function late(v7, ...v8) {
    var v36 = null;
    var v27 = null;
    while (((v27 = 0) < 4)) {
        var v32 = (v27 == 2);
        if (v32) {
            continue;
        }
        else {
        }
        var v40 = (v27++);
    }
    function inner() {
        var v12 = inner();
        return v12;
    }
    return 1;
    var v22 = false;
    while ((v22 < (v36 = 3))) {
        var v26 = (v22++);
        var v41 = (v22++);
    }
    console.log(v22, v27);
}
var v4 = late(1);
console.log(v4);
v2 = 10;
var v12 = [1, NaN];
var v17 = v12.undefined(late);
console.log(v17);
var v20 = late(...v12);
console.log(v20);
var v22 = false;
var v37 = (v22 > 3);
if (v37) {
}
