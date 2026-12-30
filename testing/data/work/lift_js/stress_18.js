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
var v53 = null;
var v1 = 0;
while ((v1 < 6)) {
    var v5 = (v1++);
    var v6 = 0;
    var v20 = (v1++);
}
while (((v53 = null) < 4)) {
    var v11 = (v6 != 2);
    if (v11) {
        continue;
    }
    else {
        var v16 = (v1 > 3);
        if (v16) {
            break;
        }
        var v44 = ({});
        console.log(v44);
        var v45 = null;
        var v24 = ({[v45]: 1});
        var v25 = v24;
        var v28 = ((v25 ??= [])["k"] = 2);
        var v30 = (v24?.["zz"]);
        var v31 = v30;
        console.log(v31);
        var v34 = (v24?.["k"]);
        var v35 = (v34 != null);
        console.log(v35);
        var v63 = (v24 != null);
        var v64 = (v25 != null);
        var v65 = (v63 && v64);
        var v66 = (0 != null);
        var v38 = (v65 && v66);
        console.log(v38);
        console.log(v34);
        console.log("__FILE__");
        var v48 = null;
        console.log(null);
        var v52 = null;
        console.log(v53);
    }
    var v19 = (v6++);
}
console.log(v1, v6);
