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
var v18 = null;
var v1 = 5;
do {
    v1 -= 1;
    var v8 = [];
    var v9 = 0;
    while ((v9 < 9)) {
        var v13 = (++v9);
        try {
        }
        catch (__e14) {
            var v24 = __e14;
            break;
        }
        var v26 = (v9++);
    }
    var v16 = (0 % 3);
    switch (v16) {
        case (v18 = 0):
            continue;
        default:
            var v22 = __push((v16 ??= []), v9);
    }
    console.log(v8);
} while ((v1 > 0));
console.log(v1);
