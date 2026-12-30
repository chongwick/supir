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
var v3 = ({"k": 1});
var v4 = v3;
var v7 = ((v4 ??= [])["k"] = 2);
var v9 = (v3?.["zz"]);
var v10 = v9;
console.log(v10);
var v13 = (v3?.["k"]);
var v14 = (v13 != null);
console.log(v14);
console.log("k");
var v19 = (!v3);
console.log(v19);
console.log("__FILE__");
var v23 = ({});
console.log(v23);
var v27 = null;
console.log(null);
var v31 = null;
console.log(null);
var v34 = 0;
var v43 = 0;
__L44: while ((v43 < 6)) {
    var v47 = (v43++);
    var v48 = 0;
    var v53 = (v48 == 2);
    if (v53) {
        continue;
    }
    while ((v48 < 4)) {
        var v58 = (v43 > 3);
        if (v58) {
            break __L44;
        }
        var v61 = (v48++);
    }
    var v62 = (v43++);
}
console.log(v43, v48);
var v35 = 0;
while ((v35 < 10)) {
    var v67 = [1, 2, 3, 4];
    var v68 = (v69) => {
        if (1) {
            return 0;
        }
        var v64 = 0;
        v64 += v69;
    };
    var v76 = (typeof v67?.each === "function" ? v67.each(v68) : null);
    v34 += v76;
    var v40 = v34;
    var v41 = (v35++);
}
console.log(v34, v40);
