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
var v49 = null;
var v2 = null;
var v1 = [];
while (((v2 = 0) < (v49 = 0))) {
    var v6 = (++v1);
    try {
        var v15 = (v1[v1.length] = v2);
        continue;
        break;
        var v8 = Number.MAX_VALUE;
        var v9 = (v2 % v8);
        switch (v9) {
        }
    }
    catch (__e7) {
        var v58 = __e7;
    }
    var v19 = (v2++);
}
console.log(v1);
