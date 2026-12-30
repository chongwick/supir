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
var v2 = 0;
var v7 = v1;
console.log(v1, v7);
var v12 = ({"k": 1});
var v13 = 1;
console.log("__FILE__");
var v31 = null;
var v22 = (v1?.["k"]);
var v23 = (v22 != null);
var v16 = ((v7 ??= [])[v23] = v31);
var v18 = (v12?.["zz"]);
var v19 = v18;
console.log(v19);
console.log(v23);
var v45 = (v13 != null);
var v46 = (v13 != null);
var v47 = (v45 && v46);
var v48 = (false != null);
var v26 = (v47 && v48);
__write(v26);
console.log(2);
var v32 = ({});
console.log(v32);
var v36 = null;
while (v22) {
    v1 = (v32 + v2);
    var v8 = (v2++);
}
var v28 = (!v12);
console.log(v28);
var v40 = null;
var v14 = 2;
var a = v14;
var v41 = undefined;
try {
    v41 = eval("new.target;");
}
catch (error) {
if (!(error instanceof SyntaxError)) {
    throw error;
}
}
console.log(v41);
