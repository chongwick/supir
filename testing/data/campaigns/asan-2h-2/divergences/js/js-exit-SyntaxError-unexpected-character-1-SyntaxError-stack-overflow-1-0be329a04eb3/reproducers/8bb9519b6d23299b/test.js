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
var v1 = 1024;
var v3 = (typeof "{\"o\":"?.repeat === "function" ? "{\"o\":".repeat(v1) : null);
var v5 = (String(v3) + String("{\"o\":null}"));
var v7 = (typeof "\ufeff"?.repeat === "function" ? "\ufeff".repeat(v1) : null);
var v8 = (String(v5) + String(v7));
var v30 = 0;
var v85 = 0;
var v12 = 0;
for (; (v12 < 256); (--v12)) {
    var v86 = (++v85);
    var v88 = (v85 > 1000);
    if (v88) {
        break;
    }
    var v31 = (++v30);
    var v33 = (v30 > 1000);
    if (v33) {
        var v93 = y;
        var v94 = (1 - v93);
        var v97 = y;
        var v98 = (1 - v97);
        var v99 = (String("#1.1: 1 - y throw ReferenceError. Actual: ") + String(v98));
        var v100 = (new Error(v99));
        throw v100;
    }
    var v16 = (String(",\"o") + String(v12));
    var v18 = (String(v16) + String("\":"));
    var v19 = (String(v18) + String(v8));
    var v10 = (String("\"o0\":") + String(v8));
    v10 = (String(v10) + String(v19));
}
var v23 = (String("{") + String(v10));
var v116 = [4, 5];
var v46 = v116;
var v25 = (String(v23) + String(v46));
var v28 = ((typeof JSON === "undefined" ? undefined : JSON)?.parse?.(v25) ?? null);
var v29 = ((typeof console === "undefined" ? undefined : console)?.log?.(v28) ?? null);
