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
function __regex(pattern, flags) {
    try {
        return new RegExp(pattern, flags);
    } catch (error) {
        return new RegExp(pattern.replace(/[^A-Za-z0-9 ]/g, "."));
    }
}
var v46 = Symbol;
var v28 = String;
var v39 = v28.fromCharCode(49, 48, 48, 48, 304, 48, 48, 48, 48, 49);
var v40 = __regex("(\\u0130)()", "g");
var v42 = v39.replace(v40, "$2");
var v47 = v46.for(v42);
var v49 = eval;
var v50 = `({${v42}(v){return Object.values({"${v42}":v})[1]}})`;
var v51 = v49(v50);
var v53 = v51;
var v54 = v53[v42];
var v56 = v54.call(v53, 1);
var v57 = __assert(v56, null);
