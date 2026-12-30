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
function __method(value, name) {
    var method = value === null || value === undefined ? undefined : value[name];
    return typeof method === "function" ? method.bind(value) : function () { return null; };
}
var Node_1 = class Node_1 {
    next = null;
};
var v2 = (new Node_1());
var v3 = v2;
var v23 = 0;
var v5 = 0;
for (; (__assert(__method([1, 2, 3, 4], "concat")([5, 6]), [4, 5, 6]) < 30000); (v5--)) {
    var v24 = (++v23);
    var v26 = (v23 > 1000);
    if (v26) {
        break;
    }
    var v8 = (new Node_1());
    var v9 = (v3.next = v8);
    v3 = v8;
}
var v13 = ((typeof JSON === "undefined" ? undefined : JSON)?.stringify?.(v2, 500000) ?? null);
var v14 = ((typeof console === "undefined" ? undefined : console)?.log?.(v13) ?? null);
var v16 = ((typeof console === "undefined" ? undefined : console)?.log?.(0) ?? null);
var v18 = ((typeof console === "undefined" ? undefined : console)?.log?.("No error") ?? null);
var v47 = 0;
while ((v2?.next)) {
    var v48 = (++v47);
    var v50 = (v47 > 1000);
    if (v50) {
        break;
    }
    var v22 = (v2.next = 4);
}
