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
var v53 = null;
function inner() {
    var v58 = null;
    var v61 = (v58 + v53);
    return v61;
}
var v4 = [(-0), 1, 2];
var v9 = ({"a": 1, "b": 2});
var v12 = ((v4 ??= [])[(-Infinity)] = 9);
var v14 = __push((v4 ??= []), 4);
var v17 = ((v9 ??= [])["a"] += 5);
var v21 = (((v9 ??= [])["c"] ??= {})["d"] = 7);
var v24 = [...__values(v4), false];
var v26 = (delete v9?.["b"]);
var v28 = (v24?.[1]);
console.log(v28);
var v30 = (v4 = undefined);
v53 = null;
function late(v58, ...v59) {
    var v31 = 0;
    var v46 = (v31 > 3);
    if (v46) {
        __L32: while ((v31 < 6)) {
            var v35 = (v31++);
            var v36 = 0;
            while ((v36 < 4)) {
                var v41 = (v36 == 2);
                if (v41) {
                    continue __L32;
                }
                var v49 = (v36++);
            }
            var v50 = (v31++);
        }
    }
    var v63 = inner();
    return v63;
}
var v55 = late(1);
console.log(v55);
v53 = 10;
var v67 = [1, 2];
var v68 = v67.map(late);
console.log(v68);
var v71 = late(v67);
console.log(v71);
