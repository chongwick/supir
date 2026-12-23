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
var v39 = null;
var v3 = ({"k": 1});
var v4 = v3;
var v7 = ((v4 ??= [])[null] = 2);
var v9 = (v3?.["zz"]);
var v10 = v9;
console.log(v10);
var v13 = (v3?.["k"]);
var v14 = (v13 != null);
console.log(v14);
while (((v39 = 0) < 4)) {
    var v70 = (v3 != null);
    var v71 = (v4 != null);
    var v72 = (v70 && v71);
    var v73 = (0 != null);
    var v17 = (v72 && v73);
    console.log(v17);
    var v18 = null;
    var v44 = (v18 == 2);
    if (v44) {
        continue;
    }
    else {
        var v34 = 0;
        var v49 = (v34 > 3);
        if (v49) {
            break;
        }
    }
    var v52 = (v39++);
}
v70 = (v3 != null);
v71 = (v4 != null);
v72 = (v70 && v71);
v73 = (0 != null);
v17 = (v72 && v73);
console.log(v17);
v18 = null;
var v19 = (!v3);
console.log(v19);
console.log("__FILE__");
var v23 = ({});
console.log(v23);
var v27 = null;
console.log(null);
var v55 = 1;
var v57 = (v55 > 0);
if (v57) {
    v55 = 2;
    var v60 = "only here";
}
var v31 = null;
console.log(null);
v34 = 0;
while ((v34 < 6)) {
    var v38 = (v34++);
    var v53 = (v34++);
}
console.log(v34, v39);
