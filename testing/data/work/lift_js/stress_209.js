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
var v4 = [10, 20, []];
var v9 = [1, 2, 2, 3];
var v10 = 0;
var v20 = (v4?.[1]);
console.log(v20);
var v21 = null;
var v16 = 2;
var v37 = ({"a": 1, "b": v16});
var v49 = (((v37 ??= [])["c"] ??= {})["d"] = 7);
console.log(v49);
var v26 = [4];
console.log(v26);
while (((v10++) < 5)) {
    var v18 = (v10++);
}
console.log(v9, v10);
var v31 = 2;
var v32 = [3, 1, v31];
var v40 = ((v32 ??= [])[v31] = 9);
var v42 = __push((v32 ??= []), []);
var v44 = "a";
v44 = ((v37 ??= [])[v44] += 5);
var v52 = [v42, 0];
var v54 = (delete v37?.["b"]);
var v56 = (v52?.[""]);
console.log(v56);
var v58 = (v32 = undefined);
if (v21) {
    while (((v55 = "") < 10)) {
        var v60 = 0;
        var v59 = (v9 + v60);
        var v65 = v59;
        var v66 = (v60++);
    }
}
