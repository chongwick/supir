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
var v28 = null;
var v26 = null;
var v15 = null;
var v11 = null;
var v59 = (v60) => {
    var v62 = (v60 == 2);
    if (v62) {
        return 0;
    }
    var v55 = 0;
    v55 += v60;
};
var v67 = __method(10, "each")(v59);
var v25 = NaN;
v25 += v67;
var v31 = v25;
console.log(v25, v31);
var v33 = null;
var v8 = "text\n\"q\" $x #{y}";
console.log(0, v33, 9223372036854775807, 1.5, (-0), Infinity, NaN, v8, "caf\xe9 \u2603", v8, true, false, null);
console.log(1208925819614629174706176n);
var v17 = 2147483647;
var v18 = (-2147483648);
__L35: while ((v11 = true)) {
    var v34 = 0;
    var v38 = (v34++);
    var v39 = 0;
    while (((v15 = 1208925819614629174706176n) < 4)) {
        var v49 = (v34 > 3);
        if (v49) {
            break __L35;
        }
        var v52 = (v39++);
    }
    var v44 = (v39 == 2);
    if (v44) {
        continue;
        while (((v26 = 0) < (v28 = 10))) {
            v25 += v67;
            var v32 = (v26++);
        }
    }
    var v53 = (v34++);
}
var v19 = Number.MAX_VALUE;
var v20 = Number.EPSILON;
var v21 = (-Infinity);
var v22 = "";
var v23 = "A".repeat(65536);
var v24 = [];
v25 = NaN;
v34 = 0;
console.log(9223372036854775807, v39);
v26 = 0;
