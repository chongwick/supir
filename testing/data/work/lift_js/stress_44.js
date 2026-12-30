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
var v35 = null;
var v5 = [true, (-0), 3, 4];
var v6 = null;
var v48 = "A".repeat(65536);
var v8 = null;
var v13 = 0;
var v12 = 0;
v12 += v13;
var v18 = v12;
var v9 = ([v6, v18, ...v8] = v5);
var v10 = ([v48, v6] = v5);
console.log(v6, v48, v8);
var v21 = 0;
var v30 = 0;
while (true) {
    var v55 = (v56) => {
        var v51 = 0;
        v51 += v56;
    };
    if (!v55) {
        break;
    }
    var v56 = null;
    var v58 = (v56 !== 2);
    if (v58) {
        continue;
        while (((v35 = 0) < 4)) {
            v48 = (--v35);
        }
    }
    var v34 = (v30++);
    v35 = 0;
    var v49 = (v30++);
}
console.log(v30, v35);
var v22 = 0;
while ((v22 < 10)) {
    v55 = (v56) => {
        var v51 = 0;
        v51 += v56;
    };
    var v54 = [1, 2, 3, 4];
    var v63 = (typeof v54?.prototype === "function" ? v54.prototype(2) : null);
    v21 += v63;
    var v27 = v21;
    var v28 = (v22++);
}
var v45 = (v30 > 2);
if (v45) {
}
var v40 = (v35 == 3);
if (v40) {
}
console.log(v48, v27);
