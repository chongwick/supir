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
function __push(target, value) {
    if (Array.isArray(target)) {
        target.push(value);
    } else {
        target[Object.keys(target).length] = value;
    }
    return value;
}
function fact_1(v12 = 5) {
    var v26 = null;
    var v23 = null;
    var v6 = null;
    if (fact_1) {
        v6 = 1;
    }
    else {
        while ((v26 = ((v23 = 2147483647) < 9))) {
            var v27 = (++v23);
            var v40 = (v26++);
        }
        v6 = (v12 * v12);
    }
    try {
        var v30 = (v40 % 3);
        switch (v30) {
            case 0:
            default:
                var v22 = [];
                var v36 = __push((v22 ??= []), v23);
        }
    }
    catch (__e28) {
        var v43 = __e28;
    }
    return v6;
}
var v16 = fact_1(6);
var v23 = 2147483647;
var v26 = (v23 < 9);
var v40 = (v26++);
var v18 = __assert(v40, 720);
var v20 = (typeof strlen === "function" ? strlen : __missing)("builtin");
console.log(v20);
