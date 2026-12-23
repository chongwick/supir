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
var v4 = null;
var v1 = 1;
var v2 = 1;
var v3 = 1;
var use = function use() {
};
async function host() {
    if (true) {
        function gen() {
        }
        function d() {
        }
        function more() {
        }
        v4 = use;
        var x = v1;
var P = v2;
try {
    var v11 = undefined;
try {
    v11 = eval("let x = 1; const y = 2; class P { #z = 1; get() { return this.#z; } }");
}
catch (error) {
if (!(error instanceof SyntaxError)) {
    throw error;
}
}
} finally {
    v1 = x;
    v2 = P;
}
        v4 = use;
        var x = v1;
var P = v2;
try {
    var v12 = undefined;
try {
    v12 = eval("let x = 1; const y = 2; class P { #z = 1; get() { return this.#z; } }");
}
catch (error) {
if (!(error instanceof SyntaxError)) {
    throw error;
}
}
} finally {
    v1 = x;
    v2 = P;
}
        while (((x) => { try { return eval("let x = 1; const y = 2; class P { #z = 1; get() { return this.#z; } }"); } catch (error) { if (!(error instanceof SyntaxError)) { throw error; } } finally { v1 = x; } })(v1)) {
            break;
        }
    }
}
