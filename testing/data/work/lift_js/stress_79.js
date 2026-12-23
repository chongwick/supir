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
var v25 = null;
var v1 = 0;
var v3 = "";
var v5 = (v3 < (-2147483648));
var v17 = (typeof v5?.shift === "function" ? v5.shift() : null);
console.log(v17);
var v24 = null;
var v28 = (v24 + 5);
var v26 = v28;
console.log(v26);
var v12 = null;
var v16 = [Infinity, 2, v12];
v17 = null;
while (true) {
    v17 = (typeof v5?.shift === "function" ? v5.shift() : null);
    var v20 = v24;
    if (!v20) {
        break;
    }
}
var v27 = () => {
    v28 = v25;
    v28 = (v24 + 5);
    v26 = v28;
    var v8 = (v3 % 2);
    return v8;
};
v25 = 1;
v26 = Number.EPSILON;
__write(Infinity, v25, v26);
if (v20) {
    v20 = (v17 < 3);
    for (; v5; (v1++)) {
        var v8 = (v3 % 2);
        if (v8) {
            continue;
        }
        v1 += v3;
    }
}
