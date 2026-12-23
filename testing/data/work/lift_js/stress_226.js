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
var v23 = null;
var v4 = [3, 1, 2];
var v36 = 0;
var v9 = ({"a": v36, "b": 2});
__L32: while (((((v9 ??= [])["c"] ??= {})["d"] = (v23 = 7)) < 6)) {
    var v31 = 0;
    var v35 = (v31++);
    while (true) {
        var v28 = (v31?.[1]);
        console.log(v28);
        var v29 = null;
        var v39 = (v36 < v29);
        if (!v39) {
            break;
        }
        var v49 = (v36++);
        var v41 = (v36 == 2);
        if (v41) {
            continue __L32;
        }
        else {
            var v26 = (delete v29?.["b"]);
            var v46 = (v26 > 3);
            if (v46) {
                break __L32;
            }
        }
    }
    var v50 = (--v4);
}
var v12 = ((v4 ??= [])[3] = 9);
var v14 = __push((v4 ??= []), "");
var v17 = ((v9 ??= [])["a"] += 5);
var v21 = (((v9 ??= [])["c"] ??= {})["d"] = v23);
var v24 = [...__values(v4), v23];
v26 = (delete v29?.["b"]);
v28 = (v31?.[1]);
console.log(v28);
v29 = null;
v31 = (v4 = undefined);
v31 = 0;
console.log(v31, v36);
