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
var v3 = ({"k": 1});
var v4 = v3;
var v7 = ((v4 ??= [])["k"] = 4);
var v34 = 0;
var v38 = (v34++);
var v14 = (v38 != null);
var v9 = (v14?.[(-2147483648)]);
var v10 = v9;
console.log(v10);
console.log(v14);
var v61 = null;
var v68 = (v61 != null);
var v69 = (v4 != null);
var v70 = (v68 && v69);
var v71 = (0 != null);
var v17 = (v70 && v71);
console.log(v17);
console.log(v7);
var v44 = (3 == 2);
if (v44) {
    var v49 = (v34 > 3);
    if (v49) {
    }
}
var v21 = "__FILE__";
console.log(v21);
var v23 = ({});
console.log(v23);
v21 = null;
var v27 = null;
console.log(null);
var v57 = null;
console.log(null);
v34 = 0;
while ((String(v34) + String(v34))) {
    var v39 = 0;
    while ((v39 < 4)) {
        var v52 = (v39++);
    }
    var v53 = (v34++);
}
console.log(v34, v39);
var v54 = null;
