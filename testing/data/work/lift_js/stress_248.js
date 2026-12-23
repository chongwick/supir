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
var v1 = 5;
for (var __again2 = false; ; __again2 = true) {
    if (__again2) {
        var v8 = 0;
        var v14 = (++v8);
        if (!v14) {
            break;
        }
    }
    v1 -= 1;
    if (v1) {
        continue;
        console.log(v1);
        var v7 = null;
        var v16 = (0 < v7);
        if (v16) {
            var v22 = null;
            var v34 = [v7, v22, 3, 4];
            var v36 = null;
            var v3 = 1;
            var v39 = ([v36, v3] = v34);
            var v19 = (new Error(v39));
            throw v19;
        }
    }
    v34 = [v7, v22, 3, 4];
    var v35 = (-Infinity);
    v36 = null;
    var v37 = null;
    var v38 = ([v35, v36, ...v37] = v34);
    v3 = 1;
    v39 = ([v36, v3] = v34);
    console.log(v35, v36, v37);
    v22 = null;
}
console.log(v1);
v7 = null;
