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
function __push(target, value) {
    if (Array.isArray(target)) {
        target.push(value);
    } else {
        target[Object.keys(target).length] = value;
    }
    return value;
}
var v5 = null;
var v1 = [];
var v2 = 0;
while ((v5 = (v2 < 9))) {
    var v34 = (++v2);
    try {
    }
    catch (__e7) {
        var v36 = __e7;
    }
    var v33 = NaN;
    var v19 = (v33++);
}
var v15 = __push((v1 ??= []), v2);
console.log(v15);
var v21 = "b";
switch (0) {
    default:
}
switch (v19) {
    case "a":
        console.log("a");
        break;
    case "b":
        console.log([]);
        break;
    default:
        console.log(NaN);
        v34 = null;
}
