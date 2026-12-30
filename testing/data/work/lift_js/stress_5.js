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
var v20 = null;
var v11 = null;
var v1 = 0;
while (((v11 = 0) < 9)) {
    var v15 = (++v11);
    try {
        console.log(0);
        var v8 = null;
        switch (v8) {
            case (v20 = 0):
                continue;
        }
    }
    catch (__e16) {
        var v26 = __e16;
        var v10 = [];
        var v28 = __push((v10 ??= []), v11);
        break;
    }
    v28 = (v10++);
}
var v2 = 0;
while ((v2 < 10)) {
    v1 += v2;
    var v7 = v1;
    v8 = (v2++);
    v10 = [];
    console.log(0);
    v8 = null;
}
console.log(v1, v7);
