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
var v1 = 1;
var v2 = v1;
v1 += 4;
v1 = "now a string";
console.log(v1, "k");
var v6 = null;
var v29 = ({"k": 1});
var v30 = v29;
var v35 = (v29?.[null]);
var v36 = v35;
console.log(v36);
var v37 = null;
var v33 = ((v37 ??= [])["k"] = "");
console.log(v6);
var v62 = (v29 != null);
var v63 = (v30 != null);
var v64 = (v62 && v63);
var v65 = (0 != null);
var v43 = (v64 && v65);
console.log(v43);
var v34 = null;
var v8 = 0;
var v21 = __push((v34 ??= []), v8);
try {
}
catch (__e13) {
    var v67 = __e13;
}
var v15 = (v8 % 3);
switch (v15) {
}
var v45 = (!v29);
console.log(v45);
console.log("__FILE__");
var v49 = ({});
console.log(v49);
var v50 = null;
var v53 = null;
console.log(null);
var v57 = null;
console.log(null);
