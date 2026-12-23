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
var v1 = null;
var v17 = 2147483647;
console.log(0, v17, 9223372036854775807, 1.5, "A".repeat(65536), true, NaN, "A".repeat(65536), "caf\xe9 \u2603", "\x00\xff", true, Number.MAX_VALUE, null);
console.log(1208925819614629174706176n);
while ((v1 = 0)) {
    var v26 = 0;
    var v30 = (v26++);
    try {
    }
    catch (__e31) {
        var v46 = __e31;
    }
    break;
    var v43 = (v26++);
}
var v33 = (v26 % "A".repeat(65536));
switch (v33) {
    default:
        var v10 = "\x00\xff";
        var v39 = __push((v10 ??= []), v26);
    case 0:
}
var v18 = (-2147483648);
var v19 = Number.MAX_VALUE;
var v31 = Number.EPSILON;
var v21 = (-Infinity);
var v22 = NaN;
var v23 = "A".repeat(65536);
var v24 = [];
