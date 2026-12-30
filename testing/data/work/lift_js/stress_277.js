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
var v2 = null;
function inner() {
    var v7 = null;
    var v10 = (v7 + v2);
    return v10;
}
v2 = null;
function late(v7, ...v8) {
    function hot(v23, v24) {
        async function run() {
            var v48 = (await 7);
            return v48;
        }
        var v25 = (v23 + v24);
        return v25;
    }
    var v12 = inner();
    return v12;
}
var v4 = late(1);
console.log(v4);
v2 = 10;
var v58 = (12 << 5);
var v17 = (typeof v58?.map === "function" ? v58.map(late) : null);
console.log(v17);
var v86 = (12 && 5);
console.log(v86);
var v87 = null;
console.log(v87);
