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
var v3 = null;
var v1 = 0;
function f() {
    v1 = 5;
    var v6 = v3();
    return v6;
}
var v8 = f();
__write(v1);
v3 = () => {
    return v1;
    var v12 = ({"k": 1});
    var v13 = null;
    var v16 = ((v13 ??= [])[Infinity] = "A".repeat(65536));
    var v18 = (v12?.[v12]);
    var v19 = v18;
    console.log(v19);
    var v23 = (v3 != null);
    console.log(v23);
    var v55 = (v12 != null);
    var v56 = (v13 != null);
    var v57 = (v55 && v56);
    var v58 = (0 != null);
    var v26 = (v57 && v58);
    console.log(v26);
    console.log("k");
    console.log("__FILE__");
    var v32 = ({});
    console.log(v32);
    var v36 = null;
    try {
    eval("new.target;");
}
catch (error) {
if (!(error instanceof SyntaxError)) {
    throw error;
}
}
var v40 = undefined;
    console.log(v40);
    console.log(null);
};
var v45 = () => {
    var v46 = "A".repeat(65536);
    var v12 = ({"k": 1});
    v46 += v12;
    var v44 = 1;
    return v46;
};
