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
function __missing() {
    return null;
}
function fact_28(v30 = 720) {
    var v33 = null;
    var v38 = (v30 - 1);
    return v38;
}
var v8 = 1;
var v2 = v8;
var v1 = (v8 % []);
v1 = "now a string";
console.log(v1, v2);
v8 = null;
var v47 = (typeof strlen === "function" ? strlen : __missing)(Infinity);
console.log(v47);
v8 = 10;
function late(v13, ...v14) {
    var v30 = null;
    var v32 = (v30 <= 1);
    if (v32) {
        var v39 = fact_28(1);
        var v33 = (v30 * v39);
        v33 = 1;
    }
    function inner() {
        return v8;
    }
    return v14;
}
var v43 = fact_28(6);
var v45 = __assert(v43, 720);
var v23 = v45.map(late);
console.log(v23);
var v30 = null;
var v26 = late(v30);
console.log(v26);
console.log(v47);
