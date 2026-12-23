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
function __parent(value) {
    if (value === null) {
        return value;
    }
    try {
        Reflect.construct(Object, [], value);
        if (value.prototype === null || typeof value.prototype === "object") {
            return value;
        }
    } catch (error) {
        return class {};
    }
    return class {};
}
var __native_ConstructInternalizedString = __native("ConstructInternalizedString");
var __native_ShareObject = __native("ShareObject");
var CustomError = class CustomError extends __parent(typeof ReferenceError === "undefined" ? undefined : ReferenceError) {
    constructor() {
    }
};
try {
    var v4 = function () {
        var v9 = 0;
        for (; (v9 < 5); (v9++)) {
            var v14 = "6".repeat(v9);
            var v15 = (typeof __native_ShareObject === "function" ? __native_ShareObject(v14) : undefined);
            var v16 = (typeof __native_ConstructInternalizedString === "function" ? __native_ConstructInternalizedString(v15) : undefined);
        }
        var v5 = (new CustomError());
    };
    var v6 = v4();
}
catch (__e3) {
}
