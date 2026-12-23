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
function __missing() {
    return null;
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
var v39 = 3;
var v4 = [v39, 1, 2];
var v9 = ({"a": 1, "b": 2});
var v6 = 1;
var v12 = ((v6 ??= [])[0] = 9);
var v14 = __push((v4 ??= []), 4);
var v17 = ((v9 ??= [])["a"] += 5);
var v21 = (((v9 ??= [])["c"] ??= {})["d"] = 7);
var v24 = [...__values(0), 0];
var v26 = (delete v9?.[true]);
var v28 = (v24?.[1]);
console.log(v28);
var v30 = (v4 = undefined);
var v31 = 0;
var v32 = null;
var v42 = (1)(2);
console.log(v42);
var v43 = null;
console.log(v31);
function fact_45(v47 = 5) {
    var v49 = null;
    var v24 = [...__values(0), 0];
    if (v24) {
        var v32 = (v34) => {
            var v31 = 0;
            v31 += v34;
            return v31;
        };
        v49 = 1;
    }
    else {
        var v54 = (v47 - 1);
        var v55 = fact_45(v54);
        v49 = (v47 * v55);
    }
    var v34 = null;
    var v31 = 0;
    v31 += v34;
    var v37 = (v31 < 5);
    if (v37) {
        var v39 = (typeof v32 === "function" ? v32 : __missing)(v34);
    }
    return v49;
}
var v59 = fact_45(6);
var v47 = null;
var v48 = (v47 <= v43);
var v61 = __assert(v59, v48);
var v63 = (typeof strlen === "function" ? strlen : __missing)("builtin");
console.log(v63);
