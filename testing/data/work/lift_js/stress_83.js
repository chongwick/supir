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
var v2 = null;
while (((v2 = 0) < 9)) {
    var v21 = 2;
    var v29 = (v21 < (-5));
    var v6 = (++v29);
    continue;
    break;
    var v8 = 3;
    var v19 = (v8++);
    v21 = [];
    v21 = 3;
    try {
        var v15 = __push((v21 ??= []), v2);
        var v23 = (v15 != 0);
        if (v23) {
            v21 = 2;
            var v26 = "only here";
        }
        var v9 = (v2 % v21);
        switch (v9) {
            default:
        }
    }
    catch (__e7) {
        var v35 = __e7;
    }
    v21 = 4;
    console.log(v21, 0);
}
var v1 = [];
console.log(v1);
