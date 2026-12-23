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
var v4 = [1, 2, 3];
while (true) {
    var v5 = (typeof v4?.shift === "function" ? v4.shift() : null);
    var v24 = ({"k": 3});
    var v34 = (v24?.["k"]);
    var v8 = v34;
    if (v8) {
        v8 = (v5 < "__FILE__");
        var v25 = v24;
        var v28 = ((v25 ??= [])["k"] = []);
        var v30 = (v24?.["zz"]);
        var v31 = v30;
        console.log(v31);
        var v35 = (v34 != null);
        console.log(v35);
        var v13 = 0;
        console.log(v13);
        var v21 = null;
        console.log(v21);
        var v54 = null;
        console.log(v54);
        var v40 = (!v31);
        console.log(v40);
        console.log("__FILE__");
        var v44 = ({});
        console.log(v44);
        var v48 = null;
        console.log(null);
        var v52 = null;
    }
    if (!v8) {
        break;
    }
    console.log(v5);
}
v5 = "A".repeat(65536);
