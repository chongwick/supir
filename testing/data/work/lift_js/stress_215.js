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
console.log("__FILE__");
var v22 = null;
console.log(v22);
var v24 = null;
var v10 = v24;
console.log(v10);
var v13 = (v3?.[2]);
var v14 = (v13 != null);
console.log(v14);
var v43 = 0;
var v58 = (v43 > 3);
if (v58) {
}
while (true) {
    var v48 = 0;
    var v79 = (v3 != null);
    var v23 = ({});
    var v80 = (v23 != null);
    var v81 = (v79 && v80);
    var v82 = (0 != null);
    var v17 = (v81 && v82);
    console.log(v17);
    var v18 = null;
    var v51 = (v48 < v18);
    if (!v51) {
        break;
    }
    var v61 = (v48++);
}
v79 = (v3 != null);
v23 = ({});
v80 = (v23 != null);
v81 = (v79 && v80);
v82 = (0 != null);
v17 = (v81 && v82);
console.log(v17);
v18 = null;
var v19 = (!v3);
console.log(v19);
var v27 = null;
var v35 = 0;
var v38 = (v35 < 10);
console.log(v38);
while (true) {
    console.log(v43, v48);
    var v63 = null;
    if (!v63) {
        break;
    }
    var v47 = (v43++);
    v48 = 0;
    var v62 = (v43++);
}
var v31 = null;
console.log(null);
var v34 = 0;
console.log(v43, v48);
v63 = null;
while (v38) {
    var v68 = (v69) => {
        var v64 = 0;
        v64 += v69;
    };
    var v76 = (typeof null?.each === "function" ? null.each(v68) : null);
    v34 += v76;
    var v40 = v34;
    var v41 = (v35++);
    if (v63) {
        continue;
    }
    var v69 = null;
    var v71 = (v69 > 2);
    if (v71) {
        continue;
    }
}
console.log(v34, v40);
