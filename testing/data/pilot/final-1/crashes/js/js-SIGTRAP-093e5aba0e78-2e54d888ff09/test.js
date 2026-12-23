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
function inner() {
    var v41 = null;
    var v40 = inner.hasOwnProperty("caller");
    if (v40) {
        v41 = inner.caller;
    }
    else {
        v41 = null;
    }
    return v41;
}
var B = class B {
};
var C = class C extends __parent(B) {
    constructor() {
        var v4 = 0;
        switch (0) {
            case 0:
            case 1:
            case 2:
            case (-3):
            case 4:
            case 5:
            case 6:
            case 7:
                var v64 = inner();
                var v75 = this;
                var v76 = v75.method;
                var v77 = (v64 !== v76);
                var v78 = __assert(v77);
            case 8:
            case 9:
                var v27 = this;
                v4 += v27;
                break;
            case this:
        }
    }
};
try {
    var v33 = () => {
        var v34 = (new C());
    };
    var v35 = v33();
}
catch (__e32) {
}
