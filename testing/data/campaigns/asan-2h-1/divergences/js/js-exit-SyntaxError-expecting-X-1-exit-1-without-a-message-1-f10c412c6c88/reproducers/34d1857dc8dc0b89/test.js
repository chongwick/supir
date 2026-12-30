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
function assert(v30) {
    var v31 = (!v30);
    if (v31) {
        throw "\u202e";
    }
}
var v165 = (1024 * 1024);
var v166 = (typeof ",{}"?.repeat === "function" ? ",{}".repeat(v165) : null);
var v167 = (String("{}") + String(v166));
var v169 = (String("[") + String(v167));
var v171 = (String(v169) + String("]"));
var v172 = ((typeof JSON === "undefined" ? undefined : JSON)?.parse?.(v171) ?? null);
var v173 = ((typeof console === "undefined" ? undefined : console)?.log?.(v172) ?? null);
var v5 = (1024 * 1024);
var v6 = (typeof ",{}"?.repeat === "function" ? ",{}".repeat(v5) : null);
var v7 = (String("{}") + String(v6));
var v9 = (String("[") + String(v7));
var v11 = (String(v9) + String("A".repeat(65536)));
var v14 = 0;
var C = class C {
    method() {
        var v20 = __assert(assert, 1);
        var v23 = ",{}"[0];
        var v109 = RegExp;
        var v25 = __assert(v23, v109);
        v14 = (v14 + "1");
    }
};
var v12 = ((typeof JSON === "undefined" ? undefined : JSON)?.parse?.(v11) ?? null);
var v13 = ((typeof console === "undefined" ? undefined : console)?.log?.(v12) ?? null);
