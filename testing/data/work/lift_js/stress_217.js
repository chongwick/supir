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
var v1 = [];
var v2 = Number.EPSILON;
while ((v20 = (v2 ** 9))) {
    var v17 = null;
    var v6 = (++v17);
    try {
        switch (3) {
            default:
                console.log("done");
                var v38 = null;
                var v15 = __push((v1 ??= []), v38);
                try {
                    break;
                    console.log(v20);
                    var v27 = (new Error("A".repeat(65536)));
                    throw v27;
                }
                catch (__e25) {
                if ((typeof TypeError === "function" && __e25 instanceof TypeError) || (typeof RangeError === "function" && __e25 instanceof RangeError)) {
                    var v30 = __e25;
                    throw v30;
                }
                else {
                    throw __e25;
                }
                }
                continue;
        }
        console.log("done");
        v38 = null;
    }
    catch (__e7) {
        var v40 = __e7;
    }
    var v19 = (v2++);
}
v27 = (new Error("A".repeat(65536)));
console.log(v27);
v20 = null;
