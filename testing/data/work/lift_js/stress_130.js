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
function __cmp(left, right) {
    return left < right ? -1 : left > right ? 1 : 0;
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
var v72 = null;
var v32 = null;
var v71 = 0;
var v4 = [v71, 1, 2];
var v9 = ({"a": 1, "b": 2});
var v11 = 0;
var v12 = ((v4 ??= [])[v11] = 9);
var v14 = __push((v4 ??= []), 4);
var v17 = ((v9 ??= [])["a"] += 5);
var v21 = (((v9 ??= [])["c"] ??= {})["d"] = 7);
var v24 = [...__values(v4), 0];
var v26 = (delete v9?.["b"]);
var v28 = (v24?.[1]);
console.log(v28);
while (__cmp((v32 = 0), Number.MAX_VALUE)) {
    var v36 = (++v32);
    try {
        continue;
        break;
        var v39 = (v32 % 3);
        switch (v39) {
            default:
                var v31 = [];
                var v45 = __push((v31 ??= []), v32);
        }
        var v53 = null;
        v72 = (v11) => {
            v71 += v11;
            var v77 = (v71 < 5);
            if (v77) {
                var v79 = v72(v11);
            }
            return v71;
        };
        var v82 = v72(2);
        var v54 = (v53 <= v82);
        if (v54) {
            var v55 = 1;
        }
    }
    catch (__e37) {
        var v84 = __e37;
    }
    var v49 = (v32++);
}
var v30 = (v4 = undefined);
v31 = [];
console.log(v31);
