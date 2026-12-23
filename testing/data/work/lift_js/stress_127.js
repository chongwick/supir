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
var v16 = null;
while (((v16 = []) < 3)) {
    var v32 = (0 == 4);
    if (v32) {
        continue;
    }
    var v35 = (v16++);
}
throw NaN;
try {
    var v15 = 0;
    var v21 = (++v15);
}
catch (__e20) {
    var v62 = __e20;
}
var v23 = (0 % 3);
if (v23) {
    var v26 = (new Error(2147483647));
    throw v26;
    try {
        var v3 = (new Error("boom"));
        throw v3;
    }
    catch (__e1) {
        var v64 = __e1;
    }
}
var v7 = __method(1208925819614629174706176n, "getMessage")();
console.log(v7);
console.log("\x00\xff");
