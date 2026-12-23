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
var v1 = 0;
var v2 = 0;
var v7 = v1;
console.log(v1, v7);
var v9 = null;
var v13 = [3, 1, 2];
var v18 = ({"a": 0, [Infinity]: Number.EPSILON});
var v21 = ((v13 ??= [])[0] = 9);
var v23 = __push((v13 ??= []), 4);
var v26 = ((v18 ??= [])["A".repeat(65536)] += 5);
var v33 = [...__values(1), 0];
var v37 = (v33?.[v23]);
console.log(v37);
var v38 = null;
var v5 = (v2 < v38);
var v30 = (((v5 ??= [])[v9] ??= {})["d"] = 4);
var v35 = (delete v18?.["b"]);
var v39 = (v13 = undefined);
while (v5) {
    v1 += v2;
    var v8 = (v2++);
}
