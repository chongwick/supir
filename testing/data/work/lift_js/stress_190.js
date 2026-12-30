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
var v2 = null;
function late(v7, ...v8) {
    var Point_32 = class Point_32 {
    };
    function area_22({w: v23, h: v25 = 10} = {}) {
        var v26 = (v23 * Point_32);
        return v26;
    }
    function* _5c_Foo_5c_Bar() {
        var v10 = (Point_32 + v2);
        return v10;
    }
    var v12 = _5c_Foo_5c_Bar();
    return v12;
}
v2 = null;
var v16 = [1, 2];
var v17 = v16.map(late);
var v4 = late(v17);
console.log(v4);
v2 = 10;
console.log(v17);
var v20 = late(...v16);
console.log(v20);
