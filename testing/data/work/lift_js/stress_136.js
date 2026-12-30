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
var v39 = null;
var v34 = 0;
var v38 = (v34++);
var v9 = "caf\xe9 \u2603";
var v25 = 0;
console.log(0, v38, 9223372036854775807, 1.5, Number.MAX_VALUE, Infinity, NaN, 9223372036854775807, v9, "\x00\xff", true, false, v25);
console.log(1208925819614629174706176n);
var v17 = 2147483647;
var v18 = (-2147483648);
var v19 = Number.MAX_VALUE;
var v20 = Number.EPSILON;
var v21 = (-Infinity);
var v22 = "";
var v62 = (v38 == 2);
if (v62) {
    while (((v39 = 0) < 4)) {
        var v44 = (v39 == 2);
        if (v44) {
            continue;
        }
        else {
        }
        var v52 = (v39++);
    }
}
var v23 = "A".repeat(65536);
var v24 = [];
v25 = 0;
while ((v34 < 6)) {
    v39 = 0;
    var v53 = (v34++);
}
console.log(v34, v39);
var v26 = 0;
while ((v26 < 10)) {
    var v49 = (v34 > 3);
    if (v49) {
        break;
    }
    var v71 = [4, 1, 2];
    var v97 = (v71 = undefined);
    v25 += v97;
    var v31 = v71;
    v9 = (v26++);
}
console.log(v25, v31);
