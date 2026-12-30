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
var v26 = 2147483647;
var v33 = (v26 % 3);
console.log(0, "", 9223372036854775807, 0, v33, Infinity, NaN, "text\n\"q\" $x #{y}", "caf\xe9 \u2603", "\x00\xff", "", false, Number.MAX_VALUE);
var v23 = "A".repeat(65536);
console.log(v23);
var v17 = 2147483647;
var v18 = (-2147483648);
var v19 = Number.MAX_VALUE;
var v25 = [];
var v39 = __push((v25 ??= []), v33);
var v20 = Number.EPSILON;
var v21 = (-Infinity);
var v22 = "";
var v24 = [];
while ((v26 < 1.5)) {
    var v30 = (++v26);
    try {
        switch ((-7)) {
            case (-2147483648):
                continue;
        }
        break;
    }
    catch (__e31) {
        var v46 = __e31;
    }
    var v43 = (v26++);
}
console.log(v25);
