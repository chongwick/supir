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
function inner() {
    var v35 = null;
    var v38 = (v35 + 10);
    return v38;
}
function late(v35, ...v36) {
    var v40 = inner();
    return v40;
}
var v44 = [1, 2];
var v48 = late(...v44);
console.log(v48);
var v49 = null;
var v4 = [v49, v48, 5];
var v9 = [1, 2, 2, 3];
var v10 = (-Infinity);
while (true) {
    var v35 = null;
    var v38 = (v35 + 10);
    var v13 = (v10 < v38);
    if (!v13) {
        break;
    }
    var v18 = (v10++);
    var v15 = (v10 == (-0));
    if (v15) {
        break;
    }
}
console.log(5);
console.log(2);
var v26 = [4];
console.log(v26);
console.log(10, v10);
