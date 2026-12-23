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
var v17 = null;
while ((v17 = "a")) {
    var v3 = 0;
    for (var v25, v6; (v3 < []); v25 = 4, v6 = (v25++)) {
        var v1 = 0;
        v1 += v3;
        var v21 = ({[v17]: 1, "b": false});
        var v41 = (delete v21?.["b"]);
        var v16 = [v41, 1, 2];
        var v24 = ((v16 ??= [])[0] = 9);
        var v26 = __push((v16 ??= []), 0);
        var v29 = ((v21 ??= [])["a"] += 5);
        var v14 = 1;
        console.log(v1);
        var v12 = null;
        var v33 = (((v14 ??= [])["c"] ??= {})["d"] = v12);
        var v36 = [...__values(v16), 0];
        v41 = (delete v21?.["b"]);
        console.log(v12);
        v41 = null;
        var v42 = (v16 = undefined);
        var v43 = 0;
        var v44 = 0;
        var v49 = v24;
        console.log(v43, v49);
    }
    v43 += v44;
    v49 = v24;
    var v8 = (v3 % 2);
    if (v8) {
        continue;
    }
    var v50 = (v44++);
}
v1 = 0;
console.log(v1);
v12 = null;
