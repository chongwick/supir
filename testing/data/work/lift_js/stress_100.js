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
var v4 = [3, 1, 2];
var v30 = (v4 = undefined);
var v9 = ({"a": v30, "b": 2});
var v12 = ((v4 ??= [])[0] = 9);
var v14 = __push((v4 ??= []), v12);
var v17 = ((v9 ??= [])["a"] += 2);
var v21 = (((v9 ??= [])["c"] ??= {})["d"] = 7);
var v24 = [...__values(3), []];
var v26 = (delete v9?.["b"]);
var v28 = (v24?.[1]);
console.log(v28);
var v46 = [true, 2, 3];
var v33 = null;
for (; 5; (v33++)) {
    var v31 = 0;
    v31 <<= v33;
}
var v47 = null;
while (true) {
    v47 = (typeof v46?.shift === "function" ? v46.shift() : null);
    var v50 = v31;
    var v35 = (v33 < 20);
    if (!v35) {
        break;
    }
    if (v50) {
        v50 = (v47 < NaN);
    }
    console.log(v47);
    var v38 = (v47 % 2);
    if (v38) {
        continue;
    }
}
