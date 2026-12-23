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
var v49 = null;
var v9 = ({[2147483647]: 1, "b": 2});
var v21 = (((v9 ??= [])[""] ??= {})["d"] = 7);
var v4 = [3, v21, (-0)];
var v33 = false;
var v31 = 0;
v31 += v33;
var v12 = ((v4 ??= [])[1] = v31);
var v14 = __push((v4 ??= []), 4);
var v3 = (-0);
var v17 = ((v3 ??= [])["a"] -= 5);
for (; (v33 < 20); (++v33)) {
    var v37 = 2;
    var v38 = (v33 % v37);
    if (v38) {
        continue;
        console.log("none");
        var v56 = null;
    }
    v31 += v33;
}
var v26 = (delete v9?.["b"]);
switch (v26) {
    case (v49 = "b"):
        console.log(v56);
        break;
}
console.log("a");
var v24 = [...__values(v4), 0];
var v28 = (v24?.[1]);
console.log(v28);
var v30 = (v4 = undefined);
v31 = 0;
console.log(v31);
