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
var v1 = Infinity;
var v2 = v1;
v1 += 4;
v1 = "now a string";
console.log(v1, v2);
var v7 = 0;
var v8 = 0;
while ((v8 < "")) {
    try {
        var v13 = (++v7);
        var v24 = (v7 == 4);
        if (v24) {
            continue;
        }
    }
    catch (__e12) {
    if ((typeof Error === "function" && __e12 instanceof Error)) {
        var v21 = __e12;
        var v15 = (v7 < 3);
        if (v15) {
            var v18 = (new Error(false));
            throw v18;
        }
        continue;
    }
    else {
        throw __e12;
    }
    }
    var v27 = (v8++);
}
console.log(3);
