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
var v1 = Object;
var v2 = v1.prototype;
var v3 = Array;
var v4 = v3.prototype;
var v5 = v4.at;
var v6 = (v2.customAt = v5);
var v7 = () => {
    function test(v9, v10) {
        var v11 = v10.indexOf("needle");
        var v15 = v9.customAt(0, v11);
        var v16 = [v15, v11];
        return v16;
    }
    var v39 = [42];
    var v41 = test(v39, "abc");
    var v37 = [42, (-1)];
    var v42 = __assert(v41, v37);
    for (; (0 < 200); ) {
        var v45 = "a".repeat(30000);
        var v55 = (v45 + v45);
        var v56 = test(2882343477n, v55);
        var v53 = [null, (-1)];
        var v57 = __assert(v56, v53);
    }
};
var v58 = v7();
