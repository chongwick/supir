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
function __values(value) {
    if (value === null || value === undefined) {
        return [];
    }
    if (value instanceof Map) {
        return value.values();
    }
    if (typeof value[Symbol.iterator] === "function") {
        return value;
    }
    return typeof value === "object" ? Object.values(value) : [value];
}
function late(v7, ...v8) {
    var v12 = inner();
    return v12;
}
function inner() {
    var v7 = null;
    var v24 = 1;
    var v10 = (v7 + v24);
    return v10;
}
var v2 = 2147483647;
console.log(v2);
v2 = 10;
async function $x_22() {
    var v24 = 1;
    var v26 = v24;
    var v28 = [2];
    var v29 = v28;
}
var v30 = $x_22();
for (var v32 of __values(v30)) {
    console.log(v32);
}
var v12 = inner();
var v16 = [v12, Number.EPSILON];
var v17 = v16.map(late);
console.log(v17);
var v20 = late(...v16);
console.log(v20);
