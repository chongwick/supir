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
var v6 = null;
var v26 = 0;
var v33 = (v26 << 3);
var v20 = Number.EPSILON;
console.log((-0), (-0), 9223372036854775807, 1.5, (-0), "A".repeat(65536), NaN, v33, "caf\xe9 \u2603", (-Infinity), true, v20, "A".repeat(65536));
console.log(1208925819614629174706176n);
var v17 = Number.MAX_VALUE;
var v25 = [];
var v39 = __push((v25 ??= []), v26);
var v18 = (-2147483648);
var v19 = Number.MAX_VALUE;
while ((v6 = "A".repeat(65536))) {
    switch (v33) {
    }
    continue;
    var v30 = (++v25);
    try {
        break;
    }
    catch (__e31) {
        var v46 = __e31;
    }
    var v43 = (v26++);
}
var v21 = (-Infinity);
var v22 = null;
var v23 = "A".repeat(65536);
var v24 = [];
console.log(0);
