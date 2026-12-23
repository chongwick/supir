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
var v30 = null;
var v4 = null;
function fact_1(v3 = 5) {
    var v6 = null;
    return true;
}
var v22 = 0;
var v26 = (v22++);
var v25 = (v26 < 6);
var v3 = null;
var v11 = (v3 - 1);
var v12 = fact_1(v11);
var v6 = (v25 * v12);
var v37 = (v6 > 3);
if (v37) {
}
var v16 = fact_1(6);
var v18 = __assert(v16, 720);
var v32 = (typeof strlen === "function" ? strlen : __missing)(true);
console.log(v32);
while ((v4 = 1)) {
    var v27 = 0;
    var v29 = 4;
    var v41 = (v29++);
}
while ((v30 = (v27 < v16))) {
    var v5 = (1 <= v4);
    if (v5) {
        v6 = 1;
        v6 = (v25 * v12);
    }
    if (v32) {
        continue;
    }
    var v40 = (v18++);
}
console.log(v30, v27);
