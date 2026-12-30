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
var v2 = 0;
for (; ; v2 += 2) {
    console.log(null);
    var v34 = null;
    var v4 = (v2 < v34);
    if (!v4) {
        break;
    }
    console.log(v2);
    var v10 = ({"k": 1});
    var v26 = (!v10);
    console.log(v26);
    var v27 = null;
    var v11 = v27;
    var v14 = ((v11 ??= [])["k"] = (-0));
    var v20 = (v10?.[(-0)]);
    var v21 = (v20 != null);
    var v38 = "zz";
    var v16 = (v21?.[v38]);
    var v17 = v16;
    console.log(v17);
    console.log(v21);
    var v47 = (v10 != null);
    var v48 = (v11 != null);
    var v49 = (v47 && v48);
    var v50 = (0 != null);
    var v24 = (v49 && v50);
    console.log(v24);
    console.log("__FILE__");
    var v30 = ({});
    console.log(v30);
    v34 = null;
    console.log(null);
    v38 = null;
    console.log(null);
    v34 = null;
    var v41 = "world";
    var v43 = `hello ${v41} x${NaN}`;
    console.log(v43);
}
