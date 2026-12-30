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
var C_25 = class C_25 {
    async;
    a = 1;
    static async;
    b = 2;
};
var v4 = C;
var v5 = (new (v4)());
var v6 = Object;
var v7 = v6.keys(v5);
var v11 = ["async", "a", "b"];
var v12 = __assert(v7, v11);
var v51 = ({});
var v73 = 0;
try {
    var v75 = function () {
        var v76 = [v51];
        for (var v78 of v76) {
            var v79 = null;
            var v80 = ([v79] = v78);
            v73 += 1;
        }
        v73 += 1;
    };
    var v85 = v75();
}
catch (__e74) {
}
var v16 = ["async"];
var v13 = Object;
var v14 = v13.keys(v4);
var v17 = __assert(v16, v14);
var v18 = v5.a;
var v19 = v5.b;
var v20 = [v18, v19];
var v23 = [1, 2];
var v24 = __assert(v20, v23);
