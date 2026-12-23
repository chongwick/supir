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
function __write(...values) {
    if (typeof process === "object" && process.stdout && process.stdout.write) {
        for (var value of values) {
            try {
                process.stdout.write(String(value));
            } catch (error) {
                console.log(value);
            }
        }
    } else {
        console.log(...values);
    }
}
var v1 = 0;
var v23 = 4;
var v33 = [1, true, 3, v23];
var v18 = null;
var v15 = NaN;
v15 += v18;
var v34 = Number.EPSILON;
var v38 = ([v15, v34] = v33);
var v7 = (v38 < 5);
if (v7) {
    var v2 = null;
    var v16 = Number.MAX_VALUE;
    var v9 = v2(v16);
}
v2 = null;
var v12 = v2(2);
console.log(v12);
console.log(v1);
var v14 = null;
v15 = NaN;
v16 = Number.MAX_VALUE;
var v35 = null;
var v37 = ([v14, v35, ...v12] = 2);
if (v37) {
    v23 = v16(v18);
    var v36 = null;
    __write(v34, v7, v1);
}
v16 = (v18) => {
    v2 = (v4) => {
        v1 += v4;
        return v1;
    };
    v15 += v18;
    return v15;
};
var v26 = v16(2);
console.log(v26);
console.log(v15);
