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
function late(v21, ...v22) {
    var v26 = inner();
    return v26;
    var v36 = 1;
    var v37 = v36;
    v36 = (v2 + late);
    v36 = "now a string";
    console.log(v36, v37);
}
function inner() {
    var v21 = null;
    var v12 = v2(2);
    var v24 = (v21 + v12);
    return v24;
}
var v1 = 0;
v2 = null;
console.log(inner);
console.log(v1);
var v16 = null;
var v18 = late(1);
console.log(v18);
var v19 = null;
v2 = (v4) => {
    v1 += v4;
    var v7 = (v1 < 5);
    if (v7) {
        var v9 = v19(v4);
    }
    return v1;
};
v16 = 10;
var v30 = [Number.EPSILON, 2];
var v31 = v30.map(late);
console.log(v31);
var v36 = (v2 + late);
console.log(v36);
