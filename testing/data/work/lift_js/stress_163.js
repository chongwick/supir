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
var v47 = ("k" != null);
var v3 = ({[v47]: 1});
var v4 = v3;
console.log(null);
var v63 = null;
var v7 = ((v4 ??= [])["k"] = v63);
console.log("k");
var v12 = "k";
var v29 = (v3?.[v12]);
var v14 = (v29 != null);
console.log(v14);
var v69 = (v3 != null);
console.log("dyn");
var v55 = null;
var v70 = (v55 != null);
var v71 = (v69 && v70);
var v72 = (0 != null);
var v17 = (v71 && v72);
console.log(v17);
var v19 = (!v3);
__write(v19);
console.log("__FILE__");
var v23 = ({});
console.log(v23);
var v27 = null;
console.log(v29);
var v31 = null;
console.log(null);
