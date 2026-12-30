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
var v1 = 1;
var v16 = ({"k": 1});
var v26 = (v16?.["k"]);
var v27 = (v26 != null);
console.log(v27);
var v28 = null;
if (v28) {
    v1 = 3;
    var v17 = v16;
    var v20 = ((v17 ??= [])[v1] = 2);
    console.log("zz");
    var v49 = (v16 != null);
    var v50 = (v17 != null);
    var v51 = (v49 && v50);
    var v52 = (0 != null);
    var v30 = (v51 && v52);
    console.log(v30);
    var v32 = (!v16);
    __write(v32);
    console.log("__FILE__");
    var v36 = ({});
    console.log(v36);
    var v40 = null;
    console.log(null);
    var v44 = null;
    console.log(null);
    v1 = 4;
    v1 = 2;
    var v6 = "only here";
}
console.log(v1, v6);
