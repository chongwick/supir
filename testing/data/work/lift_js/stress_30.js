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
function __constructible(value) {
    try {
        Reflect.construct(Object, [], value);
        return value;
    } catch (error) {
        return Object;
    }
}
function area_1({w: v2, h: v4 = []} = {}) {
    var v5 = (v2 * v4);
    return v5;
}
var v9 = area_1({ w: 3, h: NaN });
console.log(v9);
var Point_11 = class Point_11 {
};
console.log(0, (-7), 9223372036854775807, 1.5, (-0), Infinity, NaN, "text\n\"q\" $x #{y}", "caf\xe9 \u2603", Number.EPSILON, true, false, null);
console.log(1208925819614629174706176n);
var v32 = 2147483647;
var v33 = (-2147483648);
var v34 = "";
var v35 = Number.EPSILON;
var v36 = (-Infinity);
var v37 = "";
var v38 = "A".repeat(65536);
var v39 = Number.EPSILON;
var v12 = Point_11;
var v13 = (new (__constructible(v12))());
var v14 = __clone(v13);
var v15 = (delete v14?.x);
