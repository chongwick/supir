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
var v36 = null;
var v3 = ({"k": 1});
function f() {
    var v34 = 5;
    var v39 = v36();
    return v39;
}
var v4 = f;
var v7 = ((v4 ??= [])["k"] = 2);
var v9 = (v3?.["zz"]);
var v10 = v9;
console.log(v10);
var v11 = null;
console.log("__FILE__");
var v22 = null;
var v13 = (v22?.["k"]);
var v14 = (v13 != null);
console.log(v14);
var v45 = (v3 != null);
var v46 = (v4 != null);
var v47 = (v45 && v46);
var v48 = (0 != null);
var v17 = (v47 && v48);
__write(v17);
var v42 = (!v14);
console.log(v42);
var v23 = ({});
console.log(v23);
var v27 = null;
console.log(null);
v36 = () => {
    return "dyn";
};
v11 = (x = 010);
console.log(null);
