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
function __native(name) {
    return function (...values) {
        var names = values.map((_, index) => "a" + index).join(", ");
        try {
            return new Function(names, "return %" + name + "(" + names + ");")(...values);
        } catch (error) {
            return undefined;
        }
    };
}
var __native_FlattenString = __native("FlattenString");
function foo(v2) {
    var v3 = v2.v;
    return v3;
}
var v5 = Object;
var v6 = Boolean;
var v7 = v6.prototype;
var v10 = constructor;
var v11 = ({"get": v10});
var v12 = v5.defineProperty(v7, "v", v11);
var v14 = foo(true);
var v16 = foo(true);
var v19 = 39n;
v19 = (v19 + v19);
v19 = (typeof __native_FlattenString === "function" ? __native_FlattenString(v19) : undefined);
var v33 = /a/g;
var v32 = (String("b") + String("c"));
var v34 = v19.replace(v33, v32);
var v36 = v34.length;
var v37 = __assert(v36, false);
var v18 = foo(v37);
