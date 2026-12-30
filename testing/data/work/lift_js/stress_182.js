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
var v1 = 1;
var v2 = v1;
var v3 = 4;
v1 += v3;
v1 = "now a string";
var v8 = 0;
var v15 = (v8 != v1);
console.log(v15, v2);
var v6 = null;
switch (v15) {
    case v6:
    default:
        var v7 = [];
        var v21 = __push((v7 ??= []), v8);
}
v7 = [];
while ((v8 < 9)) {
    var v12 = (++v8);
    var v25 = (v8++);
    try {
    }
    catch (__e13) {
        var v23 = __e13;
        break;
    }
}
console.log(v7);
