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
var v38 = (v40) => {
    var v37 = 0;
    v37 += v40;
    return v37;
};
console.log(v38);
var v50 = null;
var v4 = [v50, 1, 2];
var v9 = ({"a": 1, [(-0)]: 2});
var v12 = ((v38 ??= [])[0] = 9);
var v14 = __push((v4 ??= []), 4);
var v48 = v38(2);
console.log(v48);
var v49 = null;
var v17 = ((v9 ??= [])["a"] += v49);
var v21 = (((v9 ??= [])["c"] ??= {})["a"] = 7);
var v24 = [...__values(v4), 0];
var v40 = null;
var v37 = 0;
v37 += v40;
var v43 = (v37 % "a");
if (v43) {
    var v45 = v38(v40);
}
var v26 = (delete v9?.["b"]);
var v28 = (v24?.[1]);
console.log(v28);
var v36 = null;
var v30 = (v4 = undefined);
var v31 = 1;
var v32 = v31;
v31 -= 4;
v31 = true;
console.log(0, v32);
v36 = null;
