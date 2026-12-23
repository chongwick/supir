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
function __missing() {
    return null;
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
var v37 = null;
var v1 = 1;
var v3 = (v1 >>> 0);
if (v3) {
    v1 = 2;
    var v6 = "only here";
}
v1 = 4;
var v14 = 1;
var v15 = 2;
var v26 = () => {
    var v17 = v14;
    v6 = (v17 + 5);
    v15 = v37;
    return v6;
};
var v22 = (typeof v26 === "function" ? v26 : __missing)();
console.log(v22, v14, v15);
function inner() {
    var v30 = null;
    var v33 = (v30 + v25);
    return v33;
}
v1 = 3;
v25 = null;
var v30 = null;
console.log(v30);
v37 = null;
v25 = 10;
function late(v30, ...v31) {
    var v35 = inner();
    return v35;
    v26 = () => {
        var v17 = v14;
        v6 = (v17 + 5);
        v15 = v37;
        return v6;
    };
}
var v40 = v26.map(late);
console.log(v40);
var v39 = [v37, 2];
var v43 = late(...v39);
console.log(v43);
__write(v1, v6);
