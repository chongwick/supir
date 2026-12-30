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
var v22 = null;
var v18 = null;
var v5 = null;
async function module_() {
    var v27 = 0;
    var v40 = (--v27);
    var v32 = (v5 == v40);
    if (v32) {
    }
    if (v18) {
    }
    var v12 = module_();
    return v12;
}
var v2 = null;
function late(v7, ...v8) {
    var v16 = null;
    while (((v16 = [null, 2]) < 6)) {
        var v26 = (v22++);
        var v27 = 0;
        while (module_) {
            var v40 = (--v27);
        }
        var v41 = (v22++);
    }
    var v12 = module_();
    return v12;
}
var v4 = late(late);
console.log(v4);
v5 = null;
v2 = 10;
var v16 = [null, 2];
var v17 = v16.map(late);
console.log(v17);
v18 = null;
var v36 = 3;
var v20 = late(...v36);
console.log(v20);
v36 = null;
v22 = 0;
var v7 = null;
console.log(v22, v7);
