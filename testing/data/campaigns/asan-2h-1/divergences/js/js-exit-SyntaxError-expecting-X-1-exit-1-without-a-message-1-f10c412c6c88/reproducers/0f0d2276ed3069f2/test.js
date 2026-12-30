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
function __push(target, value) {
    if (Array.isArray(target)) {
        target.push(value);
    } else {
        target[Object.keys(target).length] = value;
    }
    return value;
}
var v5 = (1024 * 1024);
var v6 = (typeof ",{}"?.repeat === "function" ? ",{}".repeat(v5) : null);
var v7 = (String("{}") + String(v6));
var v9 = (String("[") + String(v7));
var v11 = (String(v9) + String(null));
var v14 = 0;
var C = class C {
    method() {
        var v18 = "[".length;
        var v20 = __assert(v18, 1);
        var v21 = arguments;
        var v23 = v21[0];
        var v25 = __assert(v23, 84);
    }
};
var v12 = ((typeof JSON === "undefined" ? undefined : JSON)?.parse?.(v11) ?? null);
var v13 = ((typeof console === "undefined" ? undefined : console)?.log?.(v12) ?? null);
var v73 = [];
var v76 = (v77) => {
    var v78 = __push((v73 ??= []), v77);
};
