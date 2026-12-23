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
var v33 = null;
while (true) {
    var v4 = [1, "dyn", NaN];
    var v5 = (typeof v4?.shift === "function" ? v4.shift() : null);
    var v8 = v5;
    var v15 = ({"k": 1});
    var v25 = (v15?.[3]);
    var v26 = (v25 != null);
    if (!v26) {
        break;
    }
    console.log(v26);
    var v27 = null;
    console.log(v27);
}
v4 = [1, "dyn", NaN];
v5 = null;
if (v8) {
    v8 = (v5 < 3);
    v15 = ({"k": 1});
    var v16 = v15;
    var v19 = ((v16 ??= [])["k"] = 2);
    var v21 = (v15?.[v5]);
    var v22 = v21;
    console.log(v22);
    v25 = (v15?.[3]);
    v26 = (v25 != null);
    console.log(v26);
    v27 = null;
    var v55 = (v15 != null);
    var v56 = (v16 != null);
    var v57 = (v55 && v56);
    var v58 = (2 != null);
    var v29 = (v57 && v58);
    console.log(v29);
    var v30 = null;
    var v31 = (!v15);
    console.log(v31);
    console.log("__FILE__");
    var v35 = ({});
    console.log(v35);
    var v39 = null;
    console.log(v39);
    var v43 = null;
    console.log(null);
}
var v47 = 0;
for (; (v47 < (v33 = "__FILE__")); v47 += "") {
    console.log(v30);
}
