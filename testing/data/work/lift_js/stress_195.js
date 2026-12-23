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
function __values(value) {
    if (value === null || value === undefined) {
        return [];
    }
    if (value instanceof Map) {
        return value.values();
    }
    if (typeof value[Symbol.iterator] === "function") {
        return value;
    }
    return typeof value === "object" ? Object.values(value) : [value];
}
function __assert_48() {
    var v50 = 1;
    var v52 = v50;
    var v41 = 0;
    var v55 = v41;
}
var v3 = ({"k": 1});
try {
    var v13 = (v3?.["k"]);
    var v14 = (v13 != null);
    console.log(v14);
    var v46 = null;
    throw v46;
    var v39 = null;
    throw v39;
    var v19 = (!v3);
    console.log(v19);
    var v20 = null;
    console.log(v20);
}
catch (__e34) {
if ((typeof Error === "function" && __e34 instanceof Error)) {
    v39 = __e34;
    var v40 = (typeof v39?.getMessage === "function" ? v39.getMessage() : null);
    console.log(v40);
    var v41 = null;
    var v56 = __assert_48();
    for (var v58 of __values(v56)) {
        console.log(v58);
    }
}
else {
    throw __e34;
}
}
var v4 = "k";
var v7 = ((v4 ??= [])[Number.MAX_VALUE] = 2);
console.log("dyn");
v13 = (v3?.["k"]);
v14 = (v13 != null);
console.log(v14);
v46 = null;
var v62 = (v3 != null);
var v63 = (v4 != null);
var v64 = (v62 && v63);
var v65 = (v41 != null);
var v17 = (v64 && v65);
console.log(v17);
v19 = (!v3);
console.log(v19);
v20 = null;
console.log("__FILE__");
v40 = null;
var v23 = ({});
console.log(v23);
var v27 = null;
console.log(null);
var v31 = null;
var a = v13;
for (;;) { break; }
var v32 = undefined;
console.log(v32);
var v33 = null;
