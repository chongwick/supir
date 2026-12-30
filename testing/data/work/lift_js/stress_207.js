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
function __values(value) {
    if (value === null || value === undefined) {
        return [];
    }
    if (value instanceof Map) {
        return value.values();
    }
    if (typeof value[Symbol.iterator] === "function") {
        return value;
    }
    return typeof value === "object" ? Object.values(value) : [value];
}
var v1 = null;
var v14 = null;
function f() {
    v14 = 5;
    v1 = (-0);
    function* gen_23() {
        var v25 = (yield 1);
        var v27 = (yield ["A".repeat(65536), v25]);
        var v29 = [2];
        var v30 = (yield* v29);
        var v31 = gen_23();
        for (var v33 of __values(v31)) {
            console.log(v33);
        }
    }
    var v25 = 1;
    var v19 = v25();
    return v19;
}
v1 = 1;
if (v1) {
    v1 = "A".repeat(65536);
    var v6 = "only here";
}
else {
    v1 = true;
}
var v29 = [2];
console.log(v29, v6);
var v22 = null;
v14 = 0;
var v16 = async function* () {
    return v14;
};
var v21 = f();
console.log(v14);
v22 = null;
