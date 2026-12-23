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
var v4 = [3, 1, 2];
var v51 = 0;
var v9 = ({[v4]: 1, [v51]: 2});
var v12 = ((v4 ??= [])[0] = 9);
var v14 = __push((v4 ??= []), 4);
var v17 = ((v9 ??= [])["a"] += 5);
var v21 = (((v9 ??= [])["c"] ??= {})["d"] = 7);
var v24 = [...__values(v4), 0];
var v26 = (delete v9?.["b"]);
var v28 = (v24?.[1]);
console.log(v28);
var v30 = (v4 = undefined);
function fact_31(v33 = 5) {
    var v35 = null;
    return v35;
    var v52 = (v54) => {
        var v51 = 0;
        v51 += v54;
        var v57 = (v51 < 5);
        if (v57) {
            var v4 = [3, 1, 2];
            var v24 = [...__values(v4), 0];
            var v28 = (v24?.[1]);
            var v59 = v28(v54);
        }
        return v51;
    };
    var v62 = v52(2);
    var v34 = (v33 <= v62);
    if (v34) {
        v35 = 1;
    }
    else {
        var v40 = (v33 - 1);
        var v41 = fact_31(v40);
        v35 = (v33 * v41);
    }
}
var v45 = fact_31(6);
var v47 = __assert(v45, 720);
var v49 = (typeof strlen === "function" ? strlen : __missing)("builtin");
console.log(v49);
