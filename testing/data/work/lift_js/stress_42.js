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
var v18 = null;
var v17 = null;
var v10 = null;
var v1 = 0;
var v2 = 0;
var v7 = v1;
console.log(3, v7);
while (((v18 = ((v10 = 0) < (v17 = 3))) < 3)) {
    var Base_32 = class Base_32 {
        static hello() {
            return "hi";
        }
    };
    try {
        var v16 = (++v10);
        if (v18) {
            var v21 = (new Error("again"));
            throw v21;
        }
    }
    catch (__e15) {
    if ((typeof Error === "function" && __e15 instanceof Error)) {
        var v24 = __e15;
        continue;
    }
    else {
        throw __e15;
    }
    }
    var v27 = (v10 == 4);
    if (v27) {
        continue;
        while ((v2 < 10)) {
            v1 += v2;
            var v45 = this;
            var v8 = (v45++);
        }
    }
    var v11 = 0;
    var v30 = (++v11);
}
v11 = 0;
console.log(v10);
