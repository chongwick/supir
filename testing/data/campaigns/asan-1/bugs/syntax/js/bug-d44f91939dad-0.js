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
var C = class C {
    async;
    a = 1;
    static async;
    b = 2;
};
var v4 = (new C());
try {
    var v58 = function () {
        var v59 = [v4];
        for (var v61 of v59) {
            var v62 = null;
            var v63 = ([v62] = v61);
            return;
        }
    };
    var v65 = v58();
}
catch (__e57) {
}
var v5 = Object;
var v6 = v5.keys(v4);
var v10 = ["async", "a", "b"];
var v11 = __assert(v6, v10);
var v98 = null.length;
var v100 = __assert(v98, 3);
var v15 = ["async"];
var v16 = __assert(v100, v15);
var v26 = this;
var v22 = [1, 2];
var v23 = __assert(v26, v22);
