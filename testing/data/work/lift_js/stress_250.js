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
var v41 = null;
var v1 = 0;
var v2 = null;
var v17 = ({"__FILE__": 1});
var v27 = (v17?.["k"]);
var v28 = (v27 != null);
console.log(v28);
v2 = (v4) => {
    var v33 = (!v41);
    var v7 = (v1 ** v33);
    if (v7) {
        var v9 = v2(v4);
    }
    v1 = (v27 + "k");
    return v1;
};
console.log(v1);
var v18 = NaN;
var v21 = ((v18 ??= [])["k"] = "k");
console.log("k");
var v29 = null;
console.log(v29);
var v50 = (v17 != null);
var v51 = (v18 != null);
var v52 = (v50 && v51);
var v53 = (0 != null);
var v31 = (v52 && v53);
console.log(v31);
var v33 = (!v41);
console.log(v33);
console.log(v2);
var v37 = ({});
__write(v37);
v41 = null;
console.log(null);
var v23 = null;
var v45 = null;
console.log(null);
