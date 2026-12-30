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
var v4 = null;
var v1 = [];
var v2 = 0;
while ((v2 < (v4 = 9))) {
    var v6 = (++v2);
    try {
        var v9 = (v2 % 3);
        switch (v9) {
            case 0:
                continue;
            default:
                var v15 = __push((v1 ??= []), v2);
        }
    }
    catch (__e7) {
        var v17 = __e7;
        break;
        var v25 = [1, 2, 3, 4];
        var v26 = null;
        var v27 = null;
        var v28 = null;
        var v29 = ([v26, v27, ...v28] = v25);
        var v30 = ([v27, v26] = v25);
        console.log(v26, v27, v28);
    }
    var v19 = (v2++);
}
console.log(v1);
