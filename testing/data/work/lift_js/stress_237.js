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
var v24 = null;
var v23 = null;
function late(v29, ...v30) {
    var v46 = 0;
    for (var v49; (v46 < 20); v23 = late, v49 = (v23++)) {
        var v51 = (v46 % 2);
        if (v51) {
            continue;
        }
        var v44 = 0;
        v44 += v46;
    }
    function inner() {
        var v32 = (v29 + v24);
        return v32;
    }
    var v34 = inner();
    return v34;
}
try {
    var v1 = 0;
    var v7 = (++v1);
    var v9 = (v1 < 3);
    if (v9) {
        throw 2;
        v24 = "A".repeat(65536);
        var v26 = late(1);
        console.log(v26);
        v24 = 10;
        var v38 = [1, 2];
        var v39 = v38.map(late);
        console.log(v39);
        var v42 = late(...v38);
        console.log(v42);
    }
    if (1) {
    }
}
catch (__e6) {
    var v57 = __e6;
}
v1 = 0;
var v2 = 0;
while ((v2 < 3)) {
    continue;
    var v21 = (v2++);
}
console.log(v1);
