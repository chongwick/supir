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
function __write(...values) {
    if (typeof process === "object" && process.stdout && process.stdout.write) {
        for (var value of values) {
            try {
                process.stdout.write(String(value));
            } catch (error) {
                console.log(value);
            }
        }
    } else {
        console.log(...values);
    }
}
function __push(target, value) {
    if (Array.isArray(target)) {
        target.push(value);
    } else {
        target[Object.keys(target).length] = value;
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
var v3 = ({"k": 1});
var v4 = v3;
function twice_47() {
    var v49 = null;
    var v71 = [3, 1, 2];
    var v97 = (v71 = undefined);
    return v97;
}
var v7 = ((v4 ??= [])["k"] = 2);
var v9 = (v3?.["zz"]);
var v10 = v9;
console.log(v10);
var v13 = (v3?.["k"]);
var v14 = (v13 != null);
console.log(v14);
var v100 = (v3 != null);
var v101 = (v4 != null);
var v102 = (v100 && v101);
var v103 = (0 != null);
var v17 = (v102 && v103);
console.log(v17);
var v19 = (!v3);
console.log(v19);
var v39 = null;
var v41 = (v39 == 2);
if (v41) {
    var v53 = (v54) => {
        var v34 = 0;
        var v55 = (v54 * v34);
        return v55;
    };
}
console.log("__FILE__");
var v23 = ({});
console.log(v23);
var v27 = null;
console.log(null);
var v31 = null;
console.log(null);
var v71 = [3, 1, 2];
var v76 = ({"a": 1, "b": 0});
var v84 = ((v76 ??= [])["a"] += 5);
var v79 = ((v71 ??= [])[v84] = 9);
var v81 = __push((v71 ??= []), 4);
var v88 = (((v76 ??= [])["c"] ??= {})["d"] = 7);
var v91 = [...__values(v71), 0];
var v93 = (delete v76?.["b"]);
var v95 = (v91?.[1]);
__write(v95);
var v97 = (v71 = undefined);
