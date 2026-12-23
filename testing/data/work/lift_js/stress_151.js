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
function __push(target, value) {
    if (Array.isArray(target)) {
        target.push(value);
    } else {
        target[Object.keys(target).length] = value;
    }
    return value;
}
var v55 = null;
var v3 = ({"k": 1});
var v4 = v3;
var v7 = ((v4 ??= [])["k"] = 2);
var v9 = (v3?.[null]);
var v10 = v9;
console.log(v10);
var v13 = (v3?.["k"]);
var v14 = (v13 != null);
console.log(v14);
var v78 = (v3 != null);
var v79 = (v4 != null);
var v80 = (v78 && v79);
var v81 = (0 != null);
var v17 = (v80 && v81);
console.log(v17);
var v34 = [];
var v19 = (!v34);
console.log(v19);
console.log("__FILE__");
var v23 = ({});
console.log(v23);
var v27 = null;
console.log(null);
var v31 = null;
console.log(null);
var v35 = 0;
while ((v35 < 9)) {
    var v39 = (++v35);
    try {
        var v42 = (v35 % 3);
        switch (v42) {
            case 0:
                continue;
            default:
                var v48 = __push((v34 ??= []), v35);
        }
    }
    catch (__e40) {
        var v50 = __e40;
        break;
        var v54 = 0;
        while (((v55 = 0) < 3)) {
            try {
                var v60 = (++v54);
                var v62 = (v35 < 3);
                if (v62) {
                    var v65 = (new Error("again"));
                    throw v65;
                }
            }
            catch (__e59) {
            if ((typeof Error === "function" && __e59 instanceof Error)) {
                var v68 = __e59;
                continue;
            }
            else {
                throw __e59;
            }
            }
            var v71 = (v54 == 4);
            if (v71) {
                continue;
            }
            var v74 = (v55++);
        }
        console.log(v54);
    }
    var v52 = (v35++);
}
console.log(v34);
